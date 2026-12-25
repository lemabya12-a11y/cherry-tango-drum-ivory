import { createFileRoute } from "@tanstack/react-router";
import { MegaApp } from "@/components/mega/app";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <MegaApp />;
}
