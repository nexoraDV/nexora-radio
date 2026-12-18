/* Writes homebrew.json, the repository that Homebrew Channel reads, from the latest GitHub release.
   Runs by itself after every release (.github/workflows/homebrew.yml). Usage: node homebrew/update.js release.json */
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const raw = 'https://raw.githubusercontent.com/nexoraDV/nexora-radio/main/';
const rel = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const version = (/^v(\d+\.\d+\.\d+)$/.exec(rel.tag_name) || [])[1];
const ipk = (rel.assets || []).find(a => /\.ipk$/.test(a.name)), hash = ipk && (/^sha256:([0-9a-f]{64})$/.exec(ipk.digest || '') || [])[1];
if (!version || !ipk || !hash) { console.error('No usable .ipk in release ' + rel.tag_name + ', homebrew.json stays as it is'); process.exit(1); }
const app = { id: 'com.nexora.radio', title: 'Nexora Radio', iconUri: raw + 'app/largeIcon.png' };
const list = {
  paging: { page: 1, count: 1, maxPage: 1, itemsTotal: 1 },
  packages: [{
    ...app, pool: 'main', category: 'multimedia',
    shortDescription: 'Internet radio from around the world, with song titles, covers and eight styles (public beta)',
    fullDescriptionUrl: raw + 'homebrew/description.html',
    manifest: {
      ...app, version, type: 'web', appDescription: 'Internet radio', rootRequired: false,
      sourceUrl: 'https://github.com/nexoraDV/nexora-radio',
      ipkUrl: ipk.browser_download_url, ipkHash: { sha256: hash }, ipkSize: ipk.size
    }
  }]
};
fs.writeFileSync(path.join(root, 'homebrew.json'), JSON.stringify(list, null, 2) + '\n');
console.log('homebrew.json: version ' + version);
