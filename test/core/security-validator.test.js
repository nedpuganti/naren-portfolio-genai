const test = require("node:test");
const assert = require("node:assert/strict");

const { SecurityValidator } = require("../../src/core/security-validator");

test("intent validation allows natural portfolio questions without exact keywords", () => {
  const validator = new SecurityValidator();

  const result = validator.validateIntent(
    "What do you do day to day on platform teams?",
  );

  assert.equal(result.isPortfolioRelated, true);
  assert.equal(result.isOffTopic, false);
});

test("intent validation blocks clearly off-topic questions", () => {
  const validator = new SecurityValidator();

  const result = validator.validateIntent("What's the weather in Atlanta today?");

  assert.equal(result.isOffTopic, true);
});

test("intent validation matches portfolio keyword regex patterns", () => {
  const validator = new SecurityValidator();

  const result = validator.validateIntent(
    "Are you a full-stack engineer with machine-learning experience?",
  );

  assert.equal(result.isPortfolioRelated, true);
  assert.equal(result.isOffTopic, false);
});

test("rate-limit entries are pruned once expired, so memory stays bounded", () => {
  const validator = new SecurityValidator();
  validator.maxTrackedUsers = 3;

  const realNow = Date.now;
  try {
    Date.now = () => 1_000;
    validator.checkRateLimit("a");
    validator.checkRateLimit("b");
    validator.checkRateLimit("c");
    assert.equal(validator.rateLimits.size, 3);

    // A minute later the old entries have expired and get dropped on the next request.
    Date.now = () => 1_000 + 61_000;
    validator.checkRateLimit("d");
    assert.deepEqual([...validator.rateLimits.keys()], ["d"]);
  } finally {
    Date.now = realNow;
  }
});

test("questions about NCC, karate or bodybuilding are on topic; sports scores are not", () => {
  const validator = new SecurityValidator();

  assert.equal(validator.validateIntent("Any sports or bodybuilding?").isOffTopic, false);
  assert.equal(validator.validateIntent("Were you an NCC cadet?").isOffTopic, false);
  assert.equal(validator.validateIntent("What sports scores today?").isOffTopic, true);
});
