import { Heart } from "lucide-react";
import { SavedClient } from "./SavedClient";

export const metadata = {
  title: "Saved — datsounds",
  description: "Your liked and saved tracks",
};

export default function SavedPage() {
  return (
    <div>
      <div className="px-6 py-5 border-b">
        <div className="flex items-center gap-2 mb-1">
          <Heart size={16} className="text-muted-foreground fill-current" />
          <h1 className="text-2xl font-semibold tracking-tight">Saved</h1>
        </div>
        <p className="text-sm text-muted-foreground">Tracks you liked, sorted by date saved</p>
      </div>
      <SavedClient />
    </div>
  );
}
