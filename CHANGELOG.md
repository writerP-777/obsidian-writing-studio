# Changelog

All notable changes to Writing Studio are documented here.

---

## [Unreleased]

### Changed
- The merge dialog and its notices no longer say the second file goes to the trash. They now say it is removed following your "Deleted files" setting in Obsidian, which is also true when that setting is "Permanently delete".

### Fixed
- Sprint messages now use the right word for the count: "+1 word" and "Sprint started: 1 minute", not "+1 words" and "1 minutes". This covers the sprint overlay, the sprint notices, and the binder's sprint control, in every language.
- **Merge with next section** no longer leaves text in the manuscript twice when the second file cannot be removed (for example, because another program holds it open). The merge is undone, both sections stay as they were, and a notice says so. Before, the first section kept the merged text while the second file stayed in the binder, and the notice could still say it was in the trash.

---

## [4.1.0] - 2026-11-22

### Added
- A sprint can now run on a word count goal with no time limit. Choose **No time limit** in the sprint dialog and set a goal: the clock counts up and the sprint runs until you stop it.
- With a word count goal, the sprint overlay shows your progress as "312 / 500 words". Reaching the goal is announced once, with a notice and the tone if sound notifications are on, and the sprint keeps running.

### Changed
- When a sprint's time runs out, the summary no longer opens over your document. The overlay changes to **Finished** with the words written and the minutes, and the summary opens when you click **View summary**. You can keep typing through the end of a sprint. Pressing the stop button still opens the summary at once.
- Clicking a button on the sprint overlay no longer takes the cursor out of your document.
- A sprint is recorded with the time actually written. A sprint stopped early used to be logged at its planned length, which also understated its words per minute.
- The sprint dialog's button now reads **Launch sprint**.

### Fixed
- The binder's sprint control and the Launcher's sprint card now return to their idle state as soon as a sprint's time runs out.
- The Focus mode toolbar no longer keeps showing a clock after a sprint has ended.

---

## [4.0.1] - 2026-11-18

### Fixed
- Plural phrases in Arabic and Russian now use the right form for every count. Several, including the "writing days" count in the Launcher, showed in English at some counts.
- Pressing Enter in the Add source and project dialogs now submits them when the dialog is open in a pop-out window.
- The README and the in-app help are corrected: Pandoc is needed only for PDF, Word, and RTF export; the writing modes table describes what each mode does; installing from Community plugins is documented.

### Changed
- The bundled translation library (i18next) is updated to version 27.

---

## [4.0.0] - 2026-10-21

Writing Studio is now built for nonfiction: sources and citations from the notes already in your vault, a synopsis on every section and an Outline of the argument, split and merge and project-wide find and replace, and a deadline with the words a day to meet it. Nothing existing changes — every project, setting, and file opens exactly as it did in 3.2 — and the Obsidian minimum stays at 1.13.0. The major number marks the new direction, not a break.

### Added
- Every manuscript document can now carry a synopsis: one or two sentences on what the section argues or covers. Right-click a document in the binder and choose **Edit synopsis…**, or edit the `synopsis` property in Obsidian's Properties panel. A **Show synopses** button in the binder toolbar puts each synopsis under its title, and the row's hover tooltip lists it with the other properties the binder reads.
- A new **Outline** view, opened from the project card in the Launcher, the binder toolbar, or the **Open outline** command, lays the active project out as a table: section, synopsis, status, words, goal, and progress, with parts collapsible and carrying subtree totals. Synopsis, status, and goal are editable in place and write the same document properties the binder uses. A status filter narrows the table, the footer counts sections still missing a synopsis, and **Copy outline** copies the whole thing as an indented list of titles and synopses for a book proposal or an email to an editor.
- Citations from the research already in your vault. Any note with a `citekey` property is a source — literature notes from Zotero Integration or the Citations plugin work as they are — and the fields are read under the names those tools and plain writers use. Cite with Pandoc's `[@smith2020, p. 12]`, narrative `@smith2020`, or a wikilink to the source note whose alias is the page (`[[Smith 2020|p. 12]]`). Every export format carries the formatted citations and a works-cited page listing only what was cited: PDF, Word, and RTF through Pandoc's citeproc with a generated bibliography; HTML, Manuscript, EPUB, Markdown, and the compile preview through a built-in Chicago formatter. A new **Citation style** setting chooses Chicago author-date (default), Chicago notes (each citation becomes a footnote, full form first then short, with a bibliography; a compact notes style ships with the plugin so Pandoc needs no download), or a custom `.csl` file for Pandoc formats. The export dialog reports "12 citations to 8 sources" before you export and names any key that matches no source; such a citation is left visible as `[@key?]` rather than dropped.
- An **Add source** form — the **Add source** button beside the binder's Research tab, **Add source…** in a research note's context menu, or the **Add source** command — writes a citable research note from a few fields (type, title, authors, year, and what the type needs), generating the citation key so nobody types YAML. An **Insert citation** picker — in the editor's right-click menu and as a command — searches author, year, and title and inserts the citation at the cursor with an optional page.

- **Split section here…** in the editor's right-click menu (and the **Split section at cursor** command) moves everything from the cursor to the end of a manuscript document into a new section placed right after it in the binder, with the same status and type and its own order. The dialog suggests a title from the heading at the cursor, or the heading the new section starts with, or the current title numbered. Reference footnotes travel with the half that uses them and are copied when both halves do.
- **Merge with next section…** in a binder document's right-click menu appends the following document to it after a blank line, keeps the first section's properties, folds a footnote the two share back into one note and renumbers labels that clash with different text, and sends the second file to the trash by your "Deleted files" setting so it can be brought back. A toggle adds the second title as a heading at the join, skipped when the second section already starts with that heading.
- **Find and replace in project**, from a binder toolbar button or the command, lists matches by section with the surrounding line and a checkbox each, counts them ("14 matches in 6 sections"), offers match case, whole word, and an option to include research notes, never searches properties or code, replaces the ticked matches or all of them, skips and names any file edited since the search, and keeps an **Undo last replace** that restores every touched file exactly until the next replace or restart.
- **Rename citation key…** on a source note in the Research drawer (and the **Rename citation key** command) changes a source's `citekey` and rewrites every `@oldkey` citation in the project's manuscript and research notes, after showing where the key is used and checking the new key against every key in use. Wikilink citations and other projects are untouched.
- A project **Deadline**, set in the create- and edit-project dialogs directly under the total word count goal with a date picker, and **Writing days** (seven day buttons, Monday to Friday unless changed). With both a goal and a deadline, the Launcher project card shows the days left and the words a day needed to finish on time — the words still to write divided by the writing days left counting today, rounded up, the deadline day always counting — with a tooltip that explains the sum. With a deadline alone it shows the countdown; once the goal is met, the days to spare; after the date, the words still to go. The Writing dashboard gains Deadline and Per writing day stats, and the status bar's project words item appends the pace ("· 1,734/day"). Projects without a deadline look exactly as before.

