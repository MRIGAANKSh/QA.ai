"use client";

import React, { useContext, useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { DialogClose } from "@radix-ui/react-dialog";
import axios from "axios";
import { Input } from "../ui/input";
import { UserDetailContext } from "@/context/UserDetailsContext";
import { useRouter } from "next/navigation";

export type Repo = {
  id: number;
  name: string;
  full_name: string;
  private: boolean;
  html_url: string;
  description: string | null;
  updated_at: string;
  language: string | null;
  default_branch: string;
  owner: string;
};

function RepoDialog() {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [repolist, setRepolist] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [selectedRepo, setSelectedRepo] = useState<Repo | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const { userDetail } = useContext(UserDetailContext);

  const GetRepos = async () => {
    try {
      setLoading(true);
      const result = await axios.get("/api/github/repos");
      setRepolist(result.data);
    } catch (error) {
      console.error("Failed to fetch repos:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredRepoList = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return repolist;
    return repolist.filter((repo) =>
      repo.full_name.toLowerCase().includes(q)
    );
  }, [searchTerm, repolist]);

  const SaveRepoToDB = async () => {
    if (!selectedRepo) return;
    try {
      setSaving(true);
      await axios.post("/api/user-repo", {
        repo_id: selectedRepo.id,
        user_id: userDetail?.id,
        name: selectedRepo.name,
        full_name: selectedRepo.full_name,
        private: selectedRepo.private,
        html_url: selectedRepo.html_url,
        description: selectedRepo.description,
        updated_at: selectedRepo.updated_at,
        owner: selectedRepo.owner,
        language: selectedRepo.language,
      });
      setSelectedRepo(null);
      setSearchTerm("");
      setRepolist([]);
      setOpen(false);
      router.refresh();
    } catch (error) {
      console.error("Failed to save repo:", error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        setOpen(value);
        if (value && repolist.length === 0) GetRepos();
      }}
    >
      <DialogTrigger asChild>
        <Button>+ Add Repo</Button>
      </DialogTrigger>

      <DialogContent className="w-[calc(100vw-2rem)] sm:w-full max-w-lg mx-auto rounded-xl p-4 sm:p-6">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl">Add Repository</DialogTitle>
          <DialogDescription className="text-sm">
            Search and add one of your repositories.
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-64 sm:max-h-80 overflow-y-auto mt-2">
          <Input
            placeholder="Search Repo by Name"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="text-sm"
          />

          {loading ? (
            <p className="mt-4 text-sm text-gray-500">Loading repositories...</p>
          ) : filteredRepoList.length === 0 ? (
            <p className="mt-4 text-sm text-gray-500">No repositories found.</p>
          ) : (
            <ul className="space-y-2 mt-4">
              {filteredRepoList.map((repo) => (
                <li
                  key={repo.id}
                  onClick={() => setSelectedRepo(repo)}
                  className={`border rounded-md p-3 cursor-pointer transition-all ${
                    selectedRepo?.id === repo.id
                      ? "border-blue-500 bg-blue-100"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <div className="font-medium text-sm sm:text-base truncate">
                    {repo.full_name}
                  </div>
                  {repo.description && (
                    <div className="text-xs sm:text-sm text-gray-500 mt-1 line-clamp-2">
                      {repo.description}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        <DialogFooter className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3 mt-4">
          <DialogClose asChild>
            <Button variant="outline" className="w-full sm:w-auto">Cancel</Button>
          </DialogClose>
          <Button
            onClick={SaveRepoToDB}
            disabled={!selectedRepo || saving}
            className="w-full sm:w-auto"
          >
            {saving ? "Saving..." : "Add Repository"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default RepoDialog;