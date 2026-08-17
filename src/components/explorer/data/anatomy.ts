export type AnatomyLevel = "body" | "head" | "eye";
export type EyeStructure = "iris" | "pupil" | "lens" | null;
export type InfoTab = "ringkasan" | "anatomi" | "fungsi" | "kondisi";
export interface StructureInfo {
  id: string;
  name: string;
  description: string;
  function: string;
}
export interface LevelData {
  level: AnatomyLevel;
  number: string;
  label: string;
  title: string;
  description: string;
}
export const levels: LevelData[] = [
  {
    level: "body",
    number: "01",
    label: "TUBUH",
    title: "Tubuh",
    description:
      "Pilih wilayah tubuh untuk memulai eksplorasi anatomis.",
  },
  {
    level: "head",
    number: "02",
    label: "KEPALA",
    title: "Kepala",
    description:
      "Wilayah kepala mencakup otak, tengkorak, mata, telinga, dan struktur wajah yang kompleks.",
  },
  {
    level: "eye",
    number: "03",
    label: "MATA",
    title: "Mata",
    description:
      "Organ sensorik penglihatan yang memproses cahaya menjadi gambar.",
  },
];
export const eyeStructures: StructureInfo[] = [
  {
    id: "kornea",
    name: "Kornea",
    description:
      "Lapisan transparan di bagian depan mata yang membantu memfokuskan cahaya. Kornea bertindak sebagai pelindung utama mata dan bertanggung jawab atas sebagian besar pembiasan cahaya.",
    function:
      "Membiaskan dan memfokuskan cahaya yang masuk ke mata, serta melindungi struktur internal mata dari debu dan kuman.",
  },
  {
    id: "iris",
    name: "Iris",
    description:
      "Bagian berwarna pada mata yang mengatur jumlah cahaya yang masuk melalui pupil. Iris terdiri dari otot-otot halus yang mengontrol ukuran pupil.",
    function:
      "Mengontrol ukuran pupil untuk mengatur jumlah cahaya yang masuk ke retina, beradaptasi terhadap kondisi pencahayaan.",
  },
  {
    id: "pupil",
    name: "Pupil",
    description:
      "Lubang hitam di tengah iris yang memungkinkan cahaya masuk ke bagian dalam mata. Ukurannya berubah secara otomatis berdasarkan intensitas cahaya.",
    function:
      "Mengatur jumlah cahaya yang mencapai retina dengan membesar dalam gelap dan mengecil dalam terang.",
  },
  {
    id: "lens",
    name: "Lensa",
    description:
      "Struktur transparan dan fleksibel di belakang iris yang memfokuskan cahaya ke retina. Lensa dapat mengubah bentuknya untuk fokus pada objek dekat atau jauh.",
    function:
      "Akomodasi — mengubah bentuk untuk memfokuskan cahaya dari berbagai jarak ke retina dengan tepat.",
  },
  {
    id: "vitreous",
    name: "Vitreous Humor",
    description:
      "Gel transparan yang mengisi ruang antara lensa dan retina. Vitreous humor membantu mempertahankan bentuk bola mata.",
    function:
      "Mempertahankan bentuk bola mata dan meneruskan cahaya dari lensa ke retina tanpa distorsi.",
  },
  {
    id: "retina",
    name: "Retina",
    description:
      "Lapisan jaringan peka cahaya di bagian belakang mata yang mengandung sel batang dan sel kerucut. Retina mengubah cahaya menjadi sinyal listrik.",
    function:
      "Mengubah cahaya menjadi impuls saraf yang dikirim ke otak melalui saraf optik untuk diproses menjadi gambar.",
  },
  {
    id: "makula",
    name: "Makula",
    description:
      "Area kecil di tengah retina yang bertanggung jawab atas penglihatan sentral dan detail. Makula mengandung konsentrasi tertinggi sel kerucut.",
    function:
      "Memberikan penglihatan sentral yang tajam untuk membaca, mengenali wajah, dan melihat detail halus.",
  },
  {
    id: "optic_nerve",
    name: "Saraf Optik",
    description:
      "Bundel serabut saraf yang menghubungkan retina ke otak. Saraf optik membawa sinyal visual dari mata ke korteks visual di otak.",
    function:
      "Mengirimkan sinyal visual dari retina ke otak untuk diinterpretasikan sebagai gambar.",
  },
];
export const eyeOverview = {
  ringkasan:
    "Mata adalah organ sensorik kompleks yang mendeteksi cahaya dan mengirim sinyal visual ke otak. Bola mata berdiameter sekitar 24mm dan terdiri dari beberapa lapisan dan struktur yang bekerja bersama untuk menghasilkan penglihatan.",
  anatomi:
    "Mata terdiri dari tiga lapisan utama: tunika fibrosa (kornea dan sklera), tunika vaskulosa (koroid, badan siliaris, dan iris), serta tunika nervosa (retina). Di dalamnya terdapat lensa, humor aquosus, dan vitreous humor.",
  fungsi:
    "Mata berfungsi menangkap cahaya melalui kornea, mengatur intensitas melalui pupil, memfokuskan melalui lensa, dan mengubah sinyal cahaya menjadi impuls saraf di retina yang dikirim ke otak melalui saraf optik.",
  kondisi:
    "Kondisi umum yang memengaruhi mata meliputi miopia (rabun jauh), hipermetropia (rabun dekat), astigmatisme, katarak, glaukoma, degenerasi makula, dan retinopati diabetik.",
};
export interface MaintenanceTip {
  id: string;
  title: string;
  description: string;
}
export const eyeMaintenance: MaintenanceTip[] = [
  {
    id: "istirahat",
    title: "Aturan 20-20-20",
    description:
      "Setiap 20 menit menatap layar, istirahatkan mata selama 20 detik dengan melihat objek sejauh 20 kaki (6 meter) untuk mengurangi ketegangan mata digital.",
  },
  {
    id: "nutrisi",
    title: "Nutrisi Mata",
    description:
      "Konsumsi makanan kaya vitamin A (wortel, bayam), omega-3 (ikan salmon), lutein dan zeaxanthin (telur, jagung) untuk mendukung kesehatan retina dan makula.",
  },
  {
    id: "pelindung",
    title: "Lindungi dari UV",
    description:
      "Gunakan kacamata hitam dengan perlindungan UV 100% saat berada di luar ruangan untuk mencegah kerusakan kornea dan mengurangi risiko katarak dini.",
  },
  {
    id: "kebersihan",
    title: "Kebersihan Mata",
    description:
      "Hindari menyentuh mata dengan tangan kotor, bersihkan lensa kontak dengan benar, dan ganti maskara setiap 3 bulan untuk mencegah infeksi.",
  },
  {
    id: "pemeriksaan",
    title: "Pemeriksaan Rutin",
    description:
      "Lakukan pemeriksaan mata lengkap setiap 1-2 tahun untuk mendeteksi glaukoma, degenerasi makula, dan gangguan penglihatan sejak dini.",
  },
  {
    id: "hidrasi",
    title: "Jaga Kelembapan",
    description:
      "Berkedip secara teratur dan gunakan tetes mata buatan jika mengalami mata kering, terutama saat bekerja di ruangan ber-AC atau menatap layar lama.",
  },
];
export interface IllnessInfo {
  id: string;
  name: string;
  severity: "ringan" | "sedang" | "berat";
  description: string;
  cause: string;
}
export const eyeIllnesses: IllnessInfo[] = [
  {
    id: "katarak",
    name: "Katarak",
    severity: "berat",
    description:
      "Kekeruhan pada lensa mata yang menyebabkan penglihatan kabur, silau, dan penurunan penglihatan secara bertahap.",
    cause:
      "Penuaan, paparan UV berlebihan, diabetes, merokok, atau cedera mata yang tidak ditangani.",
  },
  {
    id: "glaukoma",
    name: "Glaukoma",
    severity: "berat",
    description:
      "Kerusakan saraf optik akibat tekanan intraokular tinggi yang dapat menyebabkan kebutaan permanen tanpa gejala awal.",
    cause:
      "Tekanan mata tinggi yang tidak terdeteksi, riwayat keluarga, atau kurangnya pemeriksaan mata rutin.",
  },
  {
    id: "konjungtivitis",
    name: "Konjungtivitis",
    severity: "ringan",
    description:
      "Peradangan pada konjungtiva yang menyebabkan mata merah, gatal, berair, dan kadang mengeluarkan kotoran.",
    cause:
      "Infeksi bakteri/virus, alergi, atau iritasi kimia akibat kebersihan mata yang buruk.",
  },
  {
    id: "degenerasi_makula",
    name: "Degenerasi Makula",
    severity: "berat",
    description:
      "Kerusakan progresif pada makula yang menyebabkan hilangnya penglihatan sentral, membuat sulit membaca dan mengenali wajah.",
    cause:
      "Penuaan, paparan sinar biru berlebihan, kurang asupan antioksidan, dan merokok.",
  },
  {
    id: "mata_kering",
    name: "Sindrom Mata Kering",
    severity: "sedang",
    description:
      "Produksi air mata tidak mencukupi atau kualitas air mata buruk, menyebabkan iritasi, rasa terbakar, dan penglihatan kabur.",
    cause:
      "Penggunaan layar berlebihan, kurang berkedip, ruangan kering, atau penuaan kelenjar air mata.",
  },
  {
    id: "retinopati",
    name: "Retinopati Diabetik",
    severity: "berat",
    description:
      "Kerusakan pembuluh darah retina akibat diabetes yang dapat menyebabkan perdarahan, pembengkakan, dan kebutaan.",
    cause:
      "Kadar gula darah tidak terkontrol dalam jangka panjang yang merusak pembuluh darah halus di retina.",
  },
];
export function getLevelData(level: AnatomyLevel): LevelData {
  return levels.find((l) => l.level === level)!;
}
export function getBreadcrumb(level: AnatomyLevel): string[] {
  switch (level) {
    case "body":
      return ["Tubuh"];
    case "head":
      return ["Tubuh", "Kepala"];
    case "eye":
      return ["Tubuh", "Kepala", "Mata"];
  }
}
