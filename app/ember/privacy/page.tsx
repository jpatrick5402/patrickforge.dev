import type { Metadata } from "next";
import { LegalPage } from "../legal";

export const metadata: Metadata = {
	title: "Ember Privacy Policy | Patrick Forge",
	description:
		"How Ember, a personal AI harness by Patrick Forge, handles your data, including read-only Gmail access.",
};

export default function EmberPrivacyPage() {
	return (
		<LegalPage title="Ember Privacy Policy" updated="December 21, 2026">
			<p>
				Ember is a personal AI harness built by Patrick Forge. It runs on a
				server controlled by its owner and is used to help that owner with
				everyday tasks. This policy describes what data Ember accesses, where
				that data lives, and the control you keep over it.
			</p>

			<h2>What Ember accesses</h2>
			<p>
				Ember only accesses services you explicitly connect. When you connect
				Gmail, Ember requests a single Google OAuth scope:{" "}
				<code>https://www.googleapis.com/auth/gmail.readonly</code>. That
				scope lets Ember search and read messages in your mailbox. It does
				not let Ember send, delete, label, or modify mail in any way, and
				Ember does not request any other Google scope.
			</p>
			<p>
				Ember reads mail only in response to a request you make, such as
				searching for a message or summarizing recent mail. Ember does not
				continuously monitor your mailbox.
			</p>

			<h2>Where your data lives</h2>
			<ul>
				<li>
					Your data stays on the server Ember runs on, under its
					owner&rsquo;s control. Message content Ember reads is used to
					answer your request and may be kept in Ember&rsquo;s conversation
					history on that same server.
				</li>
				<li>
					OAuth credentials and tokens are stored in an encrypted vault
					(sops/age) on that server. They are never shown in the Ember
					interface, written to configuration files in plain text, or
					committed to source control.
				</li>
				<li>
					To answer requests, Ember sends the relevant content to the AI
					model provider configured by the owner. That content is processed
					under the provider&rsquo;s terms for the purpose of generating a
					response.
				</li>
			</ul>

			<h2>What Ember does not do</h2>
			<ul>
				<li>Ember does not sell your data.</li>
				<li>
					Ember does not share your data with advertisers or data brokers,
					and does not use it for advertising.
				</li>
				<li>
					Ember does not use Google user data to train generalized AI or
					machine-learning models.
				</li>
				<li>
					Ember does not transfer Google user data to anyone else, except as
					needed to operate the features you request (for example, sending
					relevant content to the configured AI model provider to generate
					an answer), to comply with applicable law, or as part of a merger,
					acquisition, or sale of assets with notice to you.
				</li>
			</ul>

			<h2>Your control</h2>
			<p>
				You can disconnect Gmail at any time from Ember&rsquo;s Settings.
				Disconnecting removes the stored tokens and revokes Ember&rsquo;s
				access. You can also revoke access directly from your{" "}
				<a href="https://myaccount.google.com/permissions">
					Google Account permissions page
				</a>
				. Deleting a conversation in Ember removes it from Ember&rsquo;s
				history on the server.
			</p>

			<h2>Google API Services</h2>
			<p>
				Ember&rsquo;s use and transfer of information received from Google
				APIs adheres to the{" "}
				<a href="https://developers.google.com/terms/api-services-user-data-policy">
					Google API Services User Data Policy
				</a>
				, including the Limited Use requirements.
			</p>

			<h2>Changes and contact</h2>
			<p>
				If this policy changes, the updated version will be posted on this
				page with a new date. Questions about Ember and privacy can be sent
				to{" "}
				<a href="mailto:help@patrickforge.dev">help@patrickforge.dev</a>.
			</p>
		</LegalPage>
	);
}
