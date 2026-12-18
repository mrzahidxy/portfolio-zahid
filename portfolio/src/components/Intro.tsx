import Image from "next/image";
import Link from "next/link";
import HeroWebAppStack from "./HeroWebAppStack";
import type {
  ProfileIntroContent,
  ProfilePersonalDetails,
  ProfilePreferences,
} from "@/lib/profile-types";

interface IntroProps {
  personalDetails: ProfilePersonalDetails;
  preferences: ProfilePreferences;
  content: ProfileIntroContent;
}

export default function Intro({ personalDetails, preferences, content }: IntroProps) {
  const available = preferences.available_for_opportunities;
  const availability = available
    ? content.availability_available
    : content.availability_unavailable;
  const headline = content.headline || personalDetails.title || personalDetails.name;
  const lastSpace = headline.lastIndexOf(" ");

  return (
    <section id="intro" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-24 md:px-8 md:pt-28">
      <div className="grid items-center gap-8 border-b border-slate-300 pb-8 lg:grid-cols-[1.18fr_1fr] lg:pb-10 dark:border-slate-700">
        <div className="min-w-0">
          {availability && (
            <p className="flex items-center gap-2 text-sm font-medium">
              <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ${available ? "bg-emerald-500" : "bg-slate-400"}`} />
              {availability}
            </p>
          )}
          <h1 className="mt-4 break-words text-[clamp(2.125rem,5vw,4.25rem)] font-bold leading-[1.05] tracking-tight">
            {lastSpace > 0 ? (
              <>
                {headline.slice(0, lastSpace)}{" "}
                <span className="text-blue-700 dark:text-cyan-400">{headline.slice(lastSpace + 1)}</span>
              </>
            ) : headline}
          </h1>
          {personalDetails.bio && (
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg">{personalDetails.bio}</p>
          )}
          <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
            {content.primary_cta_label && (
              <Link href="#projects" className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1645df] px-5 font-semibold text-white hover:bg-blue-800 sm:w-auto dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300">
                {content.primary_cta_label} <span aria-hidden="true">↓</span>
              </Link>
            )}
            {content.secondary_cta_label && (
              <Link href="#contact" className="inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">
                {content.secondary_cta_label} <span aria-hidden="true">↗</span>
              </Link>
            )}
          </div>
          {content.highlights.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {content.highlights.map((highlight, index) => (
                <li
                  key={`${index}-${highlight}`}
                  className="max-w-full break-words rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-900 dark:border-cyan-900 dark:bg-cyan-950/50 dark:text-cyan-100"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="relative hidden aspect-[5/4] lg:block">
          {content.image_url ? (
            <Image src={content.image_url} alt="" fill sizes="480px" unoptimized className="object-contain" />
          ) : (
            <HeroWebAppStack />
          )}
        </div>
      </div>
    </section>
  );
}
