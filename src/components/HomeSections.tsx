"use client";

import { useT } from "@/lib/i18n";
import { fixHref } from "@/lib/links";
import { openChooser } from "@/lib/mascot";

/** Small translated section heads used on the (server) home page. */
export function SectionHead({ title, sub, script }: { title: "doorways" | "moodTitle" | "mapTitle" | "rightNow"; sub?: "moodSub" | "mapHint"; script?: boolean }) {
  const t = useT();
  return (
    <div className="flex items-end justify-between gap-4 flex-wrap">
      <div>
        {script && <span className="block font-script text-brick text-2xl leading-none -mb-1">{t("whereTo")}</span>}
        <h2 className="font-display font-extrabold uppercase text-2xl md:text-3xl tracking-[0.06em] leading-none">{t(title)}</h2>
      </div>
      {sub && <p className="text-ink-soft text-[14px]">{t(sub)}</p>}
    </div>
  );
}

export function FooterLine() {
  const t = useT();
  return (
    <span className="flex flex-col gap-1.5">
      <span>{t("footerLine")}</span>
      <span className="normal-case tracking-normal font-body text-[12px]">
        {t("disclaimer")}{" "}
        <a href={fixHref()} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">
          {t("suggestPlace")}
        </a>
        {" · "}
        <button type="button" onClick={openChooser} className="underline underline-offset-4 hover:text-ink cursor-pointer">
          {t("changeGuide")}
        </button>
      </span>
    </span>
  );
}
