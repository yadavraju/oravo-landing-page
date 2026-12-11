import { ArrowRight, CircleAlert, Clock, Link2Off, Lock, RotateCw, type LucideIcon } from "lucide-react";
import { Band } from "@/components/landing/Band";
import { MarketingShell } from "@/components/landing/MarketingShell";
import { SHELL } from "@/components/landing/shell";
import type { NoteViewResult } from "@/lib/noteShare";

export type UnavailableReason = Exclude<NoteViewResult["kind"], "note">;

const COPY: Record<UnavailableReason, { icon: LucideIcon; title: string; body: string; retry?: boolean }> = {
  invite_only: {
    icon: Lock,
    title: "This note is only available to people invited by email",
    body: "The person who shared it limited access to the people they invited. If you were invited, open the link in your invitation email, or ask them to invite you.",
  },
  not_found: {
    icon: Link2Off,
    title: "This link isn't available",
    body: "It may have been turned off by the person who shared it, or the address may be incomplete. Ask them for a new link.",
  },
  rate_limited: {
    icon: Clock,
    title: "Too many requests",
    body: "This note is getting a lot of requests right now. Try again shortly.",
    retry: true,
  },
  error: {
    icon: CircleAlert,
    title: "We couldn't load this note",
    body: "Something went wrong on our side. Try again shortly.",
    retry: true,
  },
};

/** The page shown instead of a shared note: restricted, turned off, or failed. */
export function NoteUnavailable({ reason, retryHref }: { reason: UnavailableReason; retryHref?: string }) {
  const { icon: Icon, title, body, retry } = COPY[reason];
  return (
    <MarketingShell>
      <Band color="var(--o-band-sand)" className="pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className={`${SHELL} flex flex-col items-center text-center`}>
          <span className="chip h-14 w-14 justify-center !rounded-xl text-ink-soft">
            <Icon aria-hidden="true" className="h-6 w-6" />
          </span>
          <h1 className="display-2 mt-6 max-w-2xl text-ink">{title}</h1>
          <p className="subtitle mx-auto mt-4 max-w-md">{body}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            {retry && retryHref ? (
              <a href={retryHref} className="btn-primary">
                <RotateCw aria-hidden="true" className="h-4 w-4" />
                Try again
              </a>
            ) : null}
            <a href="/notetaker" className={retry && retryHref ? "btn-secondary" : "btn-primary"}>
              Meet Oravo Notetaker
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Band>
    </MarketingShell>
  );
}
