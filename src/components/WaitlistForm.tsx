import { useState, type FormEvent } from "react";
import { toast } from "sonner";

const STORAGE_KEY = "pearl_waitlist_v1";

type Entry = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  joinedAt: string;
};

function readList(): Entry[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function WaitlistForm() {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const entry: Entry = {
      firstName: String(data.get("firstName") ?? "").trim(),
      lastName: String(data.get("lastName") ?? "").trim(),
      email: String(data.get("email") ?? "").trim().toLowerCase(),
      phone: String(data.get("phone") ?? "").trim() || undefined,
      joinedAt: new Date().toISOString(),
    };

    if (!entry.firstName || !entry.lastName) {
      toast.error("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email)) {
      toast.error("That email doesn't look right.");
      return;
    }

    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 500));

    const list = readList();
    if (list.some((e) => e.email === entry.email)) {
      setSubmitting(false);
      toast.success("You're already on the list. We'll be in touch.");
      form.reset();
      return;
    }

    list.push(entry);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    setSubmitting(false);
    toast.success(`Welcome, ${entry.firstName}. You're #${list.length} on the list.`);
    form.reset();
  };

  return (
    <form className="waitlist-multi" onSubmit={onSubmit} noValidate>
      <div className="waitlist-row">
        <input name="firstName" type="text" placeholder="First name" className="waitlist-input" aria-label="First name" required />
        <input name="lastName" type="text" placeholder="Last name" className="waitlist-input" aria-label="Last name" required />
      </div>
      <input name="email" type="email" placeholder="you@email.com" className="waitlist-input" aria-label="Email address" required />
      <input name="phone" type="tel" placeholder="Phone (optional)" className="waitlist-input" aria-label="Phone number (optional)" />
      <button className="btn btn-brand" type="submit" style={{ width: "100%", marginTop: 2 }} disabled={submitting}>
        {submitting ? "Joining…" : "Join Waitlist"}
      </button>
      <p style={{ fontSize: 12, color: "var(--fg3)", margin: "8px 2px 0", lineHeight: 1.5 }}>
        We'll only use this to invite you to the Pearl beta. No spam, ever.
      </p>
    </form>
  );
}
