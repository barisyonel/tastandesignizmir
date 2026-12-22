import { anaSorular, sorular } from "@/lib/content";
import { SITE } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    url: SITE,
    inLanguage: "tr-TR",
    faqs: [...anaSorular, ...sorular].map((q) => ({ question: q.s, answer: q.c })),
  });
}
