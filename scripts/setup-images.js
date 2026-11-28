const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const brainDir = 'C:/Users/Dania/.gemini/antigravity/brain/64ddc617-ebeb-4b71-92f1-3bb92f4d9cab';

['public/images/cards', 'public/images/services', 'public/images/products', 'public/images/portfolio', 'public/images/hero'].forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

// Copy business cards
fs.copyFileSync(path.join(brainDir, 'spot_uv_business_cards_1795843555867.jpg'), 'public/images/cards/spot-uv.jpg');
fs.copyFileSync(path.join(brainDir, 'embossed_business_cards_1795843572449.jpg'), 'public/images/cards/embossed.jpg');
fs.copyFileSync(path.join(brainDir, 'foil_stamped_business_cards_1795843592823.jpg'), 'public/images/cards/foil-stamped.jpg');
fs.copyFileSync(path.join(brainDir, 'luxury_matte_business_cards_1795843617468.jpg'), 'public/images/cards/luxury-matte.jpg');
fs.copyFileSync(path.join(brainDir, 'luxury_business_cards_hero_1795843457895.jpg'), 'public/images/cards/textured-cotton.jpg');

// Copy services
fs.copyFileSync(path.join(brainDir, 'flyers_and_brochures_1795843578357.jpg'), 'public/images/services/flyers-brochures.jpg');
fs.copyFileSync(path.join(brainDir, 'product_packaging_1795843588574.jpg'), 'public/images/services/product-packaging.jpg');
fs.copyFileSync(path.join(brainDir, 'labels_and_tags_1795843597981.jpg'), 'public/images/services/labels-tags.jpg');
fs.copyFileSync(path.join(brainDir, 'posters_and_banners_1795843606976.jpg'), 'public/images/services/posters-banners.jpg');
fs.copyFileSync(path.join(brainDir, 'corporate_stationery_1795843618072.jpg'), 'public/images/services/corporate-stationery.jpg');
fs.copyFileSync(path.join(brainDir, 'custom_printing_1795843629465.jpg'), 'public/images/services/custom-printing.jpg');

// Business card & custom stickers service images
fs.copyFileSync(path.join(brainDir, 'luxury_business_cards_hero_1795843457895.jpg'), 'public/images/services/business-cards.jpg');
fs.copyFileSync('public/images/attachments/3475144600bdcca2fa6e548ef2b8a74d1ccf681b0853b4bf8e77f33fc3697c68.webp', 'public/images/services/custom-stickers.jpg');

// Generate 6th business card: Minimalist clean Swiss card
sharp(path.join(brainDir, 'luxury_business_cards_hero_1795843457895.jpg'))
  .extract({ left: 550, top: 150, width: 800, height: 600 })
  .toFile('public/images/cards/minimalist.jpg')
  .then(() => {
    console.log('Processed cards and services images!');
  })
  .catch(err => console.error('Sharp error:', err));
