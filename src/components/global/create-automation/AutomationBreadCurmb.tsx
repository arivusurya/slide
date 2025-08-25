"use client";
import { ChevronRight, PencilIcon } from "lucide-react";
import React from "react";
import ActivateAutomation from "./ActivateAutomation";
import { useQueryAutomation, useQueryAutomations } from "@/hooks/user-queries";
import { useEditAutoamtion } from "@/hooks/useAutomations";
import { useMutationData, useMutationDataState } from "@/hooks/useMutations";

type Props = {
  id: string;
};

function AutomationBreadCrumb({ id }: Props) {
  const { data } = useQueryAutomation(id);
  const { disableEdit, edit, enableEdit, inputRef, isPending } =
    useEditAutoamtion(id);

  const { latestVariable } = useMutationDataState(["update-automation"]);
  return (
    <div className="rounded-full w-full p-3 sm:p-5 bg-white/5 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-0">
      {/* Left Section */}
      <div className="flex flex-wrap sm:flex-nowrap items-center gap-x-2 sm:gap-x-3 text-sm sm:text-base">
        <p className="text-[#9B9CA0] whitespace-nowrap">Automations</p>
        <ChevronRight color="#5c7506" size={16} />
        <span className="flex gap-x-2 sm:gap-x-3 items-center">
          {edit ? (
            <input
              ref={inputRef}
              placeholder={
                isPending ? latestVariable.variables : "Add a new name"
              }
              className="bg-transparent h-auto outline-none text-base border-none p-0"
            />
          ) : (
            <p className="text-gray-500 truncate max-w-[150px] sm:max-w-none">
              {latestVariable?.variables
                ? latestVariable?.variables?.name
                : data?.data?.name}
            </p>
          )}
          {!edit && (
            <span
              onClick={enableEdit}
              className="cursor-pointer hover:opacity-75 duration-100 transition"
            >
              <PencilIcon size={14} />
            </span>
          )}
        </span>
      </div>

      {/* Right Section */}
      <div className="flex flex-col sm:flex-row gap-y-1 sm:gap-y-0 sm:gap-x-5 text-xs sm:text-sm">
        <p className="text-primary">Automatically saved</p>
        <div className="flex flex-wrap gap-x-3 text-gray-500">
          <p>changes saved</p>
          {/* <p>Undo | Redo</p> */}
        </div>
      </div>
      <ActivateAutomation />
    </div>
  );
}

export default AutomationBreadCrumb;
