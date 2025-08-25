import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";

type Props = {
  children: React.ReactNode;
  type: "BUTTON" | "LINK";
  href?: string;
  className?: string;
};

const GradientButton = (props: Props) => {
  const gradient =
    "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl p-[2px]";
  switch (props.type) {
    case "BUTTON":
      return (
        <div className={gradient}>
          <Button className={cn(props.className, "rounded-xl")}>
            {props.children}
          </Button>
        </div>
      );
    case "LINK":
      return (
        <div className={gradient}>
          <Link
            href={props.href!}
            className={cn(props.className, "rounded-xl")}
          >
            {props.children}
          </Link>
        </div>
      );
    default:
      return null;
  }
};

export default GradientButton;
