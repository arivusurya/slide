"use client";
import { UsePaths } from "@/hooks/user-nav";
import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import GradientButton from "./GradientButton";
import { Button } from "@/components/ui/button";
import { useQueryAutomations } from "@/hooks/user-queries";
import CreateAutomation from ".";

type Props = {};

const AutomationsList = (props: Props) => {
  const { data } = useQueryAutomations();
  const { pathname } = UsePaths();

  if (data?.status !== 200 || data?.data?.length === 0) {
    return (
      <div className="h-[70vh] flex justify-center items-center flex-col gap-y-4">
        <p className="text-gray-500">No Automations Found</p>
        <CreateAutomation />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-y-4">
      {data?.data?.map((item) => (
        <Link
          key={item.id}
          href={`${pathname}/${item.id}`}
          className="bg-[#1d1d1d] hover:opacity-80 transition duration-100 rounded-xl p-5 border border-[#545454] radial--gradient--automations flex flex-col gap-4"
        >
          {/* Top section: Title + Date */}
          <div className="flex justify-between items-start w-full flex-wrap gap-y-2">
            <div>
              <h2 className="text-xl font-semibold">{item?.name}</h2>
              <p className="text-gray-500 text-sm font-light">
                this is from the comment
              </p>
            </div>
            <p className="text-sm font-light text-[#989ca0]">
              {new Date(item.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>

          {/* Keywords */}
          <div className="flex justify-center items-center">
            {item?.keywords?.length > 0 ? (
              <div className="flex flex-1 flex-wrap gap-2">
                {item.keywords.map((keyword, index) => (
                  <div
                    key={index}
                    className={cn(
                      "rounded-full px-4 py-1 capitalize text-sm",
                      (index + 1) % 1 === 0 &&
                        "bg-green-800 border-2 border-green-300",
                      (index + 1) % 2 === 0 &&
                        "bg-violet-600/30 border-2 border-violet-400/40",
                      (index + 1) % 3 === 0 &&
                        "bg-yellow-500/60 border-2 border-yellow-500/60",
                      (index + 1) % 4 === 0 &&
                        "bg-red-500/25 border-2 border-red-300/50"
                    )}
                  >
                    {keyword?.word}
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex-1">
                <div className="rounded-full border-2 border-dashed border-white/60 px-3 py-1 w-fit">
                  <p className="text-sm text-[#bfc0c3]">No keywords</p>
                </div>
              </div>
            )}

            {/* Button Type (AI / Standard) */}
            <div>
              {item?.listener?.listener === "SMARTAI" ? (
                <GradientButton
                  className="w-full sm:w-auto bg-black/80 text-white/90 hover:bg-black-10"
                  type="BUTTON"
                >
                  Smart AI
                </GradientButton>
              ) : (
                <Button className="bg-black/10 hover:bg-black/10 text-white">
                  Standard
                </Button>
              )}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default AutomationsList;
