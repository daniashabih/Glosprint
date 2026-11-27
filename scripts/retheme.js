// One-off palette migration: old black + gold theme -> off-white + navy + copper.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..", "src");

const hexMap = [
  // accents
  ["#C8A45D", "#B8734E"],
  ["#c8a45d", "#B8734E"],
  ["#DFCA95", "#C98A63"],
  ["#dfca95", "#C98A63"],
  ["#A6833D", "#9A5C3C"],
  ["#a6833d", "#9A5C3C"],
  // surfaces / backgrounds
  ["#191919", "#FFFFFF"],
  ["#202020", "#EEEAE2"],
  ["#141414", "#EEEAE2"],
  ["#101010", "#EEEAE2"],
  ["#080808", "#FAF8F3"],
  // borders
  ["#2B2B2B", "#DED8CE"],
  // text
  ["#B3B3B3", "#626B75"],
  ["#858585", "#626B75"],
  // WhatsApp brand green -> navy / copper accent
  ["#25D366", "#14243A"],
  ["#20ba5a", "#B8734E"],
  ["#20BA5A", "#B8734E"],
  ["#20ba59", "#B8734E"],
  ["#20BA59", "#B8734E"],
];

const classMap = [
  // hover states before plain text-white
  ["hover:text-white", "hover:text-[#B8734E]"],
  ["text-white", "text-[#14243A]"],
  // overlays on photography -> deep navy scrims
  ["from-black/80", "from-[#14243A]/90"],
  ["from-black/75", "from-[#14243A]/85"],
  ["from-black/65", "from-[#14243A]/75"],
  ["from-black/60", "from-[#14243A]/70"],
  ["via-black/20", "via-[#14243A]/30"],
  ["bg-black/80", "bg-[#14243A]/70"],
  ["bg-black/75", "bg-[#14243A]/65"],
  ["shadow-black/60", "shadow-[#14243A]/15"],
  ["bg-white", "bg-[#FFFFFF]"],
  // emerald (WhatsApp / success) -> copper + beige
  ["text-emerald-400", "text-[#B8734E]"],
  ["text-emerald-300", "text-[#14243A]"],
  ["hover:text-emerald-300", "hover:text-[#B8734E]"],
  ["bg-emerald-950/60", "bg-[#EEEAE2]"],
  ["bg-emerald-950/50", "bg-[#EEEAE2]"],
  ["bg-emerald-950/40", "bg-[#EEEAE2]"],
  ["bg-emerald-950/30", "bg-[#EEEAE2]"],
  ["hover:bg-emerald-900/40", "hover:bg-[#DED8CE]"],
  ["border-emerald-800/60", "border-[#DED8CE]"],
  ["border-emerald-800", "border-[#DED8CE]"],
  ["border-emerald-500", "border-[#B8734E]"],
  ["bg-emerald-950", "bg-[#EEEAE2]"],
  // rose (errors) -> deep terracotta, WCAG friendly on white
  ["text-rose-300", "text-[#9E3B2D]"],
  ["text-rose-400", "text-[#9E3B2D]"],
  ["bg-rose-950/50", "bg-[#FBEDE9]"],
  ["border-rose-800", "border-[#E7C4BA]"],
  ["border-rose-500", "border-[#C2705A]"],
  ["focus:border-rose-400", "focus:border-[#9E3B2D]"],
  // stray neutral greys
  ["#d1d5db", "#DED8CE"],
  ["#9ca3af", "#626B75"],
  ["#6b7280", "#626B75"],
  ["#78716c", "#626B75"],
];

function walk(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walk(p));
    else if (/\.(tsx|ts|jsx|js|css)$/.test(entry.name)) out.push(p);
  }
  return out;
}

let touched = 0;
for (const file of walk(root)) {
  if (file.endsWith("globals.css")) continue; // rewritten by hand
  let src = fs.readFileSync(file, "utf8");
  const before = src;
  for (const [from, to] of classMap) src = src.split(from).join(to);
  for (const [from, to] of hexMap) src = src.split(from).join(to);
  if (src !== before) {
    fs.writeFileSync(file, src);
    touched++;
  }
}
console.log(`re-themed ${touched} files`);
