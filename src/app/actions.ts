"use server";

import { Resend } from 'resend';
import { createClient } from "@supabase/supabase-js";

const resend = new Resend(process.env.RESEND_API_KEY);

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { persistSession: false },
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

  // Insert into Supabase
  const { error: dbError } = await supabase
    .from("leads")
    .insert([{ name, email, phone, industry, message }]);

  if (dbError) {
    console.error("Lead insert failed:", dbError);
    return { ok: false, error: dbError.message };
  }

  // Send email notification
  try {
    await resend.emails.send({
      from: 'StrataLOGIK <brendan@mail.stratalogik.io>',
      to: ['brendan@stratalogik.io'], // ← Change this to your email!
      subject: `New Lead: ${name} - ${industry}`,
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
    // Don't fail the request - lead was saved successfully
  }

  return { ok: true };
}