import { Search, Bell, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function TopBar() {
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center px-6 gap-4 sticky top-0 z-20 shadow-sm">
      {/* Search */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search candidates, roles, projects..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 ml-auto">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <Bell size={20} className="text-slate-500" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          {notifOpen && (
            <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 z-50">
              <div className="p-4 border-b border-slate-100">
                <h3 className="font-semibold text-slate-800">Notifications</h3>
              </div>
              {[
                { msg: 'Interview with Ahmed Al-Rashidi scheduled for June 10', time: '2h ago' },
                { msg: 'New candidate Joud Al-Aqeel applied for Senior AI Engineer', time: '4h ago' },
                { msg: 'Contract sent to Amira Khalil', time: '6h ago' },
              ].map((n, i) => (
                <div key={i} className="p-4 hover:bg-slate-50 border-b border-slate-50 cursor-pointer">
                  <p className="text-sm text-slate-700">{n.msg}</p>
                  <p className="text-xs text-slate-400 mt-1">{n.time}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* User */}
        <div className="flex items-center gap-2 cursor-pointer hover:bg-slate-50 rounded-xl px-2 py-1 transition-colors">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold"
            style={{ background: 'linear-gradient(135deg, #0A4174, #4E8EA2)' }}>
            HR
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-medium text-slate-700">HR Admin</div>
            <div className="text-xs text-slate-400">TalentFlow</div>
          </div>
          <ChevronDown size={14} className="text-slate-400" />
        </div>
      </div>
    </header>
  );
}
