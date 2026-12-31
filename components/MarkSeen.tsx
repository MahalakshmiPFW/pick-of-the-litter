"use client";

import { useEffect } from "react";
import { useStore } from "@/lib/store";

export function MarkSeen() {
  const { ready, markSeen } = useStore();
  useEffect(() => {
    if (ready) markSeen();
  }, [ready, markSeen]);
  return null;
}