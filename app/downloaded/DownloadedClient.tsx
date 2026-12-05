"use client";

import Image from "next/image";
import { Mic2, Play, Pause, Heart, Download } from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";
import { DownloadMenu } from "@/components/DownloadMenu";
import { formatMs, getCoverUrl, cn } from "@/lib/utils";
import { Track } from "@/types/track";
import { MiniWaveform } from "@/components/MiniWaveform";

const STEM_LABELS: Record<string, string> = {
  full: "Full Song",
  bass: "Bass",
  drums: "Drums",
  instruments: "Instruments",
  melody: "Melody",
};

function DownloadedTrackRow({
  track,
  downloadedAt,
  stemType,
  queue,
  index,
}: {
  track: Track;
  downloadedAt: string;
  stemType: string;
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

  const downloadedDate = new Date(downloadedAt).toLocaleDateString("en-US", {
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
        <div className={cn("absolute inset-0 rounded-md overflow-hidden", "bg-muted shadow-card")}>
          {coverUrl ? (
            <Image src={coverUrl} alt={track.title} fill className="object-cover" sizes="40px" unoptimized />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground text-xs">{index + 1}</div>
          )}
        </div>
        <div className={cn("absolute inset-0 flex items-center justify-center rounded-md bg-black/50 transition-opacity duration-150", isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100")}>
          {isPlaying ? <Pause size={14} className="text-white fill-white" /> : <Play size={14} className="text-white fill-white ml-0.5" />}
        </div>
      </div>

      {/* Title + artist */}
      <div className="min-w-0 w-[200px] shrink-0">
        <div className="flex items-center gap-1 truncate">
          <span className={cn("text-sm font-medium truncate", isActive && "text-brand")}>
            {track.title}
          </span>
          {isLiked && <Heart size={10} className="shrink-0 fill-current text-foreground" />}
          <Download size={10} className="text-muted-foreground shrink-0" />
          {track.hasVocals && <Mic2 size={10} className="text-muted-foreground shrink-0" />}
        </div>
        <div className="text-xs text-muted-foreground truncate">{artist}</div>
      </div>

      {/* Stem type badge */}
      <div className="w-[100px] shrink-0">
        <span className="px-2 py-0.5 rounded-full text-[10px] border bg-secondary text-secondary-foreground">
          {STEM_LABELS[stemType] ?? stemType}
        </span>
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

      {/* Downloaded date */}
      <div className="w-20 text-right text-[10px] text-muted-foreground shrink-0">{downloadedDate}</div>

      {/* Like */}
      <button
        className={cn("shrink-0 rounded-md p-1.5 transition-[color,background-color,opacity,transform] hover:bg-accent/50 hover:text-foreground active:scale-95", isLiked ? "text-foreground" : "text-muted-foreground opacity-0 group-hover:opacity-100")}
        onClick={(e) => { e.stopPropagation(); toggleLike(track); }}
        title={isLiked ? "Unlike" : "Like"}
      >
        <Heart size={14} className={isLiked ? "fill-current" : ""} />
      </button>

      {/* Download again */}
      <div className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
        <DownloadMenu track={track} />
      </div>
    </div>
  );
}

export function DownloadedClient() {
  const { state } = usePlayer();

  // Sort by downloadedAt desc, deduplicate by track+stem combo
  const entries = [...state.downloadedEntries].sort(
    (a, b) => new Date(b.downloadedAt).getTime() - new Date(a.downloadedAt).getTime()
  );

  // Queue = unique tracks only
  const tracks = Array.from(
    new Map(entries.map((e) => [e.track.id, e.track])).values()
  );

  if (!entries.length) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
        <Download size={40} className="mb-3 text-muted-foreground/50 animate-float" />
        <p className="text-sm">No downloaded tracks yet</p>
        <p className="text-xs text-muted-foreground mt-1">Click the ↓ on any track to download stems</p>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-2 border-b mb-1 text-xs text-muted-foreground">
        <div className="w-10 shrink-0">#</div>
        <div className="w-[200px] shrink-0">Title</div>
        <div className="w-[100px] shrink-0">Stem</div>
        <div className="flex-1">Waveform</div>
        <div className="w-12 text-right shrink-0">BPM</div>
        <div className="w-10 text-right shrink-0">Time</div>
        <div className="w-20 text-right shrink-0">Downloaded</div>
        <div className="w-[52px] shrink-0" />
      </div>

      {entries.map((entry, i) => (
        <DownloadedTrackRow
          key={`${entry.track.id}-${entry.stemType}-${entry.downloadedAt}`}
          track={entry.track}
          downloadedAt={entry.downloadedAt}
          stemType={entry.stemType}
          queue={tracks}
          index={i}
        />
      ))}
    </div>
  );
}
