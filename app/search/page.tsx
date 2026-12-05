import { fetchSearch } from "@/lib/api";
import { TrackList } from "@/components/TrackList";
import { Search } from "lucide-react";
import { Track } from "@/types/track";

export const dynamic = "force-dynamic";

interface Props {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";

  if (!query) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
        <Search size={36} className="mb-3 text-muted-foreground/50 animate-float" />
        <p className="text-sm">Enter a search term to discover tracks</p>
      </div>
    );
  }

  let tracks: Track[] = [];
  let error: string | null = null;

  try {
    tracks = await fetchSearch(query);
  } catch (e) {
    error = "Search failed. Please try again.";
    console.error(e);
  }

  return (
    <div>
      <div className="px-6 py-5 border-b">
        <div className="flex items-center gap-2 mb-1">
          <Search size={16} className="text-muted-foreground" />
          <h1 className="text-2xl font-semibold tracking-tight">
            Results for{" "}
            <span className="text-muted-foreground">&ldquo;{query}&rdquo;</span>
          </h1>
        </div>
        {!error && (
          <p className="text-sm text-muted-foreground">
            {tracks.length} track{tracks.length !== 1 ? "s" : ""} found
          </p>
        )}
      </div>

      {error ? (
        <div className="flex items-center justify-center h-48">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      ) : (
        <TrackList tracks={tracks} />
      )}
    </div>
  );
}
