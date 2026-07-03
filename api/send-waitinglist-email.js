// Sample Vercel serverless function for the Wegovy Tablets Waiting List form.
//
// NOTE FOR THE DEVELOPER: this static clone only contains the built frontend -
// the real /api/send-contact-email function (source) is not part of this export,
// so its exact mail provider/credentials are unknown here. This file mirrors the
// same request/response shape the frontend expects (POST JSON in, {message} JSON
// out, non-2xx on failure) using nodemailer/SMTP as a common default. Swap the
// transport block below for whatever your existing send-contact-email function
// already uses (Resend, SendGrid, Postmark, etc.) so both forms send the same way.

import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { firstName, surname, dob, email, phone, consent, submittedAt } = req.body || {};

  if (!firstName || !surname || !dob || !email || !phone || !consent) {
    return res.status(400).json({ message: "Missing required fields" });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: "Invalid email address" });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const submittedDate = submittedAt ? new Date(submittedAt) : new Date();

  const textBody = [
    "New Wegovy Tablets Waiting List submission",
    "",
    `First name: ${firstName}`,
    `Surname: ${surname}`,
    `Date of birth: ${dob}`,
    `Email address: ${email}`,
    `Phone number: ${phone}`,
    `Consent given: ${consent ? "Yes" : "No"}`,
    `Submitted: ${submittedDate.toLocaleString("en-GB", { timeZone: "Europe/London" })}`,
  ].join("\n");

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: "manager@northumbriawaypharmacy.com",
      replyTo: email,
      subject: "New Wegovy Tablets Waiting List Submission",
      text: textBody,
    });
    return res.status(200).json({ message: "Submitted" });
  } catch (err) {
    console.error("send-waitinglist-email failed:", err);
    return res.status(500).json({ message: "Failed to send waiting list email" });
  }
}
