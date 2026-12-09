// 手繪調色盤標誌
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M24 4C12 4 4 12.5 4 23c0 11 9 20 20 20 3.2 0 4.6-1.8 4.6-3.8 0-2.6-2.4-3.4-2.4-5.8 0-2 1.6-3.4 3.8-3.4h5.2C40 30 44 26 44 20 44 11 35 4 24 4Z"
        fill="#fff"
        stroke="#5a4a3e"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="21" r="3.8" fill="#e3a08a" stroke="#5a4a3e" strokeWidth="1.1" />
      <circle cx="20" cy="12.5" r="3.6" fill="#f6e2a6" stroke="#5a4a3e" strokeWidth="1.1" />
      <circle cx="30.5" cy="12.5" r="3.6" fill="#a9cfe0" stroke="#5a4a3e" strokeWidth="1.1" />
      <circle cx="37" cy="20.5" r="3.2" fill="#9cc28c" stroke="#5a4a3e" strokeWidth="1.1" />
    </svg>
  );
}
