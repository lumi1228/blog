/**
 * 关于页以个人介绍与能力方向呈现经历，不展示技术栈或项目清单。
 * --- @ty.aicoding@ ---
 */
import type { Metadata } from "next";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ResumeModal } from "@/components/resume-modal";
import { EmailContact } from "@/components/email-contact";
import { aboutConfig } from "@/config/about";
import { getRandomSiteAvatar } from "@/lib/db";
import { buildAlternates, SITE_NAME } from "@/lib/seo";

/**
 * 关于页的语言路由参数。
 * --- @ty.aicoding@ ---
 */
interface PageProps {
  params: Promise<{ locale: string }>;
}

/**
 * 生成与页面语言一致的个人介绍元数据。
 * --- @ty.aicoding@ ---
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  const isZh = locale === "zh-CN";
  const title = isZh ? `关于 | ${SITE_NAME}` : `About | ${SITE_NAME}`;
  const description = t("tagline");
  const { canonical, languages } = buildAlternates("/about", "/en/about");

  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: { type: "website", locale: isZh ? "zh_CN" : "en_US", title, description },
  };
}

/**
 * 保留服务端头像查询及原有简历授权入口。
 * --- @ty.aicoding@ ---
 */
export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const siteAvatar = await getRandomSiteAvatar();

  return <AboutContent siteAvatar={siteAvatar} />;
}

/**
 * 展示个人简介、三项能力方向与联系方式。
 * --- @ty.aicoding@ ---
 */
