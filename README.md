# TOEIC Hunter

Web latihan TOEIC bergaya game untuk persiapan tes (Desember 2026 sampai Juni 2027).

Buka: https://roboibermana-creator.github.io/TOEIC-learning-/

## Isi

- **Beranda**: pemandangan 3D yang ikut jam (pagi, siang, sore, malam), target harian, kebun 28 hari, dan grafik kemampuan.
- **Misi 100 hari**: rencana pagi, siang, dan malam, sekitar 3 jam sehari. Tercentang otomatis.
- **Peta perjalanan**: enam gerbang dari Gate E sampai Gate S, lalu Final Raid.
- **Conversation (Kota Lingua)**: 25 tempat dan 59 warga. Ngobrol pakai mic atau pilih balasan, masuk ke kafe, dan main kurir.
- **Grammar**: 66 Grammar Shorts bersuara, 20 bab latihan, dan game Lari Gerbang.
- **Vocab**: 1.040 kata dalam 52 tema dengan pengulangan berjarak, plus game Serbuan Kata.
- **V1 V2 V3**: 134 kata kerja per pola, plus Blitz 60 detik dan game Pandai Besi.
- **Listening**: format Part 1 sampai 4, dikte harian, dan game Irama Kata.
- **Reading**: tangga bacaan A1 sampai C2 (28 bacaan dengan arti kata dan soal), 3 novel berilustrasi bersuara, format Part 5 sampai 7 termasuk set B2, C1, dan C2, serta game Detektif Senter.
- **Speaking**: 156 kata dalam 14 lab ucapan, 44 pasangan bunyi, 100 kalimat siap pakai, 24 teks baca nyaring, serta simulasi soal gambar, pertanyaan, tabel, dan opini lengkap dengan contoh jawaban bersuara. Gamenya Beo Terbang.
- **Writing**: 200 susun kalimat, 50 perbaiki kalimat, 25 gabung kalimat, 42 kalimat dari gambar, 20 email, 20 topik esai, plus game Jembatan Kata.
- **Cinema**: drama audio 50 episode dalam 4 musim, dengan subtitle, frasa kunci, kuis, dan game Ruang Edit.
- **Tryout dan Boss**: tes campuran berwaktu dengan perkiraan skor. Bukan skor resmi. Gamenya Panjat Menara dan Duel Kartu.
- **Pemberitahuan**: lonceng di dalam web dan pengingat lewat email.
- **Musik**: 6 lagu lofi orisinal yang mengecil otomatis saat ada dialog.
- XP, level, rank E sampai S, streak, nyawa, quest harian, dan lencana.

Semua soal ditulis sendiri mengikuti format TOEIC. Proyek ini tidak terkait dengan ETS.

## Cara pakai

Buka di Chrome atau Edge, bisa juga dipasang sebagai aplikasi. Mikrofon di web memakai pengenal suara bawaan Chrome dan Edge, yang memproses suara lewat internet. Tanpa akun, progres tersimpan di browser. Dengan akun, progres tersimpan di Supabase dan bisa dibuka di HP maupun laptop.

Pengingat email diatur dari ikon lonceng setelah masuk. Fitur ini butuh pengirim email yang dipasang terpisah oleh pengelola web.

## Struktur

```
index.html      aplikasi lengkap (HTML, CSS, JS, materi)
audio/          rekaman suara dan musik (mp3)
img/hd/         gambar Beranda, latar menu, monster, dan karakter
img/            gambar lain
fonts/          font
sw.js           cache untuk pemakaian offline
manifest.webmanifest, icon-*.png   berkas aplikasi (PWA)
```
