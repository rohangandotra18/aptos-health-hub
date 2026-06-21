import { useState } from "react";
import { Plus } from "lucide-react";

const ITEMS = [
  {
    q: "Where does my data live?",
    a: "Entirely on your iPhone. Pearl uses on-device models, so your health signals never touch a server — not even ours.",
  },
  {
    q: "When does the beta open?",
    a: "We're inviting waitlist members in small waves through 2026. Joining early moves you up the queue.",
  },
  {
    q: "Will Pearl come to Android?",
    a: "Eventually. The first release is iPhone-only because on-device intelligence on Apple silicon is what makes Pearl possible today.",
  },
  {
    q: "Is Pearl a medical device?",
    a: "No. Pearl is a personal companion that helps you notice patterns. It does not diagnose or treat any condition.",
  },
  {
    q: "What does it cost?",
    a: "The beta is free for invited members. Pricing for the public release will be announced before launch.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {ITEMS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div className={`faq-item ${isOpen ? "open" : ""}`} key={item.q}>
            <button
              className="faq-q"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
            >
              <span>{item.q}</span>
              <Plus size={18} className="faq-icon" />
            </button>
            <div className="faq-a-wrap">
              <p className="faq-a">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
