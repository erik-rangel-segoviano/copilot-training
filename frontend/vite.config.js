import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
var backendUrl = process.env.BACKEND_URL || "http://localhost:8000";
export default defineConfig({
    plugins: [react()],
    server: {
        proxy: {
            "/api": {
                target: backendUrl,
                changeOrigin: true,
                rewrite: function (path) { return path.replace(/^\/api/, ""); },
            },
        },
    },
});
