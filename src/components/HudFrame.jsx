export default function HudFrame({
  children,
  className = '',
  bracketSize = 12,
  glowOnHover = false,
}) {
  const style = { width: `${bracketSize}px`, height: `${bracketSize}px` };

  return (
    <div
      className={`relative border border-[#C6F36B]/15 bg-[#0D100B]/55 transition-colors duration-300 ${
        glowOnHover
          ? 'hover:border-[#C6F36B]/40 hover:shadow-[0_0_30px_rgba(198,243,107,0.08)]'
          : ''
      } ${className}`}
    >
      {/* Top-left bracket */}
      <span
        aria-hidden="true"
        style={style}
        className="pointer-events-none absolute -top-px -left-px border-t-2 border-l-2 border-[#C6F36B]"
      />
      {/* Top-right bracket */}
      <span
        aria-hidden="true"
        style={style}
        className="pointer-events-none absolute -top-px -right-px border-t-2 border-r-2 border-[#C6F36B]"
      />
      {/* Bottom-left bracket */}
      <span
        aria-hidden="true"
        style={style}
        className="pointer-events-none absolute -bottom-px -left-px border-b-2 border-l-2 border-[#C6F36B]"
      />
      {/* Bottom-right bracket */}
      <span
        aria-hidden="true"
        style={style}
        className="pointer-events-none absolute -bottom-px -right-px border-b-2 border-r-2 border-[#C6F36B]"
      />
      {children}
    </div>
  );
}
