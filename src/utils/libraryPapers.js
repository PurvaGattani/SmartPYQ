/**
 * Pure filtering, sorting, and grouping helpers for the SmartPYQ paper catalog.
 */

const safeLower = (value) => String(value ?? "").toLowerCase();

/**
 * Return a new array sorted with Regular exam papers first, then newest year first.
 */
export function sortPapersRegularFirst(list) {
  return [...list].sort((a, b) => {
    if (Boolean(b.isRegular) !== Boolean(a.isRegular)) {
      return Number(Boolean(b.isRegular)) - Number(Boolean(a.isRegular));
    }
    return Number(b.year || 0) - Number(a.year || 0);
  });
}

/**
 * Check whether a paper matches a free-text search query.
 */
export function matchesPaperQuery(paper, normalizedQuery) {
  if (!normalizedQuery) return true;
  return (
    safeLower(paper.subject).includes(normalizedQuery) ||
    safeLower(paper.code).includes(normalizedQuery) ||
    safeLower(paper.department).includes(normalizedQuery) ||
    safeLower(paper.course).includes(normalizedQuery) ||
    safeLower(paper.year).includes(normalizedQuery) ||
    Boolean(paper.keywords?.some((kw) => safeLower(kw).includes(normalizedQuery)))
  );
}

/**
 * Filter and sort papers according to the active Library view and filter controls.
 */
export function filterPapers(
  papers,
  {
    viewMode = "papers",
    starredIds = [],
    globalSearch = "",
    selectedCourse = "All",
    selectedDepartment = "All",
    selectedSubject = "All",
    semester = "All",
    exam = "All",
    year = "All"
  } = {}
) {
  const q = globalSearch.trim().toLowerCase();
  const starredSet = viewMode === "starred" ? new Set(starredIds) : null;

  const list = papers.filter((paper) => {
    if (starredSet && !starredSet.has(paper.id)) {
      return false;
    }

    if (!matchesPaperQuery(paper, q)) {
      return false;
    }

    if (selectedCourse !== "All" && paper.course !== selectedCourse) return false;
    if (selectedDepartment !== "All" && paper.department !== selectedDepartment) return false;
    if (selectedSubject !== "All" && paper.subject !== selectedSubject) return false;
    if (semester !== "All" && String(paper.semester) !== String(semester)) return false;
    if (exam !== "All" && paper.exam !== exam) return false;
    if (year !== "All" && String(paper.year) !== String(year)) return false;

    return true;
  });

  return sortPapersRegularFirst(list);
}

/**
 * Build subject folder summaries for the selected course and department.
 */
export function buildSubjectFolders(
  papers,
  { selectedCourse = "All", selectedDepartment = "All", subjectSearch = "" } = {}
) {
  const map = new Map();

  for (const paper of papers) {
    if (selectedCourse !== "All" && paper.course !== selectedCourse) continue;
    if (selectedDepartment !== "All" && paper.department !== selectedDepartment) continue;

    const folderKey = `${paper.course}|${paper.department}|${paper.subject}`;
    const existing = map.get(folderKey);
    if (existing) {
      existing.count += 1;
      if (paper.year != null) existing.years.add(paper.year);
    } else {
      map.set(folderKey, {
        subject: paper.subject,
        code: paper.code || "",
        department: paper.department,
        course: paper.course,
        semester: paper.semester,
        count: 1,
        years: new Set(paper.year != null ? [paper.year] : [])
      });
    }
  }

  const query = subjectSearch.trim().toLowerCase();
  return [...map.values()]
    .filter(
      (folder) =>
        !query ||
        safeLower(folder.subject).includes(query) ||
        safeLower(folder.code).includes(query)
    )
    .sort((a, b) => b.count - a.count || safeLower(a.subject).localeCompare(safeLower(b.subject)));
}

/**
 * Return up to 4 subject suggestions and 5 paper suggestions for global search.
 */
export function buildAutocomplete(papers, globalSearch) {
  const q = (globalSearch || "").trim().toLowerCase();
  if (!q) return { subjects: [], papers: [] };

  const matchingSubjects = [];
  const seenSubjects = new Set();

  for (const p of papers) {
    if (
      !seenSubjects.has(p.subject) &&
      (safeLower(p.subject).includes(q) || safeLower(p.code).includes(q))
    ) {
      seenSubjects.add(p.subject);
      matchingSubjects.push(p);
    }
  }

  const matchingPapers = papers.filter((p) => matchesPaperQuery(p, q));

  return {
    subjects: matchingSubjects.slice(0, 4),
    papers: sortPapersRegularFirst(matchingPapers).slice(0, 5)
  };
}
