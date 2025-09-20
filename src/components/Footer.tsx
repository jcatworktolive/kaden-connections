export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8 py-10 text-sm text-slate">
        <div className="flex flex-col md:flex-row items-start justify-between gap-6">
          <div>
            <div className="font-semibold">Kaden Connections</div>
            <div className="text-xs mt-1">Thailand • Practical mentorship for living, working, and loving life here.</div>
          </div>
          <div className="text-xs">
            © {new Date().getFullYear()} Kaden Connections. All rights reserved. • <a href="/privacy">Privacy</a> • <a href="/terms">Terms</a>
          </div>
        </div>
      </div>
      <a
        href="https://wa.me/66610687143"
        className="fixed bottom-4 right-4 rounded-full bg-sunset px-5 py-3 font-medium no-underline shadow hover:bg-glow"
        aria-label="Chat on WhatsApp"
      >WhatsApp us</a>
    </footer>
  );
}
