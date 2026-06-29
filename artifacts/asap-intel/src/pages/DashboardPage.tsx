import { Redirect, useLocation, Link } from "wouter";
import { useAppContext } from "@/context/AppContext";
import {
  Shield, LayoutDashboard, FileText, CalendarDays, Bell, Scale, Code
} from "lucide-react";

export default function DashboardPage() {
  const { auth, subscription } = useAppContext();
  const [, setLocation] = useLocation();

  if (!auth.isLoggedIn) {
    return <Redirect to="/" />;
  }

  const getInitials = (name: string) =>
    name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();

  const planLabel =
    subscription === "all_access" ? "All Access" :
    subscription === "dashboard" ? "Dashboard" :
    "Free Plan";

  return (
    <div className="min-h-[100dvh] flex bg-[#F4F0EC]">

      {/* ── Sidebar ──────────────────────────────────────────────────── */}
      <div className="w-[240px] fixed inset-y-0 left-0 bg-[#07203F] flex flex-col z-10">

        {/* Wordmark */}
        <div className="p-6 flex items-center gap-2">
          <Shield size={24} className="text-[#A65E46]" />
          <span className="text-white font-semibold text-[18px]">ASAPIntel</span>
        </div>

        {/* User */}
        <div className="px-6 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#A65E46] flex items-center justify-center text-white font-medium">
              {getInitials(auth.userName || "Prashant Sharma")}
            </div>
            <div>
              <div className="text-white font-medium text-[14px]">{auth.userName || "Prashant Sharma"}</div>
              <div className="text-white/60 text-[12px]">{planLabel}</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-4 space-y-1">
          <NavItem icon={LayoutDashboard} text="Overview" active />
          <NavItem icon={FileText} text="My Journeys" />
          <NavItem icon={CalendarDays} text="Compliance Calendar" />
          <NavItem icon={Bell} text="Regulatory Alerts" />
          <NavItem icon={Scale} text="Verified Law Partners" />
          {subscription === "all_access" && (
            <NavItem icon={Code} text="Developer" href="/dashboard/developer" />
          )}
        </nav>

        {/* Bottom */}
        <div className="p-6 border-t border-white/10 mt-auto">
          {subscription === "free" ? (
            <>
              <p className="text-[12px] text-white/70 mb-2">1 of 2 journeys used</p>
              <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden mb-4">
                <div className="h-full bg-[#A65E46] w-1/2" />
              </div>
              <button
                className="w-full bg-[#A65E46] text-white hover:bg-[#8B4F3B] h-9 text-[13px] rounded-md px-4 font-medium transition-colors"
                onClick={() => setLocation("/pricing")}
              >
                Upgrade →
              </button>
            </>
          ) : (
            <>
              <p className="text-[12px] text-white/70 mb-3">{planLabel} — unlimited journeys</p>
              <button
                className="w-full bg-white/10 text-white hover:bg-white/15 h-9 text-[13px] rounded-md px-4 font-medium transition-colors"
                onClick={() => setLocation("/pricing")}
              >
                Manage Plan →
              </button>
            </>
          )}
        </div>
      </div>

      {/* ── Main Content ─────────────────────────────────────────────── */}
      <div className="flex-1 ml-[240px] p-8 space-y-6">

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard value="2" label="Analyses This Month" sub="Latest: 4 hours ago" accentColor="#A65E46" />
          <StatCard value="3" label="Upcoming Filing Deadlines" sub="Next: FC-GPR in 22 days" accentColor="#EF4444" />
          <StatCard value="1" label="Regulatory Updates" sub="Press Note 2 (2026) issued" accentColor="#10B981" />
          <StatCard value="2" label="Active Investments Tracked" sub="India portfolio" accentColor="#07203F" />
        </div>

        {/* Recent FDI Analyses */}
        <div className="bg-white border border-[#E8E0D8] rounded-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[18px] font-medium text-[#02000D]">Recent FDI Analyses</h3>
            <button
              onClick={() => setLocation("/assess")}
              className="bg-[#A65E46] text-white hover:bg-[#8B4F3B] h-8 text-[13px] px-3 rounded-md font-medium transition-colors"
            >
              New Analysis +
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E8E0D8] text-[13px] text-[#7A6E66]">
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Reference</th>
                  <th className="pb-3 font-medium">Scenario</th>
                  <th className="pb-3 font-medium">Complexity</th>
                  <th className="pb-3 font-medium">Route</th>
                  <th className="pb-3 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E0D8] text-[14px]">
                <tr>
                  <td className="py-4 text-[#3D3630]">14 Jun 2026</td>
                  <td className="py-4 font-medium text-[#02000D]">ASAP-2026-0847</td>
                  <td className="py-4 text-[#7A6E66]">Singapore PE Fund — Fintech — 40% CCPS</td>
                  <td className="py-4">
                    <span className="bg-[#FEF3C7] text-[#D97706] text-[11px] font-bold px-2 py-0.5 rounded">HIGH</span>
                  </td>
                  <td className="py-4">
                    <span className="bg-[#D1FAE5] text-[#065F46] text-[11px] font-bold px-2 py-0.5 rounded">Automatic</span>
                  </td>
                  <td className="py-4 text-right">
                    <Link href="/journey" className="text-[#A65E46] hover:underline font-medium text-[13px]">View Journey</Link>
                  </td>
                </tr>
                <tr>
                  <td className="py-4 text-[#3D3630]">28 May 2026</td>
                  <td className="py-4 font-medium text-[#02000D]">ASAP-2026-0831</td>
                  <td className="py-4 text-[#7A6E66]">US VC Fund — SaaS — 25% Equity</td>
                  <td className="py-4">
                    <span className="bg-[#D1FAE5] text-[#065F46] text-[11px] font-bold px-2 py-0.5 rounded">MEDIUM</span>
                  </td>
                  <td className="py-4">
                    <span className="bg-[#D1FAE5] text-[#065F46] text-[11px] font-bold px-2 py-0.5 rounded">Automatic</span>
                  </td>
                  <td className="py-4 text-right">
                    <Link href="/journey" className="text-[#A65E46] hover:underline font-medium text-[13px]">View Journey</Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Compliance Calendar */}
        <div className="bg-white border border-[#E8E0D8] rounded-xl p-6">
          <div className="flex items-start gap-3 mb-1">
            <CalendarDays size={20} className="text-[#07203F] mt-0.5 shrink-0" />
            <div>
              <h3 className="text-[18px] font-medium text-[#02000D]">Upcoming Filing Obligations</h3>
              <p className="text-[13px] text-[#7A6E66] mt-0.5">Based on your active analyses.</p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {/* FC-GPR */}
            <div className="flex items-center justify-between border-l-[3px] border-l-[#EF4444] pl-4 py-2">
              <div>
                <div className="text-[14px] font-medium text-[#02000D]">FC-GPR Filing — ASAP-2026-0847</div>
                <div className="text-[12px] text-[#7A6E66] mt-0.5">Due 30 Jun 2026</div>
              </div>
              <span className="bg-[#FEE2E2] text-[#B91C1C] text-[11px] font-bold px-2 py-0.5 rounded whitespace-nowrap">22 days URGENT</span>
            </div>

            {/* PAS-3 */}
            <div className="flex items-center justify-between border-l-[3px] border-l-[#F59E0B] pl-4 py-2">
              <div>
                <div className="text-[14px] font-medium text-[#02000D]">PAS-3 Return of Allotment — ASAP-2026-0847</div>
                <div className="text-[12px] text-[#7A6E66] mt-0.5">Due 30 Jun 2026</div>
              </div>
            </div>

            {/* FLA */}
            <div className="flex items-center justify-between border-l-[3px] border-l-[#10B981] pl-4 py-2">
              <div>
                <div className="text-[14px] font-medium text-[#02000D]">FLA Annual Return</div>
                <div className="text-[12px] text-[#7A6E66] mt-0.5">Due 15 Jul 2026</div>
              </div>
              <span className="bg-[#D1FAE5] text-[#065F46] text-[11px] font-bold px-2 py-0.5 rounded">37 days</span>
            </div>

            {/* FC-TRS done */}
            <div className="flex items-center justify-between border-l-[3px] border-l-[#E8E0D8] pl-4 py-2">
              <div>
                <div className="text-[14px] font-medium text-[#7A6E66] line-through">FC-TRS — ASAP-2026-0831</div>
                <div className="text-[12px] text-[#7A6E66] mt-0.5">Completed 28 May 2026</div>
              </div>
              <span className="text-[#10B981]">✓</span>
            </div>
          </div>
        </div>

        {/* Regulatory Alerts */}
        <div className="bg-white border border-[#E8E0D8] rounded-xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Bell size={18} className="text-[#07203F]" />
            <h3 className="text-[18px] font-medium text-[#02000D]">Recent Regulatory Updates</h3>
          </div>

          <div className="space-y-4">
            {/* Alert 1 */}
            <div className="flex items-start gap-3 border-b border-[#F0ECE8] pb-4">
              <span className="bg-[#DBEAFE] text-[#1D4ED8] text-[10px] font-bold px-2 py-0.5 rounded uppercase shrink-0 mt-0.5">New</span>
              <div className="flex-1">
                <p className="text-[14px] text-[#3D3630] leading-snug">
                  <span className="font-semibold">Press Note 2 (2026 Series)</span> — DPIIT modified land-border investment rules effective March 2026. Automatic route now available for land-border country investors meeting PMLA beneficial ownership threshold.
                </p>
              </div>
              <span className="text-[12px] text-[#7A6E66] shrink-0">Mar 2026</span>
            </div>

            {/* Alert 2 */}
            <div className="flex items-start gap-3">
              <span className="bg-[#FEF3C7] text-[#D97706] text-[10px] font-bold px-2 py-0.5 rounded uppercase shrink-0 mt-0.5">Update</span>
              <div className="flex-1">
                <p className="text-[14px] text-[#3D3630] leading-snug">
                  <span className="font-semibold">RBI FIRMS portal updated</span> — bulk CSV upload for FC-GPR multi-investor allotments now available. 30-day filing deadline per allotment date unchanged.
                </p>
              </div>
              <span className="text-[12px] text-[#7A6E66] shrink-0">Jul 2025</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatCard({ value, label, sub, accentColor }: { value: string; label: string; sub: string; accentColor: string }) {
  return (
    <div
      className="bg-white border border-[#E8E0D8] rounded-xl p-5"
      style={{ borderLeftWidth: 3, borderLeftColor: accentColor }}
    >
      <div className="text-[32px] font-bold text-[#02000D] leading-none mb-1">{value}</div>
      <div className="text-[14px] font-medium text-[#3D3630]">{label}</div>
      <div className="text-[12px] text-[#7A6E66] mt-2">{sub}</div>
    </div>
  );
}

function NavItem({ icon: Icon, text, active, href }: { icon: any; text: string; active?: boolean; href?: string }) {
  const inner = (
    <span className={`w-full flex items-center gap-3 px-5 py-2 rounded-lg text-[14px] font-medium transition-colors ${
      active ? "bg-white/12 text-white" : "text-white/65 hover:bg-white/5 hover:text-white"
    }`}>
      <Icon size={18} />
      {text}
    </span>
  );
  if (href) return <Link href={href}>{inner}</Link>;
  return <button className="w-full text-left">{inner}</button>;
}
