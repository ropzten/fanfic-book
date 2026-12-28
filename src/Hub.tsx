import { useEffect } from "react";
import LibraryFooter from "./LibraryFooter";

const TITLE = "Rak Fanfic GL";
const HEAD = "Rak Fanfic GL";
const SUB = "13 kelompok · 17 halaman · AO3 dan FanFiction.net · ringkasan dalam bahasa Indonesia";
const KICKER = "KATALOG FANFIC · GL";

const INK = "#1f3b3a";
const PAPER = "#fbfefd";
const TEAL = "#0f9d94";
const TEAL_D = "#0b6f6a";
const CORAL = "#ff7a6b";
const CORAL_D = "#e2554a";
const FONT = "'Hiragino Sans', 'Noto Sans JP', 'Noto Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
const DISPLAY = "'Arial Black', 'Hiragino Sans', 'Noto Sans JP', system-ui, sans-serif";

type Shelf = { title: string; sub: string; slug: string };
type Group = { title: string; pills: string[]; shelves: Shelf[] };

const GROUPS: Group[] = [
  {
    title: "Caitlyn/Vi",
    pills: ["AO3", "439 fanfic", "4 rak"],
    shelves: [
      { title: "Rak Fanfic Caitlyn/Vi", sub: "Beranda katalog · 439 fanfic", slug: "caivi-beranda" },
      { title: "Rak CaitVi 01", sub: "#1–#110 · ♥ 47.032–2.546", slug: "caivi-rak-01" },
      { title: "Rak CaitVi 02", sub: "#111–#220 · ♥ 2.540–1.559", slug: "caivi-rak-02" },
      { title: "Rak CaitVi 03", sub: "#221–#330 · ♥ 1.551–1.122", slug: "caivi-rak-03" },
      { title: "Rak CaitVi 04", sub: "#331–#439 · ♥ 1.121–873", slug: "caivi-rak-04" },
    ],
  },
  {
    title: "HomuMado",
    pills: ["FanFiction.net", "48 fanfic"],
    shelves: [{ title: "Rak Fanfic HomuMado", sub: "Madoka Magica · 48 fanfic", slug: "homumado" }],
  },
  {
    title: "ShizNat",
    pills: ["FanFiction.net", "68 fanfic"],
    shelves: [{ title: "Rak Fanfic ShizNat", sub: "Mai-HiME · 68 fanfic", slug: "shiznat" }],
  },
  {
    title: "Saki",
    pills: ["FanFiction.net", "37 fanfic"],
    shelves: [{ title: "Rak Fanfic Saki", sub: "Yuri · 37 fanfic · 14 pairing", slug: "saki" }],
  },
  {
    title: "Keqing × Ganyu",
    pills: ["AO3", "53 fanfic"],
    shelves: [{ title: "Rak Fanfic Keqing × Ganyu", sub: "53 fanfic populer", slug: "keqing-ganyu" }],
  },
  {
    title: "Ei × Yae Miko",
    pills: ["AO3", "71 fanfic"],
    shelves: [{ title: "Rak Fanfic Ei × Yae Miko", sub: "Genshin Impact · 71 fanfic", slug: "ei-yae-miko" }],
  },
  {
    title: "Nanoha × Fate",
    pills: ["AO3 + FFN", "126 fanfic"],
    shelves: [{ title: "Rak Fanfic Nanoha × Fate", sub: "Yuri · 126 fanfic", slug: "nanoha-fate" }],
  },
  {
    title: "Kotori × Umi",
    pills: ["AO3 + FFN", "78 fanfic"],
    shelves: [{ title: "Rak Fanfic Kotori × Umi", sub: "Yuri · 78 fanfic", slug: "kotori-umi" }],
  },
  {
    title: "Maki × Nico",
    pills: ["AO3 + FFN", "86 fanfic"],
    shelves: [{ title: "Rak Fanfic Maki × Nico", sub: "Yuri · 86 fanfic", slug: "maki-nico" }],
  },
  {
    title: "Yang × Blake",
    pills: ["AO3 + FFN", "39 fanfic"],
    shelves: [{ title: "Rak Fanfic Yang × Blake", sub: "Yuri · 39 fanfic", slug: "yang-blake" }],
  },
  {
    title: "Catra × Adora",
    pills: ["AO3 + FFN", "90 fanfic"],
    shelves: [{ title: "Rak Fanfic Catra × Adora", sub: "Yuri · 90 fanfic", slug: "catra-adora" }],
  },
  {
    title: "Korra × Asami",
    pills: ["AO3 + FFN", "103 fanfic"],
    shelves: [{ title: "Rak Fanfic Korra × Asami", sub: "Yuri · 103 fanfic", slug: "korra-asami" }],
  },
  {
    title: "Bubblegum × Marceline",
    pills: ["AO3 + FFN", "56 fanfic"],
    shelves: [{ title: "Rak Fanfic Bubblegum × Marceline", sub: "Yuri · 56 fanfic", slug: "bubblegum-marceline" }],
  },
];

