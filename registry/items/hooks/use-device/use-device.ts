"use client";

import { useEffect, useState } from "react";

export type DeviceType = "mobile" | "tablet" | "desktop";
export type DeviceOS = "ios" | "android" | "windows" | "macos" | "linux" | "unknown";

export interface UseDeviceOptions {
  /** Breakpoint max-width for mobile in px (default: 767) */
  mobileBreakpoint?: number;
  /** Breakpoint max-width for tablet in px (default: 1024) */
  tabletBreakpoint?: number;
}

export interface DeviceState {
  type: DeviceType;
  os: DeviceOS;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isTouch: boolean;
  isPortrait: boolean;
  width: number;
  height: number;
  /** True after client-side hydration completes */
  isReady: boolean;
}

function detectOS(ua: string, platform: string, maxTouchPoints: number): DeviceOS {
  if (/android/i.test(ua)) return "android";
  if (/iPad|iPhone|iPod/.test(ua) || (platform === "MacIntel" && maxTouchPoints > 1)) {
    return "ios";
  }
  if (/Win/i.test(platform) || /Windows/i.test(ua)) return "windows";
  if (/Mac/i.test(platform) || /Macintosh/i.test(ua)) return "macos";
  if (/Linux/i.test(platform) || /Linux/i.test(ua)) return "linux";
  return "unknown";
}

export function useDevice({
  mobileBreakpoint = 767,
  tabletBreakpoint = 1024,
}: UseDeviceOptions = {}): DeviceState {
  const [device, setDevice] = useState<DeviceState>({
    type: "desktop",
    os: "unknown",
    isMobile: false,
    isTablet: false,
    isDesktop: true,
    isTouch: false,
    isPortrait: false,
    width: 1280,
    height: 800,
    isReady: false,
  });

  useEffect(() => {
    const updateDevice = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
      const os = detectOS(
        navigator.userAgent,
        navigator.platform ?? "",
        navigator.maxTouchPoints ?? 0,
      );

      let type: DeviceType = "desktop";
      if (width <= mobileBreakpoint) {
        type = "mobile";
      } else if (width <= tabletBreakpoint) {
        type = "tablet";
      }

      setDevice({
        type,
        os,
        isMobile: type === "mobile",
        isTablet: type === "tablet",
        isDesktop: type === "desktop",
        isTouch,
        isPortrait: height >= width,
        width,
        height,
        isReady: true,
      });
    };

    updateDevice();

    window.addEventListener("resize", updateDevice, { passive: true });
    window.addEventListener("orientationchange", updateDevice, {
      passive: true,
    });

    return () => {
      window.removeEventListener("resize", updateDevice);
      window.removeEventListener("orientationchange", updateDevice);
    };
  }, [mobileBreakpoint, tabletBreakpoint]);

  return device;
}
