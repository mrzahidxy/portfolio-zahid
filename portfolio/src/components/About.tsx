import Image from "next/image";
import type {
  ProfileAboutContent,
  ProfilePersonalDetails,
  ProfilePreferences,
} from "@/lib/profile-types";

const formatTitle = (key: string) =>
  key
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

interface AboutProps {
  personalDetails: ProfilePersonalDetails;
  preferences: ProfilePreferences;
  content: ProfileAboutContent;
}

const About: React.FC<AboutProps> = ({
  personalDetails,
  preferences,
  content,
}) => {
  const aboutParagraphs = personalDetails.about_paragraphs;
  const techStack = preferences.tech_stack;

  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 md:px-8">
      <div className="border-b border-slate-300 py-7 sm:py-9 dark:border-slate-700 grid gap-6 md:grid-cols-[.85fr_1.15fr]">
        <div className="flow-root">
          {content.photo_url && (
            <Image
              src={content.photo_url}
              alt={personalDetails.name}
              width={96}
              height={96}
              unoptimized={!content.photo_url.startsWith("/")}
              className="float-right mb-2 ml-4 size-20 rounded-2xl border border-slate-200 object-cover object-top sm:size-24 dark:border-slate-700"
            />
          )}
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{content.heading}</h2>
          {content.intro && <p className="mt-3 text-sm leading-relaxed">{content.intro}</p>}
          {aboutParagraphs.map((paragraph, index) => (
            <p key={index} className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{paragraph}</p>
          ))}
          {personalDetails.location && <p className="mt-3 text-sm font-semibold">{personalDetails.location}</p>}
        </div>
        {Object.keys(techStack).length > 0 && (
          <div className="border-t border-slate-300 pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0 dark:border-slate-700">
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">{content.skills_heading}</h3>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {Object.entries(techStack).map(([group, technologies]) => (
                <div key={group} className="rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700">
                  <h4 className="text-sm font-semibold">{formatTitle(group)}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">{technologies.join(" · ")}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default About;
