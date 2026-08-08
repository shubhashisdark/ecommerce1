import { init, getClient } from "@shubhashis9556/growthcloud-sdk";

const publicKey = import.meta.env.VITE_GROWTHCLOUD_PUBLIC_KEY;

let ready = false;

/**
 * Call once at app startup (main.jsx).
 * Paste your gc_pub_… key into .env as VITE_GROWTHCLOUD_PUBLIC_KEY
 */
export function initGrowthCloud() {
  if (ready) return getClient();

  if (!publicKey || publicKey.includes("YOUR_PUBLIC_KEY")) {
    console.warn(
      "[GrowthCloud] Missing VITE_GROWTHCLOUD_PUBLIC_KEY in .env — tracking disabled until you add your gc_pub_… key."
    );
    return null;
  }

  init({
    publicKey,
    baseUrl: import.meta.env.VITE_GROWTHCLOUD_BASE_URL || "https://growth-cloud.onrender.com",
    autoCaptureForms: true,
    debug: import.meta.env.DEV,
  });

  ready = true;
  return getClient();
}

export function growthcloud() {
  if (!ready) return null;
  try {
    return getClient();
  } catch {
    return null;
  }
}
