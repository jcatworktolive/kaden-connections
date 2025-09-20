import Container from "@/components/Container";
import Link from "next/link";
import { allServices, allGuides } from "contentlayer/generated";

export default function HomePage() {
  const featuredGuides = allGuides.slice(0, 3);
  const services = allServices.sort((a,b) => (a.order ?? 999) - (b.order ?? 999));
  return (
    <Container>
      <section className="py-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Everything you need to make connections, work, and live in Thailand
            </h1>
            <p className="mt-4 text-lg text-slate">
              Real help from an expat–local team with deep contacts across visas, housing, home builds, travel, dating customs, and starting a business.
            </p>
            <div className="mt-6 flex gap-3">
              <Link href="/contact" className="bg-sunset text-black px-5 py-3 rounded-lg no-underline font-semibold hover:bg-glow">Book a Free Discovery Call</Link>
              <a href="https://wa.me/66610687143" className="border border-sand px-5 py-3 rounded-lg no-underline">WhatsApp</a>
            </div>
          </div>
          <div className="justify-self-center">
            <img src="/logo.png" alt="Kaden Connections" className="w-48 h-48" />
          </div>
        </div>
      </section>

      <section className="py-10">
        <h2 className="text-2xl font-semibold mb-6">Services</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {services.map(s => (
            <Link key={s._id} href={`/services/${s.slug}`} className="block no-underline rounded-xl border border-white/10 p-5 hover:border-sand">
              <div className="font-semibold">{s.title}</div>
              <p className="text-sm text-slate mt-2">{s.description}</p>
            </Link>
          ))}
        </div>
        <div className="mt-6">
          <Link href="/services" className="no-underline">See all services →</Link>
        </div>
      </section>

      <section className="py-10">
        <h2 className="text-2xl font-semibold mb-6">Featured Guides</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {featuredGuides.map(g => (
            <Link key={g._id} href={`/guides/${g.slug}`} className="block no-underline rounded-xl border border-white/10 p-5 hover:border-sand">
              <div className="font-semibold">{g.title}</div>
              <p className="text-sm text-slate mt-2">{g.description}</p>
              <div className="text-xs mt-3 text-slate">Updated {new Date(g.updated).toLocaleDateString()} • {g.readTime} min</div>
            </Link>
          ))}
        </div>
        <div className="mt-6">
          <Link href="/guides" className="no-underline">Browse all guides →</Link>
        </div>
      </section>
    </Container>
  );
}
