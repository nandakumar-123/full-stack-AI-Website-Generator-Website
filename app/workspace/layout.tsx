"use client"
import React from "react"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "./_components/AppSidebar"
import AppHeader from "./_components/AppHeader"
import { UserDetailProvider } from "@/context/UserDetailContext"

const WorkspaceLayout = ({
  children,
}: {
  children: React.ReactNode
}) => {
  return (
    <UserDetailProvider>
      <SidebarProvider>
        <div className="flex h-screen w-screen overflow-hidden">
          {/* ✅ Sidebar on the left */}
          <AppSidebar />

          {/* ✅ Right section (Header + Content) */}
          <div className="flex-1 flex flex-col transition-all duration-300">
            <AppHeader />
            <main className="flex-1 overflow-auto p-6 bg-gray-50">
              {children}
            </main>
          </div>
        </div>
      </SidebarProvider>
    </UserDetailProvider>
  )
}

export default WorkspaceLayout
