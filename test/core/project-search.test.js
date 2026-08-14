const test = require("node:test");
const assert = require("node:assert/strict");

const { searchProjects, parseSearchBody, SearchValidationError } = require("../../src/core/project-search");

const projects = [
  { title: "Mercury|One", client: "aboveo", category: "Mobile", description: "C-store back office", technologies: ["Angular", "Ionic"], industries: ["Retail"] },
  { title: "Aboveo", client: "aboveo", category: "Website", description: "Marketing site", technologies: ["HTML5"], industries: ["Retail"] },
  { title: "Retail Cloud Platform", client: "Retail SaaS client", category: "Platform", description: "EKS and ArgoCD", technologies: ["Terraform"], industries: [] },
];

test("empty search returns every project in order", () => {
  const { total, results } = searchProjects(projects);
  assert.equal(total, 3);
  assert.deepEqual(results.map((p) => p.title), ["Mercury|One", "Aboveo", "Retail Cloud Platform"]);
});

test("every term must match, across any field", () => {
  assert.deepEqual(searchProjects(projects, { text: "angular retail" }).results.map((p) => p.title), ["Mercury|One"]);
  assert.equal(searchProjects(projects, { text: "angular terraform" }).total, 0);
});

test("title and client matches rank first", () => {
  const titles = searchProjects(projects, { text: "aboveo" }).results.map((p) => p.title);
  assert.deepEqual(titles, ["Mercury|One", "Aboveo"]);
  assert.equal(searchProjects(projects, { text: "argocd" }).results[0].title, "Retail Cloud Platform");
});

test("category filters case-insensitively and 'All' means no filter", () => {
  assert.equal(searchProjects(projects, { category: "mobile" }).total, 1);
  assert.equal(searchProjects(projects, { category: "All" }).total, 3);
});

test("limit caps results but not the total", () => {
  const { total, results } = searchProjects(projects, { limit: 1 });
  assert.equal(total, 3);
  assert.equal(results.length, 1);
});

test("parseSearchBody validates input", () => {
  assert.deepEqual(parseSearchBody({ text: "  ionic " }), { text: "ionic", category: "", limit: 50 });
  assert.deepEqual(parseSearchBody(undefined), { text: "", category: "", limit: 50 });
  assert.throws(() => parseSearchBody([]), SearchValidationError);
  assert.throws(() => parseSearchBody({ text: 42 }), SearchValidationError);
  assert.throws(() => parseSearchBody({ text: "x".repeat(201) }), SearchValidationError);
  assert.throws(() => parseSearchBody({ limit: 0 }), SearchValidationError);
});