### Changed
- Dialog keyboard flow: **Add a source** opens with the cursor in the Title field and **Edit project** / **Create project** with the cursor in the title, and Enter in any single-line field of either dialog saves. Textareas, dropdowns, and the writing-day buttons keep their own Enter behavior.
- Empty states now say what to try next. Find and replace: "No matches. Check the spelling, or turn off Match case and Whole word." The citation picker: "No sources match. Try part of the author's name, the year, or a word from the title."
- The WordPress connection-test badge, the "already published" notice, and the sprint Stop button use the theme's own red, green, and orange tokens instead of fixed colors, which read at about 2.5:1 on a light background.
- README screenshots refreshed for 4.0.0: the edit-project dialog (rename toggle, deadline, writing days), the Launcher project card, the binder toolbar, and the binder right-click menu, plus new pictures of the Outline, Find and replace, Add a source, and Insert citation. (#394)
- The in-app help, which embeds the README, now drops the centered HTML figures as well as Markdown images, so no broken pictures appear inside Obsidian.

### Fixed
- In the Insert citation picker, the magnifier icon no longer sits on top of the placeholder text in the search field.
- Footnotes are no longer dropped by HTML, Manuscript, and EPUB export. Reference footnotes (`[^1]` with a definition) and inline footnotes (`^[text]`) are numbered per chapter; HTML and Manuscript gather them under a Notes heading at the end, grouped by chapter, and EPUB keeps each chapter's notes with the chapter in the markup reading systems use for popups.
- Pandoc exports (PDF, Word, RTF) now receive the same Obsidian-markdown cleanup the other formats get: wikilinks reduce to their text, embeds are removed, highlights are unwrapped, and callout markers are dropped. A Word export previously showed literal `[[Note]]` brackets.

---

## [3.2.0] - 2026-10-12

### Changed
- Renaming a project now renames its folder. Changing the title in the edit-project dialog renames the project folder to match and moves every file with it; a hint under the title field shows the folder name before you save, says when characters not allowed in folder names (`\ / : * ? " < > |`) are replaced with `-`, and the save is refused with a message if a folder with that name already exists. An **Also rename the project folder** toggle in the dialog, on by default, lets you change the title alone. The reverse works too: renaming the project folder in Obsidian's file explorer updates the project's title, as long as the title and folder name matched beforehand — a title set apart from its folder is never overwritten. (#391)

### Fixed
- A project whose folder had been renamed or moved while Writing Studio could not follow (outside Obsidian, or before the rename handler existed) kept a stale folder path in its record, so the binder, word counts, and writing log looked at the wrong place and a save would write the record back to the old location. The folder the record sits in is now treated as the truth and the record is repaired silently on load. (#391)

---

## [3.1.0] - 2026-08-31

### Changed
- Settings are now searchable from Obsidian's settings search: the whole settings surface moved to Obsidian 1.13's declarative settings API. The former tabs (Focus mode, Typography, Sprint, Export, Writing log, WordPress, Help) are now navigable sub-pages, with the General settings at the top level. WordPress sites are managed as a native list — add with the **+** button, remove with the row's delete button — and each site opens as its own page. The default project folder field now suggests real vault folders as you type. Numeric settings show an inline error for out-of-range input instead of silently ignoring it. Requires Obsidian 1.13.0 or newer; older Obsidian versions keep 3.0.2. (#259)

---

## [3.0.2] - 2026-08-30

### Fixed
- PDF export now finds LaTeX engines and pandoc that are installed but invisible to the app's PATH — the common case on macOS, where Dock-launched apps don't see the shell PATH, so a working TeX Live install (`/Library/TeX/texbin`) or Homebrew pandoc was reported missing. Common install locations are searched automatically, and a new **PDF engine location** setting accepts a folder containing the engines or a full path to one engine binary for installs anywhere else. Pinned-engine behavior is unchanged: a pinned engine that is truly absent still fails by name. (#344)

---

## [3.0.1] - 2026-07-20

### Fixed
- Chinese and Japanese text is now counted correctly: every Han character and kana counts as one word (你好 = 2 words), the same convention Obsidian's own counter uses, with full-width punctuation (。、！) counting zero. The shared counter feeds every surface — status bar, word-count frontmatter, goals, sprints, stats, and the export title page — so all of them correct together. Existing Chinese and Japanese documents will show higher (accurate) counts on their next edit; goals set against the old undercounts may want revisiting. Korean and all spaced languages are unchanged. (#297)

  > Thank you for taking the time to report this, and for the clear example — '你好' counting as one word instead of two pointed straight to the cause. You've made Writing Studio better for every writer working in Chinese and Japanese, and I'm grateful for it. The fix counts each Han character and kana on its own, the way Obsidian's own counter does, so your character counts will line up as you'd expect. Thanks again for helping strengthen the plugin. — Don

### Changed
- Internal code consolidation, no behavior change: one shared home for path helpers, the illegal-filename-character rule, and the typed-name validation core; `binder-compile` gains a parser like the other frontmatter keys; the document status list is single-sourced. (#276)

---

## [3.0.0] - 2026-07-06

### Changed
- **The binder now reads your folders directly — the project folder tree is the manuscript structure.** The filesystem owns membership, hierarchy, and order; files created, renamed, moved, or deleted outside Obsidian (including in Windows Explorer) appear correctly with no scan or import step, closing the whole class of binder-out-of-step bugs (#219). The first time an existing project is opened, its folders are arranged to match what the old binder showed (see the migration entry below), and a one-time notice explains the change after the first arrangement that actually does anything. `_binder.json` files remain on disk untouched as the dormant restore source; new projects never create one. The redesigned binder is the only binder — the experimental toggle that previewed it is gone. (#233, ADR 0001)
- The binder's folder order marker is tilde-delimited (`020~ Part One`). The tilde makes plugin-written markers unmistakable, so a folder name that happens to start with a number — `2023 files` — is always treated as a plain name: displayed in full, sorted naturally, and never renamed by a reorder. Reordering a folder rewrites only the marker; the name as typed stays byte-identical behind it. (#239)
- Project templates scaffold real structure: the book template's part is a real folder, documents carry their order, status, and compile settings in frontmatter (`binder-order`, `binder-status`, `binder-compile`, `word-count-goal`), and a document's filename is its title. (#233)
- The launcher's project row is identical to the binder's: the same project dropdown (now carrying a project-switch chevron on both surfaces) with the same boxed "+", pencil, and trash buttons grouped at its right edge. It replaces the launcher's separate project-name line, icon-menu switcher, and choose-a-project dropdown. (#233 audit)

### Removed
- The "Scan project folder for new files" command and binder scan button, the "Add to writing project" file-menu action and its modal, group/part structural items, "Remove from binder", and the "Include research notes" export option — all artifacts of the retired `_binder.json` model. Membership is location now: adding a file to a project is moving it into the project folder, Research never compiles (the zone boundary is the compile boundary), and folders are the structure. The per-document word count goal similarly has one home: the `word-count-goal` frontmatter key, read and written by every surface. (#233)

### Added
- Export title choice: the export dialog gains a Title dropdown that names the export everywhere at once — the filename, the title page, and the file metadata (epub title, cover, and table of contents; HTML and manuscript page titles) are always identical. A folder export offers "Folder name" (the default — the file opens with only the folder's display name), "Project — folder", "Project name", and "Type your own title"; other exports offer the project name and a custom title. Choosing a custom title reveals a field for typing it, and Export waits until one is entered. "Preview compiled manuscript" now renders exactly what the export will produce — the same documents, headings, title page, and title as the dialog's current selections, including folder exports and the folder-names-as-headings option — and proceeding to export from the preview keeps those selections. (#243, #244, #260)
- Silent migration: a project whose legacy `_binder.json` still differs from its files migrates automatically on activation — no prompt, no preview, no user action. Legacy groups and parts become real folders (created with order markers, or matched to existing folders by name; a matched plain folder gets its marker attached in place, one that already carries a marker keeps it), documents move into them **keeping their filenames** — nothing is ever renamed to a stored title — and per-document metadata lands in frontmatter (`binder-order`, `binder-status`, `binder-type`, `word-count-goal`, and `binder-compile: false` for legacy compile exclusions), writing only keys not already set: values you set yourself always win, re-checked at the moment of writing. When two documents would need the same name in one folder, the later one (in legacy order) simply stays where it is and is ordered there — a file's name is never silently changed and nothing is ever displaced. A folder the old binder recorded documents inside — invisible to the old format as an item — receives an order marker placing it just before its earliest recorded document, so it never sinks below the documents it used to hold; a folder alone in its group is never renamed for ordering it doesn't need. Every operation is independently atomic and the pass is resumable: an interruption is recovered by simply re-running, which happens on the next project activation. Failures are tolerated quietly (sync locks are routine); only an operation that keeps failing produces a single plain-language notice, once. Migration can create, move, and rename — it never deletes anything, no code path can alter document prose, and `_binder.json` is never modified. (#230, #231, ADR 0001 slices 6–7)
- Restore previous binder layout: a command that undoes the migration's **layout** — documents return to their pre-migration locations (their old folders are recreated if needed), order markers come off matched folders, and folders the migration created remain behind empty rather than risk deleting anything. Computed from the preserved `_binder.json`, so it needs no journal; a document you have since moved or renamed is skipped and reported, never guessed at. This is a layout restore, not a full revert — frontmatter written by migration stays (it is indistinguishable from values you set yourself). After a restore, downgrading the plugin finds the vault laid out the way the classic binder expects. A restore also sticks: the choice is recorded in the project itself (it travels with the vault and survives reinstalls), so a restored project is never automatically rearranged again. (#231, #233)
- Compile and export from the manuscript zone: "Entire project" export and the compile preview read the project folder tree directly — every manuscript-zone document, depth-first in binder order — instead of the retired `_binder.json` records (whose stale paths previously made whole-project export silently drop documents). The zone boundary is the compile boundary: Research and Exports never compile. Documents marked `binder-compile: false` are excluded from the preview and every format. Document titles come from the filename. A new default-off export option, "Include folder names as headings", inserts each folder's display name as a heading at its depth and shifts document headings one level below (off, output is unchanged — documents stay flat `#` headings). Right-clicking a manuscript folder offers "Export folder": the same export dialog scoped to that folder's subtree, heading depths measured from that folder and the export titled after the folder by default (see the export title choice above). Epub chapters follow the same order and exclusions (folder headings do not apply to epub). (#232, ADR 0001 slice 8)
- Context menu and metadata editing in the binder: right-click any row (F2 renames, Shift+F10 opens the menu from the keyboard) to rename, set or clear status (`binder-status`, shown live as the left-edge stripe), set a word count goal, set or clear an optional document type (`binder-type`, shown in the hover tooltip), exclude a document from compile (`binder-compile: false`, row dims; re-including removes the key), create a new document or folder, or delete to the trash (respecting the app's "Deleted files" setting, with a confirm that states a folder's contained file count). Renames go through one atomic operation so links heal; a folder keeps its order marker, a document keeps its `binder-order`, and a file's extension is never editable from the binder. Invalid names — forbidden characters, trailing space or period, or a name already taken — are rejected with a specific message, never silently altered. New items are created without an order value and sort naturally; ordering starts with the first drag. Toolbar buttons create documents and folders at the manuscript root; a folder's menu creates inside it, a document's menu creates beside it. Research rows offer only rename, create, and delete; Exports rows only delete; non-markdown files only rename and delete. The frontmatter `word-count-goal` key is the sole goal authority — the goal modal, the inline goal banner, the status bar, and the targets dashboard (which lists the manuscript zone) all read and write it directly. (#229, ADR 0001 slice 5)
- Structural moves in the binder: dragging physically moves files and folders. Dropping between rows of any visible group moves the item there (one atomic rename, links auto-heal); dropping onto the middle of a folder row nests the item at the end of that folder (collapsed folders expand after a short hover); dropping on the empty space below the manuscript promotes to the project root; a folder drag carries all its children. Markdown documents also move both ways between the manuscript and Research — drop onto the Research drawer tab (hovering it opens the drawer) or a folder inside it; Research never receives ordering writes, so an untouched Research folder stays naturally sorted. Drops into Exports are refused with an explanation (it is output-only), folders cannot cross zones, a folder cannot be dropped into itself, nesting under a document is never offered, and non-markdown files never drag. A failed move (for example, a name collision at the destination) is reported and leaves nothing half-moved. (#228, ADR 0001 slice 4)
- Drag-to-reorder in the binder (manuscript zone, among siblings): dropping a document writes its position as an integer `binder-order` frontmatter key; dropping a folder renames its tilde-delimited name marker (links auto-heal, the displayed name never changes). Writes are lazy and minimal — a single midpoint value when a gap exists, `next − 10` at the front, `prev + 10` at the back; only when a group has no usable gap (first reorder of a never-ordered group, exhausted gap, duplicate values) does that one sibling group renumber as 10/20/30. Document filenames are never touched for ordering, and non-markdown files never receive writes. Drop position shows as an accent line between rows. (#227, ADR 0001 slice 3)
- Resources drawer: Research and Exports pinned below the manuscript tree as drawer tabs with live file counts (every visible file in the folder, not just markdown). Clicking a tab opens that zone's tree — markdown and viewable files open in a tab, anything the app cannot display opens in the system default app — and clicking the open tab collapses the drawer. Open state and last-open tab persist per project as a view preference. Empty zones show quiet placeholder text; a missing Research or Exports folder simply shows a count of zero (nothing is created). (#226, ADR 0001 slice 2)
- The redesigned binder view: renders the active project's folder tree directly instead of `_binder.json`. Documents order by an integer `binder-order` frontmatter key and folders by a tilde-delimited name marker (`020~ Part One`, stripped in display) on one shared number line; anything without a value sorts naturally at the end of its group. Files created, renamed, or deleted outside the app — including in Windows Explorer — appear correctly with no scan. Rows show status as a left-edge stripe (from `binder-status`), documents excluded from compile (`binder-compile: false`) and non-markdown files render dimmed, folders carry document-count badges behind a toggle, and hovering shows the on-disk name plus the frontmatter the binder reads. (#225, ADR 0001 slice 1)

## [2.11.0] - 2026-07-03

### Added
- The document folder of an existing project can now be renamed. The edit-project modal gains a "Document folder" field (prefilled with the project's current folder, `Chapters/` for projects created before 2.10.0); changing it renames the folder in the vault and moves its files with it. Invalid names are rejected with a specific message — empty, the reserved `Research`/`Exports` names, filesystem-forbidden characters, trailing spaces or periods, or a folder that already exists (a change of capitalization only is allowed). A failed rename is always reported, never silent. (#204, Phase 2)

### Fixed
- The launcher's 10-second stats refresh no longer throws an unhandled error when a full panel re-render (from a mode, focus, typography, or sprint change) lands while the refresh is computing the streak — the tick now detects the re-render and skips patching the replaced elements. (#220)
- Renaming a folder in the file explorer now updates the plugin's records to match: binder entries pointing under the renamed folder are rewritten in one pass, a project's stored location follows when the project folder or one of its ancestors is renamed, and the stored document folder name follows when the document folder itself is renamed — so new documents no longer re-create the old folder. Previously the binder healed itself file by file but the project records went stale. (#204, Phase 2)
- Moving a document to a different folder no longer overwrites its binder title with the file name. The title now only updates when the file itself is renamed, so custom binder titles (for example "Chapter One" on a file named `Part 1 - Chapter 1.md`) survive folder renames and moves. (#204, Phase 2)

## [2.10.0] - 2026-07-01

Also updates the bundled runtime dependencies (i18next 26.3.3, CodeMirror view 6.43.4 / state 6.7.0).

### Added
- A PDF engine setting (Settings → Export) for choosing the engine Pandoc uses for PDF export: auto (the default, unchanged behavior — an installed LaTeX engine picked to match the requested font), or a pinned `xelatex`, `lualatex`, `pdflatex`, or `wkhtmltopdf`. Pinning `wkhtmltopdf` produces PDFs without any LaTeX installation; since it takes its typography from HTML/CSS rather than LaTeX's `mainfont`, the export font setting does not apply on that path and a notice says so when a font is set. A pinned engine is strict: if it is not installed, the export fails with a message naming that engine instead of silently substituting another. (#203)

### Fixed
- New writing projects now store their documents in a folder named for the project type instead of a folder always called `Chapters/`: book → Chapters, series → Articles, blog → Posts (with the year subfolder unchanged, e.g. `Posts/2026/`), journal article → Sections, magazine article → Sections, blank → Documents. The folder name is stored per project (`documentFolder` in `_project.json`), and everything that creates documents — template scaffolding and adding documents to the binder — respects it. **Existing projects are untouched:** a project without the stored field keeps using `Chapters/` exactly as before, and no files are moved. An optional migration for existing projects remains tracked in #204. (#204, Phase 1)

## [2.9.0] - 2026-06-16

### Changed
- Reworded input placeholders for clarity and nonfiction fit. The new-project title placeholder is now "Name your project" instead of the fiction-oriented "My novel", and the project word count goal placeholder reads "Optional (no goal if blank)" instead of a bare "50000" that could be mistaken for a saved value. Example placeholders across the plugin (per-document word count goal, custom font name, export cover image) now use a consistent full-word "Example:" cue, translated and sentence-cased in all 12 locales, replacing the mixed "E.g."/"e.g."/"Ex." abbreviations. Placeholders that intentionally echo a real default (project folder, PDF font, Pandoc path, locale, WordPress URL) are unchanged. (#194)

### Fixed
- New and added documents now default to a document type that matches the project type instead of always being created as chapters: book → chapter, series → article, blog → article, journal article → section, magazine article → section. This applies wherever a document enters a binder — creating one in the binder, adding an existing file, and the folder-scan import. The global default document type setting is now the fallback for blank projects only and is labeled as such; the per-project default takes precedence for typed projects. "Change type" recovery is unchanged. The book-centric `Chapters/` folder name is tracked separately in #204. (#193)
- PDF export now selects a LaTeX engine that matches the requested font instead of relying on Pandoc's `pdflatex` default. When a custom font is set it prefers `xelatex`, then `lualatex`, so the font is actually applied; if only `pdflatex` is available it still produces the PDF and notifies that the font was dropped rather than failing. When no LaTeX engine is installed, the error now names the missing PDF engine and points to a LaTeX distribution (MiKTeX / TeX Live) instead of blaming Pandoc, which had already run successfully. DOCX and RTF export are unchanged. A configurable preferred-engine setting, including a non-LaTeX `wkhtmltopdf` path, is tracked separately in #203. (#201)

## [2.8.0] - 2026-06-13

UX improvement cycle from the 2026-06-12 product-experience review (issues #153–#171).

### Added
- **Binder control strip.** A two-row strip at the top of the binder panel brings the high-frequency writing controls to where document selection happens, ending the launcher/binder tab-flipping: a Draft / Edit / Review segmented control (clicking the active mode clears to normal), Focus and Typography pill toggles, a sprint chip (menu with the set-up modal and 10/15/25-minute quick starts; an armed sprint shows a ready chip with its duration), and a "..." menu with the six occasional actions (export, publish, preview manuscript, targets dashboard, writing dashboard, writing log). The launcher keeps its copies of all controls. Mode, focus, typography, and sprint changes are now announced as events (new `StudioEvents` hub, same pattern as the project-state events), so the strip, launcher, and status bar stay in sync no matter where a change originates — the launcher's manual after-click refreshes were removed in favor of the events. (#162)
- Groups and parts can now be created by hand — previously they only existed via project templates. The binder toolbar gains a folder-plus button (new group or part at the root) and every item's context menu offers "New child group" / "New child part". Structural items have no backing file; clicking one expands or collapses it. A document's type (chapter, section, article, note) can also be changed after creation via "Change type" in the context menu — the icon updates immediately. File-dependent context menu actions (open, duplicate, move to research, publish) are no longer shown on groups and parts. (#157)
- "Remove from binder" in the document context menu — the inverse of "Add to writing project". It removes the binder entry while the file stays untouched in the vault; nested documents move up to take the removed entry's place. The confirm modal notes that the entry's status, word count goal, and export setting are lost. The existing delete action is unchanged but relabeled "Delete document and file" so the two are unambiguous. (#158)
- A first-run empty state in the launcher: with no projects yet, the project card explains the project/binder model and offers a prominent "Create your first project" button instead of the bare "No project selected" text. The card disappears once a project exists. (#166)
- "+ document" and "New child document" now prompt for a title before creating the document, prefilled with the previous automatic "Untitled <time>" name so pressing Enter is all it takes to keep the old fast path. New documents also honor the default document type setting instead of always being created as chapters. Untitled timestamps no longer propagate into the targets dashboard, compile preview headings, and WordPress post titles unless deliberately accepted. (#160)
- Writing projects can now be deleted. A trash icon next to the edit icon in the launcher project card and the binder's project selector removes the project from Writing Studio after confirmation — the project folder, its documents, `_project.json`, and `_binder.json` all stay untouched in the vault. If the deleted project was active, the launcher and binder fall back to their no-project states. (#155)
- Writing projects can now be edited after creation. A pencil icon in the launcher project card and next to the binder's project selector opens the project modal in edit mode — title, author, description, and total word count goal can all be changed (clearing the goal field removes the goal). The project folder keeps its original name. The status bar project goal bar now also refreshes immediately on project edits and switches. (#154)
- The create-project modal now collects the author (prefilled from the author name setting) and an optional total word count goal. The goal was previously displayed in the launcher, status bar, and writing dashboard but could not be set anywhere in the UI. The unused `dailyWordCount` and `deadline` project goal fields were removed from the data model. (#153)

### Fixed
- Selected states are now legible in light themes. The selected writing-mode button, an active Focus/Typography toggle, the launcher's call-to-action buttons, the active settings tab, and the binder keyboard-focus outline hardcoded white text on the accent fill, which washed out in light themes whose accent resolves to a pale colour. They now pin an explicit high-contrast violet (`#6d28d9` on white) in light mode via `.theme-light` and `prefers-color-scheme: light` scopes; dark mode keeps its theme-adaptive accent, re-asserted under `.theme-dark` so the light fallback can never bleed onto it. (#191)
- The writing dashboard's recent-sprints table now omits abandoned sprints (0 words written) that previously filled it with `0` / `0-WPM` rows. This is a display-only filter — sprint history storage, retention, and streak calculations are unchanged, and the Today card still counts every completed sprint regardless of words. (#170)
- The writing log's 30-day chart no longer spends a full row on every inactive day. Runs of consecutive quiet days collapse into a single compact row showing the date range and a quiet-day count, while days with activity render exactly as before (words, sprints, proportional bar). A window with no activity at all shows a short empty-state message instead of an empty chart. (#169)
- The sprint set-up modal has one duration control: the custom minutes input appears only when "Custom…" is chosen in the dropdown — previously both inputs were always visible and the last edit silently won. The per-sprint word goal also defaults to empty (no goal) instead of prefilling the global daily word goal. (#168)
- The export modal warns inline when PDF, DOCX, or RTF is selected and the configured Pandoc binary cannot be found — previously the failure only surfaced after clicking Export. The check is asynchronous, runs once per modal, only for Pandoc formats, and the export attempt remains allowed. The scope dropdown also no longer truncates "Entire project (in binder order)". (#167)
- The focus mode toolbar chip no longer floats mid-column over dimmed draft text. It is anchored in the bottom-right editor margin with a solid themed background, and the editor reserves scroll room so the end of the document can always be scrolled clear of it — with or without typewriter scroll. (#165)
- The launcher project card shows the project name once — with multiple projects, the switcher is now an icon-only menu next to the name instead of a dropdown that echoed the same title. Single-project vaults are unchanged. (#164)
- "Set word count goal" now edits the binder item's goal when the document is in the active project's binder — previously it read and wrote only frontmatter, so for binder documents it showed the wrong current value and saving had no effect (the binder goal silently took precedence). Frontmatter is still used for files not in any binder. (#156)
- The binder's "drop here to promote to root" zone now appears only while a drag is in progress, instead of sitting permanently under the document list. (#161)

### Changed
- Copy fixes from the review. The targets dashboard modal is now titled "Targets dashboard" (was "Chapter targets dashboard") to match the glossary term used everywhere else — binder items are not only chapters. "Pandoc" is now capitalized as the proper noun it is in the three export format labels (PDF / Word / RTF) and the PDF-requires-Pandoc notice, across all 12 locales. (#171)
- Clicking a document in the binder now opens it immediately — the 250 ms disambiguation delay is gone. Rename moved from double-click to the context menu and the F2 key (when a row has keyboard focus), matching Obsidian's file explorer; the inline edit itself is unchanged (Enter commits, Escape cancels, file and frontmatter renamed as before). (#159)
- Launcher mode buttons, binder document type icons, and the status bar mode pill now use Lucide icons instead of emoji, matching the icon language of the rest of the plugin. The status bar pill is hidden when no writing mode is active rather than reading "— mode". (#163)

---

## [2.7.0]

Post-audit improvement release: six structural and UX improvements from the 2026-06-12 fresh-eyes review (issues #138–#143, PRs #144–#148), the startup-gating fix (#150), and documentation corrections.

### Fixed
- **"Open on startup" now actually gates startup.** Since 2.6.0, the saved writing mode (and persisted typography) was restored on every Obsidian launch regardless of the toggle — restoring draft mode would even collapse the sidebars at launch — and Writing Studio status bar items always appeared. Session restore is now tied to Writing Studio's own launch: with the toggle on, the studio launches and restores at startup as before; with it off, Obsidian opens completely clean, and your last session's mode and typography are restored when you launch the studio yourself (feather icon, launcher command, or switching a mode). (#150)

### Added
- **Keyboard navigation in the binder.** The binder tree is now fully keyboard-operable: Up/Down move through visible items, Right expands a group or steps into it, Left collapses or climbs to the parent, Enter opens a document or toggles a group, and Shift+F10 (or the menu key) opens the item's context menu. Keyboard position survives expand/collapse re-renders, and the tree carries proper ARIA roles. The folder sidebar's existing list navigation is unchanged. (#143)

### Changed
- Project state changes (active project switched, binder saved, project created or edited) are now announced by the project manager itself, and the binder and launcher panels subscribe to them — replacing the scattered manual view-refresh calls. Panels update consistently no matter where a change originates. (#138)
- Two command palette entries renamed for clarity and consistency: "New writing project" → "Create new writing project", and "Add files copied to project folder" → "Scan project folder for new files". Command ids are unchanged, so existing hotkeys keep working. All 12 languages updated. (#139)

### Internal
- The plugin entry point (main.ts) was decomposed: the 19 palette commands now live in a declarative registry (`src/commands.ts`), the four status bar items and their fixed ordering in `src/StatusBar.ts`, and the inline goal banner in `src/GoalBanner.ts`. New tests enforce command-table integrity (unique ids, valid i18n keys, sentence-case names) and the status bar ordering invariant. (#139)
- File access now goes through a narrow vault adapter (`src/VaultFiles.ts`) consumed by the project manager and both export engines, with an in-memory implementation for tests. The compile/export pipeline — frontmatter stripping, binder-title headings, research and export-exclusion filtering — is covered by automated tests for the first time. (#140)
- The five project templates are now declarative manifests applied by a single scaffolder (`src/scaffold.ts`); the per-template file-creation boilerplate is gone and template scaffolding (tree shape, sibling ordering, never-overwrite guard) is covered by tests. Adding a project type is now data entry. (#141)
- Removed the deprecated `setDynamicTooltip()` call on the focus dim opacity and line length sliders — Obsidian 1.13 always shows the slider value inline. (On Obsidian versions before 1.13 the value tooltip while dragging is no longer shown.)

### Internal
- Added a regression test that fails if the settings tab ever defines a member shadowing Obsidian's undocumented `SettingTab` internals — the failure mode behind the 2.6.1 blank-settings bug (#135).
- Pinned the `obsidian` typings dev-dependency to `^1.13.1` (was `latest`).

## [2.6.1]

### Fixed
- **Settings tab blank on Obsidian 1.13:** Obsidian 1.13 added a `renderTab()` method to its settings tab base class and made it the entry point for opening a tab. Writing Studio's settings tab had a same-named private helper that shadowed it at runtime, so the settings pane opened completely empty (no error). The helper is renamed and the settings render correctly again on all supported Obsidian versions. (#135)

## [2.6.0]

Consolidated release covering all 15 fix units from the June 2026 full code audit (issues #104–#118, PRs #119–#133). The automated test suite grew from 53 to 105 tests.

### Fixed — critical
- **Project creation data loss:** Creating a project with the same name as an existing one no longer silently overwrites the existing project's `_project.json` and `_binder.json` — it now refuses with a clear error.
- **Mode persistence never worked:** Typography mode and writing mode "persist across restarts" now function — the plugin's own shutdown code was erasing the saved state on every Obsidian exit.
- **Sprint accounting:** Word counts are correct when switching documents mid-sprint, and the "entire project" sprint scope option now actually does something.
- **PDF export:** Uses pandoc's default LaTeX engine as the README documents (previously hardcoded to wkhtmltopdf); pandoc paths containing spaces no longer break exports.
- **Focus mode font size:** The setting existed in the UI and README but was connected to nothing — it now works.

### Fixed — cross-cutting
- **Local dates everywhere:** All "what day is it" logic now uses the local clock instead of UTC. Evening writing sessions in the Americas no longer land on tomorrow's date — streaks, the Today card, and daily-note entries are correct.
- **Errors surface:** Failed vault operations (rename, move, delete) show a notice instead of silently doing nothing.
- **Performance:** The launcher no longer rebuilds itself every ten seconds (dropdowns stay open); searches cannot show stale results; disk-heavy paths use cached reads.
- **Export correctness:** One shared Markdown converter with table and image support across HTML, EPUB, manuscript, and WordPress output; no more empty EPUBs, phantom chapter splits from horizontal rules, or mangled lists and code blocks in WordPress publishing.
- **One word count:** The binder, status bar, folder sidebar tooltip, and manuscript title page now agree on the same word count for the same file.

### Fixed — UI behavior
- Deleting a binder document asks for confirmation before trashing the file and removing the binder entry.
- Binder search finds documents inside collapsed groups and expands them while searching.
- "Insert selection" in the folder sidebar inserts into the most recently active editor, not an arbitrary pane.
- Folder sidebar and compile preview panels survive workspace restore instead of coming back permanently blank.
- Jump-to-section in the compile preview works for non-Latin chapter titles (Chinese, Japanese, Korean, Russian, Arabic).
- The settings help tab no longer leaks a renderer component on tab switch or dialog close.

### Fixed — behavioral minors
- EPUB compression runs off the UI thread — large books no longer freeze Obsidian during export.
- Binder edits made from different views can no longer overwrite each other.
- Duplicating a document keeps its status, word count goal, and export inclusion.
- Numeric settings fields validate input instead of silently coercing junk; live-applied font sizes no longer flash intermediate keystroke values.
- The WordPress publish modal lists all categories on sites with more than 100.
- Renaming a binder item via double-click no longer navigates away on the first click.

### Added
- "Move up" / "Move down" in the binder context menu — a keyboard-accessible alternative to drag-and-drop reordering.
- ARIA listbox/option roles in the folder sidebar for screen readers.
- Manuscript and EPUB options in the default export format setting.
- Empty folder sidebar and compile preview panels offer "Choose folder" / "Load compilation" buttons.

### Changed
- Frontmatter writes go exclusively through Obsidian's `processFrontMatter` API (hand-rolled YAML writer removed).
- In-app help is trimmed to feature content — no more GitHub-only links and images that break inside Obsidian.
- EPUB covers get correct MIME types for `.webp` and `.gif` images.
- Custom typography font names are sanitized before being applied as CSS.

---

## [2.5.2]

### Fixed
- **WordPress settings:** Replaced deprecated `.setWarning()` button API with direct CSS class application (`mod-warning`), resolving an Obsidian community plugin scan error. Visually and functionally identical.

---

## [2.5.1]

### Fixed
- **Export from project views:** Exporting from the Launcher, Compile Preview "Proceed to export" button, or the "Export project" command now correctly defaults to "Entire project" scope. Previously these entry points defaulted to "Current document", which could produce a file containing only the title page when no document was actively focused in the editor. If "Current document" scope is selected with no document open, the export now aborts with a clear notice instead of silently writing a title-page-only file.

---

## [2.5.0]

### Fixed
- **Status bar word count goal:** Goals set via the Targets Dashboard (stored in the binder) now appear correctly in the status bar. Previously the status bar read only from frontmatter, which the Targets Dashboard never writes to, so dashboard-managed goals were invisible in the status bar.
- **Startup stuttering and UI delays:** Rewrote the plugin's startup sequence to suppress `active-leaf-change` handlers until the vault is fully ready, move the project word count bar update out of the hot event path, cache binder reads with a 500 ms TTL, and parallelize project loading. Resolves freezes and stutter on startup regardless of load order.

### Security
- Bumped dev dependency `brace-expansion` 5.0.5 → 5.0.6 (GHSA-jxxr-4gwj-5jf2, DoS via large numeric range). Dev toolchain only — no impact on plugin users.

---

## [2.4.5]

### Added
- **Notebook Navigator integration:** "Open in sidebar explorer" now appears in Notebook Navigator's folder context menus when Notebook Navigator is installed. Uses NN's public menu API (`registerFolderMenu`); completely inert when NN is not installed. Native Obsidian file explorer context menus are unchanged.

---

## [2.4.4]

### Fixed
- **Persistent startup delays and UI freezing under Lazy Plugin Loader:** When other plugins configured with LPL delays loaded after startup, each one triggered an `active-leaf-change` event. With no debounce, every event caused a full Launcher re-render that called `getTotalWordCount()` — which reads every file in the active project from disk sequentially. On a project with many chapters, a burst of plugin-load events saturated the vault I/O queue, freezing the Settings panel and sidebar views for up to 1–2 minutes. Fixed with two changes: (1) `refreshLauncher()` calls from `active-leaf-change` are now debounced with a 300 ms timer, collapsing rapid bursts into a single render; (2) `getTotalWordCount()` caches its result per active project and only re-reads from disk when a file is modified or the binder is saved, making subsequent renders instant.

---

## [2.4.3]

### Fixed
- **Startup delay regression introduced in v2.4.2:** The `window.setTimeout(fn, 0)` wrapper added to the `onLayoutReady` callback caused a noticeable delay on every startup — in normal load the callback is fired from the `layout-ready` event, and `setTimeout(0)` pushed all initialization work to the back of the macro-task queue, behind every other plugin's `layout-ready` handler. Removed the `setTimeout` wrapper; the `async` callback pattern is restored. The Lazy Plugin Loader stale-render fix from v2.4.2 (`refreshLauncher()` in the existing-leaf branch of `openLauncher()`) is unaffected and remains in place.

---

## [2.4.2]

### Fixed
- **Launcher panel stale render under Lazy Plugin Loader (first run):** On the first Obsidian startup after configuring Lazy Plugin Loader, the workspace restore calls `LauncherView.onOpen()` before `projectManager.initialize()` has run, leaving the panel showing "no project selected." `openLauncher()` then found the existing leaf and revealed it without re-rendering, so the stale state persisted whenever `active-leaf-change` did not fire (e.g. the launcher was already the active sidebar leaf). Fixed by calling `refreshLauncher()` in the existing-leaf branch of `openLauncher()`, matching the pattern already used in `openBinder()`.
- **Launcher and Binder fail to open on subsequent Lazy Plugin Loader starts:** On all runs after the first, the plugin loads after LPL's configurable delay, at which point `workspace.onLayoutReady` fires synchronously inside `onload()`. The async callback yielded at `await projectManager.initialize()`, and the microtask continuation called `getLeftLeaf(false)` while empty/placeholder leaves from the previous session were still mid-cleanup in the workspace's leaf management cycle, causing `getLeftLeaf` to return `null` and the panel to silently not open. Fixed by wrapping the `onLayoutReady` body in `window.setTimeout(fn, 0)`, moving execution to the macro-task queue so all pending workspace leaf work completes before a leaf is requested.

---

## [2.4.1]

### Fixed
- **Settings panel blank with Lazy Plugin Loader:** When Writing Studio was loaded via the Lazy Plugin Loader community plugin, the Settings panel rendered blank. The cause was a deferred-initialization incompatibility introduced in v2.4.0. Fixed by ensuring the settings tab registration is robust against delayed plugin startup. Users of Lazy Plugin Loader no longer need to disable it or add Writing Studio to an exclusion list.

---

## [2.4.0]

### Added
- **Sprint timer overlay redesign:** the floating overlay now opens in a ready/paused state. The countdown does not begin until the writer presses ▶ on the overlay itself, giving time to navigate to the draft or open the Binder before the clock starts.
- **Draggable overlay:** the overlay header is now draggable. Click and drag to reposition the overlay anywhere on screen. A ⠿ grip indicator marks the drag target at a glance.
- **Three-state overlay button:** the play/pause button now shows three distinct states — Start (▶, ready state), Resume (▶, paused), and Pause (⏸, running) — each with an accurate tooltip.
- **"Set up sprint" flow in Launcher:** the sprint card now shows a **Set up sprint** button that opens the configuration modal, alongside **Quick sprint options** preset buttons (10 m, 15 m, 25 m). A "Sprint in progress" message replaces the card when a sprint is active.

### Fixed
- **WordPress credentials race condition:** settings-save calls in the Typography Mode module are now properly sequential, closing a startup race that could cause credentials to be discarded on plugin load.
- **Overlay z-index:** the floating overlay now sits above all Obsidian UI layers, modals, and the Focus Mode toolbar.
- Stopping a sprint from ready state (before ▶ is ever pressed) no longer records a session in sprint history.

### Changed
- Sprint modal button renamed from **Start sprint** to **Launch sprint timer** to accurately reflect that clicking opens the overlay in ready state rather than immediately starting the countdown.
- The Launcher sprint card is no longer a duplicate control surface while a sprint is active — the floating overlay is the sole control surface once a sprint is running.

### i18n
- Updated `launcher.startSprint`, `launcher.quickStart`, `launcher.sprintInProgress`, `sprintModal.setupTitle`, `sprintModal.startBtn`, `sprint.startTitle`, `sprint.resumeTitle`, and `sprint.pauseTitle` across all 11 supported locales (Arabic, Bengali, German, Spanish, French, Hindi, Japanese, Korean, Portuguese (Brazil), Russian, Chinese Simplified).

---

## [2.3.2]

### Fixed
- Re-release of 2.3.1 to resolve a stale-tag caching issue that prevented the update from appearing in Obsidian's plugin update checker. No code changes from 2.3.1.

---

## [2.3.1]

### Fixed
- **Folder sidebar explorer:** "Open in sidebar explorer" context menu item on folders now reliably opens the sidebar panel. Previously, the command silently did nothing when the right sidebar was collapsed or empty (`getRightLeaf(false)` returned `null`). Now uses `ensureSideLeaf` (Obsidian 1.7.2+), which always creates or reveals the right sidebar leaf.

---

## [2.3.0]

### Added
- **Internationalization (i18n):** all plugin UI strings are now fully translated into 10 languages: English, Chinese (Simplified), Spanish, Arabic, French, Portuguese (Brazil), Russian, Japanese, German, and Korean. Locale is detected automatically from Obsidian's language setting and falls back to English for any unsupported locale.
- `src/i18n.ts` — i18next wrapper with `initI18n()` and `t()` helper
- `src/i18n/` — locale JSON files (~580 keys each)
- Status badges and document type labels in Targets Dashboard and Writing Binder are now translated
- Word-count suffix in Writing Binder adapts per language (e.g., 字, 語, 자, W)
- i18n key-parity test suite (`tests/i18n-parity.test.ts`) — CI catches missing translations automatically

### Changed
- `minAppVersion` bumped from 1.7.2 → 1.8.7 to enable the native `getLanguage()` API for locale detection

---

## [2.2.3]

### Added
- Unit test suite (Jest) covering word count, frontmatter, and binder operations
- Version bump script (`npm run bump -- X.X.X`) for atomic multi-file release preparation

### Changed
- OpenSSF Best Practices badge added to README

---

## [2.2.2]

### Added
- Buy Me a Coffee support button added to the bottom of the **How to use** settings tab
- Plugin logo and Buy Me a Coffee button added to README
- ORCID iD badge added to README Security section

---

## [2.2.1]

### Fixed
- Remove `fs` module from `EpubEngine` — EPUB binary now written via `vault.createBinary` / `vault.modifyBinary`, eliminating the "Direct Filesystem Access" community scorecard warning
- Remove `!important` from `.ws-hidden` in `styles.css` — replaced with `body .ws-hidden` selector for equivalent specificity, eliminating the "Avoid !important" scorecard warning

### Added
- `scripts/fetch-plugin-guidelines.sh` (`npm run fetch:guidelines`) — downloads the current Obsidian plugin guidelines, developer policies, and submission requirements from the official GitHub source into `docs/obsidian-guidelines/`
- `scripts/scorecard-check.sh` (`npm run check:scorecard`) — pre-commit hook that checks source files against the cached guidelines and community scorecard patterns; blocks on regressions, warns on accepted known patterns

---

## [2.2.0]

### Added
- Binder rename now updates the file's YAML `title:` field and renames the `.md` file on disk via `fileManager.renameFile()`, keeping the filename as the single source of truth
- Binder display title now resolves from the live filename on every render, self-healing stale binder JSON silently on first open
- Vault rename event listener repairs binder item paths across all projects when a file is renamed outside the plugin (file explorer, Windows Explorer, etc.)
- `openDocument()` shows a descriptive notice when a binder item's file path no longer resolves, instead of silently doing nothing
- **Add files copied to this folder** toolbar button and command scan the active project folder for `.md` files not yet in the binder and let you select which ones to import via a per-file checkbox modal
- Dashboard project switch now refreshes the binder immediately; `openBinder()` always refreshes on reveal
- README restructured into workflow groups with new opening description, Reporting a Bug section, and updated Commands Reference

### Fixed
- Binder project-switch dropdown no longer leaves the open binder showing stale data from the previous project

---

## [2.1.12]

### Fixed
- Replaced 18 `!important` declarations in `styles.css` with higher-specificity selectors — eliminates 18 community plugin scorecard CSS warnings
  - Typography Mode overrides now use `body.writing-studio-typography` prefix (specificity `0,2,1`), beating theme selectors at `0,2,0` without `!important`
  - Launcher button overrides now use `body .ws-launcher` prefix (specificity `0,1,2`), beating theme `.workspace button` at `0,1,1`

### Changed
- Added GitHub all-releases download count badge to README

---

## [2.1.11]

### Fixed
- Replaced `activeWindow.clearTimeout()`, `activeWindow.clearInterval()`, and `activeWindow.setTimeout()` with `window.*` equivalents across `main.ts`, `src/FrontmatterManager.ts`, `src/LauncherView.ts`, and `src/SprintTimer.ts` — eliminates 10 community plugin scorecard warnings
- Replaced bare `requestAnimationFrame()` with `window.requestAnimationFrame()` in `src/FocusMode.ts`

---

## [2.1.10]

### Changed
- Replaced `jszip` with `fflate` for EPUB export — removes bundled legacy polyfills (IE-era dynamic script creation) that triggered automated security scanner warnings; EPUB output is functionally identical
- Removed `builtin-modules` dev dependency in favour of Node's native `module.builtinModules`

### Fixed
- `MenuItem.onClick` handler signatures updated to accept `MouseEvent | KeyboardEvent` per updated Obsidian API (affects "Switch writing mode" and "Typography font" context menu items)
- TypeScript 6 compiler compatibility: added `ignoreDeprecations: "6.0"`, expanded `lib` to `ES2019`, added explicit `types: ["node"]`
- Reduced `!important` declarations in `styles.css` from 46 to 19 — retained only where Obsidian theme cascade genuinely requires it, with inline comments explaining each case
- Four CSS padding shorthands had a redundant trailing value (e.g. `0 0 24px 0` → `0 0 24px`)
- Two unused template function parameters prefixed with `_` to satisfy ESLint convention

---

## [2.1.9]

### Fixed
- Sentence case on six emoji-prefixed UI labels (mode switcher, binder, sprint timer controls, folder sidebar insert button) to satisfy Obsidian plugin store requirements
- ESLint config (`eslint.config.mjs`) — disabled conflicting `obsidianmd/ui/sentence-case` rule that disagreed with the Obsidian review bot's version of the same rule

---

## [2.1.8]

### Changed
- Version bump only — no functional changes

---

## [2.1.7]

### Added
- Session word count tracking — live `(+N)` delta in the status bar and cumulative total in the Launcher Today card
- Daily Writing Log sidebar panel — streak, session stats, 30-day bar chart
- Manuscript export (HTML) — industry-standard format: Courier New 12 pt, double-spaced, title page, chapter headings
- Writing mode indicator in the status bar — click to switch modes
- Project word count goal — tracked in the status bar and Launcher

### Fixed
- ObsidianReviewBot required and optional issues (sentence case, eslint-disable violations)

---

## [2.1.6]

### Added
- Folder Sidebar Explorer enhancements — breadcrumb navigation, content search, sort options, hover tooltips, audio preview, insert-selection button

---

## [2.1.5]

### Fixed
- ObsidianReviewBot required lint issues

---

## [2.1.4]

### Fixed
- ObsidianReviewBot lint issues (innerHTML, promise handling, type safety)

---

## [2.1.3] — [2.1.1]

### Fixed
- Plugin `id`, `name`, and `description` corrections for community store submission
- Manifest and version file corrections

---

## [2.1.0]

### Added
- Initial release — Focus Mode, Writing Binder, Sprint Timer, Typography Mode, WordPress publishing, Folder Sidebar Explorer, Export Engine (PDF, DOCX, RTF, HTML, EPUB), Compile Preview, Project Manager, Writing Dashboard, Targets Dashboard, Word Count Goal, Frontmatter Manager
