// Design 2: small blue eyebrow label (blue on navy, darker blue on white sections).
export default function SectionLabel({ children, className }) {
  return <span className={`inline-flex text-sm font-semibold text-[#5BB8F5] ${className || ""}`}>{children}</span>;
}
