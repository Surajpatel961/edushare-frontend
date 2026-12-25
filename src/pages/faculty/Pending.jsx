import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function FacultyPending() {
  const navigate = useNavigate();

  useEffect(() => {
    const status = localStorage.getItem("approvalStatus");
    if (status === "approved") {
      navigate("/faculty/dashboard", { replace: true });
    }
  }, [navigate]);

  return (
    <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-slate-100/70 px-4 py-8 font-sans text-slate-800 sm:py-12">
      <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl">
        
        {/* Top Gradient Banner */}
        <div className="relative overflow-hidden bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 p-6 text-center text-white sm:p-8">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

          <div className="relative z-10">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/30 bg-white/20 backdrop-blur-md">
              <svg
                className="h-8 w-8 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" strokeLinecap="round" />
              </svg>
            </div>
            <h1 className="text-2xl font-black tracking-tight">
              Approval Pending
            </h1>
            <p className="mt-1 text-sm text-amber-100">
              Your faculty account is under review
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="space-y-6 p-5 sm:p-8">
          
          {/* Status Card */}
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 p-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-100">
              <span className="h-3 w-3 animate-pulse rounded-full bg-amber-500" />
            </div>
            <div>
              <p className="text-sm font-bold text-amber-900">
                Account Status: Pending Verification
              </p>
              <p className="mt-0.5 text-xs text-amber-700">
                An administrator will review your faculty credentials and department affiliation.
              </p>
            </div>
          </div>

          {/* Timeline Steps */}
          <div>
            <h3 className="mb-4 text-sm font-bold text-slate-900">
              What happens next?
            </h3>

            <div className="space-y-0">
              {/* Step 1: Done */}
              <div className="flex gap-3.5">
                <div className="flex flex-col items-center">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="my-1 w-0.5 flex-1 bg-emerald-200" />
                </div>
                <div className="pb-5">
                  <p className="text-sm font-bold text-slate-900">Registration Complete</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Your faculty profile has been submitted successfully.
                  </p>
                </div>
              </div>

              {/* Step 2: In progress */}
              <div className="flex gap-3.5">
                <div className="flex flex-col items-center">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-amber-300 bg-amber-100 text-amber-600">
                    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-amber-500" />
                  </div>
                  <div className="my-1 w-0.5 flex-1 bg-slate-200" />
                </div>
                <div className="pb-5">
                  <p className="text-sm font-bold text-amber-700">Admin Review In Progress</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    The admin team is verifying your department and credentials.
                  </p>
                </div>
              </div>

              {/* Step 3: Upcoming */}
              <div className="flex gap-3.5">
                <div className="flex flex-col items-center">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-400">
                    3
                  </div>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-400">Access Granted</p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Once approved, sign in to access your Faculty Dashboard.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Info Tip */}
          <div className="flex items-start gap-3 rounded-2xl border border-blue-200/80 bg-blue-50 p-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-xs text-blue-800">
              <strong>Typical review time:</strong> Most accounts are reviewed within 24 – 48 hours during working days.
            </p>
          </div>

          {/* Back to Login Button */}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-bold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700 active:scale-[0.99]"
          >
            <svg className="h-4 w-4 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
            </svg>
            <span>Back to Login</span>
          </button>

          <p className="text-center text-xs text-slate-400">
            Thank you for joining EduShare. We value your contribution to campus learning.
          </p>
        </div>
      </div>
    </div>
  );
}

export default FacultyPending;