const GROUP_PILLS = GROUPS.map((group) => group.title);

function pageHref(slug: string): string {
  return `${import.meta.env.BASE_URL}fanfic/${slug}/`;
}

function fmtNum(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

const TOTAL = 1294;
const SHELVES = GROUPS.reduce((sum, group) => sum + group.shelves.length, 0);

const CSS = [
  ".bk-root{font-family:" + FONT + ";color:" + INK + ";background-color:" + PAPER + ";background-image:radial-gradient(rgba(15,157,148,0.13) 1.4px, transparent 1.6px),radial-gradient(rgba(255,122,107,0.12) 1.2px, transparent 1.5px);background-size:18px 18px,18px 18px;background-position:0 0,9px 9px;padding:10px 8px 18px;border-radius:22px;display:flex;flex-direction:column;gap:12px;min-height:100vh;box-sizing:border-box}",
  ".bk-banner{position:relative;border-radius:26px;background:linear-gradient(135deg,#e3f8f5 0%,#ffffff 55%,#ffe9e4 100%);border:2px solid #bfe9e4;box-shadow:0 8px 22px rgba(15,157,148,0.14);padding:18px 18px 16px;overflow:hidden}",
  ".bk-banner:before{content:'';position:absolute;right:-40px;top:-50px;width:190px;height:190px;border-radius:50%;background:radial-gradient(circle,rgba(255,122,107,0.28) 0 38%,transparent 39%),radial-gradient(rgba(255,122,107,0.55) 2px,transparent 2.5px);background-size:100% 100%,10px 10px;pointer-events:none}",
  ".bk-banner:after{content:'';position:absolute;left:-30px;bottom:-60px;width:150px;height:150px;border-radius:50%;border:3px dashed rgba(15,157,148,0.35);pointer-events:none}",
  ".bk-kicker{position:relative;display:inline-block;background:" + CORAL + ";color:#ffffff;font-weight:800;font-size:11px;letter-spacing:1.6px;padding:4px 12px;border-radius:999px;box-shadow:0 2px 6px rgba(226,85,74,0.3)}",
  ".bk-title{position:relative;font-family:" + DISPLAY + ";font-weight:900;font-size:30px;line-height:1.1;margin-top:10px;color:" + TEAL_D + ";letter-spacing:0.2px;overflow-wrap:anywhere}",
  ".bk-sub{position:relative;font-size:13px;font-weight:700;margin-top:6px;color:#3b5452}",
  ".bk-stats{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}",
  ".bk-stat{border:2px solid #bfe9e4;border-radius:18px;background:#ffffff;box-shadow:0 4px 10px rgba(15,157,148,0.10);text-align:center;padding:9px 4px}",
  ".bk-stat b{display:block;font-family:" + DISPLAY + ";font-weight:900;font-size:22px;color:" + TEAL_D + "}",
  ".bk-stat small{font-size:11px;font-weight:700;color:#3b5452}",
  ".bk-range{text-align:center;font-size:13px;font-weight:800;color:#3b5452;line-height:1.5}",
  ".bk-sect{display:flex;align-items:center;gap:10px;margin:4px 0 0}",
  ".bk-sect span{font-family:" + DISPLAY + ";font-weight:900;font-size:17px;background:#ffffff;color:" + TEAL_D + ";border:2px solid " + TEAL + ";box-shadow:0 3px 8px rgba(15,157,148,0.16);padding:4px 16px;border-radius:999px}",
  ".bk-sect i{flex:1;height:0;border-top:3px dotted " + CORAL + "}",
  ".bk-toptags{display:flex;flex-wrap:wrap;gap:6px}",
  ".bk-tag{font-size:12px;font-weight:800;border-radius:999px;padding:3px 10px;background:#d9f5f1;color:" + TEAL_D + ";border:1.5px solid rgba(15,157,148,0.25)}",
  ".bk-tag.coral{background:#ffe6e1;color:#c2410c;border-color:#ffd2ca}",
  ".bk-group{display:flex;flex-direction:column;gap:8px}",
  ".bk-toc{display:grid;grid-template-columns:1fr;gap:7px}",
  ".bk-toc a,.bk-toc>span{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:8px 12px;border:2px solid #bfe9e4;border-radius:14px;background:#ffffff;color:" + INK + ";text-decoration:none;font-weight:800;font-size:13.5px;box-shadow:0 3px 8px rgba(15,157,148,0.08)}",
  ".bk-toc small{font-weight:600;color:#5b7371;font-size:11.5px;text-align:right}",
  ".bk-tocn{font-family:" + DISPLAY + ";font-weight:900;color:#ffffff;border-radius:6px 10px 10px 6px;padding:3px 10px;white-space:nowrap;box-shadow:inset 3px 0 0 rgba(0,0,0,0.15)}",
  ".bk-help{border:2px solid #bfe9e4;border-radius:18px;background:#ffffff;padding:10px 12px;font-size:13px;line-height:1.5}",
  ".bk-credit{border:2px solid #bfe9e4;border-radius:18px;background:#ffffff;padding:10px 12px;font-size:13px;font-weight:800;text-align:center}",
  ".bk-credit a{color:" + TEAL_D + "}",
  ".bk-note{font-weight:500;font-size:11.5px;color:#5b7371;margin-top:3px}",
  "@media (min-width: 600px){.bk-stats{grid-template-columns:repeat(4,1fr)}}",
  "@media (min-width: 760px){.bk-toc{grid-template-columns:1fr 1fr}.bk-root{padding:16px}.bk-title{font-size:36px}}",
].join("");

export default function Hub() {
  useEffect(() => {
    document.title = TITLE;
  }, []);

  return (
    <div className="canvas-page">
      <style>{CSS}</style>
      <div className="bk-root">
        <header className="bk-banner">
          <span className="bk-kicker">{KICKER}</span>
          <div className="bk-title">{HEAD}</div>
          <div className="bk-sub">{SUB}</div>
        </header>
        <div className="bk-stats">
          <div className="bk-stat"><b>{fmtNum(TOTAL)}</b><small>fanfic terpilih</small></div>
          <div className="bk-stat"><b>{GROUPS.length}</b><small>kelompok</small></div>
          <div className="bk-stat"><b>{SHELVES}</b><small>halaman rak</small></div>
          <div className="bk-stat"><b>2</b><small>situs sumber</small></div>
        </div>
        <div className="bk-range">Pilih kelompok di bawah untuk membuka katalog fanfic GL yang berwarna.</div>
        <div className="bk-sect"><span>Kelompok fanfic</span><i /></div>
        <div className="bk-toptags">
          {GROUP_PILLS.map((title, i) => (
            <span key={title} className={"bk-tag" + (i % 2 ? " coral" : "")}>{title}</span>
          ))}
        </div>
        {GROUPS.map((group) => (
          <section key={group.title} className="bk-group" aria-label={group.title}>
            <div className="bk-sect"><span>{group.title}</span><i /></div>
            <div className="bk-toptags">
              {group.pills.map((pill, i) => (
                <span key={pill} className={"bk-tag" + (i % 2 ? " coral" : "")}>{pill}</span>
              ))}
            </div>
            <div className="bk-toc">
              {group.shelves.map((shelf, i) => (
                <a key={shelf.slug} href={pageHref(shelf.slug)}>
                  <span className="bk-tocn" style={{ background: i % 2 ? CORAL : TEAL }}>{shelf.title}</span>
                  <small>{shelf.sub}</small>
                </a>
              ))}
            </div>
          </section>
        ))}
        <div className="bk-help">
          <b>Cara pakai:</b> buka salah satu rak, lalu gulir ke bawah. Ketuk sebuah judul untuk melihat ringkasan, tag, dan tombol buka di AO3 atau FanFiction.net. Tautan <i>kembali ke beranda</i> di tiap rak kembali ke daftar kelompok ini.
        </div>
        <footer className="bk-credit">
          <div>
            Sumber:{" "}
            <a href="https://archiveofourown.org" target="_blank" rel="noopener noreferrer">Archive of Our Own</a>
            {" · "}
            <a href="https://www.fanfiction.net" target="_blank" rel="noopener noreferrer">FanFiction.net</a>
            {" ↗"}
          </div>
          <div className="bk-note">Katalog ini hanya memuat data singkat tiap fanfic. Isi ceritanya tidak disalin; untuk membaca, buka karya tersebut di situs sumbernya.</div>
        </footer>
        <LibraryFooter />
      </div>
    </div>
  );
}
