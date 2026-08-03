export default function Logo({ size = 38 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="korvGradient" x1="0" y1="0" x2="48" y2="48">
          <stop offset="0%" stopColor="#5eead4" />
          <stop offset="50%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#korvGradient)" />
      <path
        d="M16 12 L16 36 M16 24 L28 12 M16 24 L30 36"
        stroke="#04111b"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
