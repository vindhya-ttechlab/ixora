"use client";

import { useEffect, useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/src/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/src/components/ui/collapsible";
import { ChevronRight, LayoutDashboard, CalendarDays, FilePlus, CheckCircle, Wallet, ClipboardCheck, IndianRupee } from "lucide-react";
import { useRouter } from "next/navigation";

import { fetchSidebarLinks } from "@/src/lib/api/sidebar/sidebar.api";
import { SidebarLink } from "@/src/types/ui/sidebar.types";
import Image from "next/image";

// Icon mapping from string to lucide-react component
const iconMap: Record<string, React.ComponentType<any>> = {
  LayoutDashboard,
  CalendarDays,
  FilePlus,
  CheckCircle,
  Wallet,
  ClipboardCheck,
  IndianRupee,
};


export function AppSidebar() {
  const router = useRouter();
  const [links, setLinks] = useState<SidebarLink[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getIconComponent = (iconName?: string) => {
    if (!iconName) return null;
    const IconComponent = iconMap[iconName];
    return IconComponent ? <IconComponent /> : null;
  };

  useEffect(() => {
    const loadSidebarLinks = async () => {
      try {
        setIsLoading(true);
        
        // Check if token exists before making request
        const token = typeof window !== 'undefined' 
          ? localStorage.getItem("userdetails") 
          : null;
        
        if (!token) {
          console.warn("No token found - cannot fetch sidebar links");
          setError("Authentication required - Please login again");
          setLinks([]);
          return;
        }
        
        // Validate token format (JWT should have 3 parts separated by dots)
        const tokenParts = token.split('.');
        if (tokenParts.length !== 3) {
          console.error("Invalid token format - expected JWT with 3 parts, got:", tokenParts.length);
          setError("Invalid authentication token - Please login again");
          setLinks([]);
          return;
        }
        
        console.log("Fetching sidebar links with token (length:", token.length + ")");
        const data = await fetchSidebarLinks();
        console.log("Sidebar links fetched successfully:", data);
        setLinks(data);
        setError(null);
      } catch (err: any) {
        console.error("Error loading sidebar links:", err);
        console.error("Error details:", {
          status: err.response?.status,
          data: err.response?.data,
          message: err.message
        });
        
        if (err.response?.status === 403) {
          setError("Access forbidden - Please check your permissions");
        } else if (err.response?.status === 401) {
          setError("Authentication required - Please login again");
        } else {
          setError("Failed to load menu items");
        }
        setLinks([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadSidebarLinks();
  }, []);

  return (
    <Sidebar>
      <SidebarHeader className="border-b">
        <div className="flex items-center justify-center px-2 py-4">
          <Image
            src="/assets/images/Ixora_Logo.svg"
            alt="IXORA Logo"
            width={120}
            height={50}
            className="h-auto"
          />
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {isLoading ? (
                <div className="text-sm text-gray-500">Loading...</div>
              ) : error ? (
                <div className="text-sm text-red-500">{error}</div>
              ) : (
                links.map((item) => {
                if (item.children && item.children.length > 0) {
                  return (
                    <Collapsible
                      key={item.label}
                      asChild
                      defaultOpen={false}
                      className="group/collapsible"
                    >
                      <SidebarMenuItem>
                        <CollapsibleTrigger asChild>
                          <SidebarMenuButton tooltip={item.label}>
                            {getIconComponent(item.icon)}
                            <span>{item.label}</span>
                            <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                          </SidebarMenuButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenuSub>
                            {item.children.map((subItem) => (
                              <SidebarMenuSubItem key={subItem.label}>
                                <SidebarMenuSubButton asChild>
                                  <a 
                                    href={subItem.path}
                                    onClick={(e) => {
                                      e.preventDefault();
                                      router.push(subItem.path);
                                    }}
                                  >
                                    {getIconComponent(subItem.icon)}
                                    <span>{subItem.label}</span>
                                  </a>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </SidebarMenuItem>
                    </Collapsible>
                  );
                }

                return (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton asChild tooltip={item.label}>
                      <a 
                        href={item.path}
                        onClick={(e) => {
                          e.preventDefault();
                          router.push(item.path);
                        }}
                      >
                        {getIconComponent(item.icon)}
                        <span>{item.label}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarGroup className="mt-auto border-t">
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <a href="/logout">
                  <span>Logout</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </Sidebar>
  );
}
