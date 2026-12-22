import type { Metadata } from "next";
import { LegalPage } from "../legal";

export const metadata: Metadata = {
	title: "Ember Terms of Service | Patrick Forge",
	description:
		"Terms for Ember, a personal AI harness by Patrick Forge.",
};

export default function EmberTermsPage() {
	return (
		<LegalPage title="Ember Terms of Service" updated="December 21, 2026">
			<p>
				Ember is a personal AI harness built by Patrick Forge. It is a
				personal, internal tool provided for its owner&rsquo;s own use. By
				using Ember, you agree to these terms.
			</p>

			<h2>Use of Ember</h2>
			<ul>
				<li>
					Ember is provided for personal use by the people its owner
					authorizes. It is not a public service and access may be changed
					or withdrawn at any time.
				</li>
				<li>
					You are responsible for the accounts you connect to Ember and for
					reviewing Ember&rsquo;s output before relying on it. AI-generated
					responses can be incomplete or wrong.
				</li>
				<li>
					You agree not to use Ember to break the law, infringe anyone
					else&rsquo;s rights, or interfere with the security or operation
					of Ember or any connected service.
				</li>
			</ul>

			<h2>Connected services</h2>
			<p>
				When you connect a service such as Gmail, you authorize Ember to
				access that service within the scope you approve — for Gmail, a
				read-only scope. Your use of connected services remains subject to
				those services&rsquo; own terms. You can disconnect a service at any
				time from Ember&rsquo;s Settings, which removes the stored tokens
				and revokes Ember&rsquo;s access.
			</p>

			<h2>No warranty</h2>
			<p>
				Ember is provided &ldquo;as is&rdquo; and &ldquo;as available,&rdquo;
				without warranties of any kind, express or implied, including
				fitness for a particular purpose and non-infringement. Patrick Forge
				does not guarantee that Ember will be uninterrupted, error-free, or
				that its output will be accurate.
			</p>

			<h2>Limitation of liability</h2>
			<p>
				To the maximum extent permitted by law, Patrick Forge is not liable
				for any indirect, incidental, special, consequential, or punitive
				damages, or for any loss of data, profits, or goodwill, arising from
				your use of Ember.
			</p>

			<h2>Changes and contact</h2>
			<p>
				These terms may be updated from time to time; the current version
				will be posted on this page with a new date. Questions can be sent
				to{" "}
				<a href="mailto:help@patrickforge.dev">help@patrickforge.dev</a>.
			</p>
		</LegalPage>
	);
}
