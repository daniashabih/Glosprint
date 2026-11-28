const https = require('https');
const fs = require('fs');
const path = require('path');

const candidates = [
  'photo-1586769852044-692d6e3703f0',
  'photo-1596524430615-b46475ddff6e',
  'photo-1561070791-2526d30994b5',
  'photo-1585776245991-cf89dd7fc73a',
  'photo-1576153192621-7a3be10b356e',
  'photo-1512486130939-2c4f79935e4f',
  'photo-1541701494587-cb58502866ab',
  'photo-1558655146-d09347e92766',
  'photo-1588345921523-c2dcdb7f1dcd',
  'photo-1586075010923-2dd4570fb338',
  'photo-1549465220-1a8b9238cd48',
  'photo-1517245386807-bb43f82c33c4',
  'photo-1563986768609-322da13575f3',
  'photo-1607604276583-eef5d076aa5f',
  'photo-1579783900882-c0d3dad7b119',
  'photo-1540575467063-178a50c2df87',
  'photo-1542744094-24638eff58bb',
  'photo-1519741497674-611481863552',
  'photo-1589829545856-d10d557cf95f',
  'photo-1600585154340-be6161a56a0c',
  'photo-1626785774573-4b799315345d',
  'photo-1507679799987-c73779587ccf',
  'photo-1572021335469-31706a17aaef',
  'photo-1618005182384-a83a8bd57fbe'
];

async function download(id) {
  const url = `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;
  const dest = path.join('public/images/downloads', `${id}.jpg`);
  if (fs.existsSync(dest)) return;
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode === 200) {
        const file = fs.createWriteStream(dest);
        res.pipe(file);
        file.on('finish', () => { file.close(); resolve(true); });
      } else {
        resolve(false);
      }
    }).on('error', () => resolve(false));
  });
}

(async () => {
  if (!fs.existsSync('public/images/downloads')) fs.mkdirSync('public/images/downloads', { recursive: true });
  for (const c of candidates) {
    await download(c);
  }
  console.log('Finished downloading candidates');
})();
