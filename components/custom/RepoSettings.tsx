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

  const handleChange = (field: keyof typeof repoSettings, value: string) => {
    setRepoSettings((prev) => ({ ...prev, [field]: value }));
  };

  const saveChange = async () => {
    try {
      await axios.post("/api/user-repo/settings", {
        repoId: repo.repoId,
        target_domain: repoSettings.targetDomain,
        globalinstruction: repoSettings.globalinstruction,
      });
      setReload((prev: boolean) => !prev);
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
          size="sm"
          className="h-7 px-2 text-xs gap-1 border-green-200 hover:border-green-500 hover:text-green-600"
        >
          <Settings2 className="h-3.5 w-3.5" />
          <span className="hidden xs:inline">Config</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="w-[calc(100vw-24px)] max-w-lg sm:max-w-xl rounded-xl p-0 overflow-hidden">
        {/* Header */}
        <div className="border-b bg-green-50 px-4 py-4 sm:px-6 sm:py-5">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-base sm:text-lg">
              <Settings2 className="h-4 w-4 text-green-600 shrink-0" />
              Project Settings
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Configure defaults used during script generation and test execution.
            </DialogDescription>
          </DialogHeader>
        </div>

        {/* Body */}
        <div className="space-y-4 px-4 py-4 sm:px-6 sm:py-5">
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-gray-600 uppercase tracking-wide">
              <Globe2 className="h-3.5 w-3.5 text-green-600" />
              App URL
            </label>
            <Input
              value={repoSettings.targetDomain}
              onChange={(e) => handleChange("targetDomain", e.target.value)}
              placeholder="https://your-app.com"
              className="text-sm"
            />
            <p className="mt-1.5 text-[11px] text-gray-400">
              Primary URL where automated tests will run.
            </p>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-gray-600 uppercase tracking-wide">
              Global Test Instructions
            </label>
            <Textarea
              value={repoSettings.globalinstruction}
              onChange={(e) => handleChange("globalinstruction", e.target.value)}
              placeholder="Example: Always login before executing protected routes..."
              className="min-h-[110px] sm:min-h-[130px] resize-none text-sm"
            />
            <p className="mt-1.5 text-[11px] text-gray-400">
              Applied across all generated test cases.
            </p>
          </div>
        </div>

        {/* Footer */}
        <DialogFooter className="border-t bg-gray-50 px-4 py-3 sm:px-6 sm:py-4 flex-row gap-2 justify-end">
          <DialogClose asChild>
            <Button variant="outline" size="sm" className="text-xs h-8">
              Cancel
            </Button>
          </DialogClose>
          <Button
            onClick={saveChange}
            size="sm"
            className="text-xs h-8 bg-green-600 hover:bg-green-700 text-white"
          >
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default RepoSettings;