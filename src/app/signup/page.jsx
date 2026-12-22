import { Suspense } from "react";
import SignupPage from "@/components/auth/SignupPage";

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <SignupPage />
    </Suspense>
  );
}
