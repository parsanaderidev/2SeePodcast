import { HighlightsBento } from "@/components/home/HighlightsBento";
import { highlights } from "@/lib/data";

export const metadata = { title: "Highlights", description: "Moments from 2See conversations." };

export default function HighlightsPage() {
  return (
    <section className="rail-section border-b border-rail">
      <div className="page-shell section-pad-sm">
        <HighlightsBento highlights={highlights} variant="full" />
      </div>
    </section>
  );
}
