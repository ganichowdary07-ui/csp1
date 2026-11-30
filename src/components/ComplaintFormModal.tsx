import React, { useState } from 'react';
import { 
  X, 
  AlertCircle, 
  Camera, 
  MapPin, 
  User, 
  ShieldCheck, 
  Flame, 
  Send,
  Droplets,
  Trash2,
  Image as ImageIcon
} from 'lucide-react';
import { Complaint, ComplaintCategory, ComplaintUrgency } from '../types';

interface ComplaintFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitComplaint: (complaint: Omit<Complaint, 'id' | 'createdAt' | 'upvotes' | 'comments' | 'status'>) => void;
}

export const ComplaintFormModal: React.FC<ComplaintFormModalProps> = ({
  isOpen,
  onClose,
  onSubmitComplaint,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ComplaintCategory>('water-leak');
  const [urgency, setUrgency] = useState<ComplaintUrgency>('high');
  const [location, setLocation] = useState('');
  const [wardOrZone, setWardOrZone] = useState('');
  const [description, setDescription] = useState('');
  const [reportedBy, setReportedBy] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [selectedPhotoPreset, setSelectedPhotoPreset] = useState<string>('water-leak');
  const [customPhotoUrl, setCustomPhotoUrl] = useState('');

  if (!isOpen) return null;

  const photoPresets: Record<string, { label: string; url: string }> = {
    'water-leak': {
      label: 'Water Pipe Burst',
      url: 'https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&w=800&q=80'
    },
    'illegal-dump': {
      label: 'Illegal Garbage Dump',
      url: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=800&q=80'
    },
    'overflowing-bin': {
      label: 'Overflowing Bin',
      url: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80'
    },
    'clogged-drain': {
      label: 'Clogged Storm Drain',
      url: 'https://images.unsplash.com/photo-1621451537084-482c73073a0f?auto=format&fit=crop&w=800&q=80'
    },
    'water-contam': {
      label: 'Contaminated Water',
      url: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=800&q=80'
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !location.trim() || !description.trim()) {
      alert('Please fill out Title, Location, and Description fields.');
      return;
    }

    const finalImageUrl = customPhotoUrl.trim() || photoPresets[selectedPhotoPreset]?.url;

    onSubmitComplaint({
      title: title.trim(),
      category,
      urgency,
      location: location.trim(),
      wardOrZone: wardOrZone.trim() || 'General Municipal Area',
      description: description.trim(),
      reportedBy: isAnonymous ? 'Concerned Citizen' : (reportedBy.trim() || 'Civic Volunteer'),
      isAnonymous,
      imageUrl: finalImageUrl,
    });

    // Reset form
    setTitle('');
    setLocation('');
    setWardOrZone('');
    setDescription('');
    setReportedBy('');
    setIsAnonymous(false);
    setCustomPhotoUrl('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div 
        className="relative bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 sm:px-8 py-5 border-b border-slate-100 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-lg sm:text-xl">
                File a Public Civic Complaint
              </h3>
              <p className="text-xs text-slate-500">
                Visible to all citizens, ward committees, and sanitation crews
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
          
          {/* Issue Title */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Complaint Title / Summary *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Major drinking water pipeline burst flooding 5th Cross Road"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Category & Urgency Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Issue Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ComplaintCategory)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="water-leak">💧 Water Leakage / Pipe Burst</option>
                <option value="illegal-dumping">🚯 Illegal Dumping of Waste</option>
                <option value="overflowing-bin">🗑️ Overflowing Garbage Dumpster</option>
                <option value="water-contamination">⚠️ Water Contamination / Murky Tap</option>
                <option value="clogged-drain">🌊 Clogged Stormwater Drain</option>
                <option value="hazardous-waste">☣️ Hazardous / Medical / E-Waste Dump</option>
                <option value="other">📌 Other Municipal Environmental Issue</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Urgency Level *
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {(['low', 'medium', 'high', 'critical'] as ComplaintUrgency[]).map((level) => {
                  const colors = {
                    low: 'text-blue-700 border-blue-200 hover:bg-blue-50',
                    medium: 'text-amber-700 border-amber-200 hover:bg-amber-50',
                    high: 'text-orange-700 border-orange-200 hover:bg-orange-50',
                    critical: 'text-rose-700 border-rose-200 hover:bg-rose-50',
                  };
                  const activeBg = {
                    low: 'bg-blue-600 text-white border-blue-600',
                    medium: 'bg-amber-600 text-white border-amber-600',
                    high: 'bg-orange-600 text-white border-orange-600',
                    critical: 'bg-rose-600 text-white border-rose-600 animate-pulse',
                  };

                  return (
                    <button
                      type="button"
                      key={level}
                      onClick={() => setUrgency(level)}
                      className={`py-2 px-1 rounded-xl text-[11px] font-bold uppercase border text-center transition-all ${
                        urgency === level ? activeBg[level] : colors[level]
                      }`}
                    >
                      {level}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Location & Ward Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Exact Location / Landmark *
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Corner of 7th Main & Market St, opp Metro"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Ward / Sector / Zone
              </label>
              <input
                type="text"
                value={wardOrZone}
                onChange={(e) => setWardOrZone(e.target.value)}
                placeholder="e.g. Ward 14 - Central Division"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Detailed Description */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Detailed Description & Observation *
            </label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the severity, duration (e.g., leaking for 2 days), danger to public health or pedestrian traffic..."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Photo Evidence Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Photo Evidence (Presets or Custom URL)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-2">
              {Object.entries(photoPresets).map(([key, item]) => (
                <button
                  type="button"
                  key={key}
                  onClick={() => {
                    setSelectedPhotoPreset(key);
                    setCustomPhotoUrl('');
                  }}
                  className={`p-2 rounded-xl text-[10px] font-semibold border text-center transition-all ${
                    selectedPhotoPreset === key && !customPhotoUrl
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800 ring-1 ring-emerald-600'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="relative mt-2">
              <input
                type="url"
                value={customPhotoUrl}
                onChange={(e) => setCustomPhotoUrl(e.target.value)}
                placeholder="Or paste custom image link (optional)"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Reporter details */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <User className="w-4 h-4 text-slate-500" />
                <span>Reporter Identity</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-600">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500 h-4 w-4"
                />
                <span>Submit Anonymously</span>
              </label>
            </div>

            {!isAnonymous && (
              <input
                type="text"
                value={reportedBy}
                onChange={(e) => setReportedBy(e.target.value)}
                placeholder="Your Full Name (e.g. Maya Krishnan)"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            )}
            <p className="text-[11px] text-slate-500">
              🛡️ Public reports are encrypted and sent to municipal response desks. Your phone/email remains confidential.
            </p>
          </div>

          {/* Submit CTA */}
          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 shadow-md shadow-emerald-600/25 flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Publish Complaint to Community Board</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
