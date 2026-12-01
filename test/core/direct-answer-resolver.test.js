const test = require("node:test");
const assert = require("node:assert/strict");

const { PortfolioTools } = require("../../src/core/tools");
const { resolveDirectAnswer } = require("../../src/core/direct-answer-resolver");

function buildToolData() {
  const tools = new PortfolioTools();

  return {
    summary: tools.getSummary(),
    services: tools.getServices(),
    experience: tools.getExperience(),
    projects: tools.getProjects(),
    industryHighlights: tools.getIndustryHighlights(),
    stats: tools.getStats(),
  };
}

test("direct answer resolver leaves React questions to the model once the portfolio lists React", () => {
  // experience-data.js now mentions React work, so the canned "no React" answer must not fire.
  const answer = resolveDirectAnswer(
    "Tell me about your React experience",
    buildToolData(),
  );

  assert.equal(answer, null);
});

test("direct answer resolver explains missing Node.js-specific year counts", () => {
  const answer = resolveDirectAnswer(
    "How many years of Node.js experience do you have?",
    buildToolData(),
  );

  assert.match(answer, /Node\.js/i);
  assert.match(answer, /overall experience/i);
});

test("direct answer resolver handles missing certifications explicitly", () => {
  const answer = resolveDirectAnswer(
    "Do you have any certifications?",
    buildToolData(),
  );

  assert.equal(
    answer,
    "I do not currently list any formal certifications in my portfolio.",
  );
});

test("direct answer resolver handles freelance availability with grounded availability text", () => {
  const answer = resolveDirectAnswer(
    "Are you available for freelance work?",
    buildToolData(),
  );

  assert.match(answer, /Available for frontend, platform UI, and product engineering opportunities/i);
  assert.match(answer, /do not explicitly label that as freelance/i);
});

test("direct answer resolver answers healthcare questions from structured industry data", () => {
  const answer = resolveDirectAnswer(
    "Do you have healthcare experience?",
    buildToolData(),
  );

  assert.match(answer, /healthcare/i);
  assert.match(answer, /ASA Help/i);
});

test("direct answer resolver answers ecommerce questions conservatively from commerce-adjacent data", () => {
  const answer = resolveDirectAnswer(
    "Have you worked on ecommerce projects?",
    buildToolData(),
  );

  assert.match(answer, /commerce-adjacent/i);
  assert.match(answer, /Trunow/i);
});

test("pricing questions get the no-published-rate answer; self-rating questions don't", () => {
  for (const question of ["What's your hourly rate?", "How much do you charge?", "What is your rate per hour?"]) {
    assert.match(resolveDirectAnswer(question, {}) ?? "", /hourly rate/, question);
  }
  for (const question of ["Rate yourself out of 10 on Kubernetes", "How would you rate your AI skills out of 10?", "How do you generate reports?"]) {
    assert.doesNotMatch(resolveDirectAnswer(question, {}) ?? "", /hourly rate/, question);
  }
});
