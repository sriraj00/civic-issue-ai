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

const Admin: React.FC = () => {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/issues/all', {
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

  const updateStatus = async (id: string, status: string) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/issues/${id}`, { status }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setIssues(issues.map(issue => issue._id === id ? { ...issue, status } : issue));
    } catch (error) {
      alert('Error updating status');
    }
  };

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
      case 'pothole': return '🕳️';
      case 'garbage': return '🗑️';
      case 'streetlight': return '💡';
      case 'water-leakage': return '💧';
      default: return '⚠️';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <p className="text-xl">Loading issues...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="mb-10 rounded-[2rem] bg-slate-900/90 border border-white/10 p-10 shadow-2xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-cyan-300 uppercase tracking-[0.3em] text-xs mb-2">Administration</p>
              <h1 className="text-4xl font-semibold">Issue Management</h1>
              <p className="text-slate-400 mt-2">Review, prioritize, and resolve reported civic issues</p>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="rounded-3xl bg-slate-950/80 p-5">
                <p className="text-slate-400 text-sm">Total Issues</p>
                <p className="text-2xl font-semibold text-white">{issues.length}</p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-5">
                <p className="text-slate-400 text-sm">In Progress</p>
                <p className="text-2xl font-semibold text-white">{issues.filter(i => i.status === 'In Progress').length}</p>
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
            <h2 className="text-3xl font-semibold mb-3">No Issues to Review</h2>
            <p className="text-slate-400">All civic issues have been resolved or are pending submission.</p>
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
                <p className="text-slate-300 mb-4 line-clamp-2">{issue.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className={`rounded-full px-3 py-1 text-sm font-medium border ${getPriorityColor(issue.priority)}`}>
                    {issue.priority}
                  </span>
                  <span className={`rounded-full px-3 py-1 text-sm font-medium border ${getStatusColor(issue.status)}`}>
                    {issue.status}
                  </span>
                </div>
                <p className="text-sm text-slate-400 mb-4">Credibility: {issue.credibilityScore}</p>
                <div className="mb-4">
                  <label className="block text-xs text-slate-400 mb-2">Update Status</label>
                  <select
                    value={issue.status}
                    onChange={(e) => updateStatus(issue._id, e.target.value)}
                    className="w-full rounded-3xl bg-slate-800 text-white border border-slate-700 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>
                {issue.image && (
                  <img src={`http://localhost:5000/${issue.image}`} alt="Issue" className="w-full h-32 rounded-3xl object-cover border border-slate-800" />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;