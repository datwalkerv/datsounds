"use client";

import Image from "next/image";
import { Heart, Mic2, Play, Pause, Check } from "lucide-react";
import { Track } from "@/types/track";
import { usePlayer } from "@/context/PlayerContext";
import { MiniWaveform } from "@/components/MiniWaveform";
import { DownloadMenu } from "@/components/DownloadMenu";
import { formatMs, getCoverUrl, cn } from "@/lib/utils";

interface TrackCardProps {
  track: Track;
  queue: Track[];
  index: number;
}

export function TrackCard({ track, queue, index }: TrackCardProps) {
  const { state, playTrack, togglePlay, toggleLike } = usePlayer();

  const isActive = state.currentTrack?.id === track.id;
  const isLiked = state.likedIds.includes(track.id);
  const isDownloaded = state.downloadedIds.includes(track.id);
  const isPlaying = isActive && state.isPlaying;

  // SFX have no artists; their category (e.g. "Movement") is the useful subtitle
  const artist = track.isSfx
    ? track.genres?.[0]?.fatherTag ?? "Sound effect"
    : track.creatives.mainArtists[0]?.name ?? "Unknown Artist";
  const coverUrl = getCoverUrl(track.coverArt?.baseUrl, track.coverArt?.sizes, "XS");
  const durationSecs = track.length ?? track.durationMs / 1000;

  const genreTag = track.genres?.[0]?.displayTag ?? null;
  const moodTag = track.moods?.[0]?.displayTag ?? null;

  function handleRowClick() {
    if (isActive) {
      togglePlay();
    } else {
      playTrack(track, queue);
    }
  }

  return (
    <div
      className={cn(
        "group mx-2 flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-accent/50",
        isActive && "bg-accent shadow-card hover:bg-accent"
      )}
      onClick={handleRowClick}
    >
      {/* Cover with play/pause overlay */}
      <div className="relative size-10 shrink-0">
        <div className="absolute inset-0 overflow-hidden rounded-md bg-muted shadow-card">
          {coverUrl ? (
            <Image src={coverUrl} alt={track.title} fill className="object-cover" sizes="40px" unoptimized />
          ) : (
            <div className="grid size-full place-items-center text-xs text-muted-foreground">{index + 1}</div>
          )}
        </div>
        <div
          className={cn(
            "absolute inset-0 grid place-items-center rounded-md bg-black/45 transition-opacity duration-150",
            isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          )}
        >
          {isPlaying ? (
            <Pause size={14} className="fill-white text-white" />
          ) : (
            <Play size={14} className="ml-0.5 fill-white text-white" />
          )}
        </div>
      </div>

      {/* Title + artist */}
      <div className="w-[200px] min-w-0 shrink-0">
        <div className="flex items-center gap-1 truncate">
          <span className={cn("truncate text-sm font-medium", isActive && "text-brand")}>{track.title}</span>
          {isLiked && <Heart size={10} className="shrink-0 fill-current text-foreground" />}
          {isDownloaded && <Check size={10} className="shrink-0 text-success" />}
          {track.hasVocals && <Mic2 size={10} className="shrink-0 text-muted-foreground" />}
        </div>
        <div className="truncate text-xs text-muted-foreground">{artist}</div>
      </div>

      {/* Genre / Mood tags */}
      <div className="flex w-[140px] shrink-0 flex-wrap gap-1">
        {genreTag && (
          <span className="max-w-full truncate rounded border bg-secondary px-1.5 py-0.5 text-[10px] text-secondary-foreground">
            {genreTag}
          </span>
        )}
        {moodTag && (
          <span className="max-w-full truncate rounded border px-1.5 py-0.5 text-[10px] text-muted-foreground">
            {moodTag}
          </span>
        )}
      </div>

      {/* Waveform */}
      <div className="min-w-0 flex-1" onClick={(e) => e.stopPropagation()}>
        <MiniWaveform waveformUrl={track.stems.full.waveformUrl} trackId={track.id} duration={durationSecs} />
      </div>

      {/* BPM */}
      <div className="w-12 shrink-0 text-right text-xs tabular-nums text-muted-foreground">
        {track.bpm ? (
          <>
            {track.bpm} <span className="text-[10px]">bpm</span>
          </>
        ) : (
          "—"
        )}
      </div>

      {/* Duration */}
      <div className="w-10 shrink-0 text-right text-xs tabular-nums text-muted-foreground">
        {formatMs(track.durationMs)}
      </div>

      {/* Like */}
      <button
        className={cn(
          "shrink-0 rounded-md p-1.5 transition-[color,background-color,opacity,transform] hover:bg-accent/50 hover:text-foreground active:scale-95",
          isLiked ? "text-foreground" : "text-muted-foreground opacity-0 group-hover:opacity-100"
        )}
        onClick={(e) => {
          e.stopPropagation();
          toggleLike(track);
        }}
        title={isLiked ? "Unlike" : "Like"}
        aria-label={isLiked ? "Unlike" : "Like"}
      >
        <Heart size={14} className={isLiked ? "fill-current" : ""} />
      </button>

      {/* Download */}
      <div className={cn("shrink-0 opacity-0 transition-opacity group-hover:opacity-100", isDownloaded && "opacity-100")}>
        <DownloadMenu track={track} />
      </div>
    </div>
  );
}
