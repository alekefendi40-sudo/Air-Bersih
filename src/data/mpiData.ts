import {
  DiagnosisQuestion,
  FilterMaterial,
  MaterialId,
  ModuleKey,
  QuizQuestion,
  RiverSamplePoint,
  SimulationOutcome,
} from '../types/mpi';

export const HERO_RIVER_IMAGE = '/src/assets/images/hero_sungai_sekolah_1795852429019.jpg';
export const LAB_COMPARISON_IMAGE = '/src/assets/images/lab_perbandingan_air_1795852428435.jpg';

export interface ModuleMeta {
  key: ModuleKey;
  number: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  stemFocus: string;
  estimatedMinutes: number;
}

export const MODULES_META: ModuleMeta[] = [
  {
    key: 'misteri',
    number: 1,
    title: 'Misteri Sungai Keruh',
    shortTitle: '1. Misteri Sungai',
    subtitle: 'Selidiki sampel air sungai di belakang sekolah dan temukan penyebab kekeruhan serta bau.',
    stemFocus: 'Sains · Identifikasi Pencemar',
    estimatedMinutes: 5,
  },
  {
    key: 'lapisan',
    number: 2,
    title: 'Kenali Lapisan Filter',
    shortTitle: '2. Lapisan Filter',
    subtitle: 'Uji lima bahan murah penyaring air dan pahami cara kerja filtrasi serta adsorpsi.',
    stemFocus: 'Teknologi · Sifat Bahan',
    estimatedMinutes: 6,
  },
  {
    key: 'rancang',
    number: 3,
    title: 'Rancang Filtermu',
    shortTitle: '3. Rancang Filter',
    subtitle: 'Susun urutan lapisan filter botol bekas dengan biaya hemat dan uji kejernihan hasilnya.',
    stemFocus: 'Rekayasa & Matematika · Desain',
    estimatedMinutes: 8,
  },
  {
    key: 'kuis',
    number: 4,
    title: 'Kuis Air Jernih',
    shortTitle: '4. Kuis',
    subtitle: 'Evaluasi pemahamanmu tentang pencemaran air dan rekayasa filter sederhana.',
    stemFocus: 'Evaluasi · IPA Kelas VII',
    estimatedMinutes: 5,
  },
];

export const RIVER_SAMPLE_POINTS: RiverSamplePoint[] = [
  {
    id: 'titik-a',
    code: 'Titik A',
    title: 'Tepian Rimbun & Sampah Apung',
    locationLabel: 'Hulu dekat pagar sekolah',
    xPercent: 22,
    yPercent: 34,
    pollutantCategory: 'Fisika',
    turbidityNtu: 48,
    phLevel: 6.9,
    odorLevel: 'Bau tanah ringan',
    waterColorLabel: 'Cokelat muda',
    microObservation: 'Serpihan daun kering, ranting kecil, dan potongan plastik kemasan mengapung.',
    findings:
      'Parameter fisik menunjukkan padatan makro (sampah daun dan plastik) menghalangi cahaya matahari masuk ke perairan.',
    sourceCause: 'Guguran daun pohon dan sampah kemasan siswa yang terbawa angin ke selokan.',
  },
  {
    id: 'titik-b',
    code: 'Titik B',
    title: 'Muara Saluran Kantin',
    locationLabel: 'Pipa pembuangan sisi timur',
    xPercent: 52,
    yPercent: 45,
    pollutantCategory: 'Kimia',
    turbidityNtu: 86,
    phLevel: 8.6,
    odorLevel: 'Bau asam & sisa deterjen menyengat',
    waterColorLabel: 'Abu-abu keruh berbuih tipis',
    microObservation: 'Lapisan tipis minyak, sisa buih sabun cuci piring, dan senyawa kimia terlarut.',
    findings:
      'Nilai pH naik menjadi 8,6 (basa) akibat surfaktan deterjen. Senyawa kimia terlarut memicu bau menyengat dan tidak bisa hilang hanya disaring batu.',
    sourceCause: 'Air cucian piring dan limbah cair dapur kantin yang langsung masuk tanpa bak penyaring.',
  },
  {
    id: 'titik-c',
    code: 'Titik C',
    title: 'Aliran Tengah Berlumpur',
    locationLabel: 'Pertengahan sungai belakang kelas VII',
    xPercent: 40,
    yPercent: 68,
    pollutantCategory: 'Fisika',
    turbidityNtu: 145,
    phLevel: 7.0,
    odorLevel: 'Bau lumpur pekat',
    waterColorLabel: 'Cokelat pekat keruh',
    microObservation: 'Jutaan partikel tanah liat dan lumpur halus tersuspensi melayang di dalam air.',
    findings:
      'Kekeruhan mencapai 145 NTU (jauh di atas batas air jernih ≤ 15 NTU). Partikel koloid tanah sangat kecil sehingga lambat mengendap.',
    sourceCause: 'Erosi tanah dari tebing sungai yang gundul saat hujan deras mengguyur halaman belakang.',
  },
  {
    id: 'titik-d',
    code: 'Titik D',
    title: 'Genangan Sisa Organik',
    locationLabel: 'Cekungan tenang hilir sungai',
    xPercent: 77,
    yPercent: 58,
    pollutantCategory: 'Biologi',
    turbidityNtu: 112,
    phLevel: 6.3,
    odorLevel: 'Bau busuk menyengat (gas H₂S)',
    waterColorLabel: 'Kehijauan keruh',
    microObservation: 'Banyak bakteri pengurai, alga berlebih, dan jentik organisme air kotor.',
    findings:
      'Pembusukan sisa makanan oleh mikroorganisme menurunkan oksigen terlarut dan menghasilkan bau busuk serta risiko kuman penyakit.',
    sourceCause: 'Penumpukan sisa makanan organik di genangan air yang mengalir lambat.',
  },
];

