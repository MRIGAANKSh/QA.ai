import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
  FolderKanban,
  TestTube2,
  Bot,
  Activity,
  Plus,
  Play,
  ArrowRight,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-white p-8">
      {/* Header */}
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-green-900">Dashboard</h1>
          <p className="mt-2 text-green-700">
            Welcome back! Here's an overview of your QA.ai workspace.
          </p>
        </div>

        <Button className="bg-green-600 hover:bg-green-700 text-white shadow-lg">
          <Plus className="mr-2 h-4 w-4" />
          New Project
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <Card className="border-green-200 shadow-md hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-semibold text-green-900">
              Total Projects
            </CardTitle>
            <FolderKanban className="h-5 w-5 text-green-600" />
          </CardHeader>

          <CardContent>
            <div className="text-3xl font-bold text-green-800">12</div>
            <p className="text-sm text-green-600">+2 this month</p>
          </CardContent>
        </Card>

        <Card className="border-green-200 shadow-md hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-semibold text-green-900">
              Test Cases
            </CardTitle>
            <TestTube2 className="h-5 w-5 text-green-600" />
          </CardHeader>

          <CardContent>
            <div className="text-3xl font-bold text-green-800">648</div>
            <p className="text-sm text-green-600">Generated & Manual</p>
          </CardContent>
        </Card>

        <Card className="border-green-200 shadow-md hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-semibold text-green-900">
              AI Generated
            </CardTitle>
            <Bot className="h-5 w-5 text-green-600" />
          </CardHeader>

          <CardContent>
            <div className="text-3xl font-bold text-green-800">421</div>
            <p className="text-sm text-green-600">Using QA.ai</p>
          </CardContent>
        </Card>

        <Card className="border-green-200 shadow-md hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-semibold text-green-900">
              Success Rate
            </CardTitle>
            <Activity className="h-5 w-5 text-green-600" />
          </CardHeader>

          <CardContent>
            <div className="text-3xl font-bold text-green-800">94%</div>
            <p className="text-sm text-green-600">Last 30 days</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Section */}
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {/* Recent Projects */}
        <Card className="border-green-200 shadow-md lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-green-900">
              Recent Projects
            </CardTitle>
            <CardDescription className="text-green-700">
              Continue working on your latest projects.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {[
              "E-Commerce API",
              "Banking Backend",
              "Chat Application",
            ].map((project) => (
              <div
                key={project}
                className="flex items-center justify-between rounded-xl border border-green-200 bg-green-50 p-4 transition hover:bg-green-100"
              >
                <div>
                  <h3 className="font-semibold text-green-900">{project}</h3>
                  <p className="text-sm text-green-700">
                    Last updated 2 hours ago
                  </p>
                </div>

                <Badge className="bg-green-600 text-white hover:bg-green-700">
                  Active
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="border-green-200 shadow-md">
          <CardHeader>
            <CardTitle className="text-green-900">
              Quick Actions
            </CardTitle>
            <CardDescription className="text-green-700">
              Start testing in seconds.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <Button className="w-full justify-start bg-green-600 hover:bg-green-700">
              <Plus className="mr-2 h-4 w-4" />
              Create Project
            </Button>

            <Button className="w-full justify-start bg-emerald-500 hover:bg-emerald-600 text-white">
              <Bot className="mr-2 h-4 w-4" />
              Generate Test Cases
            </Button>

            <Button
              variant="outline"
              className="w-full justify-start border-green-300 text-green-700 hover:bg-green-50"
            >
              <Play className="mr-2 h-4 w-4" />
              Run Tests
            </Button>

            <Button
              variant="outline"
              className="w-full justify-start border-green-300 text-green-700 hover:bg-green-50"
            >
              <ArrowRight className="mr-2 h-4 w-4" />
              View Reports
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="mt-10 border-green-200 shadow-md">
        <CardHeader>
          <CardTitle className="text-green-900">
            Recent Activity
          </CardTitle>
          <CardDescription className="text-green-700">
            Latest AI and testing events.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-green-200 bg-green-50 p-4">
            <div>
              <p className="font-medium text-green-900">
                AI generated 32 test cases for E-Commerce API
              </p>
              <p className="text-sm text-green-700">5 minutes ago</p>
            </div>

            <Badge className="bg-green-600 text-white">
              Completed
            </Badge>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-green-200 bg-green-50 p-4">
            <div>
              <p className="font-medium text-green-900">
                Regression tests executed successfully
              </p>
              <p className="text-sm text-green-700">30 minutes ago</p>
            </div>

            <Badge className="bg-emerald-500 text-white">
              Passed
            </Badge>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-green-200 bg-green-50 p-4">
            <div>
              <p className="font-medium text-green-900">
                New project "Chat Application" created
              </p>
              <p className="text-sm text-green-700">Yesterday</p>
            </div>

            <Badge
              variant="outline"
              className="border-green-500 text-green-700"
            >
              New
            </Badge>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}