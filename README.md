# ASVAB Prep

**[Open ASVAB Prep in your browser](https://chrisorozco305.github.io/asvab-prep/)** on a phone or computer. No download required.

Practice all 10 ASVAB sections offline with 1,130 original questions, worked explanations, and visual puzzles. No account, server, or installation required.

**[Download the single-file app](https://github.com/chrisorozco305/asvab-prep/raw/refs/heads/main/ASVAB%20Prep.html)** and open the saved HTML file in a modern browser. If you cloned the repository, you can also open `index.html` directly.

## How to practice

- Take a 135-question timed test or work through one section at a time. Timed sections keep counting down if you leave the page.
- Choose Study mode to see explanations immediately. Use the AFQT filter to focus on arithmetic, math, vocabulary, and reading.
- Bookmark difficult questions, review past attempts, and retry missed questions.
- With a fresh history, you can take eight full tests without repeating an item. Section practice draws from the same bank.

Scores, bookmarks, and unfinished sessions stay in browser local storage. Reopen the same file in the same browser profile to keep using your history. Moving the file, switching browsers, or clearing site data may make previous sessions unavailable.

## Scoring and scope

This independent study tool uses original practice questions. It follows the [CAT-ASVAB section limits without tryout items](https://www.officialasvab.com/applicants/what-to-expect/). It uses fixed sets and reports percentage correct, counting unanswered questions as misses. The official test adapts difficulty and uses [standard scores and AFQT percentiles](https://www.officialasvab.com/applicants/scores/).

## Checking a question

Each explanation includes a stable question ID, a link to the original AI-written item or puzzle generator, and a way to report an issue. The references were added after writing the practice questions. They teach the concepts. The passage itself provides evidence for reading questions, and the puzzle checker tests spatial solutions.

The sample overlap labels compare skills with [public ASVAB examples](https://www.officialasvab.com/applicants/sample-questions/). They are editorial judgments. The published examples do not establish topic frequencies or the probability of receiving a specific item. Read the [official test prep guidance](https://www.officialasvab.com/applicants/asvab-test-preparation-disclaimer/).

The online app and downloaded file have separate browser storage. Sharing the website link never includes your local scores.

## Development

Use Node.js 22 or later. No packages need to be installed. Edit the source files loaded by `index.html`, then rebuild and test the offline file.

```sh
node build.cjs
node verify.cjs
node verify-objects.cjs
```

The checks cover bank structure, duplicate prompts and choices, question rotation over 700 simulated exams, and solutions for all 120 spatial puzzles. They cannot establish factual accuracy on their own.

Question source links are pinned to a Git revision. After changing the bank, commit the new source, update the revision in `origins.cjs`, run `node origins.cjs`, check the corresponding references in `refs-*.js`, then rebuild and test.

## Contributing

For a correction, open an issue with the section, question wording, and why the answer or explanation should change. Please use original examples and keep actual exam items private.

Each question row contains the prompt, the correct answer, three distractors, an explanation, and optionally an SVG diagram. The app shuffles the choices. Keep existing indices stable because past attempts refer to section codes and row numbers. Include the rebuilt `ASVAB Prep.html` with source changes.

## License

The code and original practice materials are available under the [MIT License](LICENSE).
