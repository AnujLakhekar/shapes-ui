"use client";

import { useDevice } from "./use-device";

export function Preview() {
  const { type, os, isTouch, isPortrait, width, height, isReady } = useDevice();

  if (!isReady) {
    return (
      <div className="rounded-lg border bg-card p-4 text-sm text-muted-foreground">
        Detecting device...
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 rounded-lg border bg-card p-4 text-sm text-card-foreground shadow-sm sm:grid-cols-4">
      <div>
        <span className="block text-xs text-muted-foreground">Device</span>
        <span className="font-medium capitalize">{type}</span>
      </div>
      <div>
        <span className="block text-xs text-muted-foreground">OS</span>
        <span className="font-medium uppercase">{os}</span>
      </div>
      <div>
        <span className="block text-xs text-muted-foreground">Input</span>
        <span className="font-medium">{isTouch ? "Touch" : "Pointer"}</span>
      </div>
      <div>
        <span className="block text-xs text-muted-foreground">Viewport</span>
        <span className="font-mono font-medium">
          {width}×{height} ({isPortrait ? "Portrait" : "Landscape"})
        </span>
      </div>
    </div>
  );
}
