import Container from "@/components/Container";

export default function ContactPage() {
  return (
    <Container>
      <section className="py-16 prose prose-invert max-w-none">
        <h1>Book a Call</h1>
        <p>Use our booking tool below or message us on WhatsApp.</p>
        <div className="my-6">
          {/* Replace src with your Microsoft Bookings public link */}
          <iframe
            src=""
            className="w-full h-[900px] rounded-xl border border-white/10"
            title="Bookings"
          />
        </div>
        <p><a href="https://wa.me/66610687143">WhatsApp us →</a></p>
      </section>
    </Container>
  );
}
