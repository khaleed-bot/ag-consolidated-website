export default function SectionKicker({ children, className = "", index }) {
  return (
    <p className={`label flex items-center gap-4 text-lime-olive ${className}`}>
      {index ? <span className="tabular-nums opacity-70">{index}</span> : null}
      <span className="h-px w-10 bg-current opacity-60" aria-hidden="true" />
      {children}
    </p>
  );
}
