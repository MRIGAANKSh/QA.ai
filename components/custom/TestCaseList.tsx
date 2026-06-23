import React from "react";
import { TestCase } from "./UserRepoList";
import { Checkbox } from "../ui/checkbox";
import { Badge } from "../ui/badge";
import { Play, SettingsIcon } from "lucide-react";
import { Button } from "../ui/button";

type Props = {
  testcaseList: TestCase[];
};

function TestCaseList({ testcaseList }: Props) {
  return (
    <div className="space-y-4">
  <h2 className="font-semibold text-xl text-gray-800">
    Generated Test Cases
  </h2>

  <div className="space-y-3">
    {testcaseList.map((testCase) => (
      <div
        key={testCase.id}
        className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md transition-all"
      >
        {/* Left Side */}
        <div className="flex items-start gap-3 flex-1">
          <Checkbox className="mt-1" />

          <div>
            <h3 className="font-semibold text-gray-900">
              {testCase.title}
            </h3>

            <p className="text-sm text-gray-500 mt-1 max-w-2xl">
              {testCase.description}
            </p>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-2 ml-4">
          <Badge
            variant="outline"
            className="capitalize"
          >
            {testCase.type}
          </Badge>

          <Badge className="bg-green-600 hover:bg-green-600 text-white">
            Pending
          </Badge>

          <Button
            size="icon"
            variant="outline"
            className="hover:border-green-500 hover:text-green-600"
          >
            <SettingsIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>
    ))}

    {/* Footer */}
    <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 shadow-sm mt-6">
      <div>
        <h3 className="font-semibold text-gray-900">
          Run Selected Test Cases
        </h3>

        <p className="text-sm text-gray-500">
          Execute all selected test cases for this repository.
        </p>
      </div>

      <Button className="bg-green-600 hover:bg-green-700 text-white gap-2 px-5">
        <Play className="h-4 w-4" />
        Run Selected
      </Button>
    </div>
  </div>
</div>
  );
}

export default TestCaseList;