"use client";

import { useState } from "react";

export const metadata = undefined; // handled via head below

const agreementSections = [
  {
    title: "1. Services",
    body: "Gildre wishes to obtain the Mentor's services to achieve the following goals and maximize the following areas for the Members: personal development, business development, go-to-market strategy, product development, fundraising, and other areas of business expertise as needed.",
  },
  {
    title: "2. Duties & Responsibilities",
    body: "The Mentor is an independent contractor. Nothing in this Agreement shall be construed to create a partnership, joint venture, agency, fiduciary, or employment relationship between the Mentor and the Company or any Member. All Parties, including the Members, must uphold their obligations for the relationship to be successful. The Mentor agrees to maintain the professional ethics and standards of behavior expected of mentors.",
  },
  {
    title: "3. No Conflicts",
    body: "Mentor represents that compliance with the terms of this Code and provision of Services hereunder will not violate any duty which Mentor may have to any other person or entity. Mentor agrees to promptly notify the Company in writing of any competitor or potential competitor of the Member and/or the Company upon which Mentor is also performing services.",
  },
  {
    title: "4. No Partnership",
    body: "This Agreement does not create a legal partnership relationship between the Member and the Mentor, the Company and the Mentor, or between all Parties. Unless otherwise directed, the Mentor shall have no authority to enter contracts on the Company's or Member's behalf.",
  },
  {
    title: "5. Non-Solicit",
    body: "The Mentor agrees that during an active pairing made by Gildre, Mentor shall not directly or indirectly solicit or encourage any of the Members to purchase additional services through the Mentor. Under special circumstances, Mentor may request in writing to Gildre for permission on a case-by-case basis.",
  },
  {
    title: "6. Company & Member Confidentiality",
    body: "The Mentor will not disclose or use, either during the term of this Agreement or for a period of two (2) years following its termination, any proprietary or confidential information of the Company or Members without prior written permission, except to the extent necessary to perform services on the Company's or Member's behalf.",
  },
  {
    title: "7. Side Party Agreements",
    body: "Before the Mentor engages or attempts to engage a Member of Gildre in any type of professional engagement or relationship outside of this Agreement, they should notify Gildre. Regardless of any communication, the Mentor indemnifies the Company of any actions, engagements, or relationships formed independently.",
  },
  {
    title: "8. Termination of Agreement",
    body: "The Company or Mentor may terminate this Agreement and any obligations stated hereunder by providing written notice at any point. This Agreement will automatically renew after 12 months unless either party chooses to cancel.",
  },
  {
    title: "9. Limited Liability & Indemnification",
    body: "Mentors will provide services in a professional manner, making no guarantees, representations, or warranties of any kind or nature. In no event shall the Mentor be liable to the Company or Members for any indirect, consequential, or special damages concerning services rendered under this Agreement.",
  },
  {
    title: "10. Photograph & Release",
    body: "I grant Gildre permission to the rights of my image and likeness without payment or any other consideration for use on the Company website and materials for general business use. Gildre will ask permission from Mentor prior to any testimonial or use case.",
  },
  {
    title: "11. Entire Agreement",
    body: "This document reflects the entire agreement between the Mentor and the Company and reflects a complete understanding of the Parties concerning the subject matter. This Agreement supersedes all prior written and oral representations. The Agreement may not be amended, altered, or supplemented except in writing signed by both the Mentor and the Company.",
  },
  {
    title: "12. Governing Law & Venue",
    body: "This Agreement shall be governed by and construed in accordance with the laws of the State of Illinois, without regard to its conflict of law principles. Any legal action or proceeding arising under this Agreement shall be brought exclusively in the state or federal courts located in Illinois.",
  },
  {
    title: "13. Survival",
    body: "Upon the termination of this Agreement for any reason, those provisions which by their nature are intended to survive termination shall so survive. This includes the Mentor's obligations under Section 5 (Non-Solicit), Section 6 (Confidentiality), Section 9 (Limited Liability & Indemnification), and Section 12 (Governing Law & Venue).",
  },
];

