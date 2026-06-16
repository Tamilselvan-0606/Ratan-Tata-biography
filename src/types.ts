export interface TimelineItem {
  year: number;
  title: string;
  description: string;
  content: string;
  category: 'Early Life' | 'Leadership' | 'Acquisition' | 'Legacy';
}

export interface Achievement {
  id: string;
  title: string;
  subtitle: string;
  category: 'Global Expansion' | 'Innovation' | 'National Legacy' | 'Investments';
  description: string;
  longDescription: string;
  impactMetric?: string;
  imagePlaceholderColor: string;
  tags: string[];
}

export interface Award {
  year: string;
  name: string;
  organization: string;
  description: string;
  iconName?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Early Years' | 'Tata Leadership' | 'Global Expansion' | 'Philanthropy' | 'Awards & Recognition' | 'Public Appearances';
  imageUrl: string;
  description: string;
  date?: string;
}

export interface Quote {
  id: string;
  text: string;
  context: string;
  year?: string;
}

export interface ImpactMetric {
  id: string;
  label: string;
  value: number;
  suffix: string;
  description: string;
  iconName: string;
}
