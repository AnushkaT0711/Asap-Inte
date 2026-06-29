import { Redirect, useLocation, Link } from "wouter";
import { useAppContext } from "@/context/AppContext";
import { Shield, LayoutDashboard, FileText, CalendarDays, Bell, Scale, Settings, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildDealSummary } from "@/lib/dealSummary";

export default function DashboardPage() {
  const { auth, wizardData, subscription } = useAppContext();
  const dealSummary = buildDealSummary(wizardData);
  const [, setLocation] = useLocation();

  if (!auth.isLoggedIn) {
    return <Redirect to="/" />;
  }

  const getInitials = (name: string) => {
    return name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
  };

  return (
    <div className="min-h-[100dvh] flex bg-[#F4F0EC]">
      
      {/* Sidebar */}
      <div className="w-[240px] fixed inset-y-0 left-0 bg-[#07203F] flex flex-col z-10">
        <div className="p-6 flex items-center gap-2">
          <Shield size={24} className="text-[#A65E46]" />
          <span className="text-white font-semibold text-[18px]">ASAP Intel</span>
        </div>

        <div className="px-6 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#A65E46] flex items-center justify-center text-white font-medium">
              {getInitials(auth.userName || "Prashant Sharma")}
            </div>
            <div>
              <div className="text-white font-medium text-[14px]">{auth.userName || "Prashant Sharma"}</div>
              <div className="text-white/60 text-[12px]">Comprehensive Plan</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          <NavItem icon={LayoutDashboard} text="Dashboard" active />
          <NavItem icon={FileText} text="My Reports" />
          <NavItem icon={CalendarDays} text="Compliance Calendar" />
          <NavItem icon={Bell} text="Regulatory Alerts" />
          <NavItem icon={Scale} text="Verified Law Partners" />
          <NavItem icon={Settings} text="Settings" />
          {subscription === "all_access" && (
            <NavItem icon={Code} text="Developer" href="/dashboard/developer" />
          )}
        </nav>

        <div className="p-6 border-t border-white/10 mt-auto">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[12px] text-white/70">2 / reports used this month</span>
          </div>
          <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden mb-4">
            <div className="h-full bg-[#A65E46] w-2/5"></div>
          </div>
          <Button 
            className="w-full bg-[#A65E46] text-white hover:bg-[#8B4F3B] h-9 text-[13px]"
            onClick={() => setLocation("/pricing")}
          >
            Buy More Reports &rarr;
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-[240px] p-8">
        
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-[#E8E0D8] border-l-[3px] border-l-[#A65E46] rounded-xl p-5">
            <div className="text-[32px] font-bold text-[#02000D] leading-none mb-1">2</div>
            <div className="text-[14px] font-medium text-[#3D3630]">Reports This Month</div>
            <div className="text-[12px] text-[#7A6E66] mt-2">Your next report: 48 hours</div>
          </div>
          <div className="bg-white border border-[#E8E0D8] border-l-[3px] border-l-[#F59E0B] rounded-xl p-5">
            <div className="text-[32px] font-bold text-[#02000D] leading-none mb-1">4</div>
            <div className="text-[14px] font-medium text-[#3D3630]">Upcoming Filings</div>
            <div className="text-[12px] text-[#7A6E66] mt-2">Next: FC-GPR in 22 days</div>
          </div>
          <div className="bg-white border border-[#E8E0D8] border-l-[3px] border-l-[#10B981] rounded-xl p-5">
            <div className="text-[32px] font-bold text-[#02000D] leading-none mb-1">1</div>
            <div className="text-[14px] font-medium text-[#3D3630]">Regulatory Alert</div>
            <div className="text-[12px] text-[#7A6E66] mt-2">New Press Note issued</div>
          </div>
          <div className="bg-white border border-[#E8E0D8] border-l-[3px] border-l-[#07203F] rounded-xl p-5">
            <div className="text-[32px] font-bold text-[#02000D] leading-none mb-1">3</div>
            <div className="text-[14px] font-medium text-[#3D3630]">Entities Tracked</div>
            <div className="text-[12px] text-[#7A6E66] mt-2">Compliance monitored</div>
          </div>
        </div>

        {/* Recent Reports */}
        <div className="bg-white border border-[#E8E0D8] rounded-xl p-6 mt-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[18px] font-medium text-[#02000D]">Recent Assessments</h3>
            <Button 
              onClick={() => setLocation("/assess")}
              className="bg-[#A65E46] text-white hover:bg-[#8B4F3B] h-8 text-[13px] px-3"
            >
              New Assessment +
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E8E0D8] text-[13px] text-[#7A6E66]">
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Reference</th>
                  <th className="pb-3 font-medium">Deal Summary</th>
                  <th className="pb-3 font-medium">Report Type</th>
                  <th className="pb-3 font-medium">Risk</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E0D8] text-[14px]">
                <tr>
                  <td className="py-4 text-[#3D3630]">14 Jun 2026</td>
                  <td className="py-4 font-medium text-[#02000D]">ASAP-2026-0847</td>
                  <td className="py-4 text-[#7A6E66]">{dealSummary}</td>
                  <td className="py-4 text-[#3D3630]">Comprehensive</td>
                  <td className="py-4">
                    <span className="bg-[#FEF3C7] text-[#D97706] text-[11px] font-semibold px-2 py-0.5 rounded">AMBER</span>
                  </td>
                  <td className="py-4 text-[#3D3630]">Complete</td>
                  <td className="py-4 text-right">
                    <Link href="/report" className="text-[#A65E46] hover:underline font-medium">View</Link>
                  </td>
                </tr>
                <tr>
                  <td className="py-4 text-[#3D3630]">28 May 2026</td>
                  <td className="py-4 font-medium text-[#02000D]">ASAP-2026-0831</td>
                  <td className="py-4 text-[#7A6E66]">🇺🇸 US VC Fund &rarr; SaaS 25%</td>
                  <td className="py-4 text-[#3D3630]">Standard</td>
                  <td className="py-4">
                    <span className="bg-[#D1FAE5] text-[#065F46] text-[11px] font-semibold px-2 py-0.5 rounded">GREEN</span>
                  </td>
                  <td className="py-4 text-[#3D3630]">Complete</td>
                  <td className="py-4 text-right">
                    <Link href="/report" className="text-[#A65E46] hover:underline font-medium">View</Link>
                  </td>
                </tr>
                <tr>
                  <td className="py-4 text-[#3D3630]">10 May 2026</td>
                  <td className="py-4 font-medium text-[#02000D]">ASAP-2026-0812</td>
                  <td className="py-4 text-[#7A6E66]">🇦🇪 UAE Family Office &rarr; Healthcare 30%</td>
                  <td className="py-4 text-[#3D3630]">Comprehensive</td>
                  <td className="py-4">
                    <span className="bg-[#FEF3C7] text-[#D97706] text-[11px] font-semibold px-2 py-0.5 rounded">AMBER</span>
                  </td>
                  <td className="py-4 text-[#3D3630]">Complete</td>
                  <td className="py-4 text-right">
                    <Link href="/report" className="text-[#A65E46] hover:underline font-medium">View</Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Compliance Calendar */}
        <div className="bg-white border border-[#E8E0D8] rounded-xl p-6 mt-6">
          <h3 className="text-[18px] font-medium text-[#02000D] mb-6">Upcoming Filing Obligations</h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#E8E0D8] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444]"></div>
                <div>
                  <div className="text-[14px] font-medium text-[#02000D]">FC-GPR Filing — ASAP-2026-0847</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="bg-[#FEE2E2] text-[#B91C1C] text-[10px] font-bold px-1.5 py-0.5 rounded">URGENT</span>
                    <span className="text-[12px] text-[#EF4444] font-medium">22 days</span>
                  </div>
                </div>
              </div>
              <div className="text-[13px] text-[#7A6E66]">Due 30 Jun 2026</div>
            </div>

            <div className="flex items-center justify-between border-b border-[#E8E0D8] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]"></div>
                <div className="text-[14px] font-medium text-[#02000D]">PAS-3 Filing — ASAP-2026-0847</div>
              </div>
              <div className="text-[13px] text-[#7A6E66]">Due 30 Jun 2026</div>
            </div>

            <div className="flex items-center justify-between border-b border-[#E8E0D8] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]"></div>
                <div>
                  <div className="text-[14px] font-medium text-[#02000D]">FLA Annual Return</div>
                  <div className="text-[12px] text-[#10B981] font-medium mt-1">37 days</div>
                </div>
              </div>
              <div className="text-[13px] text-[#7A6E66]">Due 15 Jul 2026</div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-[#E8E0D8]"></div>
                <div>
                  <div className="text-[14px] font-medium text-[#7A6E66] line-through">FC-TRS — ASAP-2026-0831</div>
                  <div className="bg-[#D1FAE5] text-[#065F46] text-[10px] font-bold px-1.5 py-0.5 rounded inline-block mt-1">Done</div>
                </div>
              </div>
              <div className="text-[13px] text-[#7A6E66]">Completed 28 May 2026</div>
            </div>
          </div>
        </div>

      </div>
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
