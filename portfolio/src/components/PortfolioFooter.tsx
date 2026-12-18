"use client";

import Link from "next/link";
import { usePublicProfile } from "@/context/PublicProfileContext";

export default function PortfolioFooter() {
  const { profile } = usePublicProfile();
  const currentYear = new Date().getFullYear();
  const name = profile.personal_details.name.trim();

  return (
    <footer className="px-5 py-4 text-xs md:px-8">
      <div className="mx-auto flex max-w-[68rem] items-center justify-between gap-3">
        <p>
          © {currentYear}
          {name && ` ${name}`}
        </p>
        <Link
          href="/os"
          className="text-xs font-medium text-slate-500 transition hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
        >
          OS View
        </Link>
      </div>
    </footer>
  );
}
