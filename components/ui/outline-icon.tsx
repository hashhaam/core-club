const icons = {
  maximize: <path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6" />,
  users: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m2-15a3 3 0 0 1 0 6m4 9v-2a4 4 0 0 0-3-3.9" />
    </>
  ),
  "trending-up": <path d="m3 17 6-6 4 4 8-8m-6 0h6v6" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  "arrow-right": <path d="M4 12h15m-6-6 6 6-6 6" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  check: <path d="m4.5 12.5 5 5 10-11" />,
  dumbbell: <path d="M8 12h8M5.5 7v10M8 5v14m8-14v14m2.5-12v10M3 10v4m18-4v4" />,
  steam: <path d="M7 14c-2-2.5 2-4.5 0-7.5C6.5 5.5 6.5 4.5 7 3.5m5 10.5c-2-2.5 2-4.5 0-7.5-.5-1-.5-2 0-3M17 14c-2-2.5 2-4.5 0-7.5-.5-1-.5-2 0-3M4 18h16M6 21h12" />,
  key: (
    <>
      <circle cx="8" cy="16" r="4.5" />
      <path d="m11.2 12.8 8.3-8.3m-3 3 3 3m-5.5-.5 2 2" />
    </>
  ),
  shower: <path d="M4 21V6.5a3.5 3.5 0 0 1 7 0V8m-4 3a4 4 0 0 1 8 0H7Zm1.5 4v.01M11 15v.01m2.5-.01v.01M8.5 18v.01M11 18v.01m2.5-.01v.01M8.5 21v.01M11 21v.01m2.5-.01v.01" />,
  scale: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
      <path d="M7.5 11a5 5 0 0 1 9 0h-9Zm4.5 0 1.5-2.5" />
    </>
  ),
  medical: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
      <path d="M12 8v8m-4-4h8" />
    </>
  ),
  bowl: <path d="M3 12h18a9 9 0 0 1-5.5 8h-7A9 9 0 0 1 3 12Zm4-3c0-2 1.5-3 3-3m1 3c0-3 2-5.5 5-5.5 0 2.5-.8 4.3-2 5.5" />,
  activity: <path d="M2.5 12h4L10 4l4.5 16 3-8h4" />,
  clipboard: (
    <>
      <rect x="5" y="4.5" width="14" height="17" rx="2.5" />
      <path d="M9 4.5V3h6v3H9V4.5Zm-.5 9 2.3 2.3 4.7-4.8" />
    </>
  ),
  venus: (
    <>
      <circle cx="12" cy="9" r="5.5" />
      <path d="M12 14.5V22m-3-3.5h6" />
    </>
  ),
  smartphone: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </>
  ),
  towel: <path d="M7 3h11a2 2 0 0 1 2 2v13h-9M7 3a3 3 0 0 0-3 3v15h7V6a3 3 0 0 0-3-3M4 17h7m2-3h7" />,
  parking: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M9.5 17V7H13a3 3 0 0 1 0 6H9.5" />
    </>
  ),
  power: <path d="M13 2.5 4.5 14H12l-1 7.5L19.5 10H12l1-7.5Z" />,
  speaker: (
    <>
      <rect x="5" y="2.5" width="14" height="19" rx="2.5" />
      <circle cx="12" cy="14.5" r="3.5" />
      <path d="M12 6.5h.01" />
    </>
  ),
  wifi: <path d="M2.5 9.5a14 14 0 0 1 19 0M6 13.2a9 9 0 0 1 12 0m-8.7 3.5a4 4 0 0 1 5.4 0M12 20h.01" />,
  snowflake: <path d="M12 2.5v19M3.8 7.25l16.4 9.5m0-9.5-16.4 9.5M9.5 4 12 6.5 14.5 4m-5 16 2.5-2.5 2.5 2.5M3.5 10.7 7 9.8l-.9-3.5m14.4 7-3.5.9.9 3.5M3.5 13.3l3.5.9-.9 3.5m14.4-7-3.5-.9.9-3.5" />,
};

export function OutlineIcon({
  name,
  className,
}: {
  name: keyof typeof icons;
  className: string;
}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {icons[name]}
    </svg>
  );
}
