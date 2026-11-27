"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { migrateGuestRoadmap } from "@/lib/roadmaps/migrateGuestRoadmap";
import Toast from "@/components/ui/Toast";

export default function GuestRoadmapMigration() {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const supabase = createClient();

    let migrationStarted = false;
    let migrationCompleted = false;
    let active = true;

    async function migrate() {
      if (migrationStarted || migrationCompleted) return;

      migrationStarted = true;

      try {
        const result = await migrateGuestRoadmap();

        if (!active) return;

        if (!result.success) {
          console.error("Guest roadmap migration failed:", result.error);

          setToast({
            message:
              "We couldn't save your roadmap. Your temporary data is safe.",
            type: "error",
          });

          return;
        }

        migrationCompleted = true;

        if (result.migrated) {
          setToast({
            message: "Your roadmap has been saved successfully!",
            type: "success",
          });
        }
      } catch (error) {
        console.error("Unexpected migration error:", error);
      } finally {
        migrationStarted = false;
      }
    }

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
    };
  }, []);

  return <Toast toast={toast} onClose={() => setToast(null)} />;
}
