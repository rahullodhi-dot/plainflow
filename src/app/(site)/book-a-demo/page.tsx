import { redirect } from "next/navigation";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Book a Demo — Plainflow",
  description: "Schedule a 30-minute Plainflow intro call with Naveen Agnihotri.",
};

export default function BookDemoPage() {
  redirect(siteConfig.calendlyUrl);
}
