import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

const port = Number(process.env.PORT || 5173);
const basePath = "/";

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${port}"`);
}

export default defineConfig(({ mode }) => {
  const { PORTFOLIO_API_ORIGIN } = loadEnv(
    mode,
    import.meta.dirname,
    "PORTFOLIO_",
  );
  const apiProxy = {
    "/api": {
      target: PORTFOLIO_API_ORIGIN || "http://localhost:5000",
      changeOrigin: true,
    },
  };

  return {
    base: basePath,
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "src"),
        "@assets": path.resolve(
          import.meta.dirname,
          "..",
          "..",
          "attached_assets",
        ),
      },
      dedupe: ["react", "react-dom"],
    },
    root: path.resolve(import.meta.dirname),
    build: {
      outDir: path.resolve(import.meta.dirname, "dist/public"),
      emptyOutDir: true,
    },
    server: {
      port,
      strictPort: true,
      host: "0.0.0.0",
      fs: {
        strict: true,
      },
      proxy: apiProxy,
    },
    preview: {
      port,
      host: "0.0.0.0",
      proxy: apiProxy,
    },
  };
});
