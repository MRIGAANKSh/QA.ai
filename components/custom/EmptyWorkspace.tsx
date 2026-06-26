import Image from 'next/image';
import React from 'react';
import { Button } from '../ui/button';
import { Link } from 'lucide-react';

function EmptyWorkspace() {
  return (
    <div className='flex flex-col mt-6 sm:mt-10 items-center justify-center gap-3 px-4 py-6 text-center'>

      <Image
        src='/open-folder.png'
        alt='folder'
        width={40}
        height={40}
      />

      <h2 className='mt-2 text-gray-600 text-lg sm:text-xl font-medium'>
        No Repository Connected
      </h2>

      <p className='text-sm text-gray-500 max-w-xs sm:max-w-sm'>
        Connect your GitHub account and a repository to generate test cases.
      </p>

      <Button className='flex items-center gap-2 w-full sm:w-auto'>
        <Link className='h-4 w-4' />
        Connect Github
      </Button>

    </div>
  );
}

export default EmptyWorkspace;