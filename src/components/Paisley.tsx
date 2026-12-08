/** Hand-drawn paisley (mango) tile used for the intro and footer accents. */
export function PaisleyPattern({ id = "paisley", color = "#e7b64a", bg = "#b3121e", size = 120 }: { id?: string; color?: string; bg?: string; size?: number }) {
  return (
    <svg className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <g id={`${id}-m`}>
          <path d="M50 88c-22 0-33-20-26-38 7-17 30-22 36-42 8 18 21 36 18 56-2 15-13 24-28 24z" fill="none" stroke={color} strokeWidth="3" />
          <path d="M50 78c-14 0-21-13-16-25 5-11 19-15 24-27 5 12 12 23 10 36-1 9-9 16-18 16z" fill={color} opacity=".85" />
          <path d="M50 70c-7 0-11-7-8-13 3-6 10-8 13-14 2 7 6 12 5 19-1 5-5 8-10 8z" fill={bg} />
          <circle cx="50" cy="60" r="3" fill={color} />
          {Array.from({ length: 9 }).map((_, i) => {
            const a = (i / 9) * Math.PI * 1.4 + 2.4;
            return <circle key={i} cx={52 + Math.cos(a) * 34} cy={56 + Math.sin(a) * 34} r="2.2" fill={color} />;
          })}
        </g>
        <g id={`${id}-f`}>
          {Array.from({ length: 8 }).map((_, i) => (
            <ellipse key={i} cx="0" cy="-7" rx="3.2" ry="7" fill={color} transform={`rotate(${i * 45})`} />
          ))}
          <circle r="3.4" fill={bg} stroke={color} strokeWidth="1.5" />
        </g>
        <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse" viewBox="0 0 120 120">
          <rect width="120" height="120" fill={bg} />
          <use href={`#${id}-m`} transform="translate(-6 -10) scale(.75)" />
          <use href={`#${id}-m`} transform="translate(126 130) rotate(180) scale(.75)" />
          <use href={`#${id}-f`} transform="translate(92 26) scale(.9)" />
          <use href={`#${id}-f`} transform="translate(28 96) scale(.9)" />
          <use href={`#${id}-f`} transform="translate(60 60) scale(.45)" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
