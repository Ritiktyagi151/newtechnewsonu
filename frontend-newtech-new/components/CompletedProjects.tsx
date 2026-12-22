"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, MapPin } from "lucide-react";
import projects from "@/data/completedProjects.json";

export default function CompletedProjects() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="completed-projects" aria-labelledby="projects-title" className="scroll-mt-20 bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-blue-600">
              <span className="h-0.5 w-9 bg-blue-600" /> India &amp; Bhutan
            </p>
            <h2 id="projects-title" className="text-3xl font-black tracking-tight text-[#0B2545] sm:text-4xl lg:text-5xl">
              Completed <span className="text-blue-600">Projects</span>
            </h2>
          </div>
          <button
            type="button"
            aria-controls="project-grid"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-2 rounded-lg border border-blue-600 px-4 py-3 text-sm font-bold text-blue-700 transition-colors hover:bg-blue-600 hover:text-white"
          >
            {expanded ? "Show featured projects" : `View all ${projects.length} projects`}
            <ChevronDown size={18} aria-hidden="true" className={expanded ? "rotate-180" : ""} />
          </button>
        </div>
        <ul id="project-grid" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(expanded ? projects : projects.slice(0, 3)).map(({ location, name, capacity, image }) => (
            <li key={image} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="relative aspect-[3/2] bg-slate-100">
                <Image
                  src={image}
                  alt={`${name} in ${location}`}
                  fill
                  sizes="(min-width: 1280px) 390px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
                  className="object-cover"
                />
                {capacity && (
                  <span className="absolute bottom-0 left-0 rounded-tr-xl bg-[#0B2545] px-5 py-2 text-lg font-bold text-white">
                    {capacity}
                  </span>
                )}
              </div>
              <div className="p-5">
                <p className="flex items-center gap-2 text-sm font-semibold text-blue-700">
                  <MapPin size={16} aria-hidden="true" /> {location}
                </p>
                <h3 className="mt-2 text-xl font-bold leading-tight text-[#0B2545]">{name}</h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
