const RECOMMENDED_BOOKS = [
  {
    id: 'rec-1',
    title: 'Suç ve Ceza',
    author: 'Fyodor Dostoyevski',
    category: 'roman',
    description: 'Bir üniversite öğrencisinin vicdanıyla yüzleşme hikayesi.',
  },
  {
    id: 'rec-2',
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    category: 'tarih',
    description: 'İnsan türünün kısa bir tarihi.',
  },
  {
    id: 'rec-3',
    title: 'Atomik Alışkanlıklar',
    author: 'James Clear',
    category: 'kisisel-gelisim',
    description: 'Küçük değişikliklerle büyük sonuçlar elde etme rehberi.',
  },
  {
    id: 'rec-4',
    title: 'Kozmos',
    author: 'Carl Sagan',
    category: 'bilim',
    description: 'Evreni ve içindeki yerimizi keşfetme yolculuğu.',
  },
  {
    id: 'rec-5',
    title: 'Dune',
    author: 'Frank Herbert',
    category: 'roman',
    description: 'Çöl gezegeninde geçen epik bir bilim kurgu destanı.',
  },
  {
    id: 'rec-6',
    title: 'Temiz Kod',
    author: 'Robert C. Martin',
    category: 'teknoloji',
    description: 'Yazılımcılar için okunabilir kod yazma sanatı.',
  },
];

// get simulasyonu yapıyoruz.
export const fetchRecommendations = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Her seferinde rastgele 4 öneri döndür
      const shuffled = [...RECOMMENDED_BOOKS].sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, 4);
      resolve(selected);
    }, 2200);
  });
};
