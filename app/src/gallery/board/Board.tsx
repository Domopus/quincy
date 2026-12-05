import "./Board.css";

/** Open design decisions, each option drawn with the real components (ADR-0015). A panel leaves once settled. */
export const Board = () => (
  <main className="board">
    <header className="board__header">
      <h1 className="board__title">Board</h1>
      <p className="board__intro">
        Open decisions, drawn with the real components. Cards are live: tap the toggle to try them.
      </p>
    </header>
    <p className="board__question">No open decision on the Board right now.</p>
  </main>
);
