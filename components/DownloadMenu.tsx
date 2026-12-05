"use client";

import { useState } from "react";
import { Download, Check, Loader2 } from "lucide-react";
import { Track } from "@/types/track";
import { usePlayer } from "@/context/PlayerContext";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const STEM_LABELS: Record<string, string> = {
  full: "Full Song",
  bass: "Bass",
  drums: "Drums",
  instruments: "Instruments",
  melody: "Melody",
};

const STEM_ORDER = ["full", "bass", "drums", "instruments", "melody"] as const;

interface DownloadMenuProps {
  track: Track;
  className?: string;
}

export function DownloadMenu({ track, className }: DownloadMenuProps) {
  const [open, setOpen] = useState(false);
  const [downloading, setDownloading] = useState<string | null>(null);
  const [detailedTrack, setDetailedTrack] = useState<Track | null>(null);
  const [loadingStems, setLoadingStems] = useState(false);
  const { state, markDownloaded } = usePlayer();
  const isDownloaded = state.downloadedIds.includes(track.id);

  async function fetchFullStems() {
    if (detailedTrack || !track.kosmosId || loadingStems) return;

    setLoadingStems(true);
    try {
      const url = `https://www.epidemicsound.com/json/track/kosmos-id/${track.kosmosId}/?segment_types=music-structure%40v2&segment_types=predicted-popular-15sec`;
      const res = await fetch(`/api/proxy?url=${encodeURIComponent(url)}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data && data.stems) {
        setDetailedTrack(data);
      }
    } catch (error) {
      console.error("Failed to fetch detailed track stems:", error);
    } finally {
      setLoadingStems(false);
    }
  }

  async function handleDownload(stemKey: string) {
    const currentTrack = detailedTrack ?? track;
    const stem = currentTrack.stems[stemKey as keyof typeof currentTrack.stems];
    if (!stem || downloading) return;

    const label = STEM_LABELS[stemKey] ?? stemKey;
    const filename = `${currentTrack.title} - ${label} [datsounds].mp3`;

    setDownloading(stemKey);
    setOpen(false);

    try {
      // Use our proxy route to force a real file download without redirecting
      const proxyUrl = `/api/download?url=${encodeURIComponent(stem.lqMp3Url)}&filename=${encodeURIComponent(filename)}`;

      const res = await fetch(proxyUrl);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 10_000);

      markDownloaded(track, stemKey);
      toast.success(`Downloaded "${label}" — ${track.title}`);
    } catch {
      toast.error(`Failed to download "${label}"`);
    } finally {
      setDownloading(null);
    }
  }

  const currentTrack = detailedTrack ?? track;
  const availableStems = STEM_ORDER.filter((key) => !!currentTrack.stems[key]);

  return (
    <div className={cn("relative", className)}>
      <button
        onClick={async (e) => {
          e.stopPropagation();
          const nextOpen = !open;
          setOpen(nextOpen);
          if (nextOpen) {
            await fetchFullStems();
          }
        }}
        disabled={!!downloading}
        className={cn(
          "grid place-items-center p-1.5 rounded-md transition-[color,background-color,transform] hover:bg-accent/50 hover:text-foreground active:scale-95",
          isDownloaded ? "text-success" : "text-muted-foreground",
          downloading && "opacity-50 cursor-wait"
        )}
        title="Download stem"
      >
        {downloading ? (
          <Loader2 size={14} className="animate-spin" />
        ) : isDownloaded ? (
          <Check size={14} />
        ) : (
          <Download size={14} />
        )}
      </button>

      {open && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute bottom-8 right-0 z-50 w-44 rounded-lg border bg-popover p-1 text-popover-foreground shadow-pop animate-pop-in">
            <p className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
              Download stem
            </p>
            {loadingStems ? (
              <div className="flex items-center gap-2 px-2 py-2.5 text-xs text-muted-foreground">
                <Loader2 size={12} className="animate-spin shrink-0" />
                <span>Loading stems...</span>
              </div>
            ) : availableStems.length === 0 ? (
              <div className="px-2 py-2 text-xs text-muted-foreground">
                No stems available
              </div>
            ) : (
              availableStems.map((key) => (
                <button
                  key={key}
                  onClick={() => handleDownload(key)}
                  className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors hover:bg-accent"
                >
                  <Download size={12} className="opacity-60 shrink-0" />
                  {STEM_LABELS[key]}
                </button>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}
