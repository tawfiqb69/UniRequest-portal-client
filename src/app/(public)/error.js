"use client";

import { useEffect } from "react";
import ErrorView from "@/components/error-view";

export default function Error({ error, reset }) {
  // Keep the real error in the browser console for debugging only
  useEffect(() => {
    console.error(error);
  }, [error]);

  return <ErrorView reset={reset} />;
}