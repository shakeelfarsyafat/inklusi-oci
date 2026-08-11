const https = require('https');

const host = 'inklusi-oci.vercel.app';
const key = '9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c';
const keyLocation = `https://${host}/${key}.txt`;

const urlList = [
  `https://${host}`,
  `https://${host}/tentang`,
  `https://${host}/program`,
  `https://${host}/karya`,
  `https://${host}/berita`,
  `https://${host}/pengetahuan`,
  `https://${host}/galeri`,
  `https://${host}/layanan`,
  `https://${host}/layanan/aspirasi`,
  `https://${host}/layanan/pendampingan`,
  `https://${host}/peta`,
  `https://${host}/layanan/peta`,
  `https://${host}/relawan`,
  `https://${host}/donasi`,
  `https://${host}/kolaborasi`,
  `https://${host}/kontak`,
  `https://${host}/regulasi`,
  `https://${host}/transparansi`,
  `https://${host}/advokasi`,
  `https://${host}/kegiatan`,
  `https://${host}/accessibility`,
];

const payload = JSON.stringify({
  host: host,
  key: key,
  keyLocation: keyLocation,
  urlList: urlList,
});

const engines = ['api.indexnow.org', 'www.bing.com'];

engines.forEach((engine) => {
  const options = {
    hostname: engine,
    port: 443,
    path: '/indexnow',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(payload),
    },
  };

  const req = https.request(options, (res) => {
    console.log(`[${engine}] Status: ${res.statusCode} ${res.statusMessage}`);
    res.on('data', (d) => {
      process.stdout.write(d);
    });
  });

  req.on('error', (e) => {
    console.error(`[${engine}] Error:`, e.message);
  });

  req.write(payload);
  req.end();
});
