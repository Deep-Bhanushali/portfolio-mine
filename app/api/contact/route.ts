import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { user_name, user_email, subject, message, website_check } = await req.json();

    // Anti-bot honeypot check: silently succeed if bot filled the hidden field
    if (website_check) {
      return NextResponse.json({ message: "Dispatched successfully" });
    }

    // Compulsory field validation
    if (!user_email || typeof user_email !== "string" || !user_email.trim()) {
      return NextResponse.json(
        { error: "Email address is compulsory." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(user_email.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!user_name || typeof user_name !== "string" || !user_name.trim()) {
      return NextResponse.json(
        { error: "Name is compulsory." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { error: "Message is compulsory." },
        { status: 400 }
      );
    }

    // Verify email service configuration
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.warn("EMAIL_USER or EMAIL_PASS environment variables are not configured.");
      return NextResponse.json(
        { error: "Email service is temporarily unconfigured. Please email directly." },
        { status: 503 }
      );
    }

    // Create a transporter using your email service
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // 1. Email to YOU (the portfolio owner)
    const adminMailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_RECEIVER || process.env.EMAIL_USER,
      replyTo: user_email.trim(),
      subject: `New Portfolio Inquiry: ${subject || "General Inquiry"}`,
      text: `
        You have a new message from your portfolio contact form.
        
        Name: ${user_name.trim()}
        Email: ${user_email.trim()}
        Subject: ${subject || "General Inquiry"}
        
        Message:
        ${message.trim()}
      `,
      html: `
        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px; max-width: 600px;">
          <h2 style="color: #3B82F6;">🚀 New Portfolio Inquiry</h2>
          <p><strong>Name:</strong> ${user_name.trim()}</p>
          <p><strong>Email:</strong> ${user_email.trim()}</p>
          <p><strong>Subject:</strong> ${subject || "General Inquiry"}</p>
          <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap; background: #f9fafb; padding: 15px; border-radius: 8px;">${message.trim()}</p>
        </div>
      `,
    };

    // 2. Confirmation Email to the SENDER
    const senderMailOptions = {
      from: process.env.EMAIL_USER,
      to: user_email.trim(),
      subject: `Thanks for reaching out, ${user_name.trim()}!`,
      text: `
        Hi ${user_name.trim()},
        
        Thank you for contacting me through my portfolio. I have received your message regarding "${subject || "your inquiry"}" and I will get back to you as soon as possible.
        
        Best regards,
        Deep Bhanushali
      `,
      html: `
        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px; max-width: 600px; color: #333;">
          <h2 style="color: #3B82F6;">Hello ${user_name.trim()},</h2>
          <p>Thanks for reaching out! I've received your message regarding <strong>"${subject || "your inquiry"}"</strong>.</p>
          <p>I usually respond within 24 hours. Looking forward to connecting with you!</p>
          <br />
          <p>Best regards,</p>
          <p><strong>Deep Bhanushali</strong><br />Associate Software Engineer</p>
          <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
          <p style="font-size: 12px; color: #999;">This is an automated confirmation. Please do not reply directly to this email.</p>
        </div>
      `,
    };

    // Send both emails concurrently
    await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(senderMailOptions),
    ]);

    return NextResponse.json({ message: "Emails sent successfully" }, { status: 200 });
  } catch (error) {
    console.error("Nodemailer Error:", error);
    return NextResponse.json({ error: "Failed to send email. Please try again later." }, { status: 500 });
  }
}
