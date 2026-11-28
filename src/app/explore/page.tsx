import { Suspense } from "react";
import ExploreBoard from "./ExploreBoard";

export const metadata = { title: "Explore · Chennai field guide" };

export default function Page() {
  return (
    <Suspense fallback={<main className="flex-1" />}>
      <ExploreBoard />
    </Suspense>
  );
}
