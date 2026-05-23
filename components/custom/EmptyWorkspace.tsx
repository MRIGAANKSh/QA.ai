import Image from 'next/image';
import React from 'react';
import { Button } from '../ui/button';

import { Link } from 'lucide-react';

function EmptyWorkspace() {
  return (
    <div className='flex flex-col mt-10 items-center justify-center gap-3'>
      
      <Image
        src='/open-folder.png'
        alt='folder'
        width={40}
        height={40}
      />

      <h2 className='mt-2 text-gray-600 text-xl font-medium'>
        No Repository Connected
      </h2>

      <p className='text-center mx-10 text-sm text-gray-500'>
        Connect your GitHub account and a repository to generate test cases.
      </p>

      <Button className='flex items-center gap-2'>
        <Link className='h-4 w-4' />
        Connect Github
      </Button>

    </div>
  );
}

export default EmptyWorkspace;