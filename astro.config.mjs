import node from "@astrojs/node";
import react from "@astrojs/react";
import { defineConfig } from "astro/config";

export default defineConfig({
	site: "https://hiro08.com",
	output: "static",
	adapter: node({ mode: "standalone" }),
	integrations: [react()],
});
