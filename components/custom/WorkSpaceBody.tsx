"use client"

import { UserDetailContext } from '@/context/UserDetailsContext'
import React, { useContext } from 'react'

function WorkSpaceBody() {

    const { userDetail } = useContext(UserDetailContext);

    return (
        <div>
            <div className='flex justify-between item-center'>
                <h2 className='font-medium text-4xl'>
                    WorkSpace
                </h2>

                <h2 className='text-blue-700 bg-blue-100 p-2 rounded-lg text-center'>
                    Remaining Credits: {userDetail?.credits}
                </h2>
            </div>

        </div>
    )
}

export default WorkSpaceBody
