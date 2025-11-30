'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { useEffect, useState } from 'react'


const BERITA_DATA = [
  {
    id: 1,
    title: "Pemkot Madiun Tetapkan Lingkungan PSC dan PRC Kawasan Bebas Rokok",
    excerpt: "Kebijakan baru Pemkot Madiun menetapkan kawasan PSC dan PRC sebagai area bebas rokok mulai 2026.",
    content: `
      <div class="space-y-8">
        <div class="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
          <p class="text-lg text-gray-700 italic">"PSC dan PRC adalah area strategis dengan aktivitas publik yang tinggi. Karena itu penting untuk menetapkannya sebagai kawasan tanpa rokok,"</p>
          <p class="text-sm text-gray-600 mt-3 font-medium">- dr. Denik Wuryani, Kepala Dinkes PPKB Kota Madiun</p>
        </div>

        <p class="text-gray-700 leading-relaxed text-lg"><strong class="text-gray-900">MADIUN</strong> - Pemerintah Kota (Pemkot) Madiun, Jawa Timur resmi menetapkan lingkungan Pahlawan Street Center (PSC) dan Pahlawan Religi Center (PRC) sebagai kawasan bebas asap rokok. Kebijakan progresif ini akan berlaku efektif mulai 1 Januari 2026, menandai komitmen pemerintah dalam menciptakan lingkungan publik yang sehat.</p>
        
        <p class="text-gray-700 leading-relaxed">Kepala Dinas Kesehatan, Pengendalian Penduduk dan Keluarga Berencana (Dinkes PPKB) Kota Madiun, dr. Denik Wuryani, menjelaskan bahwa penetapan tersebut tertuang dalam Peraturan Daerah (Perda) Nomor 9 Tahun 2025 tentang Kawasan Tanpa Rokok (KTR). Regulasi ini merupakan langkah strategis dalam melindungi masyarakat dari bahaya paparan asap rokok.</p>
        
        <div class="bg-gray-50 p-6 rounded-lg">
          <h3 class="font-bold text-gray-900 text-lg mb-3">Lingkup Kebijakan</h3>
          <ul class="space-y-2 text-gray-700">
            <li class="flex items-start">
              <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              <span>Larangan merokok di seluruh area PSC dan PRC</span>
            </li>
            <li class="flex items-start">
              <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              <span>Pelarangan iklan dan promosi produk rokok</span>
            </li>
            <li class="flex items-start">
              <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              <span>Pembatasan penjualan rokok di kawasan tersebut</span>
            </li>
          </ul>
        </div>

        <p class="text-gray-700 leading-relaxed">Kawasan PSC dan PRC yang menjadi ikon wisata Kota Madiun ini memiliki berbagai miniatur ikon negara seperti Patung Merlion, Patung Liberty, Menara Eiffel, dan Masjid Ka'bah. Penetapan sebagai kawasan tanpa rokok bertujuan mewujudkan lingkungan sehat tanpa asap rokok di area publik yang banyak dikunjungi wisatawan.</p>
        
        <div class="bg-yellow-50 border border-yellow-200 p-6 rounded-lg">
          <h3 class="font-bold text-yellow-800 text-lg mb-2">Implementasi dan Sanksi</h3>
          <p class="text-yellow-800">"Jika tidak dipatuhi, pelanggar akan dikenai sanksi sesuai peraturan perundang-undangan yang berlaku. Kami akan menyediakan tempat khusus bagi perokok di lokasi yang telah ditentukan," tegas Denik dalam konferensi pers.</p>
        </div>
      </div>
    `,
    category: "Lingkungan",
    author: "GreendMind Journal",
    date: "15 Januari 2024",
    readTime: "4 min read",
    tags: ["Lingkungan", "Kawasan Bebas Rokok", "Kesehatan Masyarakat", "Pemkot Madiun"]
  },
  {
    id: 2,
    title: "Program Konservasi Mangrove di Pesisir Demak Diperkuat untuk Tangani Abrasi",
    excerpt: "Aksi penanaman 2.000 bibit mangrove dilakukan untuk memulihkan ekosistem pesisir dan menekan laju abrasi di Demak.",
    content: `
      <div class="space-y-8">
        <p class="text-gray-700 leading-relaxed text-lg"><strong class="text-gray-900">DEMAK</strong> - Pemerintah Kabupaten Demak bersama komunitas pecinta lingkungan melakukan program penanaman 2.000 bibit mangrove di wilayah pesisir Desa Bedono. Kegiatan yang berlangsung pada Sabtu (22/11) ini merupakan upaya serius dalam pelestarian ekosistem pesisir sekaligus penanganan abrasi yang semakin mengkhawatirkan.</p>
        
        <div class="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
          <p class="text-lg text-gray-700 italic">"Mangrove memiliki peran strategis dalam menahan gelombang laut, menjaga habitat biota, dan mengurangi risiko banjir rob. Konservasi ini bukan hanya isu lingkungan, tapi juga menyangkut ekonomi masyarakat pesisir,"</p>
          <p class="text-sm text-gray-600 mt-3 font-medium">- Siti Hariani, Kepala Dinas Lingkungan Hidup Demak</p>
        </div>

        <div class="grid md:grid-cols-2 gap-6">
          <div class="bg-white border border-gray-200 p-6 rounded-lg shadow-sm">
            <h3 class="font-bold text-gray-900 text-lg mb-3">Dampak Positif</h3>
            <ul class="space-y-2 text-gray-700">
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Pengurangan laju abrasi pantai</span>
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Pemulihan habitat biota laut</span>
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Peningkatan ekonomi masyarakat pesisir</span>
              </li>
            </ul>
          </div>
          
          <div class="bg-white border border-gray-200 p-6 rounded-lg shadow-sm">
            <h3 class="font-bold text-gray-900 text-lg mb-3">Target Program</h3>
            <ul class="space-y-2 text-gray-700">
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>10.000 bibit mangrove hingga akhir tahun</span>
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Melibatkan 500+ relawan</span>
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>5 desa pesisir tercover</span>
              </li>
            </ul>
          </div>
        </div>

        <p class="text-gray-700 leading-relaxed">Damar Pradipta, Ketua Komunitas Hijau Nusantara, menekankan pentingnya keberlanjutan program. "Konservasi tidak berhenti pada penanaman saja. Perawatan lanjutan dan pengawasan partisipatif masyarakat sangat menentukan kesuksesan pemulihan ekosistem mangrove," ujarnya.</p>
        
        <div class="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
          <h3 class="font-bold text-yellow-900 text-lg mb-3">Dukungan Masyarakat</h3>
          <p class="text-yellow-900">Warga pesisir menyambut positif program ini, mengingat abrasi telah mengikis lahan pemukiman dan tambak mereka selama lebih dari satu dekade. Dengan penanaman mangrove, masyarakat berharap daerah pesisir lebih terlindungi dan dapat kembali produktif secara ekonomi.</p>
        </div>
      </div>
    `,
    category: "Konservasi",
    author: "GreendMind Journal",
    date: "14 Januari 2024",
    readTime: "5 min read",
    tags: ["Konservasi", "Mangrove", "Abrasi", "Ekosistem Pesisir"]
  },
  {
    id: 3,
    title: "Gelombang Panas Ekstrem Landa Asia Tenggara, Dampak Perubahan Iklim Semakin Nyata",
    excerpt: "Suhu mencapai 40°C di beberapa negara Asia Tenggara memicu kekhawatiran akan dampak perubahan iklim yang semakin serius.",
    content: `
      <div class="space-y-8">
        <p class="text-gray-700 leading-relaxed text-lg"><strong class="text-gray-900">JAKARTA</strong> - Serangkaian gelombang panas ekstrem melanda wilayah Asia Tenggara dalam dua pekan terakhir. Beberapa negara, termasuk Indonesia, Malaysia, dan Thailand, mencatat suhu harian mencapai lebih dari 40°C, meningkatkan risiko dehidrasi, gagal panen, dan gangguan kesehatan masyarakat.</p>
        
        <div class="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
          <p class="text-lg text-gray-700 italic">"Jika tidak ada penurunan signifikan dalam emisi karbon, gelombang panas ekstrem dapat menjadi kondisi normal dalam beberapa dekade mendatang,"</p>
          <p class="text-sm text-gray-600 mt-3 font-medium">- Dr. Raka Pradipta, Pakar Klimatologi Universitas Indonesia</p>
        </div>

        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h3 class="font-bold text-gray-900 text-lg mb-4">Dampak Gelombang Panas</h3>
          <div class="grid md:grid-cols-2 gap-6">
            <div>
              <h4 class="font-semibold text-gray-800 mb-2">Sektor Kesehatan</h4>
              <ul class="space-y-1 text-gray-700 text-sm">
                <li>• Peningkatan kasus dehidrasi</li>
                <li>• Gangguan pernapasan</li>
                <li>• Heat stroke dan kelelahan panas</li>
              </ul>
            </div>
            <div>
              <h4 class="font-semibold text-gray-800 mb-2">Sektor Pertanian</h4>
              <ul class="space-y-1 text-gray-700 text-sm">
                <li>• Gagal panen akibat kekeringan</li>
                <li>• Kekurangan air irigasi</li>
                <li>• Penurunan produktivitas tanaman</li>
              </ul>
            </div>
          </div>
        </div>

        <p class="text-gray-700 leading-relaxed">Fenomena ini, menurut para peneliti, merupakan konsekuensi langsung dari perubahan iklim global. Faktor pemicu utamanya adalah pemanasan suhu permukaan laut, berkurangnya tutupan hutan, serta tingginya emisi gas rumah kaca.</p>
        
        <div class="bg-orange-50 border border-orange-200 p-6 rounded-lg">
          <h3 class="font-bold text-orange-900 text-lg mb-3">Rekomendasi untuk Masyarakat</h3>
          <div class="grid md:grid-cols-2 gap-4 text-sm">
            <ul class="space-y-2 text-orange-800">
              <li class="flex items-start">
                <span class="w-1.5 h-1.5 bg-orange-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                <span>Hindari aktivitas luar ruangan pukul 11.00-15.00</span>
              </li>
              <li class="flex items-start">
                <span class="w-1.5 h-1.5 bg-orange-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                <span>Minum air minimal 2-3 liter per hari</span>
              </li>
            </ul>
            <ul class="space-y-2 text-orange-800">
              <li class="flex items-start">
                <span class="w-1.5 h-1.5 bg-orange-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                <span>Gunakan pakaian longgar dan berwarna terang</span>
              </li>
              <li class="flex items-start">
                <span class="w-1.5 h-1.5 bg-orange-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                <span>Pantau laporan cuaca secara berkala</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    `,
    category: "Perubahan Iklim",
    author: "GreendMind Journal",
    date: "13 Januari 2024",
    readTime: "4 min read",
    tags: ["Perubahan Iklim", "Gelombang Panas", "Krisis Iklim", "Adaptasi Lingkungan"]
  },
  {
    id: 4,
    title: "Populasi Harimau Sumatra Meningkat Signifikan Berkat Upaya Konservasi Intensif",
    excerpt: "Hasil monitoring menunjukkan peningkatan populasi harimau Sumatra di Taman Nasional Gunung Leuser, menandai keberhasilan program konservasi.",
    content: `
      <div class="space-y-8">
        <p class="text-gray-700 leading-relaxed text-lg"><strong class="text-gray-900">ACEH</strong> - Kabar menggembirakan datang dari Balai Konservasi Sumber Daya Alam (BKSDA) Aceh yang melaporkan peningkatan populasi harimau Sumatra di kawasan Taman Nasional Gunung Leuser. Berdasarkan hasil survei kamera jebak periode 2024–2025, teridentifikasi setidaknya enam individu baru, termasuk dua anak harimau.</p>
        
        <div class="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
          <p class="text-lg text-gray-700 italic">"Selama dua tahun terakhir, kami intensifkan patroli dan memperketat penegakan hukum bagi pemburu ilegal. Hasilnya cukup menggembirakan dengan ditemukannya individu baru,"</p>
          <p class="text-sm text-gray-600 mt-3 font-medium">- Rahmat Hidayat, Kepala BKSDA Aceh</p>
        </div>

        <div class="grid md:grid-cols-2 gap-6">
          <div class="bg-white border border-gray-200 p-6 rounded-lg shadow-sm">
            <h3 class="font-bold text-gray-900 text-lg mb-3">Pencapaian Konservasi</h3>
            <ul class="space-y-2 text-gray-700">
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>6 individu harimau baru teridentifikasi</span>
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>2 anak harimau berhasil dipantau</span>
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Penurunan 70% aktivitas perburuan liar</span>
              </li>
            </ul>
          </div>
          
          <div class="bg-white border border-gray-200 p-6 rounded-lg shadow-sm">
            <h3 class="font-bold text-gray-900 text-lg mb-3">Strategi Keberhasilan</h3>
            <ul class="space-y-2 text-gray-700">
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Penguatan patroli kawasan konservasi</span>
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Kemitraan dengan masyarakat lokal</span>
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Teknologi pemantauan modern</span>
              </li>
            </ul>
          </div>
        </div>

        <p class="text-gray-700 leading-relaxed">Kolaborasi dengan masyarakat lokal menjadi kunci keberhasilan konservasi. Kelompok masyarakat adat dan relawan lingkungan aktif membantu menjaga kawasan hutan serta melaporkan aktivitas mencurigakan yang mengancam satwa liar. Pendekatan partisipatif ini terbukti efektif dalam menekan angka perburuan ilegal.</p>
        
        <div class="bg-yellow-50 border border-yellow-200 p-6 rounded-lg">
          <h3 class="font-bold text-yellow-800 text-lg mb-2">Status Konservasi</h3>
          <p class="text-yellow-800">Meski menunjukkan tren positif, harimau Sumatra masih berstatus kritis dalam daftar merah IUCN. Ancaman utama yang masih dihadapi meliputi fragmentasi habitat akibat pembukaan lahan, konflik dengan manusia, dan perdagangan ilegal bagian tubuh satwa.</p>
        </div>

        <p class="text-gray-700 leading-relaxed">Pihak konservasi berencana memperluas upaya pelestarian dengan menambah jalur koridor satwa untuk menghubungkan habitat yang terfragmentasi. Program pemantauan berbasis teknologi juga akan ditingkatkan menggunakan drone dan sistem sensor canggih untuk memantau pergerakan populasi harimau.</p>
      </div>
    `,
    category: "Satwa Liar",
    author: "GreendMind Journal",
    date: "12 Januari 2024",
    readTime: "5 min read",
    tags: ["Satwa Liar", "Konservasi", "Harimau Sumatra", "Keanekaragaman Hayati"]
  },
  {
    id: 5,
    title: "Indonesia Percepat Transisi Energi Terbarukan dengan Ekspansi PLTS Terapung",
    excerpt: "Pembangunan PLTS terapung di Waduk Cirata diperluas sebagai bagian dari komitmen Indonesia menuju energi bersih dan berkelanjutan.",
    content: `
      <div class="space-y-8">
        <p class="text-gray-700 leading-relaxed text-lg"><strong class="text-gray-900">JAKARTA</strong> - Pemerintah Indonesia menunjukkan komitmen kuat dalam percepatan transisi energi melalui pengembangan Pembangkit Listrik Tenaga Surya (PLTS) terapung di berbagai wilayah. Proyek unggulan di Waduk Cirata, Jawa Barat, kini memasuki fase ekspansi dengan penambahan kapasitas hingga 150 megawatt.</p>
        
        <div class="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
          <p class="text-lg text-gray-700 italic">"PLTS terapung membuka peluang besar, terutama di daerah dengan ketersediaan lahan terbatas. Teknologi ini akan menjadi pilar penting dalam strategi energi hijau nasional,"</p>
          <p class="text-sm text-gray-600 mt-3 font-medium">- Ardiansyah Putra, Direktur Energi Baru dan Terbarukan ESDM</p>
        </div>

        <div class="grid md:grid-cols-2 gap-6">
          <div class="bg-white border border-gray-200 p-6 rounded-lg shadow-sm">
            <h3 class="font-bold text-gray-900 text-lg mb-3">Keunggulan PLTS Terapung</h3>
            <ul class="space-y-2 text-gray-700">
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Efisiensi panel meningkat 10-15%</span>
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Mengurangi penguapan air 70%</span>
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Tidak membutuhkan lahan tambahan</span>
              </li>
            </ul>
          </div>
          
          <div class="bg-white border border-gray-200 p-6 rounded-lg shadow-sm">
            <h3 class="font-bold text-gray-900 text-lg mb-3">Target Nasional</h3>
            <ul class="space-y-2 text-gray-700">
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Bauran energi terbarukan 31% pada 2030</span>
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Kapasitas PLTS 4.7 GW hingga 2030</span>
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Investasi Rp 200 triliun di sektor EBT</span>
              </li>
            </ul>
          </div>
        </div>

        <p class="text-gray-700 leading-relaxed">Kementerian Energi dan Sumber Daya Mineral (ESDM) menegaskan bahwa perluasan kapasitas PLTS terapung menjadi langkah strategis untuk mengurangi ketergantungan pada energi fosil. Selain efisien dalam pemanfaatan lahan, instalasi panel surya di permukaan air memberikan manfaat tambahan berupa pengurangan penguapan dan peningkatan efisiensi akibat suhu air yang lebih rendah.</p>
        
        <div class="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <h3 class="font-bold text-gray-900 text-lg mb-3">Tantangan dan Solusi</h3>
          <div class="space-y-3">
            <div class="flex items-start">
              <span class="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              <div>
                <span class="font-semibold text-gray-800">Investasi Awal Tinggi</span>
                <p class="text-gray-700 text-sm mt-1">Diatasi dengan skema KPBU dan investasi swasta</p>
              </div>
            </div>
            <div class="flex items-start">
              <span class="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              <div>
                <span class="font-semibold text-gray-800">Regulasi Perizinan</span>
                <p class="text-gray-700 text-sm mt-1">Penyederhanaan proses perizinan terintegrasi</p>
              </div>
            </div>
            <div class="flex items-start">
              <span class="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              <div>
                <span class="font-semibold text-gray-800">Jaringan Listrik</span>
                <p class="text-gray-700 text-sm mt-1">Penguatan smart grid dan sistem storage</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
    category: "Energi Terbarukan",
    author: "GreendMind Journal",
    date: "11 Januari 2024",
    readTime: "6 min read",
    tags: ["Energi Terbarukan", "PLTS Terapung", "Energi Bersih", "Transisi Energi"]
  },
  {
    id: 6,
    title: "Kualitas Udara Jakarta Memburuk, Kadar PM2.5 Lampaui Batas Aman WHO",
    excerpt: "Tingkat polusi udara di Jakarta mencapai level berbahaya dengan konsentrasi PM2.5 jauh melampaui standar kesehatan internasional.",
    content: `
      <div class="space-y-8">
        <p class="text-gray-700 leading-relaxed text-lg"><strong class="text-gray-900">JAKARTA</strong> - Kualitas udara Ibu Kota kembali menunjukkan tren mengkhawatirkan setelah konsentrasi partikel PM2.5 tercatat melebihi ambang batas aman yang direkomendasikan Organisasi Kesehatan Dunia (WHO). Data pemantauan udara terkini menunjukkan kadar PM2.5 mencapai 92 µg/m³, jauh di atas standar WHO sebesar 15 µg/m³.</p>
        
        <div class="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
          <p class="text-lg text-gray-700 italic">"Transportasi menjadi kontributor utama polusi di Jakarta. Perlu akselerasi menuju kendaraan rendah emisi disertai penguatan ruang terbuka hijau sebagai paru-paru kota,"</p>
          <p class="text-sm text-gray-600 mt-3 font-medium">- Dr. Nadia Wijaya, Pakar Lingkungan Universitas Nasional</p>
        </div>

        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h3 class="font-bold text-gray-900 text-lg mb-4">Sumber Polusi Udara Jakarta</h3>
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-gray-700">Emisi Kendaraan Bermotor</span>
              <span class="font-bold text-blue-600">70%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div class="bg-blue-600 h-2 rounded-full" style="width: 70%"></div>
            </div>
            
            <div class="flex items-center justify-between">
              <span class="text-gray-700">Aktivitas Industri</span>
              <span class="font-bold text-blue-600">20%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div class="bg-blue-600 h-2 rounded-full" style="width: 20%"></div>
            </div>
            
            <div class="flex items-center justify-between">
              <span class="text-gray-700">Lainnya (Konstruksi, Pembakaran)</span>
              <span class="font-bold text-blue-600">10%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div class="bg-blue-600 h-2 rounded-full" style="width: 10%"></div>
            </div>
          </div>
        </div>

        <div class="grid md:grid-cols-2 gap-6">
          <div class="bg-white border border-gray-200 p-6 rounded-lg shadow-sm">
            <h3 class="font-bold text-gray-900 text-lg mb-3">Dampak Kesehatan</h3>
            <ul class="space-y-2 text-gray-700">
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Gangguan pernapasan akut dan kronis</span>
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Peningkatan risiko penyakit kardiovaskular</span>
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Gangguan perkembangan paru-paru pada anak</span>
              </li>
            </ul>
          </div>
          
          <div class="bg-white border border-gray-200 p-6 rounded-lg shadow-sm">
            <h3 class="font-bold text-gray-900 text-lg mb-3">Langkah Penanggulangan</h3>
            <ul class="space-y-2 text-gray-700">
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Pengecekan emisi kendaraan massal</span>
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Pembatasan kendaraan berbahan bakar fosil</span>
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Penambahan ruang terbuka hijau</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="bg-blue-50 border border-blue-200 p-6 rounded-lg">
          <h3 class="font-bold text-blue-900 text-lg mb-3">Rekomendasi untuk Masyarakat</h3>
          <p class="text-gray-900 mb-3">Masyarakat diimbau untuk mengambil langkah-langkah pencegahan:</p>
          <ul class="space-y-2 text-gray-800">
            <li class="flex items-start">
              <span class="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
              <span>Gunakan masker N95/KN95 saat beraktivitas luar</span>
            </li>
            <li class="flex items-start">
              <span class="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
              <span>Batasi aktivitas fisik intensitas tinggi di luar ruangan</span>
            </li>
            <li class="flex items-start">
              <span class="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
              <span>Gunakan air purifier di dalam ruangan</span>
            </li>
            <li class="flex items-start">
              <span class="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
              <span>Pantau indeks kualitas udara melalui aplikasi resmi</span>
            </li>
          </ul>
        </div>
      </div>
    `,
    category: "Polusi",
    author: "GreendMind Journal",
    date: "10 Januari 2024",
    readTime: "5 min read",
    tags: ["Polusi Udara", "Kualitas Udara", "PM2.5", "Kesehatan Lingkungan"]
  }
]

export default function DetailBeritaPage() {
  const params = useParams()
  const [berita, setBerita] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params?.id) {
      const id = parseInt(params.id as string)
      const foundBerita = BERITA_DATA.find(item => item.id === id)
      setBerita(foundBerita)
    }
    setLoading(false)
  }, [params])

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Memuat berita...</p>
        </div>
      </div>
    )
  }

  if (!berita) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="text-6xl text-gray-300 mb-4">📰</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Berita Tidak Ditemukan</h1>
          <p className="text-gray-600 mb-6">Maaf, berita yang Anda cari tidak dapat ditemukan.</p>
          <Link 
            href="/berita" 
            className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
          >
            Kembali ke Berita
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <main className="container mx-auto px-6 py-2">
        <div className="max-w-4xl mx-auto">
          <Link 
            href="/berita"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium mb-8 transition-colors"
          >
            <span className="mr-2">←</span>
            Kembali ke Semua Berita
          </Link>

         
          <article className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="relative h-96 bg-gradient-to-br from-gray-900 to-gray-700">
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-blue-900 to-blue-500 bg-opacity-40"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center px-4 py-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-full text-sm font-medium mb-4">
                    {berita.category}
                  </div>
                  <h1 className="text-4xl font-bold leading-tight mb-4">
                    {berita.title}
                  </h1>
                  <p className="text-xl text-gray-200 leading-relaxed">
                    {berita.excerpt}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-b border-gray-200">
              <div className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex items-center space-x-6 text-gray-600">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                        <span className="text-green-600 font-medium text-sm">GM</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{berita.author}</p>
                        <p className="text-sm text-gray-500">Reporter</p>
                      </div>
                    </div>
                    <div className="h-4 w-px bg-gray-300"></div>
                    <div>
                      <p className="font-medium text-gray-900">{berita.date}</p>
                      <p className="text-sm text-gray-500">Dipublikasikan</p>
                    </div>
                    <div className="h-4 w-px bg-gray-300"></div>
                    <div>
                      <p className="font-medium text-gray-900">{berita.readTime}</p>
                      <p className="text-sm text-gray-500">Waktu baca</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8">
              <div className="prose prose-lg max-w-none">
                <div 
                  className="text-gray-700 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: berita.content }}
                />
              </div>

              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Topik Terkait</h3>
                <div className="flex flex-wrap gap-3">
                  {berita.tags.map((tag, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors cursor-pointer"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      </main>
    </div>
  )
}