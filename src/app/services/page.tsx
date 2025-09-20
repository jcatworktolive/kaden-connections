import Container from "@/components/Container";
import Link from "next/link";
import { allServices } from "contentlayer/generated";

export default function ServicesPage() {
  const services = allServices.sort((a,b) => (a.order ?? 999) - (b.order ?? 999));
  return (
    <Container>
      <section className="py-16">
        <h1 className="text-3xl font-bold">Services</h1>
        <p className="text-slate mt-2">Mentorship and hands‑on help to land on your feet fast.</p>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {services.map(s => (
            <Link key={s._id} href={`/services/${s.slug}`} className="block no-underline rounded-xl border border-white/10 p-5 hover:border-sand">
              <div className="font-semibold">{s.title}</div>
              <p className="text-sm text-slate mt-2">{s.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </Container>
  );
}
