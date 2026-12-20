export default function Marquee({ items, className = "", separator = "✦" }) {
  const row = [...items, ...items];
  return (
    <div className={`relative flex overflow-hidden ${className}`} aria-hidden="true">
      <div className="flex shrink-0 animate-marquee items-center whitespace-nowrap">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center">
            <span className="px-8">{item}</span>
            <span className="text-lime">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
