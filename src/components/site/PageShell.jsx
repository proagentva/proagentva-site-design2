import Nav from "@/components/site/Nav";
import Footer from "@/components/site/sections/Footer";
import MobileActionBar from "@/components/site/MobileActionBar";

// Design 2: no custom cursor, particles, mouse glow, noise or smooth-scroll — native, fast, readable.
export default function PageShell({ children, autoLight = true }) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0E1733] text-white">
      <Nav />
      <main className={`relative ${autoLight ? "d2-auto" : ""}`}>
        {children}
        <Footer />
      </main>
      <MobileActionBar />
    </div>
  );
}
