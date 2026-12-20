// Search-tuned titles and descriptions for blog posts, keyed by slug.
//
// Posts are written in Sanity, but their meta titles were written before we
// had Search Console data. These overrides are matched to the queries each
// post actually earns impressions for (Search Console, Sep–Dec 2026), so the
// snippet repeats the searcher's words. Keeping them in code means they are
// reviewed in a PR; move them into each post's SEO fields in Sanity whenever
// convenient and delete the entry here.
//
// Titles: under ~60 characters, primary query first, no "| Oravo" (the root
// layout template adds it). Descriptions: 140–160 characters, answer first.
export type BlogSeoOverride = { title: string; description: string };

export const BLOG_SEO_OVERRIDES: Record<string, BlogSeoOverride> = {
  "best-voice-dictation-app-for-andriod": {
    title: "Best Dictation App for Android (2026): Voice to Text",
    description:
      "Which voice to text app is most accurate on Android? We compare the best dictation apps for Android on accuracy, accents, punctuation, voice commands and price, free options included.",
  },
  "linux-speech-to-text-software": {
    title: "Linux Speech to Text Software (2026): Tested & Ranked",
    description:
      "Every real speech to text option for Linux and Ubuntu, tested and ranked: offline and cloud tools, what works on Wayland, performance on real hardware, and which to pick.",
  },
  "best-voice-dictation-app-linux": {
    title: "Best Voice Dictation App for Linux: What Works in 2026",
    description:
      "Voice dictation on Linux, reviewed: every serious option, an offline dictation workflow for developers, and which Linux dictation tool suits which user. Updated for 2026.",
  },
  "best-wispr-flow-alternative-for-android": {
    title: "Best Wispr Flow Alternative for Android (2026)",
    description:
      "Looking for a Wispr Flow alternative for Android, free or paid? We compare Android voice typing apps on accent support, professional output, translation and price.",
  },
  "indian-accent-speech-recognition": {
    title: "Best Speech to Text for Indian English Accents (2026)",
    description:
      "Which speech-to-text is most accurate for Indian English accents? Why accents trip up standard models, and an honest look at Google, Azure, Whisper and dictation apps.",
  },
  "voice-typing-in-whatsapp-web": {
    title: "How to Voice Type in WhatsApp Web (Windows & Mac)",
    description:
      "Dictate WhatsApp messages from your laptop: use Windows voice typing (Win + H), Mac dictation or a Chrome extension, in English or any language. Plus fixes when it won't work.",
  },
  "voice-typing-in-google-docs": {
    title: "Google Docs Voice Typing: How to Use It (+ Commands)",
    description:
      "How to turn on voice typing in Google Docs, the voice commands for punctuation and editing, common problems and fixes, and how to dictate into Docs from any browser.",
  },
  "what-is-elevenai": {
    title: "What Is ElevenAI? ElevenLabs' Dictation App Explained",
    description:
      "ElevenAI is ElevenLabs' meeting notes and dictation app. What it does, who it is for, what it costs, how it compares with other dictation apps, and how to try it.",
  },
  "superwhisper-alternatives": {
    title: "Best Superwhisper Alternatives in 2026 (& When to Stay)",
    description:
      "The best SuperWhisper alternatives in 2026, and when to stay: what SuperWhisper gets right, why people switch, an honest comparison, and how to switch without losing your setup.",
  },
  "voice-to-email-software": {
    title: "Best Voice to Email Software: Dictate Emails by Voice",
    description:
      "Voice to email software compared: Oravo, Apple Dictation, Windows voice typing, Dragon and Google Docs voice typing, plus a professional email dictation workflow.",
  },
  "best-voice-dictation-software-email-messaging-apps": {
    title: "Best Dictation Software for Email & Messaging Apps",
    description:
      "The best dictation tools for Gmail, Outlook, Slack and WhatsApp: which format text for email versus chat tone, handle accents, and work on Mac, Windows and Android.",
  },
  "ai-voice-dictation-software-guide": {
    title: "AI Dictation Software Guide: Setup, Accuracy & Apps",
    description:
      "What setup do you need for accurate voice dictation? A practical guide to AI dictation software: microphones, settings, accuracy tips and the best AI dictation apps in 2026.",
  },
  "best-voice-typing-app-multi-language-professionals": {
    title: "Best Multilingual Dictation Apps for Non-Native Speakers",
    description:
      "Which dictation apps are best for non-native English speakers and people who mix languages? We compare multilingual voice typing, Spanglish and Hinglish support, and translation.",
  },
  "private-voice-dictation-app": {
    title: "Private Voice Dictation: Which Apps Keep Data Safe?",
    description:
      "Which dictation apps keep your voice data private? What zero data retention and push-to-talk mean, what security teams should check, and the trade-offs of private dictation.",
  },
  "voice-typing-for-mac-guide": {
    title: "Voice to Text on Mac: How to Dictate in Any App",
    description:
      "How to use voice typing on a Mac in 2026: activate macOS dictation, its limitations, and how to get accurate, professional voice to text in every Mac app.",
  },
  "voice-typing-for-windows": {
    title: "Voice Typing on Windows: Best Software for PC (2026)",
    description:
      "How to voice type on Windows: Windows voice typing vs Speech Recognition, their limits, and the best voice typing software for PC that works in every app.",
  },
  "best-voice-typing-app-for-windows-11": {
    title: "Best Dictation Software for Windows 11 (Free & Paid)",
    description:
      "The best speech to text and dictation software for Windows 11, free and paid, compared on accuracy, accent support, the apps it works in, and price.",
  },
  "voice-typing-in-word": {
    title: "Voice Typing in Word: How to Dictate in Microsoft Word",
    description:
      "How to turn on voice typing in Microsoft Word on every platform, the settings worth changing, a complete voice command cheat sheet, and where Word's dictation falls short.",
  },
  "dragon-naturallyspeaking-alternative": {
    title: "Dragon NaturallySpeaking Alternative: What to Switch To",
    description:
      "What happened to Dragon, and what to switch to in 2026. Pick by path, dictation or full voice control, see what changes when you switch, and who should stay with Dragon.",
  },
  "dragon-naturally-speaking-alternatives": {
    title: "Best Dragon NaturallySpeaking Alternatives (2026)",
    description:
      "The best Dragon NaturallySpeaking alternatives in 2026, cheaper, faster and accent-aware, with side-by-side comparisons and in-depth reviews of every serious option.",
  },
  "raycast-dictate-to-ai-explained": {
    title: "Raycast Dictation Explained: How Dictate to AI Works",
    description:
      "What Raycast's Dictate to AI does, how to set it up in five minutes, the privacy setting to change first, what it costs, and how it differs from plain dictation.",
  },
  "chatgpt-live-dictation-explained": {
    title: "ChatGPT Dictation Explained: What Live Dictation Does",
    description:
      "What is dictation in ChatGPT? How ChatGPT's live dictation works, how it differs from voice mode, its limits, and when a system-wide dictation app is the better choice.",
  },
  "voice-typing-vs-typing-faster-professionals": {
    title: "Is Voice Typing Faster Than Typing? Speed vs Accuracy",
    description:
      "Is voice dictation good enough for professional writing? Speaking versus typing speed, accuracy, and how much time professionals who write all day can actually save.",
  },
  "voice-typing-in-vs-code": {
    title: "Voice Dictation in VS Code: Setup, Extensions & Tips",
    description:
      "How to voice type in VS Code: the official VS Code Speech extension, DIY local extensions, and system-wide dictation, plus five developer workflows that get better with voice.",
  },
  "telegram-voice-message-transcription": {
    title: "Telegram Voice Message Transcription: Free & Premium",
    description:
      "How to transcribe Telegram voice messages to text: Telegram Premium's transcription feature, free workarounds, and how to dictate Telegram messages instead of recording them.",
  },
  "voice-dictation-vs-voice-notes": {
    title: "Voice Dictation vs Voice Notes vs Transcription",
    description:
      "What is voice dictation, and how is it different from voice notes and transcription? When to use each, with examples for emails, notes, meetings and to-do lists.",
  },
  "granola-free-voice-typing-mac": {
    title: "Granola Voice Typing on Mac: What It Does & Misses",
    description:
      "Granola launched free voice typing on Mac. What it does, how to try it in ten minutes, the three catches, how it compares with other dictation apps, and who should wait.",
  },
  "willow-voice-on-android-explained": {
    title: "Willow Voice on Android: Setup, Pricing & Alternatives",
    description:
      "Willow Voice is now on Android. How to set it up, whether it is really free, how it compares with Gboard voice typing, what it costs next to alternatives, and who should install it.",
  },
  "best-spanish-speech-to-text-tools-2026-oravo-ai-vs-dragon-notta-elevenlabs": {
    title: "Best Spanish Speech to Text Tools in 2026",
    description:
      "What is the best Spanish speech-to-text? We compare Oravo, Dragon, Notta and ElevenLabs on Spanish transcription and dictation accuracy, dialects, noisy audio and price.",
  },
  "voice-typing-for-non-native-english-speakers": {
    title: "Voice Typing for Non-Native English Speakers: Guide",
    description:
      "How non-native English speakers can get accurate voice typing: why dictation mishears accents, which tools handle them best, and how to write professional English by speaking.",
  },
  "voice-typing-for-students-guide": {
    title: "Voice Typing for Students: Write Essays Faster",
    description:
      "How students use voice typing for lecture notes, essays, research papers, study guides and group projects, plus the best voice typing tools for students in 2026.",
  },
  "voice-typing-in-gmail": {
    title: "How to Dictate Emails in Gmail (Voice Typing Guide)",
    description:
      "Gmail Live is voice search, not voice typing. Here's how to dictate emails in Gmail on Android, iPhone, Windows and Mac, with Chrome extensions and a spoken-punctuation cheat sheet.",
  },
  "best-ai-chrome-extensions-professionals": {
    title: "Best AI Chrome Extensions for Professionals (2026)",
    description:
      "The best AI Chrome extensions for professionals in 2026: dictation, writing, text expansion, meeting transcription and AI conversation management, compared.",
  },
};
