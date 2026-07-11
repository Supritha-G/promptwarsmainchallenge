export interface ChecklistItem {
  item: string;
  category: string;
  priority: 'high' | 'medium' | 'low';
}

export interface PreparednessPlan {
  riskLevel: 'low' | 'moderate' | 'high' | 'severe';
  summary: string;
  beforeEvent: string[];
  duringEvent: string[];
  afterEvent: string[];
  checklist: ChecklistItem[];
  safetyTips: string[];
}

export interface TravelAdvisory {
  riskLevel: 'low' | 'moderate' | 'high' | 'severe';
  advisory: string;
  recommendedActions: string[];
}
