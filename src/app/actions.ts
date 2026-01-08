"use server";

import { Resend } from "resend";
import { createClient } from "@supabase/supabase-js";

const resend = new Resend(process.env.RESEND_API_KEY!);

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseSecretKey = process.env.NEXT_SECRET_SUPABASE_KEY!;

/**
 * Server-only Supabase client
 * - Uses SECRET key
 * - No session persistence
 * - Safe for inserts / admin ops
 */
const supabase = createClient(supabaseUrl, supabaseSecretKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});

export async function submitLead(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const industry = String(formData.get("industry") || "").trim();
  const message = String(formData.get("message") || "").trim();

  if (!name || !email || !phone || !industry || !message) {
    return { ok: false, error: "Missing required fields" };
  }

  /* ============================
     Insert into Supabase
  ============================ */
  const { error: dbError } = await supabase
    .from("leads")
    .insert({
      name,
      email,
      phone,
      industry,
      message,
    });

  if (dbError) {
    console.error("Lead insert failed:", dbError);
    return { ok: false, error: dbError.message };
  }

  /* ============================
     Email notification (non-blocking)
  ============================ */
  try {
    await resend.emails.send({
      from: "StrataLOGIK <brendan@mail.stratalogik.io>",
      to: ["brendan@stratalogik.io"],
      subject: `New Lead: ${name} – ${industry}`,
      html: `
        <h2>New Lead Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Industry:</strong> ${industry}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
        <hr />
        <p><small>Submitted at: ${new Date().toLocaleString()}</small></p>
      `,
    });
  } catch (emailError) {
    console.error("Email error:", emailError);
    // Lead is already saved — do not fail request
  }

  return { ok: true };
}
