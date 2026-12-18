"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { migrateGuestRoadmap } from "@/lib/roadmaps/migrateGuestRoadmap";
import Toast from "@/components/ui/Toast";

export default function GuestRoadmapMigration({ initialIsMigrating = false }) {
  const [toast, setToast] = useState(null);
  const [isMigrating, setIsMigrating] = useState(initialIsMigrating);
  function clearMigrationCookie() {
    document.cookie =
      "roadmapMigrationPending=; path=/; max-age=0; SameSite=Lax";
  }

  const router = useRouter();

  useEffect(() => {
    const supabase = createClient();

    let migrationStarted = false;
    let migrationCompleted = false;
    let active = true;

    const channel = new BroadcastChannel("roadmap-sync");
    function broadcast(type) {
      if (active) {
        channel.postMessage({ type });
      }
    }

    channel.onmessage = (event) => {
      if (event.data?.type === "ROADMAP_MIGRATION_STARTED") {
        setIsMigrating(true);
      }

      if (event.data?.type === "ROADMAP_MIGRATED") {
        setIsMigrating(false);
        router.refresh();
      }

      if (event.data?.type === "ROADMAP_MIGRATION_FAILED") {
        setIsMigrating(false);
      }
    };

    async function migrate() {
      // No guest roadmap to migrate.
      if (!sessionStorage.getItem("pendingRoadmap")) {
        clearMigrationCookie();
        setIsMigrating(false);
        return;
      }

      try {
        const result = await migrateGuestRoadmap();

        if (!active) return;

        if (!result.success) {
          clearMigrationCookie();
          console.error("Guest roadmap migration failed:", result.error);

          setToast({
            message:
              "We couldn't save your roadmap. Your temporary data is safe.",
            type: "error",
          });
          setIsMigrating(false);
          broadcast("ROADMAP_MIGRATION_FAILED");
          return;
        }

        migrationCompleted = true;

        if (!result.migrated) {
          clearMigrationCookie();
          setIsMigrating(false);
          return;
        }

        if (result.migrated) {
          clearMigrationCookie();

          setToast({
            message: "Your roadmap has been saved successfully!",
            type: "success",
          });

          setIsMigrating(false);
          broadcast("ROADMAP_MIGRATED");
          router.refresh();
        }
      } catch (error) {
        clearMigrationCookie();
        console.error("Unexpected migration error:", error);
        setIsMigrating(false);
        broadcast("ROADMAP_MIGRATION_FAILED");
      } finally {
        migrationStarted = false;
      }
    }

    supabase.auth.getSession().then(({ data: { session }, error }) => {
      if (error) {
        console.error("Failed to check session:", error);
        return;
      }

      if (session) {
        migrate();
      }
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (session && !migrationCompleted) {
        setTimeout(migrate, 0);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
      channel.close();
    };
  }, [router]);
  return (
    <>
      <Toast toast={toast} onClose={() => setToast(null)} />

      {isMigrating && (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-background/90 px-6 backdrop-blur-sm">
          <div className="w-full max-w-md text-center">
            <div className="mx-auto  h-20 w-20 ">
              <img
                src="/roadmap-logo.png"
                alt="RoadmapAI"
                className="h-full w-full object-contain"
              />
            </div>

            <h2 className="text-2xl font-semibold text-foreground">
              Welcome to RoadmapAI!
            </h2>

            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              We're getting your account ready and saving your personalized
              roadmap. This should only take a moment.
            </p>

            <div className="mx-auto mt-8 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-[#33313F]">
              <div className="h-full w-1/3 animate-pulse rounded-full bg-accent" />
            </div>

            <p className="mt-4 text-xs text-muted-foreground">
              Saving your roadmap...
            </p>

            <p className="mt-6 text-xs text-muted-foreground">
              Please keep this tab open while we finish.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