function AboutContent({ siteAvatar }: { siteAvatar: string | null }) {
  const t = useTranslations("about");

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="relative isolate overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-soft)] py-14 sm:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 -z-10 h-80 w-80 rounded-full bg-[var(--accent-primary)]/10 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 -z-10 h-px w-2/3 bg-gradient-to-r from-[var(--accent-primary)]/50 via-[var(--accent-secondary)]/20 to-transparent" />
          <div className="mx-auto flex max-w-[1100px] flex-col-reverse items-center gap-10 px-6 sm:flex-row sm:justify-between sm:gap-16">
            <div className="max-w-2xl text-center sm:text-left">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-secondary-hover)]">{t("eyebrow")}</p>
              <p className="mb-2 text-sm font-medium tracking-wider text-[var(--text-tertiary)]">{t("greeting")}</p>
              <h1 className="mb-2 text-5xl font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl" style={{ fontFamily: "var(--font-display)" }}>
                {aboutConfig.name}<span className="text-[var(--accent-primary)]">.</span>
              </h1>
              <p className="mb-5 text-sm text-[var(--text-secondary)]">{aboutConfig.profile.nickname}</p>
              <p className="mb-4 max-w-xl text-xl font-medium leading-relaxed text-[var(--text-primary)] sm:text-2xl">{t("tagline")}</p>
              <p className="max-w-2xl text-sm leading-7 text-[var(--text-secondary)] sm:text-base sm:leading-8">{t("summary")}</p>
              <div className="mt-7"><ResumeModal /></div>
            </div>
            <div className="relative grid h-44 w-44 shrink-0 place-items-center sm:h-56 sm:w-56 lg:h-64 lg:w-64">
              <div aria-hidden="true" className="absolute inset-0 rotate-6 rounded-[2rem] border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/5" />
              <div className="absolute inset-2 -rotate-3 rounded-[1.75rem] border border-[var(--border-default)] bg-[var(--bg-secondary)] shadow-[var(--shadow-lg)]" />
              <div className="absolute inset-4 overflow-hidden rounded-[1.5rem] border border-[var(--border-default)] bg-[var(--bg-secondary)]">
                {siteAvatar ? (
                  <Image src={siteAvatar} alt={t("avatarAlt")} fill sizes="(min-width: 1024px) 224px, (min-width: 640px) 192px, 152px" className="object-cover" priority />
                ) : (
                  <span className="grid h-full place-items-center text-6xl font-bold text-[var(--accent-primary)]" aria-hidden="true">L</span>
                )}
              </div>
              <span aria-hidden="true" className="absolute -bottom-1 -left-3 grid h-11 w-11 place-items-center rounded-2xl border border-[var(--border-default)] bg-[var(--bg-secondary)] text-sm font-bold text-[var(--accent-secondary-hover)] shadow-[var(--shadow-md)]">L.</span>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[1100px] space-y-14 px-6 py-14 sm:space-y-16 sm:py-20">
          <section aria-labelledby="about-capabilities">
            <SectionTitle id="about-capabilities" number="01" title={t("sectionCapabilities")} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {aboutConfig.capabilities.map((key) => (
                <article key={key} className="group relative isolate flex min-h-64 flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-[var(--bg-secondary)] p-6 transition-colors duration-[var(--duration-normal)] hover:border-[var(--accent-primary)]/40 sm:p-7">
                  <span aria-hidden="true" className="pointer-events-none absolute -right-8 -top-10 -z-10 h-36 w-36 rounded-full bg-[var(--accent-primary)]/5 blur-2xl transition-opacity group-hover:opacity-100" />
                  <div className="mb-8 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-[var(--radius-md)] border border-[var(--accent-primary)]/20 bg-[var(--accent-primary)]/10 text-[var(--accent-secondary-hover)]">
                        <CapabilityIcon name={key} />
                      </span>
                      <span className="text-xs font-semibold tracking-[0.14em] text-[var(--accent-secondary-hover)]">{t(`capabilities.${key}.eyebrow`)}</span>
                    </div>
                    <span aria-hidden="true" className="text-sm font-medium text-[var(--text-tertiary)]" style={{ fontFamily: "var(--font-mono)" }}>0{aboutConfig.capabilities.indexOf(key) + 1}</span>
                  </div>
                  <h3 className="mb-3 text-xl font-semibold leading-snug text-[var(--text-primary)]">{t(`capabilities.${key}.title`)}</h3>
                  <p className="max-w-xl text-sm leading-7 text-[var(--text-secondary)] sm:text-base">{t(`capabilities.${key}.description`)}</p>
                  {key === "frontend" && (
                    <ul aria-label={t("capabilities.frontend.focusLabel")} className="mt-auto flex flex-wrap gap-2 pt-7">
                      {(["business", "components", "performance"] as const).map((focus) => (
                        <li key={focus} className="rounded-[var(--radius-full)] border border-[var(--border-default)] bg-[var(--bg-soft)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
                          {t(`capabilities.frontend.highlights.${focus}`)}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="about-contact">
            <SectionTitle id="about-contact" number="02" title={t("sectionContact")} />
            <p className="mb-8 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">{t("contactIntro")}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {aboutConfig.social.map((item) => (
                <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-[var(--bg-secondary)] p-6 transition-colors duration-[var(--duration-fast)] hover:border-[var(--accent-primary)]">
                  <div>
                    <p className="mb-2 text-sm font-medium text-[var(--text-secondary)]">{item.label}</p>
                    <p className="text-base font-medium text-[var(--text-primary)]">{item.handle}</p>
                  </div>
                  <span aria-hidden="true" className="text-xl text-[var(--accent-primary)]">↗</span>
                </a>
              ))}
              <EmailContact label={t("emailLabel")} user={aboutConfig.contactEmail.user} domain={aboutConfig.contactEmail.domain} delay={0} />
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

/**
 * 关于页的紧凑分节标题。
 * --- @ty.aicoding@ ---
 */
function SectionTitle({ id, number, title }: { id: string; number: string; title: string }) {
  return (
    <div className="mb-7 flex items-center gap-4">
      <span aria-hidden="true" className="text-sm font-medium text-[var(--accent-secondary-hover)]" style={{ fontFamily: "var(--font-mono)" }}>{number} /</span>
      <h2 id={id} className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">{title}</h2>
    </div>
  );
}

/**
 * 使用轻量线性图标区分三项能力方向。
 * --- @ty.aicoding@ ---
 */
function CapabilityIcon({ name }: { name: (typeof aboutConfig.capabilities)[number] }) {
  const paths = {
    frontend: "M4 5h16v14H4V5zm0 4h16M8 13l-2 2 2 2m8-4 2 2-2 2",
    ai: "m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3z",
    web3: "M9 8H7a4 4 0 000 8h3m4-8h3a4 4 0 010 8h-2M8 12h8",
  };
  return (
    <svg aria-hidden="true" className="h-6 w-6 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d={paths[name]} />
    </svg>
  );
}
