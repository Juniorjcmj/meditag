
// Fix: Added React import to provide the React namespace
import React from 'react';

export interface Specialty {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  crm: string;
  bio: string;
  imageUrl: string;
}

export interface Unit {
  id: string;
  name: string;
  address: string;
  phone: string;
  whatsapp: string;
  whatsappDisplay: string;
  specialtyHighlight: string;
  mapUrl: string;
}