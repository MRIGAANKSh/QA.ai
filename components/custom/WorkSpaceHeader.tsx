import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import React from "react";

function WorkSpaceHeader() {
  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        {/* Logo */}
        <Link href="/workspace">
          <div className="cursor-pointer text-2xl font-bold sm:text-3xl">
            QA<span className="text-green-600">.ai</span>
          </div>
        </Link>

        {/* Navigation */}
        <nav>
          <ul className="flex items-center gap-4 text-sm sm:gap-8 sm:text-lg">
            <li>
              <Link
                href="/workspace"
                className="transition hover:text-green-600"
              >
                Workspace
              </Link>
            </li>

            <li>
              <Link
                href="/pricing"
                className="transition hover:text-green-600"
              >
                Pricing
              </Link>
            </li>

            <li className="hidden sm:block">
              <Link
                href="/Support"
                className="transition hover:text-green-600"
              >
                Support
              </Link>
            </li>
          </ul>
        </nav>

        {/* User */}
        <UserButton afterSignOutUrl="/" />
      </div>
    </header>
  );
}

export default WorkSpaceHeader;