import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "devjobs-frontend",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-11",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      API: bindings.worker({ worker: "devjobs-api" }),
      VINEXT_KV_CACHE: bindings.kv({ id: "d8169d9f2ce94e59a5b72bd23256c9b2" }),
      API_URL: bindings.text("https://devjobs-api.eyadabdou862.workers.dev"),
      NEXT_PUBLIC_API_URL: bindings.text("https://devjobs-api.eyadabdou862.workers.dev"),
      AUTH_COOKIE_NAME: bindings.text("devjobs_token"),
    },
  }),
});
