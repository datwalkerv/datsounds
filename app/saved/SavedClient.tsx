"use client";

import Image from "next/image";
import { Heart, Mic2, Play, Pause, Check } from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";
import { DownloadMenu } from "@/components/DownloadMenu";
import { formatMs, getCoverUrl, cn } from "@/lib/utils";
import { Track } from "@/types/track";
import { MiniWaveform } from "@/components/MiniWaveform";

function SavedTrackRow({
  track,
  savedAt,
  queue,
  index,
}: {
  track: Track;
  savedAt: string;
  queue: Track[];
  index: number;
}) {
  const { state, playTrack, togglePlay, toggleLike } = usePlayer();
  const isActive = state.currentTrack?.id === track.id;
  const isPlaying = isActive && state.isPlaying;
  const isLiked = state.likedIds.includes(track.id);
  const isDownloaded = state.downloadedIds.includes(track.id);
  const artist = track.isSfx ? track.genres?.[0]?.fatherTag ?? "Sound effect" : track.creatives.mainArtists[0]?.name ?? "Unknown Artist";
  const coverUrl = getCoverUrl(track.coverArt?.baseUrl, track.coverArt?.sizes, "XS");
  const durationSecs = track.length ?? track.durationMs / 1000;
  const genreTag = track.genres?.[0]?.displayTag ?? null;
  const moodTag = track.moods?.[0]?.displayTag ?? null;

  const savedDate = new Date(savedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div
      className={cn(
        "group mx-2 flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-accent/50",
        isActive && "bg-accent shadow-card hover:bg-accent"
      )}
      onClick={() => (isActive ? togglePlay() : playTrack(track, queue))}
    >
      {/* Cover */}
      <div className="relative w-10 h-10 shrink-0">
        <div
          className={cn(
            "absolute inset-0 rounded-md overflow-hidden",
            "bg-muted shadow-card"
          )}
        >
          {coverUrl ? (
            <Image src={coverUrl} alt={track.title} fill className="object-cover" sizes="40px" unoptimized />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground text-xs">{index + 1}</div>
          )}
        </div>
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center rounded-md bg-black/50 transition-opacity duration-150",
            isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          )}
        >
          {isPlaying ? (
            <Pause size={14} className="text-white fill-white" />
          ) : (
            <Play size={14} className="text-white fill-white ml-0.5" />
          )}
        </div>
      </div>

      {/* Title + artist */}
      <div className="min-w-0 w-[200px] shrink-0">
        <div className="flex items-center gap-1 truncate">
          <span className={cn("text-sm font-medium truncate", isActive && "text-brand")}>
            {track.title}
          </span>
          <Heart size={10} className="shrink-0 fill-current text-foreground" />
          {isDownloaded && <Check size={10} className="shrink-0 text-success" />}
          {track.hasVocals && <Mic2 size={10} className="text-muted-foreground shrink-0" />}
        </div>
        <div className="text-xs text-muted-foreground truncate">{artist}</div>
      </div>

      {/* Genre/Mood */}
      <div className="w-[120px] shrink-0 flex flex-wrap gap-1">
        {genreTag && (
          <span className="px-1.5 py-0.5 rounded text-[10px] border bg-secondary text-secondary-foreground truncate max-w-full">
            {genreTag}
          </span>
        )}
        {moodTag && (
          <span className="px-1.5 py-0.5 rounded text-[10px] border text-muted-foreground truncate max-w-full">
            {moodTag}
          </span>
        )}
      </div>

      {/* Waveform */}
      <div className="flex-1 min-w-0" onClick={(e) => e.stopPropagation()}>
        <MiniWaveform waveformUrl={track.stems.full.waveformUrl} trackId={track.id} duration={durationSecs} />
      </div>

      {/* BPM */}
      <div className="w-12 text-right text-xs text-muted-foreground shrink-0">
        {track.bpm ? <>{track.bpm} <span className="text-[10px]">bpm</span></> : "—"}
      </div>

      {/* Duration */}
      <div className="w-10 text-right text-xs text-muted-foreground shrink-0 tabular-nums">
        {formatMs(track.durationMs)}
      </div>

      {/* Saved date */}
      <div className="w-20 text-right text-[10px] text-muted-foreground shrink-0">{savedDate}</div>

      {/* Like (unlike) */}
      <button
        className="shrink-0 rounded-md p-1.5 text-foreground transition-[background-color,transform] hover:bg-accent/50 active:scale-95"
        onClick={(e) => { e.stopPropagation(); toggleLike(track); }}
        title="Unlike"
      >
        <Heart size={14} className="fill-current" />
      </button>

      {/* Download */}
      <div className={cn("shrink-0 opacity-0 group-hover:opacity-100 transition-opacity", isDownloaded && "opacity-100")}>
        <DownloadMenu track={track} />
      </div>
    </div>
  );
}

export function SavedClient() {
  const { state } = usePlayer();

  // Sort by savedAt desc
  const entries = [...state.likedEntries].sort(
    (a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime()
  );

  const tracks = entries.map((e) => e.track);

  if (!entries.length) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
        <Heart size={40} className="mb-3 text-muted-foreground/50 animate-float" />
        <p className="text-sm">No saved tracks yet</p>
        <p className="text-xs text-muted-foreground mt-1">Click the ❤ on any track to save it here</p>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-2 border-b mb-1 text-xs text-muted-foreground">
        <div className="w-10 shrink-0">#</div>
        <div className="w-[200px] shrink-0">Title</div>
        <div className="w-[120px] shrink-0">Genre / Mood</div>
        <div className="flex-1">Waveform</div>
        <div className="w-12 text-right shrink-0">BPM</div>
        <div className="w-10 text-right shrink-0">Time</div>
        <div className="w-20 text-right shrink-0">Saved</div>
        <div className="w-[52px] shrink-0" />
      </div>

      {entries.map((entry, i) => (
        <SavedTrackRow
          key={entry.track.id}
          track={entry.track}
          savedAt={entry.savedAt}
          queue={tracks}
          index={i}
        />
      ))}
    </div>
  );
}
