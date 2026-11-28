"use client";

import { useEffect } from "react";
import { useProgress } from "@/store/progress";

export default function StoreHydrator() {
  useEffect(() => {
    useProgress.persist.rehydrate();
  }, []);

  return null;
}