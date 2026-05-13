import WorkSpaceHeader from '@/components/custom/WorkSpaceHeader';
import React from 'react'

function WorkSpaceLayout({children}:{
    children:React.ReactNode;

}) {
  return (
    <div>
        <WorkSpaceHeader/>
      {children}
    </div>
  )
}

export default WorkSpaceLayout
