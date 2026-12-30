/**
 * HOW TO ADD A NEW EPISODE
 * ─────────────────────────────────────────────────────────────────────────────
 * 1. Copy any episode object from the `episodes` array in EpisodesSection.tsx.
 * 2. Paste it at the TOP of the array (newest first).
 * 3. Fill in: number, title, guest, role, date, duration, description,
 *    spotifyUrl, appleUrl, photo (or null for initials fallback), and topics.
 * 4. For the description, paste the transcript into Claude Code with:
 *      "Summarize this podcast transcript in 2–3 sentences for the Gildre
 *       website episode card. Focus on the guest's key insight or story."
 *    Then paste the output into the description field.
 * 5. Add the guest photo to /public/images/<firstname-lastname>-headshot.webp
 *    (or .jpg/.jpeg — either works).
 * 6. git add . && git commit -m "add ep <N>: <guest name>" && git push
 *    → Vercel auto-deploys in ~30 seconds.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import EpisodesSection from "./EpisodesSection";

export const metadata = {
  alternates: { canonical: "https://www.gildre.com/podcast" },
  title: "Start to Scale: Startup & Founder Podcast | Gildre",
  description:
    "Listen to 57+ real conversations with exited and scaling founders. 30–50 minute episodes on fundraising, B2B SaaS, DTC growth, and exits. Hosted by Gildre.",
  openGraph: {
    title: "Start to Scale: Startup & Founder Podcast | Gildre",
    description:
      "57+ real conversations with exited and scaling founders. 30–50 minute episodes on fundraising, B2B SaaS, DTC growth, and exits.",
    url: "https://www.gildre.com/podcast",
    siteName: "Gildre",
    type: "website",
    images: [{ url: "https://www.gildre.com/opengraph-image.png", width: 1200, height: 630, alt: "Start to Scale Podcast by Gildre" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Start to Scale: Startup & Founder Podcast | Gildre",
    description:
      "57+ real conversations with exited and scaling founders on fundraising, exits, AI, and scaling.",
  },
};

/* ─── Platform links ─────────────────────────────────────────────── */
const platforms = [
  {
    name: "Spotify",
    href: "https://open.spotify.com/show/3loSk2bBTZQdklXJdJ5r72",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
      </svg>
    ),
  },
  {
    name: "Apple Podcasts",
    href: "https://podcasts.apple.com/us/podcast/start-to-scale-the-founders-podcast-by-gildre/id1706846585",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 4.5a7.5 7.5 0 11-.001 15.001A7.5 7.5 0 0112 4.5zm0 2.25a5.25 5.25 0 100 10.5 5.25 5.25 0 000-10.5zm0 2.25a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm-.75 4.5h1.5v3h-1.5v-3z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@GildreforFounders",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "PodcastSeries",
  "@id": "https://www.gildre.com/podcast#series",
  name: "Start to Scale",
  description:
    "Start to Scale is Gildre's founder interview podcast — real conversations with exited and scaling founders on fundraising, B2B SaaS, DTC growth, and exits.",
  url: "https://www.gildre.com/podcast",
  image: "https://www.gildre.com/opengraph-image.png",
  author: { "@type": "Person", name: "Taiga Gamell" },
  publisher: { "@type": "Organization", name: "Gildre", url: "https://www.gildre.com" },
  webFeed: "https://anchor.fm/s/gildre-spotlight/podcast/rss",
};

function MicIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <rect x="9" y="2" width="6" height="11" rx="3" />
      <path d="M5 10a7 7 0 0014 0" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="8" y1="22" x2="16" y2="22" />
    </svg>
  );
}

function PlatformBadge({ platform }: { platform: (typeof platforms)[0] }) {
  return (
    <a
      href={platform.href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 hover:opacity-80"
      style={{
        backgroundColor: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.1)",
        color: "rgba(255,255,255,0.8)",
      }}
    >
      <span style={{ color: "#C9A96E" }}>{platform.icon}</span>
      <span>{platform.name}</span>
    </a>
  );
}

