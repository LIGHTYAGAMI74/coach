"use client";
import React from "react";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import {
  ChevronDown,
  FileText,
  GraduationCap,
  LayoutDashboard,
  PenBox,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";

export default function Header() {
  // Check if the user is logged in and has a profile
  return (
    <header className="fixed top-0 w-full border-b bg-background/80 backdrop-blur-md z-50 supports-[backdrop-filter]:bg-background/60">
      <nav className="w-full flex h-21 items-center justify-between px-2 md:px-4">
        {/* Logo */}
        <Link href="/">
          <Image
            src="/hello.jpg"
            alt="Logo"
            width={100}
            height={60}
            className="h-12 py-1 w-auto object-contain"
          />
        </Link>

        {/* Navigation / Buttons */}
        <div className="flex items-center space-x-2 md:space-x-4">
          {/* Signed In Section */}
          <SignedIn>
            <Link href="/dashboard">
              <Button variant="ghost">
                <LayoutDashboard className="h-4 w-4" />
                <span className="hidden md:block">Dashboard</span>
              </Button>
            </Link>

            {/* Dropdown Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <span className="hidden md:block">Account</span>
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <Link href="/resume">
                    <FileText className="mr-2 h-4 w-4" />
                    <span>Build Resume</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/ai-cover-letter">
                    <PenBox className="mr-2 h-4 w-4" />
                    <span>Cover Letter</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/interview">
                    <GraduationCap className="mr-2 h-4 w-4" />
                    <span>Interview Prep</span>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SignedIn>

          {/* Signed Out Section */}
          <SignedOut>
            <SignInButton >
              <Button>Sign In</Button>
            </SignInButton>
          </SignedOut>

          {/* User Profile */}
          <SignedIn>
            <UserButton
              appearance={{
                elements: {
                  userButtonAvatarBox: "h-8 w-8",
                  userButtonAvatar: "h-8 w-8 rounded-full",
                  userButtonUsername: "hidden",
                  userButtonProfileIcon: "hidden",
                },
              }}
              afterSignOutUrl="/"
            />
          </SignedIn>
        </div>
      </nav>
    </header>
  );
};






