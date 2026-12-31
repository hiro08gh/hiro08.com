import type { APIRoute } from "astro";
import { getSecret } from "astro:env/server";
import { getPostDetail } from "@/libs/microcms";

export const prerender = false;

export const GET: APIRoute = async ({ url, cookies, redirect }) => {
	const contentId = url.searchParams.get("contentId");
	const draftKey = url.searchParams.get("draftKey");
	const secret = url.searchParams.get("secret");

	if (!contentId || !draftKey || !secret || secret !== getSecret("SECRET")) {
		return new Response("Invalid api preview", { status: 401 });
	}

	const post = await getPostDetail({ contentId, draftKey });
	cookies.set("draftKey", draftKey, {
		path: "/preview",
		httpOnly: true,
		secure: import.meta.env.PROD || url.protocol === "https:",
		sameSite: "lax",
	});

	return redirect(`/preview/${encodeURIComponent(post.id)}`);
};
