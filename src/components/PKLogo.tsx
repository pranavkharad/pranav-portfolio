export function PKLogo({
  size = 32,
  showWordmark = false,
  className = "",
}: {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="16" fill="#0B0B0D" />
        <rect
          x="1.5"
          y="1.5"
          width="61"
          height="61"
          rx="14.5"
          stroke="#424245"
          strokeWidth="2"
        />
        <path
          d="M17.5 45V19H27.2C32.1 19 35.1 21.8 35.1 26.5C35.1 31.2 32.1 34 27.2 34H22.4V45H17.5ZM22.4 29.8H26.7C29.1 29.8 30.5 28.6 30.5 26.5C30.5 24.4 29.1 23.2 26.7 23.2H22.4V29.8Z"
          fill="#F5F5F7"
        />
        <path
          d="M36 19H40.6V30.4L49.5 19H55L45.3 31.1L55.5 45H49.7L42.1 34.4L40.6 36.3V45H36V19Z"
          fill="#A1A1A6"
        />
      </svg>
      {showWordmark && (
        <span className="text-sm font-medium tracking-[-0.02em] text-[#F5F5F7] whitespace-nowrap">
          Pranav Kharad
        </span>
      )}
    </span>
  );
}
