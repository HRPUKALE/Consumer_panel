import React, { useMemo, useState } from 'react';
import {
  TrendingUp,
  Users,
  Mail,
  Activity,
  BarChart3,
  Calendar,
  MapPin,
  TimerReset
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const stats = [
    {
      label: 'Active Campaigns',
      value: '12',
      change: '+3 this week',
      icon: BarChart3,
      accent: 'from-blue-500 to-teal-600'
    },
    {
      label: 'Total Respondents',
      value: '8,421',
      change: '+5.2%',
      icon: Users,
      accent: 'from-emerald-500 to-lime-600'
    },
    {
      label: 'Emails Sent',
      value: '56,210',
      change: '+1,240 today',
      icon: Mail,
      accent: 'from-indigo-500 to-purple-600'
    },
    {
      label: 'Response Rate',
      value: '32.7%',
      change: '+1.1%',
      icon: Activity,
      accent: 'from-orange-500 to-rose-600'
    }
  ];

  const recentCampaigns = [
    {
      name: 'Q3 Product Feedback',
      status: 'In Progress',
      start: '2025-08-01',
      responses: 1240,
      rate: '35%'
    },
    {
      name: 'Customer Satisfaction - July',
      status: 'Completed',
      start: '2025-07-01',
      responses: 2980,
      rate: '41%'
    },
    {
      name: 'Website UX Study',
      status: 'Draft',
      start: '—',
      responses: 0,
      rate: '—'
    }
  ];

  // Email Campaign form state
  const [surveyLink, setSurveyLink] = useState<string>('');
  const [genderFilter, setGenderFilter] = useState<string>('all');
  const [targetLocation, setTargetLocation] = useState<string>('');
  const [isSending, setIsSending] = useState<boolean>(false);

  const canSend = useMemo(() => {
    return surveyLink.trim().length > 0;
  }, [surveyLink]);

  const handleSendEmails = async () => {
    if (!canSend) return;
    setIsSending(true);
    await new Promise((r) => setTimeout(r, 1200));
    setIsSending(false);
  };

  // Response tracker state
  const [responses, setResponses] = useState<number>(0);
  const [complete, setComplete] = useState<number>(0);
  const [partial, setPartial] = useState<number>(0);
  const [lastUpdatedAt, setLastUpdatedAt] = useState<string>('Never');

  const handleRefreshResponses = async () => {
    // Simulate API call
    await new Promise((r) => setTimeout(r, 800));
    const simulatedResponses = Math.floor(Math.random() * 500);
    const simulatedComplete = Math.floor(simulatedResponses * 0.6);
    const simulatedPartial = simulatedResponses - simulatedComplete;
    setResponses(simulatedResponses);
    setComplete(simulatedComplete);
    setPartial(simulatedPartial);
    setLastUpdatedAt(new Date().toLocaleString());
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-600 rounded-xl flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>
            <p className="text-slate-600">Overview of your survey campaigns</p>
          </div>
        </div>
        <button className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors">
          <Calendar className="w-4 h-4" />
          <span>This Month</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">{s.label}</p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">{s.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.accent} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <p className="mt-4 text-sm text-emerald-600">{s.change}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Engagement Overview</h3>
          <div className="h-64 bg-slate-50 border border-dashed border-slate-300 rounded-xl flex items-center justify-center text-slate-500">
            <span>Chart placeholder</span>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Campaigns</h3>
          <div className="space-y-4">
            {recentCampaigns.map((c) => (
              <div key={c.name} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-slate-900">{c.name}</p>
                  <span className={`text-xs px-2 py-1 rounded-lg ${
                    c.status === 'Completed'
                      ? 'bg-emerald-100 text-emerald-700'
                      : c.status === 'In Progress'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-slate-200 text-slate-700'
                  }`}>
                    {c.status}
                  </span>
                </div>
                <div className="mt-2 text-sm text-slate-600 flex items-center justify-between">
                  <span>Responses: {c.responses}</span>
                  <span>Rate: {c.rate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Email Campaign */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Email Campaign</h3>
              <p className="text-sm text-slate-600">Configure and send survey invitations</p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Survey Link</label>
              <div className="relative">
                <input
                  type="url"
                  placeholder="https://your-survey-platform.com/survey-id"
                  value={surveyLink}
                  onChange={(e) => setSurveyLink(e.target.value)}
                  className="w-full pl-4 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Gender Filter</label>
                <select
                  value={genderFilter}
                  onChange={(e) => setGenderFilter(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">All Genders</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="nonbinary">Non-binary</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Target Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Enter state, city, or region"
                    value={targetLocation}
                    onChange={(e) => setTargetLocation(e.target.value)}
                    className="w-full pl-9 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <button
                onClick={handleSendEmails}
                disabled={!canSend || isSending}
                className="w-full md:w-auto px-6 py-3 rounded-xl bg-slate-400 text-white disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center space-x-2 hover:bg-slate-500 transition-colors"
              >
                {isSending ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span className="mr-2">Send Survey Emails</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Response Tracker */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Response Tracker</h3>
              <p className="text-sm text-slate-600">Monitor survey participation</p>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-100">
            <div className="text-4xl font-bold text-emerald-700">{responses}</div>
            <div className="text-slate-700 mt-1">Survey Responses</div>
            <div className="flex items-center text-sm text-slate-600 mt-2">
              <TimerReset className="w-4 h-4 mr-2" />
              <span>Last updated: {lastUpdatedAt}</span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-blue-50 border border-blue-100 text-center">
              <div className="text-2xl font-bold text-blue-700">{complete}</div>
              <div className="text-sm text-blue-700/80">Complete</div>
            </div>
            <div className="p-5 rounded-xl bg-amber-50 border border-amber-100 text-center">
              <div className="text-2xl font-bold text-amber-700">{partial}</div>
              <div className="text-sm text-amber-700/80">Partial</div>
            </div>
          </div>

          <div className="mt-5">
            <button
              onClick={handleRefreshResponses}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
            >
              <TimerReset className="w-4 h-4" />
              <span>Refresh Survey Status</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
