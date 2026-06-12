import { ReactNode } from "react";
import { DriverRouteGuard } from "@/components/auth/route-guards";

export default function DriverLayout({ children }: { children: ReactNode }) {
  return <DriverRouteGuard>{children}</DriverRouteGuard>;
}
