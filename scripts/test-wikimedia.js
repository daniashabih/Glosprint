const https = require('https');

async function search(q) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&srnamespace=6&srlimit=15&format=json`;
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'GlosprintApp/1.0 (test@glosprint.ae)' } }, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          resolve(json.query.search.map(s => s.title));
        } catch(e) { resolve([]); }
      });
    }).on('error', () => resolve([]));
  });
}

(async () => {
  const titles = await search('business card');
  console.log('Titles:', titles);
})();
