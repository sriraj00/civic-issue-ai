import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Issue {
  _id: string;
  title: string;
  description: string;
  issueType: string;
  priority: string;
  credibilityScore: string;
  status: string;
  image?: string;
}

const Dashboard: React.FC = () => {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/issues', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setIssues(res.data);
      } catch (error) {
        console.error('Error fetching issues:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchIssues();
  }, []);

  const getPriorityColor = (priority: string) => {
    if (priority === 'High') return 'bg-red-100 text-red-800 border-red-200';
    if (priority === 'Medium') return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    return 'bg-green-100 text-green-800 border-green-200';
  };

  const getStatusColor = (status: string) => {
    if (status === 'Resolved') return 'bg-green-100 text-green-800 border-green-200';
    if (status === 'In Progress') return 'bg-blue-100 text-blue-800 border-blue-200';
    return 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getIssueIcon = (type: string) => {
    switch (type) {
      case 'pothole':
        return '🕳️';
      case 'garbage':
        return '🗑️';
      case 'streetlight':
        return '💡';
      case 'water-leakage':
        return '💧';
      default:
        return '⚠️';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <p className="text-xl">Loading your issues...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="mb-10 rounded-[2rem] bg-slate-900/90 border border-white/10 p-10 shadow-2xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-cyan-300 uppercase tracking-[0.3em] text-xs mb-2">Your dashboard</p>
              <h1 className="text-4xl font-semibold">My Reported Issues</h1>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="rounded-3xl bg-slate-950/80 p-5">
                <p className="text-slate-400 text-sm">Total Reports</p>
                <p className="text-2xl font-semibold text-white">{issues.length}</p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-5">
                <p className="text-slate-400 text-sm">Active Cases</p>
                <p className="text-2xl font-semibold text-white">{issues.filter(i => i.status !== 'Resolved').length}</p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-5">
                <p className="text-slate-400 text-sm">Resolved</p>
                <p className="text-2xl font-semibold text-white">{issues.filter(i => i.status === 'Resolved').length}</p>
              </div>
            </div>
          </div>
        </div>

        {issues.length === 0 ? (
          <div className="rounded-[2rem] bg-slate-900/90 border border-white/10 p-16 text-center shadow-2xl">
            <div className="text-6xl mb-4">📋</div>
            <h2 className="text-3xl font-semibold mb-3">No Issues Reported Yet</h2>
            <p className="text-slate-400">Start by reporting your first civic issue to help your community.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {issues.map((issue) => (
              <div key={issue._id} className="rounded-[2rem] border border-slate-800 bg-slate-900/95 p-6 shadow-2xl">
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-4xl">{getIssueIcon(issue.issueType)}</div>
                  <div>
                    <h2 className="text-xl font-semibold text-white">{issue.title}</h2>
                    <p className="text-slate-400 text-sm">{issue.issueType}</p>
                  </div>
                </div>
                <p className="text-slate-300 mb-4">{issue.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className={`rounded-full px-3 py-1 text-sm font-medium border ${getPriorityColor(issue.priority)}`}>
                    {issue.priority} Priority
                  </span>
                  <span className={`rounded-full px-3 py-1 text-sm font-medium border ${getStatusColor(issue.status)}`}>
                    {issue.status}
                  </span>
                </div>
                <p className="text-sm text-slate-400 mb-4">Credibility: {issue.credibilityScore}</p>
                {issue.image && (
                  <img src={`http://localhost:5000/${issue.image}`} alt="Issue" className="w-full h-36 rounded-3xl object-cover border border-slate-800" />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;