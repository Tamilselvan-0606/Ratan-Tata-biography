const fs = require('fs');
const path = require('path');
const https = require('https');

const targetDir = path.join(__dirname, 'public', 'images');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const images = [
  {
    name: 'ratan_tata_heritage.jpg',
    url: 'https://www.tata.com/content/dam/tata/images/heritage/leaders/ratan-tata-heritage.jpg',
    referer: 'https://www.tata.com/'
  },
  {
    name: 'jrd_tata_ratan_tata_heritage.jpg',
    url: 'https://www.tata.com/content/dam/tata/images/heritage/leaders/jrd-tata-ratan-tata-heritage.jpg',
    referer: 'https://www.tata.com/'
  },
  {
    name: 'jlr_merger.jpg',
    url: 'https://www.livemint.com/lm-img/img/2024/10/10/600x338/Acquisition-Of-Jaguar-Land-Rover-By-Tata-Motors_1728511477759.JPG',
    referer: 'https://www.livemint.com/'
  },
  {
    name: 'ratan_tata_and_gary_convis_2008.jpg',
    url: 'https://upload.wikimedia.org/wikipedia/commons/f/ff/Ratan_Tata_and_Gary_Convis_2008.jpg',
    referer: 'https://wikimedia.org/'
  },
  {
    name: 'ratan_tata_2013.jpg',
    url: 'https://upload.wikimedia.org/wikipedia/commons/8/81/Ratan_Tata_2013.jpg',
    referer: 'https://wikimedia.org/'
  },
  {
    name: 'padma_vibhushan.jpg',
    url: 'https://images.hindustantimes.com/img/2024/10/10/600x338/Padma_Vibhushan_Ratan_Tata_1728511512402.JPG',
    referer: 'https://images.hindustantimes.com/'
  },
  {
    name: 'ratan_tata_dogs.jpg',
    url: 'https://images.hindustantimes.com/img/2024/10/09/600x338/Ratan_Tata_dogs_1728500801826_1728500823528.JPG',
    referer: 'https://images.hindustantimes.com/'
  },
  {
    name: 'harvard_business_school.jpg',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Ratan_Tata_at_the_Harvard_Business_School.jpg/1024px-Ratan_Tata_at_the_Harvard_Business_School.jpg',
    referer: 'https://wikimedia.org/'
  },
  {
    name: 'tcs_tribute.jpg',
    url: 'https://images.moneycontrol.com/static-mcnews/2024/10/20241010072517_TCS-Ratan-Tata-tribute.jpg',
    referer: 'https://www.moneycontrol.com/'
  },
  {
    name: 'ratan_tata_chitrakut_2011.jpg',
    url: 'https://upload.wikimedia.org/wikipedia/commons/d/df/Ratan_Tata_Chitrakut_2011.jpg',
    referer: 'https://wikimedia.org/'
  },
  {
    name: 'portrait_checkered_shirt.jpg',
    url: 'https://images.hindustantimes.com/img/2024/10/09/1600x900/PORTRAIT-OF-RATAN-TATA_1728501256372_1728501267499.JPG',
    referer: 'https://images.hindustantimes.com/'
  },
  {
    name: 'tribute_banner.jpg',
    url: 'https://www.tata.com/content/dam/tata/images/newsroom/ratan_tata_tribute_banner.jpg',
    referer: 'https://www.tata.com/'
  },
  {
    name: 'ratan_tata_2021.jpg',
    url: 'https://images.livemint.com/img/2021/11/19/1140x641/Ratan_Tata_1637330543594_1637330560868.jpg',
    referer: 'https://www.livemint.com/'
  },
  {
    name: 'landing_banner.jpg',
    url: 'https://www.tata.com/content/dam/tata/images/home_page/ratan_tata_landing_banner.jpg',
    referer: 'https://www.tata.com/'
  },
  {
    name: 'instagram_dogs.jpg',
    url: 'https://images.livemint.com/img/2020/05/20/600x338/Ratan_Tata_instagram_1589947936647_1589947936906.JPG',
    referer: 'https://www.livemint.com/'
  },
  {
    name: 'leader_banner.jpg',
    url: 'https://www.tata.com/content/dam/tata/images/about-us/heritage/leaders/ratan_tata_leader_banner.jpg',
    referer: 'https://www.tata.com/'
  },
  {
    name: 'painting_portrait.jpg',
    url: 'https://upload.wikimedia.org/wikipedia/commons/e/ee/Ratan_Tata_painting_portrait.jpg',
    referer: 'https://wikimedia.org/'
  },
  {
    name: 'bloomberg_interview.jpg',
    url: 'https://images.livemint.com/img/2024/10/10/1140x641/Bloomberg_1728511674391_1728511696016.jpg',
    referer: 'https://www.livemint.com/'
  },
  {
    name: 'air_india_tribute.jpg',
    url: 'https://images.hindustantimes.com/img/2021/10/08/550x309/Air_India_Ratan_Tata_1633696515438_1633696525791.jpeg',
    referer: 'https://images.hindustantimes.com/'
  }
];

function download(img) {
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(img.url);
    const options = {
      hostname: parsedUrl.hostname,
      path: parsedUrl.pathname + parsedUrl.search,
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 RatanTataTributeApp/1.0',
        'Referer': img.referer,
        'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8'
      },
      timeout: 10000
    };

    const dest = path.join(targetDir, img.name);
    const file = fs.createWriteStream(dest);

    const req = https.get(options, (res) => {
      if (res.statusCode !== 200) {
        file.close();
        fs.unlinkSync(dest);
        reject(new Error(`Failed to get '${img.url}' (${res.statusCode} ${res.statusMessage})`));
        return;
      }

      res.pipe(file);

      file.on('finish', () => {
        file.close();
        resolve(dest);
      });
    });

    req.on('error', (err) => {
      file.close();
      try { fs.unlinkSync(dest); } catch (_) {}
      reject(err);
    });

    req.on('timeout', () => {
      req.destroy();
      file.close();
      try { fs.unlinkSync(dest); } catch (_) {}
      reject(new Error(`Request timeout for '${img.url}'`));
    });
  });
}

async function run() {
  console.log('Downloading images to', targetDir);
  const results = [];
  for (const img of images) {
    try {
      console.log(`Downloading ${img.name}...`);
      const dest = await download(img);
      console.log(`  Saved to ${dest}`);
      results.push({ name: img.name, status: 'success' });
    } catch (err) {
      console.error(`  Error downloading ${img.name}: ${err.message}`);
      results.push({ name: img.name, status: 'failed', error: err.message });
    }
  }
  console.log('All downloads complete:', results);
}

run();
