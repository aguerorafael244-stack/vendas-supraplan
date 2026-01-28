import React from 'react';

export interface TrainingStyle {
  id: string;
  title: string;
  subtitle: string;
  // Fix: Added React import to define the React namespace for ReactNode
  icon: React.ReactNode;
}

export interface Feature {
  title: string;
  description: string;
  // Fix: Added React import to define the React namespace for ReactNode
  icon: React.ReactNode;
}