// Pass 2: fix fills / text inversions created by the palette mapping.
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..", "src");

function walk(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walk(p));
    else if (/\.(tsx|ts|jsx|js)$/.test(entry.name)) out.push(p);
  }
  return out;
}

let touched = 0;
for (const file of walk(root)) {
  const before = fs.readFileSync(file, "utf8");
  const src = before
    .split("\n")
    .map((line) => {
      let l = line.split("text-[#FAF8F3]").join("text-white");
      l = l.split("bg-[#B8734E] text-[#14243A]").join("bg-[#B8734E] text-white");
      l = l.split("bg-[#14243A] text-[#14243A]").join("bg-[#14243A] text-white");
      l = l.split("bg-[#14243A] hover:bg-[#B8734E] text-[#14243A]").join("bg-[#14243A] hover:bg-[#B8734E] text-white");
      if (l.includes("hover:bg-[#C98A63]")) {
        l = l.replace("bg-[#B8734E]", "bg-[#14243A]");
        l = l.replace("hover:bg-[#C98A63]", "hover:bg-[#B8734E]");
      }
      return l;
    })
    .join("\n");
  if (src !== before) {
    fs.writeFileSync(file, src);
    touched++;
  }
}
console.log(`pass 2 updated ${touched} files`);
