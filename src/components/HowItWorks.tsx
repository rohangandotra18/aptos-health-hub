import { Camera, Sparkles, LineChart } from "lucide-react";

const STEPS = [
  {
    n: "01",
    icon: Camera,
    title: "Capture",
    body: "Snap a meal, log a walk, or just open the app. Pearl reads context from your phone — no spreadsheets, no scales.",
  },
  {
    n: "02",
    icon: Sparkles,
    title: "Understand",
    body: "On-device intelligence connects what you ate, how you slept, and how you felt — into a picture only your phone sees.",
  },
  {
    n: "03",
    icon: LineChart,
    title: "Grow",
    body: "Tiny, honest nudges. Trends over time. The quiet kind of progress that actually compounds.",
  },
];

export function HowItWorks() {
  return (
    <div className="hiw-grid">
      {STEPS.map((s) => {
        const Icon = s.icon;
        return (
          <div className="hiw-card reveal" key={s.n}>
            <div className="hiw-top">
              <span className="hiw-n serif-it">{s.n}</span>
              <span className="hiw-ic">
                <Icon size={18} strokeWidth={1.9} color="var(--accent-b)" />
              </span>
            </div>
            <h3 className="hiw-title">{s.title}</h3>
            <p className="hiw-body">{s.body}</p>
          </div>
        );
      })}
    </div>
  );
}
