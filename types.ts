// FIX: Import React to resolve 'Cannot find namespace 'React''.
import React from 'react';

export interface Skill {
  name: string;
  level: number; // Percentage from 0 to 100
}

export interface Highlight {
  icon: React.ElementType;
  title: string;
  description: string;
}

export type TimelineEventType = 'professional' | 'teaching' | 'leadership';

export interface TimelineEvent {
  type: TimelineEventType;
  icon: React.ElementType;
  title: string; // Formerly role
  subtitle: string; // Formerly company/institution/organization
  duration: string;
  description: string[];
  image?: string;
}

export interface Education {
  institution: string;
  degree: string;
  duration: string;
  details: string[];
  thesisTitle?: string;
  images?: string[];
}

export interface Certification {
  name: string;
  provider: string;
  duration?: string;
  details?: string;
  link?: string;
}


export interface Project {
  slug: string;
  title: string;
  category: string;
  thumbnail: string;
  description: string;
  longDescription: string;
  images: string[];
  technologies: string[];
  liveLink?: string;
  repoLink?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  category: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: React.ElementType;
}

export interface ResearchProject {
  slug: string;
  title: string;
  institution: string;
  duration: string;
  supervisor?: string;
  description: string[];
  longDescription: string;
  image?: string;
  images?: string[];
  videoUrl?: string;
}

export interface Publication {
  type: 'Journal' | 'Conference' | 'Poster Presentation';
  title: string;
  details: string;
  link?: string;
}

export interface Award {
  slug: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  longDescription: string;
  image?: string;
  images?: string[];
  videoUrl?: string;
}

export interface YouTubeChannel {
  name: string;
  url: string;
  featuredVideoEmbedUrl?: string;
}

export interface YouTubeInfo {
  title: string;
  description: string;
  channels: YouTubeChannel[];
}

// FIX: Add CommunicationHighlight type for use in constants.ts and pages/Home.tsx
export interface CommunicationHighlight {
  icon: React.ElementType;
  value: string;
  label: string;
}