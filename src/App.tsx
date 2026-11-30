import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WasteManagement } from './components/WasteManagement';
import { WaterConservation } from './components/WaterConservation';
import { WasteGuidelines } from './components/WasteGuidelines';
import { WaterSavingTips } from './components/WaterSavingTips';
import { EnvironmentalAwareness } from './components/EnvironmentalAwareness';
import { CommunityComplaints } from './components/CommunityComplaints';
import { ComplaintFormModal } from './components/ComplaintFormModal';
import { Footer } from './components/Footer';
import { Toast, ToastMessage } from './components/Toast';
import { INITIAL_COMPLAINTS } from './data/mockData';
import { Complaint } from './types';
import confetti from 'canvas-confetti';

const STORAGE_KEY = 'aqua_eco_community_complaints_v1';

export function App() {
  const [complaints, setComplaints] = useState<Complaint[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to parse saved complaints', e);
    }
    return INITIAL_COMPLAINTS;
  });

  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Persist to localStorage whenever complaints change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints));
    } catch (e) {
      console.error('Failed to save complaints to localStorage', e);
    }
  }, [complaints]);

  const addToast = (type: 'success' | 'warning' | 'error' | 'info', title: string, message: string) => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, type, title, message }]);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleCreateComplaint = (
    complaintData: Omit<Complaint, 'id' | 'createdAt' | 'upvotes' | 'comments' | 'status'>
  ) => {
    const newId = `CMP-2026-${Math.floor(100 + Math.random() * 900)}`;
    const newComplaint: Complaint = {
      ...complaintData,
      id: newId,
      status: 'pending',
      createdAt: new Date().toISOString(),
      upvotes: 1,
      hasUpvoted: true,
      comments: [
        {
          id: `c_${Date.now()}`,
          author: 'Automated Dispatch Bot',
          authorRole: 'Municipal Officer',
          text: `Report #${newId} received and queued for initial field verification in ${complaintData.wardOrZone || 'your sector'}.`,
          timestamp: new Date().toISOString(),
        },
      ],
    };

    setComplaints((prev) => [newComplaint, ...prev]);

    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#10b981', '#06b6d4', '#3b82f6', '#f59e0b'],
    });

    addToast(
      'success',
      'Complaint Published Publicly!',
      `Issue #${newId} is now live on the public community board. Neighborhood squads and municipal officers have been notified.`
    );

    // Scroll to community complaints section
    const el = document.getElementById('community-reports');
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  };

  const handleUpvoteComplaint = (id: string) => {
    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const nextHasUpvoted = !c.hasUpvoted;
          const nextCount = nextHasUpvoted ? c.upvotes + 1 : Math.max(0, c.upvotes - 1);
          
          if (nextHasUpvoted) {
            addToast('info', 'Issue Supported', `You amplified priority for report #${id}.`);
          }
          
          return {
            ...c,
            upvotes: nextCount,
            hasUpvoted: nextHasUpvoted,
          };
        }
        return c;
      })
    );
  };

  const handleAddComment = (complaintId: string, text: string, author: string) => {
    const newComment = {
      id: `c_${Date.now()}`,
      author: author || 'Resident',
      authorRole: 'Citizen' as const,
      text,
      timestamp: new Date().toISOString(),
    };

    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id === complaintId) {
          return {
            ...c,
            comments: [...(c.comments || []), newComment],
          };
        }
        return c;
      })
    );

    addToast('success', 'Update Posted', 'Your comment was added to the public thread.');
  };

  const scrollToGuidelines = () => {
    const el = document.getElementById('disposal-guide');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-emerald-200 selection:text-emerald-950 flex flex-col font-sans">
      {/* Toast Notification Container */}
      <Toast toasts={toasts} onDismiss={dismissToast} />

      {/* Responsive Navbar */}
      <Navbar
        onOpenReportModal={() => setIsReportModalOpen(true)}
        reportCount={complaints.length}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          onOpenReportModal={() => setIsReportModalOpen(true)}
          onExploreClick={scrollToGuidelines}
          totalComplaints={complaints.length}
        />

        {/* 2. Waste Management & 5Rs */}
        <WasteManagement />

        {/* 3. Water Conservation & Rainwater Harvesting */}
        <WaterConservation />

        {/* 4. Waste Disposal Guidelines ("Where does it go?") */}
        <WasteGuidelines />

        {/* 5. Water Saving Tips & Calculator */}
        <WaterSavingTips />

        {/* 6. Environmental Awareness & Eco Quiz */}
        <EnvironmentalAwareness />

        {/* 7. Public Community Complaint Board */}
        <CommunityComplaints
          complaints={complaints}
          onOpenReportModal={() => setIsReportModalOpen(true)}
          onUpvoteComplaint={handleUpvoteComplaint}
          onAddComment={handleAddComment}
        />
      </main>

      {/* Report Modal */}
      <ComplaintFormModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        onSubmitComplaint={handleCreateComplaint}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
