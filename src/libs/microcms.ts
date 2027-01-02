import { getSecret } from "astro:env/server";
import { createClient } from "microcms-js-sdk";
import type { MicroCMSImage } from "microcms-js-sdk";

export type TagDetailType = Awaited<ReturnType<typeof getTags>>[number];
export type PostDetailType = Awaited<ReturnType<typeof getPostDetail>>;
export type AboutDetailType = Awaited<ReturnType<typeof getAbout>>;

export type PostType = {
	title: string;
	body: string;
	description: string;
	isTOC: boolean;
	tags: TagDetailType[];
	image?: MicroCMSImage;
};

export type TagType = {
	name: string;
};

export type AboutType = {
	description: string;
	image?: MicroCMSImage;
};

/*
 *  Initialize microCMS client.
 */
const getClient = () => createClient({
	serviceDomain: getSecret("SERVICE_DOMAIN") || "",
	apiKey: getSecret("API_KEY") || "",
});

/*
 * microCMS  domain logic.
 */
export const getAbout = async () => {
	return await getClient().getObject<AboutType>({
		endpoint: "about",
	});
};

export const getPosts = (filters?: string) =>
	getClient().getAllContents<PostType>({
		endpoint: "posts",
		queries: { filters },
	});

export const getTags = () => getClient().getAllContents<TagType>({ endpoint: "tags" });

export const getPostDetail = async ({
	contentId,
	draftKey,
}: { contentId: string; draftKey?: string }) => {
	return await getClient().getListDetail<PostType>({
		endpoint: "posts",
		contentId,
		queries: {
			draftKey: draftKey,
		},
	});
};
