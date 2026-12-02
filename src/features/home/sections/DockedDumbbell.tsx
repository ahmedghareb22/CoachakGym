/** Static side view of the 3D dumbbell, built from the same measurements (1 unit = 280px). */
export function DockedDumbbell() {
  return (
    <svg
      viewBox="0 0 600 280"
      role="img"
      aria-label="Dumbbell"
      className="h-auto w-full drop-shadow-[0_30px_60px_var(--accent-glow)]"
    >
      <defs>
        <linearGradient id="dd-bar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f4f6" />
          <stop offset=".45" stopColor="#8d8d95" />
          <stop offset="1" stopColor="#d4d4da" />
        </linearGradient>
        <linearGradient id="plate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#34343b" />
          <stop offset=".5" stopColor="#1a1a1e" />
          <stop offset="1" stopColor="#2c2c32" />
        </linearGradient>
        <linearGradient id="collar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a5a63" />
          <stop offset=".5" stopColor="#32323a" />
          <stop offset="1" stopColor="#4b4b54" />
        </linearGradient>
        <linearGradient id="dd-grip" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9c9d0" />
          <stop offset=".5" stopColor="#6e6e76" />
          <stop offset="1" stopColor="#a9a9b1" />
        </linearGradient>
        <pattern
          id="dd-knurl"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <path d="M0 0H7" stroke="rgba(0,0,0,.4)" strokeWidth="1.1" />
        </pattern>
      </defs>
      <rect x="31" y="121" width="538" height="38" rx="19" fill="url(#dd-bar)" />
      <rect x="179.6" y="117" width="240.8" height="46" rx="6" fill="url(#dd-grip)" />
      <rect x="179.6" y="117" width="240.8" height="46" rx="6" fill="url(#dd-knurl)" />
      <rect
        x="118.0"
        y="11.2"
        width="50.4"
        height="257.6"
        rx="11"
        fill="url(#plate)"
        stroke="rgba(255,255,255,.14)"
        strokeWidth="1.2"
      />
      <rect x="127.1" y="16.2" width="11.1" height="247.6" rx="4" fill="rgba(255,255,255,.07)" />
      <rect
        x="70.4"
        y="30.8"
        width="39.2"
        height="218.4"
        rx="11"
        fill="url(#plate)"
        stroke="rgba(255,255,255,.14)"
        strokeWidth="1.2"
      />
      <rect x="77.5" y="35.8" width="8.6" height="208.4" rx="4" fill="rgba(255,255,255,.07)" />
      <rect x="116.9" y="23.8" width="7.8" height="232.4" rx="3" fill="#3a3a42" />
      <rect x="65.4" y="94.1" width="9.0" height="91.8" rx="4" fill="var(--accent-primary)" />
      <rect x="166.3" y="99.4" width="21.0" height="81.2" rx="6" fill="url(#collar)" />
      <rect x="172.3" y="94.1" width="9.0" height="91.8" rx="4" fill="var(--accent-primary)" />
      <rect x="54.3" y="116.2" width="15.4" height="47.6" rx="4" fill="#71717a" />
      <rect
        x="431.6"
        y="11.2"
        width="50.4"
        height="257.6"
        rx="11"
        fill="url(#plate)"
        stroke="rgba(255,255,255,.14)"
        strokeWidth="1.2"
      />
      <rect x="440.7" y="16.2" width="11.1" height="247.6" rx="4" fill="rgba(255,255,255,.07)" />
      <rect
        x="490.4"
        y="30.8"
        width="39.2"
        height="218.4"
        rx="11"
        fill="url(#plate)"
        stroke="rgba(255,255,255,.14)"
        strokeWidth="1.2"
      />
      <rect x="497.5" y="35.8" width="8.6" height="208.4" rx="4" fill="rgba(255,255,255,.07)" />
      <rect x="475.3" y="23.8" width="7.8" height="232.4" rx="3" fill="#3a3a42" />
      <rect x="525.7" y="94.1" width="9.0" height="91.8" rx="4" fill="var(--accent-primary)" />
      <rect x="412.7" y="99.4" width="21.0" height="81.2" rx="6" fill="url(#collar)" />
      <rect x="418.7" y="94.1" width="9.0" height="91.8" rx="4" fill="var(--accent-primary)" />
      <rect x="530.3" y="116.2" width="15.4" height="47.6" rx="4" fill="#71717a" />
    </svg>
  );
}
