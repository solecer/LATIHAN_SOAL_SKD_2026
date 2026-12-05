/* Materi & Trik SKD — disusun dari pola TO1-TO14, bank latihan, dan analisis Al-Faiz.
   Disesuaikan dengan kondisi CAT BKN: soal di layar tidak bisa dicoret, kertas buram dari panitia dipakai seperlunya. */
window.LATIHAN_MATERI = {

 strategi: {
  judul: "Strategi 100 Menit di CAT",
  ringkas: "Urutan kerja: TKP → TWK → TIU. Amankan ambang TKP dulu, lalu TWK, sisakan waktu terbesar untuk TIU.",
  bagian: [
   { h: "Urutan dan jatah waktu", isi: [
     "Menit 0–25: TKP (45 soal, ±33 detik per soal). Di CAT, pakai navigasi nomor untuk langsung melompat ke nomor TKP. Pastikan letak nomornya saat simulasi resmi.",
     "Menit 25–43: TWK (30 soal, ±35 detik per soal).",
     "Menit 43–93: TIU (35 soal, ±85 detik per soal). Kerjakan yang cepat dulu: silogisme, deret, berhitung, figural. Soal cerita dan analitis yang panjang belakangan.",
     "Menit 93–100: tinjau nomor yang dicatat di kertas buram dan pastikan TIDAK ADA soal yang kosong."
   ]},
   { h: "Kenapa TKP dulu", isi: [
     "Ambang TKP 166 dari 225 (rata-rata ±3,7 per soal) paling sering menggagalkan peserta, padahal TKP tidak butuh hitungan. Mengerjakannya saat pikiran masih segar membuat pilihan skor 5 lebih jernih.",
     "TKP dan TWK selesai cepat sehingga rasa percaya diri naik sebelum masuk TIU."
   ]},
   { h: "Aturan lewati soal", isi: [
     "TKP lebih dari 40 detik: pilih opsi yang paling menyelesaikan masalah, lanjut.",
     "TWK lebih dari 60 detik: pilih jawaban terbaik, catat nomornya, lanjut.",
     "TIU lebih dari 90 detik: isi jawaban perkiraan terbaik, catat nomornya di kertas buram, lanjut. Kembali hanya jika waktu tersisa.",
     "Jawaban TWK dan TIU yang salah bernilai 0, sama dengan kosong. Jadi jangan pernah membiarkan soal kosong."
   ]},
   { h: "Target aman (bukan sekadar ambang)", isi: [
     "TWK: ambang 65 (13 benar). Targetkan minimal 16 benar (80).",
     "TIU: ambang 80 (16 benar). Targetkan minimal 20 benar (100).",
     "TKP: ambang 166. Targetkan minimal 180 (rata-rata 4).",
     "Ketiga ambang harus lolos semuanya. Nilai tinggi di satu subtes tidak menutup subtes lain yang di bawah ambang."
   ]}
  ]
 },

 coretan: {
  judul: "Aturan Coretan di CAT",
  ringkas: "Soal di layar tidak bisa dicoret. Kertas buram dari panitia hanya untuk angka kunci, tidak untuk menyalin soal.",
  bagian: [
   { h: "Kondisi sebenarnya", isi: [
     "Peserta umumnya dilarang membawa kalkulator, gawai, dan jam tangan. Kertas coretan disediakan panitia. Soal alat tulis, ada lokasi yang menyediakannya dan ada yang meminta peserta membawa pensil kayu, jadi baca pengumuman lokasi tesmu.",
     "Satu-satunya penunjuk waktu adalah timer di layar CAT. Biasakan melirik timer setiap selesai satu bagian.",
     "Kertas buram dikumpulkan kembali. Jangan menulis rumus atau catatan sebelum tes dimulai."
   ]},
   { h: "Tiga tingkat coretan", isi: [
     "🧠 TANPA CORETAN: TWK, TKP, silogisme, penalaran induktif, figural, sebagian besar kecukupan data, deret sederhana. Mencoret di sini justru membuang waktu.",
     "✏️ CORETAN KILAT (maksimal 3 baris, ±20 detik): soal cerita, berhitung bertingkat, deret bertingkat. Tulis hanya angka dan satuan dengan singkatan.",
     "📋 TABEL KECIL WAJIB: analitis penjadwalan, posisi duduk, siapa jujur siapa bohong. Membaca ulang syarat berkali-kali jauh lebih lambat daripada tabel 5×5 yang ditulis sekali."
   ]},
   { h: "Cara menulis cepat", isi: [
     "Pakai singkatan: ‘A 6j’, ‘B 3j’, ‘v1 40’, ‘jrk 150’, ‘? jam’. Jangan menulis kalimat.",
     "Bagi kertas menjadi kotak-kotak kecil bernomor soal, supaya bisa dilihat lagi saat meninjau.",
     "Catat nomor soal yang dilewati di pojok kertas, misalnya ‘↺ 38, 47, 52’."
   ]},
   { h: "Latihan di rumah agar siap", isi: [
     "Kerjakan latihan di situs ini tanpa kalkulator dan hanya dengan selembar kertas kecil.",
     "Jika sebuah soal membuatmu menulis lebih dari 3 baris, berarti ada trik yang belum kamu pakai. Buka kartu trik materinya."
   ]}
  ]
 },

 cerita: {
  judul: "Soal Cerita: Metode Baca Sekali",
  langkah: [
   "Baca KALIMAT TANYA di akhir soal lebih dulu (3 detik). Kamu jadi tahu angka apa yang dicari, sehingga cerita tidak perlu dibaca berulang.",
   "Baca cerita SEKALI saja sambil menulis angka kunci dengan singkatan di kertas buram.",
   "Cocokkan dengan salah satu POLA di bawah. Hampir semua soal cerita SKD adalah salah satu pola ini.",
   "Sebelum menghitung penuh, CEK OPSI: angka satuan, ganjil-genap, kelipatan, atau masukkan opsi ke soal (mulai dari opsi tengah).",
   "Lewat 90 detik? Isi jawaban terbaik, catat nomornya, lanjut."
  ],
  cekOpsi: [
   "Angka satuan: 37 × 48 pasti berakhiran 6 (7 × 8 = 56). Coret opsi yang tidak berakhiran 6.",
   "Kelipatan: jumlah angka habis dibagi 3 berarti bilangannya habis dibagi 3; untuk 9 juga sama.",
   "Masukkan opsi: untuk soal ‘berapa harga awal’, ‘berapa umur’, atau ‘berapa banyak’, coba opsi tengah. Jika terlalu besar, langsung pindah ke opsi yang lebih kecil.",
   "Perkiraan: 19,8% × 4.012 ≈ 20% × 4.000 = 800. Pilih opsi yang paling dekat."
  ],
  pola: [
   { k: "‘bersama-sama menyelesaikan’ (dua orang)", r: "waktu = (a × b) : (a + b)", c: "6 jam dan 3 jam → 18 : 9 = 2 jam." },
   { k: "kerja bersama tiga orang / ada yang berhenti", r: "anggap pekerjaan total = KPK waktu, lalu hitung bagian per jam", c: "A 10 hari, B 15 hari: total 30 bagian, A 3/hari, B 2/hari." },
   { k: "pekerja dan hari (berbanding terbalik)", r: "pekerja₁ × hari₁ = pekerja₂ × hari₂", c: "12 orang 10 hari = 8 orang 15 hari." },
   { k: "‘berpapasan’ / berangkat dari dua arah", r: "waktu = jarak : (v₁ + v₂)", c: "150 km, 40 dan 35 km/jam → 150 : 75 = 2 jam." },
   { k: "‘menyusul’ / searah", r: "waktu = jarak awal : (v₁ − v₂)", c: "selisih 10 km, 60 dan 40 km/jam → 0,5 jam." },
   { k: "kecepatan rata-rata pergi-pulang (jarak sama)", r: "2 × v₁ × v₂ : (v₁ + v₂), BUKAN rata-rata biasa", c: "60 dan 40 km/jam → 4.800 : 100 = 48 km/jam." },
   { k: "untung / rugi", r: "harga beli = harga jual : (1 + untung%)", c: "dijual 120.000 untung 20% → beli 100.000." },
   { k: "diskon berantai / naik lalu turun", r: "KALIKAN faktornya, jangan dijumlahkan", c: "diskon 20% lalu 10% → 0,8 × 0,9 = 0,72 (total 28%)." },
   { k: "rata-rata gabungan", r: "total semua nilai : total orang", c: "20 anak rata 70, 30 anak rata 80 → (1.400 + 2.400) : 50 = 76." },
   { k: "perbandingan yang berubah", r: "pegang besaran yang TETAP sebagai jangkar", c: "uang A tetap, B ditambah → hitung dari bagian A." },
   { k: "umur", r: "SELISIH umur selalu tetap", c: "ayah−anak = 25 tahun sekarang dan selamanya." },
   { k: "bunga tunggal", r: "bunga = modal × persen × tahun (bulan : 12)", c: "1 juta, 12% setahun, 9 bulan → 90.000." },
   { k: "campuran / larutan", r: "zat yang tidak berubah (garam/gula) jumlahnya TETAP", c: "air diuapkan → garamnya tetap, persennya naik." },
   { k: "persediaan cukup berapa hari", r: "jatah total = orang × hari; tetap jumlahnya", c: "40 orang 15 hari = 600 jatah; 50 orang → 12 hari." },
   { k: "memilih dengan jabatan (ketua, sekretaris…)", r: "urutan penting → permutasi n × (n−1) × …", c: "3 jabatan dari 7 orang → 7 × 6 × 5 = 210." },
   { k: "memilih tim / ‘sekaligus’", r: "urutan tidak penting → kombinasi", c: "2 dari 6 → 6 × 5 : 2 = 15." },
   { k: "dua kelompok yang beririsan", r: "gabungan = A + B − irisan", c: "suka teh 20, kopi 15, keduanya 5 → 30 orang." }
  ]
 },

 umum: {
  twk: {
   judul: "Cara Cepat Mengerjakan TWK",
   coretan: "kepala",
   inti: [
    "TWK sekarang hampir seluruhnya soal kasus dan makna, bukan hafalan tanggal. Yang diuji: nilai apa yang tepat, pasal mana yang paling khusus, dan arti sebuah peristiwa.",
    "Lima materi: nasionalisme, integritas, bela negara, empat konsensus kebangsaan, bahasa Indonesia."
   ],
   trik: [
    "Baca KALIMAT TANYA dulu, lalu cari kata kunci di soal yang cocok dengan kata kunci di opsi.",
    "Soal kasus: pilih opsi yang taat aturan + tetap memberi solusi. Coret opsi yang pasif, melanggar, atau berlebihan.",
    "Soal pernyataan bernomor: tentukan dulu SATU nomor yang jelas salah, lalu coret semua opsi yang memuatnya. Biasanya tersisa 1–2 opsi.",
    "Soal pasal: pilih pasal yang PALING KHUSUS menyebut kata kunci kasus. Opsi lain biasanya pasal yang benar isinya tetapi lebih umum.",
    "Soal KECUALI / BUKAN: tandai di kepala bahwa yang dicari adalah yang salah, lalu cari satu-satunya yang berbeda arah."
   ],
   jebakan: [
    "Opsi yang terdengar sangat nasionalis tetapi berlebihan (menolak semua yang asing, merendahkan bangsa lain).",
    "Opsi yang benar secara umum tetapi bukan inti kasus.",
    "Kata mutlak: ‘semua’, ‘pasti’, ‘satu-satunya’, ‘tidak pernah’ sering menandai opsi yang salah."
   ]
  },
  tiu: {
   judul: "Cara Cepat Mengerjakan TIU",
   coretan: "kilat",
   inti: [
    "TIU berisi verbal (silogisme, penalaran induktif, analitis), numerik (berhitung, deret, perbandingan kuantitatif, soal cerita), dan figural (serial, analogi, matriks).",
    "Nilai per soal sama (5), jadi soal mudah dan soal sulit berharga sama. Ambil yang cepat dulu."
   ],
   trik: [
    "Urutan di dalam TIU: silogisme dan deret → berhitung → figural → induktif → kecukupan data → soal cerita → analitis.",
    "Sebelum menghitung, LIHAT OPSI. Banyak soal selesai dengan perkiraan, angka satuan, atau mencoret opsi yang mustahil.",
    "Jangan mencoret soal yang bisa diselesaikan di kepala (lihat label 🧠 di tiap kartu materi).",
    "Batas 90 detik. Lewat dari itu, isi perkiraan terbaik dan catat nomornya."
   ],
   jebakan: [
    "Opsi hasil langkah setengah jalan (misalnya baru menghitung bagian pertama).",
    "Rata-rata kecepatan dan persen berantai yang dijumlahkan, padahal harus dihitung khusus.",
    "Soal figural dengan opsi bayangan cermin dari jawaban yang benar."
   ]
  },
  tkp: {
   judul: "Cara Cepat Mengerjakan TKP: Skor 5 dalam 20 Detik",
   coretan: "kepala",
   inti: [
    "Setiap opsi bernilai 1–5, tidak ada yang 0. Ambang 166 berarti rata-rata 3,7, jadi target utama adalah konsisten di skor 4–5.",
    "Pola nilai: 5 = menyelesaikan akar masalah sekaligus mencegah terulang; 4 = tepat tetapi sebagian; 3 = umum atau sepihak; 2 = hanya meredam atau memindahkan tugas; 1 = pasif, menghindar, atau melanggar."
   ],
   trik: [
    "Langkah 1 (5 detik): coret opsi yang pasif, menunggu, menghindar, menyalahkan orang lain, atau melanggar aturan. Itu skor 1–2.",
    "Langkah 2 (10 detik): dari sisanya, pilih yang menyelesaikan masalah ORANG DI DEPAN ANDA saat itu juga.",
    "Langkah 3 (5 detik): jika masih ada dua kandidat, pilih yang JUGA mencegah masalah terulang atau melibatkan pihak yang tepat.",
    "Bukan opsi terpanjang yang pasti benar. Opsi skor 5 sering justru ringkas tetapi lengkap.",
    "Sudut pandang: Anda adalah ASN yang profesional, ramah, taat aturan, dan bertindak, bukan menunggu."
   ],
   jebakan: [
    "Opsi yang sopan tetapi pasif (‘menunggu arahan’, ‘menyerahkan kepada atasan’).",
    "Opsi yang tegas tetapi berlebihan (memarahi di depan umum, main hakim sendiri, langsung melapor tanpa dialog untuk masalah ringan).",
    "Opsi yang menolong satu orang tetapi melanggar keadilan bagi orang lain (mendahulukan kenalan, menyerobot antrean)."
   ]
  }
 },

 kartu: {
  "twk-nasionalisme": {
   coretan: "kepala",
   inti: [
    "Nasionalisme Pancasila: cinta tanah air yang terbuka, menghargai bangsa lain, dan diwujudkan lewat tindakan nyata.",
    "Bedakan: chauvinisme (merasa bangsa sendiri paling unggul dan merendahkan bangsa lain), etnosentrisme/primordialisme (mengunggulkan suku atau daerah sendiri), xenosentrisme (menganggap yang asing selalu lebih baik), kosmopolitanisme (merasa warga dunia, ikatan bangsa melemah).",
    "Soal sejarah menanyakan MAKNA peristiwa (persatuan, rela berkorban, diplomasi), bukan sekadar tanggal."
   ],
   trik: [
    "Kata ‘merendahkan’ atau ‘paling unggul’ → chauvinisme/etnosentrisme, pasti bukan sikap yang tepat.",
    "Soal kasus: pilih tindakan yang mengutamakan kepentingan bangsa tetapi tetap rasional dan terbuka.",
    "Soal makna peristiwa: tanyakan ‘apa yang diperjuangkan dan dengan cara apa?’. Diplomasi → perjuangan tanpa senjata; pertempuran → rela berkorban; kongres pemuda → persatuan."
   ],
   jebakan: [
    "Opsi ‘menolak semua produk/budaya asing’: terdengar nasionalis, tetapi sempit.",
    "Opsi yang menyerahkan urusan kepada pemerintah saja: pasif."
   ],
   contoh: { s: "Seorang pemilik toko menolak menjual barang impor dan menyebut pembeli barang impor ‘tidak cinta tanah air’. Sikap ini menunjukkan ...", l: [
    "Kata kunci: menghakimi orang lain karena pilihannya.",
    "Mencintai produk dalam negeri itu baik, tetapi merendahkan pilihan orang lain adalah nasionalisme sempit.",
    "Jawaban: nasionalisme sempit (berlebihan), bukan nasionalisme Pancasila."
   ]}
  },
  "twk-integritas": {
   coretan: "kepala",
   inti: [
    "Integritas = pikiran, perkataan, sikap, dan tindakan selaras; jujur walaupun tidak diawasi; konsisten; teguh.",
    "Gratifikasi: pemberian yang berhubungan dengan jabatan. Tolak; bila terpaksa diterima, laporkan ke KPK paling lambat 30 hari kerja.",
    "Pasal UU Tipikor yang sering muncul: 2–3 merugikan keuangan negara, 5 suap, 8 penggelapan dalam jabatan, 9 memalsu buku untuk pemeriksaan, 12 huruf e pemerasan, 12B gratifikasi, 13 pemberi hadiah karena jabatan.",
    "KKN (UU 28/1999): korupsi merugikan negara, kolusi = permufakatan curang, nepotisme = menguntungkan keluarga/kroni."
   ],
   trik: [
    "Rumus skor tertinggi: TOLAK dengan sopan + JELASKAN aturannya + beri JALAN KELUAR yang sah atau LAPOR.",
    "Alasan ‘nanti diganti’, ‘sekali saja’, ‘untuk kegiatan baik’, ‘semua orang juga begitu’ adalah pembenaran. Opsi yang menerimanya pasti salah.",
    "Kata ‘walaupun tidak diawasi’ → inti integritas.",
    "Opsi ‘setengah jujur’ (sebagian saja, jalan tengah 75%) tetap salah."
   ],
   jebakan: [
    "Opsi menolak tetapi diam-diam, padahal ada praktik yang merugikan orang lain (seharusnya dilaporkan).",
    "Opsi menerima hadiah ‘lalu dibagikan ke rekan’: tetap menerima gratifikasi."
   ],
   contoh: { s: "Setelah urusannya selesai, pemohon menitipkan amplop ‘uang lelah’ di meja Anda lalu pergi. Sikap terbaik?", l: [
    "Pemberian itu berkaitan dengan layanan, jadi termasuk gratifikasi.",
    "Kembalikan bila memungkinkan; bila tidak, laporkan sesuai ketentuan gratifikasi (paling lambat 30 hari kerja).",
    "Opsi ‘disumbangkan’ atau ‘dibagi rekan’ tetap salah karena pemberiannya tetap diterima."
   ]}
  },
  "twk-bela-negara": {
   coretan: "kepala",
   inti: [
    "Bela negara tidak hanya angkat senjata (fisik), tetapi juga nonfisik: bekerja jujur sesuai profesi, menjaga lingkungan, melawan hoaks, membayar pajak.",
    "Ancaman militer (Buku Putih Pertahanan): agresi, pelanggaran wilayah, pemberontakan bersenjata, sabotase, spionase, teror bersenjata, ancaman keamanan laut-udara, konflik komunal.",
    "Ancaman nonmiliter berdimensi ideologi, politik, ekonomi, sosial budaya, teknologi informasi, dan keselamatan umum.",
    "Komponen (UU 23/2019): Utama = TNI; Cadangan = memperbesar dan memperkuat Komponen Utama; Pendukung = meningkatkan kekuatan keduanya.",
    "Ketahanan nasional: kondisi DINAMIS; sifat manunggal, mawas ke dalam, kewibawaan, berubah menurut waktu, tidak bergantung pihak lain."
   ],
   trik: [
    "Tentukan dimensi ancaman dari SASARAN yang rusak, bukan dari medianya. Nilai/karakter rusak → sosial budaya; pemilu/kebijakan → politik; harga/pasokan → ekonomi.",
    "Bersenjata atau melanggar wilayah → ancaman militer. Jebakan: konflik komunal dan teror bersenjata termasuk MILITER.",
    "Soal tokoh pejuang: cari kata kerjanya. Menolak tunduk → setia/teguh; ikut berjuang walau sakit → pantang menyerah; menyumbang harta → rela berkorban."
   ],
   jebakan: [
    "Bela negara dianggap hanya tugas TNI.",
    "Opsi main hakim sendiri saat menghadapi ancaman (yang benar: lapor ke aparat)."
   ],
   contoh: { s: "Peretasan sistem perbankan nasional termasuk ancaman ...", l: [
    "Tidak memakai senjata dan bukan pelanggaran wilayah → nonmiliter.",
    "Terjadi lewat sistem dan jaringan → dimensi teknologi informasi.",
    "Jawaban: ancaman nonmiliter dimensi teknologi informasi."
   ]}
  },
  "twk-konsensus": {
   coretan: "kepala",
   inti: [
    "Empat konsensus: Pancasila, UUD NRI 1945, NKRI, Bhinneka Tunggal Ika.",
    "Kata kunci sila: 1 kebebasan beribadah dan saling menghormati; 2 persamaan derajat, membela kebenaran; 3 kepentingan bangsa di atas golongan; 4 musyawarah, tidak memaksakan kehendak, menjalankan hasil musyawarah; 5 adil sesuai kemampuan, menghargai karya orang lain.",
    "Pasal yang sering keluar: 1(3) negara hukum; 18(6) perda; 18A(1) hubungan pusat-daerah; 22E(1) asas pemilu; 23A pajak dengan UU; 24(1) kehakiman merdeka; 27(1) sama di depan hukum; 28B(2) anak; 28D(3) kesempatan dalam pemerintahan; 28E(3) berserikat; 28H(1) lingkungan sehat; 28I(4) HAM tanggung jawab negara; 28J(1) kewajiban hormati HAM; 31(2) wajib pendidikan dasar; 31(4) anggaran pendidikan 20%; 33(1)-(4) ekonomi; 34(1) fakir miskin dan anak terlantar.",
    "NKRI: desentralisasi = diserahkan ke daerah otonom; dekonsentrasi = dilimpahkan ke wakil pusat; tugas pembantuan = ditugaskan. Bhinneka Tunggal Ika dari Kakawin Sutasoma (Mpu Tantular)."
   ],
   trik: [
    "Pilih pasal yang PALING KHUSUS menyebut kata kunci kasus (anak → 28B(2); lingkungan → 28H(1); perda → 18(6)).",
    "Kasus sila: cari KATA KERJA tokoh (menolong tanpa membeda-bedakan → sila 2; mengalah demi persatuan → sila 3; menjalankan hasil rapat → sila 4).",
    "Prinsip Bhinneka Tunggal Ika: common denominator (titik temu), tidak sektarian/enklusif, tidak formalistis (bukan sekadar seremoni), konvergen."
   ],
   jebakan: [
    "Opsi pasal yang isinya benar tetapi lebih umum dari kasus.",
    "Menganggap adil = sama rata (sila 5 justru sesuai kemampuan dan kebutuhan)."
   ],
   contoh: { s: "Warga di sekitar pabrik menuntut pemerintah bertindak karena sumurnya tercemar limbah. Dasar tuntutan dalam UUD adalah ...", l: [
    "Kata kunci: lingkungan.",
    "Pasal yang secara tegas menyebut lingkungan hidup baik dan sehat: 28H ayat (1).",
    "Coret pasal hak lain yang benar tetapi tidak menyebut lingkungan."
   ]}
  },
  "twk-bahasa": {
   coretan: "kepala",
   inti: [
    "Dua jenis soal: membaca (ide pokok, simpulan, tersirat, tujuan penulis, sikap penulis, judul, kalimat utama) dan kebahasaan (kata baku, ejaan, kalimat efektif, konjungsi).",
    "Kata baku yang sering keluar: ijazah, kuitansi, silakan, jadwal, apotek, risiko, hakikat, frekuensi, objek, sistem, antrean, persentase, konkret, efektif, standardisasi, kualitas, praktik, analisis, napas, nasihat, teoretis.",
    "Kalimat efektif: subjek tidak boleh diawali ‘bagi/kepada/untuk/di’; tidak boros (‘para pegawai-pegawai’, ‘membahas tentang’); subjek anak kalimat = subjek induk kalimat."
   ],
   trik: [
    "Teks panjang di layar: baca PERTANYAAN dulu, lalu baca kalimat PERTAMA dan TERAKHIR tiap paragraf. Ide pokok dan simpulan hampir selalu di sana.",
    "Soal ‘TIDAK sesuai teks’: cari opsi yang mengubah TAKARAN (beberapa → seluruh, membatasi → melarang, berisiko → sudah).",
    "Tujuan atau sikap penulis: lihat kalimat setelah ‘namun’ dan kalimat saran (‘sebaiknya’, ‘sudah saatnya’).",
    "Kata baku: bandingkan opsi kata per kata. Kata yang berbeda antaropsi adalah kata yang diuji.",
    "Kata dasar huruf awal k, p, t, s diikuti vokal → luluh: memengaruhi, menyukseskan, menerjemahkan."
   ],
   jebakan: [
    "Opsi ide pokok yang hanya rincian satu kalimat.",
    "Simpulan yang berlebihan atau menambah informasi di luar teks."
   ],
   contoh: { s: "Teks: ‘Beberapa sekolah membatasi penjualan minuman manis di kantin.’ Opsi: ‘Seluruh sekolah telah melarang minuman manis.’ Sesuai atau tidak?", l: [
    "Bandingkan takarannya: beberapa ≠ seluruh, membatasi ≠ melarang.",
    "Dua perubahan takaran → TIDAK sesuai.",
    "Tidak perlu membaca ulang seluruh teks; cukup cocokkan kata takaran."
   ]}
  },

  "tiu-silogisme": {
   coretan: "kepala",
   inti: [
    "Sah: modus ponens (p→q, p ∴ q), modus tollens (p→q, bukan q ∴ bukan p), rantai (p→q, q→r ∴ p→r), disjungtif (p atau q, bukan p ∴ q).",
    "TIDAK sah: membenarkan akibat (p→q, q ∴ p) dan menyangkal sebab (p→q, bukan p ∴ bukan q).",
    "Setara: p→q = bukan q → bukan p = bukan p atau q. ‘p hanya jika q’ = p→q.",
    "Ingkaran: bukan (p→q) = p dan bukan q; bukan ‘semua’ = ‘ada yang tidak’; bukan (p dan q) = bukan p atau bukan q."
   ],
   trik: [
    "Ubah kalimat menjadi huruf di kepala (H = hujan, L = licin). Jangan menyalin kalimat ke kertas.",
    "Tiga premis atau lebih: tulis rantai satu baris saja, misalnya ‘A→B→C, ¬C’. Itu satu-satunya coretan yang perlu.",
    "Kuantor: ‘sebagian’ tidak bisa menjadi jembatan. Jika premis kedua berbunyi ‘sebagian’, simpulannya paling kuat juga ‘sebagian’.",
    "Untuk mencari opsi yang ‘pasti salah’, cari opsi yang bertentangan langsung dengan simpulan sah."
   ],
   jebakan: [
    "Opsi yang membalik arah implikasi (q→p).",
    "Opsi yang terdengar masuk akal secara umum, tetapi tidak berasal dari premis."
   ],
   contoh: { s: "Jika rapat dibatalkan, laporan dikirim lewat surel. Laporan tidak dikirim lewat surel. Simpulan?", l: [
    "Bentuk: R→S, bukan S.",
    "Modus tollens: bukan R.",
    "Jawaban: rapat tidak dibatalkan (5 detik, tanpa coretan)."
   ]}
  },
  "tiu-induktif": {
   coretan: "kepala",
   inti: [
    "Bentuk soal: analogi kata/kalimat, generalisasi, memperkuat/melemahkan simpulan, penjelasan paling mungkin, perkiraan tren.",
    "Analogi diuji dengan KALIMAT PENGHUBUNG yang sama untuk dua pasangan."
   ],
   trik: [
    "Analogi: buat kalimat penghubung yang spesifik (‘X menghasilkan Y sebagai karyanya’), lalu uji ke opsi. Jika dua opsi lolos, buat kalimatnya lebih spesifik.",
    "Memperkuat: cari PEMBANDING (kelompok yang tidak mendapat perlakuan dan hasilnya berbeda) atau bukti sebab langsung.",
    "Melemahkan: cari SEBAB LAIN yang terjadi bersamaan, atau data yang menunjukkan akibat tidak terjadi.",
    "Penjelasan paling mungkin (paradoks): cari faktor yang tumbuh lebih cepat atau kondisi yang berbeda pada kasus yang hasilnya berbeda.",
    "Tren: hitung selisih atau rasio dua langkah terakhir saja, lalu lanjutkan."
   ],
   jebakan: [
    "Opsi yang setopik tetapi tidak menyentuh hubungan sebab-akibat.",
    "Analogi yang arahnya terbalik (tahap dewasa → tahap muda)."
   ],
   contoh: { s: "Setelah posyandu memakai jadwal digital, cakupan imunisasi naik. Pernyataan yang paling memperkuat?", l: [
    "Simpulan: jadwal digital → imunisasi naik.",
    "Penguat terbaik: posyandu serupa tanpa jadwal digital tidak mengalami kenaikan.",
    "Opsi lain biasanya hanya informasi tambahan atau justru sebab lain (melemahkan)."
   ]}
  },
  "tiu-analitis": {
   coretan: "tabel",
   inti: [
    "Jenis: urutan/jadwal, posisi duduk (berjajar dan melingkar), pasangan atribut (orang–kota–hari), tim bersyarat, jujur–bohong, biaya minimum.",
    "Pertanyaan ‘pasti benar’ hanya benar jika berlaku di SEMUA susunan sah; ‘mungkin benar’ cukup di satu susunan."
   ],
   trik: [
    "Tulis tabel kecil sekali saja (posisi 1–5 di atas, inisial di bawah). Jangan membaca ulang syarat berulang-ulang.",
    "Mulai dari syarat yang PALING MENGIKAT (posisi pasti, ‘tepat setelah’, ‘di ujung’).",
    "Jika harus bercabang, maksimal 2 kasus. Lebih dari itu, beralih ke UJI OPSI: masukkan tiap opsi dan coret yang melanggar syarat.",
    "Melingkar 6 kursi: berhadapan = selisih 3. Melingkar 8 kursi: berhadapan = selisih 4.",
    "Jujur–bohong: anggap tiap orang pelakunya satu per satu, hitung berapa pernyataan yang benar."
   ],
   jebakan: [
    "Memilih opsi yang benar di satu susunan untuk pertanyaan ‘pasti’.",
    "Lupa syarat negatif (‘tidak bersebelahan’, ‘bukan di hari Senin’)."
   ],
   contoh: { s: "A, B, C, D duduk berjajar di kursi 1–4. A di salah satu ujung, B tepat di kanan C, D tidak bersebelahan dengan A. Pasti benar?", l: [
    "Tabel: 1 2 3 4.",
    "A di 1: D tidak di 2 → D di 4, maka C2 B3 → A C B D.",
    "A di 4: D tidak di 3 → D di 1, maka C2 B3 → D C B A.",
    "Di kedua susunan C selalu di kursi 2 dan B di kursi 3. Itulah yang PASTI."
   ]}
  },
  "tiu-berhitung": {
   coretan: "kilat",
   inti: [
    "Hafalkan pecahan–desimal: 1/8 = 0,125; 3/8 = 0,375; 5/8 = 0,625; 7/8 = 0,875; 1/6 ≈ 0,167; 1/3 ≈ 0,333; 1/4 = 0,25; 3/4 = 0,75.",
    "Hafalkan kuadrat 11–25 dan pangkat kecil: 2¹⁰ = 1.024; 3⁵ = 243; 5⁴ = 625; 7³ = 343."
   ],
   trik: [
    "× 5 = × 10 : 2; × 25 = × 100 : 4; × 125 = × 1.000 : 8.",
    "Persen bisa ditukar: 8% dari 25 = 25% dari 8 = 2.",
    "Sederhanakan dulu sebelum mengalikan: 125 × 36 : 45 → 36/45 = 4/5 → 125 × 4/5 = 100.",
    "Selisih kuadrat: 53² − 47² = (53 − 47)(53 + 47) = 600. 99 × 101 = 100² − 1.",
    "Pembagian dengan desimal: : 0,25 = × 4; : 0,125 = × 8; : 0,2 = × 5.",
    "Pembagian dan perkalian sederajat dikerjakan dari KIRI."
   ],
   jebakan: [
    "Opsi hasil perkalian yang dikerjakan lebih dulu dari pembagian.",
    "Salah meletakkan koma: hitung angkanya tanpa koma, lalu pasang koma di akhir."
   ],
   contoh: { s: "48 × 25 = ...", l: [
    "× 25 = × 100 : 4.",
    "4.800 : 4 = 1.200.",
    "Selesai di kepala, tanpa mencoret."
   ]}
  },
  "tiu-deret": {
   coretan: "kilat",
   inti: [
    "Urutan cek: (1) selisih, (2) selisih dari selisih, (3) rasio/kali, (4) dua deret berselang (suku ganjil dan genap), (5) operasi bergantian, (6) pola posisi n (n², n³, n(n+1)), (7) jumlah dua suku sebelumnya.",
    "Huruf = angka: hafalkan E5, J10, O15, T20, Y25."
   ],
   trik: [
    "Tulis selisih kecil-kecil di bawah deret di kertas buram (coretan kilat, satu baris).",
    "Deret naik-turun → hampir pasti dua operasi bergantian atau dua deret berselang.",
    "Deret tumbuh sangat cepat → coba kali atau pangkat; tumbuh pelan → coba selisih.",
    "Jika suku terakhir diketahui (suku hilang di tengah), pakai suku terakhir untuk MENGECEK jawaban."
   ],
   jebakan: [
    "Pola yang cocok hanya di awal deret. Selalu uji ke seluruh suku.",
    "Opsi hasil melanjutkan operasi yang salah giliran."
   ],
   contoh: { s: "2, 5, 10, 17, 26, ...", l: [
    "Selisih: 3, 5, 7, 9 (naik 2).",
    "Selisih berikutnya 11 → 26 + 11 = 37.",
    "Cek cepat: polanya n² + 1 (6² + 1 = 37)."
   ]}
  },
  "tiu-kuantitatif": {
   coretan: "kepala",
   inti: [
    "Kecukupan data: (A) pernyataan 1 saja cukup, (B) 2 saja cukup, (C) harus bersama, (D) masing-masing cukup, (E) bersama pun tidak cukup.",
    "Yang dinilai CUKUP atau TIDAK, bukan hasil akhirnya. Cukup = menghasilkan SATU jawaban pasti."
   ],
   trik: [
    "Jangan menghitung sampai selesai. Cukup pastikan apakah persamaan/datanya bisa menghasilkan satu nilai.",
    "Urutan: uji (1) sendiri → uji (2) sendiri → baru gabungkan. Jika (1) cukup dan (2) cukup → D.",
    "Uji bilangan istimewa: 0, negatif, pecahan, dan nilai yang sama. ‘x² = 9’ tidak cukup karena x bisa 3 atau −3.",
    "Dua persamaan yang sebenarnya kelipatan (2p + q dan 4p + 2q) dihitung sebagai SATU persamaan.",
    "Pertanyaan ya/tidak (‘apakah x > y?’): cukup jika jawabannya selalu ‘ya’ ATAU selalu ‘tidak’."
   ],
   jebakan: [
    "Langsung memilih C karena terlihat butuh dua data, padahal satu data sudah cukup.",
    "Lupa kemungkinan nilai negatif atau pecahan."
   ],
   contoh: { s: "Berapa nilai x? (1) x² = 9 (2) x > 0", l: [
    "(1) saja: x = 3 atau −3 → tidak cukup.",
    "(2) saja: tidak ada angka → tidak cukup.",
    "Bersama: x = 3 → cukup. Jawaban C."
   ]}
  },
  "tiu-cerita": {
   coretan: "kilat",
   inti: [
    "Hampir semua soal cerita SKD adalah salah satu dari ±17 pola baku (lihat tabel pola di kartu Soal Cerita).",
    "Tulis hanya angka kunci dengan singkatan, jangan menyalin cerita."
   ],
   trik: [
    "Baca kalimat tanya DULU, baru ceritanya sekali.",
    "Kenali polanya dari kata kunci (‘bersama-sama’, ‘berpapasan’, ‘untung’, ‘rata-rata’, ‘sekaligus’).",
    "Cek opsi sebelum menghitung penuh: angka satuan, kelipatan, masukkan opsi.",
    "Soal ‘berapa harga awal/modal/umur’: masukkan opsi tengah ke cerita, lebih cepat daripada menyusun persamaan."
   ],
   jebakan: [
    "Kecepatan rata-rata dihitung dengan rata-rata biasa.",
    "Untung/rugi dihitung dari harga jual, padahal persennya dari harga beli."
   ],
   contoh: { s: "A menyelesaikan pekerjaan dalam 6 jam, B dalam 3 jam. Jika bersama-sama, berapa jam?", l: [
    "Kalimat tanya: waktu bersama. Pola kerja bersama.",
    "Rumus: (6 × 3) : (6 + 3) = 18 : 9 = 2 jam.",
    "Coretan cukup ‘6, 3 → 18/9 = 2’."
   ]}
  },
  "tiu-serial": {
   coretan: "kepala",
   inti: [
    "Gambar berubah menurut satu sampai tiga aturan: putar (arah dan sudut), cermin, jumlah benda, posisi titik, warna/arsiran bergantian, jumlah sisi.",
    "Bentuk asimetris (bendera, panah belok, huruf L) dipakai untuk membedakan putar dan cermin."
   ],
   trik: [
    "Cek atribut berurutan: (1) posisi/arah, (2) jumlah, (3) warna. Begitu satu atribut ketemu polanya, langsung coret opsi yang melanggarnya.",
    "Putar atau cermin? Lihat bagian yang tidak simetris (ujung bendera, kait panah). Hasil cermin tidak bisa didapat hanya dengan memutar.",
    "Warna bergantian dua langkah: gambar ke-5 sama warnanya dengan gambar ke-1 dan ke-3.",
    "Sudut putar tetap: hitung dari gambar 1 ke 2, cek ke 3, lalu lanjutkan."
   ],
   jebakan: [
    "Opsi bayangan cermin dari jawaban yang benar.",
    "Opsi yang benar arahnya tetapi warna atau jumlah titiknya salah."
   ],
   contoh: { s: "Panah menghadap atas, kanan, bawah, kiri, ... (warna hitam, putih, hitam, putih). Gambar berikutnya?", l: [
    "Arah: putar 90° searah jarum jam → berikutnya menghadap atas.",
    "Warna bergantian → gambar ke-5 hitam.",
    "Cari opsi panah ke atas berwarna hitam; coret sisanya tanpa menulis apa pun."
   ]}
  },
  "tiu-analogi": {
   coretan: "kepala",
   inti: [
    "Hubungan gambar 1 → 2 diterapkan pada gambar 3 → ?.",
    "Aturan umum: putar 90°/180°, cermin, warna dibalik, jumlah sisi bertambah, titik pindah ke sisi seberang, jumlah benda bertambah."
   ],
   trik: [
    "Ucapkan aturannya dalam kata singkat di kepala: ‘putar kanan 90 + warna dibalik’.",
    "Terapkan aturan pertama dulu pada gambar 3, lalu coret opsi yang tidak sesuai; baru terapkan aturan kedua.",
    "Bila bentuk gambar 3 berbeda dari gambar 1, yang dipindahkan adalah ATURANNYA, bukan bentuknya."
   ],
   jebakan: [
    "Opsi yang hanya memenuhi satu dari dua aturan.",
    "Opsi yang diputar ke arah yang salah (kiri dan kanan tertukar)."
   ],
   contoh: { s: "Segitiga putih → segi empat hitam. Segi empat putih → ?", l: [
    "Aturan: sisi bertambah satu + warna dibalik.",
    "Segi empat putih → segi lima hitam.",
    "Coret semua opsi yang bukan segi lima, lalu pilih yang hitam."
   ]}
  },
  "tiu-matriks": {
   coretan: "kepala",
   inti: [
    "Matriks 3 × 3: setiap baris (atau kolom) mengikuti aturan yang sama.",
    "Aturan umum: putar bertahap per kolom, jumlah benda baris = jumlah tertentu, jenis bentuk tidak berulang (latin), gabungan/selisih gambar, titik bergeser."
   ],
   trik: [
    "Lihat BARIS dulu. Jika tidak ketemu, lihat KOLOM.",
    "Cari atribut yang SAMA di satu baris (warna?) dan yang BERUBAH (arah? jumlah?).",
    "Aturan latin: setiap bentuk muncul sekali di tiap baris dan kolom; bentuk yang hilang di baris ke-3 adalah jawabannya.",
    "Aturan jumlah: hitung jumlah benda di baris 1 dan 2. Jika sama, baris 3 juga harus sama."
   ],
   jebakan: [
    "Opsi yang cocok dengan baris tetapi tidak cocok dengan kolom.",
    "Opsi yang bentuknya benar tetapi diputar atau dicerminkan."
   ],
   contoh: { s: "Baris 1: 1, 4, 1 titik; baris 2: 1, 1, 4 titik; baris 3: 2, 3, ? titik.", l: [
    "Jumlah titik per baris: 6 dan 6.",
    "Baris 3: 2 + 3 + ? = 6 → 1 titik.",
    "Lalu cek warna atau bentuk sesuai pola baris."
   ]}
  },

  "tkp-pelayanan-publik": {
   coretan: "kepala",
   inti: [
    "Prinsip: cepat, tepat, adil (tidak membeda-bedakan), ramah, informasi terbuka, dan tidak memungut di luar ketentuan.",
    "Skor 5 = layani orang di depan Anda sampai tuntas SEKALIGUS perbaiki sistem agar tidak terulang."
   ],
   trik: [
    "Kesalahan dari kantor → pemohon jangan dibebani lagi (tidak perlu antre ulang, didahulukan).",
    "Kesalahan banyak orang di titik yang sama → masalah sistem (formulir, petunjuk, papan informasi), bukan pemohonnya.",
    "Bukan wewenang Anda → tetap arahkan dengan lengkap (ke mana, syarat apa, bagaimana ke sana).",
    "Ada yang meminta didahulukan tanpa dasar → tetap pada aturan antrean + tawarkan alternatif resmi."
   ],
   jebakan: [
    "‘Menjelaskan bahwa itu sudah prosedur’: benar tetapi pasif.",
    "Mendahulukan kenalan atau orang yang paling keras mengeluh."
   ],
   kata: ["tuntas", "tanpa membeda-bedakan", "informasi jelas", "alternatif resmi", "cegah terulang"]
  },
  "tkp-jejaring-kerja": {
   coretan: "kepala",
   inti: [
    "Prinsip: membangun dan merawat hubungan kerja sama yang saling menguntungkan, setara, dan tertib.",
    "Skor 5 = melibatkan mitra sejak awal, menyepakati peran, dan menjaga keberlanjutan."
   ],
   trik: [
    "Mitra menolak atau mengeluh → dengarkan, lalu jadikan MITRA PERENCANAAN.",
    "Mitra lambat atau tidak merespons → datangi, tanya kendalanya, sepakati jadwal baru.",
    "Pindah tugas → kenalkan pengganti kepada mitra.",
    "Mitra meminta data atau dokumen sensitif → bantu lewat jalur resmi dengan perjanjian, bukan diam-diam."
   ],
   jebakan: [
    "Memutus hubungan dengan mitra yang kritis.",
    "Memakai kenalan untuk ‘jalur dalam’."
   ],
   kata: ["libatkan sejak awal", "sepakati peran", "dengarkan", "jalur resmi", "berkelanjutan"]
  },
  "tkp-sosial-budaya": {
   coretan: "kepala",
   inti: [
    "Prinsip: menghormati perbedaan suku, agama, budaya, gender, usia, dan disabilitas; beradaptasi tanpa kehilangan jati diri.",
    "Skor 5 = menghormati + merangkul + meluruskan salah paham secara santun."
   ],
   trik: [
    "Acara adat/agama orang lain → hadir dan hormati, tanpa harus ikut ritualnya.",
    "Candaan yang menyinggung SARA atau fisik → ingatkan dengan santai, lalu luruskan pelaku secara pribadi.",
    "Budaya setempat terasa asing → pelajari dan sesuaikan diri, jangan menuntut orang lain menyesuaikan.",
    "Kebijakan bersama memberatkan sebagian orang → usulkan cara yang adil sesuai kemampuan."
   ],
   jebakan: [
    "‘Membiarkan karena tidak bermaksud buruk.’",
    "Menegur keras di depan umum, sehingga mempermalukan orang."
   ],
   kata: ["hormati", "rangkul", "luruskan dengan santun", "adaptasi", "inklusif"]
  },
  "tkp-tik": {
   coretan: "kepala",
   inti: [
    "Prinsip: mau belajar teknologi baru, memakainya untuk mempermudah layanan, dan menjaga keamanan data.",
    "Skor 5 = pakai fasilitas resmi + amankan data + bantu orang lain beradaptasi."
   ],
   trik: [
    "Data pribadi bocor atau terbuka → hentikan SEGERA lewat jalur resmi, lalu perbaiki penyebabnya.",
    "Diminta memakai aplikasi/akun tidak resmi → tolak dan tunjukkan alternatif resmi.",
    "Rekan kesulitan teknologi → ajari bertahap, jangan dikerjakan untuknya terus-menerus.",
    "Tugas digital baru → pelajari, uji coba, siapkan cadangan."
   ],
   jebakan: [
    "Mengunggah bukti kebocoran ke media sosial agar cepat ditanggapi.",
    "Menolak teknologi baru karena terbiasa cara lama."
   ],
   kata: ["kanal resmi", "lindungi data", "uji coba", "ajari", "lapor tim TI"]
  },
  "tkp-profesionalisme": {
   coretan: "kepala",
   inti: [
    "Prinsip: bertanggung jawab, jujur atas kesalahan, disiplin waktu, mau belajar, objektif, dan memisahkan urusan pribadi dari dinas.",
    "Skor 5 = akui/kerjakan + komunikasikan lebih awal + tawarkan solusi."
   ],
   trik: [
    "Melakukan kesalahan → perbaiki segera + beri tahu yang berwenang.",
    "Tenggat terancam → kabari lebih awal beserta sebab dan rencana pemulihan.",
    "Arahan tidak jelas atau bertentangan → konfirmasi prioritas dengan pertanyaan terarah.",
    "Kalah pendapat dalam rapat → laksanakan sungguh-sungguh dan catat dampaknya untuk evaluasi."
   ],
   jebakan: [
    "Diam-diam memperbaiki tanpa memberi tahu.",
    "Menerima semua tugas tanpa mengatur beban, lalu hasilnya buruk."
   ],
   kata: ["akui", "kabari lebih awal", "konfirmasi", "tuntaskan", "belajar"]
  },
  "tkp-anti-radikalisme": {
   coretan: "kepala",
   inti: [
    "Prinsip: setia pada Pancasila dan NKRI, menolak kekerasan dan intoleransi, tetapi tidak menstigma orang berdasarkan penampilan atau agama.",
    "Skor 5 = rangkul/luruskan secara dialogis + laporkan lewat jalur resmi bila ada ancaman."
   ],
   trik: [
    "Ada senjata, ancaman, atau ajakan kekerasan → simpan bukti + lapor aparat segera. Jangan bertindak sendiri.",
    "Rekan/keluarga mulai terpapar → rangkul, ajak bicara, libatkan tokoh agama moderat atau pembina.",
    "Konten kebencian atau hoaks → jangan sebar, luruskan dengan sumber resmi, laporkan.",
    "Stigma pada orang berpenampilan religius → luruskan bahwa penampilan bukan ukuran."
   ],
   jebakan: [
    "Membiarkan karena ‘urusan pribadi’ atau ‘hanya bercanda’.",
    "Main hakim sendiri: membubarkan, mengusir, atau menyebar identitas pelaku."
   ],
   kata: ["rangkul", "dialog", "tokoh moderat", "simpan bukti", "lapor aparat"]
  }
 }
};
