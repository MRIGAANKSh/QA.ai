import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

type FailedTest = {
  title: string;
  error: string;
};

type Props = {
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

export default function TestExecutionSummary({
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
  return (
    <Html>
      <Head />
      <Preview>QA.ai Test Execution Report</Preview>

      <Body
        style={{
          backgroundColor: "#f4f4f5",
          fontFamily: "Arial, sans-serif",
          padding: "30px",
        }}
      >
        <Container
          style={{
            background: "#ffffff",
            borderRadius: "12px",
            padding: "30px",
          }}
        >
          <Heading>🧪 QA.ai Test Execution Report</Heading>

          <Text>
            Your repository <strong>{repoName}</strong> has finished executing.
          </Text>

          <Hr />

          <Section>
            <Text>📦 Repository: {repoName}</Text>
            <Text>🧪 Total Tests: {totalTests}</Text>
            <Text>✅ Passed: {passedTests}</Text>
            <Text>❌ Failed: {failedTests}</Text>
            <Text>📈 Pass Rate: {passRate}%</Text>
            <Text>⏱ Duration: {duration}</Text>
          </Section>

          {failedTestList.length > 0 && (
            <>
              <Hr />

              <Heading as="h3">Failed Tests</Heading>

              {failedTestList.map((test, index) => (
                <Section key={index}>
                  <Text>
                    <strong>{test.title}</strong>
                  </Text>

                  <Text>{test.error}</Text>
                </Section>
              ))}
            </>
          )}

          <Hr />

          <Button
            href={dashboardUrl}
            style={{
              background: "#111827",
              color: "#fff",
              padding: "12px 20px",
              borderRadius: "8px",
              textDecoration: "none",
            }}
          >
            View Dashboard
          </Button>

          {sessionUrl && (
            <>
              <Text></Text>

              <Button
                href={sessionUrl}
                style={{
                  background: "#16a34a",
                  color: "#fff",
                  padding: "12px 20px",
                  borderRadius: "8px",
                  textDecoration: "none",
                }}
              >
                Browserbase Recording
              </Button>
            </>
          )}

          <Hr />

          <Text
            style={{
              color: "#888",
              fontSize: "12px",
            }}
          >
            Generated automatically by QA.ai
          </Text>
        </Container>
      </Body>
    </Html>
  );
}