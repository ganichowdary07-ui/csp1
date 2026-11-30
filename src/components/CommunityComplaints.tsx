import React, { useState, useMemo } from 'react';
import { 
  AlertCircle, 
  MapPin, 
  Clock, 
  ThumbsUp, 
  MessageSquare, 
  Filter, 
  Search, 
  PlusCircle, 
  CheckCircle2, 
  Send,
  Droplets,
  Trash2,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  User,
  Shield,
  Eye
} from 'lucide-react';
import { Complaint, ComplaintCategory, ComplaintStatus, ComplaintUrgency } from '../types';

interface CommunityComplaintsProps {
  complaints: Complaint[];
  onOpenReportModal: () => void;
  onUpvoteComplaint: (id: string) => void;
  onAddComment: (complaintId: string, text: string, author: string) => void;
}

export const CommunityComplaints: React.FC<CommunityComplaintsProps> = ({
  complaints,
  onOpenReportModal,
  onUpvoteComplaint,
  onAddComment,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ComplaintCategory | 'all'>('all');
  const [selectedStatus, setSelectedStatus] = useState<ComplaintStatus | 'all'>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'upvotes'>('upvotes');
  
  // Expanded comments accordion state
  const [expandedComments, setExpandedComments] = useState<Record<string, boolean>>({});
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [authorInputs, setAuthorInputs] = useState<Record<string, string>>({});

  const toggleComments = (id: string) => {
    setExpandedComments(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handlePostComment = (complaintId: string) => {
    const text = commentInputs[complaintId]?.trim();
    const author = authorInputs[complaintId]?.trim() || 'Active Resident';
    if (!text) return;

    onAddComment(complaintId, text, author);
    setCommentInputs(prev => ({ ...prev, [complaintId]: '' }));
  };

  // Metrics calculation
  const totalReports = complaints.length;
  const resolvedCount = complaints.filter(c => c.status === 'resolved').length;
  const inProgressCount = complaints.filter(c => c.status === 'in-progress' || c.status === 'under-review').length;
  const waterIssuesCount = complaints.filter(c => c.category === 'water-leak' || c.category === 'water-contamination').length;

  const filteredComplaints = useMemo(() => {
    return complaints
      .filter((c) => {
        const matchesSearch =
          c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (c.wardOrZone && c.wardOrZone.toLowerCase().includes(searchQuery.toLowerCase())) ||
          c.description.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCategory = selectedCategory === 'all' || c.category === selectedCategory;
        const matchesStatus = selectedStatus === 'all' || c.status === selectedStatus;

        return matchesSearch && matchesCategory && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === 'upvotes') {
          return b.upvotes - a.upvotes;
        }
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [complaints, searchQuery, selectedCategory, selectedStatus, sortBy]);

  const categoryLabels: Record<ComplaintCategory, { label: string; icon: string }> = {
    'water-leak': { label: 'Water Leak', icon: '💧' },
    'illegal-dumping': { label: 'Illegal Dumping', icon: '🚯' },
    'overflowing-bin': { label: 'Overflowing Bin', icon: '🗑️' },
    'water-contamination': { label: 'Water Quality', icon: '⚠️' },
    'clogged-drain': { label: 'Clogged Drain', icon: '🌊' },
    'hazardous-waste': { label: 'Hazardous Waste', icon: '☣️' },
    'other': { label: 'Civic Issue', icon: '📌' },
  };

  const statusBadges: Record<ComplaintStatus, { label: string; style: string }> = {
    'pending': { label: 'Pending Review', style: 'bg-slate-100 text-slate-700 border-slate-200' },
    'under-review': { label: 'Under Review', style: 'bg-blue-100 text-blue-800 border-blue-200' },
    'in-progress': { label: 'In Progress', style: 'bg-amber-100 text-amber-800 border-amber-200' },
    'resolved': { label: 'Resolved & Cleared', style: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
  };

  const urgencyStyles: Record<ComplaintUrgency, { label: string; style: string }> = {
    'low': { label: 'Low', style: 'bg-slate-100 text-slate-600' },
    'medium': { label: 'Medium', style: 'bg-amber-50 text-amber-700 border border-amber-200' },
    'high': { label: 'High Priority', style: 'bg-orange-100 text-orange-800 font-bold border border-orange-200' },
    'critical': { label: 'CRITICAL', style: 'bg-rose-600 text-white font-extrabold animate-pulse' },
  };

  return (
    <section id="community-reports" className="py-20 bg-slate-100/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold uppercase tracking-wider">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Public Civic Action Board</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Community Complaints: <span className="text-emerald-700">Visible to All Users</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every complaint filed by any user is immediately published on this public transparency board. Upvote urgent issues to escalate municipal priority, track real-time resolution notes, and post updates.
            </p>
          </div>

          <div className="shrink-0">
            <button
              onClick={onOpenReportModal}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              <PlusCircle className="w-5 h-5" />
              <span>File a Public Complaint</span>
            </button>
          </div>
        </div>

        {/* Live Metrics Row */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Reports</span>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">{totalReports}</div>
            <span className="text-[11px] text-slate-500">Publicly logged</span>
          </div>

          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Water Emergencies</span>
            <div className="text-2xl sm:text-3xl font-black text-cyan-700 mt-1">{waterIssuesCount}</div>
            <span className="text-[11px] text-cyan-600 font-medium">Leaks & Contamination</span>
          </div>

          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Active Crews</span>
            <div className="text-2xl sm:text-3xl font-black text-amber-600 mt-1">{inProgressCount}</div>
            <span className="text-[11px] text-amber-700 font-medium">Under remediation</span>
          </div>

          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Resolved Issues</span>
            <div className="text-2xl sm:text-3xl font-black text-emerald-600 mt-1">{resolvedCount}</div>
            <span className="text-[11px] text-emerald-700 font-medium">Verified by citizens</span>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="mt-8 bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs space-y-4">
          <div className="flex flex-col lg:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search complaints by keyword, street, or ward..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as any)}
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-medium bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="under-review">Under Review</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>

              {/* Sort By */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-medium bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="upvotes">🔥 Most Upvoted</option>
                <option value="recent">⏱️ Most Recent</option>
              </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All Categories
            </button>
            {Object.entries(categoryLabels).map(([catKey, val]) => (
              <button
                key={catKey}
                onClick={() => setSelectedCategory(catKey as ComplaintCategory)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  selectedCategory === catKey
                    ? 'bg-emerald-700 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <span>{val.icon}</span>
                <span>{val.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Complaints Feed */}
        <div className="mt-8 space-y-5">
          {filteredComplaints.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 max-w-lg mx-auto">
              <AlertTriangle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h4 className="font-bold text-slate-800 text-base">No matching complaints found</h4>
              <p className="text-xs text-slate-500 mt-1">
                Try loosening your filters or search keywords, or submit a new community report.
              </p>
              <button
                onClick={onOpenReportModal}
                className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700"
              >
                Submit New Complaint
              </button>
            </div>
          ) : (
            filteredComplaints.map((item) => {
              const categoryInfo = categoryLabels[item.category] || { label: item.category, icon: '📌' };
              const statusInfo = statusBadges[item.status];
              const urgencyInfo = urgencyStyles[item.urgency];
              const isCommentsOpen = !!expandedComments[item.id];

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden"
                >
                  <div className="p-5 sm:p-7">
                    {/* Card Top Meta */}
                    <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold bg-slate-100 text-slate-800">
                          <span>{categoryInfo.icon}</span>
                          <span>{categoryInfo.label}</span>
                        </span>

                        <span className={`px-2.5 py-0.5 rounded-lg text-[10px] uppercase font-bold ${urgencyInfo.style}`}>
                          {urgencyInfo.label}
                        </span>

                        <span className="text-[11px] font-semibold text-slate-400 font-mono">
                          #{item.id}
                        </span>
                      </div>

                      {/* Status badge */}
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border ${statusInfo.style}`}>
                        {item.status === 'resolved' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                        {item.status === 'in-progress' && <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>}
                        <span>{statusInfo.label}</span>
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                      {item.title}
                    </h3>

                    {/* Location & Reported Info */}
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
                      <div className="flex items-center gap-1 text-slate-700 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                        <span>{item.location}</span>
                        {item.wardOrZone && (
                          <span className="text-slate-400 font-normal">({item.wardOrZone})</span>
                        )}
                      </div>

                      <div className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        <span>Reported by: <strong>{item.reportedBy}</strong></span>
                      </div>

                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{new Date(item.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                    </div>

                    {/* Description & Image Grid */}
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                      <div className={item.imageUrl ? 'md:col-span-8' : 'md:col-span-12'}>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                          {item.description}
                        </p>
                        
                        {/* Resolution note if resolved */}
                        {item.status === 'resolved' && item.resolutionNotes && (
                          <div className="mt-3 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <div>
                              <strong className="block font-bold">Municipal Resolution Verified:</strong>
                              <p className="mt-0.5 text-emerald-800">{item.resolutionNotes}</p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Photo preview */}
                      {item.imageUrl && (
                        <div className="md:col-span-4 relative rounded-2xl overflow-hidden border border-slate-200 shadow-xs max-h-48 group">
                          <img
                            src={item.imageUrl}
                            alt="Complaint Evidence"
                            className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                          <div className="absolute bottom-2 left-2 bg-slate-900/80 backdrop-blur-xs text-white text-[10px] px-2 py-0.5 rounded-md font-semibold flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            <span>Photo Evidence</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Interactive Action Bar */}
                    <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                      
                      {/* Upvote Button */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onUpvoteComplaint(item.id)}
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all ${
                            item.hasUpvoted
                              ? 'bg-rose-50 text-rose-700 border border-rose-300 shadow-xs'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                          }`}
                        >
                          <ThumbsUp className={`w-4 h-4 ${item.hasUpvoted ? 'fill-rose-600 text-rose-600' : ''}`} />
                          <span>{item.hasUpvoted ? 'Supported' : 'Support Issue'}</span>
                          <span className="px-1.5 py-0.5 rounded-md bg-white text-slate-900 font-extrabold text-[11px] shadow-xs">
                            {item.upvotes}
                          </span>
                        </button>
                        <span className="text-[11px] text-slate-400 hidden sm:inline">
                          (Upvotes amplify priority for municipal squads)
                        </span>
                      </div>

                      {/* Comments Toggle */}
                      <button
                        onClick={() => toggleComments(item.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 font-semibold transition-colors"
                      >
                        <MessageSquare className="w-4 h-4 text-cyan-600" />
                        <span>Civic Updates ({item.comments?.length || 0})</span>
                        {isCommentsOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>

                    </div>

                  </div>

                  {/* Expandable Comments & Updates Accordion */}
                  {isCommentsOpen && (
                    <div className="bg-slate-50/80 px-5 sm:px-7 py-5 border-t border-slate-200 space-y-4 animate-fade-in">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-2">
                        <Shield className="w-3.5 h-3.5 text-cyan-600" />
                        <span>Public Discussion & Municipal Dispatch Log</span>
                      </h4>

                      {/* Comment list */}
                      <div className="space-y-2.5 max-h-60 overflow-y-auto">
                        {!item.comments || item.comments.length === 0 ? (
                          <p className="text-xs text-slate-400 italic">No community comments yet. Be the first to add an update!</p>
                        ) : (
                          item.comments.map((comment) => (
                            <div
                              key={comment.id}
                              className="p-3 rounded-xl bg-white border border-slate-200 text-xs space-y-1 shadow-2xs"
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <strong className="text-slate-900 font-bold">{comment.author}</strong>
                                  {comment.authorRole && (
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                      comment.authorRole === 'Municipal Officer'
                                        ? 'bg-blue-100 text-blue-800'
                                        : 'bg-emerald-100 text-emerald-800'
                                    }`}>
                                      {comment.authorRole}
                                    </span>
                                  )}
                                </div>
                                <span className="text-[10px] text-slate-400">
                                  {new Date(comment.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                              </div>
                              <p className="text-slate-700 leading-relaxed">{comment.text}</p>
                            </div>
                          ))
                        )}
                      </div>

                      {/* Add comment input */}
                      <div className="flex flex-col sm:flex-row gap-2 pt-2">
                        <input
                          type="text"
                          placeholder="Your Name (optional)"
                          value={authorInputs[item.id] || ''}
                          onChange={(e) => setAuthorInputs(prev => ({ ...prev, [item.id]: e.target.value }))}
                          className="sm:w-1/3 px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        />
                        <div className="flex flex-1 gap-2">
                          <input
                            type="text"
                            placeholder="Add a citizen update or note..."
                            value={commentInputs[item.id] || ''}
                            onChange={(e) => setCommentInputs(prev => ({ ...prev, [item.id]: e.target.value }))}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handlePostComment(item.id);
                            }}
                            className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                          />
                          <button
                            onClick={() => handlePostComment(item.id)}
                            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shrink-0 transition-colors flex items-center gap-1"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Post</span>
                          </button>
                        </div>
                      </div>

                    </div>
                  )}

                </div>
              );
            })
          )}
        </div>

      </div>
    </section>
  );
};
