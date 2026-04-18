# 🌿 GRPP — Next-Gen Website

**Green Revolution Power Park LLP** · Solar EPC Company in India

A futuristic, fully animated Next.js 14 website powered by **Claude AI** + **Higgsfield Seedance 2.0**.

---

## ✨ Features

| Feature | Technology |
|---|---|
| Smooth scroll | Lenis 1.1 |
| Scroll-triggered animations | Custom IntersectionObserver hook |
| Mask reveal headlines | CSS transforms + stagger |
| Parallax mouse tracking | Vanilla JS |
| Custom cursor with ring | RAF loop |
| Infinite marquee ticker | CSS animation |
| AI chat (streaming) | Claude claude-sonnet-4-20250514 |
| AI video generation | Higgsfield Seedance 2.0 |
| Animated number counters | React state + setInterval |
| Hover morph / fill effects | CSS transitions |

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone <your-repo>
cd grpp-website
npm install
```

### 2. Environment Variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add:

```
ANTHROPIC_API_KEY=sk-ant-xxxxxxx     # from console.anthropic.com
HIGGSFIELD_API_KEY=hf-xxxxxxx        # from higgsfield.ai/dashboard
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
grpp-website/
├── app/
│   ├── layout.tsx          # Root layout + SEO metadata
│   ├── page.tsx            # Home page (assembles all sections)
│   └── api/
│       ├── chat/route.ts           # Claude streaming chat
│       └── generate-video/route.ts # Higgsfield video generation
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Sticky nav with link-flip animation
│   │   └── Footer.tsx      # Full footer with stagger reveals
│   ├── sections/
│   │   ├── Hero.tsx        # Mask reveal, parallax, tagline cycle
│   │   ├── Stats.tsx       # Animated counters
│   │   ├── Services.tsx    # 6-card grid with scroll reveals
│   │   ├── Projects.tsx    # Featured morph + cascade grid
│   │   ├── Values.tsx      # R.I.S.H.I. spring morph cards
│   │   ├── AIChat.tsx      # Live Claude chat with streaming
│   │   ├── VideoSection.tsx # Higgsfield Seedance showcase
│   │   ├── BlogSection.tsx # Blog cards with zoom hover
│   │   └── CTABanner.tsx   # Green CTA with floating orbs
│   └── ui/
│       ├── CustomCursor.tsx       # Dot + lagging ring cursor
│       ├── SmoothScrollProvider.tsx # Lenis wrapper
│       ├── SolarIllustration.tsx  # Animated SVG hero graphic
│       └── Marquee.tsx            # Infinite green ticker
├── lib/
│   └── useInView.ts        # Scroll-triggered IntersectionObserver hook
├── styles/
│   └── globals.css         # Base styles, animations, cursor
└── .env.local.example      # Environment variable template
```

---

## 🎬 Generating Videos with Higgsfield Seedance 2.0

### Step 1 — Generate via Dashboard (Recommended for static assets)

1. Go to [higgsfield.ai](https://higgsfield.ai)
2. Use the prompts below for each section
3. Download MP4 files → place in `/public/videos/`
4. Reference in your components as `<video src="/videos/hero.mp4" autoPlay muted loop playsInline />`

### Step 2 — Dynamic generation via API (for on-demand content)

```typescript
// Call from your frontend
const res = await fetch('/api/generate-video', {
  method: 'POST',
  body: JSON.stringify({
    prompt: 'Aerial drone over Gujarat solar farm, golden hour, 4K',
    duration: 5,
    resolution: '1080p'
  })
})
const { jobId } = await res.json()

// Poll for result
const poll = setInterval(async () => {
  const status = await fetch(`/api/generate-video?jobId=${jobId}`)
  const { videoUrl, status: s } = await status.json()
  if (s === 'completed') {
    clearInterval(poll)
    // Use videoUrl
  }
}, 3000)
```

### 🎥 Recommended Seedance Prompts for GRPP

| Section | Prompt |
|---|---|
| Hero BG | `"Aerial drone shot over vast ground-mounted solar farm in Gujarat at golden hour, rows of panels stretching to horizon, slow cinematic dolly-in, lens flare, 4K photorealistic, no text"` |
| Services | `"Solar EPC engineers installing ground-mounted solar panels, Gujarat landscape, professional crew, bright midday sun, time-lapse construction, cinematic"` |
| About Us | `"Sunrise over Morbi Gujarat skyline, clean energy future, wide cinematic shot, green fields, warm golden light, no people"` |
| Projects | `"22MW solar plant flyover at Chitrapatang, Gujarat, cinematic drone, rows of panels glinting at sunrise, slow push-in, 4K"` |
| CTA | `"Time-lapse solar farm at dusk, Gujarat India, panels tracking the sun, warm light transition to twilight, cinematic, photorealistic"` |

---

## 🤖 Claude AI Chat

The `/api/chat` route uses `claude-sonnet-4-20250514` with a GRPP-specific system prompt. It has context about:
- All services (Turnkey EPC, Feasibility, Design, O&M)
- Portfolio (207MW+, 15+ projects)
- Pricing guidance for Gujarat solar market
- Contact details

**To update the AI context**, edit the `SYSTEM` constant in `app/api/chat/route.ts`.

---

## 🚢 Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in Vercel Dashboard:
# Settings → Environment Variables
# ANTHROPIC_API_KEY = sk-ant-...
# HIGGSFIELD_API_KEY = hf-...
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) for automatic deployments.

---

## 📞 Contact GRPP

- **Email:** info@greenrevolutionpowerpark.com
- **Phone:** +91 6352283856
- **Address:** 4th & 5th Floor, Horizon Arcade, Sanala Road, Morbi, Gujarat — 363641
- **Twitter:** [@Green_Rev_2020](https://x.com/Green_Rev_2020)

---

*© 2026 Green Revolution Powerpark LLP. All Rights Reserved.*
