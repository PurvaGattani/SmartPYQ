// Question paper database imported from RBU PYQ portal (rbu-pyq-portal.pages.dev).
// Source: data.json (12264 papers). PDFs are hosted on the source portal.
import papers from "./rbu-papers.json";

const EXAM_LABEL = { regular: "Regular", makeup: "Makeup" };
for (const p of papers) p.exam = EXAM_LABEL[p.examType] || p.examType || "Regular";

export const DEMO_PAPERS = papers;

const COURSE_META = {
  "B.E": {
    "fullName": "Bachelor of Engineering",
    "description": "Undergraduate engineering programmes"
  },
  "M.Tech": {
    "fullName": "Master of Technology",
    "description": "Postgraduate engineering programmes"
  },
  "MBA": {
    "fullName": "Master of Business Administration",
    "description": "Postgraduate management programmes"
  },
  "MBA (Integrated)": {
    "fullName": "Integrated MBA",
    "description": "Integrated management programme"
  },
  "MBA (RBU)": {
    "fullName": "MBA (RBU)",
    "description": "RBU management programme"
  },
  "MCA": {
    "fullName": "Master of Computer Applications",
    "description": "Postgraduate computer applications"
  },
  "BCA": {
    "fullName": "Bachelor of Computer Applications",
    "description": "Undergraduate computer applications"
  },
  "BBA": {
    "fullName": "Bachelor of Business Administration",
    "description": "Undergraduate management programme"
  }
};

function buildCourses(items) {
  const map = new Map();
  const counts = new Map();
  for (const p of items) {
    if (!map.has(p.course)) map.set(p.course, new Set());
    if (p.department) map.get(p.course).add(p.department);
    counts.set(p.course, (counts.get(p.course) || 0) + 1);
  }
  return [...map.entries()]
    .sort((a, b) => (counts.get(b[0]) || 0) - (counts.get(a[0]) || 0))
    .map(([id, depts]) => {
      const meta = COURSE_META[id] || { fullName: id, description: `${id} programmes` };
      return {
        id,
        name: id,
        fullName: meta.fullName,
        description: meta.description,
        departments: [...depts].sort(),
      };
    });
}

export const COURSES = buildCourses(DEMO_PAPERS);

export const DEMO_DEPARTMENTS = [...new Set(DEMO_PAPERS.map((p) => p.department).filter(Boolean))].sort();
