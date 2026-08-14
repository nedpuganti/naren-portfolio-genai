/**
 * Project search used by `QUERY /api/projects`.
 *
 * Every word in `text` must appear somewhere in a project (title, client, category,
 * description, technologies or industries). Results are ranked so title and client
 * matches come first. An empty search returns all projects in their original order.
 */

const MAX_TEXT_LENGTH = 200;
const MAX_CATEGORY_LENGTH = 50;
const DEFAULT_LIMIT = 50;

class SearchValidationError extends Error {}

function normalize(value) {
  return String(value ?? "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "");
}

/** Validates and cleans a QUERY body: `{ text?, category?, limit? }`. */
function parseSearchBody(body) {
  if (body !== undefined && (body === null || typeof body !== "object" || Array.isArray(body))) {
    throw new SearchValidationError("Body must be a JSON object");
  }

  const { text = "", category = "", limit = DEFAULT_LIMIT } = body ?? {};

  if (typeof text !== "string" || text.length > MAX_TEXT_LENGTH) {
    throw new SearchValidationError(`"text" must be a string of at most ${MAX_TEXT_LENGTH} characters`);
  }

  if (typeof category !== "string" || category.length > MAX_CATEGORY_LENGTH) {
    throw new SearchValidationError(`"category" must be a string of at most ${MAX_CATEGORY_LENGTH} characters`);
  }

  if (!Number.isInteger(limit) || limit < 1 || limit > DEFAULT_LIMIT) {
    throw new SearchValidationError(`"limit" must be an integer from 1 to ${DEFAULT_LIMIT}`);
  }

  return { text: text.trim(), category: category.trim(), limit };
}

function searchProjects(projects, { text = "", category = "", limit = DEFAULT_LIMIT } = {}) {
  const terms = normalize(text).split(/\s+/).filter(Boolean);
  const wantedCategory = normalize(category);

  const scored = [];

  projects.forEach((project, index) => {
    if (wantedCategory && wantedCategory !== "all" && normalize(project.category) !== wantedCategory) {
      return;
    }

    const title = normalize(`${project.title} ${project.client}`);
    const haystack = normalize(
      [
        project.title,
        project.client,
        project.category,
        project.description,
        ...(project.technologies ?? []),
        ...(project.industries ?? []),
      ].join(" "),
    );

    if (!terms.every((term) => haystack.includes(term))) {
      return;
    }

    const score = terms.reduce((total, term) => total + (title.includes(term) ? 3 : 1), 0);
    scored.push({ project, score, index });
  });

  scored.sort((a, b) => b.score - a.score || a.index - b.index);

  return {
    total: scored.length,
    results: scored.slice(0, limit).map((entry) => entry.project),
  };
}

module.exports = { searchProjects, parseSearchBody, SearchValidationError };
