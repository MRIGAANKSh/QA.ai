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

      console.log("Repos:", result.data);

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

      const result = await axios.post("/api/user-repo", {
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

      console.log(result.data);

      // Reset state
      setSelectedRepo(null);
      setSearchTerm("");
      setRepolist([]);

      // Close dialog
      setOpen(false);

      // Refresh page/server components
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

        if (value && repolist.length === 0) {
          GetRepos();
        }
      }}
    >
      <DialogTrigger asChild>
        <Button>+ Add Repo</Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Repository</DialogTitle>
          <DialogDescription>
            Search and add one of your repositories.
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-80 overflow-y-auto">
          <Input
            placeholder="Search Repo by Name"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          {loading ? (
            <p className="mt-4">Loading repositories...</p>
          ) : filteredRepoList.length === 0 ? (
            <p className="mt-4">No repositories found.</p>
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
                  <div className="font-medium">{repo.full_name}</div>

                  {repo.description && (
                    <div className="text-sm text-gray-500 mt-1">
                      {repo.description}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        <DialogFooter className="flex gap-5">
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>

          <Button
            onClick={SaveRepoToDB}
            disabled={!selectedRepo || saving}
          >
            {saving ? "Saving..." : "Add Repository"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default RepoDialog; 