import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const DEFAULT_RECIPIENT = process.env.EMAIL_TO

interface SendEmailBody {
  to?: string;
  subject?: string;
  message?: string;
  replyTo?: string;
}

export async function POST(req: Request) {
  try {
    const { to, subject, message, replyTo } = (await req.json()) as SendEmailBody;

    const host = process.env.EMAIL_HOST;
    const port = Number(process.env.EMAIL_PORT || 465);
    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;

    if (!host || !Number.isFinite(port) || !user || !pass) {
      return NextResponse.json(
        {
          success: false,
          message: "Email service is not configured on the server.",
        },
        { status: 500 }
      );
    }

    if (!subject || !message) {
      return NextResponse.json(
        { success: false, message: "Subject and message are required." },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: {
        user,
        pass,
      },
    });

    await transporter.sendMail({
      from: `"2S Global Website" <${user}>`,
      to: to || DEFAULT_RECIPIENT,
      replyTo: replyTo || undefined,
      subject,
      text: message,
    });

    return NextResponse.json({
      success: true,
      message: "Email sent successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false, message: "Failed to send email" },
      { status: 500 }
    );
  }
}
