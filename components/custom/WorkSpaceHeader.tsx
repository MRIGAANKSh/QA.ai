import { UserButton } from '@clerk/nextjs'
import Image from 'next/image'
import React from 'react'

function WorkSpaceHeader() {
  return (
    <div className='flex w-full justify-between p-4'>
      {/*logo*/}
      <div className="text-3xl font-bold">
        QA<span className="text-green-600">.ai</span>
      </div>

      {/*menu options*/}
      <ul className='flex gap-5 text-xl'>
        <li className='hover:text-green-600 cursor-pointer'>Workspace</li>
        <li className='hover:text-green-600 cursor-pointer'>Pricing</li>
        <li className='hover:text-green-600 cursor-pointer'>Support</li>
      </ul>
      {/*user button*/}
      <UserButton/>
    </div>
  )
}

export default WorkSpaceHeader
