export function Logo() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
        <path
          d="M5.5 10.5L14.5 18L5.5 25.5"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22.5 5.5C22.9 9.1 24.4 10.6 28 11C24.4 11.4 22.9 12.9 22.5 16.5C22.1 12.9 20.6 11.4 17 11C20.6 10.6 22.1 9.1 22.5 5.5Z"
          fill="var(--accent-ink)"
        />
      </svg>
    </span>
  );
}
