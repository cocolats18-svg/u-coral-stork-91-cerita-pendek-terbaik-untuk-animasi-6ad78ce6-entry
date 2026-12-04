// Cerita Pendek Terbaik untuk Animasi AI
// Program ini menulis satu cerita pendek orisinal berbahasa Indonesia
// ke $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const story = `Setiap sore, Lala, sembilan tahun, menaruh stoples kosong di atas atap rumahnya di Kampung Muara. Ia mengikat pita merah pada tiap stoples, menunggu matahari tenggelam, lalu menutupnya rapat-rapat — menangkap senja.

Ibunya tertawa. "Senja tidak bisa disimpan, Nak."

Tapi Lala percaya: ayahnya, nelayan yang tak pernah pulang, pernah berkata senja adalah lampu jalan bagi kapal yang tersesat.

Suatu malam, badai memadamkan semua lampu kampung. Perahu-perahu di laut gelap gulita. Lala berlari ke atap, membuka satu demi satu stoplesnya. Cahaya jingga, merah muda, dan emas melayang keluar, naik ke langit seperti puluhan lentera kecil, dan membentuk jalan cahaya di atas ombak.

Dari kejauhan, sebuah perahu tua mengikuti cahaya itu pulang.

Di haluan berdiri lelaki tua berjanggut putih — bukan ayahnya. Ia mengangkat topi anyaman yang ditemukannya mengapung di laut: topi ayah Lala. Lala memeluk topi itu erat-erat, lalu tersenyum. Senjanya tidak sia-sia: cahayanya memulangkan seseorang.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story, "utf8");
