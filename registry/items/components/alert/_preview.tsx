"use client";

import { Terminal } from "lucide-react";

import Alert from "./alert.tsx";

export function Preview() {
  return (
    <div className="flex flex-col gap-3">
      <Alert.Root shape="chamfer">
        <Terminal />
        <Alert.Title>REGISTRY READY</Alert.Title>
        <Alert.Description>
          Geometric clip-path primitives installed via shadcn CLI.
        </Alert.Description>
      </Alert.Root>

      <Alert.Root shape="ticket" variant="destructive">
        <Alert.Title>BUILD WARNING</Alert.Title>
        <Alert.Description>
          Clipped corners disable outer CSS borders automatically.
        </Alert.Description>
      </Alert.Root>
    </div>
  );
}
