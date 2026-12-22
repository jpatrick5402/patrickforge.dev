"use client";

import { useEffect, useRef } from "react";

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
	const svgRef = useRef<SVGSVGElement>(null);

	// One clock drives the ember and every highlight, so a piece
	// lights exactly when the ember reaches it — no drift between
	// separate CSS/SMIL animation timelines.
	useEffect(() => {
		const svg = svgRef.current;
		if (!svg) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const ember = svg.querySelector<SVGCircleElement>(".forge-loop-ember");
		const pieces = Array.from(
			svg.querySelectorAll<SVGElement>("[data-contact-angle]"),
		).map((el) => ({
			el,
			angle: Number(el.dataset.contactAngle),
			underglow: el.classList.contains("forge-loop-underglow"),
		}));
		const arcRight = svg.querySelector<SVGPathElement>(".forge-loop-arc-right");
		const arcLeft = svg.querySelector<SVGPathElement>(".forge-loop-arc-left");
		const LAP_MS = 11000;
		const CONTACT_DEG = 20;
		let frame = 0;
		const start = performance.now();
		const tick = (now: number) => {
			const lap = ((now - start) % LAP_MS) / LAP_MS;
			const angle = -90 + lap * 360;
			const rad = (angle * Math.PI) / 180;
			if (ember) {
				ember.setAttribute("cx", String(600 + 210 * Math.cos(rad)));
				ember.setAttribute("cy", String(320 + 210 * Math.sin(rad)));
			}
			for (const piece of pieces) {
				let diff = Math.abs(angle - piece.angle) % 360;
				if (diff > 180) diff = 360 - diff;
				const t = Math.max(0, 1 - diff / CONTACT_DEG);
				const glow = t * t;
				if (piece.underglow) {
					piece.el.style.opacity = String(glow * 0.45);
					piece.el.style.transform = `scale(${0.9 + glow * 0.18})`;
				} else {
					piece.el.style.filter =
						glow > 0.01
							? `drop-shadow(0 0 ${glow * 13}px var(--node-glow)) drop-shadow(0 ${glow * 9}px ${glow * 16}px var(--node-glow))`
							: "";
					piece.el.style.transform = `scale(${1 + glow * 0.028})`;
				}
			}
			const rightness = Math.max(0, Math.cos(rad));
			if (arcRight)
				arcRight.style.stroke = `color-mix(in srgb, var(--acid) ${Math.round(rightness * 70)}%, var(--on-dark))`;
			if (arcLeft)
				arcLeft.style.stroke = `color-mix(in srgb, var(--acid) ${Math.round((1 - rightness) * 70)}%, var(--on-dark))`;
			frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, []);

	return (
		<svg
			ref={svgRef}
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
			<ellipse className="forge-loop-underglow forge-loop-underglow-idea" data-contact-angle="180" cx="120" cy="356" rx="64" ry="18" />
			<g className="forge-loop-node forge-loop-node-idea" data-contact-angle="180">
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
			<circle className="forge-loop-ember" cx="600" cy="110" r="7" aria-hidden="true" />

			<ellipse className="forge-loop-underglow forge-loop-underglow-build" data-contact-angle="-90" cx="600" cy="152" rx="128" ry="26" />
			<g className="forge-loop-node forge-loop-node-build" data-contact-angle="-90">
				<rect x="508" y="76" width="184" height="68" rx="34" />
				<text x="600" y="122" textAnchor="middle">Build</text>
			</g>
			<ellipse className="forge-loop-underglow forge-loop-underglow-learn" data-contact-angle="90" cx="600" cy="572" rx="128" ry="26" />
			<g className="forge-loop-node forge-loop-node-learn" data-contact-angle="90">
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
			<ellipse className="forge-loop-underglow forge-loop-underglow-succeed" data-contact-angle="-45" cx="1080" cy="184" rx="64" ry="18" />
			<g className="forge-loop-node forge-loop-node-succeed" data-contact-angle="-45">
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
			<ellipse className="forge-loop-underglow forge-loop-underglow-deferred" data-contact-angle="45" cx="1080" cy="528" rx="64" ry="18" />
			<g className="forge-loop-node forge-loop-node-deferred" data-contact-angle="45">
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
