/**
 * The Forge Loop: an idea enters a circle of Build and Learn.
 * It leaves one of two ways — it succeeds, or it is deferred with
 * the knowledge banked for whatever comes next.
 *
 * Basic shapes on a grid: one circle, straight connectors, nodes
 * aligned on shared axes. The styling carries the forge: a heat
 * core at the center, sparks rising off the loop, and an ember
 * travelling the circle the way work travels the process.
 *
 * Geometry: circle center (600, 320), radius 210. Build sits on
 * top of the circle, Learn underneath, Idea enters straight from
 * the left, and the two exits leave at matching angles to the
 * right, aligned on the same vertical grid line.
 */
export function ForgeLoop() {
	return (
		<svg
			className="forge-loop-svg"
			viewBox="0 0 1200 640"
			role="img"
			aria-label="Diagram: an idea enters a loop of building and learning, then exits either to succeed or deferred, with the knowledge banked"
		>
			<defs>
				<marker
					id="forge-loop-arrow"
					viewBox="0 0 10 10"
					refX="8"
					refY="5"
					markerWidth="6"
					markerHeight="6"
					orient="auto-start-reverse"
				>
					<path d="M 0 0 L 10 5 L 0 10 z" className="forge-loop-arrowhead" />
				</marker>
				<marker
					id="forge-loop-arrow-acid"
					viewBox="0 0 10 10"
					refX="8"
					refY="5"
					markerWidth="6"
					markerHeight="6"
					orient="auto-start-reverse"
				>
					<path d="M 0 0 L 10 5 L 0 10 z" className="forge-loop-arrowhead-acid" />
				</marker>
				<marker
					id="forge-loop-arrow-coral"
					viewBox="0 0 10 10"
					refX="8"
					refY="5"
					markerWidth="6"
					markerHeight="6"
					orient="auto-start-reverse"
				>
					<path d="M 0 0 L 10 5 L 0 10 z" className="forge-loop-arrowhead-coral" />
				</marker>
				<radialGradient id="forge-loop-heat">
					<stop offset="0%" className="forge-loop-heat-core" />
					<stop offset="55%" className="forge-loop-heat-mid" />
					<stop offset="100%" className="forge-loop-heat-edge" />
				</radialGradient>
			</defs>

			{/* Heat core: the forge fire the loop turns around */}
			<circle className="forge-loop-heat" cx="600" cy="320" r="190" fill="url(#forge-loop-heat)" />

			{/* Sparks rising off the loop */}
			<g className="forge-loop-sparks" aria-hidden="true">
				<circle className="forge-loop-spark forge-loop-spark-a" cx="512" cy="196" r="5" />
				<circle className="forge-loop-spark forge-loop-spark-b" cx="600" cy="158" r="4" />
				<circle className="forge-loop-spark forge-loop-spark-c" cx="692" cy="202" r="4.5" />
				<circle className="forge-loop-spark forge-loop-spark-d" cx="556" cy="140" r="3.5" />
				<circle className="forge-loop-spark forge-loop-spark-e" cx="652" cy="132" r="3.5" />
				<circle className="forge-loop-spark forge-loop-spark-f" cx="468" cy="252" r="3" />
				<circle className="forge-loop-spark forge-loop-spark-g" cx="736" cy="268" r="3.5" />
				<circle className="forge-loop-spark forge-loop-spark-h" cx="572" cy="236" r="2.5" />
				<circle className="forge-loop-spark forge-loop-spark-i" cx="636" cy="210" r="3" />
			</g>

			{/* Idea, entering straight from the left */}
			<ellipse className="forge-loop-underglow forge-loop-underglow-idea" cx="120" cy="356" rx="64" ry="18" />
			<g className="forge-loop-node forge-loop-node-idea">
				<circle className="forge-loop-node-ring" cx="120" cy="320" r="26" />
				<circle className="forge-loop-node-dot" cx="120" cy="320" r="7" />
				<text x="120" y="252" textAnchor="middle">Idea</text>
				<text className="forge-loop-node-sub" x="120" y="402" textAnchor="middle">
					where it starts
				</text>
			</g>
			<path
				className="forge-loop-path forge-loop-path-enter"
				d="M 162 320 L 372 320"
				markerEnd="url(#forge-loop-arrow-acid)"
			/>

			{/* The loop: two semicircular arcs of one circle.
			    Right arc runs Build -> Learn, left arc Learn -> Build. */}
			<path
				className="forge-loop-path forge-loop-path-loop forge-loop-arc-right"
				d="M 600 110 A 210 210 0 0 1 600 530"
				markerEnd="url(#forge-loop-arrow)"
			/>
			<path
				className="forge-loop-path forge-loop-path-loop forge-loop-arc-left"
				d="M 600 530 A 210 210 0 0 1 600 110"
				markerEnd="url(#forge-loop-arrow)"
			/>

			{/* An ember travelling the loop */}
			<circle className="forge-loop-ember" r="7" aria-hidden="true">
				<animateMotion
					dur="7s"
					repeatCount="indefinite"
					path="M 600 110 A 210 210 0 0 1 600 530 A 210 210 0 0 1 600 110"
				/>
			</circle>

			<ellipse className="forge-loop-underglow forge-loop-underglow-build" cx="600" cy="152" rx="128" ry="26" />
			<g className="forge-loop-node forge-loop-node-build">
				<rect x="508" y="76" width="184" height="68" rx="34" />
				<text x="600" y="122" textAnchor="middle">Build</text>
			</g>
			<ellipse className="forge-loop-underglow forge-loop-underglow-learn" cx="600" cy="572" rx="128" ry="26" />
			<g className="forge-loop-node forge-loop-node-learn">
				<rect x="508" y="496" width="184" height="68" rx="34" />
				<text x="600" y="542" textAnchor="middle">Learn</text>
			</g>

			<text className="forge-loop-caption" x="600" y="312" textAnchor="middle">
				repeat until
			</text>
			<text className="forge-loop-caption forge-loop-caption-strong" x="600" y="344" textAnchor="middle">
				it works
			</text>

			{/* Two exits at matching angles, nodes aligned at x=1080 */}
			<path
				className="forge-loop-path forge-loop-path-exit"
				d="M 748 172 L 1036 150"
				markerEnd="url(#forge-loop-arrow-coral)"
			/>
			<ellipse className="forge-loop-underglow forge-loop-underglow-succeed" cx="1080" cy="184" rx="64" ry="18" />
			<g className="forge-loop-node forge-loop-node-succeed">
				<circle className="forge-loop-node-ring" cx="1080" cy="148" r="26" />
				<circle className="forge-loop-node-dot" cx="1080" cy="148" r="8" />
				<text x="1080" y="88" textAnchor="middle">Succeed</text>
				<text className="forge-loop-node-sub" x="1080" y="218" textAnchor="middle">
					ready for people
				</text>
			</g>

			<path
				className="forge-loop-path forge-loop-path-deferred"
				d="M 748 468 L 1036 490"
				markerEnd="url(#forge-loop-arrow)"
			/>
			<ellipse className="forge-loop-underglow forge-loop-underglow-deferred" cx="1080" cy="528" rx="64" ry="18" />
			<g className="forge-loop-node forge-loop-node-deferred">
				<circle className="forge-loop-node-ring" cx="1080" cy="492" r="26" />
				<circle className="forge-loop-node-dot" cx="1080" cy="492" r="7" />
				<text x="1080" y="432" textAnchor="middle">Deferred</text>
				<text className="forge-loop-node-sub" x="1080" y="562" textAnchor="middle">
					knowledge banked
				</text>
			</g>
		</svg>
	);
}
