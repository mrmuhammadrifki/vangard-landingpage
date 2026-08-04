export const appFeatures = [
  {
    title: "Panduan Latihan",
    description:
      "Ratusan gerakan calisthenics dari level pemula sampai advanced, lengkap dengan instruksi.",
  },
  {
    title: "Pelacakan Lokasi Spot",
    description:
      "Temukan spot latihan terdekat di Banyumas lengkap dengan fasilitas dan rute navigasi.",
  },
  {
    title: "Progress Tracking",
    description:
      "Catat progres latihanmu dan lihat perkembangan lewat grafik yang mudah dipahami.",
  },
  {
    title: "Forum Komunitas",
    description:
      "Diskusi, berbagi tips, dan terhubung dengan sesama anggota Vangard.",
  },
] as const;

export const fallbackSpots = [
  {
    id: "alun-alun-purwokerto",
    name: "Alun-Alun Purwokerto",
    address: "Purwokerto, Banyumas",
    imageUrl: "/images/logo-mark.png",
    facilities: ["Pull-up bar", "Dip station", "Area terbuka luas"],
    description:
      "Titik kumpul favorit di jantung kota — ramai, terang, dan mudah dijangkau dari segala arah.",
  },
  {
    id: "gor-satria",
    name: "GOR Satria",
    address: "Purwokerto, Banyumas",
    imageUrl: "/images/logo-mark.png",
    facilities: ["Parallel bar", "Monkey bar", "Matras outdoor"],
    description:
      "Kompleks olahraga lengkap dengan area calisthenics luas, cocok untuk latihan intensitas tinggi.",
  },
  {
    id: "taman-andhang-pangrenan",
    name: "Taman Kota Andhang Pangrenan",
    address: "Banyumas",
    imageUrl: "/images/logo-mark.png",
    facilities: ["Pull-up bar", "Ring", "Pencahayaan malam hari"],
    description:
      "Taman kota yang teduh di siang hari dan tetap nyaman untuk latihan malam berkat penerangan yang baik.",
  },
];

export const testimonials = [
  {
    name: "Rizky A.",
    role: "Member sejak 2023",
    quote:
      "Gabung Vangard bikin latihan jadi lebih konsisten, komunitasnya solid dan saling support.",
  },
  {
    name: "Dewi S.",
    role: "Member sejak 2024",
    quote:
      "Awalnya cuma penasaran, sekarang malah jadi rutinitas mingguan yang paling ditunggu.",
  },
  {
    name: "Fajar N.",
    role: "Member sejak 2024",
    quote:
      "Spot latihan yang direkomendasikan selalu pas, dan komunitasnya ramah banget buat pemula.",
  },
] as const;

export const fallbackSchedules = [
  {
    id: "latihan-rutin-alun-alun",
    title: "Latihan Rutin — Alun-Alun Purwokerto",
    dayLabel: "Selasa & Kamis",
    timeStart: "16.00",
    timeEnd: "18.00",
    location: "Alun-Alun Purwokerto",
    description:
      "Sesi latihan santai untuk semua level, fokus dasar-dasar calisthenics dan bonding komunitas.",
  },
  {
    id: "latihan-rutin-gor-satria",
    title: "Latihan Rutin — GOR Satria",
    dayLabel: "Sabtu",
    timeStart: "07.00",
    timeEnd: "09.00",
    location: "GOR Satria",
    description:
      "Latihan pagi intensitas lebih tinggi, cocok buat yang mau serius naik level skill.",
  },
  {
    id: "event-komunitas",
    title: "Event Komunitas & Sparring",
    dayLabel: "Minggu terakhir tiap bulan",
    timeStart: "08.00",
    timeEnd: "11.00",
    location: "Lokasi menyusul",
    description:
      "Kumpul bareng seluruh anggota Vangard — sparring skill, games, dan sesi foto komunitas.",
  },
];
