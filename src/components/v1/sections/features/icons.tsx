/** Shared feature icons for the Standard-features layouts. */
const S = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const I = {
  qr: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" /><path d="M14 14h3v3M21 21h-4M21 17v4" />
    </svg>
  ),
  table: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" /><path d="M3 9.5h18M8.5 9.5v10" />
    </svg>
  ),
  zone: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" /><circle cx="12" cy="10" r="2.6" />
    </svg>
  ),
  card: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" /><path d="M2.5 9.5h19M6 15h4" />
    </svg>
  ),
  gift: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <rect x="3" y="8" width="18" height="12.5" rx="2" /><path d="M3 12.5h18M12 8v12.5" />
      <path d="M12 8c-3.5 0-4.5-1-4.5-2.4A2.1 2.1 0 0 1 12 5.6a2.1 2.1 0 0 1 4.5 0C16.5 7 15.5 8 12 8Z" />
    </svg>
  ),
  receipt: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <path d="M5 3.5h14v17l-2.3-1.6-2.4 1.6-2.3-1.6L9.7 20.5 7.3 18.9 5 20.5Z" /><path d="M8.5 8h7M8.5 11.5h5" />
    </svg>
  ),
  route: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <circle cx="5.5" cy="6" r="2.5" /><circle cx="18.5" cy="6" r="2.5" /><circle cx="12" cy="18.5" r="2.5" />
      <path d="M5.5 8.5v2a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-2" /><path d="M12 12.5v3.5" />
    </svg>
  ),
  offline: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <path d="M12 19.5h.01" /><path d="M8.3 15.8a5.2 5.2 0 0 1 7.4 0" /><path d="M4.8 12.3a10.2 10.2 0 0 1 14.4 0" />
      <path d="M3 3l18 18" />
    </svg>
  ),
  stores: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <path d="M4 9.5V20h16V9.5" /><path d="M2.8 9.5 4.6 4h14.8l1.8 5.5a3.1 3.1 0 0 1-5.8 1 3.1 3.1 0 0 1-5.6 0 3.1 3.1 0 0 1-5.8-1Z" />
      <path d="M10 20v-5.5h4V20" />
    </svg>
  ),
  domain: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z" />
    </svg>
  ),
};

