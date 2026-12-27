# Product

## Problem

Friends share songs in chat apps. They get buried in conversations and never listened to.

## Audience

Built for the developer first (decided 2026-11-14): a personal tool, not a product for the market. The prototype has one User, the developer. If it proves useful, it is shared with friends soon after, so the design must allow a few Users without a rebuild; nothing is designed for strangers, scale or commercial use. Privacy stays a real requirement, because Contacts' messages pass through Quincy, but it is not launch or compliance work. Terms limited to non-commercial use (Deezer, Tidal) fit this.

## Prototype success

Decided 2026-11-14. After two weeks of real use by the developer:
1. **No missed link:** every Spotify or Deezer link received on WhatsApp is in the Feed (checked against a few conversations).
2. **Right song ≥ 90%:** "Open in my app" opens the right recording on Deezer, not another version. The threshold is a first guess, revisited with real numbers.
3. **Used:** the Feed is opened several times a week and most Shares get listened to.
4. **Friends ask for it:** the developer talks about it and friends want to try it. Not measurable, but it is the signal to build sign-up and share.

## Onboarding (when friends join)

Not built in the prototype: the developer's Account is created directly in the database (decided 2026-11-14). The prototype starts at step 3. Steps 1–2 are built before sharing with friends.

1. Sign up with email + password.
2. A screen says a 6-digit code was emailed; the User types it in. The code is valid 15 minutes and can be resent once a minute. The screen also offers **Resend email** and **Change email**, so it never dead-ends.
3. Choose a Preferred service (Deezer or Spotify): one tap, an easy win before the hard step.
4. Add a Chat connection (WhatsApp pairing), which ends on the Feed where the first Shares appear. First Shares at once only if the pairing history sync is ingested: open, see `docs/later.md`.

No username in the prototype: no screen shows one.

## Core loop (prototype)

1. A Contact sends a music link (Spotify or Deezer) in a WhatsApp conversation.
2. Quincy detects the link and creates a Share in the User's Feed. Everything else in the message stream is discarded.
3. Each post shows: who shared it, in which conversation, the message they wrote with it (if any), and the Song (cover, title, artist).
4. **Open in my app** opens the Song in the User's streaming app, converted to that service if needed. Opening marks the Share Listened.
5. The Feed filters Listened / Not listened; the User can toggle the status by hand.

Out of the prototype: "Add all to queue" and writing to a playlist — no legitimate API allows it today (ADR-0004).

## Targets

- **Platforms:** Android (GrapheneOS first), then iOS. An installable web app first (React), wrapped with Tauri later (ADR-0013, 2026-11-14).
- **Chat sources:** WhatsApp → Messenger, others later.
- **Streaming services:** Deezer and Spotify, both as shared links and as Preferred service. Apple Music, Tidal, YouTube Music later (limits in `docs/research/streaming-apis.md`).
- **Share types:** songs first; albums, playlists, artists later.

## Principles

- **Privacy:** only music links (and the message written with them) are kept; everything else is dropped as soon as the server has read it. A message waiting for delivery is never stored in readable form.
- **Easy setup:** connecting WhatsApp is a ~30-second step. Pairing survives our restarts and updates; the User re-pairs only when WhatsApp itself ends the link (phone unused 14 days, or Quincy removed from Linked devices). Then a push notification and a **Reconnect WhatsApp** banner on the Feed rerun the same code flow.
- **Extensible:** each chat source and streaming service is an isolated module.

## Later (nice to have, not in the prototype)

- Sign in with Google / Facebook (SSO).
- A tap-to-open link in the verification email, alongside the code.

- Show every Contact who shared the same Song ("Alice and Bob shared this").
- Profile page: the songs the User has shared.
- Username, arriving with the profile page. Never empty: every Account gets a random default (e.g. `quiet-otter-17`) the User can change. Not derived from the email, which would expose part of the address.
- Albums, playlists, artists as share types.
- Admin tool to correct wrong matches (until then: edit the DB by hand).
- Feed display settings: choose what the Feed shows, e.g. hide Shares whose short link isn't resolved yet (raised 2026-11-15).

- **Reply assistant** (a goal of the project, stated 2026-11-14): Quincy reads the User's WhatsApp messages, suggests replies, and sends one only when the User approves it. It conflicts with today's privacy principle (everything but music links is dropped) and with the bridge never sending (ADR-0002), so it needs its own design before it is built. It is one Plugin of the direction below.

## Direction: a message assistant with Plugins (stated 2026-11-22)

The horizon, not the prototype's scope: the prototype stays the music Feed. Quincy becomes an assistant that reads the messages a User receives and helps act on them through **Plugins**. Each Plugin brings a prompt for the LLM, optional scripts to run, and a React view in the app. Music sharing is the first Plugin; the Plugin shape is abstracted only when a second one is built, not before.

**Widened by the user on 2026-12-27:** Plugins aren't limited to messages or friends. Still the horizon; the prototype's scope and "Audience" don't change.

1. The User connects one or more applications (through an MCP server, among other ways) and signs in to them.
2. A prompt acts on what these applications offer.
3. The result can appear as a card in the User's Feed. Shared songs are the first kind of card; an event invitation to add to a calendar is another.
4. Anyone can create a Plugin, prompt and card included, through an MCP server Quincy provides. The card is built from Quincy's own design components.
5. A marketplace suggests Plugins. Each listing shows a description, the applications it asks access to, the prompt it runs and its card.

Prior art, checked 2026-12-27: no product found that combines all of this (`reviews/2026-12-27-0946-prior-art-plugin-feed.md`).

Open: how a card is described (Quincy components only, or free code in an isolated iframe as "Third-party Plugins" below assumes), and how a Plugin written by a stranger is kept from leaking what it reads.

- **Examples given:** suggest a calendar event when friends propose something, with RSVP, a suggested reply and invitations; suggest replies to unanswered messages; User rules such as "upload every photo of this Conversation to Google Photos with the sender's name".
- **Deterministic first:** code does what it can (APIs, matching); an LLM is asked only when the code is unsure (e.g. a Pink Floyd album take vs its single edit). Repetitive LLM work is turned into code over time, written by the developer, not generated at runtime by the app.
- **Without an API:** a browser driven from the server (Playwright-style) is the last resort.
- **Privacy:** the LLM is open source, hosted by a European provider (e.g. Scaleway). Built for the developer first; friends are asked once it works. Guiding question for every design: how to make sure no third party can use the data without free and informed consent. Reading every message breaks today's "Privacy" principle and ADR-0009; both are rewritten before this is built.
- **Third-party Plugins** (only if a marketplace opens; in the prototype, only the developer's own Plugins exist): per-Plugin permissions (which Conversations, which data), a sandbox (WASM on the server, an isolated iframe for the view), and an in-depth review, LLM-led, before a Plugin is listed, to catch data leaks.
- **Sending:** replies and reactions follow the patterns of mautrix-whatsapp (Beeper's bridge, also built on whatsmeow), always approved by the User.
