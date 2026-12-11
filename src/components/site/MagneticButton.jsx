// Design 2: plain link button (no magnetic hover effect). Same props as before.
export default function MagneticButton({ href, className, children, ...rest }) {
  return (
    <a href={href} className={className} {...rest}>
      {children}
    </a>
  );
}
