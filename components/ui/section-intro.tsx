import { cn } from "@/lib/cn";

/**
 * How every section opens: a real headline and a sentence, on the same measure
 * and the same rhythm each time. Sections carry their own title rather than a
 * numbered running header, so the page reads as prose and not as a spec index.
 */
export function SectionIntro({
  title,
  lead,
  className,
}: {
  title: string;
  lead?: string;
  className?: string;
}) {
  return (
    // A reveal item, so sections that stagger their content always lead with
    // the headline rather than revealing it alongside the cards.
    <div data-reveal-item="rise" className={cn("mb-12 lg:mb-16", className)}>
      <h2 className="m-0 max-w-[22ch] font-display text-[30px] leading-[1.12] font-semibold tracking-[-0.015em] text-pretty lg:text-[40px]">
        {title}
      </h2>
      {lead && (
        <p className="mt-5 mb-0 max-w-[58ch] text-[15px] leading-[1.65] text-secondary text-pretty">
          {lead}
        </p>
      )}
    </div>
  );
}
