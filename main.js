"use client";

import { useState } from "react";
import {
  Search,
  Bell,
  Settings,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  CreditCard,
  Users,
  DollarSign,
} from "lucide-react";

export default function AdvancedDashboardCard() {
  const [active, setActive] = useState("Overview");

  const tabs = ["Overview", "Analytics", "Reports"];

  return (
    <section className="min-h-screen bg-[#0B1120] text-white p-6 md:p-10">
      {/* TOP NAV */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10">
        <div>
          <h1 className="text-4xl font-bold">
            Analytics Dashboard
          </h1>

          <p className="text-gray-400 mt-2">
            Monitor your business performance in real time
          </p>
        </div>

        <div className="flex items-center gap-4">
          {/* SEARCH */}
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-3 rounded-2xl w-[300px]">
            <Search size={18} className="text-gray-400" />

            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none w-full text-sm"
            />
          </div>

          {/* ICONS */}
          <button className="bg-white/5 border border-white/10 p-3 rounded-2xl hover:bg-white/10 transition">
            <Bell size={20} />
          </button>

          <button className="bg-white/5 border border-white/10 p-3 rounded-2xl hover:bg-white/10 transition">
            <Settings size={20} />
          </button>

          {/* PROFILE */}
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-2xl">
            <img
              src="https://i.pravatar.cc/100?img=12"
              className="w-10 h-10 rounded-full"
            />

            <div className="hidden md:block">
              <h3 className="font-medium">Sakthi Vel</h3>
              <p className="text-xs text-gray-400">
                Frontend Developer
              </p>
            </div>

            <ChevronDown size={18} className="text-gray-400" />
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="flex gap-4 mb-8 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`px-6 py-3 rounded-2xl transition font-medium ${
              active === tab
                ? "bg-blue-600 shadow-lg shadow-blue-500/30"
                : "bg-white/5 border border-white/10 hover:bg-white/10"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        
        {/* CARD 1 */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-[1.02] transition">
          <div className="flex items-center justify-between">
            <div className="bg-blue-500/20 p-4 rounded-2xl">
              <DollarSign className="text-blue-400" />
            </div>

            <div className="flex items-center gap-1 text-green-400 text-sm">
              <ArrowUpRight size={16} />
              +18%
            </div>
          </div>

          <h2 className="text-gray-400 mt-6">
            Total Revenue
          </h2>

          <h1 className="text-4xl font-bold mt-2">
            $84,240
          </h1>

          <div className="mt-6 h-2 bg-white/10 rounded-full overflow-hidden">
            <div className="w-[78%] h-full bg-blue-500 rounded-full" />
          </div>
        </div>

        {/* CARD 2 */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-[1.02] transition">
          <div className="flex items-center justify-between">
            <div className="bg-green-500/20 p-4 rounded-2xl">
              <Users className="text-green-400" />
            </div>

            <div className="flex items-center gap-1 text-green-400 text-sm">
              <ArrowUpRight size={16} />
              +12%
            </div>
          </div>

          <h2 className="text-gray-400 mt-6">
            Active Users
          </h2>

          <h1 className="text-4xl font-bold mt-2">
            24.8K
          </h1>

          <div className="mt-6 flex gap-2">
            <img
              src="https://i.pravatar.cc/100?img=1"
              className="w-10 h-10 rounded-full border-2 border-[#0B1120]"
            />
            <img
              src="https://i.pravatar.cc/100?img=2"
              className="w-10 h-10 rounded-full border-2 border-[#0B1120]"
            />
            <img
              src="https://i.pravatar.cc/100?img=3"
              className="w-10 h-10 rounded-full border-2 border-[#0B1120]"
            />
          </div>
        </div>

        {/* CARD 3 */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-[1.02] transition">
          <div className="flex items-center justify-between">
            <div className="bg-red-500/20 p-4 rounded-2xl">
              <Activity className="text-red-400" />
            </div>

            <div className="flex items-center gap-1 text-red-400 text-sm">
              <ArrowDownRight size={16} />
              -4%
            </div>
          </div>

          <h2 className="text-gray-400 mt-6">
            Server Load
          </h2>

          <h1 className="text-4xl font-bold mt-2">
            68%
          </h1>

          <div className="mt-6 flex items-end gap-2 h-16">
            <div className="bg-red-400 w-full rounded-t-lg h-[30%]" />
            <div className="bg-red-400 w-full rounded-t-lg h-[60%]" />
            <div className="bg-red-400 w-full rounded-t-lg h-[45%]" />
            <div className="bg-red-400 w-full rounded-t-lg h-[80%]" />
            <div className="bg-red-400 w-full rounded-t-lg h-[55%]" />
          </div>
        </div>

        {/* CARD 4 */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-[1.02] transition">
          <div className="flex items-center justify-between">
            <div className="bg-purple-500/20 p-4 rounded-2xl">
              <CreditCard className="text-purple-400" />
            </div>

            <div className="flex items-center gap-1 text-green-400 text-sm">
              <ArrowUpRight size={16} />
              +9%
            </div>
          </div>

          <h2 className="text-gray-400 mt-6">
            Transactions
          </h2>

          <h1 className="text-4xl font-bold mt-2">
            14,320
          </h1>

          <div className="mt-6 flex justify-between text-sm text-gray-400">
            <span>Today</span>
            <span>+1,240</span>
          </div>
        </div>
      </div>

      {/* BIG PANEL */}
      <div className="grid lg:grid-cols-3 gap-6 mt-10">
        
        {/* CHART */}
        <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl font-bold">
                Revenue Analytics
              </h2>

              <p className="text-gray-400 mt-2">
                Monthly business growth performance
              </p>
            </div>

            <button className="bg-blue-600 hover:bg-blue-700 transition px-5 py-3 rounded-2xl">
              Export
            </button>
          </div>

          {/* GRAPH */}
          <div className="flex items-end gap-4 h-[300px]">
            <div className="w-full bg-blue-500 rounded-t-2xl h-[40%]" />
            <div className="w-full bg-blue-500 rounded-t-2xl h-[65%]" />
            <div className="w-full bg-blue-500 rounded-t-2xl h-[52%]" />
            <div className="w-full bg-blue-500 rounded-t-2xl h-[80%]" />
            <div className="w-full bg-blue-500 rounded-t-2xl h-[72%]" />
            <div className="w-full bg-blue-500 rounded-t-2xl h-[95%]" />
            <div className="w-full bg-blue-500 rounded-t-2xl h-[85%]" />
          </div>
        </div>

        {/* SIDE PANEL */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
          <h2 className="text-2xl font-bold mb-8">
            Recent Activity
          </h2>

          <div className="space-y-6">
            
            <div className="flex items-start gap-4">
              <div className="w-3 h-3 bg-green-400 rounded-full mt-2" />

              <div>
                <h3 className="font-medium">
                  New user registered
                </h3>

                <p className="text-sm text-gray-400 mt-1">
                  2 minutes ago
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-3 h-3 bg-blue-400 rounded-full mt-2" />

              <div>
                <h3 className="font-medium">
                  Payment completed
                </h3>

                <p className="text-sm text-gray-400 mt-1">
                  10 minutes ago
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-3 h-3 bg-red-400 rounded-full mt-2" />

              <div>
                <h3 className="font-medium">
                  Server warning detected
                </h3>

                <p className="text-sm text-gray-400 mt-1">
                  1 hour ago
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-3 h-3 bg-yellow-400 rounded-full mt-2" />

              <div>
                <h3 className="font-medium">
                  Database backup completed
                </h3>

                <p className="text-sm text-gray-400 mt-1">
                  3 hours ago
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}