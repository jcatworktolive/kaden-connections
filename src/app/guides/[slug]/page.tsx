import { allGuides } from "contentlayer/generated";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import { useMDXComponent } from "next-contentlayer/hooks";

export const generateStaticParams = () => allGuides.map(g => ({ slug: g.slug }));

export default function GuidePage({ params }: { params: { slug: string }}) {
  const guide = allGuides.find(g => g.slug === params.slug);
  if (!guide) return notFound();
  const MDXContent = useMDXComponent(guide.body.code);
  return (
    <Container>
      <article className="prose prose-invert max-w-none">
        <h1>{guide.title}</h1>
        <p className="text-slate">{guide.description}</p>
        <MDXContent />
      </article>
    </Container>
  );
}
