import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import ToolCard from "@/components/ToolCard";
import { tools, categories, categoryInfo, type ToolCategory } from "@/data/tools";

const Tools = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const activeCategory = searchParams.get("category") as ToolCategory | null;

  const filtered = useMemo(() => {
    let result = tools;
    if (activeCategory) result = result.filter(t => t.category === activeCategory);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(t => t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q));
    }
    return result;
  }, [activeCategory, search]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8 text-center">
        <h1 className="font-display text-3xl font-bold text-foreground">All Tools</h1>
        <p className="mt-2 text-muted-foreground">{tools.length} free online conversion tools</p>
      </div>

      {/* Search */}
      <div className="mx-auto mb-8 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search tools..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {/* Category Filters */}
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        <button
          onClick={() => setSearchParams({})}
          className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-colors ${
            !activeCategory ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
          }`}
        >
          All ({tools.length})
        </button>
        {categories.map((cat) => {
          const info = categoryInfo[cat];
          const count = tools.filter(t => t.category === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setSearchParams({ category: cat })}
              className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-colors ${
                activeCategory === cat ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {info.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Tools Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="py-20 text-center text-muted-foreground">
          No tools found. Try a different search term.
        </div>
      )}
    </div>
  );
};

export default Tools;
