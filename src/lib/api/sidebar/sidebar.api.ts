import { api } from "@/src/lib/http/api";
import { SidebarLink } from "@/src/schema/api/sidebar";


export async function fetchSidebarLinks(): Promise<SidebarLink[]> {
  try {
    const response = await api.get("/users/menu-items/side-bar");
    // Backend returns { data: [...], message: "..." }
    return response.data.data || [];
  } catch (error: any) {
    console.error("Failed to fetch sidebar links:", error);
    if (error.response?.status === 403) {
      console.error("403 Forbidden - Check if token is valid and user has permissions");
    }
    throw error;
  }
}
