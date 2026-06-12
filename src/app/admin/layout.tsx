import { ReactNode } from "react";
import { AdminRouteGuard } from "@/components/auth/route-guards";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <AdminRouteGuard>{children}</AdminRouteGuard>;
}
