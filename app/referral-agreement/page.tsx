"use client";

import { useState } from "react";

const agreementSections = [
  {
    title: "1. Purpose",
    body: "Gildre (the \"Company\") and the Referral Partner (the \"Partner\") enter into this Agreement to establish the terms under which the Partner may refer individuals to Gildre's founder community and membership programs. The purpose of this Agreement is to formalize the referral relationship and ensure both parties understand their respective roles and obligations.",
  },
  {
    title: "2. Referral Eligibility",
    body: "The Partner agrees to refer only individuals who, to the best of their knowledge, are genuine founders, operators, or entrepreneurs who may benefit from Gildre's programs. The Partner will not refer individuals for personal gain unrelated to the referred individual's genuine interest in Gildre. Gildre reserves the right to accept or decline any referral at its sole discretion.",
  },
  {
    title: "3. Partner Obligations",
    body: "The Partner agrees to: (a) introduce referrals in an honest and professional manner; (b) accurately represent Gildre's programs and services to referred individuals; (c) obtain the referred individual's consent before sharing their contact information with Gildre; and (d) not make promises or guarantees on behalf of Gildre regarding membership, pricing, or outcomes.",
  },
  {
    title: "4. Independent Contractor",
    body: "The Partner is an independent contractor. Nothing in this Agreement shall be construed to create a partnership, joint venture, agency, employment, or fiduciary relationship between the Partner and Gildre. The Partner has no authority to enter into contracts or make commitments on Gildre's behalf.",
  },
  {
    title: "5. Confidentiality",
    body: "The Partner will not disclose or use, during the term of this Agreement or for two (2) years following termination, any proprietary or confidential information of Gildre or its members that may be shared in the course of this relationship, without prior written permission from Gildre.",
  },
  {
    title: "6. Non-Solicit",
    body: "During any active referral relationship with Gildre, the Partner shall not directly or indirectly solicit Gildre members for competing services or products without prior written consent from Gildre.",
  },
  {
    title: "7. No Guarantee of Compensation",
    body: "Unless otherwise specified in a separate written agreement signed by both parties, referrals do not entitle the Partner to monetary compensation, equity, or any other form of consideration. Any referral incentive program offered by Gildre will be communicated separately and in writing.",
  },
  {
    title: "8. Termination",
    body: "Either party may terminate this Agreement at any time by providing written notice to the other party. Termination does not affect obligations that by their nature survive termination, including confidentiality and non-solicit provisions.",
  },
  {
    title: "9. Limited Liability",
    body: "Gildre shall not be liable to the Partner for any indirect, consequential, or special damages arising from or related to this Agreement or any referral activity. The Partner acknowledges that Gildre makes no representations or warranties about membership outcomes for referred individuals.",
  },
  {
    title: "10. Governing Law",
    body: "This Agreement shall be governed by and construed in accordance with the laws of the State of Illinois, without regard to its conflict of law principles. Any legal action or proceeding arising under this Agreement shall be brought exclusively in the state or federal courts located in Illinois.",
  },
  {
    title: "11. Entire Agreement",
    body: "This Agreement constitutes the entire agreement between the parties with respect to the subject matter herein and supersedes all prior oral and written understandings. This Agreement may not be amended except in writing signed by both parties.",
  },
];

export default function ReferralAgreementPage() {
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
          formType: "referralagreement",
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          date: now.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
          timestamp: now.toISOString(),
        }),
      });
      const data = await res.json();
      setStatus(data.success ? "success" : "error");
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
            Thank you, {form.firstName}. Your signed referral agreement has been received. The Gildre team will be in touch shortly.
          </p>
          <a
            href="/referral"
            className="mt-8 inline-block rounded-full px-8 py-3.5 text-sm font-bold transition-all hover:opacity-90"
            style={{ backgroundColor: "#C9A96E", color: "#1C2744" }}
          >
            View Referral Program
          </a>
        </section>
      </div>
    );
  }

  return (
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
        <div className="relative mx-auto max-w-2xl text-center">
          <div
            className="mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-widest"
            style={{ backgroundColor: "rgba(201,169,110,0.12)", color: "#C9A96E", border: "1px solid rgba(201,169,110,0.25)" }}
          >
            Referral Program
          </div>
          <h1
            className="text-[clamp(2rem,5vw,3rem)] font-bold leading-[1.1] text-white"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            Gildre Referral Partner Agreement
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
            This Referral Partner Agreement (the &ldquo;Agreement&rdquo;) is entered into on the acknowledgment date, by and between the Referral Partner and Gildre, an Illinois LLC (the &ldquo;Company&rdquo;). By signing below, you agree to introduce qualified founders and operators to Gildre&rsquo;s community programs in accordance with the terms set out here.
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
            By submitting, you confirm you have read and agree to the Gildre Referral Partner Agreement.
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
                className="rounded-xl px-4 py-3 text-sm text-white outline-none placeholder:text-white/20"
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
                className="rounded-xl px-4 py-3 text-sm text-white outline-none placeholder:text-white/20"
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
              className="rounded-xl px-4 py-3 text-sm text-white outline-none placeholder:text-white/20"
              style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
            />
          </div>

          <label className="mt-6 flex cursor-pointer items-start gap-3">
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
              I have read and agree to the Gildre Referral Partner Agreement in full. I understand this is a binding agreement between myself and Gildre, an Illinois LLC.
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
