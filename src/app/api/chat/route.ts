import { NextResponse } from "next/server";
import { z } from "zod";
import {
  answerFromKnowledgeBase,
  buildKnowledgeSystemPrompt,
} from "@/lib/knowledge";

const ChatSchema = z.object({
  message: z.string().trim().min(1).max(600),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(1200),
      })
    )
    .max(8)
    .optional(),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = ChatSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please enter a valid question (up to 600 characters)." },
      { status: 400 }
    );
  }

  const { message, history = [] } = parsed.data;
  const groqKey = process.env.GROQ_API_KEY;

  if (groqKey) {
    try {
      const model = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";
      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${groqKey}`,
          },
          body: JSON.stringify({
            model,
            temperature: 0.2,
            max_tokens: 450,
            messages: [
              { role: "system", content: buildKnowledgeSystemPrompt() },
              ...history.slice(-6),
              { role: "user", content: message },
            ],
          }),
        }
      );

      if (response.ok) {
        const data = (await response.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const reply = data.choices?.[0]?.message?.content?.trim();
        if (reply) {
          return NextResponse.json({
            reply,
            mode: "live-llm" as const,
            model,
          });
        }
      }
    } catch {
      // Fall through cleanly to local verified knowledge base
    }
  }

  const reply = answerFromKnowledgeBase(message);
  return NextResponse.json({
    reply,
    mode: "knowledge-base" as const,
  });
}
