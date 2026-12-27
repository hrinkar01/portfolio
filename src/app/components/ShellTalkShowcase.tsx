interface ShellTalkShowcaseProps {
  sourceHref: string;
}

export default function ShellTalkShowcase({
  sourceHref,
}: ShellTalkShowcaseProps) {
  return (
    <article className="project-card project-card-featured" aria-labelledby="shelltalk-title">
      <div className="featured-card-header">
        <div className="featured-title-wrap">
          <span className="project-subhead">
            <span className="kicker-pulse-dot" />
            RUST · PEER-TO-PEER · END-TO-END ENCRYPTED
          </span>
          <h3 id="shelltalk-title" className="featured-title">
            ShellTalk — Terminal-First Private Messenger
          </h3>
        </div>
        <span className="project-badge highlight-badge">
          RUST · ACTIVE BUILD
        </span>
      </div>

      <p className="project-lead">
        A private messenger that runs in the terminal, written in Rust. ShellTalk connects peers directly with end-to-end encryption — no accounts, no central server, and nobody in the middle reading your conversations. It starts with 1:1 text chats and is built to grow into group chats and more.
      </p>

      <ul className="project-bullets shelltalk-points">
        <li>
          <strong>No accounts, no server:</strong> Your identity lives on your device, and conversations travel directly between peers. There is no company inbox to hack, mine, or shut down.
        </li>
        <li>
          <strong>Encrypted end to end:</strong> Messages are sealed on your device with <code>vodozemac</code> and checked with a safety number. If a contact&apos;s key changes, sending stops until you verify it again.
        </li>
        <li>
          <strong>Offline delivery without a server:</strong> If someone is offline, the sender&apos;s Courier daemon holds the sealed message on disk and delivers it when they return. A receipt is shown only after delivery is confirmed.
        </li>
      </ul>

      <div className="project-card-footer">
        <div className="project-tags">
          <span className="tag highlight-tag">Rust</span>
          <span className="tag highlight-tag">End-to-End Encrypted</span>
          <span className="tag">iroh / QUIC</span>
          <span className="tag">vodozemac</span>
          <span className="tag">SQLite</span>
          <span className="tag">ratatui</span>
          <span className="tag">Argon2id</span>
        </div>
        <div className="project-links">
          <a
            href={sourceHref}
            target="_blank"
            rel="noopener noreferrer"
            className="proj-action-btn primary"
          >
            View Source ↗
          </a>
        </div>
      </div>
    </article>
  );
}
