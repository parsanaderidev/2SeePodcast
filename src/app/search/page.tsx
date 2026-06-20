import { SearchExperience } from "@/components/SearchExperience";

export const metadata = {
  title: "Search",
  description: "Search episodes, topics, guests, and highlights.",
};

export default function SearchPage() {
  return (
    <section className="rail-section border-b border-rail">
      <div className="page-shell section-pad-sm">
        <p className="label mb-3">Discover</p>
        <h1 className="heading mb-2 text-text">Search</h1>
        <p className="mb-10 max-w-lg text-sm text-text-secondary">
          Find episodes, topics, guests, and ideas across 2See.
        </p>
        <SearchExperience />
      </div>
    </section>
  );
}
