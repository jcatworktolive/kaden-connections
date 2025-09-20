import Container from "@/components/Container";
import Link from "next/link";
import { allGuides } from "contentlayer/generated";

export default function GuidesPage() {
  const guides = allGuides.sort((a,b)=> a.title.localeCompare(b.title));
  return (
    <Container>
      <section className="py-16">
        <h1 className="text-3xl font-bold">Guides</h1>
        <p className="text-slate mt-2">Curated, practical how‑tos for visas, housing, building, travel, dating & culture, and starting a business.</p>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {guides.map(g => (
            <Link key={g._id} href={`/guides/${g.slug}`} className="block no-underline rounded-xl border border-white/10 p-5 hover:border-sand">
              <div className="font-semibold">{g.title}</div>
              <p className="text-sm text-slate mt-2">{g.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </Container>
  );
}
