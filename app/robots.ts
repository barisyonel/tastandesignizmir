import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";

const aiBotlari = [
  "GPTBot", "ChatGPT-User", "OAI-SearchBot", "ClaudeBot", "Claude-User", "Claude-SearchBot",
  "PerplexityBot", "Perplexity-User", "Google-Extended", "Google-CloudVertexBot", "Applebot-Extended",
  "Bingbot", "Amazonbot", "meta-externalagent", "Meta-ExternalFetcher", "cohere-ai", "DuckAssistBot",
  "YouBot", "CCBot", "Bytespider",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/tesekkurler", "/api/"], other: { "Content-Signal": "search=yes, ai-input=yes, ai-train=yes" } },
      { userAgent: aiBotlari, allow: "/", disallow: ["/tesekkurler", "/api/"] },
    ],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
