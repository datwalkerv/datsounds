import { fetchSfx } from "@/lib/api";
import { TrackList } from "@/components/TrackList";
import { AudioWaveform } from "lucide-react";
import { Track } from "@/types/track";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Sound effects — datsounds",
  description: "Discover, stream and download sound effects",
};

interface Props {
  searchParams: Promise<{ q?: string }>;
}

export default async function SfxPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = q?.trim().slice(0, 100) ?? "";

  let tracks: Track[] = [];
  let error: string | null = null;

  try {
    tracks = await fetchSfx(query);
  } catch (e) {
    error = "Failed to load sound effects.";
    console.error(e);
  }

  return (
    <div>
      <div className="px-6 py-5 border-b">
        <div className="flex items-center gap-2 mb-1">
          <AudioWaveform size={16} className="text-muted-foreground" />
          <h1 className="text-2xl font-semibold tracking-tight">
            {query ? <>Sound effects for &ldquo;{query}&rdquo;</> : "Sound effects"}
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          {query ? `${tracks.length} result${tracks.length !== 1 ? "s" : ""}` : "Freshly added SFX, newest first"}
        </p>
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
