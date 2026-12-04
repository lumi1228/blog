/**
 * 关于页的公开身份与内容顺序，文案统一维护在 messages 中。
 * 头像由 site_avatars 管理，简历数据仍通过原有授权入口获取。
 * --- @ty.aicoding@ ---
 */
export const aboutConfig = {
  name: "lumi",
  profile: {
    nickname: "小咸菜",
  },
  capabilities: ["frontend", "ai", "web3"],
  social: [
    { label: "GitHub", href: "https://github.com/lumi1228", handle: "@lumi1228" },
  ],
  // 点击后拼接邮箱，避免直接在静态 HTML 中公开。
  contactEmail: {
    user: "lumiya1228",
    domain: "gmail.com",
  },
} as const;