export const DIAGNOSIS_QUESTIONS: DiagnosisQuestion[] = [
  {
    id: 'diag-1',
    prompt: 'Berdasarkan hasil pengamatan keempat titik, parameter apa yang paling jelas terlihat dari air cokelat pekat (145 NTU) di Titik C?',
    options: [
      'Pencemaran fisik akibat partikel lumpur dan padatan tersuspensi',
      'Pencemaran suara akibat aliran air deras',
      'Kelebihan oksigen murni di dalam air',
    ],
    correctIndex: 0,
    explanation:
      'Kekeruhan (diukur dalam satuan NTU), warna, bau, dan sampah padat merupakan indikator pencemaran fisik. Lumpur halus yang melayang membuat air menjadi keruh.',
  },
  {
    id: 'diag-2',
    prompt: 'Mengapa air di Titik B memiliki pH 8,6 dan berbau menyengat meski tidak banyak daun mengapung?',
    options: [
      'Karena batu sungai melarut menjadi gula',
      'Karena adanya limbah kimia cair seperti deterjen dan minyak dari saluran kantin',
      'Karena suhu udara pagi terlalu dingin',
    ],
    correctIndex: 1,
    explanation:
      'Deterjen dan limbah cucian merupakan pencemar kimia yang mengubah pH air menjadi basa dan menimbulkan bau serta busa.',
  },
  {
    id: 'diag-3',
    prompt: 'Untuk menjernihkan air yang memiliki sampah padat, lumpur halus, sekaligus bau menyengat dengan bahan murah, tindakan apa yang dibutuhkan?',
    options: [
      'Cukup didiamkan selama 5 menit tanpa penyaring',
      'Menggunakan filter berlapis yang memadukan penyaring mekanis (batu/pasir) dan penyerap bau (arang aktif)',
      'Menambahkan pewarna makanan agar air tampak biru',
    ],
    correctIndex: 1,
    explanation:
      'Filter berlapis menyaring kotoran bertahap dari ukuran besar ke halus (filtrasi mekanis), sedangkan arang aktif menyerap bau dan zat warna (adsorpsi).',
  },
];

