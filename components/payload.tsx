import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { RevealSection } from "@/components/ui/reveal-section";
import { SectionIntro } from "@/components/ui/section-intro";
import {
  PAYLOAD_ENDPOINT,
  PAYLOAD_FIELDS,
  PAYLOAD_FOOTNOTE,
  PAYLOAD_OMITTED,
} from "@/lib/content";

/**
 * The privacy claim, shown rather than asserted.
 *
 * Everywhere else on the page "anonymous" is a word. Here it's the actual
 * request: four keys, printed in full, with the byte count measured off the
 * same data rather than typed in — so the figure can't drift from the thing
 * it describes. What isn't in the body is listed beside it, because the
 * absences are the product.
 *
 * The request sits on the left as a document; the right column annotates it
 * key by key. Same reading order stacked, since the annotations only make
 * sense after you've seen what they annotate.
 */

/** Exactly what goes over the wire — and what the byte count is counting. */
const BODY = `{${PAYLOAD_FIELDS.map((field) => `"${field.key}":"${field.value}"`).join(",")}}`;

export function Payload() {
  return (
    <RevealSection id="payload" className="pb-24 lg:pb-32">
      <Container>
        <SectionIntro
          title="What actually leaves the browser."
          lead="One request per pageview, and this is the whole of it. Four keys, no identifier of any kind, nothing held back for a privacy page written in smaller type."
        />

        <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-8">
          {/* The request itself. */}
          <div
            data-reveal-item="pop"
            className="overflow-hidden rounded-card border border-hairline bg-surface"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-6 py-3.5">
              <Eyebrow>THE REQUEST</Eyebrow>
              <span className="rounded-chip bg-signal-tint px-2 py-1 font-mono text-[10px] font-semibold tracking-[0.08em] text-signal tabular-nums">
                {BODY.length} BYTES
              </span>
            </div>

            <div className="px-6 py-6">
              <p className="m-0 mb-4 font-mono text-[12px] text-secondary">{PAYLOAD_ENDPOINT}</p>

              {/* Printed a key per line to be read; the byte figure above is
                  measured on the minified body that's actually sent. */}
              <pre className="m-0 overflow-x-auto rounded-chip border border-hairline bg-paper px-4 py-4 font-mono text-[12px] leading-[1.9]">
                <span className="text-secondary">{"{"}</span>
                {PAYLOAD_FIELDS.map((field, index) => (
                  <span key={field.key}>
                    {"\n  "}
                    <span className="text-ink">{`"${field.key}"`}</span>
                    <span className="text-secondary">: </span>
                    <span className="text-signal">{`"${field.value}"`}</span>
                    {index < PAYLOAD_FIELDS.length - 1 && (
                      <span className="text-secondary">,</span>
                    )}
                  </span>
                ))}
                {"\n"}
                <span className="text-secondary">{"}"}</span>
              </pre>

              <p className="mt-4 mb-0 text-[12.5px] leading-[1.6] text-hairline-strong">
                Set out a line per key to be read. Sent minified, which is where the{" "}
                {BODY.length} bytes comes from.
              </p>
            </div>

            <div className="border-t border-hairline px-6 py-5">
              <p className="m-0 text-[13px] leading-[1.6] text-secondary">{PAYLOAD_FOOTNOTE}</p>
            </div>
          </div>

          {/* What each key is, then what has no key at all. */}
          <div>
            <dl className="m-0 grid gap-0">
              {PAYLOAD_FIELDS.map((field, index) => (
                <div
                  key={field.key}
                  data-reveal-item="rise"
                  className={
                    index > 0
                      ? "grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 border-t border-hairline py-5"
                      : "grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 pb-5"
                  }
                >
                  {/* Two terms for one description — the key as it's written
                      and the name we'd use out loud — so the chip can hold its
                      own column without a wrapper the <dl> isn't allowed. */}
                  <dt className="col-start-1 row-start-1 row-span-2">
                    <span className="flex size-8 items-center justify-center rounded-chip border border-hairline bg-surface font-mono text-[12px] text-ink">
                      {field.key}
                    </span>
                  </dt>
                  <dt className="col-start-2 row-start-1 text-[14.5px] leading-[1.4] font-medium">
                    {field.name}
                  </dt>
                  <dd className="col-start-2 row-start-2 m-0 mt-1.5 text-[13.5px] leading-[1.6] text-secondary text-pretty">
                    {field.note}
                  </dd>
                </div>
              ))}
            </dl>

            <div data-reveal-item="rise" className="mt-2 border-t border-hairline pt-6">
              <Eyebrow size="md">NO FIELD FOR ANY OF THIS</Eyebrow>
              <ul className="m-0 mt-3.5 flex list-none flex-wrap gap-2 p-0">
                {PAYLOAD_OMITTED.map((field) => (
                  <li
                    key={field}
                    className="rounded-chip bg-warning-tint px-2.5 py-1.5 font-mono text-[10px] tracking-[0.08em] text-warning line-through decoration-warning/60"
                  >
                    {field}
                  </li>
                ))}
              </ul>
              <p className="mt-4 mb-0 max-w-[46ch] text-[13px] leading-[1.6] text-secondary">
                Not stripped later, not anonymised after the fact — never collected, so there is
                nothing to leak, subpoena or ask consent for.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </RevealSection>
  );
}
