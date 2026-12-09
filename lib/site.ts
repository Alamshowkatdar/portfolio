/**
 * The canonical production URL. Override with NEXT_PUBLIC_SITE_URL when a
 * custom domain is added; otherwise the Vercel domain is the source of truth.
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://alam-showkat.vercel.app";

export const site = {
  name: "Alam Showkat",
  firstName: "Alam",
  initials: "AS",
  handle: "Alamshowkatdar",
  role: "Android & systems developer",
  headline: "I turn Android phones into tools they were never meant to be.",
  intro:
    "I build local-first software in Kotlin and Rust — gamepads, Bluetooth HID devices, QR file drops and offline billing. No cloud, no account, no waiting.",
  about:
    "Alam Showkat (also known as Alamshowkatdar) is an Android and systems developer who builds local-first, open-source software. He focuses on Kotlin and Rust projects that make devices work together without cloud accounts, including lemoGamePad ultimate, lemo-qrdrop, BlueKit, and offline billing apps.",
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
  faqs: [
    {
      question: "Who is Alam Showkat?",
      answer:
        "Alam Showkat is an Android and systems developer who builds local-first, open-source software. He is known for projects like lemoGamePad ultimate, lemo-qrdrop, BlueKit, and MyBillingApp.",
    },
    {
      question: "What does Alam Showkat build?",
      answer:
        "He builds practical tools in Kotlin and Rust, especially Android apps and systems software that work offline or over local connections. His projects include Android-to-PC gamepads, Bluetooth HID utilities, QR-based file transfer, and offline GST billing.",
    },
    {
      question: "What is lemoGamePad ultimate?",
      answer:
        "lemoGamePad ultimate is an open-source project by Alam Showkat that turns an Android phone into a wireless gamepad for Windows and Linux PCs. It supports Wi-Fi, Bluetooth HID/PAN, USB, QR pairing, and up to 8 phones.",
    },
    {
      question: "Where can I find Alam Showkat's projects?",
      answer:
        "You can find his projects on GitHub at github.com/Alamshowkatdar and on his portfolio at alam-showkat.vercel.app. The lemoGamePad ultimate project site is at alamshowkatdar.github.io/lemoGamePad-ultimate/.",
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
];
