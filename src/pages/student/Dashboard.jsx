import { useEffect, useState } from "react";
import api from "../../services/api";

function StudentDashboard() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [semester, setSemester] = useState("");
  const [subject, setSubject] = useState("");

  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [sort, setSort] = useState("newest");

  const clearFilter = () => {
    setSearch("");
    setSemester("");
    setSubject("");
    setSort("newest");
    setPage(1);
  };

  // Reset pagination whenever filters change
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, semester, subject, sort]);

  // Debounce search by 500ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Fetch notes from backend with race-condition guard
  useEffect(() => {
    let isCurrent = true;

    const fetchNotes = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await api.get("/note", {
          params: {
            search: debouncedSearch,
            semester,
            subject,
            page,
            limit: 6,
            sort,
          },
        });

        if (isCurrent) {
          setNotes(res.data.data || []);
          setTotalPages(res.data.totalPages || 1);
        }
      } catch (err) {
        if (isCurrent) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Failed to fetch notes. Please try again."
          );
        }
      } finally {
        if (isCurrent) {
          setLoading(false);
        }
      }
    };

    fetchNotes();

    return () => {
      isCurrent = false;
    };
  }, [semester, subject, debouncedSearch, page, sort]);

  // Download counter increment
  const handleDownload = async (id) => {
    try {
      await api.patch(`/note/${id}/download`, {});

      setNotes((prevNotes) =>
        prevNotes.map((note) =>
          note._id === id
            ? {
                ...note,
                downloads: (note.downloads || 0) + 1,
              }
            : note
        )
      );
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const hasActiveFilters = Boolean(search || semester || subject || sort !== "newest");

  return (
    <div className="min-h-screen bg-slate-100/70 py-6 font-sans text-slate-800 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">

        {/* ==================== WORKSPACE HEADER & STATS ==================== */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-blue-600" />
                Student Workspace • Spring 2026
              </div>
              <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
                Academic Notes Repository
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Browse, search, and download verified notes uploaded by university faculty.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:flex sm:shrink-0 sm:items-center sm:gap-3">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50 px-2 py-2.5 text-center sm:min-w-[85px] sm:px-4 sm:py-3">
                <p className="text-xs font-semibold text-slate-500">Semesters</p>
                <p className="text-sm font-black text-blue-600 sm:text-lg">1 – 8</p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50 px-2 py-2.5 text-center sm:min-w-[85px] sm:px-4 sm:py-3">
                <p className="text-xs font-semibold text-slate-500">Catalog</p>
                <p className="text-sm font-black text-slate-900 sm:text-lg">Verified</p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50 px-2 py-2.5 text-center sm:min-w-[85px] sm:px-4 sm:py-3">
                <p className="text-xs font-semibold text-slate-500">Access</p>
                <p className="text-sm font-black text-emerald-600 sm:text-lg">Free</p>
              </div>
            </div>
          </div>
        </div>

        {/* ==================== FILTER CONTROLS BAR ==================== */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
            
            {/* Search Input (5 cols) */}
            <div className="lg:col-span-5">
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Search Notes
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Search by title or topic..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>
            </div>

            {/* Semester Dropdown (2 cols) */}
            <div className="lg:col-span-2">
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Semester
              </label>
              <select
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
              >
                <option value="">All Semesters</option>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                  <option key={s} value={String(s)}>
                    Semester {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Subject Input (3 cols) */}
            <div className="lg:col-span-3">
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Subject
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="e.g. DBMS, OS..."
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>
            </div>

            {/* Sort Dropdown (2 cols) */}
            <div className="lg:col-span-2">
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Sort By
              </label>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
              >
                <option value="newest">Newest First</option>
                <option value="downloads">Most Downloaded</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>

          </div>

          {/* Action Row: Active indicator & Clear filters button */}
          {hasActiveFilters && (
            <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 text-xs sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2 text-slate-500">
                <span>Active filters:</span>
                {semester && (
                  <span className="rounded-md bg-blue-50 px-2 py-0.5 font-semibold text-blue-700">
                    Semester {semester}
                  </span>
                )}
                {subject && (
                  <span className="break-words rounded-md bg-blue-50 px-2 py-0.5 font-semibold text-blue-700">
                    Subject: {subject}
                  </span>
                )}
                {search && (
                  <span className="break-words rounded-md bg-blue-50 px-2 py-0.5 font-semibold text-blue-700">
                    Query: "{search}"
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={clearFilter}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 self-start whitespace-nowrap font-bold text-slate-600 transition hover:text-blue-600 hover:underline sm:self-auto"
              >
                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>Reset Filters</span>
              </button>
            </div>
          )}
        </div>

        {/* ==================== LOADING SKELETON STATE ==================== */}
        {loading && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((sk) => (
              <div
                key={sk}
                className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="h-6 w-20 rounded-lg bg-slate-200" />
                  <div className="h-6 w-14 rounded-lg bg-slate-200" />
                </div>
                <div className="h-5 w-3/4 rounded bg-slate-200 mb-2" />
                <div className="h-4 w-full rounded bg-slate-100 mb-1" />
                <div className="h-4 w-2/3 rounded bg-slate-100 mb-6" />
                <div className="border-t border-slate-100 pt-4 flex items-center justify-between mb-4">
                  <div className="h-4 w-24 rounded bg-slate-200" />
                  <div className="h-4 w-12 rounded bg-slate-200" />
                </div>
                <div className="h-10 w-full rounded-xl bg-slate-200" />
              </div>
            ))}
          </div>
        )}

        {/* ==================== ERROR STATE ==================== */}
        {!loading && error && (
          <div
            role="alert"
            className="flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-start sm:p-5"
          >
            <svg className="mt-0.5 h-5 w-5 shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="min-w-0 flex-1">
              <p className="font-bold">Unable to load course materials</p>
              <p className="mt-0.5 break-words text-xs text-red-600">{error}</p>
            </div>
            <button
              onClick={clearFilter}
              className="shrink-0 self-start rounded-lg bg-red-100 px-3 py-1.5 text-xs font-bold text-red-800 transition hover:bg-red-200"
            >
              Retry
            </button>
          </div>
        )}

        {/* ==================== EMPTY STATE ==================== */}
        {!loading && !error && notes.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white py-16 px-6 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
              🔍
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              No matching notes found
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
              We couldn't find any resources matching your search or filters. Try adjusting your search keyword or semester.
            </p>
            <button
              onClick={clearFilter}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* ==================== NOTES CONTENT & PAGINATION ==================== */}
        {!loading && !error && notes.length > 0 && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex flex-wrap items-center gap-2 text-lg font-extrabold text-slate-900">
                <span>Available Notes</span>
                <span className="whitespace-nowrap rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-700">
                  {notes.length} on this page
                </span>
              </h2>

              <p className="whitespace-nowrap text-xs font-semibold text-slate-500">
                Page {page} of {totalPages}
              </p>
            </div>

            {/* Note Cards Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {notes.map((note) => {
                const authorName = note.uploadedBy?.name || "Faculty Member";
                const authorInitial = authorName.charAt(0).toUpperCase();

                return (
                  <div
                    key={note._id}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="mb-3 flex items-start justify-between gap-2">
                        <span className="min-w-0 break-words rounded-lg border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">
                          {note.subject}
                        </span>
                        <span className="shrink-0 whitespace-nowrap rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                          Sem {note.semester}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="line-clamp-2 text-base font-bold text-slate-900 transition group-hover:text-blue-600">
                        {note.title}
                      </h3>

                      {/* Description */}
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-500">
                        {note.description || "No description provided for this resource."}
                      </p>
                    </div>

                    {/* Footer Info & Action */}
                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <div className="mb-3.5 flex items-center justify-between text-xs text-slate-500">
                        {/* Author */}
                        <div className="flex min-w-0 items-center gap-1.5">
                          <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                            {authorInitial}
                          </div>
                          <span className="truncate font-medium text-slate-700">
                            {authorName}
                          </span>
                          <span className="text-xs text-blue-600" title="Verified Faculty">
                            ✓
                          </span>
                        </div>

                        {/* Downloads */}
                        <div className="flex shrink-0 items-center gap-1 font-semibold text-slate-700">
                          <svg className="h-3.5 w-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                          </svg>
                          <span>{note.downloads || 0}</span>
                        </div>
                      </div>

                      {/* Open PDF CTA */}
                      <a
                        onClick={() => handleDownload(note._id)}
                        href={note.pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-center text-xs font-bold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 active:scale-[0.98]"
                      >
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                        <span>Open PDF Document</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2 pt-4">
                <button
                  type="button"
                  disabled={page === 1}
                  onClick={() => setPage((prev) => prev - 1)}
                  className="whitespace-nowrap rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  ← Previous
                </button>

                <div className="whitespace-nowrap rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm">
                  {page} / {totalPages}
                </div>

                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((prev) => prev + 1)}
                  className="whitespace-nowrap rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
}

export default StudentDashboard;
