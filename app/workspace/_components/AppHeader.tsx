"use client"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { UserButton } from "@clerk/nextjs"
import React from "react"

const AppHeader = () => {
  return (
    <header className="flex justify-between items-center px-6 py-3 shadow-sm border-b bg-white transition-all duration-300 w-full">
      <div className="flex items-center gap-3">
        <SidebarTrigger />
        <h2 className="font-semibold text-lg">Workspace</h2>
      </div>
      <UserButton afterSignOutUrl="/" />
    </header>
  )
}

export default AppHeader
