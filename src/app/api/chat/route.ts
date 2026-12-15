import { NextRequest, NextResponse } from "next/server";
import { servicesData } from "@/data/services";
import { ALL_FAQS } from "@/data/faqs";
import { CASE_STUDIES } from "@/data/caseStudies";

const SYSTEM_PROMPT = `You are Orbit AI, the instant growth & engineering assistant for Orbiverse Media & Strategy LLP (https://www.orbiverse.co), a performance-led growth marketing and web engineering agency based in Hyderabad, India, serving clients worldwide.

Key Facts:
- Legal Entity: Orbiverse Media & Strategy LLP
- Location: Hyderabad, Telangana, India (Working Worldwide)
- Phone / WhatsApp for Custom Help: +91 79970 49099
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
Always keep answers concise, helpful, and include +91 79970 49099 for custom help.`;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function getSmartPrebuiltReply(rawQuery: string): string {
  const q = rawQuery.toLowerCase().trim();

  // 1. Greetings
  if (/^(hi|hello|hey|hii|hola|namaste|good morning|good afternoon|good evening)\b/.test(q)) {
    return `Hello! Welcome to Orbiverse. I'm Orbit AI — I can help you with our 9 growth & engineering services (/services), case studies (/case-studies), pricing, or booking a Growth Plan (/drift-audit).\n\nFor immediate custom help, call or WhatsApp +91 79970 49099.`;
  }

  // 2. Contact / Phone / Location / Custom Help
  if (/(contact|phone|call|whatsapp|number|email|address|location|hyderabad|office|reach|talk|human|custom help)/.test(q)) {
    return `Here is how you can reach our team directly:\n• Call / WhatsApp: +91 79970 49099\n• Email: hello@orbiverse.co\n• Location: Hyderabad, Telangana, India (Working Worldwide)\n• Inquiry Form: /contact\n\nYou can also book a 30-minute Growth Plan session at /drift-audit.`;
  }

  // 3. Pricing / Cost / Retainer / Quote
  if (/(price|pricing|cost|budget|quote|retainer|fee|charge|how much|package)/.test(q)) {
    return `We structure engagements in two transparent ways:\n• Milestone-Based Builds: Fixed scope for Next.js/Shopify websites, UI/UX systems, and CRM/CAPI setups.\n• Monthly Growth Retainers: Aligned to net pipeline revenue, verified ROAS, and 60-day sprint KPIs.\n\nFor a custom quote tailored to your goals, call/WhatsApp +91 79970 49099 or request a plan at /drift-audit.`;
  }

  // 4. Drift Audit / Growth Plan
  if (/(drift|audit|growth plan|free audit|consultation|strategy call|book)/.test(q)) {
    return `Our Growth Plan (Drift Audit) is a 30-minute diagnostic session delivered within 48 hours:\n• Live Drift Map showing where ad spend or funnel traffic is leaking\n• Server-side CAPI & GA4 tracking check\n• Top 3 prioritized ROI fixes you can keep whether we partner or not\n\nBook yours at /drift-audit or call +91 79970 49099.`;
  }

  // 5. Case Studies / Portfolio / Work / Clients
  if (/(case stud|portfolio|work|project|client|example|naturalth|ayuronix|cattorini|consciento|anthlete|forestique)/.test(q)) {
    const names = CASE_STUDIES.map((c) => `${c.title} (${c.category})`).join(", ");
    return `We've built and scaled digital experiences for ambitious brands including: ${names}.\n\nBrowse all projects with category filters at /case-studies, or call +91 79970 49099 to discuss a similar build.`;
  }

  // 6. Specific Service Matching
  const serviceMatchers: { pattern: RegExp; id: string }[] = [
    { pattern: /(paid ad|meta|facebook|instagram|google ad|ppc|youtube ad|linkedin ad|roas|performance marketing)/, id: "performance-marketing" },
    { pattern: /(cro|conversion|landing page|checkout|a\/b test|funnel)/, id: "conversion-rate-optimization" },
    { pattern: /(aeo|geo|ai search|chatgpt|perplexity|ai overview|gemini)/, id: "aeo-geo" },
    { pattern: /(seo|search engine|ranking|backlink|organic traffic|core web vitals)/, id: "seo" },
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
        const topDeliverables = svc.deliverables.slice(0, 4).map((d) => `• ${d}`).join("\n");
        return `${svc.title} (/services/${svc.id}):\n${svc.desc}\n\nKey Deliverables:\n${topDeliverables}\n\nWant a custom plan? Visit /drift-audit or call +91 79970 49099.`;
      }
    }
  }

  // 7. All Services Overview
  if (/(service|what do you do|offer|capabilit|help me with|agency)/.test(q)) {
    return `Orbiverse offers 9 core growth & engineering services (/services):\n• Performance Marketing & Paid Ads (/services/performance-marketing)\n• Conversion Rate Optimization (/services/conversion-rate-optimization)\n• Technical SEO (/services/seo) & AEO/GEO AI Search (/services/aeo-geo)\n• Brand & Creative (/services/branding-creative)\n• Full-Stack Web (/services/web-development), UI/UX (/services/ui-ux-design) & E-Commerce (/services/ecommerce-development)\n• Autonomous AI & CRM (/services/ai-automation-crm)\n\nNeed help picking the right mix? Call +91 79970 49099.`;
  }

  // 8. Search FAQs by keyword overlap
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
      const linkNote = bestFaq.serviceHref ? `\n\nLearn more at ${bestFaq.serviceHref}` : "";
      return `${bestFaq.question}\n${bestFaq.answer}${linkNote}\n\nFor custom help, call or WhatsApp +91 79970 49099.`;
    }
  }

  // 9. Smart General Fallback (never an error message)
  return `I can help you explore our services (/services), view client case studies (/case-studies), browse all FAQs (/faq), or book a 48-hour Growth Plan (/drift-audit).\n\nFor immediate custom assistance with your project, call or WhatsApp +91 79970 49099, email hello@orbiverse.co, or submit your brief at /contact.`;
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

    const apiKey = process.env.OPENAI_API_KEY;
    if (apiKey) {
      try {
        const openAiRes = await fetch(
          "https://api.openai.com/v1/chat/completions",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
              model: "gpt-4o-mini",
              temperature: 0.45,
              max_tokens: 500,
              messages: [
                { role: "system", content: SYSTEM_PROMPT },
                ...messages.map((m) => ({
                  role: m.role === "assistant" ? "assistant" : "user",
                  content: String(m.content || "").slice(0, 1500),
                })),
              ],
            }),
          }
        );

        if (openAiRes.ok) {
          const data = await openAiRes.json();
          const aiReply = data?.choices?.[0]?.message?.content?.trim();
          if (aiReply) {
            return NextResponse.json(
              { reply: aiReply, source: "ai" },
              { status: 200 }
            );
          }
        }
      } catch {
        // Fall through cleanly to smart prebuilt answer
      }
    }

    // Seamless prebuilt intelligent response if AI is unavailable/out of quota
    const prebuiltReply = getSmartPrebuiltReply(String(lastUserMessage));
    return NextResponse.json(
      { reply: prebuiltReply, source: "prebuilt" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        reply:
          "Welcome to Orbit AI! Explore /services, /case-studies, or /drift-audit, or call/WhatsApp +91 79970 49099 for instant custom help.",
        source: "prebuilt",
      },
      { status: 200 }
    );
  }
}
