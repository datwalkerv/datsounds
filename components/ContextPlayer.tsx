"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { soft } from "@/lib/motion";
import { Heart, SkipBack, SkipForward, Play, Pause, Volume2, VolumeX } from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";
import { PlayerWaveform } from "@/components/PlayerWaveform";
import { DownloadMenu } from "@/components/DownloadMenu";
import { getCoverUrl, formatTime, cn } from "@/lib/utils";

const iconBtn =
  "grid place-items-center rounded-md p-1.5 text-muted-foreground transition-[color,background-color,transform] hover:bg-accent/50 hover:text-foreground active:scale-95";

export function ContextPlayer() {
  const { state, togglePlay, setVolume, toggleLike, next, prev } = usePlayer();

  const { currentTrack, isPlaying, currentTime, duration, volume, likedIds } = state;

  if (!currentTrack) {
    return (
      <div className="flex h-[72px] items-center justify-center border-t bg-background/90 px-6 backdrop-blur">
        <p className="text-xs text-muted-foreground">Select a track to start listening</p>
      </div>
    );
  }

  const isLiked = likedIds.includes(currentTrack.id);
  const artist = currentTrack.isSfx
    ? currentTrack.genres[0]?.fatherTag ?? "Sound effect"
    : currentTrack.creatives.mainArtists[0]?.name ?? "Unknown";
  const coverUrl = getCoverUrl(currentTrack.coverArt?.baseUrl, currentTrack.coverArt?.sizes, "S");

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={soft}
      className="flex h-[88px] select-none items-center gap-4 border-t bg-background/90 px-4 backdrop-blur"
    >
      {/* Cover + track info */}
      <div className="flex w-[220px] shrink-0 items-center gap-3">
        <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-muted shadow-card">
          {coverUrl && (
            <Image src={coverUrl} alt={currentTrack.title} fill className="object-cover" sizes="48px" unoptimized />
          )}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1">
            <span className="max-w-[130px] truncate text-sm font-medium">{currentTrack.title}</span>
            {isLiked && <Heart size={11} className="shrink-0 fill-current text-foreground" />}
          </div>
          <p className="truncate text-xs text-muted-foreground">{artist}</p>
        </div>
      </div>

      {/* Center: controls + waveform + time */}
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex items-center justify-center gap-4">
          <button onClick={prev} className={iconBtn} title="Previous" aria-label="Previous">
            <SkipBack size={16} />
          </button>
          <button
            onClick={togglePlay}
            className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground shadow-lift transition-transform hover:scale-105 active:scale-95"
            title={isPlaying ? "Pause" : "Play"}
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <Pause size={16} className="fill-current" /> : <Play size={16} className="ml-0.5 fill-current" />}
          </button>
          <button onClick={next} className={iconBtn} title="Next" aria-label="Next">
            <SkipForward size={16} />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-8 shrink-0 text-right text-[11px] tabular-nums text-muted-foreground">
            {formatTime(currentTime)}
          </span>
          <PlayerWaveform waveformUrl={currentTrack.stems.full.waveformUrl} className="h-7 flex-1 rounded" />
          <span className="w-8 shrink-0 text-[11px] tabular-nums text-muted-foreground">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Right: volume + like + download */}
      <div className="flex w-[180px] shrink-0 items-center justify-end gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setVolume(volume === 0 ? 0.8 : 0)}
            className={iconBtn}
            aria-label={volume === 0 ? "Unmute" : "Mute"}
          >
            {volume === 0 ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            aria-label="Volume"
            className="h-1 w-16 cursor-pointer accent-foreground"
          />
        </div>

        <button
          onClick={() => toggleLike(currentTrack)}
          className={cn(iconBtn, isLiked && "text-foreground")}
          title={isLiked ? "Unlike" : "Like"}
          aria-label={isLiked ? "Unlike" : "Like"}
        >
          <Heart size={15} className={isLiked ? "fill-current" : ""} />
        </button>

        <DownloadMenu track={currentTrack} />
      </div>
    </motion.div>
  );
}
