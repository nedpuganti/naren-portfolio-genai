const test = require("node:test");
const assert = require("node:assert/strict");

const { PortfolioTools } = require("../../src/core/tools");

test("portfolio tools filter services by extracted search terms", () => {
  const tools = new PortfolioTools();

  const services = tools.getServices({ searchTerms: ["kubernetes"] });

  assert.equal(Array.isArray(services), true);
  assert.equal(services.length, 1);
  assert.equal(services[0].name, "DevOps");
});

test("portfolio tools filter projects by search terms when matches exist", () => {
  const tools = new PortfolioTools();

  const projects = tools.getProjects({ searchTerms: ["genai"] });

  assert.equal(Array.isArray(projects), true);
  assert.equal(projects.length, 1);
  assert.equal(projects[0].title, "Portfolio GenAI Chatbot");
});

test("additional info is derived from provided portfolio data only", () => {
  const tools = new PortfolioTools();

  const additionalInfo = tools.getAdditionalInfo();

  assert.deepEqual(additionalInfo.certifications, []);
  assert.equal(additionalInfo.industries.includes("Healthcare"), true);
  assert.equal(additionalInfo.industries.includes("Retail Technology"), true);
  assert.equal(additionalInfo.cloudPlatforms.some((item) => item.startsWith("AWS")), true);
  assert.equal(additionalInfo.cloudPlatforms.includes("GCP"), true);
  assert.deepEqual(additionalInfo.APIs, ["REST / OpenAPI (Swagger)", "WebSockets"]);
  assert.equal(additionalInfo.developmentTools.includes("Swagger"), true);
  assert.equal(additionalInfo.cloudPlatforms.includes("Microsoft Azure"), false);
});

test("education highlights expose the highest qualification from provided data", () => {
  const tools = new PortfolioTools();

  const educationHighlights = tools.getEducationHighlights();

  assert.equal(educationHighlights.highestEducation.name, "Master of Science, Computer Science");
  assert.deepEqual(educationHighlights.certifications, []);
});

test("project highlights expose the latest dated project from provided data", () => {
  const tools = new PortfolioTools();

  const projectHighlights = tools.getProjectHighlights();

  assert.equal(projectHighlights.latestProject.title, "Portfolio GenAI Chatbot");
  assert.equal(projectHighlights.latestProject.date, "2026");
});

test("industry highlights aggregate industries from experience and projects data", () => {
  const tools = new PortfolioTools();

  const industryHighlights = tools.getIndustryHighlights();

  assert.equal(industryHighlights.industries.includes("Healthcare"), true);
  assert.equal(industryHighlights.industries.includes("Retail Technology"), true);
  // Nonprofit work was removed from the public data on purpose (visa-safe, conservative mode).
  assert.equal(industryHighlights.industries.includes("Education"), true);
});

test("activities outside the classroom are exposed, newest first", () => {
  const tools = new PortfolioTools();
  const activities = tools.getActivities();

  assert.ok(activities.length >= 3);
  for (const activity of activities) {
    assert.ok(activity.title && activity.year && activity.detail);
  }
  const years = activities.map((activity) => Number(activity.year));
  assert.deepEqual(years, [...years].sort((a, b) => b - a));
});

test("industry highlights skip academic projects (no Government from a student project)", () => {
  const tools = new PortfolioTools();
  const { industries } = tools.getIndustryHighlights();

  assert.ok(industries.includes("Convenience Store Operations"));
  assert.ok(!industries.includes("Government"));
  assert.ok(!industries.includes("Public Safety"));
});
