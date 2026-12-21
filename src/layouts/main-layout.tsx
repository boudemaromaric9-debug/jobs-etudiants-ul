import { useLandingMotion } from "@/hooks/use-landing-motion";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function MainLayout({ children }: { children: ReactNode }) {
  const mainRef = useLandingMotion();
  return <div className="landing-theme min-h-screen bg-background text-foreground"><SiteHeader /><main ref={mainRef}>{children}</main><SiteFooter /></div>;
}

