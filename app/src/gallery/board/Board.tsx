import { useState } from "react";
import { EmptyState } from "../../feed/EmptyState/EmptyState";
import { FeedCard } from "../../feed/FeedCard/FeedCard";
import { FeedScreen } from "../../feed/FeedScreen/FeedScreen";
import { FilterRow } from "../../feed/FilterRow/FilterRow";
import { StatusBar } from "../../feed/StatusBar/StatusBar";
import type { FeedFilter } from "../../feed/types";
import { CARD_ENTRIES, GALLERY_NOW } from "../cardEntries";
import { PixelFrame } from "../PixelFrame/PixelFrame";
import { IdentityPanel } from "./identity/IdentityPanel";
import "./Board.css";

interface ErrorCopy {
  bar: string;
  body: string;
  title: string;
}

interface ErrorOption {
  cons: string[];
  copy: ErrorCopy;
  isProposal?: boolean;
  label: string;
  pros: string[];
}

const LAST_FETCH = "14:32";

const ERROR_OPTIONS: ErrorOption[] = [
  {
    cons: [
      "Blames the network when the server (the Mac, often asleep) is down",
      "“Try again” tells the User to retry, though the app retries on its own",
    ],
    copy: {
      bar: `Can't reach Quincy · Showing songs from ${LAST_FETCH}`,
      body: "Check your connection, then try again.",
      title: "Can't reach Quincy",
    },
    label: "A · Spec today",
    pros: ["Short, one message for every failure"],
  },
  {
    cons: ["Two messages to build: needs the fetch to tell timeout from an error answer"],
    copy: {
      bar: `Can't reach Quincy · Showing songs from ${LAST_FETCH}`,
      body: "Your phone or the Quincy server is offline. Quincy keeps trying.",
      title: "Can't reach Quincy",
    },
    isProposal: true,
    label: "B1 · Review: no answer (timeout 8 s, network down)",
    pros: ["Names both causes, the Mac included", "Says the app retries: no need to watch it"],
  },
  {
    cons: [
      "Rare in the prototype; the User can't act on it either",
      "Review's title “Something went wrong on Quincy's side” ran to 3 lines: shortened here",
    ],
    copy: {
      bar: `Quincy hit a problem · Showing songs from ${LAST_FETCH}`,
      body: "It's on Quincy's side, not your connection. Quincy keeps trying.",
      title: "Quincy hit a problem",
    },
    isProposal: true,
    label: "B2 · Review: the server answers with an error",
    pros: ["Tells the developer to look at the server, not the Wi-Fi"],
  },
  {
    cons: ["Gives no cause: the developer has to guess phone or Mac"],
    copy: {
      bar: `Can't reach Quincy · Showing songs from ${LAST_FETCH}`,
      body: "Quincy keeps trying. Your songs show up as soon as it's back.",
      title: "Can't reach Quincy",
    },
    label: "C · One neutral message",
    pros: ["One message, no wrong guess about the cause", "Says the app retries"],
  },
];

const noop = () => undefined;

const LIST_SHARES = CARD_ENTRIES.slice(0, 3).map((entry) => entry.share);

const ListScreen = ({ bar }: { bar: string }) => {
  const [filter, setFilter] = useState<FeedFilter>("notListened");
  return (
    <PixelFrame>
      <FeedScreen
        bar={<StatusBar message={bar} />}
        filters={<FilterRow active={filter} notListenedCount={2} onSelect={setFilter} />}
      >
        {LIST_SHARES.map((share) => (
          <FeedCard
            isNotSaved={false}
            key={share.id}
            now={GALLERY_NOW}
            onToggleListened={noop}
            preferred="deezer"
            share={share}
          />
        ))}
      </FeedScreen>
    </PixelFrame>
  );
};

const ErrorScreens = ({ copy }: { copy: ErrorCopy }) => (
  <>
    <p className="board__screen-label">Can't reach, nothing shown</p>
    <PixelFrame>
      <FeedScreen>
        <EmptyState
          action={
            <button className="button button--primary" type="button">
              Try again
            </button>
          }
          body={copy.body}
          title={copy.title}
        />
      </FeedScreen>
    </PixelFrame>
    <p className="board__screen-label">Can't reach, list shown</p>
    <ListScreen bar={copy.bar} />
  </>
);

/** Open design decisions, each option drawn with the real components (ADR-0015). A panel leaves once settled. */
export const Board = () => (
  <main className="board">
    <header className="board__header">
      <h1 className="board__title">Board</h1>
      <p className="board__intro">
        Open decisions, drawn with the real components. Cards are live: tap the toggle to try them.
      </p>
    </header>

    <IdentityPanel />

    <section className="board__decision">
      <h2 className="board__decision-title">3 · Error copy</h2>
      <p className="board__question">
        What does the Feed say when it can't load? The server is the developer's Mac, often asleep. The app retries on
        its own (5 s, 10 s, 30 s, then every 60 s).
      </p>
      <div className="board__options">
        {ERROR_OPTIONS.map((option) => (
          <div className="board__option" key={option.label}>
            <p className="board__option-label">
              {option.label}
              {option.isProposal === true && <span className="board__tag">Proposal</span>}
            </p>
            <ul className="board__points">
              {option.pros.map((point) => (
                <li className="board__point--pro" key={point}>
                  {point}
                </li>
              ))}
              {option.cons.map((point) => (
                <li className="board__point--con" key={point}>
                  {point}
                </li>
              ))}
            </ul>
            <ErrorScreens copy={option.copy} />
          </div>
        ))}
      </div>
    </section>
  </main>
);
