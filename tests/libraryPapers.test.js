import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  buildAutocomplete,
  buildSubjectFolders,
  filterPapers,
  sortPapersRegularFirst
} from "../src/utils/libraryPapers.js";

const SAMPLE_PAPERS = [
  {
    id: "p1",
    subject: "Database Management Systems",
    code: "CS401",
    course: "B.E",
    department: "CSE",
    semester: 4,
    exam: "Makeup",
    isRegular: false,
    year: 2025,
    keywords: ["SQL", "Normalization"]
  },
  {
    id: "p2",
    subject: "Database Management Systems",
    code: "CS401",
    course: "B.E",
    department: "CSE",
    semester: 4,
    exam: "Regular",
    isRegular: true,
    year: 2023,
    keywords: ["Transactions"]
  },
  {
    id: "p3",
    subject: "Database Management Systems",
    code: "CS401",
    course: "B.E",
    department: "CSE",
    semester: 4,
    exam: "Regular",
    isRegular: true,
    year: 2024,
    keywords: ["Indexing"]
  },
  {
    id: "p4",
    subject: "Machine Learning",
    code: "MC201",
    course: "MCA",
    department: "MCA",
    semester: 2,
    exam: "Regular",
    isRegular: true,
    year: 2024
  },
  {
    id: "p5",
    subject: "Sparse Record",
    course: "B.E",
    department: "CSE",
    semester: 5,
    exam: "Regular",
    isRegular: true,
    year: 2022
  }
];

describe("sortPapersRegularFirst", () => {
  it("places regular papers before makeup papers and sorts newest year first", () => {
    const sorted = sortPapersRegularFirst(SAMPLE_PAPERS.slice(0, 3));
    assert.deepEqual(
      sorted.map((p) => p.id),
      ["p3", "p2", "p1"]
    );
  });
});

describe("filterPapers", () => {
  it("filters starred papers across all courses when navigation filters are cleared", () => {
    const results = filterPapers(SAMPLE_PAPERS, {
      viewMode: "starred",
      starredIds: ["p1", "p4"]
    });
    assert.deepEqual(
      results.map((p) => p.id),
      ["p4", "p1"]
    );
  });

  it("handles missing code/keywords safely during text search", () => {
    const results = filterPapers(SAMPLE_PAPERS, {
      globalSearch: "sparse"
    });
    assert.deepEqual(
      results.map((p) => p.id),
      ["p5"]
    );
  });

  it("matches numeric year and semester filters accurately", () => {
    const results = filterPapers(SAMPLE_PAPERS, {
      semester: "4",
      year: "2024"
    });
    assert.deepEqual(
      results.map((p) => p.id),
      ["p3"]
    );
  });
});

describe("buildSubjectFolders", () => {
  it("groups subjects by count descending and filters by subject code", () => {
    const folders = buildSubjectFolders(SAMPLE_PAPERS, {
      selectedCourse: "B.E",
      selectedDepartment: "CSE",
      subjectSearch: "cs401"
    });
    assert.equal(folders.length, 1);
    assert.equal(folders[0].subject, "Database Management Systems");
    assert.equal(folders[0].count, 3);
  });
});

describe("buildAutocomplete", () => {
  it("returns unique subjects and sorted papers without crashing on sparse records", () => {
    const { subjects, papers } = buildAutocomplete(SAMPLE_PAPERS, "database");
    assert.equal(subjects.length, 1);
    assert.deepEqual(
      papers.map((p) => p.id),
      ["p3", "p2", "p1"]
    );
  });
});
