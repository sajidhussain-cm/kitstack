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
  { name: "Descript", url: "https://www.descript.com", category: "video", pricing: "Freemium", rating: 9.2, color: "#2f7fd0", blurb: "Edit video by editing the transcript — the fastest rough cut for talking-head work." },
  { name: "CapCut", url: "https://www.capcut.com", category: "video", pricing: "Free", rating: 9.0, color: "#10182e", blurb: "Free editor with top-tier auto-captions and strong social templates." },
  { name: "Premiere Pro", url: "https://www.adobe.com/products/premiere.html", category: "video", pricing: "Paid", rating: 8.9, color: "#6d5bd0", blurb: "The professional finishing standard, with solid built-in Speech-to-Text." },
  { name: "Opus Clip", url: "https://www.opus.pro", category: "video", pricing: "Freemium", rating: 8.6, color: "#f0563f", blurb: "Turns long videos into scored, captioned Shorts automatically." },
  { name: "HeyGen", url: "https://www.heygen.com", category: "video", pricing: "Freemium", rating: 8.5, color: "#0aa58c", blurb: "AI avatar presenters and video translation for faceless content." },
  { name: "Runway", url: "https://runwayml.com", category: "video", pricing: "Freemium", rating: 8.4, color: "#3d465e", blurb: "Generative AI video — B-roll and shots you cannot film, on demand." },
  { name: "Synthesia", url: "https://www.synthesia.io", category: "video", pricing: "Paid", rating: 8.4, color: "#2f7fd0", blurb: "Studio-style avatar videos for training and corporate content." },
  { name: "VEED", url: "https://www.veed.io", category: "video", pricing: "Freemium", rating: 8.3, color: "#d6336c", blurb: "The easiest browser editor — upload, caption, style, export." },
  { name: "Pictory", url: "https://pictory.ai", category: "video", pricing: "Paid", rating: 8.1, color: "#b97a1d", blurb: "Scripts and blog posts turned into stock-footage videos automatically." },
  { name: "Kapwing", url: "https://www.kapwing.com", category: "video", pricing: "Freemium", rating: 8.0, color: "#1e9e62", blurb: "Browser editor built for teams, with solid captions and templates." },
  { name: "Gling", url: "https://www.gling.ai", category: "video", pricing: "Freemium", rating: 8.0, color: "#6d5bd0", blurb: "AI cuts silences and bad takes from talking-head footage for you." },
  { name: "Wisecut", url: "https://www.wisecut.ai", category: "video", pricing: "Freemium", rating: 7.8, color: "#717b92", blurb: "Auto-edits long talking videos with punch-ins, captions and music." },
  { name: "Fliki", url: "https://fliki.ai", category: "video", pricing: "Freemium", rating: 7.9, color: "#0aa58c", blurb: "Text-to-video with AI voices for quick faceless content." },
  { name: "TubeBuddy", url: "https://www.tubebuddy.com", category: "video", pricing: "Freemium", rating: 8.2, color: "#f0563f", blurb: "YouTube growth toolkit — keyword research, titles and A/B tests." },
  { name: "vidIQ", url: "https://vidiq.com", category: "video", pricing: "Freemium", rating: 8.1, color: "#2f7fd0", blurb: "YouTube analytics and idea generation for growing channels." },

  // ---- Voice & audio ----
  { name: "ElevenLabs", url: "https://elevenlabs.io", category: "voice", pricing: "Freemium", rating: 9.1, color: "#10182e", blurb: "The most human-sounding AI voices we have compared — narration, cloning, dubbing." },
  { name: "Murf", url: "https://murf.ai", category: "voice", pricing: "Paid", rating: 7.8, color: "#0aa58c", blurb: "Voice-over studio with timeline editing — strong for e-learning and explainers." },
  { name: "Play.ht", url: "https://play.ht", category: "voice", pricing: "Freemium", rating: 8.0, color: "#6d5bd0", blurb: "Large voice library and cloning for narration and podcast content." },

  // ---- Captions ----
  { name: "Captions", url: "https://www.captions.ai", category: "captions", pricing: "Freemium", rating: 8.7, color: "#d6336c", blurb: "Best-in-class captions plus eye-contact and polish tools for phone creators." },
  { name: "Submagic", url: "https://www.submagic.co", category: "captions", pricing: "Paid", rating: 8.4, color: "#b97a1d", blurb: "Animated captions, B-roll and hooks for Shorts, Reels and TikTok." },

  // ---- Thumbnails & design ----
  { name: "Canva", url: "https://www.canva.com", category: "design", pricing: "Freemium", rating: 8.8, color: "#2f7fd0", blurb: "The default thumbnail maker — huge template library, clean free exports." },
  { name: "Ideogram", url: "https://ideogram.ai", category: "design", pricing: "Freemium", rating: 8.6, color: "#f0563f", blurb: "AI image generation that can actually spell — text inside images, done right." },
  { name: "Leonardo", url: "https://leonardo.ai", category: "design", pricing: "Freemium", rating: 8.2, color: "#6d5bd0", blurb: "Cinematic AI images on a daily free-token budget." },

  // ---- Writing & scripts ----
  { name: "Claude", url: "https://claude.ai", category: "writing", pricing: "Freemium", rating: 8.4, color: "#b97a1d", blurb: "The script writer we would rather shoot — hooks, dialogue and ad reads." },
  { name: "ChatGPT", url: "https://chatgpt.com", category: "writing", pricing: "Freemium", rating: 8.0, color: "#0aa58c", blurb: "The production assistant — outlines, titles and variants at speed." },
  { name: "Notion AI", url: "https://www.notion.com", category: "writing", pricing: "Paid", rating: 7.9, color: "#3d465e", blurb: "Drafting, summaries and content organisation inside your Notion workspace." },
  { name: "Jasper", url: "https://www.jasper.ai", category: "writing", pricing: "Paid", rating: 7.8, color: "#d6336c", blurb: "Marketing copy and campaigns with brand-voice controls for teams." },

  // ---- Podcast ----
  { name: "Riverside", url: "https://riverside.com", category: "podcast", pricing: "Freemium", rating: 8.6, color: "#10182e", blurb: "Remote recording in studio quality, with transcript-based editing built in." },
  { name: "Zencastr", url: "https://zencastr.com", category: "podcast", pricing: "Freemium", rating: 8.2, color: "#2f7fd0", blurb: "Remote podcast recording and hosting with separate-track audio." },
];

export function toolInitials(name) {
  const words = name.replace(/[^a-zA-Z0-9. ]/g, "").split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}
