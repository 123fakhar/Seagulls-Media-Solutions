import { notFound } from "next/navigation";
import { DevPreviewClient } from "./DevPreviewClient";

/** Dev-only 3D scene test route — hidden in production builds. */
export default function DevPreviewPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return <DevPreviewClient />;
}
