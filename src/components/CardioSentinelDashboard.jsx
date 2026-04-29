import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Area } from 'recharts';
import { AlertCircle, TrendingUp, Calendar, Users, Activity, User } from 'lucide-react';

// Claude-brand orange palette
const C = {
  orange: '#D4712E',
  orangeLight: '#FEF3E9',
  orangeMid: '#F97316',
  cream: '#FAF9F7',
  surface: '#FFFFFF',
  border: '#E5E1D8',
  textPrimary: '#1A1A1A',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
};

// Tooltip style for light charts
const tooltipStyle = {
  backgroundColor: '#FFFFFF',
  border: '1px solid #E5E1D8',
  borderRadius: '8px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
  color: '#1A1A1A',
};

export default function CardioSentinelDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const patientProfile = {
    id: "JD_001",
    name: "John Doe",
    age: 64,
    abha: "91-8273-6450-1122",
    enrollmentDate: "2024-04-15",
    monitoringMonths: 12,
    status: "ACTIVE – HIGH RISK",
  };

  const trendData = [
    { month: 1, date: "Apr-24", hr: 72, tWaveInv: 0, stDep: 0, qrsDur: 95 },
    { month: 2, date: "May-24", hr: 73, tWaveInv: 0, stDep: 0, qrsDur: 96 },
    { month: 3, date: "Jun-24", hr: 74, tWaveInv: 0, stDep: 0.01, qrsDur: 95 },
    { month: 4, date: "Jul-24", hr: 75, tWaveInv: 0, stDep: 0.01, qrsDur: 96 },
    { month: 5, date: "Aug-24", hr: 76, tWaveInv: 0, stDep: 0.02, qrsDur: 97 },
    { month: 6, date: "Sep-24", hr: 75, tWaveInv: 0, stDep: 0.02, qrsDur: 96 },
    { month: 7, date: "Oct-24", hr: 77, tWaveInv: 0, stDep: 0.03, qrsDur: 97 },
    { month: 8, date: "Nov-24", hr: 78, tWaveInv: 0.5, stDep: 0.05, qrsDur: 98 },
    { month: 9, date: "Dec-24", hr: 79, tWaveInv: 1, stDep: 0.06, qrsDur: 99 },
    { month: 10, date: "Jan-25", hr: 82, tWaveInv: 2, stDep: 0.07, qrsDur: 101 },
    { month: 11, date: "Feb-25", hr: 84, tWaveInv: 3, stDep: 0.09, qrsDur: 103 },
    { month: 12, date: "Mar-25", hr: 85, tWaveInv: 4, stDep: 0.10, qrsDur: 105 },
  ];

  const labData = [
    { date: "Apr-24", hbA1c: 7.2, ldl: 135, triglycerides: 165 },
    { date: "Sep-24", hbA1c: 7.5, ldl: 140, triglycerides: 175 },
    { date: "Mar-25", hbA1c: 8.1, ldl: 155, triglycerides: 205 },
  ];

  const riskData = [
    { month: 1, framingham: 22, diamondForrest: 65 },
    { month: 6, framingham: 28, diamondForrest: 75 },
    { month: 12, framingham: 35, diamondForrest: 85 },
  ];

  const ecgComparison = [
    { metric: "Heart Rate (bpm)", baseline: 72, current: 85, normal: "60–100" },
    { metric: "QRS Duration (ms)", baseline: 95, current: 105, normal: "< 120" },
    { metric: "T-wave Inversions", baseline: 0, current: 4, normal: "0" },
    { metric: "ST Deviation (mV)", baseline: 0, current: 0.10, normal: "< 0.05" },
  ];

  const timelineEvents = [
    { month: 1, event: "Enrollment & Baseline ECG", status: "NORMAL", color: "green" },
    { month: 6, event: "Routine Follow-up", status: "NORMAL", color: "green" },
    { month: 8, event: "First Subtle Changes", status: "ALERT", color: "amber" },
    { month: 12, event: "Significant Ischemia Detected", status: "URGENT", color: "red" },
  ];

  const tabs = [
    { id: 'overview', label: '📊 Overview' },
    { id: 'ecg-trends', label: '📈 ECG Trends' },
    { id: 'lab-results', label: '🧪 Lab Results' },
    { id: 'risk-stratification', label: '⚠️ Risk Assessment' },
    { id: 'timeline', label: '📅 Timeline' },
  ];

  return (
    <div className="w-full min-h-screen bg-stone-50 text-gray-900 p-6" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div className="max-w-7xl mx-auto">

        {/* ── Header ── */}
        <div className="mb-6 rounded-2xl overflow-hidden shadow-lg" style={{ background: 'linear-gradient(135deg, #D4712E 0%, #F97316 60%, #FBBF24 100%)' }}>
          <div className="px-8 py-6 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight mb-1">
                🫀 CardioSentinel Dashboard
              </h1>
              <p className="text-orange-100 text-sm font-medium">
                AI-Based Cardiovascular Vigilance &amp; Risk Detection System
              </p>
            </div>
            <img src="/hearticon.svg" alt="Heart icon" className="w-14 h-14 opacity-80 animate-pulse" />
          </div>
        </div>

        {/* ── Patient Info Cards ── */}
        <div className="flex flex-col md:flex-row gap-3 mb-5">

          {/* Patient Photo */}
          <div className="card-hover bg-white rounded-xl border border-gray-200 shadow-sm p-5 flex flex-col items-center justify-center gap-2 min-w-[140px]">
            <div className="relative">
              <img
                src="/johndoe.png"
                alt="John Doe"
                className="w-20 h-20 rounded-full object-cover ring-4 ring-orange-100"
              />
              {/* Active monitoring indicator */}
              <span className="absolute bottom-0.5 right-0.5 w-4 h-4 bg-green-400 border-2 border-white rounded-full" title="Active monitoring" />
            </div>
            <div className="text-center">
              <div className="font-bold text-gray-900 text-sm leading-tight">{patientProfile.name}</div>
              <div className="text-xs text-gray-400 mt-0.5">{patientProfile.id}</div>
            </div>
          </div>

          {/* Detail Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 flex-1">
            {[
              { label: 'Demographics', value: `${patientProfile.age}y / M`, sub: `ABHA: ${patientProfile.abha}`, accent: false },
              { label: 'Enrollment', value: patientProfile.enrollmentDate, sub: `${patientProfile.monitoringMonths} months monitoring`, accent: false },
              { label: 'Status', value: patientProfile.status, sub: '🚨 Intervention Required', accent: true },
            ].map((card, i) => (
              <div
                key={i}
                className={`card-hover rounded-xl p-4 border ${
                  card.accent
                    ? 'bg-red-50 border-red-200'
                    : 'bg-white border-gray-200 shadow-sm'
                }`}
              >
                <div className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">{card.label}</div>
                <div className={`text-lg font-bold leading-tight ${card.accent ? 'text-red-700' : 'text-gray-900'}`}>{card.value}</div>
                <div className={`text-xs mt-1.5 font-medium ${card.accent ? 'text-red-500' : 'text-gray-500'}`}>{card.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Alert Banner ── */}
        <div className="mb-5 rounded-xl bg-red-50 border border-red-200 px-5 py-4 flex items-start gap-3 shadow-sm">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5 animate-pulse" />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-red-500 mb-0.5">Critical Finding</p>
            <p className="text-sm text-red-800 leading-relaxed">
              Progressive ischemic changes detected over 12-month monitoring period. T-wave inversions in V2–V4 with ST-segment depression (0.10 mV).{' '}
              <strong>IMMEDIATE cardiology consultation and possible coronary angiography recommended.</strong>
            </p>
          </div>
        </div>

        {/* ── Tab Navigation ── */}
        <div className="flex gap-1 mb-5 bg-white border border-gray-200 p-1 rounded-xl shadow-sm overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                activeTab === tab.id
                  ? 'text-white shadow-md'
                  : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
              }`}
              style={activeTab === tab.id ? { background: 'linear-gradient(135deg, #D4712E, #F97316)' } : {}}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ══════════════════════════════════════════
            OVERVIEW TAB
        ══════════════════════════════════════════ */}
        {activeTab === 'overview' && (
          <div className="space-y-5 tab-content">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-5">12-Month Monitoring Summary</h2>

              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { label: 'ECG Recordings', value: '48', sub: '4 per month' },
                  { label: 'Clinical Assessments', value: '12', sub: 'Monthly reviews' },
                  { label: 'Lab Tests', value: '3', sub: 'Baseline · 6-mo · 12-mo' },
                ].map((s, i) => (
                  <div key={i} className="rounded-xl p-4 text-center" style={{ background: C.orangeLight }}>
                    <div className="text-3xl font-extrabold mb-0.5" style={{ color: C.orange }}>{s.value}</div>
                    <div className="text-sm font-semibold text-gray-700">{s.label}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{s.sub}</div>
                  </div>
                ))}
              </div>

              <h3 className="text-base font-semibold text-gray-800 mb-3">Key Findings Over 12 Months</h3>
              <div className="space-y-2">
                {[
                  "Resting Heart Rate: 72 → 85 bpm (+18%)",
                  "T-wave Inversions: 0 → 4 beats (New in month 8)",
                  "ST-Segment Depression: 0 → 0.10 mV (Significant elevation)",
                  "QRS Duration: 95 → 105 ms (Conduction delay)",
                  "HbA1c: 7.2 → 8.1% (Worsening glycemic control)",
                ].map((finding, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-sm bg-red-50 rounded-lg px-3 py-2 border border-red-100">
                    <span className="text-red-500 flex-shrink-0">⚠</span>
                    <span className="text-gray-800">{finding}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl p-4 border border-amber-200 bg-amber-50">
                <h4 className="font-semibold text-amber-800 mb-1 text-sm">💡 Early Detection Benefit</h4>
                <p className="text-amber-700 text-sm leading-relaxed">
                  CardioSentinel's continuous monitoring identified progressive ischemic changes{' '}
                  <strong>3+ months before</strong> they would have been detected in standard episodic care,
                  enabling early intervention and preventing a potential acute MI.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════
            ECG TRENDS TAB
        ══════════════════════════════════════════ */}
        {activeTab === 'ecg-trends' && (
          <div className="space-y-5 tab-content">
            <div className="chart-container bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-1">Cardiac Parameters Evolution</h2>
              <p className="text-sm text-gray-500 mb-4">Heart Rate, QRS Duration, and ST Depression over 12 months</p>
              <ResponsiveContainer width="100%" height={380}>
                <ComposedChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" />
                  <XAxis dataKey="date" stroke="#9CA3AF" tick={{ fontSize: 12 }} />
                  <YAxis yAxisId="left" stroke="#9CA3AF" tick={{ fontSize: 12 }} />
                  <YAxis yAxisId="right" orientation="right" stroke="#9CA3AF" tick={{ fontSize: 12 }} />
                  <Tooltip contentStyle={tooltipStyle} labelStyle={{ fontWeight: 600 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Line yAxisId="left" type="monotone" dataKey="hr" stroke="#D4712E" name="Heart Rate (bpm)" strokeWidth={2.5} dot={{ r: 3 }} />
                  <Line yAxisId="left" type="monotone" dataKey="qrsDur" stroke="#6366F1" name="QRS Duration (ms)" strokeWidth={2.5} dot={{ r: 3 }} />
                  <Area yAxisId="right" type="monotone" dataKey="stDep" fill="#FEE2E2" stroke="#EF4444" name="ST Depression (mV)" fillOpacity={0.6} strokeWidth={2} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-container bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-1">T-Wave Inversion Progression</h2>
              <p className="text-sm text-gray-500 mb-4">Number of inverted T-wave beats per assessment</p>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" />
                  <XAxis dataKey="date" stroke="#9CA3AF" tick={{ fontSize: 12 }} />
                  <YAxis stroke="#9CA3AF" tick={{ fontSize: 12 }} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="tWaveInv" fill="#EF4444" name="T-Wave Inversions (beats)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <p className="text-xs text-gray-400 mt-3 bg-gray-50 rounded-lg px-3 py-2">
                📊 First inversion detected in month 8. By month 12, present in 4/10 beats — consistent with anterior wall ischemia.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">ECG Parameter Comparison</h2>
              <div className="space-y-3">
                {ecgComparison.map((item, i) => {
                  const pct = ((item.current - item.baseline) / (item.baseline || 1) * 100).toFixed(0);
                  const worse = item.current > item.baseline;
                  return (
                    <div key={i} className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold text-sm text-gray-800">{item.metric}</span>
                        <span className="text-xs text-gray-400 bg-white border border-gray-200 px-2 py-0.5 rounded-full">Normal: {item.normal}</span>
                      </div>
                      <div className="flex items-center gap-6">
                        <div>
                          <div className="text-xs text-gray-400">Baseline</div>
                          <div className="text-xl font-bold text-green-600">{item.baseline}</div>
                        </div>
                        <div className="text-gray-400 text-lg">→</div>
                        <div>
                          <div className="text-xs text-gray-400">Month 12</div>
                          <div className={`text-xl font-bold ${worse ? 'text-red-600' : 'text-green-600'}`}>{item.current}</div>
                        </div>
                        <div className={`ml-auto text-sm font-bold px-3 py-1 rounded-full ${worse ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                          {worse ? '+' : ''}{pct}%
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════
            LAB RESULTS TAB
        ══════════════════════════════════════════ */}
        {activeTab === 'lab-results' && (
          <div className="space-y-5 tab-content">
            <div className="chart-container bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-1">Metabolic &amp; Lipid Panel Trends</h2>
              <p className="text-sm text-gray-500 mb-4">Measured at baseline, 6-month, and 12-month assessments</p>
              <ResponsiveContainer width="100%" height={380}>
                <LineChart data={labData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" />
                  <XAxis dataKey="date" stroke="#9CA3AF" tick={{ fontSize: 12 }} />
                  <YAxis yAxisId="left" stroke="#9CA3AF" domain={[100, 250]} tick={{ fontSize: 12 }} label={{ value: 'mg/dL', angle: -90, position: 'insideLeft', fill: '#9CA3AF', fontSize: 11 }} />
                  <YAxis yAxisId="right" orientation="right" stroke="#9CA3AF" domain={[6, 10]} tick={{ fontSize: 12 }} label={{ value: 'HbA1c (%)', angle: 90, position: 'insideRight', fill: '#9CA3AF', fontSize: 11 }} />
                  <Tooltip contentStyle={tooltipStyle} labelStyle={{ fontWeight: 600 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Line yAxisId="right" type="monotone" dataKey="hbA1c" stroke="#EF4444" name="HbA1c (%)" strokeWidth={2.5} dot={{ r: 5 }} />
                  <Line yAxisId="left" type="monotone" dataKey="ldl" stroke="#D4712E" name="LDL (mg/dL)" strokeWidth={2.5} dot={{ r: 5 }} />
                  <Line yAxisId="left" type="monotone" dataKey="triglycerides" stroke="#6366F1" name="Triglycerides (mg/dL)" strokeWidth={2.5} dot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
                <h3 className="font-bold text-gray-900 mb-4">Glucose Control</h3>
                <div className="space-y-2">
                  {[
                    { label: 'HbA1c (Month 1)', value: '7.2%', color: 'green' },
                    { label: 'HbA1c (Month 6)', value: '7.5%', color: 'amber' },
                    { label: 'HbA1c (Month 12)', value: '8.1%', color: 'red' },
                  ].map((row, i) => (
                    <div key={i} className={`flex justify-between items-center px-3 py-2.5 rounded-lg text-sm border ${
                      row.color === 'green' ? 'bg-green-50 border-green-100' :
                      row.color === 'amber' ? 'bg-amber-50 border-amber-100' :
                      'bg-red-50 border-red-100'
                    }`}>
                      <span className="text-gray-700 font-medium">{row.label}</span>
                      <span className={`font-bold ${
                        row.color === 'green' ? 'text-green-700' :
                        row.color === 'amber' ? 'text-amber-700' :
                        'text-red-700'
                      }`}>{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
                <h3 className="font-bold text-gray-900 mb-4">Inflammatory Markers (hs-CRP)</h3>
                <div className="space-y-2">
                  {[
                    { label: 'hs-CRP (Month 1)', value: '1.5 mg/L', color: 'green' },
                    { label: 'hs-CRP (Month 6)', value: '2.8 mg/L', color: 'amber' },
                    { label: 'hs-CRP (Month 12)', value: '5.2 mg/L', color: 'red' },
                  ].map((row, i) => (
                    <div key={i} className={`flex justify-between items-center px-3 py-2.5 rounded-lg text-sm border ${
                      row.color === 'green' ? 'bg-green-50 border-green-100' :
                      row.color === 'amber' ? 'bg-amber-50 border-amber-100' :
                      'bg-red-50 border-red-100'
                    }`}>
                      <span className="text-gray-700 font-medium">{row.label}</span>
                      <span className={`font-bold ${
                        row.color === 'green' ? 'text-green-700' :
                        row.color === 'amber' ? 'text-amber-700' :
                        'text-red-700'
                      }`}>{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════
            RISK STRATIFICATION TAB
        ══════════════════════════════════════════ */}
        {activeTab === 'risk-stratification' && (
          <div className="space-y-5 tab-content">
            <div className="chart-container bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-1">Cardiovascular Risk Scores</h2>
              <p className="text-sm text-gray-500 mb-4">Framingham and Diamond-Forrester risk trajectories</p>
              <ResponsiveContainer width="100%" height={320}>
                <LineChart data={riskData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" />
                  <XAxis dataKey="month" stroke="#9CA3AF" tick={{ fontSize: 12 }} label={{ value: 'Monitoring Month', position: 'insideBottomRight', offset: -5, fontSize: 11, fill: '#9CA3AF' }} />
                  <YAxis stroke="#9CA3AF" tick={{ fontSize: 12 }} label={{ value: 'Risk Score (%)', angle: -90, position: 'insideLeft', fontSize: 11, fill: '#9CA3AF' }} />
                  <Tooltip contentStyle={tooltipStyle} labelStyle={{ fontWeight: 600 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Line type="monotone" dataKey="framingham" stroke="#D4712E" name="Framingham Score" strokeWidth={2.5} dot={{ r: 5 }} />
                  <Line type="monotone" dataKey="diamondForrest" stroke="#EF4444" name="Diamond-Forrester Score" strokeWidth={2.5} dot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  title: 'Framingham Risk Assessment',
                  rows: [
                    { month: 'Month 1', pct: 22, color: 'green', label: '22% (Low)' },
                    { month: 'Month 6', pct: 28, color: 'amber', label: '28% (Intermediate)' },
                    { month: 'Month 12', pct: 35, color: 'red', label: '35% (High)' },
                  ],
                },
                {
                  title: 'Pre-Test Probability of CAD',
                  rows: [
                    { month: 'Month 1', pct: 65, color: 'amber', label: '65% (Intermediate)' },
                    { month: 'Month 6', pct: 75, color: 'orange', label: '75% (High)' },
                    { month: 'Month 12', pct: 85, color: 'red', label: '85% (Very High)' },
                  ],
                },
              ].map((panel, pi) => (
                <div key={pi} className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
                  <h3 className="font-bold text-gray-900 mb-4">{panel.title}</h3>
                  <div className="space-y-3">
                    {panel.rows.map((row, ri) => {
                      const barColor = row.color === 'green' ? '#22C55E' : row.color === 'amber' ? '#F59E0B' : row.color === 'orange' ? '#F97316' : '#EF4444';
                      const trackBg = row.color === 'green' ? '#DCFCE7' : row.color === 'amber' ? '#FEF3C7' : row.color === 'orange' ? '#FEE2C8' : '#FEE2E2';
                      return (
                        <div key={ri}>
                          <div className="flex justify-between text-xs text-gray-500 mb-1">
                            <span className="font-medium">{row.month}</span>
                            <span style={{ color: barColor }} className="font-bold">{row.label}</span>
                          </div>
                          <div className="h-3 rounded-full overflow-hidden" style={{ background: trackBg }}>
                            <div className="h-3 rounded-full transition-all duration-500" style={{ width: `${row.pct}%`, background: barColor }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-red-50 border border-red-200 rounded-2xl p-5">
              <h3 className="font-bold text-red-800 mb-3 text-sm uppercase tracking-wide">Clinical Recommendations</h3>
              <ul className="space-y-1.5 text-sm text-red-700">
                {[
                  "URGENT: Stress test (ECG or chemical) required immediately",
                  "Consider coronary angiography if stress test positive",
                  "Optimize medical therapy (beta-blockers, ACE-I, statins)",
                  "Consider invasive intervention if significant stenosis found",
                  "Intensive risk factor modification (glucose, lipids, BP)",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-red-500 flex-shrink-0 mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════
            TIMELINE TAB
        ══════════════════════════════════════════ */}
        {activeTab === 'timeline' && (
          <div className="space-y-5 tab-content">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">12-Month Disease Progression Timeline</h2>
              <div className="space-y-0">
                {timelineEvents.map((event, i) => {
                  const colors = {
                    green: { dot: 'bg-green-100 text-green-700 border-green-200', badge: 'bg-green-100 text-green-700', line: 'bg-green-200' },
                    amber: { dot: 'bg-amber-100 text-amber-700 border-amber-200', badge: 'bg-amber-100 text-amber-700', line: 'bg-amber-200' },
                    red: { dot: 'bg-red-100 text-red-700 border-red-200', badge: 'bg-red-100 text-red-700', line: 'bg-red-200' },
                  }[event.color];
                  return (
                    <div key={i} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-sm font-bold flex-shrink-0 ${colors.dot}`}>
                          {event.color === 'red' ? '!' : event.color === 'amber' ? '⚠' : '✓'}
                        </div>
                        {i < timelineEvents.length - 1 && <div className={`w-0.5 h-12 mt-1 ${colors.line}`} />}
                      </div>
                      <div className="pt-2 pb-8 flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-gray-900">Month {event.month}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${colors.badge}`}>
                            {event.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">{event.event}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
              <h3 className="font-bold text-gray-900 mb-4">Key Milestones</h3>
              <div className="space-y-2">
                {[
                  { phase: 'Months 1–6: Stable Baseline', desc: 'Normal ECG, well-controlled labs. Ideal window for preventive intervention.', color: 'green' },
                  { phase: 'Months 7–9: Early Signs Emerge', desc: 'Subtle ST changes, first T-wave inversions. Critical window for preventive escalation.', color: 'amber' },
                  { phase: 'Months 10–12: Significant Deterioration', desc: 'Multiple ischemic markers. Requires immediate intervention (cath lab evaluation).', color: 'red' },
                ].map((m, i) => (
                  <div key={i} className={`flex items-start gap-3 p-3.5 rounded-xl border text-sm ${
                    m.color === 'green' ? 'bg-green-50 border-green-100' :
                    m.color === 'amber' ? 'bg-amber-50 border-amber-100' :
                    'bg-red-50 border-red-100'
                  }`}>
                    <span className={`flex-shrink-0 mt-0.5 ${m.color === 'green' ? 'text-green-600' : m.color === 'amber' ? 'text-amber-600' : 'text-red-600'}`}>
                      {m.color === 'green' ? '✓' : m.color === 'amber' ? '⚠' : '🚨'}
                    </span>
                    <div>
                      <div className={`font-semibold ${m.color === 'green' ? 'text-green-800' : m.color === 'amber' ? 'text-amber-800' : 'text-red-800'}`}>{m.phase}</div>
                      <div className="text-gray-600 text-xs mt-0.5">{m.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl p-5 border border-orange-200" style={{ background: C.orangeLight }}>
              <h3 className="font-bold mb-2" style={{ color: C.orange }}>💡 CardioSentinel Value Proposition</h3>
              <ul className="space-y-1.5 text-sm text-gray-700">
                {[
                  ['Early Detection', 'Changes detected at Month 8, not Month 12'],
                  ['Progression Tracking', 'Clear trajectory visible only through longitudinal data'],
                  ['Intervention Window', '3–4 months to act before acute MI risk'],
                  ['Prevention Opportunity', 'Medical optimization and stent placement could have prevented cardiac event'],
                  ['Lives Saved', 'Early intervention reduces mortality in ACS from 10% to <2%'],
                ].map(([bold, rest], i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span style={{ color: C.orange }} className="flex-shrink-0 mt-0.5">•</span>
                    <span><strong style={{ color: C.orange }}>{bold}:</strong> {rest}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* ── Footer ── */}
        <div className="mt-10 text-center text-gray-400 text-xs">
          <p>CardioSentinel v1.0 · Purdue University · For Clinical Use Only</p>
          <p className="mt-1">Data shown is simulated for demonstration purposes. Real patient data would be HIPAA/DPDP compliant.</p>
        </div>
      </div>
    </div>
  );
}
