export type ComplaintCategory = 
  | 'water-leak'
  | 'illegal-dumping'
  | 'overflowing-bin'
  | 'water-contamination'
  | 'clogged-drain'
  | 'hazardous-waste'
  | 'other';

export type ComplaintUrgency = 'low' | 'medium' | 'high' | 'critical';

export type ComplaintStatus = 'pending' | 'under-review' | 'in-progress' | 'resolved';

export interface ComplaintComment {
  id: string;
  author: string;
  authorRole?: 'Citizen' | 'Municipal Officer' | 'Community Leader';
  text: string;
  timestamp: string;
}

export interface Complaint {
  id: string;
  title: string;
  category: ComplaintCategory;
  urgency: ComplaintUrgency;
  status: ComplaintStatus;
  location: string;
  wardOrZone?: string;
  description: string;
  reportedBy: string;
  isAnonymous?: boolean;
  createdAt: string;
  upvotes: number;
  hasUpvoted?: boolean;
  imageUrl?: string;
  resolutionNotes?: string;
  resolvedAt?: string;
  comments: ComplaintComment[];
}

export type WasteBinType = 'organic' | 'recyclable' | 'hazardous' | 'residual';

export interface WasteItem {
  id: string;
  name: string;
  category: 'Organic / Wet' | 'Dry Recyclables' | 'E-Waste' | 'Hazardous' | 'General / Sanitary';
  bin: WasteBinType;
  binColor: string;
  decompositionTime: string;
  instructions: string;
  iconName: string;
  recyclable: boolean;
}

export interface WaterTip {
  id: string;
  title: string;
  description: string;
  room: 'bathroom' | 'kitchen' | 'laundry' | 'garden' | 'general';
  litersSavedPerDay: number;
  difficulty: 'Easy' | 'Moderate' | 'Advanced';
  impact: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}
