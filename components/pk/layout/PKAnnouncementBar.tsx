"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { X, HeartHandshake } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import type { AnnouncementSettings } from "@/types/cms";

const FALLBACK_ANNOUNCEMENT: AnnouncementSettings = {
  enabled: true,
  badge: "Winter Relief",
  badge_ur: "موسمِ سرما ریلیف",
  message:
    "Urgent Appeal: Support winter food packages and emergency medical relief across Pakistan districts.",
  message_ur:
    "ہنگامی اپیل: پاکستان بھر کے مستحق اضلاع میں راشن اور ہنگامی امداد کی فراہمی میں مدد کریں۔",
  action_label: "Donate Today",
  action_label_ur: "ابھی عطیہ دیں",
  action_href: "/donate",
  dismissible: true,
};

export function PKAnnouncementBar({
  initialAnnouncement,
  hidden = false,
}: {
  initialAnnouncement?: AnnouncementSettings;
  hidden?: boolean;
}) {
  const [announcement, setAnnouncement] = useState<AnnouncementSettings>(
    initialAnnouncement ?? FALLBACK_ANNOUNCEMENT
  );
  const [dismissedVersion, setDismissedVersion] = useState<string | null>(null);
  const { locale, isUrdu, t } = useI18n();

  useEffect(() => {
    let active = true;

    async function refreshAnnouncement() {
      try {
        const res = await fetch("/api/announcement", { cache: "no-store" });
        if (!res.ok) return;
        const payload = (await res.json()) as {
          ok?: boolean;
          announcement?: AnnouncementSettings;
        };
        if (active && payload.ok && payload.announcement) {
          setAnnouncement(payload.announcement);
        }
      } catch {
        // Keep SSR/fallback announcement if network check fails
      }
    }

    refreshAnnouncement();

    const onFocus = () => {
      refreshAnnouncement();
    };
    window.addEventListener("focus", onFocus);

    return () => {
      active = false;
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  const currentVersion = announcement.updated_at ?? "default";
  const isDismissed =
    announcement.dismissible && dismissedVersion === currentVersion;

  if (hidden || !announcement.enabled || isDismissed) {
    return null;
  }

  const badgeText =
    locale === "ur"
      ? announcement.badge_ur || announcement.badge || t("announcement.badge", "Appeal")
      : announcement.badge || t("announcement.badge", "Appeal");

  const messageText =
    locale === "ur"
      ? announcement.message_ur ||
        announcement.message ||
        t(
          "announcement.message",
          "Urgent Appeal: Support winter food packages and emergency medical relief across Pakistan districts."
        )
      : announcement.message ||
        t(
          "announcement.message",
          "Urgent Appeal: Support winter food packages and emergency medical relief across Pakistan districts."
        );

  const actionText =
    locale === "ur"
      ? announcement.action_label_ur ||
        announcement.action_label ||
        t("announcement.action", "Donate Today")
      : announcement.action_label || t("announcement.action", "Donate Today");

  if (!messageText) return null;

  const href = announcement.action_href || "/donate";
  const isExternal = /^https?:\/\//i.test(href);
  const linkClassName =
    "inline-flex items-center gap-1.5 font-bold text-red-300 hover:text-white underline underline-offset-2 transition-colors shrink-0 text-xs";

  return (
    <div className="relative bg-primary text-white border-b border-white/10 py-2 sm:py-2.5 px-3 sm:px-4 text-xs md:text-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex-1 flex flex-col sm:flex-row items-center justify-center text-center gap-1.5 sm:gap-2.5 pe-7 sm:pe-0">
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 leading-relaxed">
            {badgeText ? (
              <span className="inline-flex items-center gap-1 bg-accent text-white px-2 py-0.5 rounded-full text-[11px] sm:text-xs font-semibold shadow-sm shrink-0">
                <HeartHandshake className="w-3.5 h-3.5" />
                <span>{badgeText}</span>
              </span>
            ) : null}
            <span className="text-white/90 font-medium">{messageText}</span>
            {actionText ? (
              isExternal ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClassName}
                >
                  <span>{actionText}</span>
                  <span aria-hidden="true">{isUrdu ? "←" : "→"}</span>
                </a>
              ) : (
                <Link href={href} className={linkClassName}>
                  <span>{actionText}</span>
                  <span aria-hidden="true">{isUrdu ? "←" : "→"}</span>
                </Link>
              )
            ) : null}
          </div>
        </div>

        {announcement.dismissible ? (
          <button
            type="button"
            onClick={() => setDismissedVersion(currentVersion)}
            className="absolute end-2 top-2 sm:static text-white/70 hover:text-white p-1 rounded-md hover:bg-white/10 transition-colors shrink-0"
            aria-label="Dismiss banner"
          >
            <X className="w-4 h-4" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
