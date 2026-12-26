/** Public pages with reviewed English editions. Untranslated URLs stay in Korean. */
import blogTranslations from "./blog-translation-index.json";
import { getVisibleEmptySeriesIds } from "./blog-data";
export type Locale = "ko" | "en";

export const TRANSLATED_PATHS = ["/", "/about", "/works", "/contact", "/blog", "/gallery"] as const;
export const TRANSLATED_WORK_SLUGS = ["approved-caption-vs-published", "comma-and-point-in-numbers", "korean-csv-garbled-text", "same-product-posted-twice", "one-date-two-readings", "two-runs-start-at-once", "scheduled-restore-restored-nothing", "automation-stale-instructions", "automation-alert-wording", "one-silent-tab-held-up-posts", "what-ai-reads-in-a-file", "right-format-wrong-answer", "stop-when-login-expires", "automation-off-switch", "automation-dry-run-limits", "stop-when-topic-queue-empty", "automation-api-key-swap", "automation-missed-run-check", "read-back-after-success", "ai-meeting-notes-recording-check", "ai-training-workplace-checklist", "scheduled-post-time-check", "ai-output-reviewer-card", "ai-automation-spend-cap", "season-score-before-trusting", "automation-run-record", "automation-owner-card", "ai-citation-question-layers", "choosing-first-automation-task", "choosing-data-for-ai", "ai-skill-acceptance-tests", "reedo-publication-ledger-gap", "ai-automation-safe-retry", "ai-knowledge-base-world-tree", "ai-skill-job-sheet", "ai-training-task-boundary-map", "muse-dots-automation-migration", "jev-seo-practical-guide", "claude-code-you-should-know", "delegating-work-to-ai-agents", "ai-performance-measurement", "bilingual-page-release-check", "automation-permission-ladder"] as const;

export function getLocale(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "ko";
}

export function withoutLocale(pathname: string): string {
  const path = getLocale(pathname) === "en" ? pathname.slice(3) || "/" : pathname;
  return path.length > 1 ? path.replace(/\/$/, "") : path;
}

