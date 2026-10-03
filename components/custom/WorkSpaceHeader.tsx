import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import React from "react";

function WorkSpaceHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link href="/workspace" className="flex-shrink-0">
          <h1 className="text-xl font-bold sm:text-2xl lg:text-3xl">
            QA<span className="text-green-600">.ai</span>
          </h1>
        </Link>

        {/* Navigation */}
        <nav className="mx-4 flex-1 overflow-x-auto scrollbar-hide">
          <ul className="flex min-w-max items-center justify-center gap-4 whitespace-nowrap text-xs font-medium sm:gap-6 sm:text-sm md:gap-8 md:text-base">
            <li>
              <Link
                href="/workspace"
                className="transition-colors hover:text-green-600"
              >
                Workspace
              </Link>
            </li>

            <li>
              <Link
                href="/pricing"
                className="transition-colors hover:text-green-600"
              >
                Pricing
              </Link>
            </li>

            <li className="">
              <Link
                href="/Support"
                className="transition-colors hover:text-green-600"
              >
                Support
              </Link>
            </li>
          </ul>
        </nav>

        {/* User */}
        <div className="flex-shrink-0">
          <UserButton
            appearance={{
              elements: {
                avatarBox:
                  "w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10",
              },
            }}
          />
        </div>
      </div>
    </header>
  );
}

export default WorkSpaceHeader;