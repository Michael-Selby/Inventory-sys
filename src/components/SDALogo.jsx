export default function SDALogo({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="SDA Church Logo"
    >
      <path
        d="M50 8 C50 8, 28 30, 28 52 C28 68 38 80 50 85 C62 80 72 68 72 52 C72 30 50 8 50 8Z"
        fill="#ffffff"
        opacity="0.95"
      />
      <path
        d="M50 22 C50 22, 36 40, 36 54 C36 64 42 73 50 77 C58 73 64 64 64 54 C64 40 50 22 50 22Z"
        fill="#c8d0f0"
        opacity="0.5"
      />
      <rect x="46" y="30" width="8" height="36" rx="2" fill="#121358" />
      <rect x="33" y="46" width="34" height="8" rx="2" fill="#121358" />
      <path
        d="M22 88 Q50 78 78 88 L78 95 Q50 86 22 95 Z"
        fill="#ffffff"
        opacity="0.9"
      />
      <line x1="50" y1="78" x2="50" y2="95" stroke="#121358" strokeWidth="1.5" />
    </svg>
  )
}
