"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLoaderGate } from "./LoaderGateProvider";
import { brandName } from "@/helper/dekoBrand";

const SPLIT_DURATION_MS = 700;
const LOADER_DISPLAY_MS = 1000;
const LOADER_BG = "#4f584f";
const LOADING_LOGO = "/logo/anna-events-loading.svg";

export default function FirstVisitLoader() {
  const { contentVisible, markLoaderComplete } = useLoaderGate();
  const isVisible = !contentVisible;

  const [logoReady, setLogoReady] = useState(false);
  const [isSplitting, setIsSplitting] = useState(false);
  const previousOverflow = useRef("");
  const splitStartedRef = useRef(false);
  const completionRef = useRef(false);

  useEffect(() => {
    if (!isVisible || !logoReady || splitStartedRef.current) {
      return;
    }
    const timer = window.setTimeout(() => {
      splitStartedRef.current = true;
      setIsSplitting(true);
    }, LOADER_DISPLAY_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isVisible, logoReady]);

  useEffect(() => {
    if (!isVisible) {
      return;
    }

    previousOverflow.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow.current;
    };
  }, [isVisible]);

  function handleSplitPanelTransitionEnd(
    e: React.TransitionEvent<HTMLDivElement>,
  ) {
    if (e.propertyName !== "transform") {
      return;
    }
    if (!isSplitting || completionRef.current) {
      return;
    }
    completionRef.current = true;
    markLoaderComplete();
  }

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-1000"
      data-first-visit-loader
      aria-hidden
    >
      <div
        className="absolute inset-y-0 left-0 w-1/2 will-change-transform"
        style={{
          backgroundColor: LOADER_BG,
          transition: `transform ${SPLIT_DURATION_MS}ms ease-in-out`,
          transform: isSplitting ? "translateX(-100%)" : "translateX(0)",
        }}
        onTransitionEnd={handleSplitPanelTransitionEnd}
      />
      <div
        className="absolute inset-y-0 right-0 w-1/2 will-change-transform"
        style={{
          backgroundColor: LOADER_BG,
          transition: `transform ${SPLIT_DURATION_MS}ms ease-in-out`,
          transform: isSplitting ? "translateX(100%)" : "translateX(0)",
        }}
      />
      <div
        className="absolute inset-0 flex items-center justify-center px-6 will-change-opacity"
        style={{
          backgroundColor: LOADER_BG,
          transition: `opacity ${Math.min(500, SPLIT_DURATION_MS)}ms ease`,
          opacity: isSplitting ? 0 : 1,
        }}
      >
        <Image
          src={LOADING_LOGO}
          alt={brandName}
          width={150}
          height={150}
          priority
          unoptimized
          className="size-28 rounded-full sm:size-36"
          onLoad={() => setLogoReady(true)}
          onError={() => setLogoReady(true)}
        />
      </div>
    </div>
  );
}
