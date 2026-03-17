"use client";
import React, { useState } from "react";
import { HoveredLink, Menu, MenuItem } from "./ui/navbar-menu";
import { cn } from "@/lib/utils";
// import Link from "next/link"; // Abhi use nahi ho raha toh remove kar sakte hain
import { UserButton, SignInButton, useUser } from "@clerk/nextjs";

function Navbar({ className }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);
  
  // FIXED: In dono variables ko hook se nikalna zaroori hai
  const { isSignedIn, user } = useUser(); 

  return (
    <div
      className={cn("fixed top-10 inset-x-0 max-w-2xl mx-auto z-50", className)}
    >
      <Menu setActive={setActive}>
        <MenuItem setActive={setActive} active={active} item="Home"></MenuItem>
        
        <MenuItem setActive={setActive} active={active} item="Our Services">
          <div className="flex flex-col space-y-4 text-sm">
            <HoveredLink href="/Courses">All Courses</HoveredLink>
            <HoveredLink href="#">Basic Music Theory</HoveredLink>
            <HoveredLink href="#">Advanced Composition</HoveredLink>
            <HoveredLink href="#">SongWriting</HoveredLink>
            <HoveredLink href="#">Music Production</HoveredLink>
          </div>
        </MenuItem>

        <MenuItem
          setActive={setActive}
          active={active}
          item="Contact us"
        ></MenuItem>

        {/* --- Clerk Integration Start --- */}
        <div className="flex items-center gap-4 ml-auto pr-4"> 
          {/* ml-auto use kiya hai taaki buttons right side mein align ho sakein */}
          {isSignedIn ? (
            <div className="flex items-center gap-3">
              {/* user object check taaki crash na ho */}
              <span className="text-sm text-white/80 hidden md:block">
                Hi, {user?.firstName || "User"}
              </span>
              <UserButton afterSignOutUrl="/" />
            </div>
          ) : (
            <div className="flex items-center gap-4">
              {/* <SignInButton mode="modal">
                <button className="text-sm text-white/70 hover:text-white transition cursor-pointer">
                  Sign In
                </button>
              </SignInButton> */}
              
              <SignInButton mode="modal">
                <button className="text-sm bg-white text-black px-4 py-1.5 cursor-pointer rounded-full font-medium hover:bg-gray-200 transition">
                  Sign Up
                </button>
              </SignInButton>
            </div>
          )}
        </div>
        {/* --- Clerk Integration End --- */}

      </Menu>
    </div>
  );
}

export default Navbar;