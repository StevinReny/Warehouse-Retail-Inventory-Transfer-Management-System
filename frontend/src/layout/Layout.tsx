import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "./AppSidebar";
import { Outlet } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";

const Layout = () => {
  return (
    <div className="h-screen w-screen flex ">
      <SidebarProvider>
        <div>
           <Toaster />
          <AppSidebar />
        </div>
        <div className="flex-1 p-3">
          <div className="flex items-center">
            <SidebarTrigger className="md:hidden" />
            <h2 className="md:hidden text-md">HOME</h2>
          </div>

          <Outlet />
        </div>
      </SidebarProvider>
    </div>
  );
};

export default Layout;