export function hasEnglishVersion(pathname: string): boolean {
  const path = withoutLocale(pathname);
  return path === "/education/optical-training/closure-cable-preparation-tray-reentry"
    || path === "/education/optical-training/dome-closure-seal-flash-test"
    || path === "/education/optical-training/connector-inspection-evidence-handover"
    || path === "/education/optical-training/otdr-far-end-connector-evidence"
    || path === "/education/optical-training/splice-protector-tray-compatibility"
    || path === "/education/optical-training/reflectance-orl-sign-and-scope"
    || path === "/education/optical-training/otdr-dual-wavelength-bend-screening"
    || path === "/education/optical-training/otdr-dead-zone-pulse-width"
    || path === "/education/optical-training/otdr-ghost-event-evidence"
    || path === "/education/optical-training/mpo-polarity-method-type-readout"
    || path === "/education/optical-training/live-fiber-identifier-loss-and-detection-limits"
    || path === "/education/optical-training/splicer-estimated-loss-vs-otdr-readout"
    || path === "/education/optical-training/odf-patch-cord-routing-and-labeling"
    || path === "/education/optical-training/cleave-angle-readout-and-cleaver-upkeep"
    || path === "/education/optical-training/splicer-electrode-replacement-arc-calibration"
    || path === "/education/optical-training/closure-cable-anchoring-strength-member"
    || path === "/education/optical-training/splicer-vgroove-lens-cleaning-checks"
    || path === "/education/optical-training/splicer-heater-program-sleeve-shrink-readout"
    || path === "/education/optical-training/vfl-spec-class-label-range-readout"
    || path === "/education/optical-training/plc-splitter-datasheet-loss-uniformity-readout"
    || path === "/education/optical-training/connector-cleaner-label-push-count-readout"
    || path === "/education/optical-training/optical-power-meter-spec-uncertainty-wavelength-readout"
    || path === "/education/optical-training/olts-light-source-spec-output-stability-launch-readout"
    || path === "/education/optical-training/otdr-dynamic-range-spec-conditions-range-readout"
    || path === "/education/optical-training/fiber-inspection-scope-spec-field-of-view-resolution-criteria-readout"
    || path === "/education/optical-training/otdr-distance-accuracy-sampling-resolution-index-spec-readout"
    || path === "/education/optical-training/otdr-loss-linearity-detection-vs-pass-fail-threshold-readout"
    || path === "/education/optical-training/g657-bend-insensitive-fiber-datasheet-macrobend-limits-readout"
    || path === "/education/optical-training/splice-closure-datasheet-splice-capacity-tray-count-cable-port-readout"
    || path === "/education/optical-training/g652d-fiber-datasheet-attenuation-cutoff-pmd-link-design-value-readout"
    || path === "/education/optical-training/rack-fiber-enclosure-datasheet-fiber-count-adapter-panel-splice-capacity-readout"
    || path === "/education/optical-training/optical-connector-datasheet-insertion-loss-return-loss-mating-cycles-readout"
    || path === "/education/optical-training/mpo-connector-datasheet-insertion-loss-basis-pinning-return-loss-mating-cycles-readout"
    || path === "/education/optical-training/outdoor-loose-tube-cable-datasheet-tensile-load-bend-radius-installation-temperature-readout"
    || path === "/education/optical-training/adss-cable-datasheet-span-loading-case-sag-allowable-tension-readout"
    || path === "/education/optical-training/ftth-drop-cable-datasheet-short-long-term-tensile-bend-radius-span-readout"
    || path === "/education/optical-training/ribbon-cable-datasheet-fiber-count-tensile-bend-radius-installation-temperature-readout"
    || path === "/education/optical-training/ftth-access-terminal-datasheet-port-count-splitter-capacity-cable-entry-ip-rating-readout"
    || path === "/education/optical-training/indoor-cable-datasheet-fire-rating-labels-cpr-euroclass-ofnr-ofnp-lszh-readout"
    || path === "/education/optical-training/field-installable-connector-datasheet-loss-basis-cable-range-reterminations-pull-strength-readout"
    || path === "/education/optical-training/air-blown-micro-cable-microduct-datasheet-fill-ratio-definition-duct-id-pressure-tension-bend-readout"
    || path === "/education/optical-training/pon-optical-module-datasheet-launch-power-sensitivity-overload-ber-basis-readout"
    || path === "/education/optical-training/fixed-optical-attenuator-datasheet-tolerance-basis-wavelength-window-return-loss-readout"
    || path === "/education/optical-training/fiber-patch-cord-pigtail-datasheet-length-tolerance-insertion-loss-basis-tensile-bend-radius-readout"
    || path === "/education/optical-training/otdr-launch-cable-box-datasheet-length-selection-connector-loss-reflectance-basis-readout"
    || path === "/education/optical-training/pon-coexistence-element-datasheet-passband-per-port-insertion-loss-basis-isolation-directivity-readout"
    || path === "/education/optical-training/mechanical-splice-datasheet-insertion-loss-basis-return-loss-cleave-condition-fiber-retention-readout"
    || path === "/education/optical-training/fusion-splicer-datasheet-splice-loss-average-basis-time-definition-tension-test-electrode-life-battery-cycles-readout"
    || path === "/education/optical-training/fiber-cleaver-datasheet-cleave-angle-basis-blade-life-count-unit-cleave-length-counter-readout"
    || path === "/education/optical-training/fiber-test-reference-cord-datasheet-reference-grade-connector-loss-basis-verification-limit-return-loss-length-readout"
    || path === "/education/optical-training/variable-optical-attenuator-datasheet-zero-setting-insertion-loss-attenuation-range-accuracy-basis-repeatability-settling-time-readout"
    || path === "/education/optical-training/fiber-stripper-datasheet-coating-diameter-range-strip-length-heating-time-battery-count-inspection-interval-readout"
    || path === "/education/optical-training/mid-span-access-tool-datasheet-tube-diameter-range-groove-boundaries-cut-depth-blade-life-readout"
    || path === "/education/optical-training/pon-power-meter-datasheet-pass-through-insertion-loss-burst-range-uncertainty-reference-level-threshold-set-readout"
    || path === "/education/optical-training/fiber-cable-pulling-grip-break-away-swivel-datasheet-diameter-range-breaking-strength-working-load-break-tolerance-readout"
    || path === "/education/optical-training/polyester-pull-tape-datasheet-breaking-strength-knot-strength-width-environmental-factor-readout"
    || path === "/education/optical-training/fiber-cable-pulling-lubricant-datasheet-friction-test-basis-jacket-compatibility-temperature-range-quantity-formula-readout"
    || path === "/education/optical-training/cable-pulling-tension-meter-datasheet-capacity-accuracy-basis-resolution-overload-calibration-interval-readout"
    || path === "/education/optical-training/cable-pulling-rope-datasheet-breaking-strength-basis-puller-rating-ratio-elongation-splice-readout"
    || path === "/education/optical-training/capstan-cable-puller-datasheet-pull-force-by-capstan-diameter-line-speed-tension-limit-calibration-readout"
    || path === "/education/optical-training/optical-cable-jacket-length-marking-datasheet-tolerance-direction-print-interval-start-number-otdr-length-reconciliation-readout"
    || path === "/education/optical-training/hdpe-innerduct-datasheet-sdr-inside-diameter-definition-safe-pull-strength-basis-bend-radius-friction-coefficient-readout"
    || path === "/education/optical-training/blowing-machine-datasheet-cable-duct-range-pushing-force-speed-pair-pressure-limit-airflow-unit-readout"
    || path === "/education/optical-training/outdoor-fdh-cabinet-datasheet-distribution-ports-feeder-ports-splitter-slots-cable-entrances-nema-rating-readout"
    || path === "/education/optical-training/underground-handhole-pull-box-datasheet-nominal-size-inside-dimensions-tier-design-test-load-box-cover-weight-readout"
    || path === "/education/optical-training/optical-cable-reel-datasheet-flange-drum-diameter-traverse-capacity-basis-gross-weight-drum-bend-diameter-readout"
    || path === "/education/optical-training/microduct-connector-datasheet-outer-inner-diameter-pair-pressure-term-definitions-retention-force-reuse-count-readout"
    || path === "/education/optical-training/adss-dead-end-suspension-clamp-datasheet-diameter-range-boundary-tension-class-holding-strength-basis-span-line-angle-readout"
    || path === "/education/optical-training/duct-plug-seal-datasheet-duct-inside-diameter-range-cable-port-range-pressure-name-time-re-entry-readout"
    || path === "/education/optical-training/compressor-air-dryer-datasheet-free-air-delivery-reference-conditions-aftercooler-correction-factor-direction-dew-point-class-readout"
    || path === "/education/optical-training/optical-cable-datasheet-crush-impact-torsion-load-unit-duration-impact-energy-striking-radius-twist-angle-sample-length-attenuation-limit-readout"
    || path === "/education/optical-training/splice-closure-sealing-datasheet-test-pressure-name-unit-hold-time-water-head-re-entry-count-field-check-pressure-readout"
    || path === "/education/optical-training/01-fiber-types-link-design"
    || path === "/education/optical-training/02-fiber-market-infrastructure"
    || path === "/education/optical-training/01-rf-over-fiber-lecture"
    || path === "/education/vibe-coding/06-ai-standards-file"
    || TRANSLATED_PATHS.some((item) => item === path)
    || TRANSLATED_WORK_SLUGS.some((slug) => path === `/works/${slug}`)
    || blogTranslations.slugs.some((slug) => path === `/blog/${slug}`)
    || blogTranslations.series.some((id) => path === `/blog/series/${id}`)
    || getVisibleEmptySeriesIds().some((id) => path === `/blog/series/${id}`);
}

export function localizePath(pathname: string, locale: Locale): string {
  const path = withoutLocale(pathname);
  if (locale === "ko" || !hasEnglishVersion(path)) return path;
  return path === "/" ? "/en" : `/en${path}`;
}

export function languageAlternates(pathname: string, baseUrl: string) {
  if (!hasEnglishVersion(pathname)) return undefined;
  const korean = `${baseUrl}${localizePath(pathname, "ko")}`;
  return { ko: korean, en: `${baseUrl}${localizePath(pathname, "en")}`, "x-default": korean };
}
