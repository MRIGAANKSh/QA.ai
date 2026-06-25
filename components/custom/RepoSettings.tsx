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
import { Settings2, Globe2 } from "lucide-react";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { UserRepo } from "./WorkSpaceBody";
import axios from "axios";

type Props = {
  repo: UserRepo;
  setReload: any;
};

function RepoSettings({ repo, setReload }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const [repoSettings, setRepoSettings] = useState({
    targetDomain: "",
    globalinstruction: "",
  });

  useEffect(() => {
    if (repo?.repoId) {
      setRepoSettings({
        targetDomain: repo.targetDomain ?? "",
        globalinstruction: repo.globalinstruction ?? "",
      });
    }
  }, [repo?.repoId]);

  const handleChange = (
    field: keyof typeof repoSettings,
    value: string
  ) => {
    setRepoSettings((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const saveChange = async () => {
    try {
      await axios.post("/api/user-repo/settings", {
        repoId: repo.repoId,
        target_domain: repoSettings.targetDomain,
        globalinstruction: repoSettings.globalinstruction,
      });

      setReload((prev: boolean) => !prev);

      // Close Dialog
      setIsOpen(false);

    } catch (error) {
      console.error("Failed to save settings:", error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="flex items-center gap-2 border-green-200 hover:border-green-500 hover:text-green-600"
        >
          <Settings2 className="h-4 w-4" />
          Project Config
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-2xl rounded-2xl p-0 overflow-hidden">
        <div className="border-b bg-green-50 px-6 py-5">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <Settings2 className="h-5 w-5 text-green-600" />
              Project / Repo Settings
            </DialogTitle>

            <DialogDescription>
              Configure project-level defaults used during script generation
              and automated test execution.
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="space-y-6 px-6 py-6">
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
              <Globe2 className="h-4 w-4 text-green-600" />
              APP URL / DEFAULT WEBSITE
            </label>

            <Input
              value={repoSettings.targetDomain}
              onChange={(e) =>
                handleChange("targetDomain", e.target.value)
              }
              placeholder="https://your-app.com"
            />

            <p className="mt-2 text-xs text-gray-500">
              The primary URL where automated test cases will be executed.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              GLOBAL TEST INSTRUCTIONS
            </label>

            <Textarea
              value={repoSettings.globalinstruction}
              onChange={(e) =>
                handleChange("globalinstruction", e.target.value)
              }
              placeholder="Example: Always login before executing protected routes..."
              className="min-h-[140px] resize-none"
            />

            <p className="mt-2 text-xs text-gray-500">
              These instructions will be applied across all generated test cases.
            </p>
          </div>
        </div>

        <DialogFooter className="border-t bg-gray-50 px-6 py-4">
          <DialogClose asChild>
            <Button variant="outline">
              Cancel
            </Button>
          </DialogClose>

          <Button
            onClick={saveChange}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            Save Settings
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default RepoSettings;