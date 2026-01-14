import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
} from "@/components/ui/sidebar";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import { UserDetailContext } from "@/context/UserDetailContext";
import { Progress } from "@/components/ui/progress";
import { useAuth, UserButton } from "@clerk/nextjs";
import axios from "axios";
import { MoreVertical, Trash2, Pencil } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";

export function AppSidebar() {
  const [projectList, setProjectList] = useState<any[]>([]);
  const [UserDetails] = useContext(UserDetailContext);
  const { has } = useAuth();

  // Track specific project being edited if we want inline edit, 
  // but for now we'll use prompt for simplicity as requested "add name edit option"

  useEffect(() => {
    GetProjectList();
  }, []);
  const hasUnlimitedAccess = has && has({ plan: 'unlimited' })

  const GetProjectList = async () => {
    try {
      const result = await axios.get("/api/project");
      // ✅ Update state only when data is valid
      if (Array.isArray(result.data)) {
        setProjectList(result.data);
      } else {
        setProjectList([]);
      }
    } catch (error) {
      console.error("Error fetching projects:", error);
    }
  };

  const deleteProject = async (projectId: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return;

    try {
      await axios.delete("/api/project/delete", { data: { projectId } });
      toast.success("Project deleted successfully");
      GetProjectList();
    } catch (e) {
      toast.error("Failed to delete project");
    }
  }

  const renameProject = async (projectId: string, currentName: string) => {
    const newName = prompt("Enter new project name:", currentName);
    if (!newName || newName === currentName) return;

    try {
      await axios.put("/api/project/update", { projectId, name: newName });
      toast.success("Project renamed successfully");
      GetProjectList();
    } catch (e) {
      toast.error("Failed to rename project");
    }
  }

  return (
    <Sidebar className="flex flex-col justify-between h-screen w-64 border-r bg-white">
      {/* ---------- Header ---------- */}
      <SidebarHeader className="p-4 border-b">
        <div className="flex items-center gap-2 mb-3">
          <Image src="/logo.svg" alt="logo" width={35} height={35} />
          <h2 className="font-bold text-xl">AI Website Builder</h2>
        </div>
      </SidebarHeader>

      {/* ---------- Content ---------- */}
      <SidebarContent className="flex-1 p-3 overflow-auto">
        <SidebarGroup>
          <SidebarGroupLabel>Projects</SidebarGroupLabel>

          {projectList.length === 0 ? (
            <h2 className="text-sm px-2 text-gray-500">No Project Found</h2>
          ) : (
            projectList.map((project: any, index) => (
              <div key={index} className="flex items-center justify-between group rounded-md hover:bg-gray-100 pr-2 mb-1">
                <Link
                  href={`/playground/${project.projectId}?frameId=${project.frameId || ""}`}
                  className="flex-1 block min-w-0"
                >
                  <div className="text-sm px-3 py-2 cursor-pointer truncate" title={project.name}>
                    {project.name || "Untitled Project"}
                  </div>
                </Link>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <MoreVertical className="h-4 w-4 text-gray-500" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => renameProject(project.projectId, project.name)}>
                      <Pencil className="mr-2 h-4 w-4" /> Rename
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => deleteProject(project.projectId)} className="text-red-500 focus:text-red-500">
                      <Trash2 className="mr-2 h-4 w-4" /> Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))
          )}

        </SidebarGroup>

        {/* Template Picker Dialog */}
        <Dialog>
          <DialogTrigger asChild>
            <Button className="w-full mt-4">+ Add New Project</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-xl">
            <DialogHeader>
              <DialogTitle>Create New Project</DialogTitle>
              <DialogDescription>
                Choose a starting point for your new website.
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              {/* Template Options */}
              <div
                onClick={() => {
                  // Navigate to workspace with empty/default state
                  window.location.href = "/workspace";
                }}
                className="cursor-pointer border rounded-xl p-4 hover:border-blue-500 hover:bg-blue-50 transition-all group"
              >
                <div className="bg-gray-100 w-10 h-10 rounded-lg flex items-center justify-center mb-2 group-hover:bg-white text-xl">✨</div>
                <h3 className="font-semibold">Blank Canvas</h3>
                <p className="text-sm text-gray-500">Start from scratch with your own unique idea.</p>
              </div>

              <div
                onClick={() => {
                  const prompt = "Design a modern landing page for a SaaS startup with a hero section, features list, and pricing table.";
                  window.location.href = `/workspace?prompt=${encodeURIComponent(prompt)}`;
                }}
                className="cursor-pointer border rounded-xl p-4 hover:border-purple-500 hover:bg-purple-50 transition-all group"
              >
                <div className="bg-purple-100 w-10 h-10 rounded-lg flex items-center justify-center mb-2 group-hover:bg-white text-xl">🚀</div>
                <h3 className="font-semibold">Landing Page</h3>
                <p className="text-sm text-gray-500">High-converting page for your product.</p>
              </div>

              <div
                onClick={() => {
                  const prompt = "Create a sleek admin dashboard with a sidebar, data charts, and recent activity table.";
                  window.location.href = `/workspace?prompt=${encodeURIComponent(prompt)}`;
                }}
                className="cursor-pointer border rounded-xl p-4 hover:border-indigo-500 hover:bg-indigo-50 transition-all group"
              >
                <div className="bg-indigo-100 w-10 h-10 rounded-lg flex items-center justify-center mb-2 group-hover:bg-white text-xl">📊</div>
                <h3 className="font-semibold">Dashboard</h3>
                <p className="text-sm text-gray-500">Analytics and data visualization interface.</p>
              </div>

              <div
                onClick={() => {
                  const prompt = "Build a personal portfolio website with an about section, project gallery, and contact form.";
                  window.location.href = `/workspace?prompt=${encodeURIComponent(prompt)}`;
                }}
                className="cursor-pointer border rounded-xl p-4 hover:border-green-500 hover:bg-green-50 transition-all group"
              >
                <div className="bg-green-100 w-10 h-10 rounded-lg flex items-center justify-center mb-2 group-hover:bg-white text-xl">👨‍💻</div>
                <h3 className="font-semibold">Portfolio</h3>
                <p className="text-sm text-gray-500">Showcase your work and skills.</p>
              </div>
            </div>
            <DialogFooter>
              {/* Could add a custom input here too later */}
            </DialogFooter>
          </DialogContent>
        </Dialog>

      </SidebarContent>

      {/* ---------- Footer ---------- */}
      <SidebarFooter className="p-4 border-t space-y-4">
        {!hasUnlimitedAccess && <div className="p-3 border rounded-xl space-y-3 bg-secondary">
          <h2 className="flex justify-between items-center text-sm">
            Remaining Credits
            <span className="font-bold">{UserDetails?.Credits ?? 1}</span>
          </h2>
          <Link href={'/pricing'}>
            <Button className="w-full text-sm">Upgrade to Unlimited</Button>
          </Link>
        </div>}

        <div className="flex items-center gap-2">
          <UserButton />
          <Button variant="ghost" className="text-sm">
            Settings
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar >
  );
}
