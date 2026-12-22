import type { ReactNode } from "react";

export function LegalPage({
	title,
	updated,
	children,
}: {
	title: string;
	updated: string;
	children: ReactNode;
}) {
	return (
		<main
			style={{
				maxWidth: 760,
				margin: "0 auto",
				padding: "64px 24px 96px",
				lineHeight: 1.65,
			}}
		>
			<p
				style={{
					fontFamily: "var(--mono)",
					fontSize: 13,
					letterSpacing: "0.12em",
					textTransform: "uppercase",
					color: "var(--coral)",
					margin: "0 0 12px",
				}}
			>
				Ember · Patrick Forge
			</p>
			<h1 style={{ fontSize: 40, lineHeight: 1.1, margin: "0 0 8px" }}>
				{title}
			</h1>
			<p style={{ color: "var(--muted)", margin: "0 0 40px" }}>
				Last updated {updated}
			</p>
			<div className="ember-legal">{children}</div>
			<style>{`
				.ember-legal h2 { font-size: 22px; margin: 36px 0 10px; }
				.ember-legal p, .ember-legal li { color: var(--muted-strong, inherit); }
				.ember-legal a { color: var(--coral); text-decoration: underline; }
				.ember-legal ul { padding-left: 22px; }
			`}</style>
			<footer
				style={{
					marginTop: 64,
					paddingTop: 24,
					borderTop: "1px solid var(--line)",
					color: "var(--muted)",
					fontSize: 14,
				}}
			>
				Ember is a Patrick Forge project. Questions:{" "}
				<a
					href="mailto:help@patrickforge.dev"
					style={{ color: "var(--coral)", textDecoration: "underline" }}
				>
					help@patrickforge.dev
				</a>
			</footer>
		</main>
	);
}
