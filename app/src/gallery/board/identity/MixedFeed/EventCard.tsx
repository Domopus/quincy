import { CalendarIcon } from "./CalendarIcon";

/**
 * Exploration only: an event invitation, the second kind of card in product.md "Direction".
 * It reuses the FeedCard's classes, to see whether the frame holds a card that isn't music. Not specified in DESIGN.md.
 */
export const EventCard = () => (
  <article className="feed-card">
    <div className="feed-card__hero">
      <div className="feed-card__hero-row">
        <div className="feed-card__thumb mixed-feed__date" aria-hidden="true">
          <span className="mixed-feed__month">Nov</span>
          <span className="mixed-feed__day">27</span>
        </div>
        <div className="feed-card__song">
          <h2 className="feed-card__title">Raclette chez Zoé</h2>
          <p className="feed-card__artist">Friday, 8:00 PM</p>
          <p className="feed-card__time">1h ago</p>
        </div>
      </div>
    </div>
    <div className="feed-card__body">
      <p className="feed-card__sender">
        <span className="feed-card__avatar" aria-hidden="true">
          Z
        </span>
        <span className="feed-card__sender-name">Zoé</span>
        <span className="feed-card__conversation">· Coloc’ du 11e</span>
      </p>
      <p className="feed-card__message">“raclette à la maison vendredi 20h, qui vient ?”</p>
      <div className="feed-card__actions">
        <button className="button button--primary" type="button">
          <CalendarIcon className="icon icon--button" />
          Add to calendar
        </button>
        <button className="button button--ghost" type="button">
          Dismiss
        </button>
      </div>
    </div>
  </article>
);
