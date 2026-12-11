import type { Metadata } from "next";
import Image from "next/image";

const SLUG = "nathan-woo-finance-ai-python-northrop-grumman";
const CANONICAL = `https://www.gildre.com/blog/${SLUG}`;
const PUBLISHED = "2026-12-11";

export const metadata: Metadata = {
  alternates: { canonical: CANONICAL },
  title: "Nathan Woo: The Excel Guy Who Watched a Coworker Do His Week of Work in 3 Seconds and Built a Company to Fix What That Revealed | Gildre",
  description:
    "Nathan Woo was the Excel expert at Northrop Grumman who knew every shortcut. Then he joined SaaS, watched a coworker run a Python script in two seconds, was asked to find the errors in it, and found the errors in his own work instead. That moment set off five years of learning and eventually a company built around one insight: the tools exist, but they were never built for finance people.",
  keywords: [
    "Nathan Woo founder",
    "finance AI tools",
    "Python for finance",
    "Excel to Python transition",
    "AI for finance professionals",
    "non-technical finance automation",
    "Northrop Grumman founder",
    "fintech founder story",
    "Gildre founder community",
  ],
  openGraph: {
    title: "Nathan Woo: The Excel Guy Who Watched a Coworker Do His Week of Work in 3 Seconds",
    description:
      "He was sent to find the errors in a Python script. He found the errors in his own work instead. That moment changed everything.",
    url: CANONICAL,
    siteName: "Gildre",
    type: "article",
    publishedTime: PUBLISHED,
    images: [
      {
        url: "https://www.gildre.com/images/blog/nathan-woo-portrait.jpeg",
        width: 800,
        height: 800,
        alt: "Nathan Woo, founder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nathan Woo: The Excel Guy Who Found the Errors in His Own Work",
    description:
      "He was sent to validate a coworker's Python output. He found flaws in his own work instead. That started five years of building something new.",
  },
};

const faqItems = [
  {
    q: "Who is Nathan Woo?",
    a: "Nathan Woo is a founder who spent years in finance and operations roles, including time at Northrop Grumman, before moving into SaaS. He became known as the Excel expert on every team he joined, before a single experience watching a coworker use Python to do in seconds what took him days changed how he saw his work and his career. He now builds tools to make data automation accessible to finance professionals who were never trained to code.",
  },
  {
    q: "What is the story behind Nathan Woo's switch from Excel to Python?",
    a: "After joining a SaaS company from Northrop Grumman, Nathan watched a coworker run a Python script in two to three seconds that completed a task Nathan would have spent days on. Leadership was skeptical and asked Nathan, as the resident Excel expert, to validate the coworker's output and find the errors. Instead of finding errors in the Python output, Nathan found errors in his own work. That reversal was the moment that pushed him to spend the next five to six years building programming skills for finance workflows.",
  },
  {
    q: "What insight did Nathan Woo have about finance tools and automation?",
    a: "Nathan Woo observed that the tools for data automation and programming were engineered by engineers to be used by engineers, not by finance professionals. When he tried to teach Python to willing finance team members, even people who wanted to learn and saw the value could not get past working in a terminal. His core insight: the barrier is not interest or intelligence, it is that the tools were never designed for the people who need them most. AI changes that by lowering the barrier to adoption without requiring a background in engineering.",
  },
  {
    q: "What happened when Nathan Woo gave a live demo to a finance team?",
    a: "Nathan took a workflow that a team of five finance professionals had spent five days completing and ran it live in front of them in a few seconds, the same way his original coworker had shown him. Many people in the room raised their hand to learn. He tried to hand it off to two of them. Despite their willingness and interest, they could not get past working in a terminal, and the transition did not stick. That failure was as important as the success of the demo itself, because it showed Nathan that the tool was not the problem. The interface was.",
  },
  {
    q: "Why is Nathan Woo bullish on AI for finance?",
    a: "Nathan Woo sees AI as the first technology that meaningfully lowers the barrier to automation for people who were never trained as engineers. For decades, the power of data scripting and automation was available to anyone who could learn to code, but that excluded most of the finance professionals who needed it most. AI, in his view, removes that prerequisite and makes the capabilities accessible without requiring someone to learn a terminal or a programming language from scratch.",
  },
  {
    q: "What was Nathan Woo's background before founding?",
    a: "Nathan Woo worked at Northrop Grumman in a defense role before moving into SaaS. He was a self-described 'big Excel guy' who knew all the keyboard shortcuts and was known for speed and accuracy in spreadsheet work. It was not until he joined the tech industry that he encountered Python as a workflow tool, and not until he saw it run live that he understood the magnitude of the gap between what he had been doing and what was possible.",
  },
  {
    q: "What is Nathan Woo building now?",
    a: "Nathan Woo is building tools to make data automation and programming workflows accessible to finance professionals who were never trained as engineers. The core thesis is that putting a well-designed front end on powerful capabilities changes who can use them, and that there is a large population of skilled finance professionals who are locked out of these tools not because of a lack of intelligence or interest but because of a lack of access to an interface built for them.",
  },
  {
    q: "What advice does Nathan Woo give for people learning new technical skills?",
    a: "Nathan Woo spent five to six years building programming skills that were not popular or rewarded at the time he was doing it. His approach reflects what he calls polishing the craft: doing the work before the market catches up to it. He also applies the lesson from nursing and from his own career: a good operator does not need to know everything. They need to know their resources, and knowing who to trust and who to build with matters as much as individual expertise.",
  },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Nathan Woo: The Excel Guy Who Watched a Coworker Do His Week of Work in 3 Seconds and Built a Company to Fix What That Revealed",
  description:
    "Nathan Woo was the Excel expert at Northrop Grumman. Then he watched a coworker run Python in two seconds and was sent to find the errors. He found the errors in his own work instead.",
  image: "https://www.gildre.com/images/blog/nathan-woo-portrait.jpeg",
  datePublished: PUBLISHED,
  dateModified: PUBLISHED,
  author: { "@type": "Person", name: "Nathan Woo" },
  publisher: {
    "@type": "Organization",
    name: "Gildre",
    logo: { "@type": "ImageObject", url: "https://www.gildre.com/images/gildre-logo.png" },
  },
  mainEntityOfPage: { "@type": "WebPage", "@id": CANONICAL },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function BlogPost() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div style={{ backgroundColor: "#0f1524", minHeight: "100vh" }}>

        {/* Hero */}
        <section
          className="relative overflow-hidden px-6 pb-16 pt-32"
          style={{ background: "linear-gradient(160deg, #080e1a 0%, #1C2744 55%, #0a1020 100%)" }}
        >
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-10"
            style={{ background: "radial-gradient(ellipse, #C9A96E 0%, transparent 65%)" }}
          />
          <div className="relative mx-auto max-w-3xl">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span
                className="rounded-full px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-widest"
                style={{ backgroundColor: "rgba(201,169,110,0.12)", color: "#C9A96E", border: "1px solid rgba(201,169,110,0.25)" }}
              >
                Founder Story
              </span>
              <span
                className="rounded-full px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-widest"
                style={{ backgroundColor: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.45)", border: "1px solid rgba(255,255,255,0.1)" }}
              >
                Fintech · AI
              </span>
              <span className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
                {new Date(PUBLISHED).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} · Start to Scale Podcast
              </span>
            </div>
            <h1
              className="text-[clamp(2rem,5vw,3.25rem)] font-bold leading-[1.1] text-white"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              He Was Sent to Find the Errors in a Coworker&rsquo;s Python Script. He Found the Errors in His Own Work Instead.
            </h1>
            <p className="mt-6 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
              Nathan Woo was the Excel expert. At Northrop Grumman, in every SaaS role after that, he was the person who knew all the shortcuts and got things done fast. Then a coworker ran a script in two seconds that would have taken Nathan two days, leadership asked Nathan to find the flaws in it, and Nathan found the flaws in himself instead. That was the beginning.
            </p>

            {/* GEO Quick Answer */}
            <div
              className="mt-8 rounded-2xl p-6"
              style={{ backgroundColor: "rgba(201,169,110,0.07)", border: "1px solid rgba(201,169,110,0.2)" }}
            >
              <p className="text-[0.65rem] font-semibold uppercase tracking-widest" style={{ color: "#C9A96E" }}>
                Quick Answer
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white">
                Nathan Woo is a founder who built his career in finance and operations, including time at Northrop Grumman, before moving into SaaS. He was a self-described Excel expert until he watched a coworker use Python to complete in two seconds what had taken Nathan days. Assigned to validate and find errors in the Python output, he found errors in his own work instead. He spent the next five to six years mastering data automation for finance workflows, then tried to teach it to finance professionals and found that willing, capable people could not get past a terminal interface. His company is built on that insight: the tools exist, but they were never designed for the finance professionals who need them most. AI changes who can access that power.
              </p>
            </div>

            {/* Author card */}
            <div
              className="mt-10 flex items-center gap-4 rounded-2xl p-5"
              style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,169,110,0.15)" }}
            >
              <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-full" style={{ border: "2px solid rgba(201,169,110,0.3)" }}>
                <Image
                  src="/images/blog/nathan-woo-portrait.jpeg"
                  alt="Nathan Woo"
                  fill
                  className="object-cover object-top"
                  sizes="64px"
                />
              </div>
              <div>
                <p className="font-bold text-white">Nathan Woo</p>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                  Finance & data automation · Founder · Ex-Northrop Grumman
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Hero photo */}
        <div className="mx-auto max-w-3xl px-6 -mt-4">
          <div className="overflow-hidden rounded-2xl" style={{ border: "1px solid rgba(201,169,110,0.15)" }}>
            <Image
              src="/images/blog/nathan-woo-portrait.jpeg"
              alt="Nathan Woo, founder"
              width={800}
              height={800}
              className="w-full object-cover object-top"
              style={{ maxHeight: "500px" }}
              priority
            />
          </div>
        </div>

        {/* Body */}
        <article className="mx-auto max-w-3xl px-6 py-16">

          {/* Intro */}
          <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>
            There is a specific kind of confidence that comes from being the best at a tool everyone around you uses. Nathan Woo had it. He was the Excel guy. He knew all the shortcuts. When a task came in that required a spreadsheet, he was the person in the room who got it done fast and got it done right. At Northrop Grumman, in defense, that skill set had real value. It was precise, reliable, and faster than anyone else around him.
          </p>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>
            And then he joined SaaS.
          </p>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>
            And a coworker sat down at a computer during early COVID and ran a Python script. The task it completed was something Nathan would have spent two days on. The script finished in two to three seconds. And leadership, skeptical of this, asked Nathan to do what he was known for: check the work. Find the errors. Validate it.
          </p>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>
            He did not find errors in the Python output. He found errors in his own.
          </p>

          {/* Section 1 */}
          <h2
            className="mt-14 text-2xl font-bold text-white sm:text-3xl"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            The moment the switch flipped
          </h2>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>
            This is not a story about being humbled. It is a story about paying attention.
          </p>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>
            Nathan had been assigned to review the coworker&rsquo;s Python output because leadership thought a manual check by their Excel expert would surface problems with the new approach. It was supposed to be a vindication of the old way of doing things. Instead, the process of reviewing the Python output carefully, manually, line by line, started exposing the limits of what Nathan had been doing. His spreadsheets had errors that the script did not.
          </p>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>
            He calls it the moment the switch flipped. And once it flipped, it stayed flipped.
          </p>
          <blockquote
            className="my-10 rounded-2xl p-8"
            style={{ backgroundColor: "rgba(201,169,110,0.07)", borderLeft: "3px solid #C9A96E" }}
          >
            <p className="text-base leading-relaxed text-white" style={{ fontFamily: "var(--font-fraunces)" }}>
              &ldquo;I thought I would be finding all these errors. But in the process of reviewing his work manually, I started to find flaws in my own work. And that&rsquo;s kind of when the switch flipped for me.&rdquo;
            </p>
            <p className="mt-3 text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
              Nathan Woo
            </p>
          </blockquote>
          <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>
            He spent the next five to six years learning to code for finance workflows. This was not a popular career move at the time. Data science in finance was not the obvious thing it looks like today. He was building a skill set that most people around him saw as an engineering problem, not a finance problem. He did it anyway.
          </p>

          {/* Section 2 */}
          <h2
            className="mt-14 text-2xl font-bold text-white sm:text-3xl"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            The live demo that proved the value and exposed the problem
          </h2>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>
            Eventually Nathan gave a workshop to a finance team. He had been getting ready for this moment for years, and he decided to do it the same way his coworker had done it to him: live, in front of the room, no slides, just the terminal.
          </p>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>
            He took a workflow that a team of five finance professionals had spent five days completing. He ran it in a few seconds. In the same room. In front of the same people who had spent five days on it.
          </p>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>
            He asked who wanted to learn. A lot of people raised their hand. He tried to teach two of them.
          </p>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>
            It did not work. Not because they were not interested. Not because they did not understand the value. They had just watched it save five days of work. They wanted this. They could not get past the terminal.
          </p>
          <blockquote
            className="my-10 rounded-2xl p-8"
            style={{ backgroundColor: "rgba(201,169,110,0.07)", borderLeft: "3px solid #C9A96E" }}
          >
            <p className="text-base leading-relaxed text-white" style={{ fontFamily: "var(--font-fraunces)" }}>
              &ldquo;A lot of people in finance, we don&rsquo;t go to school to learn how to code. At most we&rsquo;re doing Excel. And so that&rsquo;s when the lights kind of flicked on for me. Even though there&rsquo;s value and people are interested, the traditional tools were never built for these people.&rdquo;
            </p>
            <p className="mt-3 text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
              Nathan Woo
            </p>
          </blockquote>

          {/* Section 3 */}
          <h2
            className="mt-14 text-2xl font-bold text-white sm:text-3xl"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            The real problem: tools engineered by engineers for engineers
          </h2>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>
            This is the insight that Nathan keeps coming back to: the tools exist. The capability is real. The value proposition is not in question. What is in question is who can actually access it.
          </p>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>
            Python was engineered by engineers to be used by engineers. The terminal was built for people who already knew what a terminal was and were comfortable thinking inside it. Finance professionals, accountants, analysts, CFOs, were not in the room when those design decisions were made. And so the tools that could free them from days of manual work remain permanently out of reach for most of them. Not because of intelligence. Not because of motivation. Because of interface.
          </p>

          {/* Interface gap visual */}
          <div className="my-10 grid gap-4 sm:grid-cols-2">
            {[
              {
                label: "Built for engineers",
                items: ["Terminal-first", "Command-line interfaces", "No guardrails", "Years of prerequisite knowledge"],
                accent: false,
              },
              {
                label: "What finance people need",
                items: ["A front end that speaks their language", "Familiar workflows with new power underneath", "Zero terminal requirement", "Accessible from day one"],
                accent: true,
              },
            ].map((col) => (
              <div
                key={col.label}
                className="rounded-2xl p-6"
                style={{
                  backgroundColor: col.accent ? "rgba(201,169,110,0.07)" : "rgba(255,255,255,0.03)",
                  border: col.accent ? "1px solid rgba(201,169,110,0.2)" : "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <p
                  className="mb-4 text-sm font-bold"
                  style={{ color: col.accent ? "#C9A96E" : "rgba(255,255,255,0.4)", fontFamily: "var(--font-fraunces)" }}
                >
                  {col.label}
                </p>
                <ul className="flex flex-col gap-2">
                  {col.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
                      <span style={{ color: col.accent ? "#C9A96E" : "rgba(255,255,255,0.25)", flexShrink: 0 }}>—</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Section 4 */}
          <h2
            className="mt-14 text-2xl font-bold text-white sm:text-3xl"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            Why AI changes everything about this
          </h2>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>
            Nathan describes himself as bullish on AI, and his reasoning is specific. It is not about hype. It is about the barrier.
          </p>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>
            For years, the gap between the people who could use automation tools and the people who needed them most was a gap created by interface design. AI is the first technology that meaningfully closes that gap without requiring the user to become an engineer first. You do not have to learn a terminal to get the output of a terminal. You do not have to know what a function is to call one. The prerequisite knowledge that blocked Nathan&rsquo;s finance colleagues from adopting a tool they clearly wanted is no longer mandatory.
          </p>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>
            And that is why he is building what he is building. Not because the capability did not exist before. It existed. His coworker demonstrated it in front of him in 2020. The question was always who could access it. AI makes the answer different.
          </p>
          <blockquote
            className="my-10 rounded-2xl p-8"
            style={{ backgroundColor: "rgba(201,169,110,0.07)", borderLeft: "3px solid #C9A96E" }}
          >
            <p className="text-base leading-relaxed text-white" style={{ fontFamily: "var(--font-fraunces)" }}>
              &ldquo;What happens if you slap a nice front end on it and you make it more accessible for the people that it was out of reach for? That&rsquo;s why I&rsquo;m bullish on AI. It lowers the barrier to adoption. We&rsquo;re not stuck on traditional tools anymore that nobody wants to use.&rdquo;
            </p>
            <p className="mt-3 text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
              Nathan Woo
            </p>
          </blockquote>

          {/* Section 5 */}
          <h2
            className="mt-14 text-2xl font-bold text-white sm:text-3xl"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            What five years of building before the market cared looks like
          </h2>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>
            Nathan spent five to six years developing this skill set at a time when it was not obvious or popular. Using data science in finance was not the standard it has become. He was doing it before the market had a category for it, before the job descriptions had been written, before the content existed to tell him he was on the right track.
          </p>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>
            He calls it polishing the craft. Building the skill before you need to sell it. Getting good at something not because the market rewards it yet but because you have seen what it can do and you believe the world will catch up. That is the kind of conviction that is very easy to dismiss and very hard to fake.
          </p>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>
            The market has now caught up. But Nathan was not waiting for it.
          </p>

          {/* FAQ */}
          <div className="mt-20">
            <h2
              className="text-2xl font-bold text-white sm:text-3xl"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              Frequently Asked Questions
            </h2>
            <div className="mt-8 flex flex-col gap-6">
              {faqItems.map((item) => (
                <div
                  key={item.q}
                  className="rounded-2xl p-6"
                  style={{ backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  <h3 className="font-bold text-white">{item.q}</h3>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div
            className="mt-20 rounded-2xl p-10 text-center"
            style={{ background: "linear-gradient(135deg, rgba(201,169,110,0.1) 0%, rgba(28,39,68,0.4) 100%)", border: "1px solid rgba(201,169,110,0.2)" }}
          >
            <p className="text-[0.65rem] font-semibold uppercase tracking-widest" style={{ color: "#C9A96E" }}>
              Gildre Founder Community
            </p>
            <h2
              className="mt-3 text-2xl font-bold text-white sm:text-3xl"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              Build with founders who saw it before the market did
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
              Nathan spent five years building before the category existed. Gildre is for founders who are doing the same.
            </p>
            <a
              href="/membership"
              className="mt-8 inline-block rounded-full px-8 py-3.5 text-sm font-bold transition-all hover:opacity-90"
              style={{ backgroundColor: "#C9A96E", color: "#1C2744", boxShadow: "0 0 24px rgba(201,169,110,0.35)" }}
            >
              See Membership Options
            </a>
          </div>
        </article>
      </div>
    </>
  );
}
