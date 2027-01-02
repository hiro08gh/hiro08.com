import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { defineConfig } from "astro/config";

export default defineConfig({
	site: "https://hiro08.com",
	output: "static",
	adapter: cloudflare({ imageService: "compile", prerenderEnvironment: "node" }),
	integrations: [react()],
});
