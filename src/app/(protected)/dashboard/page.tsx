import { onBoardUser } from "@/actions/user";
import { redirect } from "next/navigation";
import React from "react";

async function page() {
  // wip : sever action to oboard User
  const user = await onBoardUser();
  // wip : 200 | 201

  if (user?.status === 200 || user?.status === 201) {
    return redirect(
      `dashboard/${user?.data?.firstname}${user?.data?.lastname}`
    );
  }
  return redirect("/sign-in");
}

export default page;
