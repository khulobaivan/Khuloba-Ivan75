export type MediaType = 'photo' | 'video' | 'design' | 'project' | 'document';

export interface PortfolioItem {
  id: string;
  title: string;
  category: MediaType;
  subCategory?: string;
  thumbnail: string;
  imageFull?: string;
  videoUrl?: string;
  description: string;
  client?: string;
  year?: string;
  location?: string;
  tags: string[];
  likes: number;
  views: number;
  featured?: boolean;
  exif?: {
    camera?: string;
    lens?: string;
    settings?: string;
    focalLength?: string;
  };
  fileSize?: string;
  fileType?: string;
  downloadUrl?: string;
  createdAt: string;
}

export interface VideoItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  quality: '4K 60FPS' | '4K Cinema' | '1080p HD';
  thumbnail: string;
  videoSrc: string;
  embedUrl?: string;
  description: string;
  directorNotes?: string;
  gearUsed?: string[];
  views: number;
  featured?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  date: string;
  coverImage: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  tags: string[];
  likes: number;
}

export interface DocumentResource {
  id: string;
  title: string;
  type: 'PDF' | 'DOC' | 'PRESET' | 'GUIDE';
  fileFormat: string;
  fileSize: string;
  description: string;
  pages?: number;
  category: 'Educational' | 'Presets & LUTs' | 'Templates' | 'Business';
  downloadCount: number;
  iconType: 'pdf' | 'doc' | 'archive' | 'preset';
  previewDetails?: string[];
}

export interface GearItem {
  name: string;
  role: string;
  category: 'Cameras' | 'Lenses' | 'Drones & Gimbals' | 'Audio & Lighting';
  specs: string;
  iconName: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'like';
  message: string;
}
