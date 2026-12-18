export default function HeroWebAppStack() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 500 400"
      className="h-full w-full [--accent:#2455df] [--border:#a5b9e3] [--edge:#d5e2f8] [--panel:#edf3ff] [--surface:#fbfdff] [--track:#d7e4fc] dark:[--accent:#4ee6ff] dark:[--border:#326076] dark:[--edge:#102b3d] dark:[--panel:#122b3c] dark:[--surface:#162f43] dark:[--track:#23475e]"
      fill="none"
      strokeLinejoin="round"
    >
      <ellipse cx="248" cy="341" rx="172" ry="28" fill="var(--accent)" opacity=".08" />
      <path
        d="M59 306 161 234l281 80-102 71z M93 315l102-72m-68 82 102-72m-68 82 102-73m-67 83 102-73m-68 83 102-74m-68 84 102-74m-68 83 102-73M85 288l281 79M110 270l281 79M136 252l281 79"
        stroke="var(--border)"
        opacity=".35"
      />

      {/* Data layer */}
      <path d="m62 287 283 81 100-71v-10l-100 70-283-80z" fill="var(--edge)" stroke="var(--border)" />
      <g transform="matrix(1.01 .29 -.68 .48 164 205)">
        <rect width="280" height="150" rx="13" fill="var(--panel)" stroke="var(--border)" strokeWidth="2" />
        <g fill="var(--surface)" stroke="var(--border)" strokeWidth="2.5">
          <rect x="24" y="89" width="104" height="42" rx="8" />
          <rect x="154" y="89" width="102" height="42" rx="8" />
        </g>
        <g fill="var(--accent)">
          <circle cx="42" cy="110" r="4" />
          <circle cx="172" cy="110" r="4" />
        </g>
        <path d="M56 110h54m76 0h52" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" opacity=".55" />
      </g>

      <path d="M92 221v56m281-10v54m38-83v53" stroke="var(--accent)" strokeDasharray="3 6" strokeWidth="2" opacity=".55" />

      {/* API layer */}
      <path d="m62 195 283 81 100-71v-10l-100 70-283-80z" fill="var(--edge)" stroke="var(--border)" />
      <g transform="matrix(1.01 .29 -.68 .48 164 113)">
        <rect width="280" height="150" rx="13" fill="var(--panel)" stroke="var(--border)" strokeWidth="2" />
        <path d="M29 75h222" stroke="var(--accent)" strokeWidth="3" strokeDasharray="5 7" opacity=".6" />
        <g fill="var(--surface)" stroke="var(--border)" strokeWidth="2.5">
          <rect x="26" y="91" width="60" height="37" rx="8" />
          <rect x="110" y="91" width="60" height="37" rx="8" />
          <rect x="194" y="91" width="60" height="37" rx="8" />
        </g>
        <path d="M54 91V75m86 16V75m84 16V75m-177 31-6 4 6 4m16-8 6 4-6 4m68-4h18m66-4-6 4 6 4m16-8 6 4-6 4" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
      </g>

      <path d="M92 129v56m281-10v54m38-83v53" stroke="var(--accent)" strokeDasharray="3 6" strokeWidth="2" opacity=".55" />

      {/* Browser interface */}
      <path d="m62 103 283 81 100-71v-10l-100 70-283-80z" fill="var(--edge)" stroke="var(--border)" />
      <g transform="matrix(1.01 .29 -.68 .48 164 21)">
        <rect width="280" height="150" rx="13" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
        <path d="M0 28h280" stroke="var(--border)" strokeWidth="2" />
        <g fill="var(--accent)">
          <circle cx="16" cy="14" r="3.5" />
          <circle cx="29" cy="14" r="3.5" opacity=".65" />
          <circle cx="42" cy="14" r="3.5" opacity=".4" />
        </g>
        <rect x="83" y="9" width="116" height="10" rx="5" fill="var(--track)" />
        <rect x="13" y="41" width="54" height="95" rx="6" fill="var(--panel)" />
        <path d="M23 56h32M23 75h24m-24 19h28m-28 19h20" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" opacity=".55" />
        <g fill="var(--panel)" stroke="var(--border)" strokeWidth="1.5">
          <rect x="80" y="41" width="85" height="28" rx="6" />
          <rect x="175" y="41" width="91" height="28" rx="6" />
          <rect x="80" y="80" width="186" height="56" rx="6" />
        </g>
        <path d="M94 55h42m53 0h30" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" opacity=".55" />
        <path d="M94 122h158m-158-24h158" stroke="var(--border)" strokeDasharray="3 5" />
        <path d="m94 118 31-16 27 7 25-18 30 12 44-15" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="251" cy="88" r="4" fill="var(--accent)" />
      </g>
    </svg>
  );
}
