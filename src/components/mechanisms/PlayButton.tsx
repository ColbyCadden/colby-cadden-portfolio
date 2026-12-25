import { Pause, Play } from "lucide-react";

export function PlayButton({
  playing,
  onToggle,
  label,
}: {
  playing: boolean;
  onToggle: () => void;
  label: string;
}) {
  const Icon = playing ? Pause : Play;
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`${playing ? "Pause" : "Play"} ${label}`}
      className="grid h-11 w-11 shrink-0 place-items-center text-paper-muted transition-colors hover:text-paper motion-reduce:hidden"
    >
      <Icon className="h-5 w-5" aria-hidden />
    </button>
  );
}
