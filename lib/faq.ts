// Shared FAQ content for /faq and /pricing (and their FAQPage JSON-LD).
//
// Wording follows the homepage's structured data, which was deliberately kept
// to claims Oravo can stand behind: no accuracy numbers until the accent
// benchmark is published. Compliance is stated only as "compliance-ready":
// no SOC 2, HIPAA or other certification names.
export type FaqItem = { question: string; answer: string };

export const FAQ_TITLE = "Frequently Asked Questions";
export const FAQ_LEDE = "Everything you need to know about Oravo, accents, translation, and privacy.";

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Does it really understand my accent?",
    answer:
      "Oravo is built for multilingual speakers and strong accents. We are running the same-script benchmark across five accent and language cohorts so you can inspect the method and results.",
  },
  {
    question: "Can I speak my native language and get English text?",
    answer:
      "Yes. Speak Spanish, Hindi, Mandarin, Arabic, French, Portuguese, Russian, German, Japanese, Korean, or 20+ other languages, and Oravo writes fluent, context-aware English.",
  },
  {
    question: "How is this different from Wispr Flow or Dragon?",
    answer:
      "Oravo focuses on multilingual voice typing, polished output, and accent-friendly workflows on Mac, Windows, and Android, with custom vocabulary on the free plan. Compare current platform support, features, and pricing for your needs.",
  },
  {
    question: "What apps does it work with?",
    answer:
      "Everywhere you can type: Gmail, Slack, Notion, Google Docs, Microsoft Word, Figma, VS Code, Jira, LinkedIn, WhatsApp, Teams, Salesforce, and any other text field.",
  },
  {
    question: "How does context awareness work?",
    answer:
      "Oravo reads which app you're using and adjusts tone, format, and structure automatically. The same sentence becomes casual in Slack, professional in Gmail, and technical in Notion, without you doing anything.",
  },
  {
    question: "Is my voice data private and secure?",
    answer:
      "Check Oravo's current privacy policy for exact details about voice processing, retention, and third-party services.",
  },
  {
    question: "Can I try before I pay?",
    answer:
      "Yes. The Starter plan is free, and Pro starts with a trial when you install the app, with no credit card. Current trial details are shown in the app at signup.",
  },
  {
    question: "What if I speak multiple languages in one sentence?",
    answer:
      "Oravo handles code-switching naturally. Speak “I need to email the cliente about the meeting” and Oravo understands and formats it correctly.",
  },
];

export function faqJsonLd(items: FaqItem[] = FAQ_ITEMS) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

// Homepage FAQ. Each question mirrors a query Oravo already earns impressions
// for in Search Console (Dec 2026) but gets no clicks on, so the answer can
// appear as a snippet. Same rule as above: only claims the site already makes
// elsewhere (pricing page, mobile FAQ, Wispr Flow comparison).
export const HOME_FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is Oravo?",
    answer:
      "Oravo is an AI dictation and voice typing app for Mac, Windows, and Android. Press a hotkey, speak naturally in your accent or your native language, and Oravo types polished, professional English into whatever app you are using: Gmail, Slack, Notion, Google Docs, VS Code, and any other text field.",
  },
  {
    question: "Which dictation app is best for non-native English speakers?",
    answer:
      "Oravo is built specifically for non-native English speakers. Instead of typing out exactly what you said, it fixes grammar, removes filler words, and writes natural business English. You can also speak in your native language and get English text. We are publishing a same-script accent benchmark so you can check the results yourself.",
  },
  {
    question: "Does Oravo understand Spanish, Indian, and other strong accents?",
    answer:
      "Yes. Oravo is built for multilingual speakers and strong accents, including Spanish-accented, Indian-accented, European and Asian English. We are testing it end to end across Spanish-accented English, Hindi-accented English, and a native-English control, and will publish the method and results.",
  },
  {
    question: "Can I speak Spanish, Spanglish, or Hinglish and get English text?",
    answer:
      "Yes. Speak Spanish, French, German, Portuguese, Mandarin, Arabic, Hindi, or 20+ other languages and Oravo writes fluent English. It also handles code-switching, so a sentence that mixes Spanish and English (Spanglish) or Hindi and English (Hinglish) comes out as clean English.",
  },
  {
    question: "Is Oravo a good Wispr Flow alternative?",
    answer:
      "Yes, especially if English is your second language. Oravo Pro is $9.99 a month (or $99.99 a year) compared with Wispr Flow's $15, it translates as you speak instead of only transcribing, it includes custom vocabulary on the free plan, and it runs on Mac, Windows, and Android.",
  },
  {
    question: "Which apps does Oravo work in?",
    answer:
      "Everywhere you can type: Gmail, Outlook, Slack, Microsoft Teams, Notion, Google Docs, Microsoft Word, WhatsApp, LinkedIn, Jira, Figma, VS Code, Cursor, ChatGPT, and any other text field. Oravo adjusts tone to the app, so the same thought reads casual in Slack and professional in Gmail.",
  },
  {
    question: "Is Oravo free?",
    answer:
      "Yes. The Starter plan gives you 5,000 words of dictation free, with no credit card. Oravo Pro is $9.99 a month or $99.99 a year for unlimited voice typing and translation, and team plans start at $8.99 per user.",
  },
  {
    question: "Is Oravo available on iPhone?",
    answer:
      "Not yet. iOS is coming soon. Oravo is available today on Mac, Windows, and Android.",
  },
  {
    question: "Is my voice data private?",
    answer:
      "Oravo is compliance-ready. Our subprocessors page lists every provider we use, and the privacy policy explains what is processed and how long it is kept.",
  },
];
