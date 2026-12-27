"use client";

import { useEffect } from "react";
import Script from "next/script";
import initEffects from "@/lib/effects";

export default function Effects() {
  useEffect(() => {
    initEffects();
  }, []);

  return <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />;
}
