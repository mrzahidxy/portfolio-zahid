"use client";

import { useEffect, useState } from "react";
import type { ProfileExperience } from "@/lib/profile-types";
import { useAxiosWithAuth } from "@/helper/request-method";
import DefaultLoader from "./common/DefaultLoader";

interface ExperienceApiResponse {
  success: boolean;
  data: ProfileExperience[];
}

const Experience: React.FC = () => {
  const api = useAxiosWithAuth();
  const [experiences, setExperiences] = useState<ProfileExperience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        const response = await api.get<ExperienceApiResponse>("/experiences");
        setExperiences(response.data.data);
      } catch (error) {
        console.error("Error fetching experiences:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchExperiences();
  }, [api]);

  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-5 md:px-8">
      <div className="border-b border-slate-300 py-7 sm:py-9 dark:border-slate-700">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Professional Experience</h2>
        {loading ? (
          <div className="flex justify-center py-8"><DefaultLoader /></div>
        ) : (
          <ol className="mt-4 border-l border-blue-300 pl-4 dark:border-cyan-800">
            {experiences.map((experience) => (
              <li key={experience.id ?? `${experience.company}-${experience.period}`} className="relative grid gap-1 border-b border-slate-200 py-3 last:border-b-0 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-5 dark:border-slate-800">
                <span aria-hidden="true" className="absolute -left-[21px] top-[19px] size-2.5 rounded-full bg-blue-700 dark:bg-cyan-400" />
                <p className="text-sm font-medium">{experience.period}</p>
                <div>
                  <h3 className="text-lg font-bold leading-tight">{experience.role}</h3>
                  <p className="text-sm font-semibold text-blue-700 dark:text-cyan-300">{experience.company}</p>
                  {experience.summary && <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{experience.summary}</p>}
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
};

export default Experience;
