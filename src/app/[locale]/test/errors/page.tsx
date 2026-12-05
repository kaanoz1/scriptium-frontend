import { Metadata } from "next";
import { notFound } from "next/navigation";
import { EnvGuard } from "@/util/EnvGuard";
import Client from "./client";

export const metadata: Metadata = {
  title: "Error Gallery",
  robots: { index: false, follow: false },
};

export default function Page() {
  if (!EnvGuard.isDevelopment) notFound();

  return <Client />;
}
