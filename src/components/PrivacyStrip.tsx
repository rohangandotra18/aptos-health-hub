import { Lock, Cpu, EyeOff, WifiOff } from "lucide-react";

const ITEMS = [
  { icon: Lock, label: "End-to-end private" },
  { icon: Cpu, label: "Runs on-device" },
  { icon: EyeOff, label: "No tracking" },
  { icon: WifiOff, label: "Works offline" },
];

export function PrivacyStrip() {
  return (
    <div className="privacy-strip reveal">
      {ITEMS.map(({ icon: Icon, label }) => (
        <div className="privacy-item" key={label}>
          <Icon size={16} strokeWidth={1.9} />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
