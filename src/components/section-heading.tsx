import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <Reveal
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-forma-red">
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-3xl text-balance text-forma-paper sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-forma-body">{description}</p>
      ) : null}
    </Reveal>
  );
}