export const FILTER_MATERIALS: FilterMaterial[] = [
  {
    id: 'kerikil',
    name: 'Batu Kerikil',
    shortName: 'Kerikil',
    costRp: 1000,
    poreSizeLabel: 'Celah besar (5–15 mm)',
    poreRank: 1,
    mechanism: 'Filtrasi Mekanis',
    primaryRole: 'Menyaring sampah kasar, daun, dan ranting di bagian paling atas',
    description:
      'Batu kerikil sungai yang dicuci bersih memiliki rongga besar antarbatuan untuk menahan kotoran berukuran besar sekaligus memecah aliran air agar tidak merusak lapisan di bawahnya.',
    howItWorks:
      'Saat air keruh dituang, sampah daun dan plastik tertahan di sela batu kerikil sementara air mengalir turun dengan tenang.',
    singleTestResult: {
      ntuAfter: 118,
      odorReductionPct: 5,
      debrisTrapped: true,
      summary: 'Sampah besar dan daun berhasil tertahan, tetapi lumpur halus dan bau masih lolos lewat celah batu yang lebar.',
      waterTint: '#92602E',
    },
    visualColor: '#94A3B8',
    visualPattern: 'pebbles',
  },
  {
    id: 'ijuk',
    name: 'Ijuk / Sabut Kelapa',
    shortName: 'Ijuk',
    costRp: 1000,
    poreSizeLabel: 'Serat renggang (1–4 mm)',
    poreRank: 2,
    mechanism: 'Filtrasi Mekanis',
    primaryRole: 'Menahan kotoran sedang & menjaga pasir di bawahnya tidak teraduk',
    description:
      'Serat alami dari pohon aren atau sabut kelapa yang murah, tahan lama di air, dan membentuk jaring-jaring berpori.',
    howItWorks:
      'Serat ijuk menangkap serpihan rumput, lumut, dan partikel sedang serta berfungsi sebagai penyekat antar-lapisan filter.',
    singleTestResult: {
      ntuAfter: 92,
      odorReductionPct: 10,
      debrisTrapped: true,
      summary: 'Kotoran berukuran sedang dan lumut tersangkut di serat ijuk, namun air masih kecokelatan dan berbau.',
      waterTint: '#9E6D3B',
    },
    visualColor: '#78350F',
    visualPattern: 'fibers',
  },
  {
    id: 'pasir_kasar',
    name: 'Pasir Kasar',
    shortName: 'Pasir Kasar',
    costRp: 1500,
    poreSizeLabel: 'Pori sedang (0,5–2 mm)',
    poreRank: 3,
    mechanism: 'Filtrasi Mekanis',
    primaryRole: 'Menyaring gumpalan lumpur sebelum air masuk ke lapisan halus',
    description:
      'Butiran pasir bangunan yang diayak dan dicuci bersih. Posisinya di tengah membantu meringankan kerja pasir halus agar filter tidak cepat mampat.',
    howItWorks:
      'Partikel lumpur berukuran sedang terperangkap di ruang sempit antarbutiran pasir kasar.',
    singleTestResult: {
      ntuAfter: 58,
      odorReductionPct: 15,
      debrisTrapped: true,
      summary: 'Kekeruhan turun cukup banyak karena gumpalan tanah tertahan, namun partikel debu sangat halus dan bau masih tersisa.',
      waterTint: '#B68952',
    },
    visualColor: '#D6B88D',
    visualPattern: 'coarse_sand',
  },
  {
    id: 'arang_aktif',
    name: 'Arang Aktif (Batok Kelapa)',
    shortName: 'Arang Aktif',
    costRp: 2500,
    poreSizeLabel: 'Pori mikroskopis (nanometer)',
    poreRank: 4,
    mechanism: 'Adsorpsi Kimia-Fisik',
    primaryRole: 'Menyerap bau tidak sedap, zat warna, dan senyawa kimia terlarut',
    description:
      'Arang dari tempurung kelapa yang memiliki jutaan pori mikroskopis di permukaannya sehingga mampu mengikat molekul penyebab bau dan warna.',
    howItWorks:
      'Melalui proses adsorpsi, molekul bau (seperti gas H₂S) dan sisa deterjen menempel kuat pada permukaan pori arang.',
    singleTestResult: {
      ntuAfter: 46,
      odorReductionPct: 85,
      debrisTrapped: false,
      summary: 'Bau menyengat berkurang drastis hingga 85%! Namun tanpa lapisan penyaring lain, serbuk arang hitam bisa ikut terbawa air.',
      waterTint: '#64748B',
    },
    visualColor: '#1E293B',
    visualPattern: 'charcoal',
  },
  {
    id: 'pasir_halus',
    name: 'Pasir Halus',
    shortName: 'Pasir Halus',
    costRp: 1500,
    poreSizeLabel: 'Pori rapat (0,1–0,4 mm)',
    poreRank: 5,
    mechanism: 'Filtrasi Mekanis',
    primaryRole: 'Menyaring partikel lumpur mikro & koloid penyebab air keruh',
    description:
      'Pasir kuarsa atau pasir halus bersih dengan celah antarbutir yang sangat sempit untuk menjernihkan kekeruhan air secara efektif.',
    howItWorks:
      'Air melewati jalur berliku sempit di antara butiran pasir halus sehingga partikel koloid kecil tertinggal.',
    singleTestResult: {
      ntuAfter: 24,
      odorReductionPct: 20,
      debrisTrapped: true,
      summary: 'Air tampak jauh lebih jernih karena lumpur halus tersaring, tetapi jika ditaruh di paling atas, pasir halus akan cepat tersumbat sampah.',
      waterTint: '#CBD5E1',
    },
    visualColor: '#E7D3B1',
    visualPattern: 'fine_sand',
  },
  {
    id: 'kapas',
    name: 'Kapas / Kain Kasa',
    shortName: 'Kapas / Kasa',
    costRp: 1000,
    poreSizeLabel: 'Serat sangat rapat (< 0,05 mm)',
    poreRank: 6,
    mechanism: 'Penahan Halus',
    primaryRole: 'Lapisan paling bawah untuk menahan serbuk arang & pasir agar tidak bocor',
    description:
      'Kapas bersih atau kain kasa medis yang dipasang di leher botol bagian bawah sebagai penyaring tahap akhir.',
    howItWorks:
      'Menyaring partikel sisa terkecil sekaligus mencegah butiran pasir halus dan debu arang jatuh ke wadah air bersih.',
    singleTestResult: {
      ntuAfter: 34,
      odorReductionPct: 10,
      debrisTrapped: true,
      summary: 'Menahan partikel sangat halus dengan baik, namun bila dipasang sendirian di paling atas akan langsung mampat oleh lumpur dan daun.',
      waterTint: '#C8B08F',
    },
    visualColor: '#F1F5F9',
    visualPattern: 'cotton',
  },
];

