"use client"

import { UserDetailContext } from '@/context/UserDetailsContext';
import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Provider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const [userDetail,setuserDetail]=useState<any>();

    useEffect(()=>{
        CreateNewUser();
    })

    const CreateNewUser=async ()=>{
        const result=await axios.post("/api/users",{});

        console.log("Result",result)

        setuserDetail(result.data?.user)


    }


  return (
    <UserDetailContext.Provider value={{userDetail,setuserDetail}}>
      <div>
            {children}
      </div>

    </UserDetailContext.Provider>
    
  )
}



export default Provider
