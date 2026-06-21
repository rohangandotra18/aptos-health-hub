import { useState } from "react";
import { Home, Leaf, Activity, MessageCircle, User } from "lucide-react";

const TABS = [
  { id: "home", label: "Home", icon: Home, title: "Home",
    body: "Everything that matters at a glance, with Pearl right beside you." },
  { id: "nutrition", label: "Nutrition", icon: Leaf, title: "Nutrition",
    body: "Snap a meal, see the story. Pearl understands what you eat without spreadsheets." },
  { id: "body", label: "Body", icon: Activity, title: "Body",
    body: "Movement, sleep, recovery — your physical signal, beautifully composed." },
  { id: "mind", label: "Mind", icon: MessageCircle, title: "Mind",
    body: "A quiet companion for mood, focus, and the small check-ins that add up." },
  { id: "you", label: "You", icon: User, title: "You",
    body: "Your story, your trends, your goals — all in one private place." },
];

export function PearlTabs() {
  const [active, setActive] = useState("home");
  const current = TABS.find((t) => t.id === active)!;
  const ActiveIcon = current.icon;

  return (
    <div className="tabs-stage">
      <div className="tab-peek" key={current.id}>
        <span className="tab-peek-ic">
          <ActiveIcon size={18} strokeWidth={1.9} color="var(--accent-b)" />
        </span>
        <div style={{ textAlign: "left" }}>
          <div className="tab-peek-title">{current.title}</div>
          <div className="tab-peek-body">{current.body}</div>
        </div>
      </div>
      <div className="tabbar" role="tablist" aria-label="Pearl app tabs">
        {TABS.map((t) => {
          const Icon = t.icon;
          const on = active === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={on}
              className={`tabbar-item ${on ? "on" : ""}`}
              onClick={() => setActive(t.id)}
              onMouseEnter={() => setActive(t.id)}
            >
              <span className="tabbar-icpill">
                <Icon size={18} strokeWidth={1.9} color={on ? "var(--accent-b)" : "var(--fg3)"} />
              </span>
              <span className="tabbar-label">{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
