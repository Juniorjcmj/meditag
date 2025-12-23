
import React from 'react';
import { Eye, Scissors, Scale, Activity, Stethoscope, ShieldCheck, HeartPulse, MapPin, PhoneCall } from 'lucide-react';
import { Specialty, Doctor, Unit } from './types';

// The logo provided by the user
export const LOGO_URL = "https://raw.githubusercontent.com/manucasara/meditag-assets/main/logo.png";
// The hero banner provided by the user
export const HERO_BANNER_URL = "https://raw.githubusercontent.com/manucasara/meditag-assets/main/hero_banner.png";

export const SPECIALTIES: Specialty[] = [
  {
    id: 'oftalmo',
    title: 'Oftalmologia',
    description: 'Cuidados avançados com a sua visão, diagnósticos e tratamentos oculares.',
    icon: <Eye className="w-8 h-8" />
  },
  {
    id: 'cirurgia-geral',
    title: 'Cirurgia Geral-Torácica',
    description: 'Procedimentos cirúrgicos de alta precisão com foco na recuperação segura.',
    icon: <Scissors className="w-8 h-8" />
  },
  {
    id: 'bariatrica',
    title: 'Cirurgia Bariátrica',
    description: 'Acompanhamento especializado para transformação de vida e saúde metabólica.',
    icon: <Scale className="w-8 h-8" />
  },
  {
    id: 'endocrino',
    title: 'Endocrinologia',
    description: 'Tratamento de distúrbios hormonais, diabetes e saúde metabólica integral.',
    icon: <Activity className="w-8 h-8" />
  },
  {
    id: 'clinica',
    title: 'Clínica Médica',
    description: 'Atendimento geral focado na prevenção e cuidado integral do paciente.',
    icon: <Stethoscope className="w-8 h-8" />
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Ricardo Silva',
    specialty: 'Cirurgião Bariátrico',
    crm: 'CRM 12345-RJ',
    bio: 'Especialista em cirurgias minimamente invasivas com mais de 15 anos de experiência.',
    imageUrl: 'https://picsum.photos/seed/doc1/400/400'
  },
  {
    id: '2',
    name: 'Dra. Ana Luísa Mendes',
    specialty: 'Oftalmologista',
    crm: 'CRM 67890-RJ',
    bio: 'Dedicação total à saúde ocular preventiva e tratamentos clínicos avançados.',
    imageUrl: 'https://picsum.photos/seed/doc2/400/400'
  },
  {
    id: '3',
    name: 'Dr. Marcos Oliveira',
    specialty: 'Endocrinologista',
    crm: 'CRM 24680-RJ',
    bio: 'Especialista em distúrbios metabólicos e controle hormonal personalizado.',
    imageUrl: 'https://picsum.photos/seed/doc3/400/400'
  },
  {
    id: '4',
    name: 'Dra. Beatriz Costa',
    specialty: 'Clínica Médica',
    crm: 'CRM 13579-RJ',
    bio: 'Abordagem humanizada focada no bem-estar integral e medicina preventiva.',
    imageUrl: 'https://picsum.photos/seed/doc4/400/400'
  }
];

export const UNITS: Unit[] = [
  {
    id: 'barra',
    name: 'Unidade Barra da Tijuca',
    address: 'Av. Armando Lombardi, 1000 - Bloco 2, Consultório 138/139 (Barra Life Medical Center)',
    phone: '(21) 3078-1538',
    whatsapp: '5521999882029',
    whatsappDisplay: '(21) 99988-2029',
    specialtyHighlight: 'Foco em Cirurgias',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.8674404092147!2d-43.31346302468516!3d-23.0011!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9bd09419b45619%3A0x6a0589d81387693d!2sAv.%20Armando%20Lombardi%2C%201000%20-%20Barra%20da%20Tijuca%2C%20Rio%20de%20Janeiro%20-%20RJ%2C%2022640-000!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr'
  },
  {
    id: 'sao-cristovao',
    name: 'Unidade São Cristóvão',
    address: 'Rua São Luiz Gonzaga, 375',
    phone: '(21) 3149-3312',
    whatsapp: '5521997022215',
    whatsappDisplay: '(21) 99702-2215',
    specialtyHighlight: 'Foco em Oftalmologia',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3675.292109968925!2d-43.2185!3d-22.8988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x997f8c0e66b3b5%3A0x88989e80e1a66a7b!2sR.%20S%C3%A3o%20Luiz%20Gonzaga%2C%20375%20-%20S%C3%A3o%20Crist%C3%B3v%C3%A3o%2C%20Rio%20de%20Janeiro%20-%20RJ%2C%2020910-062!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr'
  }
];

export const DIFFERENTIALS = [
  {
    title: 'Equipe Multidisciplinar',
    description: 'Especialistas integrados para um tratamento completo.',
    icon: <HeartPulse className="text-turquoise w-10 h-10" />
  },
  {
    title: 'Atendimento Humanizado',
    description: 'Foco total no paciente e suas necessidades individuais.',
    icon: <ShieldCheck className="text-turquoise w-10 h-10" />
  },
  {
    title: 'Duas Unidades no RJ',
    description: 'Localizações estratégicas na Barra e São Cristóvão.',
    icon: <MapPin className="text-turquoise w-10 h-10" />
  },
  {
    title: 'Agendamento Fácil',
    description: 'Marque sua consulta rapidamente via WhatsApp.',
    icon: <PhoneCall className="text-turquoise w-10 h-10" />
  }
];
