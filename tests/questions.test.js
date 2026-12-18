// Run with: node --test
// Checks that every question in questions.js is well formed.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const DOMAINS = [
  "Secure architectures",
  "Resilient architectures",
  "High-performing architectures",
  "Cost-optimized architectures",
];
const WORDS = { 2: "TWO", 3: "THREE" };

function loadQuestions() {
  const code = fs.readFileSync(path.join(__dirname, "..", "questions.js"), "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox);
  return sandbox.window.SAA_C03_QUESTIONS;
}

const questions = loadQuestions();

test("the bank loads and is not empty", () => {
  assert.ok(Array.isArray(questions));
  assert.ok(questions.length >= 20, `only ${questions.length} questions`);
});

test("question numbers are unique and sequential", () => {
  questions.forEach((question, index) => assert.equal(question.number, index + 1));
});

test("every question has text, a known domain and an explanation", () => {
  questions.forEach((q) => {
    assert.ok(q.text && q.text.length > 40, `question ${q.number} text is too short`);
    assert.ok(DOMAINS.includes(q.domain), `question ${q.number} has unknown domain "${q.domain}"`);
    assert.ok(q.explanation && q.explanation.length > 40, `question ${q.number} needs an explanation`);
  });
});

test("options use consecutive letters and the answer is one of them", () => {
  questions.forEach((q) => {
    assert.ok(q.options.length >= 4, `question ${q.number} needs at least 4 options`);
    // Compare as strings: arrays built inside the vm sandbox have a different prototype.
    const letters = q.options.map((option) => option.letter);
    assert.equal(letters.join(""), "ABCDEFG".slice(0, letters.length), `question ${q.number} letters`);
    q.options.forEach((option) => assert.ok(option.text.trim(), `question ${q.number} has an empty option`));

    assert.match(q.correct, /^[A-G]+$/, `question ${q.number} answer format`);
    assert.equal(q.correct, [...q.correct].sort().join(""), `question ${q.number} answer letters must be sorted`);
    assert.equal(new Set(q.correct).size, q.correct.length, `question ${q.number} repeats an answer letter`);
    [...q.correct].forEach((letter) => assert.ok(letters.includes(letter), `question ${q.number} answer ${letter}`));
  });
});

test("multi-answer questions say how many answers to choose", () => {
  questions.forEach((q) => {
    const word = WORDS[q.correct.length];
    if (word) {
      assert.ok(q.text.includes(`(Choose ${word}.)`), `question ${q.number} should say "(Choose ${word}.)"`);
    } else {
      assert.equal(q.correct.length, 1, `question ${q.number} has too many answers`);
      assert.ok(!/Choose (TWO|THREE)/.test(q.text), `question ${q.number} says Choose but has one answer`);
    }
  });
});

test("all four exam domains are covered", () => {
  const seen = new Set(questions.map((q) => q.domain));
  DOMAINS.forEach((domain) => assert.ok(seen.has(domain), `no questions for ${domain}`));
});
