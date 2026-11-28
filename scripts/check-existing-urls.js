const fs = require('fs');

function extractUrls(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const urls = content.match(/https:\/\/[^"'\s]+/g) || [];
  return Array.from(new Set(urls));
}

const portfolioUrls = extractUrls('src/data/portfolio.ts');
const productUrls = extractUrls('src/data/products.ts');
const serviceUrls = extractUrls('src/data/services.ts');

console.log('Portfolio URLs:', portfolioUrls.length);
console.log(portfolioUrls);

console.log('Product URLs:', productUrls.length);
console.log(productUrls.slice(0, 10));

console.log('Service URLs:', serviceUrls.length);
console.log(serviceUrls);
