import { useEffect, useState } from "react";
import api from "../../services/api";

function AdminDashboard() {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [approvingId, setApprovingId] = useState(null);
  const [processingId, setProcessingId] = useState(null);

  useEffect(() => {
    const fetchPendingFaculty = async () => {
      try {
        setLoading(true);
        setError("");

        // Token automatically attached via Axios interceptor!
        const res = await api.get("/api/auth/pending-faculty");

        setFaculty(res.data.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to fetch pending faculty."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPendingFaculty();
  }, []);

  const handleApprove = async (id) => {
    try {
      setApprovingId(id);
      setError("");

      await api.patch(`/api/auth/faculty/${id}/approve`, {});

      setFaculty((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to approve faculty.");
    } finally {
      setApprovingId(null);
    }
  };

  const handleReject = async (id) => {
    try {
      setProcessingId(id);
      setError("");

      await api.patch(`/api/auth/faculty/${id}/reject`, {});

      setFaculty((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reject faculty.");
    } finally {
      setProcessingId(null);
    }
  };

  const getAvatarGradient = (name) => {
    const colors = [
      "from-blue-500 to-indigo-600",
      "from-emerald-500 to-teal-600",
      "from-purple-500 to-violet-600",
      "from-amber-500 to-orange-600",
      "from-rose-500 to-pink-600",
      "from-cyan-500 to-blue-600",
    ];
    const index = (name?.charCodeAt(0) || 0) % colors.length;
    return colors[index];
  };

  return (
    <div className="min-h-screen bg-slate-100/70 py-6 font-sans text-slate-800 sm:py-8">
      <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6 lg:px-8">

        {/* ==================== WORKSPACE HEADER ==================== */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-200/80 bg-purple-50 px-3 py-1 text-xs font-bold text-purple-700">
                <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-purple-500" />
                Admin Control Panel • Superuser Access
              </div>
              <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
                Faculty Approval Queue
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Review, verify, and manage faculty registration requests.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0 sm:items-center sm:gap-3">
              <div className="rounded-2xl border border-amber-200/80 bg-amber-50 px-3 py-2.5 text-center sm:min-w-[85px] sm:px-4 sm:py-3">
                <p className="text-xs font-semibold text-amber-600">Pending</p>
                <p className="text-base font-black text-amber-700 sm:text-lg">{faculty.length}</p>
              </div>
              <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50 px-3 py-2.5 text-center sm:min-w-[85px] sm:px-4 sm:py-3">
                <p className="text-xs font-semibold text-emerald-600">Status</p>
                <p className="text-base font-black text-emerald-700 sm:text-lg">Active</p>
              </div>
            </div>
          </div>
        </div>

        {/* ==================== ERROR ALERT ==================== */}
        {error && (
          <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-500">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-red-900">Error occurred</p>
              <p className="mt-0.5 break-words text-xs text-red-700">{error}</p>
            </div>
          </div>
        )}

        {/* ==================== LOADING SKELETON ==================== */}
        {loading && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((sk) => (
              <div
                key={sk}
                className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex items-start gap-3.5">
                  <div className="h-12 w-12 rounded-2xl bg-slate-200" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-3/4 rounded bg-slate-200" />
                    <div className="h-3 w-1/2 rounded bg-slate-100" />
                  </div>
                </div>
                <div className="space-y-2.5 border-t border-slate-100 pt-4">
                  <div className="h-3 w-full rounded bg-slate-100" />
                  <div className="h-3 w-full rounded bg-slate-100" />
                  <div className="h-3 w-2/3 rounded bg-slate-100" />
                </div>
                <div className="mt-5 flex gap-2.5">
                  <div className="h-10 flex-1 rounded-xl bg-slate-200" />
                  <div className="h-10 flex-1 rounded-xl bg-slate-100" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ==================== EMPTY STATE ==================== */}
        {!loading && !error && faculty.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-3xl">
              ✅
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              All caught up!
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
              There are no pending faculty registrations to review. New requests will appear here automatically.
            </p>
          </div>
        )}

        {/* ==================== FACULTY CARDS GRID ==================== */}
        {!loading && faculty.length > 0 && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex flex-wrap items-center gap-2 text-lg font-extrabold text-slate-900">
                Pending Requests
                <span className="whitespace-nowrap rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
                  {faculty.length} awaiting
                </span>
              </h2>
              <span className="text-xs font-medium text-slate-500">
                Sorted by registration date
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {faculty.map((item) => {
                const initial = item.name?.charAt(0)?.toUpperCase() || "?";
                const gradient = getAvatarGradient(item.name);

                return (
                  <div
                    key={item._id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl sm:p-6"
                  >
                    <div>
                      {/* Avatar + Name */}
                      <div className="mb-4 flex items-start gap-3.5">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} text-lg font-black text-white shadow-md`}
                        >
                          {initial}
                        </div>
                        <div className="min-w-0">
                          <h3 className="truncate text-base font-bold text-slate-900">
                            {item.name}
                          </h3>
                          <p className="mt-0.5 truncate text-xs text-slate-500">
                            {item.email}
                          </p>
                        </div>
                      </div>

                      {/* Info Rows */}
                      <div className="space-y-2.5 border-t border-slate-100 pt-4 text-xs">
                        <div className="flex items-start justify-between gap-3">
                          <span className="shrink-0 font-medium text-slate-500">Department</span>
                          <span className="min-w-0 break-words text-right font-bold text-slate-800">
                            {item.department || "Not provided"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-medium text-slate-500">Role</span>
                          <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-bold capitalize text-emerald-700">
                            {item.role}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-medium text-slate-500">Status</span>
                          <span className="inline-flex whitespace-nowrap items-center gap-1.5 rounded-md bg-amber-50 px-2 py-0.5 font-bold text-amber-700">
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                            Pending Review
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-5 flex items-center gap-2 sm:gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleApprove(item._id)}
                        disabled={approvingId === item._id}
                        className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {approvingId === item._id ? (
                          <>
                            <svg className="h-3.5 w-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            <span>Approving...</span>
                          </>
                        ) : (
                          <>
                            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                            <span>Approve</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleReject(item._id)}
                        disabled={processingId === item._id}
                        className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-red-200 bg-red-50 py-2.5 text-xs font-bold text-red-700 transition hover:bg-red-100 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {processingId === item._id ? (
                          <>
                            <svg className="h-3.5 w-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            <span>Rejecting...</span>
                          </>
                        ) : (
                          <>
                            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                            <span>Reject</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default AdminDashboard;
