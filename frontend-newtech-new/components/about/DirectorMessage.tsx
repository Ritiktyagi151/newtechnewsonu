import legacyCompany from "@/data/legacyCompany.json";
import Image from "next/image";

export default function DirectorMessage() {
  return (
    <section className="relative bg-[#FFFFFF] py-12 px-6 overflow-hidden">
      {/* Background decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#2563EB]/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#1D4ED8]/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />
      <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-[#60A5FA]/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />

      <div className="relative max-w-6xl mx-auto">
        {/* Section Label */}
        <div className="flex items-center gap-3 mb-14">
          <div className="h-px w-12 bg-gradient-to-r from-[#2563EB] to-[#60A5FA]" />
          <span className="text-[#1D4ED8] text-sm font-semibold tracking-[0.2em] uppercase font-mono">
            About Us
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-[#60A5FA]/40 to-transparent" />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* LEFT: Photo Column */}
          <div className="lg:col-span-4 relative">
            {/* Decorative gold border offset behind photo */}
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-[#60A5FA]/50 rounded-sm z-0" />
            <div className="absolute -top-8 -left-8 w-full h-full border border-[#2563EB]/20 rounded-sm z-0" />

            {/* Photo wrapper */}
            <div className="relative z-10 overflow-hidden rounded-sm shadow-2xl aspect-[3/4]">
              <Image
                src={legacyCompany.directorImage}
                alt="P K Chaudhary"
                fill
                className="object-cover object-top  transition-all duration-700"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/70 via-transparent to-transparent" />
            </div>

            {/* Name tag pinned at bottom */}
            <div className="absolute bottom-0 left-4 right-4 z-20 bg-gradient-to-r from-[#1E40AF] to-[#1D4ED8] px-5 py-4 shadow-xl">
              <p className="text-white font-bold text-lg leading-tight tracking-wide">
                NewTech Steels
              </p>
              <p className="text-[#DBEAFE] text-sm mt-0.5 tracking-widest uppercase font-mono">
               Storage Tank & Silo Solutions
               </p>
            </div>

            {/* ISO badge */}
            <div className="mt-6 ml-4 inline-flex items-center gap-2 bg-white border border-[#60A5FA]/60 rounded-full px-4 py-2 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-[#2563EB]" />
              <span className="text-xs font-semibold text-[#1E3A8A] tracking-widest uppercase font-mono">
                Quality Focused Manufacturing
              </span>
            </div>
          </div>

          {/* RIGHT: Message Column */}
          <div className="lg:col-span-8 flex flex-col justify-start pt-2">

            {/* Heading */}
            <h2 className="text-4xl lg:text-5xl font-extrabold text-[#1C1917] leading-[1.1] mb-3 tracking-tight">
              Director&apos;s{" "}
              <span className="relative inline-block">
                Message
                <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-gradient-to-r from-[#2563EB] to-[#60A5FA]" />
              </span>
            </h2>

            {/* Tagline */}
            <p className="text-[#1D4ED8] font-semibold text-base italic tracking-wide mb-4 font-mono">
              &ldquo;To Evolve is to Last Forever&rdquo;
            </p>

            {/* Big decorative quote mark */}
            <div className="text-[#60A5FA] text-7xl font-serif leading-none mb-1 select-none -ml-1">
              &ldquo;
            </div>

            {/* Message body */}
            <div className="space-y-4 text-[#44403C] leading-relaxed text-[15px]">
              {legacyCompany.director.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>

            {/* Signature block */}
            <div className="mt-10 pt-8 border-t border-[#2563EB]/20">
              <div className="flex items-end gap-6 flex-wrap">
                {/* Signature */}
                <div>
                  <p className="text-[#1E3A8A] text-sm uppercase tracking-widest font-mono mb-1">
                    Warm Regards,
                  </p>
                  <p
                    className="text-3xl text-[#1E40AF] italic"
                    style={{ fontFamily: "Georgia, serif" }}
                  >
                  P K Chaudhary
                  </p>
                  <p className="text-[#1D4ED8] text-xs tracking-[0.25em] uppercase mt-1 font-mono font-semibold">
                   Director
                  </p>
                </div>

                {/* Divider */}
                <div className="h-14 w-px bg-gradient-to-b from-[#2563EB] to-[#60A5FA] mx-2" />

                {/* Company Stats */}
                <div className="flex gap-8">
                  <div>
                    <p className="text-2xl font-extrabold text-[#1E40AF]">6+</p>
                    <p className="text-xs text-[#78716C] uppercase tracking-widest font-mono mt-0.5">
                      Years Experience
                    </p>
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-[#1E40AF]">4</p>
                    <p className="text-xs text-[#78716C] uppercase tracking-widest font-mono mt-0.5">
                      Product Lines
                    </p>
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-[#1E40AF]">2</p>
                    <p className="text-xs text-[#78716C] uppercase tracking-widest font-mono mt-0.5">
                      Locations
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
