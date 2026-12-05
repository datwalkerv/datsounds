import { Download } from "lucide-react";
import { DownloadedClient } from "./DownloadedClient";

export const metadata = {
  title: "Downloaded — datsounds",
  description: "Tracks you have downloaded",
};

export default function DownloadedPage() {
  return (
    <div>
      <div className="px-6 py-5 border-b">
        <div className="flex items-center gap-2 mb-1">
          <Download size={16} className="text-muted-foreground" />
          <h1 className="text-2xl font-semibold tracking-tight">Downloaded</h1>
        </div>
        <p className="text-sm text-muted-foreground">Stems you downloaded, sorted by date</p>
      </div>
      <DownloadedClient />
    </div>
  );
}
