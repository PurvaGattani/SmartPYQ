import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Search,
  Filter,
  FileText,
  Download,
  Eye,
  GraduationCap,
  ArrowLeft,
  Calendar,
  ChevronDown,
  RotateCcw,
  Star,
  LayoutGrid,
  List,
  FolderOpen,
  ChevronRight,
  BrainCircuit,
  Info,
  Layers
} from "lucide-react";

import { COURSES, DEMO_DEPARTMENTS, DEMO_PAPERS } from "../data/demoPapers";
import PdfViewerModal from "../components/PdfViewerModal";
import "./Library.css";

const STARRED_KEY = "smartpyq-starred";

function loadStarredIds() {
  try {
    const raw = localStorage.getItem(STARRED_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function sortPapersRegularFirst(list) {
  return [...list].sort((a, b) => {
    if (Boolean(b.isRegular) !== Boolean(a.isRegular)) {
      return Number(Boolean(b.isRegular)) - Number(Boolean(a.isRegular));
    }
    return Number(b.year) - Number(a.year);
  });
}

function Library() {
  // Navigation hierarchy state: 'programmes' | 'departments' | 'subjects' | 'papers' | 'starred'
  const [viewMode, setViewMode] = useState("programmes");
  const [selectedCourse, setSelectedCourse] = useState("All");
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [selectedSubject, setSelectedSubject] = useState("All");

  // Filters
  const [globalSearch, setGlobalSearch] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [subjectSearch, setSubjectSearch] = useState("");
  const [semester, setSemester] = useState("All");
  const [exam, setExam] = useState("All");
  const [year, setYear] = useState("All");

  // UI state
  const [displayMode, setDisplayMode] = useState("list"); // 'list' | 'grid'
  const [starredIds, setStarredIds] = useState(() => loadStarredIds());
  const [activePaper, setActivePaper] = useState(null);

  const toggleStar = (paperId) => {
    setStarredIds((prev) => {
      const next = prev.includes(paperId)
        ? prev.filter((id) => id !== paperId)
        : [...prev, paperId];
      localStorage.setItem(STARRED_KEY, JSON.stringify(next));
      return next;
    });
  };

  // Dynamic options derived only from real/demo existing records
  const availableExams = useMemo(
    () => [...new Set(DEMO_PAPERS.map((p) => p.exam))],
    []
  );

  const availableYears = useMemo(
    () =>
      [...new Set(DEMO_PAPERS.map((p) => p.year))].sort(
        (a, b) => Number(b) - Number(a)
      ),
    []
  );

  const availableSubjects = useMemo(() => {
    const base = DEMO_PAPERS.filter(
      (p) =>
        (selectedCourse === "All" || p.course === selectedCourse) &&
        (selectedDepartment === "All" || p.department === selectedDepartment)
    );
    return [...new Set(base.map((p) => p.subject))].sort();
  }, [selectedCourse, selectedDepartment]);

  // Subject folder aggregations for the current course/department
  const subjectFolders = useMemo(() => {
    const map = new Map();
    DEMO_PAPERS.forEach((paper) => {
      if (selectedCourse !== "All" && paper.course !== selectedCourse) return;
      if (selectedDepartment !== "All" && paper.department !== selectedDepartment) return;

      const folderKey = `${paper.course}|${paper.department}|${paper.subject}`;
      const existing = map.get(folderKey);
      if (existing) {
        existing.count += 1;
        existing.years.add(paper.year);
      } else {
        map.set(folderKey, {
          subject: paper.subject,
          code: paper.code,
          department: paper.department,
          course: paper.course,
          semester: paper.semester,
          count: 1,
          years: new Set([paper.year])
        });
      }
    });

    const query = subjectSearch.trim().toLowerCase();
    return [...map.values()]
      .filter(
        (folder) =>
          !query ||
          folder.subject.toLowerCase().includes(query) ||
          folder.code.toLowerCase().includes(query)
      )
      .sort((a, b) => b.count - a.count || a.subject.localeCompare(b.subject));
  }, [selectedCourse, selectedDepartment, subjectSearch]);

  // Global autocomplete suggestions
  const autocomplete = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return { subjects: [], papers: [] };

    const matchingSubjects = [];
    const seenSub = new Set();
    DEMO_PAPERS.forEach((p) => {
      if (
        !seenSub.has(p.subject) &&
        (p.subject.toLowerCase().includes(q) || p.code.toLowerCase().includes(q))
      ) {
        seenSub.add(p.subject);
        matchingSubjects.push(p);
      }
    });

    const matchingPapers = DEMO_PAPERS.filter(
      (p) =>
        p.subject.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.department.toLowerCase().includes(q) ||
        p.year.includes(q) ||
        p.keywords?.some((kw) => kw.toLowerCase().includes(q))
    );

    return {
      subjects: matchingSubjects.slice(0, 4),
      papers: sortPapersRegularFirst(matchingPapers).slice(0, 5)
    };
  }, [globalSearch]);

  // Filtered papers list
  const filteredPapers = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();

    const list = DEMO_PAPERS.filter((paper) => {
      if (viewMode === "starred" && !starredIds.includes(paper.id)) {
        return false;
      }

      const matchesSearch =
        !q ||
        paper.subject.toLowerCase().includes(q) ||
        paper.code.toLowerCase().includes(q) ||
        paper.department.toLowerCase().includes(q) ||
        paper.course.toLowerCase().includes(q) ||
        paper.year.includes(q) ||
        paper.keywords?.some((kw) => kw.toLowerCase().includes(q));

      const matchesCourse =
        selectedCourse === "All" || paper.course === selectedCourse;
      const matchesDept =
        selectedDepartment === "All" || paper.department === selectedDepartment;
      const matchesSubject =
        selectedSubject === "All" || paper.subject === selectedSubject;
      const matchesSem =
        semester === "All" || paper.semester === semester;
      const matchesExam =
        exam === "All" || paper.exam === exam;
      const matchesYear =
        year === "All" || paper.year === year;

      return (
        matchesSearch &&
        matchesCourse &&
        matchesDept &&
        matchesSubject &&
        matchesSem &&
        matchesExam &&
        matchesYear
      );
    });

    return sortPapersRegularFirst(list);
  }, [
    viewMode,
    starredIds,
    globalSearch,
    selectedCourse,
    selectedDepartment,
    selectedSubject,
    semester,
    exam,
    year
  ]);

  const selectCourse = (courseObj) => {
    setSelectedCourse(courseObj.id);
    setSelectedSubject("All");
    setSemester("All");
    setExam("All");
    setYear("All");

    if (courseObj.departments.length > 1) {
      setSelectedDepartment("All");
      setViewMode("departments");
    } else {
      setSelectedDepartment(courseObj.departments[0]);
      setViewMode("subjects");
    }
  };

  const selectDepartment = (deptName) => {
    setSelectedDepartment(deptName);
    setSelectedSubject("All");
    setSubjectSearch("");
    setViewMode("subjects");
  };

  const selectSubjectFolder = (folder) => {
    setSelectedCourse(folder.course);
    setSelectedDepartment(folder.department);
    setSelectedSubject(folder.subject);
    setViewMode("papers");
  };

  const resetAllFilters = () => {
    setGlobalSearch("");
    setSubjectSearch("");
    setSelectedCourse("All");
    setSelectedDepartment("All");
    setSelectedSubject("All");
    setSemester("All");
    setExam("All");
    setYear("All");
  };

  const openAllPapersView = () => {
    setSelectedSubject("All");
    setViewMode("papers");
  };

  const currentCourseObj = COURSES.find((c) => c.id === selectedCourse);

  return (
    <div className="library-page">
      {/* Top Header */}
      <header className="library-header">
        <div className="library-header-left">
          <Link to="/dashboard" className="library-brand">
            <div className="library-logo">
              <GraduationCap size={23} />
            </div>
            <span>Smart<span>PYQ</span></span>
          </Link>
        </div>

        <div className="library-global-search-wrap">
          <div className="library-global-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search by subject, code, branch, year, or topic (e.g., DBMS, SVM, 2024)..."
              value={globalSearch}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              onChange={(e) => {
                setGlobalSearch(e.target.value);
                if (e.target.value.trim() && viewMode === "programmes") {
                  setViewMode("papers");
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && globalSearch.trim()) {
                  setViewMode("papers");
                  setSearchFocused(false);
                }
              }}
            />
            {globalSearch && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setGlobalSearch("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          {searchFocused &&
            globalSearch.trim() &&
            (autocomplete.subjects.length > 0 || autocomplete.papers.length > 0) && (
              <div className="search-autocomplete">
                {autocomplete.subjects.length > 0 && (
                  <div className="autocomplete-group">
                    <p className="autocomplete-label">Subject Folders</p>
                    {autocomplete.subjects.map((item) => (
                      <button
                        key={`sub-${item.id}`}
                        type="button"
                        className="autocomplete-item"
                        onMouseDown={() => {
                          setSelectedCourse(item.course);
                          setSelectedDepartment(item.department);
                          setSelectedSubject(item.subject);
                          setGlobalSearch("");
                          setViewMode("papers");
                        }}
                      >
                        <FolderOpen size={15} />
                        <span>
                          {item.subject} ({item.code})
                        </span>
                        <small>{item.department}</small>
                      </button>
                    ))}
                  </div>
                )}

                {autocomplete.papers.length > 0 && (
                  <div className="autocomplete-group">
                    <p className="autocomplete-label">Matching Papers</p>
                    {autocomplete.papers.map((paper) => (
                      <button
                        key={`pap-${paper.id}`}
                        type="button"
                        className="autocomplete-item"
                        onMouseDown={() => {
                          setActivePaper(paper);
                          setSearchFocused(false);
                        }}
                      >
                        <FileText size={15} />
                        <span>
                          {paper.subject} · {paper.year}
                        </span>
                        <small>
                          {paper.exam} · Sem {paper.semester}
                        </small>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
        </div>

        <div className="library-header-actions">
          <button
            type="button"
            className={`starred-pill ${viewMode === "starred" ? "active" : ""}`}
            onClick={() => setViewMode("starred")}
          >
            <Star size={15} />
            <span>Starred ({starredIds.length})</span>
          </button>

          <Link to="/assistant" className="header-ai-link">
            <BrainCircuit size={16} />
            <span>AI Assistant</span>
          </Link>

          <Link to="/dashboard" className="back-dashboard">
            <ArrowLeft size={16} />
            <span>Dashboard</span>
          </Link>
        </div>
      </header>

      {/* Main Layout */}
      <div className="library-shell">
        {/* Sidebar Navigation */}
        <aside className="library-sidebar">
          <div className="sidebar-section">
            <p className="sidebar-heading">NAVIGATE</p>

            <button
              type="button"
              className={`lib-nav-item ${viewMode === "programmes" ? "active" : ""}`}
              onClick={() => {
                resetAllFilters();
                setViewMode("programmes");
              }}
            >
              <Layers size={16} />
              <span>All Programmes</span>
            </button>

            <button
              type="button"
              className={`lib-nav-item ${viewMode === "papers" ? "active" : ""}`}
              onClick={openAllPapersView}
            >
              <FileText size={16} />
              <span>Browse All Papers</span>
            </button>

            <button
              type="button"
              className={`lib-nav-item ${viewMode === "starred" ? "active" : ""}`}
              onClick={() => setViewMode("starred")}
            >
              <Star size={16} />
              <span>Starred Papers ({starredIds.length})</span>
            </button>
          </div>

          <div className="sidebar-section">
            <p className="sidebar-heading">PROGRAMMES</p>
            {COURSES.map((course) => {
              const count = DEMO_PAPERS.filter((p) => p.course === course.id).length;
              return (
                <button
                  key={course.id}
                  type="button"
                  className={`lib-nav-item ${
                    selectedCourse === course.id && viewMode !== "programmes"
                      ? "active"
                      : ""
                  }`}
                  onClick={() => selectCourse(course)}
                >
                  <GraduationCap size={16} />
                  <span className="nav-item-text">{course.name}</span>
                  <span className="nav-count-badge">{count}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Workspace */}
        <main className="library-container">
          {/* Honest Demo Notice */}
          <div className="demo-notice-banner">
            <Info size={17} />
            <div>
              <strong>Demonstration Repository Active:</strong> Currently displaying{" "}
              <strong>{DEMO_PAPERS.length} sample records</strong> with generated demo
              PDFs for preview &amp; testing. Official RBU question papers will appear
              here once authorized archives are imported in Phase 4.
            </div>
          </div>

          {/* Breadcrumb Bar */}
          <div className="library-breadcrumbs">
            <button
              type="button"
              className="crumb-btn"
              onClick={() => {
                resetAllFilters();
                setViewMode("programmes");
              }}
            >
              All Programmes
            </button>

            {selectedCourse !== "All" && (
              <>
                <ChevronRight size={14} />
                <button
                  type="button"
                  className="crumb-btn"
                  onClick={() =>
                    currentCourseObj
                      ? selectCourse(currentCourseObj)
                      : setViewMode("departments")
                  }
                >
                  {selectedCourse}
                </button>
              </>
            )}

            {selectedDepartment !== "All" && (
              <>
                <ChevronRight size={14} />
                <button
                  type="button"
                  className="crumb-btn"
                  onClick={() => {
                    setSelectedSubject("All");
                    setViewMode("subjects");
                  }}
                >
                  {selectedDepartment}
                </button>
              </>
            )}

            {selectedSubject !== "All" && (
              <>
                <ChevronRight size={14} />
                <span className="crumb-current">{selectedSubject}</span>
              </>
            )}

            {viewMode === "starred" && (
              <>
                <ChevronRight size={14} />
                <span className="crumb-current">Starred Papers</span>
              </>
            )}
          </div>

          {/* VIEW 1: ALL PROGRAMMES */}
          {viewMode === "programmes" && (
            <section className="programmes-view">
              <div className="library-title-row">
                <div>
                  <h1>Ramdeobaba University Question Papers</h1>
                  <p>
                    Choose your programme to browse departments, subject folders, and
                    year-wise papers.
                  </p>
                </div>
                <span className="paper-count">
                  {DEMO_PAPERS.length} Demo Papers · {COURSES.length} Programmes
                </span>
              </div>

              <div className="programmes-grid">
                {COURSES.map((course) => {
                  const paperCount = DEMO_PAPERS.filter(
                    (p) => p.course === course.id
                  ).length;

                  return (
                    <button
                      key={course.id}
                      type="button"
                      className="programme-card"
                      onClick={() => selectCourse(course)}
                    >
                      <div className="programme-card-top">
                        <div className="programme-icon">
                          <GraduationCap size={24} />
                        </div>
                        <span className="programme-count-pill">
                          {paperCount} {paperCount === 1 ? "Paper" : "Papers"}
                        </span>
                      </div>
                      <h3>{course.name}</h3>
                      <p className="programme-fullname">{course.fullName}</p>
                      <p className="programme-desc">{course.description}</p>
                      <div className="programme-footer">
                        <span>
                          {course.departments.length}{" "}
                          {course.departments.length === 1
                            ? "Department"
                            : "Departments"}
                        </span>
                        <ChevronRight size={16} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* VIEW 2: DEPARTMENTS FOR SELECTED COURSE */}
          {viewMode === "departments" && currentCourseObj && (
            <section className="departments-view">
              <div className="library-title-row">
                <div>
                  <h1>{currentCourseObj.name} Departments</h1>
                  <p>{currentCourseObj.fullName} — select a department to view subjects.</p>
                </div>
                <button
                  type="button"
                  className="secondary-action-btn"
                  onClick={openAllPapersView}
                >
                  View All {currentCourseObj.name} Papers
                </button>
              </div>

              <div className="departments-grid">
                {currentCourseObj.departments.map((dept) => {
                  const deptPapers = DEMO_PAPERS.filter(
                    (p) => p.course === currentCourseObj.id && p.department === dept
                  );
                  const deptSubjects = new Set(deptPapers.map((p) => p.subject)).size;

                  return (
                    <button
                      key={dept}
                      type="button"
                      className="department-card"
                      onClick={() => selectDepartment(dept)}
                    >
                      <div className="dept-card-header">
                        <FolderOpen size={22} />
                        <span className="dept-count">
                          {deptPapers.length}{" "}
                          {deptPapers.length === 1 ? "Paper" : "Papers"}
                        </span>
                      </div>
                      <h3>{dept}</h3>
                      <p>
                        {deptSubjects > 0
                          ? `${deptSubjects} subject folders (demo)`
                          : "No papers imported yet"}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* VIEW 3: SUBJECT FOLDERS */}
          {viewMode === "subjects" && (
            <section className="subjects-view">
              <div className="library-title-row">
                <div>
                  <h1>
                    {selectedDepartment !== "All"
                      ? selectedDepartment
                      : selectedCourse}{" "}
                    — Subject Folders
                  </h1>
                  <p>Select a subject folder or switch to the full paper list.</p>
                </div>

                <div className="view-switch-actions">
                  <button
                    type="button"
                    className="secondary-action-btn"
                    onClick={openAllPapersView}
                  >
                    All Department Papers
                  </button>
                </div>
              </div>

              <div className="subject-search-bar">
                <Search size={17} />
                <input
                  type="text"
                  placeholder="Find your subject by name or code..."
                  value={subjectSearch}
                  onChange={(e) => setSubjectSearch(e.target.value)}
                />
              </div>

              {subjectFolders.length > 0 ? (
                <div className="subjects-grid">
                  {subjectFolders.map((folder) => (
                    <button
                      key={`${folder.department}-${folder.subject}`}
                      type="button"
                      className="subject-folder-card"
                      onClick={() => selectSubjectFolder(folder)}
                    >
                      <div className="subject-folder-top">
                        <div className="folder-icon-wrap">
                          <BookOpen size={20} />
                        </div>
                        <span className="subject-paper-badge">
                          {folder.count} {folder.count === 1 ? "Paper" : "Papers"}
                        </span>
                      </div>
                      <h3>{folder.subject}</h3>
                      <p className="subject-folder-code">
                        {folder.code} · Semester {folder.semester}
                      </p>
                      <p className="subject-folder-years">
                        Years: {[...folder.years].sort((a, b) => Number(b) - Number(a)).join(", ")}
                      </p>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="no-papers">
                  <FolderOpen size={38} />
                  <h3>No subject papers imported yet</h3>
                  <p>
                    There are currently no papers stored for{" "}
                    <strong>
                      {selectedDepartment !== "All" ? selectedDepartment : selectedCourse}
                    </strong>
                    . Once authorized PDFs are imported in Phase 4, subject folders will
                    appear here automatically.
                  </p>
                </div>
              )}
            </section>
          )}

          {/* VIEW 4 & 5: PAPERS LIST / GRID & STARRED */}
          {(viewMode === "papers" || viewMode === "starred") && (
            <section className="library-content">
              <div className="library-title-row">
                <div>
                  <h1>
                    {viewMode === "starred"
                      ? "Starred Question Papers"
                      : selectedSubject !== "All"
                      ? `${selectedSubject} — Question Papers`
                      : "Browse Question Papers"}
                  </h1>
                  <p>
                    Regular examination papers are displayed first, sorted newest year
                    first.
                  </p>
                </div>

                <div className="library-controls-right">
                  <span className="paper-count">
                    {filteredPapers.length}{" "}
                    {filteredPapers.length === 1 ? "Paper" : "Papers"}
                  </span>

                  <div className="view-toggle" role="group" aria-label="View layout">
                    <button
                      type="button"
                      className={displayMode === "list" ? "active" : ""}
                      onClick={() => setDisplayMode("list")}
                      title="List view"
                    >
                      <List size={16} />
                      <span>List</span>
                    </button>
                    <button
                      type="button"
                      className={displayMode === "grid" ? "active" : ""}
                      onClick={() => setDisplayMode("grid")}
                      title="Grid view"
                    >
                      <LayoutGrid size={16} />
                      <span>Grid</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Filters */}
              <div className="library-filters">
                <div className="filter-row">
                  <div className="filter-item">
                    <label>Course</label>
                    <div className="filter-select">
                      <GraduationCap size={15} />
                      <select
                        value={selectedCourse}
                        onChange={(e) => {
                          setSelectedCourse(e.target.value);
                          setSelectedDepartment("All");
                          setSelectedSubject("All");
                        }}
                      >
                        <option value="All">All Courses</option>
                        {COURSES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={15} />
                    </div>
                  </div>

                  <div className="filter-item">
                    <label>Department</label>
                    <div className="filter-select">
                      <Filter size={15} />
                      <select
                        value={selectedDepartment}
                        onChange={(e) => {
                          setSelectedDepartment(e.target.value);
                          setSelectedSubject("All");
                        }}
                      >
                        <option value="All">All Departments</option>
                        {(currentCourseObj
                          ? currentCourseObj.departments
                          : DEMO_DEPARTMENTS
                        ).map((dept) => (
                          <option key={dept} value={dept}>
                            {dept}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={15} />
                    </div>
                  </div>

                  <div className="filter-item">
                    <label>Semester</label>
                    <div className="filter-select">
                      <select
                        value={semester}
                        onChange={(e) => setSemester(e.target.value)}
                      >
                        <option value="All">All Semesters</option>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                          <option key={sem} value={String(sem)}>
                            Semester {sem}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={15} />
                    </div>
                  </div>

                  <div className="filter-item">
                    <label>Subject</label>
                    <div className="filter-select">
                      <BookOpen size={15} />
                      <select
                        value={selectedSubject}
                        onChange={(e) => setSelectedSubject(e.target.value)}
                      >
                        <option value="All">All Subjects</option>
                        {availableSubjects.map((subj) => (
                          <option key={subj} value={subj}>
                            {subj}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={15} />
                    </div>
                  </div>

                  <div className="filter-item">
                    <label>Exam Type</label>
                    <div className="filter-select">
                      <select
                        value={exam}
                        onChange={(e) => setExam(e.target.value)}
                      >
                        <option value="All">All Exam Types</option>
                        {availableExams.map((ex) => (
                          <option key={ex} value={ex}>
                            {ex}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={15} />
                    </div>
                  </div>

                  <div className="filter-item">
                    <label>Year</label>
                    <div className="filter-select">
                      <Calendar size={15} />
                      <select
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                      >
                        <option value="All">All Years</option>
                        {availableYears.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={15} />
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="reset-library-filters"
                  onClick={resetAllFilters}
                >
                  <RotateCcw size={15} />
                  Reset Filters
                </button>
              </div>

              {/* Results: List or Grid */}
              {filteredPapers.length > 0 ? (
                displayMode === "list" ? (
                  <div className="papers-table-wrap">
                    <table className="papers-table">
                      <thead>
                        <tr>
                          <th>Paper</th>
                          <th>Type</th>
                          <th>Semester</th>
                          <th>Year</th>
                          <th>Department</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredPapers.map((paper) => {
                          const isStarred = starredIds.includes(paper.id);
                          return (
                            <tr key={paper.id}>
                              <td>
                                <button
                                  type="button"
                                  className="paper-row-title-btn"
                                  onClick={() => setActivePaper(paper)}
                                >
                                  <FileText size={18} />
                                  <div>
                                    <strong>
                                      {paper.subject} ({paper.code})
                                    </strong>
                                    <span>
                                      {paper.course} · Demo Sample PDF
                                    </span>
                                  </div>
                                </button>
                              </td>
                              <td>
                                <span
                                  className={`exam-badge ${
                                    paper.isRegular ? "regular" : "other"
                                  }`}
                                >
                                  {paper.isRegular ? "Regular · " : ""}
                                  {paper.exam}
                                </span>
                              </td>
                              <td>
                                <span className="sem-pill">Sem {paper.semester}</span>
                              </td>
                              <td>
                                <strong>{paper.year}</strong>
                              </td>
                              <td className="dept-cell">{paper.department}</td>
                              <td>
                                <div className="row-actions">
                                  <button
                                    type="button"
                                    className="row-btn preview"
                                    onClick={() => setActivePaper(paper)}
                                    title="Preview PDF"
                                  >
                                    <Eye size={15} />
                                    <span>Preview</span>
                                  </button>

                                  <a
                                    href={paper.pdfUrl}
                                    download={`${paper.code}-${paper.subject.replace(
                                      /\s+/g,
                                      "_"
                                    )}-${paper.year}.pdf`}
                                    className="row-btn download"
                                    title="Download PDF"
                                  >
                                    <Download size={15} />
                                  </a>

                                  <button
                                    type="button"
                                    className={`row-btn star ${
                                      isStarred ? "starred" : ""
                                    }`}
                                    onClick={() => toggleStar(paper.id)}
                                    title={
                                      isStarred ? "Remove star" : "Star paper"
                                    }
                                    aria-label={
                                      isStarred ? "Remove star" : "Star paper"
                                    }
                                  >
                                    <Star
                                      size={15}
                                      fill={isStarred ? "currentColor" : "none"}
                                    />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="papers-grid">
                    {filteredPapers.map((paper) => {
                      const isStarred = starredIds.includes(paper.id);
                      return (
                        <div className="paper-card" key={paper.id}>
                          <div className="paper-card-top">
                            <div className="paper-icon">
                              <FileText size={22} />
                            </div>
                            <div className="paper-card-badges">
                              {paper.isDemo && (
                                <span className="demo-badge">DEMO</span>
                              )}
                              <button
                                type="button"
                                className={`star-icon-btn ${
                                  isStarred ? "starred" : ""
                                }`}
                                onClick={() => toggleStar(paper.id)}
                                aria-label={isStarred ? "Remove star" : "Star paper"}
                              >
                                <Star
                                  size={16}
                                  fill={isStarred ? "currentColor" : "none"}
                                />
                              </button>
                            </div>
                          </div>

                          <p className="paper-department">
                            {paper.course} · {paper.department}
                          </p>
                          <h3>{paper.subject}</h3>
                          <p className="paper-code">{paper.code}</p>

                          <div className="paper-details">
                            <span>Sem {paper.semester}</span>
                            <span
                              className={
                                paper.isRegular ? "regular-pill" : ""
                              }
                            >
                              {paper.exam}
                            </span>
                            <span>{paper.year}</span>
                          </div>

                          <div className="paper-actions">
                            <button
                              type="button"
                              className="preview-button"
                              onClick={() => setActivePaper(paper)}
                            >
                              <Eye size={16} />
                              Preview PDF
                            </button>

                            <a
                              href={paper.pdfUrl}
                              download={`${paper.code}-${paper.subject.replace(
                                /\s+/g,
                                "_"
                              )}-${paper.year}.pdf`}
                              className="download-button"
                              title="Download PDF"
                            >
                              <Download size={16} />
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )
              ) : (
                <div className="no-papers">
                  <FileText size={38} />
                  <h3>
                    {viewMode === "starred"
                      ? "No starred papers yet"
                      : "No matching question papers found"}
                  </h3>
                  <p>
                    {viewMode === "starred"
                      ? "Click the star icon on any paper to save it here for quick revision."
                      : "Try adjusting your filters or resetting them to view available demo papers."}
                  </p>
                </div>
              )}
            </section>
          )}

          <footer className="library-footer">
            SmartPYQ © 2026 · Ramdeobaba University, Nagpur
          </footer>
        </main>
      </div>

      {/* Embedded PDF Viewer Modal */}
      {activePaper && (
        <PdfViewerModal
          paper={activePaper}
          onClose={() => setActivePaper(null)}
        />
      )}
    </div>
  );
}

export default Library;
