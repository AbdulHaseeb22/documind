export default function SitemarkIcon() {
  return (
    <span className="flex items-center gap-2 font-bold text-xl tracking-tight select-none">
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Document base */}
        <rect x="4" y="2" width="16" height="20" rx="2" fill="currentColor" opacity="0.15" />
        <path
          d="M4 6C4 4.895 4.895 4 6 4h12c1.105 0 2 .895 2 2v16c0 1.105-.895 2-2 2H6c-1.105 0-2-.895-2-2V6z"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
        {/* Fold corner */}
        <path d="M16 4v4h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        {/* Text lines */}
        <line x1="8" y1="12" x2="18" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="8" y1="15" x2="18" y2="15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="8" y1="18" x2="14" y2="18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        {/* AI spark */}
        <circle cx="22" cy="8" r="5" fill="rgb(124,58,237)" />
        <path
          d="M22 5.5v1.25M22 9.25V10.5M19.5 8h1.25M23.75 8H25M20.3 6.3l.88.88M23.82 9.82l.88.88M23.82 6.3l-.88.88M20.3 9.82l-.88.88"
          stroke="white"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
      <span className="bg-gradient-to-r from-violet-600 to-purple-500 bg-clip-text text-transparent">
        DocuMind
      </span>
    </span>
  );
}
