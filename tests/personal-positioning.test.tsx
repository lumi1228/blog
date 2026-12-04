/**
 * 校验首页与关于页的三项能力定位、本地化和技术栈隐藏。
 * --- @ty.aicoding@ ---
 */
import { describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import zh from "@/messages/zh-CN.json";
import en from "@/messages/en.json";
import HomePage from "@/app/[locale]/page";
import AboutPage from "@/app/[locale]/about/page";

vi.mock("next-intl/server", () => ({ setRequestLocale: vi.fn() }));
vi.mock("@/lib/db", () => ({
  getPosts: vi.fn().mockResolvedValue({ posts: [], total: 0 }),
  getRandomSiteAvatar: vi.fn().mockResolvedValue(null),
}));
vi.mock("@/components/navbar", () => ({ Navbar: () => null }));
vi.mock("@/components/footer", () => ({ Footer: () => null }));
vi.mock("@/components/home-blog-section", () => ({ HomeBlogSection: () => <section id="blog">Blog</section> }));
vi.mock("@/components/resume-modal", () => ({ ResumeModal: () => <button>Resume</button> }));
vi.mock("@/components/email-contact", () => ({ EmailContact: () => <button>Email</button> }));

describe("个人网站能力定位", () => {
  /**
   * 验证关于页以精简能力卡片呈现经历，不再重复展示项目长文。
   * --- @ty.aicoding@ ---
   */
  it.each([
    ["zh-CN", zh],
    ["en", en],
  ] as const)("首页 %s 展示三项摘要并保留阅读和关于入口", async (locale, messages) => {
    cleanup();
    const page = await HomePage({ params: Promise.resolve({ locale }) });
    render(<NextIntlClientProvider locale={locale} messages={messages}>{page}</NextIntlClientProvider>);
    const capabilities = screen.getByLabelText(messages.home.capabilitiesLabel);
    expect(within(capabilities).getAllByRole("term")).toHaveLength(3);
    expect(screen.getByText(messages.home.capabilities.ai.title)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: messages.home.aboutMe })).toHaveAttribute("href", `/${locale}/about`);
    expect(screen.getByRole("link", { name: messages.home.startReading })).toHaveAttribute("href", "#blog");
    expect(screen.queryByText(/Next\.js|TypeScript|React/)).not.toBeInTheDocument();
  });

  it.each([
    ["zh-CN", zh],
    ["en", en],
  ] as const)("关于页 %s 精简展示能力经验并保留简历入口", async (locale, messages) => {
    cleanup();
    const page = await AboutPage({ params: Promise.resolve({ locale }) });
    render(<NextIntlClientProvider locale={locale} messages={messages}>{page}</NextIntlClientProvider>);
    const capabilities = screen.getByRole("region", { name: messages.about.sectionCapabilities });
    expect(within(capabilities).getAllByRole("article")).toHaveLength(3);
    expect(screen.getByText(messages.about.capabilities.web3.title)).toBeInTheDocument();
    expect(screen.queryByText(/Enterprise AI Code Review|企业级 AI 代码审核平台/)).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Resume" })).toBeInTheDocument();
    expect(screen.queryByText(/Next\.js|TypeScript|React|AI Coding/)).not.toBeInTheDocument();
    expect(screen.queryByText(/2000|48 个/)).not.toBeInTheDocument();
  });
});
