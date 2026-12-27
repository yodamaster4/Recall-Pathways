import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

/** GitHub Pages project site: https://yodamaster4.github.io/Recall-Pathways/ */
const BASE = "/Recall-Pathways/";

export default defineConfig({
  base: BASE,
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: false,
      includeAssets: [
        "apple-touch-icon.png",
        "favicon-32.png",
        "favicon.svg",
        "icons/icon-192.png",
        "icons/icon-512.png",
        "icons/icon-512-maskable.png",
      ],
      manifest: {
        id: BASE,
        name: "RecallPath",
        short_name: "RecallPath",
        description: "Read it. Recall it. Keep it.",
        theme_color: "#1d6b63",
        background_color: "#f3efe6",
        display: "standalone",
        orientation: "portrait",
        start_url: BASE,
        scope: BASE,
        lang: "en",
        icons: [
          {
            src: `${BASE}icons/icon-192.png`,
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: `${BASE}icons/icon-512.png`,
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: `${BASE}icons/icon-512-maskable.png`,
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,webmanifest,woff2}"],
        navigateFallback: `${BASE}index.html`,
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === "navigate",
            handler: "NetworkFirst",
            options: {
              cacheName: "recallpath-pages",
              networkTimeoutSeconds: 3,
              expiration: {
                maxEntries: 8,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
            },
          },
          {
            urlPattern: ({ request, sameOrigin }) =>
              sameOrigin &&
              (request.destination === "script" ||
                request.destination === "style" ||
                request.destination === "worker"),
            handler: "StaleWhileRevalidate",
            options: {
              cacheName: "recallpath-assets",
              expiration: {
                maxEntries: 64,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
            },
          },
          {
            urlPattern: ({ request, sameOrigin }) =>
              sameOrigin &&
              (request.destination === "image" || request.destination === "font"),
            handler: "CacheFirst",
            options: {
              cacheName: "recallpath-static",
              expiration: {
                maxEntries: 32,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
            },
          },
        ],
      },
    }),
  ],
});
