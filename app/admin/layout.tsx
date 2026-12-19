import Admin from "@/route/Admin";
import React from "react";

function adminLayout({ children }: { children: React.ReactNode }) {
  return <Admin>{children}</Admin>;
}

export default adminLayout;
