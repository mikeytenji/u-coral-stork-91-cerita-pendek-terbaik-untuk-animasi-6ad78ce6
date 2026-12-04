import * as fs from "node:fs";
import * as path from "node:path";

const CERITA = "Di ujung pasar, ada toko yang menjual hari kemarin. Botol-botol kaca di raknya berisi cahaya keemasan, masing-masing berlabel tanggal. Sari, sebelas tahun, membawa celengannya yang pecah dan membeli satu hari: kemarin, saat Ayah mengajarinya naik sepeda sebelum pergi dan tak kembali. Ia membuka botol itu—cahaya mengalir, dan ia kembali mengayuh sepeda di samping Ayah yang tertawa. Saat matahari terbenam, penjaga toko menagih harga: satu hari esok. Sari mengangguk, menyimpan sepeda itu di hati. Esoknya, ulang tahunnya tak pernah datang—tapi setiap kali ia menutup mata, ia masih mendengar Ayah berteriak, 'Terus kayuh, Nak, jangan lihat ke belakang!'";

const MAX_LEN = 1000;

if (CERITA.length < 1 || CERITA.length > MAX_LEN) {
  throw new Error("Cerita ditolak: panjang " + CERITA.length + " karakter, di luar batas 1-1000 karakter.");
}

if ([...CERITA].some((c) => { const n = c.codePointAt(0); return (n < 32 && n !== 10) || n === 127; })) {
  throw new Error("Cerita mengandung karakter kontrol yang tidak diizinkan.");
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? path.dirname(new URL(import.meta.url).pathname);
const outputDirEnv = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
const outputDir = path.isAbsolute(outputDirEnv) ? outputDirEnv : path.resolve(botDir, outputDirEnv);

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), CERITA, { mode: 0o644 });
process.stdout.write(CERITA);
