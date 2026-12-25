import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/login?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate("/register");
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 font-sans text-slate-800">
      
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative overflow-hidden border-b border-slate-200/60 bg-gradient-to-b from-blue-50/60 via-white to-slate-50 px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          
          {/* Announcement Pill */}
          <div className="mb-6 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-blue-200/80 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700 shadow-sm sm:px-4 sm:text-sm">
            <span className="flex h-2 w-2 shrink-0 animate-pulse rounded-full bg-blue-600" />
            <span>Spring 2026 Academic Catalog Live</span>
            <span className="hidden text-blue-300 sm:inline">•</span>
            <span className="font-bold text-blue-600">100% Free Campus Access</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl font-black leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            The collaborative notes hub for <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 bg-clip-text text-transparent">
              your entire degree.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Eliminate last-minute exam stress. Access verified lecture slides, handwritten notes, and solved question papers curated by top students and professors.
          </p>

          {/* Main Call to Action Buttons */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Link
              to="/register"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-3.5 text-sm font-bold text-white shadow-xl shadow-blue-600/25 transition hover:bg-blue-700 active:scale-[0.99] sm:w-auto"
            >
              <span>Get Started Free</span>
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>

            <Link
              to="/login"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300/80 bg-white px-7 py-3.5 text-sm font-bold text-slate-700 shadow-sm transition hover:bg-slate-100 sm:w-auto"
            >
              <span>Sign In to Portal</span>
            </Link>
          </div>

          {/* Quick Subject Search Bar */}
          <form
            onSubmit={handleSearch}
            className="mx-auto mt-10 flex max-w-xl flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-200/50 sm:flex-row sm:items-center sm:gap-3"
          >
            <div className="flex min-w-0 flex-1 items-center gap-2.5 pl-2 sm:pl-3">
              <div className="shrink-0 text-slate-400">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search subjects: DBMS, OS, Maths..."
                className="w-full min-w-0 bg-transparent py-1.5 text-sm text-slate-800 placeholder-slate-400 outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full shrink-0 cursor-pointer rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-slate-800 sm:w-auto sm:py-2"
            >
              Search
            </button>
          </form>

          {/* Live Platform Stats */}
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-slate-200/80 pt-8 text-center sm:grid-cols-4 sm:gap-6">
            <div>
              <p className="text-xl font-black text-slate-900 sm:text-3xl">45,000+</p>
              <p className="mt-1 text-xs font-medium text-slate-500">Verified Notes</p>
            </div>
            <div>
              <p className="text-xl font-black text-blue-600 sm:text-3xl">14,000+</p>
              <p className="mt-1 text-xs font-medium text-slate-500">Active Students</p>
            </div>
            <div>
              <p className="text-xl font-black text-slate-900 sm:text-3xl">120+</p>
              <p className="mt-1 text-xs font-medium text-slate-500">Faculty Mentors</p>
            </div>
            <div>
              <p className="text-xl font-black text-emerald-600 sm:text-3xl">4.9 / 5</p>
              <p className="mt-1 text-xs font-medium text-slate-500">Satisfaction Rating</p>
            </div>
          </div>

        </div>
      </section>

      {/* ==================== SAMPLE RESOURCE PREVIEW ==================== */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <span className="rounded-md bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-600">
            Catalog Showcase
          </span>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Curated for your specific semester & branch
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Explore what students and professors are sharing right now.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md lg:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">
                Semester 4 • CSE
              </span>
              <span className="flex shrink-0 items-center gap-1 text-xs font-bold text-amber-500">
                ★ 4.9
              </span>
            </div>
            <h3 className="text-base font-bold leading-snug text-slate-900">
              Design & Analysis of Algorithms
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              Handwritten revision notes with dynamic programming proofs and complexity matrices.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-400">
              <span>By Prof. Sharma</span>
              <span className="font-semibold text-blue-600">1,420 downloads</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md lg:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                Semester 3 • ECE
              </span>
              <span className="flex shrink-0 items-center gap-1 text-xs font-bold text-amber-500">
                ★ 4.8
              </span>
            </div>
            <h3 className="text-base font-bold leading-snug text-slate-900">
              Digital Logic & Microprocessors
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              Previous 5-year solved university question papers with annotated timing diagrams.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-400">
              <span>By Tech Study Group</span>
              <span className="font-semibold text-blue-600">980 downloads</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md lg:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-md bg-purple-50 px-2.5 py-1 text-xs font-bold text-purple-700">
                Semester 2 • All Branches
              </span>
              <span className="flex shrink-0 items-center gap-1 text-xs font-bold text-amber-500">
                ★ 5.0
              </span>
            </div>
            <h3 className="text-base font-bold leading-snug text-slate-900">
              Engineering Mathematics II
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              Differential equations, Fourier transforms, and Laplace theorems formula cheat-sheet.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-400">
              <span>By Academic Council</span>
              <span className="font-semibold text-blue-600">3,120 downloads</span>
            </div>
          </div>

        </div>
      </section>

      {/* ==================== PLATFORM FEATURES ==================== */}
      <section className="border-y border-slate-200/80 bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="rounded-md bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-600">
              Why EduShare?
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Everything built for campus academic success
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Spend less time looking for syllabus resources and more time understanding your subjects.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-8">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-5 transition duration-200 hover:border-blue-300 sm:p-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-xl text-white shadow-md shadow-blue-500/20">
                📑
              </div>
              <h3 className="text-lg font-bold text-slate-900">Semester & Branch Filters</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Quickly jump between Semesters 1 through 8 and your specific department without drowning in irrelevant files.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-5 transition duration-200 hover:border-blue-300 sm:p-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-xl text-white shadow-md shadow-emerald-500/20">
                🛡️
              </div>
              <h3 className="text-lg font-bold text-slate-900">Faculty Verification</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Professors can review, approve, and badge notes to guarantee accuracy and syllabus compliance before major exams.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-5 transition duration-200 hover:border-blue-300 sm:p-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-600 text-xl text-white shadow-md shadow-purple-500/20">
                ⚡
              </div>
              <h3 className="text-lg font-bold text-slate-900">Instant Access</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Preview PDF lecture slides and download materials directly on mobile, tablet, or laptop with zero paywalls.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 3-STEP PROCESS ==================== */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <span className="rounded-md bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-600">
            Simple Process
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
            How EduShare works in 3 steps
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 text-center md:grid-cols-3 lg:gap-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-lg font-black text-blue-700">
              1
            </div>
            <h3 className="text-lg font-bold text-slate-900">Register with Your Branch</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
              Select your role (Student or Faculty), your department, and semester to auto-tailor your feed.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-black text-white shadow-md shadow-blue-500/25">
              2
            </div>
            <h3 className="text-lg font-bold text-slate-900">Explore & Save Notes</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
              Filter through thousands of course materials, past question papers, and syllabus guides.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-black text-lg">
              3
            </div>
            <h3 className="text-lg font-bold text-slate-900">Upload & Collaborate</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
              Share your own handwritten notes to help peers, gain ratings, and build campus reputation.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== CALL TO ACTION ==================== */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-800 p-6 text-center text-white shadow-2xl shadow-blue-600/30 sm:p-12 lg:p-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-400/20 blur-2xl" />

          <div className="relative z-10 mx-auto max-w-2xl space-y-5">
            <h2 className="text-2xl font-black leading-snug tracking-tight sm:text-4xl">
              Ready to make this your best semester yet?
            </h2>
            <p className="text-sm leading-relaxed text-blue-100 sm:text-base">
              Join thousands of students and faculty members collaborating on EduShare today. 100% free for everyone.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 pt-4 sm:flex-row">
              <Link
                to="/register"
                className="w-full rounded-xl bg-white px-8 py-3.5 text-sm font-extrabold text-blue-700 shadow-lg transition hover:bg-blue-50 sm:w-auto"
              >
                Create Your Free Account →
              </Link>
              <Link
                to="/login"
                className="w-full rounded-xl border border-white/20 bg-blue-800/60 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-blue-800/90 sm:w-auto"
              >
                Sign In to Portal
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

export default Home;
