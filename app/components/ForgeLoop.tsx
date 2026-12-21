/**
 * The Forge Loop: an idea enters, circles through Build and Learn
 * until it is strong enough to leave as something that succeeds.
 * Hand-drawn in spirit, outline-only, theme-aware via CSS variables.
 */
export function ForgeLoop() {
	return (
		<svg
			className="forge-loop-svg"
			viewBox="0 0 960 520"
			role="img"
			aria-label="Diagram: an idea enters a loop of building and learning, then exits to succeed"
		>
			<defs>
				<marker
					id="forge-loop-arrow"
					viewBox="0 0 10 10"
					refX="8"
					refY="5"
					markerWidth="7"
					markerHeight="7"
					orient="auto-start-reverse"
				>
					<path d="M 0 0 L 10 5 L 0 10 z" className="forge-loop-arrowhead" />
				</marker>
				<marker
					id="forge-loop-arrow-coral"
					viewBox="0 0 10 10"
					refX="8"
					refY="5"
					markerWidth="7"
					markerHeight="7"
					orient="auto-start-reverse"
				>
					<path d="M 0 0 L 10 5 L 0 10 z" className="forge-loop-arrowhead-coral" />
				</marker>
			</defs>

			{/* Idea, entering from the top left */}
			<g className="forge-loop-node forge-loop-node-idea">
				<circle cx="118" cy="72" r="7" />
				<text x="140" y="82">Idea</text>
			</g>
			<path
				className="forge-loop-path forge-loop-path-enter"
				d="M 118 96 C 118 196, 196 238, 296 252"
				markerEnd="url(#forge-loop-arrow)"
			/>

			{/* The loop itself: Build across the top, Learn underneath */}
			<path
				className="forge-loop-path forge-loop-path-loop"
				d="M 296 252 C 330 148, 470 104, 580 132 C 668 154, 706 214, 694 268"
				markerEnd="url(#forge-loop-arrow)"
			/>
			<path
				className="forge-loop-path forge-loop-path-loop"
				d="M 694 292 C 672 402, 520 448, 410 420 C 322 398, 282 330, 292 278"
				markerEnd="url(#forge-loop-arrow)"
			/>

			<g className="forge-loop-node forge-loop-node-build">
				<rect x="416" y="86" width="132" height="48" rx="24" />
				<text x="482" y="118" textAnchor="middle">Build</text>
			</g>
			<g className="forge-loop-node forge-loop-node-learn">
				<rect x="416" y="402" width="132" height="48" rx="24" />
				<text x="482" y="434" textAnchor="middle">Learn</text>
			</g>

			{/* Exit, bottom right, once it is ready */}
			<path
				className="forge-loop-path forge-loop-path-exit"
				d="M 700 300 C 764 340, 792 392, 796 452"
				markerEnd="url(#forge-loop-arrow-coral)"
			/>
			<g className="forge-loop-node forge-loop-node-succeed">
				<circle cx="800" cy="478" r="7" />
				<text x="822" y="488">Succeed</text>
			</g>

			<text className="forge-loop-caption" x="482" y="272" textAnchor="middle">
				repeat until it works
			</text>
		</svg>
	);
}
