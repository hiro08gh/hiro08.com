import { getPosts } from "@/libs/microcms";
import type { APIRoute } from "astro";

export const GET: APIRoute = async ({ site }) => {
	const baseUrl = site!.origin;

	// 記事を取得
	const posts = await getPosts();

	// 静的ページ
	const staticPages = [
		{
			url: baseUrl,
			lastModified: new Date(),
			changeFrequency: "daily" as const,
			priority: 1,
		},
		{
			url: `${baseUrl}/posts`,
			lastModified: new Date(),
			changeFrequency: "daily" as const,
			priority: 0.8,
		},
	];

	// 動的ページ（記事）
	const postPages = posts.map((post) => ({
		url: `${baseUrl}/posts/${encodeURIComponent(post.id)}`,
		lastModified: new Date(post.updatedAt || post.publishedAt || new Date()),
		changeFrequency: "weekly" as const,
		priority: 0.6,
	}));

	const urls = [...staticPages, ...postPages].map(
		({ url, lastModified, changeFrequency, priority }) =>
			`<url><loc>${url}</loc><lastmod>${lastModified.toISOString()}</lastmod><changefreq>${changeFrequency}</changefreq><priority>${priority}</priority></url>`,
	);
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`,
		{ headers: { "Content-Type": "application/xml; charset=utf-8" } },
	);
};
