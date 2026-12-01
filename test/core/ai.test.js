const test = require("node:test");
const assert = require("node:assert/strict");

const { PortfolioAI, thinkingConfigFor, shouldFallBack } = require("../../src/core/ai");

const prompt = { system: "rules", user: "data and question" };

function fakeClient(responses) {
  const calls = [];
  return {
    calls,
    models: {
      generateContent: async (request) => {
        calls.push(request);
        const next = responses.shift();
        if (next instanceof Error) {
          throw next;
        }
        return next;
      },
    },
  };
}

function apiError(status) {
  return Object.assign(new Error(`{"error":{"code":${status}}}`), { status });
}

test("thinking stays off: token budget for Gemini 2.x, level for Gemini 3+", () => {
  assert.deepEqual(thinkingConfigFor("gemini-2.5-flash"), { thinkingBudget: 0 });
  assert.deepEqual(thinkingConfigFor("gemini-3.5-flash-lite"), { thinkingLevel: "LOW" });
});

test("only overload, rate-limit, retired-model and timeout errors trigger the fallback", () => {
  for (const status of [404, 429, 500, 503]) {
    assert.equal(shouldFallBack(apiError(status)), true, `status ${status}`);
  }
  assert.equal(shouldFallBack(Object.assign(new Error("timed out"), { name: "TimeoutError" })), true);
  assert.equal(shouldFallBack(apiError(400)), false);
  assert.equal(shouldFallBack(new Error("bad prompt")), false);
});

test("generate sends rules as the system instruction and the question as the user turn", async () => {
  const client = fakeClient([{ text: "ok" }]);
  const ai = new PortfolioAI({ aiClient: client });

  await ai.generate(prompt);

  const [request] = client.calls;
  assert.equal(request.config.systemInstruction, "rules");
  assert.equal(request.contents[0].parts[0].text, "data and question");
  assert.ok(request.config.abortSignal, "requests carry a timeout");
});

test("generate retries once on the fallback model when the primary is overloaded", async () => {
  const client = fakeClient([apiError(503), { text: "from fallback" }]);
  const ai = new PortfolioAI({ aiClient: client });

  const result = await ai.generate(prompt);

  assert.equal(result.text, "from fallback");
  assert.equal(client.calls.length, 2);
  assert.notEqual(client.calls[0].model, client.calls[1].model);
});

test("generate does not retry errors the fallback can't fix", async () => {
  const client = fakeClient([apiError(400)]);
  const ai = new PortfolioAI({ aiClient: client });

  await assert.rejects(() => ai.generate(prompt));
  assert.equal(client.calls.length, 1);
});
