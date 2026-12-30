"use client";

import React from "react";
import { EXTERNAL_LINKS } from "@/data/links";
import { useUI } from "@/context/UIContext";
import { buildWhatsAppUrl } from "@/lib/format";

type LinkKey = keyof typeof EXTERNAL_LINKS;

interface ExternalLinkActionProps {
  linkKey: LinkKey;
  whatsappMessage?: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}

export function ExternalLinkAction({
  linkKey,
  whatsappMessage = "Hello The Waffle Diaries! I would like to know more.",
  className,
  children,
  ariaLabel,
}: ExternalLinkActionProps) {
  const { openComingSoon } = useUI();
  const config = EXTERNAL_LINKS[linkKey];

  const handleClick = (e: React.MouseEvent) => {
    if (!config.enabled) {
      e.preventDefault();
      openComingSoon({
        badge: "Coming Soon",
        title: config.comingSoonTitle,
        message: config.comingSoonMessage,
      });
      return;
    }

    if (linkKey === "whatsapp") {
      e.preventDefault();
      if (!config.number) {
        openComingSoon({
          badge: "Coming Soon",
          title: config.comingSoonTitle,
          message: config.comingSoonMessage,
        });
        return;
      }
      window.open(
        buildWhatsAppUrl(config.number, whatsappMessage),
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  if (config.enabled && linkKey !== "whatsapp" && config.url) {
    return (
      <a
        href={config.url}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
