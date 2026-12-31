import ReactMarkdown from "react-markdown";
import { parser } from "rich-editor-to-markdown-parser";

export function Intro({ description }: { description: string }) {
	return (
		<ReactMarkdown
			components={{
				a(props) {
					const { node, ...rest } = props;
					return (
						<a href={rest.href} target="_blank" rel="noreferrer">
							{rest.children}
						</a>
					);
				},
			}}
		>
			{parser(description)}
		</ReactMarkdown>
	);
}
