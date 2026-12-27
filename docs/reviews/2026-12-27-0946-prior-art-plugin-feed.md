# Prior art: a Feed of cards made by Plugins

Question (user, 2026-12-27): does a product already let the User connect apps, write a prompt, get the result as cards in a Feed, and share Plugins with their own card? Compared with `product.md` "Direction".

**Answer:** none found that combines all four. Every part exists somewhere. The search was not exhaustive.

| Product | Connect apps | Own prompt | Cards in a Feed | Publish a Plugin with its card |
|---|---|---|---|---|
| Poke | yes, any MCP server | yes, plain text | no, text messages | recipes yes; own card not stated |
| ChatGPT Pulse (2025-09 to mid-2026) | Gmail, Google Calendar | partly: steer the topics | yes, daily, gone the same day unless saved | not stated |
| MCP Apps (a standard) | yes | in the chat | no, inside the conversation | the server ships its own interface |
| Skye (private testing in April 2026) | yes, not named | not stated | iOS widgets | not stated |

- Poke: [recipes](https://poke.com/docs/creating-recipes), [integrations](https://poke.com/docs/managing-integrations), [TechCrunch, 2026-04-08](https://techcrunch.com/2026/04/08/poke-makes-ai-agents-as-easy-as-sending-a-text/).
- Pulse: [launch](https://openai.com/index/introducing-chatgpt-pulse/); replaced by scheduled tasks, removal announced for 14 days after 2026-06-17 ([9to5Mac](https://9to5mac.com/2026/06/17/openai-launches-scheduled-tasks-in-chatgpt-details-here/)). Its reason was not found.
- MCP Apps: [official post, 2026-01-26](https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/); free code in a sandboxed iframe.
- Skye: [TechCrunch, 2026-04-27](https://techcrunch.com/2026/04/27/investors-back-skye-signull-labs-ai-home-screen-app-for-iphone-ahead-of-launch). Launch since then: unknown.
- Nothing Playground (widgets from a prompt, shared with a community; publishing reported paused until 2027): seen in search results only, page not readable.

**To look at when Plugins are designed:** [A2UI](https://developers.googleblog.com/a2ui-and-mcp-apps/) (Google). The agent describes a card as data and the host draws it with its own components and theme. That is the "Quincy components only" option of `product.md`.
