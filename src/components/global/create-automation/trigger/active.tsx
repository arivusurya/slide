import { IconColor } from "@/constant/menu";
import { Instagram, Paperclip, PlaneIcon, SendHorizonal } from "lucide-react";
import React from "react";

type Props = {
  type: string;
  keywords: {
    id: string;
    word: string;
    automationId: string | null;
  }[];
};

const ActiveTrigger = ({ keywords, type }: Props) => {
  return (
    <div className="bg-black/80 p-3 rounded-xl w-full">
      <div className="flex gap-x-2 items-center">
        {type === "COMMENT" ? (
          <Instagram color={IconColor} size={20} />
        ) : (
          <SendHorizonal color={IconColor} size={20} />
        )}
        <p className="text-white text-lg">
          {type === "COMMENT"
            ? "User comments on your post"
            : "User sends a Direct message"}
        </p>
      </div>
      <p className="text-white/50 text-sm mt-2">
        {type === "COMMENT"
          ? "if the  user comment  on Your Post on the specific keyword this automations will trigger"
          : "if the user send the message to with the keyword this automations will trigger"}
      </p>
      <div className="flex gap-2 mt-5 flex-wrap">
        {keywords?.map((keyword) => (
          <div
            className="bg-gradient-to-br from-[#3352cc] to-[#1c2d70] flex item-center gap-x-2 capitalize text-white font-light py-1 px-2 rounded-full"
            key={keyword?.id}
          >
            <p>{keyword?.word}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActiveTrigger;
