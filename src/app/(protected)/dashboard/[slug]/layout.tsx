import CreateAutomation from "@/components/global/create-automation";
import { AppSidebar } from "@/components/global/sideBar";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import React from "react";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import {
  prefetchUserAutomations,
  prefetchUserProfile,
} from "@/react-query/prefetch";

type Props = {
  children: React.ReactNode;
  params: { slug: string };
};

async function Layout({ children, params }: Props) {
  // Query Client Using React Query
  const query = new QueryClient();
  await prefetchUserProfile(query);
  //   wip : query client fetch data
  await prefetchUserAutomations(query);

  return (
    <HydrationBoundary state={dehydrate(query)}>
      <SidebarProvider
        style={
          {
            "--sidebar-width": "calc(var(--spacing) * 72)",
            "--header-height": "calc(var(--spacing) * 12)",
          } as React.CSSProperties
        }
      >
        <AppSidebar variant="inset" slug={params.slug} />
        <SidebarInset className="bg-black p-2">
          <div className="flex py-2 justify-between">
            <SidebarTrigger className="-ml-1" />
            {/* <CreateAutomation /> */}
          </div>

          {/* <Separator
          orientation="horizontal"
          className=" data-[orientation=vertical]:h-4"
        /> */}
          <div className="px-2 mt-2">{children} </div>
        </SidebarInset>
      </SidebarProvider>
    </HydrationBoundary>
  );
}

export default Layout;
