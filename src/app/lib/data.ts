
export const calculateStars = (tunggakan: number) => {
  if (tunggakan === 0) return 5;
  if (tunggakan <= 5) return 4;
  if (tunggakan <= 15) return 3;
  if (tunggakan <= 25) return 2;
  return 1;
};
export const initialSurveyors = [
  { 
    id: '1', 
    nama: 'Nurul Karimah', 
    foto: '/Nurul.png',
    tunggakanSekarang: 0, 
    tunggakanLalu: 2 
  },
  { 
    id: '2', 
    nama: 'Ahmad Raihan', 
    foto: '/Raihan.png', 
    tunggakanSekarang: 2, 
    tunggakanLalu: 2 
  },
  { 
    id: '3', 
    nama: 'Niki Renaningtyas', 
    foto: '/Niki.png', 
    tunggakanSekarang: 5, 
    tunggakanLalu: 3 
  },
  { id: '4', nama: 'Felicintya Kidang Malaka', foto: '/Feli.png', tunggakanSekarang: 12, tunggakanLalu: 12 },
  { id: '5', nama: 'Queneisha Ocean Disavela', foto: '/Ocean.png', tunggakanSekarang: 15, tunggakanLalu: 15 },
  { id: '6', nama: 'Naylahfilsah', foto: '/Naila.png', tunggakanSekarang: 20, tunggakanLalu: 20 },
  { id: '7', nama: 'Nabila Humairah', foto: '/Nabila.png', tunggakanSekarang: 24, tunggakanLalu: 24 },
  { id: '8', nama: 'Nurul Fauziah', foto: '/Nurul.png', tunggakanSekarang: 25, tunggakanLalu: 25 },
  { id: '9', nama: 'Rizky Pratama', foto: '/Rizky.png', tunggakanSekarang: 30, tunggakanLalu: 30 },
];