"use client";

import React, { useContext, useState } from "react";
import { UserRepo } from "./WorkSpaceBody";
import Image from "next/image";
import axios from "axios";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Button } from "@/components/ui/button";

import {
  ListChecks,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Sparkles,
  Loader2,
  Loader2Icon,
  Globe2Icon,
  Settings2,
  Link2Icon,
} from "lucide-react";

import { UserDetailContext } from "@/context/UserDetailsContext";
import TestCaseList from "./TestCaseList";
import RepoSettings from "./RepoSettings";


export type TestCase = {
  id: number,
  title: string,
  description: string,
  type: string,
  repoId: number,
  targetFiles: string[],
  expectedResult: string,
  repoName: string,
  repoOwner: string,
  targetRoute: string,
  status:string

}

type Props = {
  repoList: UserRepo[];
  setReload:any
};

type StatusData = {
  totalTests: number,
  passedTests: number,
  failedTests: number,
  passRate: number
}

function UserRepoList({ repoList ,setReload}: Props) {
  const { userDetail } = useContext(UserDetailContext);

  const [statusData, setStatusData] = useState<StatusData>({
    totalTests: 0,
    passedTests: 0,
    failedTests: 0,
    passRate: 0
  })

  const [loading, setLoadingState] = useState(false);
  const [testCaseLoading, setTestCaseLoading] = useState(false);
  const [testCases, setTestCases] = useState<TestCase[]>([]);



  const handleGenerateTestCases = async (repo: UserRepo) => {
    try {
      setLoadingState(true);

      console.log("Repo Data:", repo);

      const payload = {
        userId: userDetail?.id,
        repoId: repo?.repoId,
        repo: repo.name,
        owner: repo.owner,
        branch: repo.default_branch,
      };

      console.log("Sending Payload:", payload);

      const result = await axios.post(
        "/api/generate-test-cases",
        payload
      );

      console.log("Success:", result.data);
    } catch (error: any) {
      console.error(
        "Generate Test Cases Error:",
        error.response?.data || error
      );
    } finally {
      setLoadingState(false);
    }
  };
  const GetTestCases = async (repoId: number) => {
    try {
      setTestCaseLoading(true);
      setTestCases([]);

      const result = await axios.get(
        `/api/test-cases?repoId=${repoId}`
        
      );

      const userTestCases=result.data as TestCase[];
      const passedTestCase=userTestCases?.filter(testCase=>testCase.status=='passed').length||0
      const failedTestCase=userTestCases?.filter(testCase=>testCase.status=='failed').length||0
      const passedRate=userTestCases?.length ? Math.round((passedTestCase/userTestCases.length)*100):0

      setStatusData({
        totalTests: result.data.length,
        passedTests: passedTestCase,
        failedTests: failedTestCase,
        passRate: passedRate

      })

      setTestCases(result.data || []);
    } catch (error) {
      console.error(error);
      setTestCases([]);
    } finally {
      setTestCaseLoading(false);
    }
  };

  return (
    <div className="space-y-5 mt-6">
      <Accordion

        type="single"
        collapsible
        onValueChange={(value) => {
          if (value) {
            const repoId = Number(value.split("-")[0]);
            GetTestCases(repoId);
          }
        }}
        className="border rounded-2xl bg-white shadow-sm hover:shadow-lg transition-all"
      >
        {repoList.map((repo, index) => {


          return (

            <AccordionItem key={`${repo.repoId}-${index}`}
              value={`${repo.repoId}-${index}`} className="border-none">
              <AccordionTrigger className="px-5 py-4 hover:no-underline">
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-4">
                    <Image
                      src="/github-sign.png"
                      alt="GitHub"
                      width={42}
                      height={42}
                      className="rounded-lg"
                    />

                    <div className="text-left">
                      <h2 className="font-semibold text-lg text-gray-800">
                        {repo.name}
                      </h2>

                      <p className="text-xs text-gray-500 truncate max-w-[250px]">
                        {repo.full_name}
                      </p>

                      <p className="text-xs text-gray-400">
                        Branch: main
                      </p>
                    </div>
                  </div>

                  <span
                    className={`text-xs px-3 py-1 rounded-full font-medium ${repo.private
                      ? "bg-red-100 text-red-600"
                      : "bg-green-100 text-green-600"
                      }`}
                  >
                    {repo.private ? "Private" : "Public"}
                  </span>
                </div>
              </AccordionTrigger>

              <AccordionContent className="px-5 pb-5">
                <div className="pt-4 space-y-5">
                  <div className="flex items-center gap-4 rounded-xl border bg-gray-50 p-4 shadow-sm">

                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow">
                      <Link2Icon className="h-5 w-5 text-green-600" />
                    </div>


                    <div className="flex flex-col">
                      <h2 className="text-sm font-medium text-gray-500">
                        Target Domain
                      </h2>

                      <span className="text-sm font-semibold text-gray-900">
                        {repo?.targetDomain || "Not Provided"}
                      </span>
                    </div>


                    <div className="ml-auto flex items-center gap-3">
                      <RepoSettings repo={repo} setReload={setReload}/>
                    </div>

                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatusCard
                      title="Total Tests"
                      value={statusData?.totalTests}
                      icon={<ListChecks className="h-5 w-5 text-blue-600" />}
                      bgColor="bg-blue-50"
                    />

                    <StatusCard
                      title="Passed"
                      value={statusData?.passedTests}
                      icon={
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                      }
                      bgColor="bg-green-50"
                    />

                    <StatusCard
                      title="Failed"
                      value={statusData?.failedTests}
                      icon={<XCircle className="h-5 w-5 text-red-600" />}
                      bgColor="bg-red-50"
                    />

                    <StatusCard
                      title="Pass Rate"
                      value={`${statusData?.passRate}%`}
                      icon={<TrendingUp className="h-5 w-5 text-purple-600" />}
                      bgColor="bg-purple-50"
                    />
                  </div>

                  {!testCaseLoading && testCases.length > 0 &&
                    <TestCaseList testcaseList={testCases} repository={repo} onReload={(repoId) => GetTestCases(repoId)} />}

                  {testCaseLoading ? <h2>
                    <Loader2Icon className="animate-spin h-5 w-5" />
                  </h2> :

                    testCases.length === 0 && <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border rounded-xl p-4 bg-gray-50">
                      <div>
                        <h3 className="font-medium">
                          {loading
                            ? "Generating test cases..."
                            : "Generate AI Test Cases"}
                        </h3>

                        <p className="text-sm text-gray-500 mt-1">
                          Analyze this repository and generate automated test
                          cases using AI.
                        </p>
                      </div>

                      <Button
                        disabled={loading}
                        className="gap-2"
                        onClick={() => handleGenerateTestCases(repo)}
                      >
                        {loading ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Sparkles className="h-4 w-4" />
                        )}
                        Generate Test Cases
                      </Button>
                    </div>}
                </div>
              </AccordionContent>
            </AccordionItem>

          );
        })} </Accordion>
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
    <div className="border rounded-xl p-4 flex items-center justify-between bg-white">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h3 className="text-2xl font-semibold mt-1">{value}</h3>
      </div>

      <div
        className={`h-10 w-10 rounded-full flex items-center justify-center ${bgColor}`}
      >
        {icon}
      </div>
    </div>
  );
}