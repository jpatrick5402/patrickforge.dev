/**
 * The Forge Loop: an idea enters a circle of Build and Learn.
 * It leaves one of two ways — it succeeds, or it is deferred with
 * the knowledge banked for whatever comes next. Basic shapes on a
 * grid: one circle, straight connectors, outline-only, theme-aware
 * via CSS variables.
 *
 * Geometry: circle center (470, 280), radius 170. Build sits on
 * top of the circle, Learn underneath, Idea enters straight from
 * the left, and the two exits leave at matching angles to the
 * right, aligned on the same vertical grid line.
 */
export function ForgeLoop() {
	return (
		<svg
			className="forge-loop-svg"
			viewBox="0 0 960 560"
			role="img"
			aria-label="Diagram: an idea enters a loop of building and learning, then exits either to succeed or deferred, with the knowledge banked"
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

			{/* Idea, entering straight from the left */}
			<g className="forge-loop-node forge-loop-node-idea">
				<circle cx="72" cy="280" r="7" />
				<text x="72" y="238" textAnchor="middle">Idea</text>
			</g>
			<path
				className="forge-loop-path forge-loop-path-enter"
				d="M 92 280 L 288 280"
				markerEnd="url(#forge-loop-arrow)"
			/>

			{/* The loop: two semicircular arcs of one circle.
			    Right arc runs Build -> Learn, left arc Learn -> Build. */}
			<path
				className="forge-loop-path forge-loop-path-loop"
				d="M 470 110 A 170 170 0 0 1 470 450"
				markerEnd="url(#forge-loop-arrow)"
			/>
			<path
				className="forge-loop-path forge-loop-path-loop"
				d="M 470 450 A 170 170 0 0 1 470 110"
				markerEnd="url(#forge-loop-arrow)"
			/>

			<g className="forge-loop-node forge-loop-node-build">
				<rect x="404" y="86" width="132" height="48" rx="24" />
				<text x="470" y="118" textAnchor="middle">Build</text>
			</g>
			<g className="forge-loop-node forge-loop-node-learn">
				<rect x="404" y="426" width="132" height="48" rx="24" />
				<text x="470" y="458" textAnchor="middle">Learn</text>
			</g>

			{/* Two exits at matching angles, dots aligned at x=812 */}
			<path
				className="forge-loop-path forge-loop-path-exit"
				d="M 590 160 L 792 120"
				markerEnd="url(#forge-loop-arrow-coral)"
			/>
			<g className="forge-loop-node forge-loop-node-succeed">
				<circle cx="812" cy="116" r="7" />
				<text x="812" y="82" textAnchor="middle">Succeed</text>
			</g>

			<path
				className="forge-loop-path forge-loop-path-deferred"
				d="M 590 400 L 792 440"
				markerEnd="url(#forge-loop-arrow)"
			/>
			<g className="forge-loop-node forge-loop-node-deferred">
				<circle cx="812" cy="444" r="7" />
				<text x="812" y="490" textAnchor="middle">Deferred</text>
				<text className="forge-loop-node-sub" x="812" y="522" textAnchor="middle">
					knowledge banked
				</text>
			</g>

			<text className="forge-loop-caption" x="470" y="288" textAnchor="middle">
				repeat until it works
			</text>
		</svg>
	);
}
