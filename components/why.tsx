import { Terminal } from "@/components/terminal";
import { Container } from "@/components/ui/container";
import { RevealSection } from "@/components/ui/reveal-section";

/**
 * The argument, made once, by the product rather than about it.
 *
 * The terminal types the case for Perch and then hands over the prompt, so
 * there is no headline above it repeating what it is about to say.
 */
export function Why() {
  return (
    <RevealSection id="why" className="pb-24 lg:pb-32">
      <Container>
        <Terminal />
      </Container>
    </RevealSection>
  );
}
