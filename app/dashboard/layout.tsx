import { BrandLogo } from "@/components/BrandLogo";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import {
  Home,
  ShoppingCart,
  Package,
  Users,
  Settings,
  LogOut,
  Box,
} from "lucide-react";

// Kalau di layout, ganti nama function dan terima prop { children }
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // defaultOpen={false} bikin sidebar otomatis collaps saat pertama kali dimuat
    <SidebarProvider defaultOpen={false}>
      {/* variant="floating" dan collapsible="icon" wajib dipakai buat dapetin efek pil terpisah yang kamu mau */}
      <Sidebar variant="floating" collapsible="icon">
        {/* HEADER: Biasanya untuk Logo App/Company */}
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" asChild>
                <a href="#">
                  {/* <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Box className="size-5" />
                  </div>
                  <span className="font-bold text-lg">Karya Setia</span> */}
                  <BrandLogo collapsed />
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>

        {/* CONTENT: Area menu utama */}
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Dashboard" asChild>
                  <a href="/dashboard">
                    <Home />
                    <span>Dashboard</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Orders" asChild>
                  <a href="/dashboard/orders">
                    <ShoppingCart />
                    <span>Orders</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Inventory" asChild>
                  <a href="/dashboard/inventory">
                    <Package />
                    <span>Inventory</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Customers" asChild>
                  <a href="/dashboard/customers">
                    <Users />
                    <span>Customers</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>

        {/* FOOTER: Biasanya untuk Profile atau Settings/Logout */}
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Settings" asChild>
                <a href="/dashboard/settings">
                  <Settings />
                  <span>Settings</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Logout">
                <LogOut />
                <span>Logout</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>

      {/* INSET: Area konten utama di sebelah kanan sidebar */}
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 px-4">
          {/* Tombol trigger ini yang dipakai user buat buka-tutup sidebar secara manual */}
          <SidebarTrigger className="-ml-1" />
          <span className="text-sm font-medium">Overview</span>
        </header>

        {/* Tempat render konten page kamu */}
        <main className="flex flex-1 flex-col gap-4 p-4 pt-0">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
