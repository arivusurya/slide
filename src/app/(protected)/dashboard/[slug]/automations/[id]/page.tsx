import { getAutomationInfo } from "@/actions/Automations";
import AutomationBreadCurmb from "@/components/global/create-automation/AutomationBreadCurmb";
import Triggers from "@/components/global/create-automation/Triggers";
import {
  prefetchUserAutomation,
  prefetchUserAutomations,
} from "@/react-query/prefetch";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { AlertCircle, FileWarning, ZapIcon } from "lucide-react";
import React from "react";

type Props = {
  params: { id: string };
};

// wip  set some meta data stuff
export async function generateMetadata({ params }: { params: { id: string } }) {
  const info = await getAutomationInfo(params?.id);
  return {
    title: info?.data?.name,
  };
}

async function page({ params }: Props) {
  // wip : prefetch User Automation data data
  const query = new QueryClient();
  await prefetchUserAutomation(query, params.id);
  return (
    <HydrationBoundary state={dehydrate(query)}>
      <div className="flex flex-col items-center gap-y-20">
        <AutomationBreadCurmb id={params.id} />
        <div className="w-full lg:w-10/12 xl:w-6/12 p-5 rounded-xl flex flex-col bg-white/10 gap-y-3">
          <div className="flex gap-x-2">
            <ZapIcon color="#3352cc" />
            when ...
          </div>
          <Triggers id={params.id} />
        </div>
      </div>
    </HydrationBoundary>
  );
}

export default page;
