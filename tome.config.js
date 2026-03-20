/** @type {import('@tomehq/core').TomeConfig} */
export default {
  name: "文档标题",
  theme: {
    preset: "amber",
    mode: "light",
    accent: "#F59E0B",
    fonts: {
      heading: "Inter",
      body: "Inter", 
      code: "JetBrains Mono"
    }
  },
  navigation: [
    {
      group: "开始使用",
      pages: [
        "getting-started/index",
        "getting-started/quickstart",
      ],
    },
    {
      group: "功能介绍",
      pages: [
        "features/index",
      ],
    },
    {
      group: "常见问题",
      pages: [
        "faq/index",
      ],
    },
  ],
};
