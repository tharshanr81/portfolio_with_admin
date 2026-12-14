import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { prisma } from '@/lib/prisma';
import { getSiteUrl, parseStringArray, projectPath, publicHttpUrl } from '@/lib/seo';

export const dynamic = 'force-dynamic';

type ProjectPageProps = { params: { slug: string } };

// Do not expose unpublished admin content. React cache deduplicates the
// lookup between generateMetadata and the page during a render.
const getProject = cache(async (slug: string) => {
  return prisma.project.findFirst({ where: { slug, published: true } });
});

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = await getProject(params.slug);
  if (!project) notFound();

  const siteUrl = getSiteUrl();
  const title = project.title;
  const description = (project.summary || project.description).replace(/\s+/g, ' ').trim().slice(0, 160);
  const path = projectPath(project.slug);
  const image = publicHttpUrl(project.thumbnail, siteUrl);

  return {
    title,
    description,
    alternates: siteUrl ? { canonical: path } : undefined,
    openGraph: {
      type: 'website',
      title: `${title} | Tharshan R`,
      description,
      locale: 'en_IN',
      siteName: 'Tharshan R Portfolio',
      ...(siteUrl ? { url: path } : {}),
      ...(image ? { images: [{ url: image, alt: project.title }] } : {}),
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title: `${title} | Tharshan R`,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params.slug);
  if (!project) notFound();

  const technologies = parseStringArray(project.technologies);
  const features = parseStringArray(project.keyFeatures);
  const repository = publicHttpUrl(project.githubUrl);
  const demo = publicHttpUrl(project.liveUrl);

  return (
    <main className="min-h-screen bg-canvas text-primary px-4 sm:px-6 py-12 sm:py-20">
      <article className="max-w-4xl mx-auto">
        <nav aria-label="Breadcrumb" className="text-sm text-secondary mb-10">
          <Link href="/" className="hover:text-purple-400">Home</Link>
          <span aria-hidden="true"> / </span>
          <Link href="/#projects" className="hover:text-purple-400">Projects</Link>
        </nav>
        <p className="inline-flex rounded-full px-3 py-1 text-xs font-mono bg-purple-500/10 text-purple-400 border border-purple-500/20 mb-4">
          {project.status}
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">{project.title}</h1>
        <p className="text-lg leading-relaxed text-secondary mb-8">{project.summary}</p>
        {technologies.length > 0 && (
          <section className="mb-8" aria-labelledby="technologies">
            <h2 id="technologies" className="text-xl font-semibold mb-3">Technologies</h2>
            <ul className="flex flex-wrap gap-2">
              {technologies.map((tech, index) => (
                <li key={index} className="px-3 py-1 rounded-lg text-sm font-mono bg-surface-elevated border border-surface-border">{tech}</li>
              ))}
            </ul>
          </section>
        )}
        <div className="space-y-6">
          <section className="p-6 sm:p-8 rounded-2xl bg-surface border border-surface-border">
            <h2 className="text-xl font-semibold mb-3">Project overview</h2>
            <p className="whitespace-pre-line leading-relaxed text-secondary">{project.description}</p>
          </section>
          {project.problemSolved && (
            <section className="p-6 sm:p-8 rounded-2xl bg-surface border border-surface-border">
              <h2 className="text-xl font-semibold mb-3">Problem solved</h2>
              <p className="whitespace-pre-line leading-relaxed text-secondary">{project.problemSolved}</p>
            </section>
          )}
          {features.length > 0 && (
            <section className="p-6 sm:p-8 rounded-2xl bg-surface border border-surface-border">
              <h2 className="text-xl font-semibold mb-3">Key features</h2>
              <ul className="list-disc pl-5 space-y-2 text-secondary">
                {features.map((feature, index) => <li key={index}>{feature}</li>)}
              </ul>
            </section>
          )}
          {project.architecture && (
            <section className="p-6 sm:p-8 rounded-2xl bg-surface border border-surface-border">
              <h2 className="text-xl font-semibold mb-3">Architecture</h2>
              <p className="whitespace-pre-line leading-relaxed text-secondary">{project.architecture}</p>
            </section>
          )}
        </div>
        <div className="flex flex-wrap gap-4 mt-10">
          {repository && <a href={repository} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-full border border-surface-border bg-surface font-medium">View repository</a>}
          {demo && <a href={demo} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-full bg-purple-600 text-white font-medium">Live demo</a>}
          <Link href="/#contact" className="px-5 py-2.5 rounded-full border border-surface-border bg-surface font-medium">Contact Tharshan</Link>
        </div>
      </article>
    </main>
  );
}
