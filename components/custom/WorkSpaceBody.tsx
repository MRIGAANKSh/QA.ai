"use client";

import { UserDetailContext } from '@/context/UserDetailsContext';
import React, { useContext, useEffect, useState } from 'react';
import Image from 'next/image';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import EmptyWorkspace from './EmptyWorkspace';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import RepoDialog from './RepoDialog';


function WorkSpaceBody() {

    // const cookieStore=await cookies();
    // const token=cookieStore.get('gh_token')


const { userDetail } = useContext(UserDetailContext);
    const router=useRouter();
    const OnAddRepo=async ()=>{
        window.location.href = '/api/github';
    }

    const [token,setToken]=useState('');

    useEffect(()=>{
        GetGithubUserToken()
    },[])

    const GetGithubUserToken=async ()=>{
        const result=await axios('/api/github/token');
        console.log("Github Token Response:", result.data);
        setToken(result.data.token);

    }

    return (
        <div>
            <div className='flex justify-between items-center'>
                <h2 className='font-medium text-4xl'>
                    WorkSpace
                </h2>

                <h2 className='text-blue-700 bg-blue-100 p-2 rounded-lg text-center'>
                    Remaining Credits: {userDetail?.credits}
                </h2>
            </div>

            <Card className='mt-5 flex justify-between items-center p-4 border rounded-lg'>

                <div className='flex items-center gap-5 '>
                      <Image
                    src='/github-sign.png'
                    alt='github'
                    width={40}
                    height={40}
                />
                <h2 className='text-lg '>Connect Github & Add Repo</h2>
                </div>
              
                <div>
                    
                   {!token?<Button onClick={OnAddRepo}>Setup</Button>:<RepoDialog/>}
                </div>
            </Card>

            <Card className='mt-10'>
                <CardContent>
<EmptyWorkspace/>

                </CardContent>
                
            </Card>
        </div>
    );
}

export default WorkSpaceBody;