export default function PodcastPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <main style={{ backgroundColor: "#080e1a", minHeight: "100vh" }}>

        {/* ── Hero ──────────────────────────────────────────────────── */}
        <section className="relative px-6 pb-16 pt-32 sm:pt-40 overflow-hidden">
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 opacity-[0.06]"
            style={{ background: "radial-gradient(ellipse, #C9A96E 0%, transparent 65%)" }}
          />

          <div className="relative mx-auto max-w-3xl text-center">
            <div
              className="mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em]"
              style={{
                backgroundColor: "rgba(201,169,110,0.1)",
                border: "1px solid rgba(201,169,110,0.25)",
                color: "#C9A96E",
              }}
            >
              <MicIcon />
              <span>Start to Scale</span>
            </div>

            <h1
              className="mb-4 text-[clamp(2.5rem,6vw,4rem)] font-bold leading-[1.1] text-white"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              Founders who&apos;ve{" "}
              <span style={{ color: "#C9A96E" }}>done it</span>.
            </h1>

            <h2
              className="mx-auto mb-5 max-w-2xl text-base font-medium leading-relaxed sm:text-lg"
              style={{ color: "rgba(255,255,255,0.55)" }}
            >
              The startup podcast for founders building, raising, and scaling real businesses.
            </h2>

            <p className="mx-auto mb-10 max-w-lg text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.4)" }}>
              One founder. One real conversation. 30–50 minutes on what it actually took.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              {platforms.map((p) => (
                <PlatformBadge key={p.name} platform={p} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Stats bar ─────────────────────────────────────────────── */}
        <section
          className="border-y px-6 py-8"
          style={{ borderColor: "rgba(255,255,255,0.06)", backgroundColor: "rgba(255,255,255,0.02)" }}
        >
          <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-10 sm:gap-16">
            {[
              { stat: "57+", label: "Episodes" },
              { stat: "30–50", label: "Minutes each" },
              { stat: "1", label: "Founder per episode" },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <p className="text-3xl font-bold" style={{ fontFamily: "var(--font-fraunces)", color: "#C9A96E" }}>
                  {item.stat}
                </p>
                <p className="mt-1 text-xs uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.35)" }}>
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Featured Episode Player ───────────────────────────────── */}
        <section className="px-6 py-12 sm:py-16">
          <div className="mx-auto max-w-3xl">
            <p className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.22em]" style={{ color: "#C9A96E" }}>
              Latest Episode
            </p>
            <h2
              className="mb-1 text-xl font-bold text-white sm:text-2xl"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              Ep. 57 · Nelson Brooks
            </h2>
            <p className="mb-6 text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
              From COVID layoff to Shark Tank deal. How Nelson built Cabana Boys across 10 US markets and secured investment from Kendra Scott. The hospitality playbook that scales on charisma, not appearance.
            </p>

            <div
              className="overflow-hidden rounded-2xl"
              style={{ border: "1px solid rgba(201,169,110,0.2)" }}
            >
              <iframe
                src="https://open.spotify.com/embed/show/3loSk2bBTZQdklXJdJ5r72?utm_source=generator&theme=0"
                width="100%"
                height="352"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title="Start to Scale Podcast on Spotify"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href="/blog/nelson-brooks-cabana-boys-shark-tank-founder"
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-semibold transition-all hover:opacity-80"
                style={{ backgroundColor: "rgba(201,169,110,0.1)", color: "#C9A96E", border: "1px solid rgba(201,169,110,0.25)" }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                Read Article
              </a>
              <a
                href="https://open.spotify.com/show/3loSk2bBTZQdklXJdJ5r72"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-semibold transition-all hover:opacity-80"
                style={{ backgroundColor: "rgba(30,215,96,0.1)", color: "#1ed760", border: "1px solid rgba(30,215,96,0.2)" }}
              >
                Listen on Spotify
              </a>
            </div>
          </div>
        </section>

        {/* ── Episodes grid (client component with filters + newsletter) */}
        <EpisodesSection />

        {/* ── Be a guest CTA ────────────────────────────────────────── */}
        <section
          className="px-6 py-16 sm:py-24"
          style={{ backgroundColor: "rgba(201,169,110,0.04)", borderTop: "1px solid rgba(201,169,110,0.1)" }}
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.22em]" style={{ color: "#C9A96E" }}>
              Be on the show
            </p>
            <h2
              className="mb-4 text-[1.75rem] font-bold text-white sm:text-[2.25rem]"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              Founders who&apos;ve scaled.
              <br />
              <span style={{ color: "#C9A96E" }}>Interested in sharing your story?</span>
            </h2>
            <p className="mb-8 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
              We only record with founders who have real reps — a raise, an exit, a lesson hard-earned.
              If that&apos;s you, reach out.
            </p>
            <a
              href="https://calendly.com/taiga-gildre/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-xl px-8 py-4 text-sm font-bold transition-all duration-200 hover:opacity-90"
              style={{
                backgroundColor: "#C9A96E",
                color: "#1C2744",
                boxShadow: "0 4px 24px rgba(201,169,110,0.35)",
              }}
            >
              Pitch yourself as a guest
            </a>
          </div>
        </section>

        {/* ── Footer spacer ─────────────────────────────────────────── */}
        <div className="px-6 py-12 text-center">
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>
            Start to Scale is produced by{" "}
            <a href="https://www.gildre.com" className="underline underline-offset-2 hover:text-white/40" target="_blank" rel="noopener noreferrer">
              Gildre
            </a>
            . New episodes drop monthly.
          </p>
        </div>
      </main>
    </>
  );
}
