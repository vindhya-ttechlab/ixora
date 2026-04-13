import { api } from "@/src/lib/http/api";
import { SidebarLink } from "@/src/types/ui/sidebar.types";


export async function fetchSidebarLinks(): Promise<SidebarLink[]> {
  try {
    const response = await api.get(process.env.NEXT_PUBLIC_API_BASE_URL + "/users/menu-items/current-user");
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
