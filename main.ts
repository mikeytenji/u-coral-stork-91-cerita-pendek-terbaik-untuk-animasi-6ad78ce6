// Cerita pendek orisinal untuk animasi AI — Dika menukar suaranya dengan hujan.
import * as fs from "node:fs";
import * as path from "node:path";

const CERITA: string =
  "Kemarau panjang membuat sawah retak seperti kaca pecah. Dika, anak petani, berdiri di tengah ladang kering dan berteriak ke langit: \"Ambil suaraku, asal hujan turun!\" Langit menjawab dengan petir. Hujan deras turun semalam suntuk, sawah kembali hijau. Tapi Dika tak bisa lagi bicara. Ibunya menangis, sampai ia melihat Dika tertawa tanpa suara sambil menunjuk pelangi. Sejak itu, setiap kali hujan turun, orang desa mendengar tawa seorang anak di antara bunyi rintiknya—dan mereka tahu, itulah suara Dika yang kini tinggal di langit.";

// Batas bounty: cerita pendek maks 1000 karakter.
if (CERITA.length < 1 || CERITA.length > 1000) {
  console.error(`Panjang cerita ${CERITA.length} karakter, di luar batas 1-1000.`);
  process.exit(1);
}

// Tolak karakter kontrol selain newline (mis. tab, null) agar teks tetap bersih.
if (/[\u0000-\u0008\u000B-\u001F\u007F]/.test(CERITA)) {
  console.error("Cerita mengandung karakter kontrol yang tidak diizinkan.");
  process.exit(1);
}

// Direktori output: dari env bila ada, kalau tidak pakai "/output".
const outDirEnv: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
const outDir: string = outDirEnv
  ? path.resolve(outDirEnv)
  : "/output";

fs.mkdirSync(outDir, { recursive: true });
const outPath: string = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, CERITA, { mode: 0o644 });
fs.chmodSync(outPath, 0o644); // pastikan 0644 walau umask sistem berbeda

console.log(CERITA);
