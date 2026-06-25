import React, { useEffect, useState } from "react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "../ui/button";
import { SettingsIcon } from "lucide-react";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { TestCase } from "./UserRepoList";
import axios from "axios";


type props = {
  testCase?: TestCase;
  setReload:any
};


function TestCaseSettingDialog({ testCase, setReload}: props,) {


  const [formTestCase, setFormTestCase] = useState({
    title: "",
    description: "",
    targetRoute: "",
    expectedResult: "",
  });


  useEffect(() => {
    if (testCase) {
      setFormTestCase({
        title: testCase.title || "",
        description: testCase.description || "",
        targetRoute: testCase.targetRoute || "",
        expectedResult: testCase.expectedResult || "",
      });
    }
  }, [testCase]);



  const handleChange = (
    field: keyof typeof formTestCase,
    value: string
  ) => {
    setFormTestCase((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const updateCase=async ()=>{
    const result=await axios.post('/api/test-cases/settings',{
        ...formTestCase,
        testCaseId:testCase?.id

    })
    console.log(result?.data)
    setReload()

  }



  return (
    <Dialog>

      <DialogTrigger asChild>
        <Button
          size="icon"
          variant="outline"
          className="hover:border-green-500 hover:text-green-600"
        >
          <SettingsIcon className="h-4 w-4" />
        </Button>
      </DialogTrigger>


      <DialogContent className="max-w-xl rounded-xl p-0 overflow-hidden">


        <div className="border-b bg-gray-50 px-6 py-5">
          <DialogHeader>

            <DialogTitle className="text-xl font-semibold">
              Edit Testing Requirements
            </DialogTitle>

            <DialogDescription>
              Update your test case details.
            </DialogDescription>

          </DialogHeader>
        </div>



        <div className="space-y-5 px-6 py-6">


          <div>
            <label className="text-sm font-medium">
              TEST TITLE
            </label>

            <Input
              value={formTestCase.title}
              onChange={(e)=>handleChange("title", e.target.value)}
              placeholder="Test Title"
              className="mt-2"
            />
          </div>



          <div>
            <label className="text-sm font-medium">
              DESCRIPTION / ACTION
            </label>

            <Textarea
              value={formTestCase.description}
              onChange={(e)=>handleChange("description", e.target.value)}
              placeholder="Description"
              className="mt-2 min-h-[90px]"
            />
          </div>



          <div>
            <label className="text-sm font-medium">
              TARGET ROUTE / PATH
            </label>

            <Input
              value={formTestCase.targetRoute}
              onChange={(e)=>handleChange("targetRoute", e.target.value)}
              placeholder="Target Route"
              className="mt-2"
            />
          </div>



          <div>
            <label className="text-sm font-medium">
              EXPECTED RESULT
            </label>

            <Textarea
              value={formTestCase.expectedResult}
              onChange={(e)=>handleChange("expectedResult", e.target.value)}
              placeholder="Expected Result"
              className="mt-2 min-h-[90px]"
            />
          </div>


        </div>



        <DialogFooter className="border-t bg-gray-50 px-6 py-4">

          <DialogClose asChild>
            <Button variant="outline">
              Cancel
            </Button>
          </DialogClose>


          <Button onClick={updateCase}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Update Case
          </Button>

        </DialogFooter>


      </DialogContent>

    </Dialog>
  );
}

export default TestCaseSettingDialog;