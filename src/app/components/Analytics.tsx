"use client";

import { useEffect } from "react";
import { get_analytics } from "@/services/firebase/client";

export default function Analytics() {
  useEffect(() => {
    void get_analytics();
  }, []);

  return null;
}


