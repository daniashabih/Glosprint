const https = require('https');
const fs = require('fs');

function test(id) {
  const url = `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;
  return new Promise((resolve) => {
    const req = https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      resolve({ id, status: res.statusCode });
    });
    req.on('error', () => resolve({ id, status: 'error' }));
    req.setTimeout(3000, () => { req.destroy(); resolve({ id, status: 'timeout' }); });
  });
}

const candidates = [
  'photo-1544716278-ca5e3f4abd8c',
  'photo-1589330694653-dad6d3240a2b',
  'photo-1586075010923-2dd4570fb338',
  'photo-1513519245088-0e12902e5a38',
  'photo-1549465220-1a8b9238cd48',
  'photo-1507842229451-79b1be886a20',
  'photo-1607344645866-009c320c5ab8',
  'photo-1517245386807-bb43f82c33c4',
  'photo-1563986768609-322da13575f3',
  'photo-1579783902614-a3fb3927b675',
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
  'photo-1618005182384-a83a8bd57fbe',
  'photo-1588345921523-c2dcdb7f1dcd',
  'photo-1534972195531-a756b112697c',
  'photo-1512486130939-2c4f79935e4f',
  'photo-1541701494587-cb58502866ab',
  'photo-1558655146-d09347e92766',
  'photo-1586769852044-692d6e3703f0',
  'photo-1596524430615-b46475ddff6e',
  'photo-1561070791-2526d30994b5',
  'photo-1585776245991-cf89dd7fc73a',
  'photo-1576153192621-7a3be10b356e'
];

(async () => {
  for (const c of candidates) {
    const res = await test(c);
    console.log(res.status, res.id);
  }
})();
