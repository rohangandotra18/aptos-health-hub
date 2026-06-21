import { useState, type FormEvent } from "react";
import { toast } from "sonner";

export function WaitlistForm() {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("You're on the list. We'll be in touch soon.");
      (e.target as HTMLFormElement).reset();
    }, 600);
  };

  return (
    <form className="waitlist-multi" onSubmit={onSubmit} noValidate>
      <div className="waitlist-row">
        <input type="text" placeholder="First name" className="waitlist-input" aria-label="First name" required />
        <input type="text" placeholder="Last name" className="waitlist-input" aria-label="Last name" required />
      </div>
      <input type="email" placeholder="you@email.com" className="waitlist-input" aria-label="Email address" required />
      <input type="tel" placeholder="Phone (optional)" className="waitlist-input" aria-label="Phone number (optional)" />
      <button className="btn btn-brand" type="submit" style={{ width: "100%", marginTop: 2 }} disabled={submitting}>
        {submitting ? "Joining…" : "Join Waitlist"}
      </button>
    </form>
  );
}
