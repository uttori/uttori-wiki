# Change Log

All notable changes to this project will be documented in this file. This project adheres to [Semantic Versioning](http://semver.org/).

## PLANNED / TODO / WIP

- Discord notifications.

### Current capture and skill limits

- The importer extracts embedded PDF text. Image-only pages require OCR or manual transcription before their text can be quoted and verified.
- The Capture Inbox supports one publishing wiki process per checkout. A maintainer reviews and commits the resulting Git diff.
- Structural lint checks page targets. Heading fragments, raw HTML links, custom routes, and the factual support for claims require review.

## [Unreleased](https://github.com/uttori/uttori-wiki/compare/9.4.2...HEAD)

## [9.4.4](https://github.com/uttori/uttori-wiki/compare/9.4.3...9.4.4) - 2026-12-12

- Add the ability to add `<div class="class-name"></div>` wrappers for better style control in Markdown files.

## [9.4.4](https://github.com/uttori/uttori-wiki/compare/9.4.3...9.4.4) - 2026-12-09

- Add the opt-in `slugifyTags` setting to `TagRoutesPlugin`. It saves tags as lowercase URL slugs and redirects legacy tag URLs to their canonical paths with HTTP 301.

## [9.4.3](https://github.com/uttori/uttori-wiki/compare/9.4.2...9.4.3) - 2026-11-29

- Enable self-hosted iframe and audio tags in Markdown with `markdownIt.uttori.selfHostedMediaOrigin`. Uploaded documents now retain the host's framing policy alongside the upload sandbox.
- MulterUpload no longer overrides headers and instead extends them.

## [9.4.2](https://github.com/uttori/uttori-wiki/compare/9.4.1...9.4.2) - 2026-11-18

- Preserve file extensions on uploads and return paths under the configured public route for both relative and absolute storage directories.
- Serve uploaded browser documents with a sandbox so their scripts cannot run in the wiki's origin.

## [9.4.1](https://github.com/uttori/uttori-wiki/compare/9.4.0...9.4.1) - 2026-11-18

- Replace `pdfreader` and its pinned `pdf2json` 3.x and `@xmldom/xmldom` dependencies with the optional `pdf2json` 4.1.1 parser. This removes all three production npm audit findings from the release lockfile.
- Preserve physical page numbers across blank pages and literal text such as `17%` and `%20` in PDF captures and indexed attachments. Existing citations continue to use the original bytes and importer text pinned at approval.
- Verify a real multipage PDF through browser approval, Git sidecar publication, and exact-quote checks through the bundled CLI and authenticated MCP endpoint. A clean install of the 9.4.1 package also verified a quote archived with the 9.4.0 parser.

## [9.4.0](https://github.com/uttori/uttori-wiki/compare/9.3.1...9.4.0) - 2026-11-18

- Ship the `uttori-llm-wiki` skill for Git-managed ingest, cited queries, structural lint, and link-safe renames and merges with redirects.
- Add opt-in authenticated MCP writes with review previews, stale-edit checks, and retryable publication through wiki storage, history, and search.
- Add a maintainer Capture Inbox for PDF uploads and allowed URLs. Preview drafts and publish to mutable storage or Git sidecars while keeping original bytes and citation text private.
- Publish a reviewed sidecar set as one wiki generation. Reads stay available during interrupted publication, and resuming finishes the approved changes and search indexing.
- Verify exact quotations against pinned archive revisions through the local CLI and authorized MCP tool. Report missing or changed evidence explicitly.
- Record approved Git captures in the topic, digest-based source note, `wiki-index`, and `wiki-log`. Identical originals reuse the source note. Keep URL parameters, upload filenames, and unapproved draft text in the private inbox unless a maintainer includes them in reviewed page content.
- Check both the archived original and importer text for captured citations. Return the matching line range, a mismatch, or an unavailable-revision result without returning private archive text.
- Preserve existing aliases when merging or renaming, rewrite inbound Markdown links and wikilinks, and recheck the reviewed corpus before applying the change.
- Update dependencies and the lockfile, including Google APIs 190, better-sqlite3 13.2, Nodemailer 10.6, and oxlint 1.94.

## [9.3.1](https://github.com/uttori/uttori-wiki/compare/9.3.0...9.3.1) - 2026-11-18

- 🪲 JSON analytics starts with empty counters when its visits file is missing and persists them on the first update. Existing unreadable or malformed files still raise an error.
- 🪲 JSON analytics accepts its default popular-document limit of 10 when the configuration omits it.
- 📝 Update the Express startup example to use the exported `UttoriWiki` constructor and plugin lifecycle events.

## [9.3.0](https://github.com/uttori/uttori-wiki/compare/9.2.0...9.3.0) - 2026-11-08

- 🪲 Load `better-sqlite3` and `sqlite-vec` only when `SearchProviderSQLite` opens a database, so other providers can run without SQLite.
- 🪲 Keep optional runtime dependencies available in `npm ci --omit=dev` installs by removing duplicate development entries.
- 🎁 Upgrade dependencies, including Express 5.3, EJS 7, and `@uttori/data-tools` 5.

## [9.2.0](https://github.com/uttori/uttori-wiki/compare/v9.1.0...v9.2.0) - 2026-09-27

- 🧰 Add Mermaid chart support
- 🛠 Migrate to TypeScript fully

## [9.1.0](https://github.com/uttori/uttori-wiki/compare/v9.0.0...v9.1.0) - 2026-09-23

- 🎁 Upgrade `better-sqlite3`, `@types/better-sqlite3`, `googleapis`, `markdown-it`, and `nodemailer`; use Nodemailer's bundled types instead of `@types/nodemailer`.
- 🧰 Add Markdown content with JSON metadata sidecars (`*.md` + `*.json`) to `StorageProviderJsonFile`, while retaining embedded-JSON documents.
- 🧰 Add `StaticSiteGenerator` for validated, read-only HTML exports with search data, sitemap output, copied assets, and a previous-build rollback artifact.
- 🧰 Add registered `[example:id]` blocks with neutral, escaped input/output markup; add stable heading IDs and keep site-root and external links intact.
- 🛠 Add opt-in canonical path prefixes and trailing slashes for mounted wikis, reusable Lunr index export, and sitemap route generation.
- 🛠 Document wiki document dates as Unix milliseconds.
- 🛠 Preserve bare-domain autolinks when Markdown rendering enables `linkify` under markdown-it 15, and update Markdown and SQLite type imports for the new packages.
- 🪲 Honor `allowCRUDRoutes` for save routes and surface plugin registration errors.
- 🪲 Prevent sitemap configuration reuse from duplicating routes across builds.
- 🪲 Fix Google Sheets creation to write the supplied headers in order and support column ranges beyond Z; preserve zero and false form values.
- 🪲 Treat email template field names and replacement values literally, including punctuation and dollar signs.
- 🪲 Fix callback type declarations emitted for the auth and import plugins.

## [9.0.0](https://github.com/uttori/uttori-wiki/compare/v8.1.0...v9.0.0) - 2026-06-26

- 💥 BREAKING CHANGES!
- 💥 `popular-search-terms` hook renamed to `search-popular-terms`
- 🧰 Add `McpProvider` plugin: runs a real Model Context Protocol server exposing wiki tools, document resources (`wiki://doc/<slug>`), and the wiki assistant prompt over stdio and/or Streamable HTTP. The `@modelcontextprotocol/sdk` package is an optional dependency; transports no-op when it is absent.
- 🧰 Add `SearchProviderSQLite` to use SQLite as a storage and search provider and can work as a search provier with any other storage provider
- 🧰 Add a shared wiki tool registry (`plugins/chat-bot/tool-registry.js`, exported as `WIKI_TOOLS` / `executeWikiTool` / `toOllamaTool` / `toMcpTool`). Both the chat bot and the MCP server build and execute tools from this single source, dispatching through the Uttori hook system.
- 🧰 Add an optional `chat-query` hook (`AIChatBot.chatQuery`) so other plugins can run a non-streaming chat turn programmatically.
- 🛠 `AIChatBot` no longer owns a database, indexing, or retrieval. Now `AIChatBot` only handles the chat interface (HTTP/SSE + WebSocket), tool orchestration, prompts, and the rolling summary. All data access goes through the registered storage / search providers via hooks (`search-retrieve`, `search-query`, `search-documents`, `storage-get`, etc.). Register `SearchProviderSQLite` (or another provider exposing those hooks) for retrieval to work.
  - Removed config keys: `databasePath`/`databaseOptions`, `embedModel`, `chunkLimit`, `hybrid`, `fts`, boosts, `attachmentsRoot`, indexing/bootstrap flags, etc. Added `retrieveLimit`.
  - Removed events: `onSearchUpdate` / `onSearchDelete` (indexing is solely the search provider's job).
  - Migration: replace the chat bot's `uttori-chat.db` with the shared `uttori-wiki.sqlite` owned by `SearchProviderSQLite`.
- 🛠 Added `package.json` export entries for `./plugins/mcp-provider`, `./plugins/search-provider-sqlite`, `./plugins/search-sqlite`, and `./plugins/chat-bot/tool-registry`.
- 🪲 Fix search plugin Lunr `internalSearch` throwing when the index isn't yet built
- 🪲 Fix search plugin Lunr not building index correctly, requires new `server-listening` & `before-server-listening` events, and no longer builds the index on plugin registration:

```js
const wiki = new UttoriWiki(config, app);
wiki.hooks.dispatch('before-server-listening', app, wiki);
const server = app.listen(app.get('port'), app.get('ip'), () => {
  console.log('✔ wiki listening at %s:%d', app.get('ip'), app.get('port'));
  wiki.hooks.dispatch('server-listening', server, wiki);
});
```

## [8.1.0](https://github.com/uttori/uttori-wiki/compare/v8.0.0...v8.1.0) - 2026-05-30

- 🧰 Add `FilterSpamEdit` plugin for checking for spam
- 🧰 Add `CsrfProtection` plugin for CSRF tokens support on creation & update calls
- 🛠 Migrate to Oxlint from ESLint

## [8.0.0](https://github.com/uttori/uttori-wiki/compare/v7.1.0...v8.0.0) - 2026-05-09

- 💥 BREAKING CHANGES!
- 💥 New `history_detail` theme is expected to exist
- 🪲 Fix analytics plugin validation function
- 🪲 Fix some embedding retruns could fail due to different than expected keys
- 🪲 Fix case where when embedding errored we would not add full text search (FTS) to the database
- 🛠 Add `id`, `size` and `metadata` to attachments
- 🛠 Update indexing to always include FTS even when embedding fails
- 🛠 Clean up many types
- 🛠 Add `tableToCSV`, `tableMaxRowsPerChunk`, `tableMaxTokensPerChunk` for more table indexing control to use CSV or Markdown
- 🛠 Added `chunkTable` utility to split large tables by row or chunk size
- 🛠 Added `toMarkdown` utility to convert AST table back to Markdown text
- 🛠 Added `allowedMimeTypes` and `maxFileSize` to `UploadMulter` options
- 🛠 Indexing documents debugging logs greatly improved for detecting issues
- 🛠 Add error checking for inserting bad vectors to the database
- 🛠 Update `consolidateNestedItems` to split large tables
- 🛠 Use `@uttori/data-tools` for text diffing
- 🛠 Harden `ImportDocument` fetching
- 🛠 Harden upload path checking in `UploadMulter` uploading
- 🛠 Harden search queries
- 🛠 Harden `slug` processing
- 🎁 Update dependencies
- 🎁 Update dev dependencies
- 🧰 Added embedding helper to test embeddings that cause errors
- 🧰 Add `CategoryRoutesPlugin` plugin for adding category data to documents that supports sub-categories
- 🧰 When comparing diffs, compare the latest to the previous instead of itself

## [7.1.0](https://github.com/uttori/uttori-wiki/compare/v7.0.2...v7.1.0) - 2025-10-10

- 💥 BREAKING CHANGES!
- 💥 Remove `middleware`, server setup becomes so much more flexible
- 🛠 Convert `AIChatBot` to use WebSockets, use `tools`, added custom embedding prompts, removed `entities`, `rewriter` and `rerank` options.
- 🛠 Clean up many types
- 🎁 Update dependencies
- 🎁 Update dev dependencies

## [7.0.2](https://github.com/uttori/uttori-wiki/compare/v7.0.0...v7.0.2) - 2025-10-05

- 🪲 Fix analytics plugin with popular documents not working with limit
- 🛠 New type & docs build system
- 🛠 Clean up many types
- 🎁 Update dependencies
- 🎁 Update dev dependencies
- 🦤 Test failed during 7.0.1, thus this version

## [7.0.0](https://github.com/uttori/uttori-wiki/compare/v6.1.3...v7.0.0) - 2025-10-04

- 💥 BREAKING CHANGES!
- 💥 Upgrade to Express v5
- 💥 Expecting Node v22 or higher (I have not tested to see if it works on older versions)
- 💥 Migrated all first party plugins to be included with the main wiki package to simplify development
- 🪓 Removed now unused `asyncHandler`
- 🛠 New type & docs build system
- 🛠 Clean up many types
- 🛠 Rebuilt ESLint configuration
- 🎁 Update dependencies
- 🎁 Update dev dependencies
- 🧰 Add `ImportDocument` plugin for importing documents & files (HTML, Markdown, PDF, etc.)
- 🧰 Add `AIChatBot` plugin for chatting with the documents with LLM (Ollama locally)
- 🧰 Add `FormHandler` plugin for defining forms and allowing basic handling and routing to Nodemailer and Google Sheets
- 🧰 Extracted `TagRoutesPlugin` plugin for rendering tag pages to its own plugin
- 🧰 Added explicit `attachments` to document type for better file management

## [6.1.3](https://github.com/uttori/uttori-wiki/compare/v6.1.2...v6.1.3) - 2025-08-25

- 🪲 Search should not include quotes from JSON.stringify

## [6.1.3](https://github.com/uttori/uttori-wiki/compare/v6.1.2...v6.1.3) - 2025-08-25

- 🛠 Export custom types
- 🎁 Update dev dependencies

## [6.1.2](https://github.com/uttori/uttori-wiki/compare/v6.1.1...v6.1.2) - 2025-08-23

- 🎁 Update dependencies
- 🎁 Update dev dependencies

## [6.1.1](https://github.com/uttori/uttori-wiki/compare/v6.1.0...v6.1.1) - 2025-05-25

- 🪲 `FilterIPAddress` default log directory was set incorrectly to `./logs`
- 🪲 `FilterIPAddress` incorrect default method was set for the `validate-save` event of `callback` rather than `validateIP`
- 🛠 Update Express v4 redirects `res.redirect('back')` to Express v5 supported redirects
- 🎁 Update dev dependencies

## [6.1.0](https://github.com/uttori/uttori-wiki/compare/v6.0.4...v6.1.0) - 2025-05-13

- 🧰 Add support for redirecting via Express route syntax to help migrate away from Jekyll or other platforms
- 🧰 Export `asyncHandler` for use in plugins or other projects
- 🧰 Add `FilterIPAddress` plugin for an IP blocklist for blocking saving from certain IP addresses
- 🛠 Remove need for `bind(this)` with class methods
- 🛠 Clean up many types
- 🛠 Update ESLint configuration to v9
- 🎁 Update dependencies
- 🎁 Update dev dependencies

## [6.0.4](https://github.com/uttori/uttori-wiki/compare/v6.0.3...v6.0.4) - 2023-12-25

- 🛠 Ensure `tags` are always sorted

## [6.0.3](https://github.com/uttori/uttori-wiki/compare/v6.0.2...v6.0.3) - 2023-12-25

- 🛠 Fix types

## [6.0.2](https://github.com/uttori/uttori-wiki/compare/v6.0.1...v6.0.2) - 2023-12-25

- 🛠 Fix lack of exports of `EJSRenderer` & `DownloadRouter`

## [6.0.1](https://github.com/uttori/uttori-wiki/compare/v6.0.0...v6.0.1) - 2023-12-25

- 🧰 Add support for setting the `layout` on documents to determine the layout to render with
- 🧰 Add `EJSRenderer` plugin for rendering EJS content in posts
- 🧰 Add `DownloadRouter` plugin for allowing downloads with `Referrer` checking
- 🛠 Fix `AddQueryOutputToViewModel` plugin types

## [6.0.0](https://github.com/uttori/uttori-wiki/compare/v5.2.2...v6.0.0) - 2023-12-22

- 💥 BREAKING CHANGES!
- 💥 Rename config key: `home_page` to `homePage`
- 💥 Rename config key: `ignore_slugs` to `ignoreSlugs`
- 💥 Rename config key: `home_page` to `excerptLength`
- 💥 Rename config key: `excerpt_length` to `homePage`
- 💥 Rename config key: `site_url` to `publicUrl`
- 💥 Rename config key: `theme_dir` to `themePath`
- 💥 Rename config key: `public_dir` to `publicPath`
- 💥 Rename config key: `use_delete_key` to `useDeleteKey`
- 💥 Rename config key: `delete_key` to `deleteKey`
- 💥 Rename config key: `use_edit_key` to `useEditKey`
- 💥 Rename config key: `edit_key` to `editKey`
- 💥 Rename config key: `public_history` to `publicHistory`
- 💥 Rename config key: `handle_not_found` to `handleNotFound`
- 💥 Rename config key: `use_cache` to `useCache`
- 💥 Rename config key: `cache_short` to `cacheShort`
- 💥 Rename config key: `cache_long` to `cacheLong`
- 💥 Removed many configuration options that were not being used or items that should be theme specific: `site_title`, `site_header`, `site_footer`, `site_sections`, `site_locale`, `site_twitter_site`, `site_twitter_creator`, `site_image`
- 🧰 Add support for setting the `routes` for search & tags
- 🧰 Add support for setting the `titles` for search & tags
- 🧰 Added support for `allowCRUDRoutes` to disable the CRUD routes for a read-only wiki
- 🧰 Added support for `ignoreTags` to ignore documents with specific tags
- 🧰 Remove support for CommonJS, now requires ESM support
- Change the `detailRoute` route path matcher to `/:slug*?` to allow for nested routes with the use of overriding `detailRoute` and handling the `request.params.slug` value accordingly`
- 🎁 Update dependencies
- 🛠 Standardize types
- 🛠 Update ESLint configuration
- 🛠 Update documentation

## [5.2.2](https://github.com/uttori/uttori-wiki/compare/v5.2.1...v5.2.2) - 2023-04-14

- 🛠 Overhaul types and fix some type related warnings.
- 🎁 Update dependencies

## [5.2.1](https://github.com/uttori/uttori-wiki/compare/v5.2.0...v5.2.1) - 2023-04-13

- 🧹 Regenerate docs and readme with new updates.
- 🛠 Clean up some types that were outdated.
- 🛠 Clean up a `forEach` use that should have been `for of`.
- 🛠 Clean up an uneeded check of `document`.

## [5.2.0](https://github.com/uttori/uttori-wiki/compare/v5.1.0...v5.2.0) - 2023-04-12

- 🧰 Add support for per route middleware through the configuration.
- 🎁 Update dependencies

## [5.1.0](https://github.com/uttori/uttori-wiki/compare/v5.0.3...v5.1.0) - 2023-04-05

- 🧰 Add support for overriding route handlers.
- 🧰 Do not allow saving without content.
- 🧰 Expose session data to view models.
- 🎁 Update dependencies

## [5.0.3](https://github.com/uttori/uttori-wiki/compare/v5.0.2...v5.0.3) - 2022-11-22

- 🪲 Creating new documents was not correctly checking for existing documents and showing an `undefined` flash message.
- 🛠 Clean up some types that weren't as specific as they could be.
- 🎁 Update dependencies

## [5.0.2](https://github.com/uttori/uttori-wiki/compare/v5.0.1...v5.0.2) - 2022-05-30

- 🧰 Add `production` configuration object, useful for development.
- 🛠 Restoring history correctly renders the edit page.
- 🎁 Update dependencies

## [5.0.1](https://github.com/uttori/uttori-wiki/compare/v5.0.0...v5.0.1) - 2022-05-22

- 🛠 Redirects will correctly handle line breaks when submitting form a form.
- 🎁 Update dependencies

## [5.0.0](https://github.com/uttori/uttori-wiki/compare/v4.2.2...v5.0.0) - 2021-12-26

- 🧰 Change `POST` / `PUT` routes to separate routes to separate creation from modification.
- 🧰 Add flash message support when used with Express Session through `request.wikiFlash(key, value)`.
- 🧰 Added `redirects` document option. Allows adding URLs to redirect to the current page.
- 🛠 Added `use_cache` configuration option. Enables `Cache-control` headers reducing server load, but breaks sessions. Cache is always disabled on the `/edit` and `/new` routes. Defaults to `true`.
- 🛠 Added `handle_not_found` configuration option. Allows the middleware to capture fall through routes as a `404 not found` handler when enabled. Defaults to `true`.
- 🎁 Update dependencies

## [4.2.2](https://github.com/uttori/uttori-wiki/compare/v4.2.1...v4.2.2) - 2021-11-28

- 🧰 Add Support for Open Graph images on documents

## [4.2.1](https://github.com/uttori/uttori-wiki/compare/v4.2.0...v4.2.1) - 2021-11-28

- 🧰 Add Support for Open Graph images

## [4.2.0](https://github.com/uttori/uttori-wiki/compare/v4.1.1...v4.2.0) - 2021-11-27

- 🧰 Add Support for previewing content
- 🛠 Use `cors` to help prevent spam
- 🛠 Use `flatMap` rather than `.map().flat()`
- 🎁 Update dev dependencies

## [4.1.1](https://github.com/uttori/uttori-wiki/compare/v4.1.0...v4.1.1) - 2021-01-30

- 🛠 Empty searches were missing the `searchResults` view model key rather than the expected array.

## [4.1.0](https://github.com/uttori/uttori-wiki/compare/v4.0.0...v4.1.0) - 2021-01-21

- 🛠 Metadata was not being filtered without a document.
- 🛠 Remove unused proxy check.

## [4.0.0](https://github.com/uttori/uttori-wiki/compare/v3.4.2...v4.0.0) - 2021-01-17

- 🧰 Add ESM Support
- 🧰 Add explicit exports
- 🧰 Remove EJS dependencies
- 🧰 Remove Ramda dependencies
- 🧰 Add support for `edit_key` and `public_history` configuration for a blog like use case
- 🧰 Add support for only saving defiend keys with `allowedDocumentKeys`
- 🧰 Move cache times to config
- 🧹 Clean up some methods to be inline
- 🧹 Many small cleanup tasks around not using the root as the URL
- 🛠 Express Middleware configuration is now in the config
- 🛠 Use `COUNT(*)` for counts rather than fetches
- 🎁 Update dev dependencies

## [3.4.2](https://github.com/uttori/uttori-wiki/compare/v3.4.1...v3.4.2) - 2020-12-31

- 🧰 ESLint cleanup
- 🧰 Make `debug` an optional package
- 🎁 Update dev dependencies

## [3.4.1](https://github.com/uttori/uttori-wiki/compare/v3.4.0...v3.4.1) - 2020-11-15

- 🎁 Update dev dependencies
- 🎁 Update README badge URLs
- 🧰 Change how types are made and rebuild types
- 🧰 Created this file
