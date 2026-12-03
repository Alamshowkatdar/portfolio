/**
 * Prefer an explicit NEXT_PUBLIC_SITE_URL (custom domain), then fall back to
 * the production hostname Vercel injects at build time, then a local default.
 */
const vercelHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelHost ? `https://${vercelHost}` : "https://alam-showkat.vercel.app");

export const site = {
  name: "Alam Showkat",
  firstName: "Alam",
  initials: "AS",
  role: "Android & systems developer",
  headline: "I turn Android phones into tools they were never meant to be.",
  intro:
    "I build local-first software in Kotlin and Rust — gamepads, Bluetooth HID devices, QR file drops and offline billing systems. No cloud required, no account, no waiting.",
  githubUser: "Alamshowkatdar",
  github: "https://github.com/Alamshowkatdar",
  blog: "https://alamshowkatdar.github.io/lemoGamePad-ultimate/",
  email: null as string | null,
  url: siteUrl,
  principles: [
    {
      title: "Local-first by default",
      body: "Your data stays on your machine. Offline is the normal case, not an error state.",
    },
    {
      title: "One install, zero friction",
      body: "Scan a QR, open one APK, press a button. If setup needs a manual, it is not done.",
    },
    {
      title: "Small, sharp tools",
      body: "Kotlin for Android, Rust for the engine room, and no dependency I cannot explain.",
    },
  ],
} as const;

/**
 * Curated showcase. Descriptions are shortened from each repo's README so the
 * portfolio reads like a product, not a list of commit messages.
 * `featured` order is intentional; anything missing falls back to GitHub data.
 */
export const featured: {
  repo: string;
  blurb: string;
  tag: string;
  accent: string;
  wide?: boolean;
}[] = [
  {
    repo: "lemoGamePad-ultimate",
    blurb:
      "Turn an Android phone into a wireless gamepad for Windows and Linux. Wi-Fi, Bluetooth HID or USB, QR pairing, PC screen preview, up to 8 phones.",
    tag: "Flagship",
    accent: "#c6ff4a",
    wide: true,
  },
  {
    repo: "lemo-qrdrop",
    blurb:
      "Scan a QR code to move files between your PC and any nearby device. The phone needs no app — just a browser. Tauri 2, Rust, React.",
    tag: "Rust",
    accent: "#ffb86b",
  },
  {
    repo: "bluekit",
    blurb:
      "One phone becomes a Bluetooth keyboard, trackpad, gamepad and media remote. No companion app on the host device.",
    tag: "Bluetooth HID",
    accent: "#6ee7ff",
  },
  {
    repo: "MybillingApp-v2",
    blurb:
      "Offline-first GST billing, inventory and payroll for Android. Room database, on-device bill OCR, built for real factory floors.",
    tag: "Offline-first",
    accent: "#a78bfa",
  },
  {
    repo: "igi2-mobile",
    blurb:
      "Project I.G.I. 2 on Android in a single APK — a native Compose launcher with the engine embedded. Unofficial fan project.",
    tag: "Android",
    accent: "#ff7a90",
  },
  {
    repo: "bspwm",
    blurb:
      "A bspwm desktop for programming and local AI. Tokyo Night palette, GPU tooling and one install script.",
    tag: "Linux",
    accent: "#89e051",
  },
];
