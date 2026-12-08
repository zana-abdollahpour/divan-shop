"use client";

import * as React from "react";

import { NavReports } from "@/components/nav-reports";
import { NavMain } from "@/components/nav-main";
import { NavSecondary } from "@/components/nav-secondary";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  CalendarFoldIcon,
  CalendarIcon,
  FileDatabase,
  FileImage,
  List,
  PackageIcon,
  CommandIcon,
  LayoutDashboard,
  LucideCamera,
  Receipt,
  SettingsIcon,
  ShoppingCart,
} from "lucide-react";

const data = {
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: <LayoutDashboard />,
    },
    {
      title: "Categories",
      url: "/dashboard/categories",
      icon: <List />,
    },
    {
      title: "Products",
      url: "/dashboard/products",
      icon: <PackageIcon />,
    },
    {
      title: "Sales",
      url: "/dashboard/sales",
      icon: <ShoppingCart />,
    },
  ],
  navClouds: [
    {
      title: "Capture",
      icon: <LucideCamera />,
      isActive: true,
      url: "#",
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
    },
    {
      title: "Proposal",
      icon: <FileDatabase />,
      url: "#",
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
    },
    {
      title: "Prompts",
      icon: <FileImage />,
      url: "#",
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
    },
  ],
  navSecondary: [
    {
      title: "Settings",
      url: "/dashboard/settings",
      icon: <SettingsIcon />,
    },
  ],
  reports: [
    {
      name: "Today Sales",
      url: "/dashboard/reports/todaysales",
      icon: <Receipt />,
    },
    {
      name: "Weekly Sales",
      url: "/dashboard/reports/weeklysales",
      icon: <CalendarFoldIcon />,
    },
    {
      name: "Monthly Sales",
      url: "/dashboard/reports/monthlysales",
      icon: <CalendarIcon />,
    },
  ],
  user: {
    name: "Dwight K. Schrute",
    email: "schrute.dwight@gmail.com",
    avatar: "",
  },
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5!"
              render={<a href="#" />}
            >
              <CommandIcon className="size-5!" />
              <span className="text-base font-semibold">Divan Shop</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavReports items={data.reports} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  );
}
