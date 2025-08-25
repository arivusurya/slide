import CreateAutomation from "@/components/global/create-automation";
import AutomationsList from "@/components/global/create-automation/AutomationsList";
import { Check } from "lucide-react";
import React from "react";

type Props = {};

function page({}: Props) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-6 gap-5">
      <div className="lg:col-span-4">
        <AutomationsList />
      </div>
      <div className="lg:col-span-2">
        <div className="flex flex-col rounded-xl bg-white/10 gap-y-6 p-5 border-[1px] overflow-hidden border-white/20">
          <div>
            <h2 className="text-xl">Automations</h2>
            <p>Your live automations will show here</p>
          </div>
          <div className="flex flex-col gap-y-3">
            {[1, 3, 3].map((item) => (
              <div key={item} className="flex items-start justify-between">
                <div className="flex flex-col">
                  <h3 className="font-medium">
                    Direct Traffic towards webstie
                  </h3>
                  <p className="text-gray-500 text-sm">August 14 2025</p>
                </div>
                <Check />
              </div>
            ))}
          </div>
          <CreateAutomation />
        </div>
      </div>
    </div>
  );
}

export default page;
