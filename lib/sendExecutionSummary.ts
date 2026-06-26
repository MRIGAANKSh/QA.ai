import { resend } from "./resend";
import TestExecutionSummary from "@/emails/TestExecutionSummary";
import { render } from "@react-email/render";

type FailedTest = {
  title: string;
  error: string;
};

type Props = {
  email: string;
  repoName: string;
  totalTests: number;
  passedTests: number;
  failedTests: number;
  passRate: number;
  duration: string;
  dashboardUrl: string;
  sessionUrl?: string;
  failedTestList: FailedTest[];
};

export async function sendExecutionSummary({
  email,
  repoName,
  totalTests,
  passedTests,
  failedTests,
  passRate,
  duration,
  dashboardUrl,
  sessionUrl,
  failedTestList,
}: Props) {
  try {
    const html = await render(
      TestExecutionSummary({
        repoName,
        totalTests,
        passedTests,
        failedTests,
        passRate,
        duration,
        dashboardUrl,
        sessionUrl,
        failedTestList,
      })
    );

    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM!,
      to: email,
      subject: `QA.ai Test Report - ${repoName}`,
      html,
    });

    if (error) {
      console.error("Resend Error:", error);
      return null;
    }

    console.log("Email Sent:", data);

    return data;
  } catch (err) {
    console.error("Email Sending Error:", err);
    return null;
  }
}