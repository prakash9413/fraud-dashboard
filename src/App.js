import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Shield, AlertTriangle, CheckCircle, TrendingDown, Clock, DollarSign } from 'lucide-react';

export default function FraudDetectionDashboard() {
  const [timeFilter, setTimeFilter] = useState('24h');
  const [riskFilter, setRiskFilter] = useState('All');

  // Real-time transaction data
  const transactionTrend = [
    { time: '00:00', total: 1200, fraud: 24, blocked: 22 },
    { time: '04:00', total: 800, fraud: 16, blocked: 15 },
    { time: '08:00', total: 2400, fraud: 48, blocked: 46 },
    { time: '12:00', total: 3200, fraud: 64, blocked: 61 },
    { time: '16:00', total: 2800, fraud: 56, blocked: 54 },
    { time: '20:00', total: 2200, fraud: 44, blocked: 42 },
    { time: '23:00', total: 1600, fraud: 32, blocked: 30 }
  ];

  // Model performance metrics
  const modelMetrics = {
    accuracy: 96.8,
    precision: 94.2,
    recall: 92.5,
    f1Score: 93.3,
    rocAuc: 97.5,
    falsePositiveReduction: 45
  };

  // Fraud by category
  const fraudByCategory = [
    { category: 'Online', count: 145, amount: 45000, color: '#ef4444' },
    { category: 'POS', count: 89, amount: 28000, color: '#f59e0b' },
    { category: 'ATM', count: 56, amount: 18000, color: '#8b5cf6' },
    { category: 'Transfer', count: 34, amount: 12000, color: '#3b82f6' }
  ];

  // Risk score distribution
  const riskDistribution = [
    { range: '0-20', count: 15200, percentage: 76 },
    { range: '21-40', count: 3200, percentage: 16 },
    { range: '41-60', count: 1000, percentage: 5 },
    { range: '61-80', count: 400, percentage: 2 },
    { range: '81-100', count: 200, percentage: 1 }
  ];

  // Feature importance
  const featureImportance = [
    { feature: 'Transaction Amount', importance: 28 },
    { feature: 'Distance from Home', importance: 22 },
    { feature: 'Time of Day', importance: 18 },
    { feature: 'Transaction Velocity', importance: 15 },
    { feature: 'Merchant Category', importance: 10 },
    { feature: 'Card Age', importance: 7 }
  ];

  // Recent high-risk transactions
  const recentAlerts = [
    { id: 'TXN_001234', amount: 2500, risk: 95, location: 'Online - Foreign', time: '2 min ago', status: 'Blocked' },
    { id: 'TXN_001235', amount: 1800, risk: 88, location: 'ATM - 500km away', time: '5 min ago', status: 'Blocked' },
    { id: 'TXN_001236', amount: 3200, risk: 92, location: 'Online Purchase', time: '8 min ago', status: 'Under Review' },
    { id: 'TXN_001237', amount: 1500, risk: 78, location: 'POS - Electronics', time: '12 min ago', status: 'Blocked' },
    { id: 'TXN_001238', amount: 950, risk: 72, location: 'Online - Jewelry', time: '15 min ago', status: 'Under Review' }
  ];

  const totalTransactions = 20000;
  const fraudDetected = 324;
  const fraudBlocked = 308;
  const amountSaved = 1245000;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-gray-100 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Shield className="w-10 h-10 text-green-400" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            Fraud Detection Dashboard
          </h1>
        </div>
        <p className="text-gray-400">Real-time ML-powered transaction monitoring</p>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <select 
          className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-gray-100 focus:outline-none focus:border-green-500"
          value={timeFilter}
          onChange={(e) => setTimeFilter(e.target.value)}
        >
          <option value="1h">Last Hour</option>
          <option value="24h">Last 24 Hours</option>
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days</option>
        </select>

        <select 
          className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-gray-100 focus:outline-none focus:border-green-500"
          value={riskFilter}
          onChange={(e) => setRiskFilter(e.target.value)}
        >
          <option value="All">All Risk Levels</option>
          <option value="High">High Risk (80-100)</option>
          <option value="Medium">Medium Risk (50-79)</option>
          <option value="Low">Low Risk (0-49)</option>
        </select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-green-100 text-sm">Model Accuracy</p>
              <h3 className="text-3xl font-bold text-white">{modelMetrics.accuracy}%</h3>
            </div>
            <div className="bg-green-500 rounded-full p-3">
              <Shield className="w-8 h-8 text-white" />
            </div>
          </div>
          <p className="text-green-100 text-sm">ROC-AUC: {modelMetrics.rocAuc}%</p>
        </div>

        <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-red-100 text-sm">Fraud Detected</p>
              <h3 className="text-3xl font-bold text-white">{fraudDetected}</h3>
            </div>
            <div className="bg-red-500 rounded-full p-3">
              <AlertTriangle className="w-8 h-8 text-white" />
            </div>
          </div>
          <p className="text-red-100 text-sm">{fraudBlocked} blocked successfully</p>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-blue-100 text-sm">Amount Saved</p>
              <h3 className="text-3xl font-bold text-white">${(amountSaved/1000).toFixed(0)}K</h3>
            </div>
            <div className="bg-blue-500 rounded-full p-3">
              <DollarSign className="w-8 h-8 text-white" />
            </div>
          </div>
          <p className="text-blue-100 text-sm">Protected from fraud</p>
        </div>

        <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-purple-100 text-sm">False Positive ↓</p>
              <h3 className="text-3xl font-bold text-white">{modelMetrics.falsePositiveReduction}%</h3>
            </div>
            <div className="bg-purple-500 rounded-full p-3">
              <TrendingDown className="w-8 h-8 text-white" />
            </div>
          </div>
          <p className="text-purple-100 text-sm">Reduction achieved</p>
        </div>
      </div>

      {/* Main Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Transaction Monitoring */}
        <div className="bg-slate-800 rounded-xl p-6 shadow-xl">
          <h3 className="text-xl font-bold mb-4 text-gray-100">Real-Time Transaction Monitoring</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={transactionTrend}>
              <defs>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorFraud" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              />
              <Legend />
              <Area type="monotone" dataKey="total" stroke="#3b82f6" fillOpacity={1} fill="url(#colorTotal)" name="Total Transactions" />
              <Area type="monotone" dataKey="fraud" stroke="#ef4444" fillOpacity={1} fill="url(#colorFraud)" name="Fraud Detected" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Fraud by Transaction Type */}
        <div className="bg-slate-800 rounded-xl p-6 shadow-xl">
          <h3 className="text-xl font-bold mb-4 text-gray-100">Fraud by Transaction Type</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={fraudByCategory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="category" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              />
              <Legend />
              <Bar dataKey="count" fill="#ef4444" name="Fraud Cases" />
              <Bar dataKey="amount" fill="#f59e0b" name="Amount ($)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Main Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Risk Score Distribution */}
        <div className="bg-slate-800 rounded-xl p-6 shadow-xl">
          <h3 className="text-xl font-bold mb-4 text-gray-100">Risk Score Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={riskDistribution} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis type="number" stroke="#9ca3af" />
              <YAxis dataKey="range" type="category" stroke="#9ca3af" width={80} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              />
              <Bar dataKey="count" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-5 gap-2">
            {riskDistribution.map((item, idx) => (
              <div key={idx} className="text-center">
                <div className={`text-xs ${idx >= 3 ? 'text-red-400' : 'text-green-400'}`}>
                  {item.percentage}%
                </div>
                <div className="text-xs text-gray-500">{item.range}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Feature Importance */}
        <div className="bg-slate-800 rounded-xl p-6 shadow-xl">
          <h3 className="text-xl font-bold mb-4 text-gray-100">Model Feature Importance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={featureImportance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis type="number" stroke="#9ca3af" />
              <YAxis dataKey="feature" type="category" stroke="#9ca3af" width={140} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              />
              <Bar dataKey="importance" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent High-Risk Alerts */}
      <div className="bg-slate-800 rounded-xl p-6 shadow-xl mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-100">Recent High-Risk Transactions</h3>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-gray-400" />
            <span className="text-sm text-gray-400">Live updates</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Transaction ID</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Amount</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Risk Score</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Location/Type</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Time</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentAlerts.map((alert, idx) => (
                <tr key={idx} className="border-b border-slate-700 hover:bg-slate-700/50 transition-colors">
                  <td className="py-3 px-4 text-sm font-mono text-gray-300">{alert.id}</td>
                  <td className="py-3 px-4 text-sm font-semibold text-cyan-400">${alert.amount.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${alert.risk >= 90 ? 'bg-red-500' : alert.risk >= 75 ? 'bg-orange-500' : 'bg-yellow-500'}`}></div>
                      <span className={`text-sm font-bold ${alert.risk >= 90 ? 'text-red-400' : alert.risk >= 75 ? 'text-orange-400' : 'text-yellow-400'}`}>
                        {alert.risk}%
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-300">{alert.location}</td>
                  <td className="py-3 px-4 text-sm text-gray-400">{alert.time}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      alert.status === 'Blocked' 
                        ? 'bg-red-500/20 text-red-400' 
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {alert.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Model Performance Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-800 rounded-xl p-6 border-l-4 border-green-500">
          <h4 className="font-bold text-gray-100 mb-3">Detection Rate</h4>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Precision</span>
              <span className="text-lg font-bold text-green-400">{modelMetrics.precision}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Recall</span>
              <span className="text-lg font-bold text-green-400">{modelMetrics.recall}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">F1-Score</span>
              <span className="text-lg font-bold text-green-400">{modelMetrics.f1Score}%</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 border-l-4 border-blue-500">
          <h4 className="font-bold text-gray-100 mb-3">Today's Statistics</h4>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Total Transactions</span>
              <span className="text-lg font-bold text-blue-400">{totalTransactions.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Fraud Detected</span>
              <span className="text-lg font-bold text-red-400">{fraudDetected}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Fraud Rate</span>
              <span className="text-lg font-bold text-orange-400">{((fraudDetected/totalTransactions)*100).toFixed(2)}%</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 border-l-4 border-purple-500">
          <h4 className="font-bold text-gray-100 mb-3">System Status</h4>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="text-sm text-gray-300">Model: Active</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="text-sm text-gray-300">Real-time Processing</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="text-sm text-gray-300">Last Update: 30s ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}