import { CategoryType, Category } from './types';
import { Star, Tv, Music, BookOpen, Compass, Gamepad2 } from 'lucide-react';
import React from 'react';

export const CATEGORIES: Category[] = [
  { id: CategoryType.RECOMMENDED, label: 'Para Você', color: 'bg-red-500', icon: 'Star' },
  { id: CategoryType.SHOWS, label: 'Desenhos', color: 'bg-yellow-400', icon: 'Tv' },
  { id: CategoryType.MUSIC, label: 'Música', color: 'bg-blue-500', icon: 'Music' },
  { id: CategoryType.LEARNING, label: 'Aprender', color: 'bg-green-500', icon: 'BookOpen' },
  { id: CategoryType.EXPLORE, label: 'Explorar', color: 'bg-purple-500', icon: 'Compass' },
  { id: CategoryType.GAMING, label: 'Jogos', color: 'bg-orange-500', icon: 'Gamepad2' },
];

// Vídeos reais do YouTube como dados iniciais
export const INITIAL_VIDEOS = [
  {
    id: 'yt_1',
    title: 'Galinha Pintadinha - Coletânea',
    channelName: 'Galinha Pintadinha',
    thumbnailUrl: 'https://img.youtube.com/vi/5LajMU74Obk/maxresdefault.jpg',
    duration: '12:00',
    description: 'As melhores músicas da Galinha Pintadinha para dançar!',
    color: '#3B82F6',
    views: '2.5B',
    videoUrl: 'https://www.youtube.com/embed/5LajMU74Obk'
  },
  {
    id: 'yt_2',
    title: 'Masha e o Urso - Receita de Desastre',
    channelName: 'Masha e o Urso',
    thumbnailUrl: 'https://img.youtube.com/vi/KYzniK0WbV4/maxresdefault.jpg',
    duration: '06:53',
    description: 'Masha decide cozinhar mingau, mas as coisas saem do controle!',
    color: '#EC4899',
    views: '4.5B',
    videoUrl: 'https://www.youtube.com/embed/KYzniK0WbV4'
  },
  {
    id: 'yt_3',
    title: 'Pocoyo - O Guarda-chuva',
    channelName: 'Pocoyo Português',
    thumbnailUrl: 'https://img.youtube.com/vi/XgSgD45q0NM/maxresdefault.jpg',
    duration: '07:00',
    description: 'Pocoyo encontra um guarda-chuva e tenta descobrir para que serve.',
    color: '#06B6D4',
    views: '800K',
    videoUrl: 'https://www.youtube.com/embed/XgSgD45q0NM'
  },
  {
    id: 'yt_4',
    title: 'Mundo Bita - Fazendinha',
    channelName: 'Mundo Bita',
    thumbnailUrl: 'https://img.youtube.com/vi/bY89n3Z99Yo/maxresdefault.jpg',
    duration: '03:20',
    description: 'Bom dia! O sol já nasceu lá na fazendinha...',
    color: '#F59E0B',
    views: '1.2B',
    videoUrl: 'https://www.youtube.com/embed/bY89n3Z99Yo'
  },
  {
    id: 'yt_5',
    title: 'Bob Esponja - Melhores Momentos',
    channelName: 'Nickelodeon',
    thumbnailUrl: 'https://img.youtube.com/vi/PCwL3-hkKrg/maxresdefault.jpg',
    duration: '10:15',
    description: 'Ria com as melhores piadas do Bob Esponja Calça Quadrada.',
    color: '#EAB308',
    views: '500M',
    videoUrl: 'https://www.youtube.com/embed/PCwL3-hkKrg'
  },
  {
    id: 'yt_6',
    title: 'Baby Shark Dance',
    channelName: 'Pinkfong',
    thumbnailUrl: 'https://img.youtube.com/vi/XqZsoesa55w/maxresdefault.jpg',
    duration: '02:16',
    description: 'Baby Shark, doo doo doo doo doo doo!',
    color: '#EF4444',
    views: '10B+',
    videoUrl: 'https://www.youtube.com/embed/XqZsoesa55w'
  },
  {
    id: 'yt_7',
    title: 'Patrulha Canina - Filhotes Salvam o Dia',
    channelName: 'Nick Jr.',
    thumbnailUrl: 'https://img.youtube.com/vi/S7M3g1i9o1w/maxresdefault.jpg',
    duration: '04:30',
    description: 'Ryder e os filhotes entram em ação para salvar a Baía da Aventura.',
    color: '#3B82F6',
    views: '900K',
    videoUrl: 'https://www.youtube.com/embed/S7M3g1i9o1w'
  },
  {
    id: 'yt_8',
    title: 'Simon Gato - O Gato e a Caixa',
    channelName: 'Simon\'s Cat',
    thumbnailUrl: 'https://img.youtube.com/vi/EKvNqe8cKU4/maxresdefault.jpg',
    duration: '02:45',
    description: 'O que será que os gatos fazem quando encontram uma caixa vazia?',
    color: '#6B7280',
    views: '10M',
    videoUrl: 'https://www.youtube.com/embed/EKvNqe8cKU4'
  }
];

export const getIcon = (name: string, size: number = 24, className: string = '') => {
  const props = { size, className };
  switch (name) {
    case 'Star': return <Star {...props} />;
    case 'Tv': return <Tv {...props} />;
    case 'Music': return <Music {...props} />;
    case 'BookOpen': return <BookOpen {...props} />;
    case 'Compass': return <Compass {...props} />;
    case 'Gamepad2': return <Gamepad2 {...props} />;
    default: return <Star {...props} />;
  }
};