import type { JSX } from "react";
export function PrivacyPage(): JSX.Element {
  return (
    <main className="privacy-page">
      <p className="login-eyebrow">Email Concierge</p>
      <h1 className="login-title">Privacy</h1>
      <p>
        Email Concierge is a personal project by Sean O'Reilly. It sorts Sean's
        own Gmail inbox and drafts replies for Sean to review. It is not offered
        as a service to other people. Last updated 22 December 2026.
      </p>

      <h2>What it reads</h2>
      <p>
        With permission from the Gmail account owner, the app reads new messages
        in the inbox: the sender, subject, date, headers and text.
      </p>

      <h2>What it does</h2>
      <ul>
        <li>Adds its own labels to messages.</li>
        <li>Saves draft replies in Gmail for messages that need one.</li>
        <li>
          Can archive low-priority marketing email, if that setting is turned
          on. It is off by default.
        </li>
      </ul>
      <p>It has no code to send or delete email.</p>

      <h2>Where the data goes</h2>
      <ul>
        <li>
          <strong>Amazon Web Services, Sydney:</strong> stores the sender,
          subject, date, text and sorting result of each message, plus the
          credential used to reach Gmail. Service logs record message IDs and
          errors.
        </li>
        <li>
          <strong>OpenRouter:</strong> receives the sender, subject and text of
          messages to sort them.
        </li>
        <li>
          <strong>Anthropic:</strong> receives the same details to draft
          replies, and to sort messages when OpenRouter is unavailable.
        </li>
      </ul>
      <p>
        Gmail data is used only for sorting and drafting. It is not sold, used
        for advertising, or used by this project to train AI models. This site
        also loads its fonts from Google.
      </p>

      <h2>Who can see it</h2>
      <p>
        The review website accepts one login, Sean's. The companies above handle
        data under their own terms.
      </p>

      <h2>How long it is kept</h2>
      <p>
        Stored messages have no automatic expiry. They stay until they are
        deleted from the database.
      </p>

      <h2>Removing access</h2>
      <p>
        The Gmail account owner can remove the app's access at any time in{" "}
        <a href="https://myaccount.google.com/permissions">
          their Google Account
        </a>
        . Google lists it as "claude-code-personal". Another of Sean's personal
        tools uses the same Google registration, and this page does not cover
        it.
      </p>

      <h2>Contact</h2>
      <p>
        Questions or deletion requests:{" "}
        <a href="https://seanoreilly.com.au">seanoreilly.com.au</a>. The source
        code is on{" "}
        <a href="https://github.com/seansoreilly/email-concierge">GitHub</a>.
      </p>

      <p>
        <a href="/">Back to Email Concierge</a>
      </p>
    </main>
  );
}