export default function MentorAgreementPage() {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", agreed: false });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.agreed) return;
    setStatus("loading");

    const now = new Date();
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "mentorcode",
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          date: now.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
          timestamp: now.toISOString(),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const isValid = form.firstName.trim() && form.lastName.trim() && form.email.trim() && form.agreed;

  if (status === "success") {
    return (
      <div style={{ backgroundColor: "#0f1524", minHeight: "100vh" }}>
        <section
          className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
          style={{ background: "linear-gradient(160deg, #080e1a 0%, #1C2744 55%, #0a1020 100%)" }}
        >
          <div
            className="mb-6 flex h-16 w-16 items-center justify-center rounded-full"
            style={{ backgroundColor: "rgba(201,169,110,0.15)", border: "1px solid rgba(201,169,110,0.3)" }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h1
            className="text-3xl font-bold text-white sm:text-4xl"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            Agreement Signed
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
            Thank you, {form.firstName}. Your signed agreement has been received. You&rsquo;ll hear from the Gildre team shortly with your next onboarding steps.
          </p>
          <a
            href="/mentor-onboarding"
            className="mt-8 inline-block rounded-full px-8 py-3.5 text-sm font-bold transition-all hover:opacity-90"
            style={{ backgroundColor: "#C9A96E", color: "#1C2744" }}
          >
            Back to Onboarding
          </a>
        </section>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: "#0f1524", minHeight: "100vh" }}>
      {/* noindex injected via route segment config below */}

      {/* Hero */}
      <section
        className="relative overflow-hidden px-6 pb-16 pt-32"
        style={{ background: "linear-gradient(160deg, #080e1a 0%, #1C2744 55%, #0a1020 100%)" }}
      >
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-10"
          style={{ background: "radial-gradient(ellipse, #C9A96E 0%, transparent 65%)" }}
        />
        <div className="relative mx-auto max-w-2xl text-center">
          <div
            className="mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-widest"
            style={{ backgroundColor: "rgba(201,169,110,0.12)", color: "#C9A96E", border: "1px solid rgba(201,169,110,0.25)" }}
          >
            Mentor Onboarding
          </div>
          <h1
            className="text-[clamp(2rem,5vw,3rem)] font-bold leading-[1.1] text-white"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            Gildre Mentor Code of Conduct
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
            Please read the agreement in full, then sign at the bottom. This takes under 2 minutes.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-2xl px-6 pb-24">

        {/* Preamble */}
        <div
          className="mt-10 rounded-2xl p-6"
          style={{ backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
        >
          <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
            This Mentor Code of Conduct (the &ldquo;Code&rdquo; or &ldquo;Agreement&rdquo;) is entered into on the acknowledgment date, by and between the Mentor, Gildre, an Illinois LLC (the &ldquo;Company&rdquo;), and participating individuals enrolled in the Company&rsquo;s network (the &ldquo;Members&rdquo;), subject to the Gildre Member Code of Conduct. The purpose of this Agreement is to develop a meaningful mentoring relationship via 1-on-1 phone or video calls for an expected time commitment of 1 hour monthly.
          </p>
        </div>

        {/* Agreement sections */}
        <div className="mt-6 flex flex-col gap-3">
          {agreementSections.map((s) => (
            <div
              key={s.title}
              className="rounded-xl p-5"
              style={{ backgroundColor: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <p className="text-sm font-bold text-white">{s.title}</p>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
                {s.body}
              </p>
            </div>
          ))}
        </div>

        {/* Signature form */}
        <form
          onSubmit={handleSubmit}
          className="mt-10 rounded-2xl p-8"
          style={{ backgroundColor: "rgba(201,169,110,0.06)", border: "1px solid rgba(201,169,110,0.2)" }}
        >
          <p
            className="text-lg font-bold text-white"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            Sign the Agreement
          </p>
          <p className="mt-1 text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
            By submitting, you confirm you have read and agree to the Gildre Mentor Code of Conduct.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.4)" }}>
                First Name
              </label>
              <input
                type="text"
                name="firstName"
                required
                value={form.firstName}
                onChange={handleChange}
                placeholder="Jane"
                className="rounded-xl px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-white/20"
                style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.4)" }}>
                Last Name
              </label>
              <input
                type="text"
                name="lastName"
                required
                value={form.lastName}
                onChange={handleChange}
                placeholder="Smith"
                className="rounded-xl px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-white/20"
                style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
              />
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.4)" }}>
              Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="jane@company.com"
              className="rounded-xl px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-white/20"
              style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
            />
          </div>

          <label
            className="mt-6 flex cursor-pointer items-start gap-3"
          >
            <div className="relative mt-0.5 flex-shrink-0">
              <input
                type="checkbox"
                name="agreed"
                checked={form.agreed}
                onChange={handleChange}
                className="sr-only"
              />
              <div
                className="flex h-5 w-5 items-center justify-center rounded"
                style={{
                  backgroundColor: form.agreed ? "#C9A96E" : "rgba(255,255,255,0.05)",
                  border: form.agreed ? "1px solid #C9A96E" : "1px solid rgba(255,255,255,0.15)",
                  transition: "all 0.15s",
                }}
              >
                {form.agreed && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#1C2744" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="10 3 5 9 2 6" />
                  </svg>
                )}
              </div>
            </div>
            <span className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
              I have read and agree to the Gildre Mentor Code of Conduct in full. I understand this is a binding agreement between myself and Gildre, an Illinois LLC.
            </span>
          </label>

          {status === "error" && (
            <p className="mt-4 text-sm" style={{ color: "#f87171" }}>
              Something went wrong. Please try again or email taiga@gildre.com.
            </p>
          )}

          <button
            type="submit"
            disabled={!isValid || status === "loading"}
            className="mt-6 w-full rounded-full py-3.5 text-sm font-bold transition-all"
            style={{
              backgroundColor: isValid ? "#C9A96E" : "rgba(255,255,255,0.08)",
              color: isValid ? "#1C2744" : "rgba(255,255,255,0.3)",
              cursor: isValid && status !== "loading" ? "pointer" : "not-allowed",
            }}
          >
            {status === "loading" ? "Submitting..." : "Sign the Agreement"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
          Questions? Email{" "}
          <a href="mailto:taiga@gildre.com" style={{ color: "rgba(201,169,110,0.7)" }}>
            taiga@gildre.com
          </a>
        </p>
      </div>
    </div>
  );
}
