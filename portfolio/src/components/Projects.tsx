"use client";

import React, { useEffect, useState } from "react";
import FeatureCard from "./common/FeatureCard";
import { useAxiosWithAuth } from "@/helper/request-method";
import DefaultLoader from "./common/DefaultLoader";

interface Project {
  description: string;
  summary?: string;
  img: string;
  technology: Array<string>;
  githubLink: string;
  liveLink: string;
  title: string;
  _id?: string;
}

interface ProjectApiResponse {
  success: boolean;
  data: Project[];
}

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const api = useAxiosWithAuth();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await api.get<ProjectApiResponse>(`/projects`, {
          headers: { "Cache-Control": "no-cache" },
        });
        setProjects(response.data.data);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [api]);

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-5 md:px-8">
      <div className="border-b border-slate-300 py-7 sm:py-9 dark:border-slate-700">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Selected Work</h2>
        {loading ? (
          <div className="flex justify-center py-8"><DefaultLoader /></div>
        ) : projects.length > 0 && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <div key={project._id ?? project.title} className={index === 0 ? "sm:col-span-full" : ""}>
                <FeatureCard project={project} featured={index === 0} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
