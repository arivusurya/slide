"use client";
import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";
import React, { useMemo } from "react";
import Loader from "../Loader";
import { useCreateAutomation } from "@/hooks/useAutomations";
import { v4 } from "uuid";

type Props = {};

function CreateAutomation({}: Props) {
  const MutationId = useMemo(() => {
    return v4();
  }, []);
  const { isPending, mutate } = useCreateAutomation(MutationId);
  console.log("MutationId", MutationId);
  return (
    <Button
      className="lg:px-10 py-4 bg-gradient-to-br hover:opacity-80 text-white rounded-full from-[#3352cc] font-medium to-[#1c2d70]"
      onClick={() =>
        mutate({
          name: "New Automation",
          id: MutationId,
          createdAt: new Date().toISOString(),
        })
      }
    >
      <Loader state={isPending}>
        <Zap />
        Ceate Automation
      </Loader>
    </Button>
  );
}

export default CreateAutomation;
