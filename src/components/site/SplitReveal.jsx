// Design 2: headings render as plain text (no letter/word animation). Same props as before.
export default function SplitReveal({ as: Tag = "h2", className, lines }) {
  return (
    <Tag className={className}>
      {lines.map((segs, li) => (
        <span key={li} className="block" style={{ textWrap: "balance" }}>
          {segs.map((seg, si) => (
            <span key={si} style={seg.o ? { color: "#FF6A00" } : undefined} className={seg.o ? "text-[#FF6A00]" : undefined}>
              {seg.t}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
