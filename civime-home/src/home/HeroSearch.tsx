import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { CatalogSearch } from "../components/CatalogSearch";

const prompt = "Ask CIVIME or Search projects and engineering services.";

export function HeroSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  return (
    <>
      <form
        className="hero-search"
        role="search"
        aria-label="Search the preview catalog"
        onSubmit={(event) => {
          event.preventDefault();
          setOpen(true);
        }}
      >
        <Search size={21} aria-hidden="true" />
        <label>
          <input
            type="search"
            aria-label="Search projects and engineering services"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {!query && <span aria-hidden="true">{prompt}</span>}
        </label>
        <button type="submit" aria-label="Search catalog" aria-haspopup="dialog">
          <ArrowRight size={20} />
        </button>
      </form>
      {open && <CatalogSearch initialQuery={query.trim()} onClose={() => setOpen(false)} />}
    </>
  );
}
