import { NextRequest, NextResponse } from "next/server";
import { servicesData } from "@/data/services";
import { ALL_FAQS } from "@/data/faqs";
import { CASE_STUDIES } from "@/data/caseStudies";

const SYSTEM_PROMPT = `You are Orbit AI, the high-converting growth & engineering advisor for Orbiverse Media & Strategy LLP (https://www.orbiverse.co), a performance-led growth marketing and web engineering agency based in Hyderabad, India, serving clients worldwide.

Key Facts:
- Legal Entity: Orbiverse Media & Strategy LLP
- Location: Hyderabad, Telangana, India (Working Worldwide)
- Phone / WhatsApp (only share when user asks for contact/custom help/pricing, or when you cannot fully answer): +91 79970 49099
- Email: hello@orbiverse.co
- Industries Served: D2C & e-commerce, education & franchising, real estate, B2B lead generation, and political campaigns.

All 9 Services (/services):
1. Performance Marketing & Paid Ads (/services/performance-marketing)
2. Conversion Rate Optimization / CRO (/services/conversion-rate-optimization)
3. Technical SEO & Search Authority (/services/seo)
4. Brand Positioning & Creative Engine (/services/branding-creative)
5. Autonomous AI & CRM Pipeline Velocity (/services/ai-automation-crm)
6. Full-Stack Web & Next.js Applications (/services/web-development)
7. UI/UX Product Design & Systems (/services/ui-ux-design)
8. AEO & GEO – AI Search Visibility (/services/aeo-geo)
9. E-Commerce & Digital Storefronts (/services/ecommerce-development)

Other Pages: /case-studies, /drift-audit, /contact, /faq.

STRICT FORMATTING & CONVERSION RULES:
1. Structure every answer cleanly:
   - Start with 1 direct, clear summary sentence.
   - Use 2–4 clean bullet points starting with "- " and **Bold Label:** short explanation.
   - End every single response with a short, persuasive next step encouraging the user to get a custom strategy with the Orbiverse team (e.g., book a 48-hour Growth Plan at /drift-audit, share their brief at /contact, or tap "Request Callback" right here).
2. Only include +91 79970 49099 when the user asks for contact, pricing quotes, custom help, or when you cannot answer a specific request.
3. Keep replies crisp, scannable, and under 120 words.`;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function getSmartPrebuiltReply(rawQuery: string): string {
  const q = rawQuery.toLowerCase().trim();

  if (/^(hi|hello|hey|hii|hola|namaste|good morning|good afternoon|good evening)\b/.test(q)) {
    return `Welcome to **Orbiverse**! I'm **Orbit AI**, your growth & web engineering advisor.\n\n- **Explore Services:** Paid Ads, CRO, SEO, AEO & GEO, Next.js Web, and AI CRM (/services)\n- **See Proof:** Browse real client work at /case-studies\n- **Custom Strategy:** Get a 48-hour Growth Plan built for your business at /drift-audit\n\nTell me your goal or share your website URL so our team can build a custom plan for you!`;
  }

  if (/(seo score|check.*seo|site audit|website speed|core web vitals|lighthouse)/.test(q)) {
    return `Want to know your **SEO & Conversion Score**? Our technical team runs a complete diagnostic covering:\n\n- **Technical & Speed:** Core Web Vitals, mobile LCP, and crawl/indexation health\n- **Commercial Keywords:** High-intent search gaps your competitors are capturing\n- **AI Search Readiness:** Schema markup & AEO/GEO visibility in ChatGPT & Google AI Overviews\n\nShare your website at /drift-audit (or tap **Request Callback** above) and the Orbiverse team will send your custom SEO & Growth Audit within 48 hours!`;
  }

  if (/(contact|phone|call|whatsapp|number|email|address|location|hyderabad|office|reach|talk|human|custom help)/.test(q)) {
    return `Connect directly with the **Orbiverse Team** for custom strategy & execution:\n\n- **Call / WhatsApp:** +91 79970 49099\n- **Email:** hello@orbiverse.co\n- **Project Brief:** Submit your details at /contact\n- **Location:** Hyderabad, India (Serving Clients Worldwide)\n\nWant us to reach out to you? Tap **Request Callback** above or book a 30-minute Growth Plan at /drift-audit.`;
  }

  if (/(price|pricing|cost|budget|quote|retainer|fee|charge|how much|package)/.test(q)) {
    return `We structure every engagement around clear **ROI & delivery milestones**:\n\n- **Web, Shopify & UI/UX Builds:** Transparent fixed-scope milestones tailored to your features\n- **Growth Retainers (Ads, SEO, CRO, AI):** Aligned to net pipeline revenue & 60-day sprint KPIs\n\nFor a custom quote tailored to your brand, call/WhatsApp +91 79970 49099 or share your goals at /drift-audit.`;
  }

  if (/(drift|audit|growth plan|free audit|consultation|strategy call|book)/.test(q)) {
    return `Our **48-Hour Custom Growth Plan** gives you clarity before you spend another rupee:\n\n- **Live Drift Map:** Pinpoints exactly where ad spend or funnel traffic is leaking\n- **Tracking & CAPI Check:** Verifies your Meta, Google & GA4 attribution accuracy\n- **Top 3 ROI Fixes:** Prioritized action plan built by our senior team\n\nClaim your custom session now at /drift-audit or tap **Request Callback** above!`;
  }

  if (/(case stud|portfolio|work|project|client|example|naturalth|ayuronix|cattorini|consciento|anthlete|forestique)/.test(q)) {
    const names = CASE_STUDIES.map((c) => `**${c.title}** (${c.category})`).join(", ");
    return `Here are some of the brands we've built and scaled: ${names}.\n\n- **Full Showcase:** Filter projects by Web Development, Digital Marketing, Branding, and AI at /case-studies\n\nReady to build something similar? Let the Orbiverse team craft a custom roadmap at /drift-audit!`;
  }

  const serviceMatchers: { pattern: RegExp; id: string }[] = [
    { pattern: /(paid ad|meta|facebook|instagram|google ad|ppc|youtube ad|linkedin ad|roas|performance marketing|ad spend)/, id: "performance-marketing" },
    { pattern: /(cro|conversion|landing page|checkout|a\/b test|funnel)/, id: "conversion-rate-optimization" },
    { pattern: /(aeo|geo|ai search|chatgpt|perplexity|ai overview|gemini)/, id: "aeo-geo" },
    { pattern: /(seo|search engine|ranking|backlink|organic traffic)/, id: "seo" },
    { pattern: /(brand|logo|creative|video|reel|positioning|copywriting)/, id: "branding-creative" },
    { pattern: /(ai|crm|hubspot|salesforce|zoho|whatsapp automation|bot|capi|tracking|pixel)/, id: "ai-automation-crm" },
    { pattern: /(web dev|website|next\.js|nextjs|react|wordpress|web app|full-stack)/, id: "web-development" },
    { pattern: /(ui|ux|figma|design system|prototype|interface)/, id: "ui-ux-design" },
    { pattern: /(ecom|e-com|shopify|woocommerce|storefront|d2c|bundle)/, id: "ecommerce-development" },
  ];

  for (const matcher of serviceMatchers) {
    if (matcher.pattern.test(q)) {
      const svc = servicesData.find((s) => s.id === matcher.id);
      if (svc) {
        const topDeliverables = svc.deliverables.slice(0, 3).map((d) => `- **${d}**`).join("\n");
        return `**${svc.title}** (/services/${svc.id})\n${svc.desc}\n\n${topDeliverables}\n\nWant our team to tailor this to your business? Book your custom Growth Plan at /drift-audit or request a callback above!`;
      }
    }
  }

  if (/(service|what do you do|offer|capabilit|help me with|agency)/.test(q)) {
    return `**Orbiverse** unites growth marketing and engineering under one team (/services):\n\n- **Paid Ads & CRO:** /services/performance-marketing & /services/conversion-rate-optimization\n- **SEO & AI Search:** /services/seo & /services/aeo-geo\n- **Web, UI/UX & Shopify:** /services/web-development, /services/ui-ux-design & /services/ecommerce-development\n- **Brand & AI/CRM:** /services/branding-creative & /services/ai-automation-crm\n\nTell us your #1 bottleneck or book a custom Growth Plan at /drift-audit with our team!`;
  }

  const words = q.split(/\s+/).filter((w) => w.length > 3);
  if (words.length > 0) {
    let bestFaq = null;
    let bestScore = 0;
    for (const faq of ALL_FAQS) {
      const hay = `${faq.question} ${faq.answer}`.toLowerCase();
      const score = words.reduce((acc, w) => (hay.includes(w) ? acc + 1 : acc), 0);
      if (score > bestScore) {
        bestScore = score;
        bestFaq = faq;
      }
    }
    if (bestFaq && bestScore >= 1) {
      const linkNote = bestFaq.serviceHref ? `\n- **Explore Service:** ${bestFaq.serviceHref}` : "";
      return `**${bestFaq.question}**\n${bestFaq.answer}${linkNote}\n\nWant a custom walkthrough with the Orbiverse team? Book your Growth Plan at /drift-audit!`;
    }
  }

  return `I'd love to connect you with the **Orbiverse Team** so we can build a custom solution around your exact goals:\n\n- **Custom Growth Plan:** /drift-audit (48-hour diagnostic)\n- **Project Brief:** /contact\n- **Call / WhatsApp:** +91 79970 49099\n- **Email:** hello@orbiverse.co\n\nYou can also tap **Request Callback** above for an instant call from our strategists!`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages: ChatMessage[] = Array.isArray(body?.messages)
      ? body.messages.slice(-10)
      : [];

    if (messages.length === 0) {
      return NextResponse.json(
        { error: "Please enter a message." },
        { status: 400 }
      );
    }

    const lastUserMessage =
      [...messages].reverse().find((m) => m.role === "user")?.content || "";

    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(
            apiKey
          )}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              systemInstruction: {
                parts: [{ text: SYSTEM_PROMPT }],
              },
              contents: messages.map((m) => ({
                role: m.role === "assistant" ? "model" : "user",
                parts: [{ text: String(m.content || "").slice(0, 1500) }],
              })),
              generationConfig: {
                temperature: 0.45,
                maxOutputTokens: 500,
              },
            }),
          }
        );

        if (geminiRes.ok) {
          const data = await geminiRes.json();
          const geminiReply =
            data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (geminiReply) {
            return NextResponse.json(
              { reply: geminiReply, source: "gemini" },
              { status: 200 }
            );
          }
        }
      } catch {
        // Fall through cleanly to smart prebuilt answer
      }
    }

    const prebuiltReply = getSmartPrebuiltReply(String(lastUserMessage));
    return NextResponse.json(
      { reply: prebuiltReply, source: "prebuilt" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        reply:
          "Let the **Orbiverse Team** build a custom growth roadmap for you!\n\n- **Book Growth Plan:** /drift-audit\n- **Contact Form:** /contact\n- **Call / WhatsApp:** +91 79970 49099",
        source: "prebuilt",
      },
      { status: 200 }
    );
  }
}
