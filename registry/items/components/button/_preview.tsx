"use client";

import { ArrowRightIcon } from "lucide-react";

import { Button } from "./button";

export function Preview() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button shape="chamfer">
        Chamfer <ArrowRightIcon />
      </Button>
      <Button shape="squircle" variant="secondary">
        Squircle
      </Button>
      <Button shape="square" variant="outline">
        Square
      </Button>
      <Button shape="pill" variant="destructive">
        Pill
      </Button>
    </div>
  );
}
