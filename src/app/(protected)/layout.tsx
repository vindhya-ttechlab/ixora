import { SidebarInset, SidebarProvider } from "@/src/components/ui/sidebar";
import { AppSidebar } from "@/src/components/app/sidebar";
import Navbarpa from "@/src/components/app/navbar";

export default function ProtectedLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <SidebarProvider>
            <AppSidebar />
            <SidebarInset>
                <Navbarpa />
                <main className="flex-1 p-4 pt-1">
                    {children}
                </main>
            </SidebarInset>
        </SidebarProvider>
    );
}
