import { createLogger } from "@/lib/logger";
import {
  getRecentMediumArticles,
  type MediumArticle,
} from "@/lib/medium-feed";

const MEDIUM_PROFILE_URL = "https://medium.com/@mrzahidxy";
const log = createLogger({ context: "medium-writing" });

export default async function MediumWritingSection() {
  let articles: MediumArticle[] = [];

  try {
    articles = await getRecentMediumArticles();
  } catch (error) {
    log.warn("Unable to load recent Medium articles.", error);
  }

  return (
    <section id="writing" className="mx-auto max-w-6xl scroll-mt-24 px-5 md:px-8">
      <div className="border-b border-slate-300 py-7 sm:py-9 dark:border-slate-700">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Notes from the field</h2>
        {articles.length > 0 ? (
          <ul className="mt-3 divide-y divide-slate-300 dark:divide-slate-700">
            {articles.map((article) => (
              <li key={article.link}>
                <a href={article.link} target="_blank" rel="noreferrer" className="flex min-h-11 items-center justify-between gap-4 py-2 text-sm font-semibold text-blue-700 hover:underline dark:text-cyan-300">
                  {article.title}<span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <a href={MEDIUM_PROFILE_URL} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-blue-700 underline dark:text-cyan-300">All posts on Medium</a>
        )}
      </div>
    </section>
  );
}
