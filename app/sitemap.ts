import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/mdx';
import { getSeriesIdsWithContent } from '@/lib/series-content';
import { getAllWorks } from '@/lib/work-mdx';
import { WORKS_DATA } from '@/lib/works-projects-data';
import { EDUCATION_TRACKS } from '@/lib/education-data';
import { BLOG_SERIES, getVisibleEmptySeriesIds } from '@/lib/blog-data';
import { getCourseStructure } from '@/lib/education-fs';
import { languageAlternates, localizePath, TRANSLATED_PATHS, TRANSLATED_WORK_SLUGS } from '@/lib/i18n';
import { SITE_CONFIG } from '@/lib/seo';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // canonical·hreflang 과 같은 정식 호스트(www)를 쓴다.
  const baseUrl = SITE_CONFIG.url;

  // 메인 페이지 + 모든 서브 페이지
  const mainRoutes = [
    { path: '', priority: 1, changeFrequency: 'weekly' as const },
    { path: '/about', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/services', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/contact', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/blog', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/works', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/company', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/education', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/automation', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/prompts', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/vibe-coding', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/gallery', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/fttx-training', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/apps', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/survey', priority: 0.6, changeFrequency: 'monthly' as const },
    { path: '/newsletter', priority: 0.6, changeFrequency: 'monthly' as const },
    { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/terms', priority: 0.3, changeFrequency: 'yearly' as const },
  ];

  // 블로그 포스트 자동 수집
  const [blogPosts, works, seriesSlugs] = await Promise.all([getAllPosts(), getAllWorks(), getSeriesIdsWithContent()]);

  const hiddenSeriesIds = new Set(
    Object.values(BLOG_SERIES).filter((series) => series.hidden).map((series) => series.id)
  );

  // 프로젝트 시리즈(랜딩 / 프로젝트 / 스텝) 자동 수집
  const projectRoutes: MetadataRoute.Sitemap = [];
  for (const landing of Object.values(WORKS_DATA)) {
    projectRoutes.push({
      url: `${baseUrl}/works/${landing.id}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    });

    for (const project of landing.projects) {
      if (project.hidden) continue;

      projectRoutes.push({
        url: `${baseUrl}/works/${landing.id}/${project.id}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
      });

      for (const step of project.steps) {
        projectRoutes.push({
          url: `${baseUrl}/works/${landing.id}/${project.id}/${step.id}`,
          lastModified: new Date(),
          changeFrequency: 'monthly' as const,
          priority: 0.6,
        });
      }
    }
  }

  // 교육 트랙 / 레슨 자동 수집
  const educationRoutes: MetadataRoute.Sitemap = [];
  for (const track of Object.values(EDUCATION_TRACKS)) {
    if (track.hidden) continue;

    educationRoutes.push({
      url: `${baseUrl}/education/${track.id}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    });

    const course = getCourseStructure(track.id);
    if (!course) continue;

    for (const chapter of course.chapters) {
      for (const lesson of chapter.lessons) {
        educationRoutes.push({
          url: `${baseUrl}/education/${track.id}/${lesson.slug}`,
          ...(languageAlternates(`/education/${track.id}/${lesson.slug}`, baseUrl) ? { alternates: { languages: languageAlternates(`/education/${track.id}/${lesson.slug}`, baseUrl) } } : {}),
          lastModified: new Date(),
          changeFrequency: 'monthly' as const,
          priority: 0.6,
        });
      }
    }
  }

  const englishPosts = await getAllPosts("en");
  const englishSeries = [...new Set([...englishPosts.map(post => post.frontMatter.series).filter((id): id is string => Boolean(id)), ...getVisibleEmptySeriesIds()])].filter(id => !hiddenSeriesIds.has(id));
  const sitemap: MetadataRoute.Sitemap = [
    // 메인 페이지
    ...mainRoutes.map((route) => ({
      url: `${baseUrl}${route.path}`,
      lastModified: new Date(),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      ...(languageAlternates(route.path || '/', baseUrl) ? { alternates: { languages: languageAlternates(route.path || '/', baseUrl) } } : {}),
    })),
    ...TRANSLATED_PATHS.map((path) => ({
      url: `${baseUrl}${localizePath(path, 'en')}`,
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 0.9 : 0.8,
      alternates: { languages: languageAlternates(path, baseUrl) },
    })),
    ...englishPosts.map(post => ({ url: `${baseUrl}/en/blog/${post.slug}`, changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates(`/blog/${post.slug}`, baseUrl) } })),
    ...TRANSLATED_WORK_SLUGS.map(slug => ({ url: `${baseUrl}/en/works/${slug}`, changeFrequency: "monthly" as const, priority: 0.7, alternates: { languages: languageAlternates(`/works/${slug}`, baseUrl) } })),
    ...englishSeries.map(id => ({ url: `${baseUrl}/en/blog/series/${id}`, changeFrequency: "weekly" as const, priority: 0.7, alternates: { languages: languageAlternates(`/blog/series/${id}`, baseUrl) } })),
    // 교육 트랙 (자동)
    ...educationRoutes,
    { url: `${baseUrl}/en/education/optical-training/closure-cable-preparation-tray-reentry`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/closure-cable-preparation-tray-reentry", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/connector-inspection-evidence-handover`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/connector-inspection-evidence-handover", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/otdr-far-end-connector-evidence`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/otdr-far-end-connector-evidence", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/splice-protector-tray-compatibility`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/splice-protector-tray-compatibility", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/reflectance-orl-sign-and-scope`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/reflectance-orl-sign-and-scope", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/otdr-dual-wavelength-bend-screening`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/otdr-dual-wavelength-bend-screening", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/otdr-dead-zone-pulse-width`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/otdr-dead-zone-pulse-width", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/otdr-ghost-event-evidence`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/otdr-ghost-event-evidence", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/mpo-polarity-method-type-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/mpo-polarity-method-type-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/live-fiber-identifier-loss-and-detection-limits`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/live-fiber-identifier-loss-and-detection-limits", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/splicer-estimated-loss-vs-otdr-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/splicer-estimated-loss-vs-otdr-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/odf-patch-cord-routing-and-labeling`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/odf-patch-cord-routing-and-labeling", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/cleave-angle-readout-and-cleaver-upkeep`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/cleave-angle-readout-and-cleaver-upkeep", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/splicer-electrode-replacement-arc-calibration`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/splicer-electrode-replacement-arc-calibration", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/closure-cable-anchoring-strength-member`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/closure-cable-anchoring-strength-member", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/splicer-vgroove-lens-cleaning-checks`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/splicer-vgroove-lens-cleaning-checks", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/splicer-heater-program-sleeve-shrink-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/splicer-heater-program-sleeve-shrink-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/vfl-spec-class-label-range-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/vfl-spec-class-label-range-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/plc-splitter-datasheet-loss-uniformity-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/plc-splitter-datasheet-loss-uniformity-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/connector-cleaner-label-push-count-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/connector-cleaner-label-push-count-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/optical-power-meter-spec-uncertainty-wavelength-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/optical-power-meter-spec-uncertainty-wavelength-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/olts-light-source-spec-output-stability-launch-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/olts-light-source-spec-output-stability-launch-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/otdr-dynamic-range-spec-conditions-range-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/otdr-dynamic-range-spec-conditions-range-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/fiber-inspection-scope-spec-field-of-view-resolution-criteria-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/fiber-inspection-scope-spec-field-of-view-resolution-criteria-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/otdr-distance-accuracy-sampling-resolution-index-spec-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/otdr-distance-accuracy-sampling-resolution-index-spec-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/otdr-loss-linearity-detection-vs-pass-fail-threshold-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/otdr-loss-linearity-detection-vs-pass-fail-threshold-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/g657-bend-insensitive-fiber-datasheet-macrobend-limits-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/g657-bend-insensitive-fiber-datasheet-macrobend-limits-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/splice-closure-datasheet-splice-capacity-tray-count-cable-port-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/splice-closure-datasheet-splice-capacity-tray-count-cable-port-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/g652d-fiber-datasheet-attenuation-cutoff-pmd-link-design-value-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/g652d-fiber-datasheet-attenuation-cutoff-pmd-link-design-value-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/rack-fiber-enclosure-datasheet-fiber-count-adapter-panel-splice-capacity-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/rack-fiber-enclosure-datasheet-fiber-count-adapter-panel-splice-capacity-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/optical-connector-datasheet-insertion-loss-return-loss-mating-cycles-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/optical-connector-datasheet-insertion-loss-return-loss-mating-cycles-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/mpo-connector-datasheet-insertion-loss-basis-pinning-return-loss-mating-cycles-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/mpo-connector-datasheet-insertion-loss-basis-pinning-return-loss-mating-cycles-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/outdoor-loose-tube-cable-datasheet-tensile-load-bend-radius-installation-temperature-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/outdoor-loose-tube-cable-datasheet-tensile-load-bend-radius-installation-temperature-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/adss-cable-datasheet-span-loading-case-sag-allowable-tension-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/adss-cable-datasheet-span-loading-case-sag-allowable-tension-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/ftth-drop-cable-datasheet-short-long-term-tensile-bend-radius-span-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/ftth-drop-cable-datasheet-short-long-term-tensile-bend-radius-span-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/ribbon-cable-datasheet-fiber-count-tensile-bend-radius-installation-temperature-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/ribbon-cable-datasheet-fiber-count-tensile-bend-radius-installation-temperature-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/ftth-access-terminal-datasheet-port-count-splitter-capacity-cable-entry-ip-rating-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/ftth-access-terminal-datasheet-port-count-splitter-capacity-cable-entry-ip-rating-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/indoor-cable-datasheet-fire-rating-labels-cpr-euroclass-ofnr-ofnp-lszh-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/indoor-cable-datasheet-fire-rating-labels-cpr-euroclass-ofnr-ofnp-lszh-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/field-installable-connector-datasheet-loss-basis-cable-range-reterminations-pull-strength-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/field-installable-connector-datasheet-loss-basis-cable-range-reterminations-pull-strength-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/air-blown-micro-cable-microduct-datasheet-fill-ratio-definition-duct-id-pressure-tension-bend-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/air-blown-micro-cable-microduct-datasheet-fill-ratio-definition-duct-id-pressure-tension-bend-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/pon-optical-module-datasheet-launch-power-sensitivity-overload-ber-basis-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/pon-optical-module-datasheet-launch-power-sensitivity-overload-ber-basis-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/fixed-optical-attenuator-datasheet-tolerance-basis-wavelength-window-return-loss-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/fixed-optical-attenuator-datasheet-tolerance-basis-wavelength-window-return-loss-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/fiber-patch-cord-pigtail-datasheet-length-tolerance-insertion-loss-basis-tensile-bend-radius-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/fiber-patch-cord-pigtail-datasheet-length-tolerance-insertion-loss-basis-tensile-bend-radius-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/otdr-launch-cable-box-datasheet-length-selection-connector-loss-reflectance-basis-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/otdr-launch-cable-box-datasheet-length-selection-connector-loss-reflectance-basis-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/pon-coexistence-element-datasheet-passband-per-port-insertion-loss-basis-isolation-directivity-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/pon-coexistence-element-datasheet-passband-per-port-insertion-loss-basis-isolation-directivity-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/mechanical-splice-datasheet-insertion-loss-basis-return-loss-cleave-condition-fiber-retention-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/mechanical-splice-datasheet-insertion-loss-basis-return-loss-cleave-condition-fiber-retention-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/fusion-splicer-datasheet-splice-loss-average-basis-time-definition-tension-test-electrode-life-battery-cycles-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/fusion-splicer-datasheet-splice-loss-average-basis-time-definition-tension-test-electrode-life-battery-cycles-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/fiber-cleaver-datasheet-cleave-angle-basis-blade-life-count-unit-cleave-length-counter-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/fiber-cleaver-datasheet-cleave-angle-basis-blade-life-count-unit-cleave-length-counter-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/fiber-test-reference-cord-datasheet-reference-grade-connector-loss-basis-verification-limit-return-loss-length-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/fiber-test-reference-cord-datasheet-reference-grade-connector-loss-basis-verification-limit-return-loss-length-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/variable-optical-attenuator-datasheet-zero-setting-insertion-loss-attenuation-range-accuracy-basis-repeatability-settling-time-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/variable-optical-attenuator-datasheet-zero-setting-insertion-loss-attenuation-range-accuracy-basis-repeatability-settling-time-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/fiber-stripper-datasheet-coating-diameter-range-strip-length-heating-time-battery-count-inspection-interval-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/fiber-stripper-datasheet-coating-diameter-range-strip-length-heating-time-battery-count-inspection-interval-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/mid-span-access-tool-datasheet-tube-diameter-range-groove-boundaries-cut-depth-blade-life-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/mid-span-access-tool-datasheet-tube-diameter-range-groove-boundaries-cut-depth-blade-life-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/pon-power-meter-datasheet-pass-through-insertion-loss-burst-range-uncertainty-reference-level-threshold-set-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/pon-power-meter-datasheet-pass-through-insertion-loss-burst-range-uncertainty-reference-level-threshold-set-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/fiber-cable-pulling-grip-break-away-swivel-datasheet-diameter-range-breaking-strength-working-load-break-tolerance-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/fiber-cable-pulling-grip-break-away-swivel-datasheet-diameter-range-breaking-strength-working-load-break-tolerance-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/polyester-pull-tape-datasheet-breaking-strength-knot-strength-width-environmental-factor-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/polyester-pull-tape-datasheet-breaking-strength-knot-strength-width-environmental-factor-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/fiber-cable-pulling-lubricant-datasheet-friction-test-basis-jacket-compatibility-temperature-range-quantity-formula-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/fiber-cable-pulling-lubricant-datasheet-friction-test-basis-jacket-compatibility-temperature-range-quantity-formula-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/cable-pulling-tension-meter-datasheet-capacity-accuracy-basis-resolution-overload-calibration-interval-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/cable-pulling-tension-meter-datasheet-capacity-accuracy-basis-resolution-overload-calibration-interval-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/cable-pulling-rope-datasheet-breaking-strength-basis-puller-rating-ratio-elongation-splice-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/cable-pulling-rope-datasheet-breaking-strength-basis-puller-rating-ratio-elongation-splice-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/capstan-cable-puller-datasheet-pull-force-by-capstan-diameter-line-speed-tension-limit-calibration-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/capstan-cable-puller-datasheet-pull-force-by-capstan-diameter-line-speed-tension-limit-calibration-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/optical-cable-jacket-length-marking-datasheet-tolerance-direction-print-interval-start-number-otdr-length-reconciliation-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/optical-cable-jacket-length-marking-datasheet-tolerance-direction-print-interval-start-number-otdr-length-reconciliation-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/hdpe-innerduct-datasheet-sdr-inside-diameter-definition-safe-pull-strength-basis-bend-radius-friction-coefficient-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/hdpe-innerduct-datasheet-sdr-inside-diameter-definition-safe-pull-strength-basis-bend-radius-friction-coefficient-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/blowing-machine-datasheet-cable-duct-range-pushing-force-speed-pair-pressure-limit-airflow-unit-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/blowing-machine-datasheet-cable-duct-range-pushing-force-speed-pair-pressure-limit-airflow-unit-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/outdoor-fdh-cabinet-datasheet-distribution-ports-feeder-ports-splitter-slots-cable-entrances-nema-rating-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/outdoor-fdh-cabinet-datasheet-distribution-ports-feeder-ports-splitter-slots-cable-entrances-nema-rating-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/underground-handhole-pull-box-datasheet-nominal-size-inside-dimensions-tier-design-test-load-box-cover-weight-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/underground-handhole-pull-box-datasheet-nominal-size-inside-dimensions-tier-design-test-load-box-cover-weight-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/optical-cable-reel-datasheet-flange-drum-diameter-traverse-capacity-basis-gross-weight-drum-bend-diameter-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/optical-cable-reel-datasheet-flange-drum-diameter-traverse-capacity-basis-gross-weight-drum-bend-diameter-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/microduct-connector-datasheet-outer-inner-diameter-pair-pressure-term-definitions-retention-force-reuse-count-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/microduct-connector-datasheet-outer-inner-diameter-pair-pressure-term-definitions-retention-force-reuse-count-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/adss-dead-end-suspension-clamp-datasheet-diameter-range-boundary-tension-class-holding-strength-basis-span-line-angle-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/adss-dead-end-suspension-clamp-datasheet-diameter-range-boundary-tension-class-holding-strength-basis-span-line-angle-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/duct-plug-seal-datasheet-duct-inside-diameter-range-cable-port-range-pressure-name-time-re-entry-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/duct-plug-seal-datasheet-duct-inside-diameter-range-cable-port-range-pressure-name-time-re-entry-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/compressor-air-dryer-datasheet-free-air-delivery-reference-conditions-aftercooler-correction-factor-direction-dew-point-class-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/compressor-air-dryer-datasheet-free-air-delivery-reference-conditions-aftercooler-correction-factor-direction-dew-point-class-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/optical-cable-datasheet-crush-impact-torsion-load-unit-duration-impact-energy-striking-radius-twist-angle-sample-length-attenuation-limit-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/optical-cable-datasheet-crush-impact-torsion-load-unit-duration-impact-energy-striking-radius-twist-angle-sample-length-attenuation-limit-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/splice-closure-sealing-datasheet-test-pressure-name-unit-hold-time-water-head-re-entry-count-field-check-pressure-readout`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/splice-closure-sealing-datasheet-test-pressure-name-unit-hold-time-water-head-re-entry-count-field-check-pressure-readout", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/01-fiber-types-link-design`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/01-fiber-types-link-design", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/02-fiber-market-infrastructure`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/02-fiber-market-infrastructure", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/01-rf-over-fiber-lecture`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/01-rf-over-fiber-lecture", baseUrl) } },
    { url: `${baseUrl}/en/education/optical-training/dome-closure-seal-flash-test`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/optical-training/dome-closure-seal-flash-test", baseUrl) } },
    { url: `${baseUrl}/en/education/vibe-coding/06-ai-standards-file`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: languageAlternates("/education/vibe-coding/06-ai-standards-file", baseUrl) } },
    // 프로젝트 시리즈 (자동)
    ...projectRoutes,
    // 블로그 포스트 (자동)
    ...blogPosts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      alternates: { languages: languageAlternates(`/blog/${post.slug}`, baseUrl) },
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...works
      .filter((work) => !hiddenSeriesIds.has(String(work.frontMatter.series ?? '')))
      .map((work) => ({
        url: `${baseUrl}/works/${work.slug}`,
        ...(languageAlternates(`/works/${work.slug}`, baseUrl) ? { alternates: { languages: languageAlternates(`/works/${work.slug}`, baseUrl) } } : {}),
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      })),
    ...[...new Set([...seriesSlugs, ...getVisibleEmptySeriesIds()])]
      .filter((slug) => !hiddenSeriesIds.has(slug))
      .map((slug) => ({
        url: `${baseUrl}/blog/series/${slug}`,
        alternates: { languages: languageAlternates(`/blog/series/${slug}`, baseUrl) },
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
      })),
  ];

  return sitemap;
}
