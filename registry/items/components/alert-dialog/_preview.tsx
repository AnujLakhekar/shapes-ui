"use client";

import { AlertTriangleIcon } from "lucide-react";

import { Button } from "../button/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
  type AlertDialogShapeTypes,
} from "./alert-dialog";

const SHAPES: AlertDialogShapeTypes[] = ["chamfer", "squircle", "square"];

export function Preview() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {SHAPES.map((shape) => (
        <AlertDialog key={shape}>
          <AlertDialogTrigger
            render={
              <Button variant="outline" shape={shape}>
                {shape}
              </Button>
            }
          />
          <AlertDialogContent shape={shape}>
            <AlertDialogHeader>
              <AlertDialogMedia>
                <AlertTriangleIcon />
              </AlertDialogMedia>
              <AlertDialogTitle>Delete Project?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. All generated assets and deployment records will be
                permanently removed.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      ))}
    </div>
  );
}
