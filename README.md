# SAA-C03 Practice

A study app for the **AWS Certified Solutions Architect – Associate (SAA-C03)** exam, with a Vietnamese interface.
Plain HTML, CSS and JavaScript: no build step, no dependencies, progress saved in the browser.

**Live demo:** https://trucanhtran.github.io/aws-saa-practice/

> The questions are **original**, written from public AWS documentation. They are not real exam questions.
> This is a personal project and is not affiliated with or endorsed by Amazon Web Services.

## Features

**Practice mode**
- Answer questions one by one and get instant feedback with an explanation of why each option is right or wrong
- Single- and multi-answer questions ("Choose TWO")
- Search by number or keyword; filter by unanswered, wrong or correct
- Progress is kept in `localStorage`, so you can close the tab and continue later

**Exam mode**
- Random exams at the real exam's pace (2 minutes per question, 72% to pass); with the full 65-question bank it matches the real 130-minute exam
- Timer with pause, flag-for-review, auto-submit when time runs out
- Review screen with filters (wrong, skipped, correct, flagged), explanations, history of past exams and retakes
- Fair question rotation ("shuffle bag"): every question appears once per cycle before any repeats,
  and two consecutive exams never share a question

## Question bank

30 scenario questions covering the four SAA-C03 domains:

| Domain | Questions |
|---|---|
| Design secure architectures | 9 |
| Design resilient architectures | 8 |
| Design high-performing architectures | 7 |
| Design cost-optimized architectures | 6 |

Each question has a domain tag and an explanation. To add one, append an object to `questions.js`:

```js
{
  number: 31,
  domain: "Resilient architectures",
  text: "Scenario… Which TWO actions…? (Choose TWO.)",
  options: [{ letter: "A", text: "…" }, { letter: "B", text: "…" } /* … */],
  correct: "AC",            // letters, sorted
  explanation: "Why the answer is right and the others are not.",
}
```

The tests check the format of every question, so run them after editing.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Tests

Uses the Node.js built-in test runner (Node 18+):

```bash
node --test
```

- `tests/exam-deck.test.js`: the shuffle-bag exam picker (equal coverage, no repeats between exams, saved-state recovery)
- `tests/questions.test.js`: every question is well formed (domains, options, answer letters, explanations)

## Structure

```
index.html          # layout for practice and exam modes
styles.css          # styles, light and dark
questions.js        # question bank (window.SAA_C03_QUESTIONS)
app.js              # practice mode
exam-deck.js        # shuffle-bag question picker, also loadable in Node for tests
exam.js             # exam mode: timer, flags, scoring, review, history
tests/              # node:test suites
```
