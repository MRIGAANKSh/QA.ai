import React, { useState } from "react";
import { TestCase } from "./UserRepoList";
import { Checkbox } from "../ui/checkbox";
import { Badge } from "../ui/badge";
import { Play, RefreshCw } from "lucide-react";
import { Button } from "../ui/button";
import TestCaseSettingDialog from "./TestCaseSettingDialog";
import TestExecutionModal from "./TestExecutionModel";

type Props = {
  testcaseList: TestCase[];
  onReload: (repoId: number) => Promise<void>;
  repository: any;
};

function TestCaseList({ testcaseList, onReload, repository }: Props) {
  const [selectedTestCases, setselectedTestCases] = useState<TestCase[]>([]);
  const [openExecutionModal, setOpenExecutionModal] = useState(false);

  const handleSelectedTestCases = (checked: boolean | string, testCase: TestCase) => {
    if (checked) {
      setselectedTestCases((prev: any) => [...prev, testCase]);
    } else {
      setselectedTestCases((prev: any) => prev.filter((item: any) => item.id !== testCase.id));
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center gap-2">
        <h2 className="font-semibold text-lg sm:text-xl text-gray-800">
          Generated Test Cases
        </h2>
        <Button
          size="sm"
          onClick={() => onReload(testcaseList[0]?.repoId)}
          className="flex items-center gap-2 text-white font-medium px-3 sm:px-4 py-2 rounded-lg shadow-md transition-all duration-200 hover:scale-105 shrink-0"
        >
          <RefreshCw className="h-3 w-3" />
          <span className="hidden xs:inline sm:inline">Refresh</span>
        </Button>
      </div>

      {/* Test case rows */}
      <div className="space-y-3">
        {testcaseList.map((testCase) => (
          <div
            key={testCase.id}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md transition-all gap-3"
          >
            {/* Left — checkbox + text */}
            <div className="flex items-start gap-3 flex-1 min-w-0">
              <Checkbox
                checked={selectedTestCases?.some((item: any) => item.id === testCase.id)}
                onCheckedChange={(checked) => handleSelectedTestCases(checked, testCase)}
                className="mt-1 shrink-0"
              />
              <div className="min-w-0">
                <h3 className="font-semibold text-gray-900 text-sm sm:text-base">
                  {testCase.title}
                </h3>
                <p className="text-sm text-gray-500 mt-1 max-w-2xl">
                  {testCase.description}
                </p>
              </div>
            </div>

            {/* Right — badges + settings */}
            <div className="flex items-center gap-2 flex-wrap sm:ml-4 shrink-0">
              <Badge variant="outline" className="capitalize text-xs">
                {testCase.type}
              </Badge>
              <Badge
                className={
                  testCase?.status === "failed"
                    ? "bg-red-600 text-center hover:bg-red-600 text-white text-xs"
                    : "bg-green-600 text-center hover:bg-green-600 text-white text-xs"
                }
              >
                {testCase?.status}
              </Badge>
              <TestCaseSettingDialog testCase={testCase} setReload={onReload} />
            </div>
          </div>
        ))}

        {/* Footer — Run Selected */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between rounded-xl border border-gray-200 bg-white p-4 shadow-sm mt-6 gap-4">
          <div>
            <h3 className="font-semibold text-gray-900 text-sm sm:text-base">
              Run Selected Test Cases
            </h3>
            <p className="text-sm text-gray-500">
              Execute all selected test cases for this repository.
            </p>
          </div>

          <Button
            disabled={selectedTestCases.length === 0}
            onClick={() => setOpenExecutionModal(true)}
            className="bg-green-600 hover:bg-green-700 text-white gap-2 px-5 w-full sm:w-auto shrink-0"
          >
            <Play className="h-4 w-4" />
            Run Selected
          </Button>

          <TestExecutionModal
            isOpen={openExecutionModal}
            onClose={() => setOpenExecutionModal(false)}
            testCases={selectedTestCases}
            repository={repository}
          />
        </div>
      </div>
    </div>
  );
}

export default TestCaseList;