// Design 2: no parallax; renders its children in place.
export default function Parallax({ children, className }) {
  return <div className={className}>{children}</div>;
}
