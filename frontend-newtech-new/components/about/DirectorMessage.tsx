import styles from "./Leadership.module.css";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import legacyCompany from "@/data/legacyCompany.json";

const leaders = [
  {
    name: "Atul Khera",
    role: "Founder",
    photo: legacyCompany.founderImage,
    intro: "Atul Khera founded NewTech Steels to help protect water and grain from contamination. Customer feedback guides how he improves tank and silo designs.",
    message: legacyCompany.founder,
  },
  {
    name: "P K Chaudhary",
    role: "Director",
    photo: legacyCompany.directorImage,
    intro: "P K Chaudhary focuses on water conservation and reliable storage for drinking water, industrial treatment and firefighting reserves.",
    message: legacyCompany.director,
  },
];

export default function DirectorMessage() {
  return (
    <section aria-labelledby="leadership-heading" className="bg-slate-50 px-5 py-14 text-[#0B2545] sm:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-blue-600">
          <span className="h-0.5 w-9 bg-blue-600" /> NewTech Steels
        </p>
        <h2 id="leadership-heading" className="mb-8 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
          Our <span className="text-blue-600">Leadership</span>
        </h2>
        <div className="grid items-start gap-6 xl:grid-cols-2">
          {leaders.map(({ name, role, photo, intro, message }) => (
            <article key={name} className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className={styles.profile}>
                <div className={styles.portrait}>
                  <Image src={photo} alt={name} fill sizes="200px" className="object-contain" />
                </div>
                <div className="min-w-0">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-600">{role}</p>
                  <h3 className="text-2xl font-bold tracking-tight">{name}</h3>
                  <p className="mt-3 text-[15px] leading-6 text-slate-600">{intro}</p>
                </div>
              </div>
              <details className="group border-t border-slate-200">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-6 py-4 text-sm font-bold text-blue-700 hover:bg-blue-50 [&::-webkit-details-marker]:hidden">
                  {role}&apos;s Message
                  <ChevronDown aria-hidden="true" size={18} className="transition-transform group-open:rotate-180" />
                </summary>
                <div className="space-y-4 px-6 pb-6 text-[15px] leading-7 text-slate-600">
                  {message.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
