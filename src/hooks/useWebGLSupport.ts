"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

let cachedSupport: boolean | null = null;

function getClientSnapshot(): boolean {
  if (cachedSupport !== null) return cachedSupport;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    cachedSupport = Boolean(gl);
  } catch {
    cachedSupport = false;
  }
  return cachedSupport;
}

export function useWebGLSupport(): boolean {
  return useSyncExternalStore(noopSubscribe, getClientSnapshot, () => true);
}
