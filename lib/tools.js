// The Stackloria tools directory.
//
// Every rating here is our editorial rating — the same scores our
// reviews and comparisons publish (labelled "Our rating" on the page).
// Pricing types reflect each tool's public plans, checked Nov 2026.

export const TOOL_CATEGORIES = [
  { slug: "all", label: "All Tools" },
  { slug: "video", label: "Video Editing" },
  { slug: "voice", label: "Voice & Audio" },
  { slug: "captions", label: "Captions" },
  { slug: "design", label: "Thumbnails & Design" },
  { slug: "writing", label: "Writing & Scripts" },
  { slug: "podcast", label: "Podcast" },
  { slug: "free", label: "Free Tools" },
];

export const TOOLS = [
  // ---- Video editing ----
  { name: "Descript", url: "https://www.descript.com", category: "video", pricing: "Freemium", rating: 9.2, color: "#6d5bd0", trending: true, post: "descript-revisited", blurb: "Edit video by editing the transcript — the fastest rough cut for talking-head work." },
  { name: "CapCut", url: "https://www.capcut.com", category: "video", pricing: "Free", rating: 9.0, color: "#10182e", trending: true, post: "ai-caption-tools-ranked-by-accuracy", blurb: "Free editor with top-tier auto-captions and strong social templates." },
  { name: "DaVinci Resolve", url: "https://www.blackmagicdesign.com/products/davinciresolve", category: "video", pricing: "Freemium", rating: 9.0, color: "#3d465e", blurb: "Hollywood colour grading and a pro editor whose free version has no watermark." },
  { name: "Premiere Pro", url: "https://www.adobe.com/products/premiere.html", category: "video", pricing: "Paid", rating: 8.9, color: "#6d5bd0", blurb: "The professional finishing standard, with solid built-in Speech-to-Text." },
  { name: "Opus Clip", url: "https://www.opus.pro", category: "video", pricing: "Freemium", rating: 8.6, color: "#e11d63", blurb: "Turns long videos into scored, captioned Shorts automatically." },
  { name: "HeyGen", url: "https://www.heygen.com", category: "video", pricing: "Freemium", rating: 8.5, color: "#0aa58c", blurb: "AI avatar presenters and video translation for faceless content." },
  { name: "Runway", url: "https://runwayml.com", category: "video", pricing: "Freemium", rating: 8.4, color: "#3d465e", trending: true, post: "we-tested-7-ai-video-editors", blurb: "Generative AI video — B-roll and shots you cannot film, on demand." },
  { name: "Synthesia", url: "https://www.synthesia.io", category: "video", pricing: "Paid", rating: 8.4, color: "#6d5bd0", blurb: "Studio-style avatar videos for training and corporate content." },
  { name: "VEED", url: "https://www.veed.io", category: "video", pricing: "Freemium", rating: 8.3, color: "#d6336c", blurb: "The easiest browser editor — upload, caption, style, export." },
  { name: "Kling AI", url: "https://klingai.com", category: "video", pricing: "Freemium", rating: 8.2, color: "#0e7a63", blurb: "Text-to-video with unusually smooth motion and strong prompt following." },
  { name: "TubeBuddy", url: "https://www.tubebuddy.com", category: "video", pricing: "Freemium", rating: 8.2, color: "#dc2626", blurb: "YouTube growth toolkit — keyword research, titles and A/B tests." },
  { name: "vidIQ", url: "https://vidiq.com", category: "video", pricing: "Freemium", rating: 8.1, color: "#7c3aed", blurb: "YouTube analytics and idea generation for growing channels." },
  { name: "Pictory", url: "https://pictory.ai", category: "video", pricing: "Paid", rating: 8.1, color: "#6d5bd0", blurb: "Scripts and blog posts turned into stock-footage videos automatically." },
  { name: "Luma Dream Machine", url: "https://lumalabs.ai/dream-machine", category: "video", pricing: "Freemium", rating: 8.1, color: "#334155", blurb: "Fast, fluid AI video generation with natural camera moves." },
  { name: "Kapwing", url: "https://www.kapwing.com", category: "video", pricing: "Freemium", rating: 8.0, color: "#1e9e62", blurb: "Browser editor built for teams, with solid captions and templates." },
  { name: "Gling", url: "https://www.gling.ai", category: "video", pricing: "Freemium", rating: 8.0, color: "#6d5bd0", blurb: "AI cuts silences and bad takes from talking-head footage for you." },
  { name: "Filmora", url: "https://filmora.wondershare.com", category: "video", pricing: "Freemium", rating: 8.0, color: "#0ea5a4", blurb: "Friendly timeline editor with a big effects library — an easy step up from CapCut." },
  { name: "InVideo", url: "https://invideo.io", category: "video", pricing: "Freemium", rating: 7.9, color: "#6d5bd0", blurb: "Template-driven text-to-video for ads, explainers and faceless channels." },
  { name: "Fliki", url: "https://fliki.ai", category: "video", pricing: "Freemium", rating: 7.9, color: "#0aa58c", blurb: "Text-to-video with AI voices for quick faceless content." },
  { name: "Wisecut", url: "https://www.wisecut.ai", category: "video", pricing: "Freemium", rating: 7.8, color: "#717b92", blurb: "Auto-edits long talking videos with punch-ins, captions and music." },
  { name: "Pika", url: "https://pika.art", category: "video", pricing: "Freemium", rating: 7.8, color: "#d6336c", blurb: "Playful AI video effects and quick text-to-video clips for social posts." },
  { name: "Clipchamp", url: "https://clipchamp.com", category: "video", pricing: "Freemium", rating: 7.7, color: "#6d5bd0", blurb: "Microsoft's browser editor, with stock media and text-to-speech built in." },
  { name: "Steve AI", url: "https://www.steve.ai", category: "video", pricing: "Freemium", rating: 7.4, color: "#717b92", blurb: "Turns scripts into animated or stock-footage videos automatically." },

  // ---- Voice & audio ----
  { name: "ElevenLabs", url: "https://elevenlabs.io", category: "voice", pricing: "Freemium", rating: 9.1, color: "#10182e", trending: true, post: "elevenlabs-vs-murf", blurb: "The most human-sounding AI voices we have compared — narration, cloning, dubbing." },
  { name: "Suno", url: "https://suno.com", category: "voice", pricing: "Freemium", rating: 8.5, color: "#1f2937", blurb: "Full songs from a text prompt — intros, outros and background tracks in minutes." },
  { name: "Udio", url: "https://www.udio.com", category: "voice", pricing: "Freemium", rating: 8.3, color: "#d6336c", blurb: "AI music generation with strong vocals and fine-grained remix controls." },
  { name: "Krisp", url: "https://krisp.ai", category: "voice", pricing: "Freemium", rating: 8.2, color: "#6d5bd0", blurb: "One-click noise cancellation that cleans calls and recordings as you make them." },
  { name: "Play.ht", url: "https://play.ht", category: "voice", pricing: "Freemium", rating: 8.0, color: "#6d5bd0", blurb: "Large voice library and cloning for narration and podcast content." },
  { name: "Murf", url: "https://murf.ai", category: "voice", pricing: "Paid", rating: 7.8, color: "#0aa58c", blurb: "Voice-over studio with timeline editing — strong for e-learning and explainers." },
  { name: "AIVA", url: "https://www.aiva.ai", category: "voice", pricing: "Freemium", rating: 7.5, color: "#d6336c", blurb: "AI-composed soundtracks for videos, games and ads, with style presets." },

  // ---- Captions ----
  { name: "Captions", url: "https://www.captions.ai", category: "captions", pricing: "Freemium", rating: 8.7, color: "#d6336c", blurb: "Best-in-class captions plus eye-contact and polish tools for phone creators." },
  { name: "Submagic", url: "https://www.submagic.co", category: "captions", pricing: "Paid", rating: 8.4, color: "#6d5bd0", blurb: "Animated captions, B-roll and hooks for Shorts, Reels and TikTok." },
  { name: "Happy Scribe", url: "https://www.happyscribe.com", category: "captions", pricing: "Freemium", rating: 7.8, color: "#b7791f", blurb: "Transcription and subtitles in 120+ languages, with a tidy editor." },
  { name: "Maestra", url: "https://maestra.ai", category: "captions", pricing: "Freemium", rating: 7.6, color: "#0aa58c", blurb: "AI dubbing, voice-over and subtitles for localising video into 100+ languages." },

  // ---- Thumbnails & design ----
  { name: "Midjourney", url: "https://www.midjourney.com", category: "design", pricing: "Paid", rating: 8.9, color: "#1f2937", blurb: "The image-quality benchmark — striking thumbnails, channel art and B-roll stills." },
  { name: "Canva", url: "https://www.canva.com", category: "design", pricing: "Freemium", rating: 8.8, color: "#0aa58c", trending: true, post: "free-ai-thumbnail-tools-no-watermark", blurb: "The default thumbnail maker — huge template library, clean free exports." },
  { name: "Ideogram", url: "https://ideogram.ai", category: "design", pricing: "Freemium", rating: 8.6, color: "#e11d63", blurb: "AI image generation that can actually spell — text inside images, done right." },
  { name: "DALL·E", url: "https://openai.com/index/dall-e-3/", category: "design", pricing: "Freemium", rating: 8.4, color: "#0aa58c", blurb: "OpenAI's image model inside ChatGPT — describe it, get a thumbnail draft." },
  { name: "Adobe Firefly", url: "https://firefly.adobe.com", category: "design", pricing: "Freemium", rating: 8.3, color: "#7c3aed", blurb: "Commercially-safe AI images and text effects, built into Adobe's apps." },
  { name: "Leonardo", url: "https://leonardo.ai", category: "design", pricing: "Freemium", rating: 8.2, color: "#6d5bd0", blurb: "Cinematic AI images on a daily free-token budget." },
  { name: "Recraft", url: "https://www.recraft.ai", category: "design", pricing: "Freemium", rating: 8.1, color: "#334155", blurb: "AI images with a designer's controls — vectors, brand styles and crisp text." },
  { name: "Krea", url: "https://www.krea.ai", category: "design", pricing: "Freemium", rating: 8.0, color: "#6d5bd0", blurb: "Real-time AI image generation, upscaling and enhancement for design work." },
  { name: "Simplified", url: "https://simplified.com", category: "design", pricing: "Freemium", rating: 7.6, color: "#d6336c", blurb: "Design, video, writing and scheduling in one budget-friendly dashboard." },

  // ---- Writing & scripts ----
  { name: "Grammarly", url: "https://www.grammarly.com", category: "writing", pricing: "Freemium", rating: 8.5, color: "#1e9e62", blurb: "The polish pass — grammar, tone and clarity for scripts and descriptions." },
  { name: "Claude", url: "https://claude.ai", category: "writing", pricing: "Freemium", rating: 8.4, color: "#3d465e", trending: true, post: "chatgpt-vs-claude-video-scripts", blurb: "The script writer we would rather shoot — hooks, dialogue and ad reads." },
  { name: "Gemini", url: "https://gemini.google.com", category: "writing", pricing: "Freemium", rating: 8.3, color: "#6d5bd0", blurb: "Google's AI assistant — strong research, long documents and image help." },
  { name: "Perplexity", url: "https://www.perplexity.ai", category: "writing", pricing: "Freemium", rating: 8.2, color: "#0aa58c", blurb: "Answers with citations — the fastest way to fact-check a script before filming." },
  { name: "ChatGPT", url: "https://chatgpt.com", category: "writing", pricing: "Freemium", rating: 8.0, color: "#1f2937", trending: true, post: "chatgpt-vs-claude-video-scripts", blurb: "The production assistant — outlines, titles and variants at speed." },
  { name: "Notion AI", url: "https://www.notion.com", category: "writing", pricing: "Paid", rating: 7.9, color: "#3d465e", blurb: "Drafting, summaries and content organisation inside your Notion workspace." },
  { name: "Jasper", url: "https://www.jasper.ai", category: "writing", pricing: "Paid", rating: 7.8, color: "#d6336c", blurb: "Marketing copy and campaigns with brand-voice controls for teams." },
  { name: "Copy.ai", url: "https://www.copy.ai", category: "writing", pricing: "Freemium", rating: 7.7, color: "#6d5bd0", blurb: "Go-to-market copy workflows for hooks, ads and social captions." },
  { name: "Writesonic", url: "https://writesonic.com", category: "writing", pricing: "Freemium", rating: 7.6, color: "#334155", blurb: "SEO articles and marketing copy with a capable free tier." },

  // ---- Podcast ----
  { name: "Riverside", url: "https://riverside.com", category: "podcast", pricing: "Freemium", rating: 8.6, color: "#10182e", blurb: "Remote recording in studio quality, with transcript-based editing built in." },
  { name: "Adobe Podcast", url: "https://podcast.adobe.com", category: "podcast", pricing: "Freemium", rating: 8.4, color: "#dc2626", blurb: "Enhance Speech turns rough voice recordings into studio-sounding audio." },
  { name: "Zencastr", url: "https://zencastr.com", category: "podcast", pricing: "Freemium", rating: 8.2, color: "#d6336c", blurb: "Remote podcast recording and hosting with separate-track audio." },
  { name: "Cleanvoice", url: "https://cleanvoice.ai", category: "podcast", pricing: "Freemium", rating: 7.9, color: "#0e7a63", blurb: "Automatically removes filler words, mouth sounds and dead air from podcasts." },
  { name: "Podcastle", url: "https://podcastle.ai", category: "podcast", pricing: "Freemium", rating: 7.8, color: "#6d5bd0", blurb: "Browser studio for recording, editing and publishing podcasts with AI voices." },
];

export function toolInitials(name) {
  const words = name.replace(/[^a-zA-Z0-9. ]/g, "").split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}
