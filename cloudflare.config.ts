import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "hiro08-com",
		compatibilityDate: "2026-12-01",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "@astrojs/cloudflare/entrypoints/server",
		env: {
			ASSETS: bindings.assets(),
			SERVICE_DOMAIN: bindings.secret(),
			API_KEY: bindings.secret(),
			SECRET: bindings.secret(),
		},
	},
});