export const MATERIAL_BY_ID: Record<MaterialId, FilterMaterial> = FILTER_MATERIALS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<MaterialId, FilterMaterial>
);

export const MAX_BUDGET_RP = 8000;

export const RECOMMENDED_DESIGN: MaterialId[] = [
  'kerikil',
  'ijuk',
  'arang_aktif',
  'pasir_halus',
  'kapas',
];

/**
 * Evaluates a 5-slot top-to-bottom filter stack (index 0 = paling atas, index 4 = paling bawah).
 */
export function evaluateFilterDesign(slots: (MaterialId | null)[]): SimulationOutcome {
  const filled = slots.filter((s): s is MaterialId => s !== null);
  const totalCostRp = filled.reduce((sum, id) => sum + MATERIAL_BY_ID[id].costRp, 0);
  const withinBudget = totalCostRp <= MAX_BUDGET_RP;

  const feedbackItems: SimulationOutcome['feedbackItems'] = [];

  if (filled.length < 4) {
    return {
      success: false,
      clogged: false,
      charcoalLeak: false,
      totalCostRp,
      withinBudget,
      turbidityNtu: 120,
      odorPct: 90,
      flowRateLabel: 'Lancar',
      clarityLabel: 'Keruh',
      odorLabel: 'Berbau Menyengat',
      statusTitle: 'Lapisan Filter Belum Lengkap',
      feedbackItems: [
        {
          type: 'warning',
          text: `Baru ${filled.length} lapisan terpasang. Pasang minimal 4–5 lapisan agar penyaringan bertahap bekerja optimal.`,
        },
      ],
      outputHex: '#92602E',
    };
  }

  const topSlot = filled[0];
  const bottomSlot = filled[filled.length - 1];
  const hasKerikilOrIjukTop = filled[0] === 'kerikil' || filled[0] === 'ijuk';
  const hasFineTopClog = topSlot === 'kapas' || topSlot === 'pasir_halus';

  const hasCharcoal = filled.includes('arang_aktif');
  const hasFineSand = filled.includes('pasir_halus');
  const hasCoarseSand = filled.includes('pasir_kasar');
  const hasCottonBottom = bottomSlot === 'kapas';

  // Check if pore order is generally coarse-to-fine (allowing minor swaps like arang before/after pasir_halus)
  let orderInversions = 0;
  for (let i = 0; i < filled.length - 1; i++) {
    const currRank = MATERIAL_BY_ID[filled[i]].poreRank;
    const nextRank = MATERIAL_BY_ID[filled[i + 1]].poreRank;
    // Arang aktif (4) and pasir_halus (5) or pasir_kasar (3) have close physical roles; big inversions are penalized
    if (currRank - nextRank >= 2) {
      orderInversions += 1;
    }
  }

  const clogged = hasFineTopClog || orderInversions >= 2;
  const charcoalIndex = filled.lastIndexOf('arang_aktif');
  const kapasIndex = filled.lastIndexOf('kapas');
  const sandLastIndex = Math.max(
    filled.lastIndexOf('pasir_halus'),
    filled.lastIndexOf('pasir_kasar')
  );

  const charcoalLeak =
    (hasCharcoal && (kapasIndex === -1 || kapasIndex < charcoalIndex)) ||
    (!hasCottonBottom && (hasFineSand || hasCoarseSand));

  // Calculate Turbidity (NTU) starting from 140 NTU river water
  let ntu = 140;
  if (filled.includes('kerikil')) ntu -= 18;
  if (filled.includes('ijuk')) ntu -= 20;
  if (hasCoarseSand) ntu -= 32;
  if (hasFineSand) ntu -= 52;
  if (hasCharcoal) ntu -= 18;
  if (filled.includes('kapas')) ntu -= 14;
  if (hasKerikilOrIjukTop) ntu -= 6;
  if (charcoalLeak) ntu += 38;
  if (orderInversions > 0) ntu += orderInversions * 12;
  ntu = Math.max(6, Math.min(140, ntu));

  // Calculate Odor (%) starting from 100%
  let odorPct = 100;
  if (hasCharcoal) odorPct -= 82;
  if (filled.filter((m) => m === 'arang_aktif').length > 1) odorPct -= 8;
  if (hasFineSand) odorPct -= 8;
  if (filled.includes('ijuk')) odorPct -= 4;
  odorPct = Math.max(6, Math.min(100, odorPct));

  // Feedback generation
  if (clogged) {
    feedbackItems.push({
      type: 'error',
      text: `Lapisan ${MATERIAL_BY_ID[topSlot].name} diletakkan terlalu atas! Lumpur dan sampah langsung menyumbat pori-pori halus sehingga air meluap dan mengalir sangat lambat.`,
    });
  } else if (hasKerikilOrIjukTop) {
    feedbackItems.push({
      type: 'success',
      text: `${MATERIAL_BY_ID[topSlot].name} di lapisan paling atas berhasil menahan sampah daun serta memperlambat aliran air.`,
    });
  } else {
    feedbackItems.push({
      type: 'warning',
      text: 'Sebaiknya letakkan Batu Kerikil atau Ijuk di lapisan paling atas untuk menahan kotoran besar terlebih dahulu.',
    });
  }

  if (hasCharcoal) {
    feedbackItems.push({
      type: 'success',
      text: 'Arang Aktif berhasil menyerap bau busuk sungai dan sisa senyawa kimia melalui proses adsorpsi.',
    });
  } else {
    feedbackItems.push({
      type: 'error',
      text: 'Filter belum memiliki Arang Aktif! Akibatnya bau menyengat dari limbah kantin dan pembusukan tidak terserap.',
    });
  }

  if (hasFineSand || hasCoarseSand) {
    feedbackItems.push({
      type: 'success',
      text: 'Lapisan pasir menyaring partikel lumpur tersuspensi sehingga tingkat kekeruhan (NTU) turun tajam.',
    });
  } else {
    feedbackItems.push({
      type: 'error',
      text: 'Tidak ada lapisan pasir untuk menahan lumpur halus, sehingga air tetap keruh.',
    });
  }

  if (charcoalLeak) {
    feedbackItems.push({
      type: 'error',
      text:
        sandLastIndex > kapasIndex && kapasIndex === -1
          ? 'Tidak ada Kapas/Kain Kasa di lapisan paling bawah! Serbuk arang dan pasir ikut jatuh ke air hasil.'
          : 'Kapas/Kain Kasa harus berada di lapisan paling bawah (di bawah arang dan pasir) agar serbuk halus tidak bocor.',
    });
  } else if (hasCottonBottom) {
    feedbackItems.push({
      type: 'success',
      text: 'Kapas / Kain Kasa di dasar tabung menahan serbuk arang dan pasir halus dengan bersih.',
    });
  }

  if (!withinBudget) {
    feedbackItems.push({
      type: 'error',
      text: `Total biaya Rp${totalCostRp.toLocaleString('id-ID')} melebihi batas anggaran bahan murah Rp${MAX_BUDGET_RP.toLocaleString('id-ID')}.`,
    });
  }

  const success =
    !clogged &&
    !charcoalLeak &&
    withinBudget &&
    ntu <= 18 &&
    odorPct <= 20;

  let flowRateLabel: SimulationOutcome['flowRateLabel'] = 'Lancar';
  if (clogged) flowRateLabel = 'Lambat (Tersumbat)';
  else if (filled.length >= 5 && !hasKerikilOrIjukTop) flowRateLabel = 'Sedang';

  let clarityLabel: SimulationOutcome['clarityLabel'] = 'Jernih';
  if (charcoalLeak) clarityLabel = 'Keruh Kehitaman';
  else if (ntu > 40) clarityLabel = 'Keruh';
  else if (ntu > 18) clarityLabel = 'Agak Keruh';

  let odorLabel: SimulationOutcome['odorLabel'] = 'Tidak Berbau';
  if (odorPct > 50) odorLabel = 'Berbau Menyengat';
  else if (odorPct > 20) odorLabel = 'Sedikit Berbau';

  let outputHex = '#BAE6FD'; // clear sparkling sky tint
  if (charcoalLeak) outputHex = '#475569';
  else if (ntu > 45) outputHex = '#92602E';
  else if (ntu > 18) outputHex = '#D6C3A5';

  let statusTitle = 'Berhasil! Filter Menghasilkan Air Jernih & Hemat';
  if (!success) {
    if (clogged) statusTitle = 'Filter Tersumbat di Bagian Atas';
    else if (charcoalLeak) statusTitle = 'Air Hasil Tercemar Serbuk Bahan';
    else if (!withinBudget) statusTitle = 'Biaya Melebihi Anggaran Murah';
    else statusTitle = 'Air Belum Memenuhi Standar Jernih & Bebas Bau';
  }

  return {
    success,
    clogged,
    charcoalLeak,
    totalCostRp,
    withinBudget,
    turbidityNtu: ntu,
    odorPct,
    flowRateLabel,
    clarityLabel,
    odorLabel,
    statusTitle,
    feedbackItems,
    outputHex,
  };
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Indikator Pencemaran Air',
    question:
      'Air sungai di belakang sekolah tampak berwarna cokelat pekat, penuh daun, dan berbau menyengat. Berdasarkan ciri tersebut, indikator pencemaran apa yang paling mudah diamati secara langsung?',
    options: [
      'Indikator fisik (warna, kekeruhan, bau, dan padatan)',
      'Indikator radioaktif (sinar gamma)',
      'Indikator bunyi (frekuensi gelombang air)',
      'Indikator magnetik (tarikan besi)',
    ],
    correctIndex: 0,
    explanation:
      'Perubahan warna, bau, kekeruhan (NTU), suhu, dan adanya sampah padat termasuk parameter/indikator fisik pencemaran air.',
  },
  {
    id: 'q2',
    topic: 'Penyebab Pencemaran Kimia',
    question:
      'Sampel air di dekat saluran pembuangan kantin memiliki pH 8,6 dan sedikit berbusa. Bahan pencemar apakah yang kemungkinan besar masuk ke sungai tersebut?',
    options: [
      'Guguran daun pisang kering',
      'Sisa deterjen dan sabun cuci piring',
      'Pasir dan kerikil sungai',
      'Gas oksigen dari tumbuhan air',
    ],
    correctIndex: 1,
    explanation:
      'Sabun dan deterjen bersifat basa (pH > 7) dan mengandung surfaktan yang menimbulkan busa serta mencemari ekosistem perairan.',
  },
  {
    id: 'q3',
    topic: 'Urutan Lapisan Filter',
    question:
      'Mengapa batu kerikil dan ijuk harus diletakkan pada lapisan paling atas dalam botol filter sederhana?',
    options: [
      'Agar air berubah menjadi panas sebelum keluar',
      'Karena pori-porinya besar untuk menyaring sampah kasar lebih dulu supaya lapisan bawah tidak cepat tersumbat',
      'Karena batu kerikil lebih mahal daripada pasir halus',
      'Agar bau deterjen langsung menguap melalui batu',
    ],
    correctIndex: 1,
    explanation:
      'Prinsip penyaringan bertahap bekerja dari pori besar ke pori kecil. Kerikil dan ijuk menahan sampah besar agar pasir halus dan kapas di bawah tidak cepat mampat.',
  },
  {
    id: 'q4',
    topic: 'Fungsi Arang Aktif',
    question:
      'Air sungai yang masih berbau tidak sedap dapat berkurang baunya setelah melewati lapisan arang aktif batok kelapa. Proses fisika-kimia apakah yang terjadi pada permukaan arang aktif?',
    options: [
      'Evaporasi (penguapan total air)',
      'Adsorpsi (penyerapan molekul bau dan zat warna pada pori permukaan arang)',
      'Fotosintesis oleh serbuk arang',
      'Pembekuan partikel lumpur',
    ],
    correctIndex: 1,
    explanation:
      'Arang aktif memiliki jutaan pori mikroskopis yang mengikat molekul penyebab bau, zat warna, dan beberapa senyawa kimia terlarut melalui mekanisme adsorpsi.',
  },
  {
    id: 'q5',
    topic: 'Analisis Kegagalan Desain',
    question:
      'Kelompok Rina merancang filter dengan urutan dari atas ke bawah: Kapas → Arang Aktif → Pasir Halus → Kerikil. Apa akibat yang paling mungkin terjadi saat air keruh dituangkan?',
    options: [
      'Air mengalir sangat deras dan langsung jernih sempurna',
      'Kapas di paling atas langsung tersumbat lumpur dan air hasil membawa serbuk pasir serta kerikil',
      'Air berubah menjadi sangat manis',
      'Arang aktif berubah menjadi es batu',
    ],
    correctIndex: 1,
    explanation:
      'Meletakkan kapas di paling atas membuat pori halusnya langsung tersumbat kotoran besar, sedangkan tidak adanya kapas di paling bawah membuat butiran halus ikut jatuh ke wadah.',
  },
  {
    id: 'q6',
    topic: 'Peran Lapisan Dasar',
    question:
      'Jika siswa lupa memasang kain kasa atau kapas pada lapisan paling bawah di bawah pasir halus dan arang aktif, bagaimana kondisi air hasil saringan?',
    options: [
      'Air tampak keruh kehitaman karena serbuk arang dan pasir ikut terbawa keluar',
      'Air menjadi lebih steril dan bebas bakteri 100%',
      'Volume air yang keluar bertambah dua kali lipat',
      'pH air otomatis berubah menjadi tepat 7,0',
    ],
    correctIndex: 0,
    explanation:
      'Kapas atau kain kasa di dasar botol berfungsi menahan butiran pasir halus dan debu arang agar tidak lolos ke wadah penampung.',
  },
  {
    id: 'q7',
    topic: 'Keselamatan Air Hasil Filtrasi',
    question:
      'Setelah disaring dengan filter murah (kerikil, ijuk, arang aktif, pasir halus, kapas), air sungai menjadi jernih dan tidak berbau. Apakah air tersebut aman langsung diminum tanpa dimasak?',
    options: [
      'Aman, karena air yang jernih pasti bebas dari semua bakteri dan virus',
      'Belum aman untuk diminum langsung; filter sederhana tidak membunuh bakteri mikroskopis sehingga air harus direbus atau disterilkan terlebih dahulu',
      'Aman jika ditambahkan garam dapur secukupnya',
      'Belum aman kecuali disaring ulang menggunakan kerikil saja',
    ],
    correctIndex: 1,
    explanation:
      'Filtrasi fisik sederhana hanya menjernihkan air dan mengurangi bau untuk keperluan non-konsumsi. Mikroorganisme patogen berukuran mikroskopis tetap memerlukan perebusan hingga mendidih atau disinfeksi sebelum diminum.',
  },
  {
    id: 'q8',
    topic: 'Solusi Pelestarian Sungai Sekolah',
    question:
      'Selain membuat filter air, tindakan pencegahan jangka panjang terbaik yang bisa dilakukan warga sekolah agar sungai di belakang sekolah tidak kembali tercemar adalah...',
    options: [
      'Membuang sampah kantin ke sungai hanya pada malam hari',
      'Membuat bak perangkap lemak/penyaring di saluran kantin, tidak membuang sampah ke sungai, dan menanam vegetasi penahan erosi di tepi sungai',
      'Menutup seluruh aliran sungai dengan semen beton',
      'Menaburkan deterjen agar air sungai berbau harum',
    ],
    correctIndex: 1,
    explanation:
      'Mengendalikan sumber pencemar dari hulu (saluran kantin, sampah padat, dan erosi tebing) adalah solusi berkelanjutan untuk menjaga ekosistem sungai.',
  },
];
