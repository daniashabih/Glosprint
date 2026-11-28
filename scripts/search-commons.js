const https = require('https');

async function searchCommons(query) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrlimit=10&prop=imageinfo&iiprop=url|size|extmetadata&format=json`;
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'GlosprintApp/1.0 (dev@glosprint.ae)' } }, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          const pages = json.query ? Object.values(json.query.pages) : [];
          resolve(pages.map(p => ({
            title: p.title,
            url: p.imageinfo ? p.imageinfo[0].url : null,
            width: p.imageinfo ? p.imageinfo[0].width : null,
            height: p.imageinfo ? p.imageinfo[0].height : null
          })));
        } catch(e) {
          resolve([]);
        }
      });
    }).on('error', () => resolve([]));
  });
}

(async () => {
  const res = await searchCommons('business card letterpress foil');
  console.log('Results:', res);
})();
