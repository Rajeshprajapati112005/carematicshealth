"use client";
import { useEffect } from "react";
import initPage from "@/lib/initPage";

export default function PageEffects() {
  useEffect(() => { initPage(); }, []);
  return null;
}
