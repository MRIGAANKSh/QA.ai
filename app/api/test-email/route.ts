import { NextResponse } from "next/server";
import { resend } from "@/lib/resend";

export async function GET() {
  try {
    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM!,
      to: ["mrigaanksharma928@gmail.com"], // replace with your email
      subject: "QA.ai Email Test 🚀",
      html: `
        <h1>Email Working 🎉</h1>
        <p>Your QA.ai email service has been configured successfully.</p>
      `,
    });

    if (error) {
      console.error(error);

      return NextResponse.json(error, {
        status: 500,
      });
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error(err);

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}