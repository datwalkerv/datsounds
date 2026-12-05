"use client";

import { useState, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Search, X } from "lucide-react";

export function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  // On the SFX page the bar searches sound effects instead of music
  const sfx = usePathname().startsWith("/sfx");

  function handleSearch() {
    const q = query.trim();
    if (!q) return;
    router.push(`${sfx ? "/sfx" : "/search"}?q=${encodeURIComponent(q)}`);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") handleSearch();
    if (e.key === "Escape") {
      setQuery("");
      inputRef.current?.blur();
    }
  }

  function clear() {
    setQuery("");
    inputRef.current?.focus();
  }

  return (
    <div className="flex h-9 w-full max-w-sm items-center gap-2 rounded-lg border bg-card px-3 text-sm shadow-card transition-[border-color,box-shadow] hover:border-foreground/15 focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/20">
      <Search size={14} className="shrink-0 text-muted-foreground" />
      <input
        ref={inputRef}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={sfx ? "Search sound effects…" : "Search tracks…"}
        aria-label={sfx ? "Search sound effects" : "Search tracks"}
        className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
      />
      {query && (
        <button onClick={clear} className="text-muted-foreground transition-colors hover:text-foreground" aria-label="Clear search">
          <X size={13} />
        </button>
      )}
    </div>
  );
}
