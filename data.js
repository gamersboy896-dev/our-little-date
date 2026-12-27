// Tambah atau ubah pertanyaan di sini. Satu baris teks = satu kartu.
const L = s => s.trim().split("\n").map(x => x.trim());
const DATA = {
tod: {
 Sweet: { truth: L(`Apa kenangan kita yang paling kamu sukai?
  Apa hal kecil dariku yang membuatmu tersenyum?
  Kapan kamu pertama kali merasa nyaman denganku?
  Momen sederhana apa yang ingin kamu ulang bersamaku?
  Apa yang kamu pikirkan saat pertama melihatku?`),
  dare: L(`Sebutkan tiga hal yang kamu hargai dari pasanganmu.
  Berikan pelukan selama 20 detik jika sama-sama nyaman.
  Ucapkan terima kasih untuk satu hal yang jarang kamu sebut.
  Ceritakan ulang momen pertemuan kalian versimu.
  Pilihkan satu lagu untuk pasanganmu dan jelaskan alasannya.`) },
 Flirty: { truth: L(`Kapan terakhir kali kamu salting karena aku?
  Apa yang paling menarik dariku menurutmu?
  Panggilan apa yang diam-diam kamu suka?
  Penampilanku yang mana yang paling kamu suka?
  Apa caraku yang paling ampuh bikin kamu luluh?`),
  dare: L(`Tatap mata pasanganmu 15 detik tanpa tertawa.
  Berikan pujian dengan suara paling lembut.
  Buat gombalan spontan sekarang juga.
  Genggam tangannya sampai giliran berikutnya, jika nyaman.
  Kirim satu emoji yang menggambarkan dia, lalu jelaskan.`) },
 Funny: { truth: L(`Apa kebiasaanku yang paling lucu?
  Momen memalukan apa yang masih kamu ingat?
  Kalau aku jadi makanan, aku jadi apa?
  Pernah pura-pura paham saat aku cerita? Tentang apa?
  Siapa di antara kita yang lebih drama? Kasih buktinya.`),
  dare: L(`Buat pose foto paling lucu bersama.
  Tirukan cara bicara pasanganmu selama 20 detik.
  Nyanyikan namanya dengan nada iklan.
  Tunjukkan joget andalanmu selama 10 detik.
  Gambar wajah pasanganmu dalam 30 detik.`) } },
jar: {
 Memories: L(`Hari apa bersamaku yang ingin kamu putar ulang?
  Makanan apa yang mengingatkanmu pada kita?
  Apa kesan pertamamu yang ternyata salah?
  Foto kita mana yang paling punya cerita?`),
 "Daily Life": L(`Apa bagian terbaik dari harimu akhir-akhir ini?
  Bagaimana caramu ingin dihibur saat capek?
  Pagi ideal menurutmu seperti apa?
  Hal kecil apa yang bisa bikin harimu lebih baik?`),
 Dreams: L(`Tempat apa yang ingin kamu datangi bersama?
  Keahlian apa yang ingin kamu pelajari tahun depan?
  Kalau punya waktu bebas sebulan, mau ngapain?
  Rumah nyaman versimu punya sudut apa?`),
 Relationship: L(`Kapan kamu merasa paling didengarkan?
  Kebiasaan kita apa yang ingin kamu pertahankan?
  Tradisi kecil apa yang bisa kita mulai?
  Apa yang membuatmu merasa dihargai?`),
 "Random Questions": L(`Kalau bisa punya satu kekuatan super, pilih apa?
  Lagu apa yang sedang nempel di kepalamu?
  Hewan apa yang paling mirip kamu?
  Apa pendapat tidak populermu soal makanan?`) },
quiz: L(`Apa makanan favorit {n}?
 Minuman apa yang paling sering dipesan {n}?
 Kegiatan apa yang membuat {n} rileks?
 Tempat apa yang ingin {n} kunjungi?
 Apa yang sedang ingin {n} pelajari?
 Film atau series apa yang {n} suka?
 Apa yang biasanya bikin {n} kesal?
 Warna apa yang paling sering dipakai {n}?`),
never: {
 Funny: L(`Belum pernah tertawa sampai menangis karena hal sepele.
  Belum pernah salah kirim chat.
  Belum pernah ngomong sendiri lalu ketahuan.
  Belum pernah lupa kenapa masuk ke suatu ruangan.`),
 Sweet: L(`Belum pernah lupa waktu saat ngobrol.
  Belum pernah menyimpan foto karena punya kenangan khusus.
  Belum pernah senyum sendiri membaca chat.
  Belum pernah menyiapkan kejutan kecil.`),
 Random: L(`Belum pernah mencoba makanan hanya karena penasaran.
  Belum pernah begadang demi satu series.
  Belum pernah nyasar padahal pakai peta.
  Belum pernah membeli sesuatu lalu tidak dipakai.`) },
wyr: L(`Liburan ke pantai | Liburan ke gunung
 Kencan masak di rumah | Kencan coba tempat makan baru
 Bisa baca pikiranku sehari | Bisa mengulang satu hari kita
 Telepon panjang | Surat tulisan tangan
 Hadiah kejutan | Hadiah yang dipilih bersama
 Piknik sore | Jalan malam
 Selalu tepat waktu | Selalu punya cerita lucu`),
tot: L(`Kopi | Teh
 Pagi | Malam
 Manis | Pedas
 Film | Musik
 Hujan | Cerah
 Motoran | Jalan kaki
 Chat | Telepon
 Kucing | Anjing`),
photo: L(`Foto tangan kalian membentuk hati.
 Tiru pose poster film romantis.
 Foto bayangan kalian berdua.
 Selfie dengan ekspresi paling jelek.
 Foto benda di sekitar yang mirip pasanganmu.
 Potret candid pasanganmu yang sedang tersenyum.
 Foto sepatu kalian dari atas.
 Ambil foto dengan warna pink atau hijau.`)
};
