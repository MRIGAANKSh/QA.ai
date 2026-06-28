"use client";

import React, { useContext, useState } from "react";
import { UserRepo } from "./WorkSpaceBody";
import Image from "next/image";
import axios from "axios";
import { toast } from "sonner";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";

import {
  ListChecks,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Sparkles,
  Loader2,
  Loader2Icon,
  Link2Icon,
  Trash2,
} from "lucide-react";

import { UserDetailContext } from "@/context/UserDetailsContext";
import TestCaseList from "./TestCaseList";
import RepoSettings from "./RepoSettings";

export type TestCase = {
  id: number;
  title: string;
  description: string;
  type: string;
  repoId: number;
  targetFiles: string[];
  expectedResult: string;
  repoName: string;
  repoOwner: string;
  targetRoute: string;
  status: string;
  browserbaseScript?: string;
  logs?: string[];
  sessionId?: string;
  sessionUrl?: string;
};

type Props = {
  repoList: UserRepo[];
  setReload: any;
};

type StatusData = {
  totalTests: number;
  passedTests: number;
  failedTests: number;
  passRate: number;
};

function UserRepoList({ repoList, setReload }: Props) {
  const { userDetail } = useContext(UserDetailContext);

  const [deleteRepoId, setDeleteRepoId] = useState<number | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [statusData, setStatusData] = useState<StatusData>({
    totalTests: 0,
    passedTests: 0,
    failedTests: 0,
    passRate: 0,
  });
  const [loading, setLoadingState] = useState(false);
  const [testCaseLoading, setTestCaseLoading] = useState(false);
  const [testCases, setTestCases] = useState<TestCase[]>([]);

  const handleGenerateTestCases = async (repo: UserRepo) => {
    try {
      setLoadingState(true);
      await axios.post("/api/generate-test-cases", {
        userId: userDetail?.id,
        repoId: repo?.repoId,
        repo: repo.name,
        owner: repo.owner,
        branch: repo.default_branch,
      });
    } catch (error: any) {
      console.error("Generate Test Cases Error:", error.response?.data || error);
    } finally {
      setLoadingState(false);
    }
  };

  const GetTestCases = async (repoId: number) => {
    try {
      setTestCaseLoading(true);
      setTestCases([]);
      const result = await axios.get(`/api/test-cases?repoId=${repoId}`);
      const userTestCases = result.data as TestCase[];
      const passedTestCase = userTestCases?.filter((t) => t.status === "passed").length || 0;
      const failedTestCase = userTestCases?.filter((t) => t.status === "failed").length || 0;
      const passedRate = userTestCases?.length
        ? Math.round((passedTestCase / userTestCases.length) * 100)
        : 0;
      setStatusData({
        totalTests: result.data.length,
        passedTests: passedTestCase,
        failedTests: failedTestCase,
        passRate: passedRate,
      });
      setTestCases(result.data || []);
    } catch (error) {
      console.error(error);
      setTestCases([]);
    } finally {
      setTestCaseLoading(false);
    }
  };

  const handleDeleteRepo = async () => {
    if (!deleteRepoId) return;
    try {
      await axios.delete(`/api/user-repo/${deleteRepoId}`);
      toast.success("Repository deleted", {
        description: "Your repository has been removed successfully.",
      });
      setReload((prev: boolean) => !prev);
    } catch (error: any) {
      toast.error("Delete failed", { description: "Unable to delete repository." });
    } finally {
      setDeleteOpen(false);
      setDeleteRepoId(null);
    }
  };

  return (
    <div className="w-full overflow-hidden">
      <Accordion
        type="single"
        collapsible
        onValueChange={(value) => {
          if (value) {
            const repoId = Number(value.split("-")[0]);
            GetTestCases(repoId);
          }
        }}
        className="border rounded-xl bg-white shadow-sm divide-y divide-gray-100"
      >
        {repoList.map((repo, index) => (
          <AccordionItem
            key={`${repo.repoId}-${index}`}
            value={`${repo.repoId}-${index}`}
            className="border-none"
          >
            {/* ── Trigger ── */}
            <AccordionTrigger className="px-3 py-3 hover:no-underline hover:bg-gray-50 transition-colors [&>svg]:shrink-0">
              <div className="flex items-center justify-between w-full gap-2 min-w-0 pr-1">
                <div className="flex items-center gap-2 min-w-0">
                  <Image
                    src="/github-sign.png"
                    alt="GitHub"
                    width={30}
                    height={30}
                    className="rounded-md shrink-0"
                  />
                  <div className="text-left min-w-0">
                    <p className="font-semibold text-sm text-gray-800 truncate max-w-[120px] xs:max-w-[170px] sm:max-w-[280px] md:max-w-[400px]">
                      {repo.name}
                    </p>
                    <p className="text-[11px] text-gray-400 truncate max-w-[120px] xs:max-w-[170px] sm:max-w-[240px] hidden xs:block">
                      {repo.full_name}
                    </p>
                  </div>
                </div>
                <span
                  className={`shrink-0 text-[10px] sm:text-xs px-2 py-0.5 rounded-full font-medium ${
                    repo.private
                      ? "bg-red-100 text-red-600"
                      : "bg-green-100 text-green-600"
                  }`}
                >
                  {repo.private ? "Private" : "Public"}
                </span>
              </div>
            </AccordionTrigger>

            {/* ── Expanded content ── */}
            <AccordionContent className="px-2 sm:px-3 pb-3">
              <div className="pt-3 space-y-3 w-full overflow-hidden">

                {/* Domain + actions */}
                <div className="rounded-lg border bg-gray-50 p-2.5 sm:p-3 flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white shadow-sm">
                      <Link2Icon className="h-3.5 w-3.5 text-green-600" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] text-gray-400 leading-none mb-0.5">Target Domain</p>
                      <p className="text-xs font-semibold text-gray-800 truncate max-w-[130px] xs:max-w-[180px] sm:max-w-xs">
                        {repo?.targetDomain || "Not set"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <RepoSettings repo={repo} setReload={setReload} />
                    <Button
                      variant="destructive"
                      size="sm"
                      className="h-7 px-2 text-xs gap-1"
                      onClick={() => {
                        setDeleteRepoId(repo.id);
                        setDeleteOpen(true);
                      }}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span className="hidden xs:inline">Delete</span>
                    </Button>
                  </div>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <StatusCard
                    title="Total"
                    value={statusData.totalTests}
                    icon={<ListChecks className="h-4 w-4 text-blue-600" />}
                    bgColor="bg-blue-50"
                  />
                  <StatusCard
                    title="Passed"
                    value={statusData.passedTests}
                    icon={<CheckCircle2 className="h-4 w-4 text-green-600" />}
                    bgColor="bg-green-50"
                  />
                  <StatusCard
                    title="Failed"
                    value={statusData.failedTests}
                    icon={<XCircle className="h-4 w-4 text-red-600" />}
                    bgColor="bg-red-50"
                  />
                  <StatusCard
                    title="Pass Rate"
                    value={`${statusData.passRate}%`}
                    icon={<TrendingUp className="h-4 w-4 text-purple-600" />}
                    bgColor="bg-purple-50"
                  />
                </div>

                {/* Test case list — scroll container prevents overflow */}
                {!testCaseLoading && testCases.length > 0 && (
                  <div className="w-full overflow-x-auto">
                    <TestCaseList
                      testcaseList={testCases}
                      repository={repo}
                      onReload={(id) => GetTestCases(id)}
                    />
                  </div>
                )}

                {/* Loading / empty state */}
                {testCaseLoading ? (
                  <div className="flex justify-center py-4">
                    <Loader2Icon className="animate-spin h-5 w-5 text-gray-400" />
                  </div>
                ) : (
                  testCases.length === 0 && (
                    <div className="border rounded-lg p-3 bg-gray-50 flex items-center justify-between gap-2">
                      <p className="text-sm font-medium text-gray-700">
                        {loading ? "Generating…" : "Generate AI Test Cases"}
                      </p>
                      <Button
                        disabled={loading}
                        size="sm"
                        className="shrink-0 h-8 px-3 text-xs gap-1.5"
                        onClick={() => handleGenerateTestCases(repo)}
                      >
                        {loading
                          ? <Loader2 className="animate-spin h-3.5 w-3.5" />
                          : <Sparkles className="h-3.5 w-3.5" />
                        }
                        Generate
                      </Button>
                    </div>
                  )
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {/* Delete confirm */}
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent className="w-[calc(100vw-32px)] max-w-sm rounded-xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Repository?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col-reverse sm:flex-row gap-2">
            <AlertDialogCancel className="mt-0">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteRepo}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export default UserRepoList;

function StatusCard({
  title,
  value,
  icon,
  bgColor,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  bgColor: string;
}) {
  return (
    <div className="border rounded-lg p-2.5 flex items-center justify-between bg-white overflow-hidden">
      <div className="min-w-0">
        <p className="text-[10px] sm:text-xs text-gray-500 truncate">{title}</p>
        <p className="text-base sm:text-lg font-semibold leading-tight">{value}</p>
      </div>
      <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ml-1 ${bgColor}`}>
        {icon}
      </div>
    </div>
  );
}