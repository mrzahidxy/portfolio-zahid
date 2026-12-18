import Image from "next/image";

type Props = {
  featured?: boolean;
  project: {
    description: string;
    summary?: string;
    img: string;
    technology: string[];
    githubLink: string;
    liveLink: string;
    title: string;
  };
};

export default function FeatureCard({ project, featured = false }: Props) {
  return (
    <article className={`grid h-full overflow-hidden rounded-xl border border-slate-200 bg-white/30 dark:border-slate-700 dark:bg-[#0e202d] ${featured && project.img ? "md:grid-cols-[1.6fr_1fr] md:items-center" : ""}`}>
      {project.img && (
        <div className="relative aspect-[16/10] overflow-hidden bg-blue-50 dark:bg-[#142e40]">
          <Image
            fill
            sizes={featured ? "(min-width: 768px) 65vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
            src={project.img}
            alt={`${project.title} preview`}
            className="object-contain p-2 sm:p-3"
          />
        </div>
      )}
      <div className={featured ? "p-5 sm:p-7" : "p-4"}>
        <h3 className={featured ? "text-2xl font-bold tracking-tight sm:text-3xl" : "text-lg font-bold tracking-tight"}>{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">{project.summary || project.description}</p>
        {project.technology?.length > 0 && (
          <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{project.technology.join(" · ")}</p>
        )}
        <div className="mt-2 flex flex-wrap gap-x-4 text-sm font-semibold text-blue-700 dark:text-cyan-300">
          {project.liveLink && (
            <a href={project.liveLink} target="_blank" rel="noreferrer" aria-label={`View project: ${project.title}`} className="inline-flex min-h-10 items-center gap-1 underline underline-offset-4">
              View Project <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.githubLink && (
            <a href={project.githubLink} target="_blank" rel="noreferrer" aria-label={`View code: ${project.title}`} className="inline-flex min-h-10 items-center gap-1 underline underline-offset-4">
              View Code <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
