import type { FeedShare, Service } from "../types";
import { ApproxIcon } from "./ApproxIcon";
import { buildCardView } from "./buildCardView";
import { buildSenderLine } from "./buildSenderLine";
import { CheckIcon } from "./CheckIcon";
import { ClockIcon } from "./ClockIcon";
import "./FeedCard.css";
import { formatRelativeTime } from "./formatRelativeTime";
import { MusicNoteIcon } from "./MusicNoteIcon";
import { PlayIcon } from "./PlayIcon";

const NOT_SAVED_LABEL = "Not saved yet";

interface FeedCardProps {
  /** A Listened change has not reached the server yet (DESIGN.md "Not saved yet"). */
  isNotSaved: boolean;
  now: Date;
  onToggleListened: (shareId: string) => void;
  preferred: Service;
  share: FeedShare;
}

export const FeedCard = ({ isNotSaved, now, onToggleListened, preferred, share }: FeedCardProps) => {
  const view = buildCardView({ preferred, share });
  const sender = buildSenderLine(share);
  const time = formatRelativeTime({ now, sentAt: share.sentAt });
  const handleToggleClick = () => onToggleListened(share.id);

  return (
    <article className={view.isListened ? "feed-card feed-card--listened" : "feed-card"}>
      <div className="feed-card__hero">
        {view.coverUrl !== null && <img className="feed-card__hero-blur" src={view.coverUrl} alt="" />}
        <div className="feed-card__hero-row">
          <div className="feed-card__thumb-frame">
            {view.coverUrl === null ? (
              <div className="feed-card__thumb feed-card__thumb--placeholder">
                <MusicNoteIcon className="icon icon--thumb" />
              </div>
            ) : (
              <img className="feed-card__thumb" src={view.coverUrl} alt="" />
            )}
            {view.isListened && (
              <span className="feed-card__listened-badge" aria-hidden="true">
                <CheckIcon className="icon icon--badge" />
              </span>
            )}
          </div>
          <div className="feed-card__song">
            <h2 className="feed-card__title">{view.title}</h2>
            {view.artist !== null && <p className="feed-card__artist">{view.artist}</p>}
            <p className="feed-card__time">
              {time}
              {view.isListened && (
                <>
                  {" · "}
                  <CheckIcon className="icon icon--inline" /> Listened
                </>
              )}
            </p>
          </div>
        </div>
      </div>

      <div className="feed-card__body">
        <p className="feed-card__sender">
          <span className="feed-card__avatar" aria-hidden="true">
            {sender.name === null ? <MusicNoteIcon className="icon icon--avatar" /> : sender.name.charAt(0)}
          </span>
          {sender.name !== null && <span className="feed-card__sender-name">{sender.name}</span>}
          {sender.conversation !== null && (
            <span className="feed-card__conversation">
              {sender.name === null ? sender.conversation : `· ${sender.conversation}`}
            </span>
          )}
        </p>
        {share.message !== null && <p className="feed-card__message">“{share.message}”</p>}
        {view.closestNote !== null && (
          <p className="feed-card__closest-note">
            <ApproxIcon className="icon icon--inline" /> {view.closestNote}
          </p>
        )}
        <div className="feed-card__actions">
          <a className="button button--primary" href={view.primary.href} target="_blank" rel="noreferrer">
            <PlayIcon />
            {view.primary.label}
          </a>
          <button
            className="button button--ghost button--toggle"
            type="button"
            disabled={view.toggle.isDisabled}
            onClick={handleToggleClick}
          >
            <span className="button__label">{view.toggle.label}</span>
            <span className="button__label button__label--reserve" aria-hidden="true">
              {view.toggle.widestLabel}
            </span>
          </button>
          {isNotSaved && (
            <span className="feed-card__not-saved">
              <ClockIcon className="icon icon--button" />
              {NOT_SAVED_LABEL}
            </span>
          )}
          {view.secondary !== null && (
            <a className="text-link" href={view.secondary.href} target="_blank" rel="noreferrer">
              {view.secondary.label}
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
