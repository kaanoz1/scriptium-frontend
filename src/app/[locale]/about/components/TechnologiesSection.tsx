"use client";

import { TechnologyCard } from "@/app/[locale]/about/components/TechnologyCard";
import { ClientUtils } from "@/util/ClientUtils";
import { instrumentSerif } from "@/fonts";

const TechnologiesSection = () => {
  return (
    <section
      id="technologies-used"
      className="animate-in fade-in slide-in-from-bottom-4 duration-500 rounded-2xl border border-border/60 bg-card/50 p-6 backdrop-blur-sm sm:p-8"
    >
      <header className="mb-6 flex flex-col gap-1">
        <h2 className={`${instrumentSerif.className} text-4xl tracking-tight`}>
          Technologies Used
        </h2>
        <p className="text-sm text-muted-foreground">
          Explore the stack below—each card links to the technology’s official
          website.
        </p>
      </header>

      <div
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
      >
        {ClientUtils.Constants.TechnologiesUsed.map((tech, idx) => (
          <div key={idx} className="h-full">
            <TechnologyCard technology={tech} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechnologiesSection;
