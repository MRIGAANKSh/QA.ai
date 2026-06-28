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

      const payload = {
        userId: userDetail?.id,
        repoId: repo?.repoId,
        repo: repo.name,
        owner: repo.owner,
        branch: repo.default_branch,
      };

      await axios.post("/api/generate-test-cases", payload);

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

      const userTestCases = result.data as TestCase[];

      const passedTestCase =
        userTestCases?.filter(
          (t) => t.status === "passed"
        ).length || 0;


      const failedTestCase =
        userTestCases?.filter(
          (t) => t.status === "failed"
        ).length || 0;


      const passedRate = userTestCases?.length
        ? Math.round(
          (passedTestCase / userTestCases.length) * 100
        )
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



  // DELETE REPO FUNCTION
  const handleDeleteRepo = async () => {

    if (!deleteRepoId) return;


    try {

      await axios.delete(
        `/api/user-repo/${deleteRepoId}`
      );


      toast.success("Repository deleted", {
        description:
          "Your repository has been removed successfully.",
      });


      setReload((prev: boolean) => !prev);


    } catch (error: any) {

      toast.error("Delete failed", {
        description:
          "Unable to delete repository.",
      });

    } finally {

      setDeleteOpen(false);
      setDeleteRepoId(null);

    }

  };


  return (

    <div className="space-y-5 mt-6 w-full">

      <Accordion
        type="single"
        collapsible
        onValueChange={(value) => {

          if (value) {

            const repoId =
              Number(value.split("-")[0]);

            GetTestCases(repoId);
          }

        }}
        className="border rounded-2xl bg-white shadow-sm hover:shadow-lg transition-all"
      >


        {
          repoList.map((repo, index) => (

            <AccordionItem

              key={`${repo.repoId}-${index}`}

              value={`${repo.repoId}-${index}`}

              className="border-none"

            >


              <AccordionTrigger className="px-3 sm:px-5 py-4 hover:no-underline">


                <div className="flex items-center justify-between w-full gap-2">


                  <div className="flex items-center gap-3">


                    <Image

                      src="/github-sign.png"

                      alt="GitHub"

                      width={36}

                      height={36}

                      className="rounded-lg shrink-0 sm:w-[42px] sm:h-[42px]"

                    />


                    <div className="text-left min-w-0">


                      <h2 className="font-semibold text-sm sm:text-lg text-gray-800 truncate max-w-[140px] sm:max-w-[300px]">

                        {repo.name}

                      </h2>


                      <p className="text-xs text-gray-500 truncate max-w-[140px] sm:max-w-[250px]">

                        {repo.full_name}

                      </p>


                      <p className="text-xs text-gray-400">

                        Branch: main

                      </p>


                    </div>

                  </div>



                  <span
                    className={`text-xs px-2 sm:px-3 py-1 rounded-full font-medium ${repo.private
                      ? "bg-red-100 text-red-600"
                      : "bg-green-100 text-green-600"
                      }`}
                  >

                    {repo.private ? "Private" : "Public"}

                  </span>


                </div>


              </AccordionTrigger>



              <AccordionContent className="px-3 sm:px-5 pb-5">


                <div className="pt-4 space-y-5">



                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border bg-gray-50 p-4 shadow-sm">


                    <div className="flex items-center gap-4 flex-1">


                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow">

                        <Link2Icon className="h-5 w-5 text-green-600" />

                      </div>


                      <div>

                        <h2 className="text-sm font-medium text-gray-500">

                          Target Domain

                        </h2>


                        <span className="text-sm font-semibold">

                          {repo?.targetDomain || "Not Provided"}

                        </span>

                      </div>


                    </div>



                    <div className="flex gap-2">


                      <RepoSettings
                        repo={repo}
                        setReload={setReload}
                      />



                      <Button

                        variant="destructive"

                        size="sm"

                        className="gap-2"

                        onClick={() => {
                          setDeleteRepoId(repo.id);
                          setDeleteOpen(true);
                        }}

                      >

                        <Trash2 className="h-4 w-4" />

                        Delete

                      </Button>


                    </div>


                  </div>





                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">


                    <StatusCard
                      title="Total Tests"
                      value={statusData.totalTests}
                      icon={<ListChecks className="h-5 w-5 text-blue-600" />}
                      bgColor="bg-blue-50"
                    />


                    <StatusCard
                      title="Passed"
                      value={statusData.passedTests}
                      icon={<CheckCircle2 className="h-5 w-5 text-green-600" />}
                      bgColor="bg-green-50"
                    />


                    <StatusCard
                      title="Failed"
                      value={statusData.failedTests}
                      icon={<XCircle className="h-5 w-5 text-red-600" />}
                      bgColor="bg-red-50"
                    />


                    <StatusCard
                      title="Pass Rate"
                      value={`${statusData.passRate}%`}
                      icon={<TrendingUp className="h-5 w-5 text-purple-600" />}
                      bgColor="bg-purple-50"
                    />

                  </div>





                  {
                    !testCaseLoading &&
                    testCases.length > 0 &&

                    <TestCaseList

                      testcaseList={testCases}

                      repository={repo}

                      onReload={(id) => GetTestCases(id)}

                    />

                  }





                  {
                    testCaseLoading ? (

                      <Loader2Icon className="animate-spin h-5 w-5" />

                    ) :


                      testCases.length === 0 && (

                        <div className="border rounded-xl p-4 bg-gray-50 flex justify-between">


                          <div>

                            <h3 className="font-medium">

                              {loading
                                ? "Generating test cases..."
                                : "Generate AI Test Cases"}

                            </h3>


                          </div>



                          <Button

                            disabled={loading}

                            onClick={() => handleGenerateTestCases(repo)}

                          >

                            {
                              loading ?

                                <Loader2 className="animate-spin" />

                                :

                                <Sparkles />

                            }

                            Generate

                          </Button>


                        </div>

                      )

                  }




                </div>


              </AccordionContent>


            </AccordionItem>

          ))
        }


      </Accordion>
      <AlertDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
      >

        <AlertDialogContent>

          <AlertDialogHeader>

            <AlertDialogTitle>
              Delete Repository?
            </AlertDialogTitle>


            <AlertDialogDescription>

              Are you sure you want to delete this repository?
              This action cannot be undone.

            </AlertDialogDescription>


          </AlertDialogHeader>



          <AlertDialogFooter>


            <AlertDialogCancel>
              Cancel
            </AlertDialogCancel>


            <AlertDialogAction
              onClick={handleDeleteRepo}
              className="bg-red-600 hover:bg-red-700"
            >

              Delete

            </AlertDialogAction>


          </AlertDialogFooter>


        </AlertDialogContent>


      </AlertDialog>

    </div >

  );
}



export default UserRepoList;




function StatusCard({
  title,
  value,
  icon,
  bgColor
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  bgColor: string;
}) {


  return (

    <div className="border rounded-xl p-3 sm:p-4 flex items-center justify-between bg-white">

      <div>

        <p className="text-xs text-gray-500">

          {title}

        </p>

        <h3 className="text-xl font-semibold">

          {value}

        </h3>

      </div>


      <div className={`h-10 w-10 rounded-full flex items-center justify-center ${bgColor}`}>

        {icon}

      </div>


    </div>

  )

}