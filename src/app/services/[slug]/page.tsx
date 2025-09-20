import { allServices } from "contentlayer/generated";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import { useMDXComponent } from "next-contentlayer/hooks";
import Link from "next/link";

export const generateStaticParams = () => allServices.map(s => ({ slug: s.slug }));

export default function ServicePage({ params }: { params: { slug: string }}) {
  const service = allServices.find(s => s.slug === params.slug);
  if (!service) return notFound();
  const MDXContent = useMDXComponent(service.body.code);
  return (
    <Container>
      <article className="prose prose-invert max-w-none">
        <h1>{service.title}</h1>
        <p className="text-slate">{service.description}</p>
        <MDXContent />
        <div className="mt-8">
          <Link href="/contact" className="bg-sunset text-black px-5 py-3 rounded-lg no-underline font-semibold hover:bg-glow">Book a Call</Link>
        </div>
      </article>
    </Container>
  );
}
