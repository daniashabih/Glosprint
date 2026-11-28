const https = require('https');
const fs = require('fs');
const path = require('path');

async function getPage(url) {
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve(data));
    }).on('error', () => resolve(''));
  });
}

async function run() {
  const page = await getPage('https://unsplash.com/s/photos/business-cards');
  const regex = /https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9_-]+/g;
  const urls = Array.from(new Set(page.match(regex) || []));
  console.log('Found photo URLs:', urls.length);
  for (const u of urls.slice(0, 15)) {
    console.log(u);
  }
}

run();
