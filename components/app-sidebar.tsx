"use client";

import * as React from "react";
import {
  AudioWaveform,
  Boxes,
  Command,
  DollarSign,
  Settings,
  Users,
} from "lucide-react";

// import { TeamSwitcher } from "./team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { NavMain } from "./nav-main";
import { NavUser } from "./nav-user";
import Link from "next/link";
import { useSession } from "next-auth/react";

// This is sample data.
const data = {
  user: {
    name: "Augusto Sousa",
    email: "Administrador",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: Settings,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Vendas",
      url: "#",
      icon: DollarSign,
      isActive: true,
      items: [
        {
          title: "Pedidos",
          url: "/admin/orders",
        },
        {
          title: "Clientes",
          url: "/admin/customers",
        },
        {
          title: "Mesas",
          url: "/admin/tables",
        },
      ],
    },
    {
      title: "Cardápio",
      url: "#",
      icon: Boxes,
      isActive: true,
      items: [
        {
          title: "Categorias",
          url: "/admin/categories",
        },
        {
          title: "Produtos",
          url: "/admin/products",
        },
        {
          title: "Promoções",
          url: "/admin/promotions",
        },
      ],
    },
    {
      title: "Usuários",
      url: "#",
      icon: Users,
      isActive: true,
      items: [
        {
          title: "Atendentes",
          url: "/admin/attendants",
        },
      ],
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { data: session } = useSession()
console.log(session?.user)
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/admin">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <Settings className="size-4" />
                </div>
                <h1 className="text-xl font-semibold text-secondary-foreground gap-2">
                  Amazon
                  <span className="font-bold text-primary">Food</span>
                </h1>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={{ name: session?.user?.name, email: session?.user?.email, avatar: session?.user?.image, role: session?.user?.role}} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
