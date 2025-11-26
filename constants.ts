import { Category, ContentType, MediaItem } from './types';

// Helper to generate placeholder images
const getThumb = (id: number, width: number = 400, height: number = 225) => 
  `https://picsum.photos/${width}/${height}?random=${id}`;

export const FEATURED_CONTENT: MediaItem = {
  id: 'feat-1',
  title: "Maya Richter",
  description: "Eu sou Maya Richter.\n\nAqui não existe timidez, dúvida ou “talvez”.\nExiste vontade, intensidade e desejo sem filtro.\n\nSe você está aqui, é porque quer algo real, irresistível e dominante.\nE provavelmente gosta de alguém que segue instruções, sente prazer em ser guiada e não resiste quando pedem mais.\n\nSão conteúdos exclusivos, íntimos, ousados, sem censura e atualizados com frequência — feitos pra quem quer conexão, entrega e intensidade.\n\nBem-vindo ao meu universo.\nAqui você não só assiste — você vive a experiência. 😈🔥",
  thumbnailUrl: "https://picsum.photos/1920/1080?grayscale",
  mediaUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  type: ContentType.VIDEO,
  duration: 3400,
  tags: ["Luxo", "4K", "Exclusivo"],
  isNew: true
};

const generateItems = (count: number, startId: number, type: ContentType): MediaItem[] => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `item-${startId + i}`,
    title: type === ContentType.VIDEO ? `Cena Exclusiva ${startId + i}` : `Ensaio Fotográfico ${startId + i}`,
    description: "Conteúdo premium exclusivo para assinantes.",
    thumbnailUrl: getThumb(startId + i),
    mediaUrl: type === ContentType.VIDEO 
      ? "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
      : getThumb(startId + i, 1080, 1920),
    type: type,
    duration: type === ContentType.VIDEO ? Math.floor(Math.random() * 3000) + 60 : undefined,
    progress: type === ContentType.VIDEO ? Math.floor(Math.random() * 100) : 0,
    tags: ["HD", "Premium", "Artístico"],
    isNew: Math.random() > 0.8
  }));
};

export const CATEGORIES: Category[] = [
  {
    id: 'photos',
    title: 'Galeria Exclusiva (Fotos)',
    items: generateItems(10, 200, ContentType.PHOTO)
  },
  {
    id: 'new',
    title: 'Galeria Exclusiva (Videos)',
    items: generateItems(8, 300, ContentType.VIDEO)
  }
];