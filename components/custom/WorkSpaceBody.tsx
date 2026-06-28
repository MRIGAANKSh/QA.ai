"use client";

import { UserDetailContext } from '@/context/UserDetailsContext';
import React, { useContext, useEffect, useState } from 'react';
import Image from 'next/image';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import EmptyWorkspace from './EmptyWorkspace';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import RepoDialog, { Repo } from './RepoDialog';
import UserRepoList from './UserRepoList';

export type UserRepo = {
  id: number;
  repoId: number;
  name: string;
  full_name: string;
  description: string | null;
  private: boolean;
  htmlUrl: string;
  clone_url: string;
  language: string | null;
  default_branch: string;
  owner: string;
  updated_at: string;
  targetDomain?: string;
  globalinstruction?: string;
};

function WorkSpaceBody() {
  const { userDetail } = useContext(UserDetailContext);
  const router = useRouter();
  const [token, setToken] = useState('');
  const [userRepoList, setUserRepoList] = useState<UserRepo[]>([]);
  const [reload, setReload] = useState(false);

  const OnAddRepo = async () => {
    window.location.href = '/api/github';
  };

  useEffect(() => {
    GetGithubUserToken();
  }, []);

  useEffect(() => {
    if (userDetail?.id) GetUserAddedRepoList();
  }, [userDetail, reload]);

  const GetGithubUserToken = async () => {
    const result = await axios('/api/github/token');
    setToken(result.data.token);
  };

  const GetUserAddedRepoList = async () => {
    const result = await axios.get('/api/user-repo?userId=' + userDetail?.id);
    setUserRepoList(result.data);
  };

  return (
    <div className="px-3 sm:px-6 py-4 w-full max-w-full">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-semibold text-xl sm:text-3xl text-gray-900">
          WorkSpace
        </h2>
        <span className="text-blue-700 bg-blue-100 px-3 py-1 rounded-lg text-xs sm:text-sm font-medium shrink-0">
          Credits: {userDetail?.credits}
        </span>
      </div>

      {/* GitHub connect card */}
      <Card className="mt-4 border rounded-xl shadow-sm">
        <CardContent className="p-3 sm:p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Image
              src='/github-sign.png'
              alt='GitHub'
              width={34}
              height={34}
              className="shrink-0 rounded-md"
            />
            <p className="text-sm sm:text-base font-medium text-gray-700 truncate">
              Connect GitHub &amp; Add Repo
            </p>
          </div>
          <div className="shrink-0">
            {!token
              ? <Button size="sm" onClick={OnAddRepo}>Setup</Button>
              : <RepoDialog />
            }
          </div>
        </CardContent>
      </Card>

      {/* Repo list */}
      <Card className="mt-4 border rounded-xl shadow-sm">
        <CardContent className="p-2 sm:p-4">
          {!userRepoList || userRepoList.length === 0
            ? <EmptyWorkspace />
            : <UserRepoList repoList={userRepoList} setReload={setReload} />
          }
        </CardContent>
      </Card>

    </div>
  );
}

export default WorkSpaceBody;