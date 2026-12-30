import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const TO = "taiga@gildre.com";
const FROM = "Gildre <noreply@gildre.com>";

export async function POST(req: NextRequest) {
  const data = await req.json();
  const { formType, ...fields } = data;

  let subject = "";
  let rows: Record<string, string> = {};

  switch (formType) {
    case "mentorcode":
      subject = `[Gildre] Mentor Code Signed — ${fields.firstName} ${fields.lastName}`;
      rows = {
        Name: `${fields.firstName} ${fields.lastName}`,
        Email: fields.email,
        "Date Acknowledged": fields.date,
        Agreed: "Yes",
        Submitted: fields.timestamp,
      };
      break;

    case "referralsignup":
      subject = `[Gildre] Referral Program Sign-Up — ${fields.firstName} ${fields.lastName}`;
      rows = {
        Name: `${fields.firstName} ${fields.lastName}`,
        Email: fields.email,
        "Newsletter Opt-In": fields.newsletter,
        Submitted: fields.timestamp,
      };
      break;

    case "referral":
      subject = `[Gildre] New Referral — ${fields.refFirstName} ${fields.refLastName} via ${fields.yourFirstName} ${fields.yourLastName}`;
      rows = {
        "Referred Name": `${fields.refFirstName} ${fields.refLastName}`,
        "Referred Email": fields.refEmail,
        "Referred LinkedIn": fields.refLinkedIn,
        Relationship: fields.relationship,
        "Referred By": `${fields.yourFirstName} ${fields.yourLastName}`,
        Submitted: fields.timestamp,
      };
      break;

    case "referralagreement":
      subject = `[Gildre] Referral Agreement Signed — ${fields.firstName} ${fields.lastName}`;
      rows = {
        Name: `${fields.firstName} ${fields.lastName}`,
        Email: fields.email,
        "Date Acknowledged": fields.date,
        Agreed: "Yes",
        Submitted: fields.timestamp,
      };
      break;

    case "contact":
      subject = `[Gildre Contact] ${fields.subject} — ${fields.firstName} ${fields.lastName}`;
      rows = {
        Name: `${fields.firstName} ${fields.lastName}`,
        Email: fields.email,
        Subject: fields.subject,
        Message: fields.message,
        Submitted: fields.timestamp,
      };
      break;

    case "podcast_newsletter":
      subject = `[Gildre Podcast] Newsletter Sign-Up — ${fields.email}`;
      rows = {
        Email: fields.email,
        Source: "Start to Scale Podcast Page",
        Submitted: fields.timestamp,
      };
      break;

    default:
      return NextResponse.json({ error: "Unknown form type" }, { status: 400 });
  }

  const html = `<table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${
    Object.entries(rows)
      .map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;font-weight:600;vertical-align:top">${k}</td><td style="padding:6px 0">${v ?? ""}</td></tr>`)
      .join("")
  }</table>`;

  const { error } = await resend.emails.send({
    from: FROM,
    to: TO,
    subject,
    html,
  });

  if (error) {
    console.error("[submit] Resend error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  console.log("[submit] Email sent via Resend, form:", formType);
  return NextResponse.json({ success: true });
}
