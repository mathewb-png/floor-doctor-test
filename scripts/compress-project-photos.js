const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const assetsDir =
  'C:/Users/matcb/.cursor/projects/c-Users-matcb-Projects-my-website/assets';
const outDir = path.join(__dirname, '..', 'img');

const jobs = [
  {
    src: 'c__Users_matcb_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_IMG_8340-7cd60c64-9a2a-4e6f-b15d-77359e1e68db.png',
    out: 'vinyl-tile-accent-wall.webp',
    category: 'vinyl-tile',
  },
  {
    src: 'c__Users_matcb_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_IMG_5797-6ad337f2-420c-4f99-a005-e57396286f92.png',
    out: 'vinyl-tile-commercial-gym-01.webp',
    category: 'vinyl-tile',
  },
  {
    src: 'c__Users_matcb_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_IMG_5867-26fe8544-c365-48a2-bf24-01acbfa6da3c.png',
    out: 'vinyl-tile-commercial-gym-02.webp',
    category: 'vinyl-tile',
  },
  {
    src: 'c__Users_matcb_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_IMG_5794-d59830e4-604c-4203-8f25-4fe7ac67fe1a.png',
    out: 'vinyl-tile-commercial-platform.webp',
    category: 'vinyl-tile',
  },
  {
    src: 'c__Users_matcb_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_IMG_8480-45d6b879-6a5b-4067-b5a1-f69680df80ed.png',
    out: 'vinyl-tile-stairs.webp',
    category: 'vinyl-tile',
  },
  {
    src: 'c__Users_matcb_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_IMG_5805-16f6ecd1-73c7-425c-b521-921a2d150a28.png',
    out: 'vinyl-tile-commercial-showroom.webp',
    category: 'vinyl-tile',
  },
  {
    src: 'c__Users_matcb_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_IMG_5858-5719b0f3-4c74-4da2-938a-da3f83ece4b0.png',
    out: 'hardwood-rustic-cabin.webp',
    category: 'hardwood',
  },
  {
    src: 'c__Users_matcb_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_IMG_5863-dbd03071-b6b9-431e-b3c8-d3bf0a931101.png',
    out: 'hardwood-wide-plank.webp',
    category: 'hardwood',
  },
  {
    src: 'c__Users_matcb_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_IMG_8403-f84db16a-ba10-48d1-a75d-a6c8a18c8f4d.png',
    out: 'tile-bathroom-laundry-chevron.webp',
    category: 'tile',
  },
  {
    src: 'c__Users_matcb_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_IMG_8402-87976ab9-5fc0-4fe8-9cf6-cb8eec2e3b69.png',
    out: 'tile-bathroom-master-suite.webp',
    category: 'tile',
  },
  {
    src: 'c__Users_matcb_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_78165038228__0BFAF4E7-9B25-4042-B156-C165E25F6EAA-349c69bf-ae66-4eb1-bee4-18a2e1f49458.png',
    out: 'tile-bathroom-walk-in-shower.webp',
    category: 'tile',
  },
  {
    src: 'c__Users_matcb_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_77067961545__4495E60C-366E-48A2-8E3E-8DBC17392ECD-368becdc-cba9-4f5c-a972-e6f377ef4150.png',
    out: 'tile-bathroom-shower-pebble-band.webp',
    category: 'tile',
  },
  {
    src: 'c__Users_matcb_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_78744364225__F27C8262-365E-423E-A76B-55876580854F-1572bd23-0c9b-4925-8dc0-41b879f85aad.png',
    out: 'tile-bathroom-shower-mosaic-niche.webp',
    category: 'tile',
  },
  {
    src: 'c__Users_matcb_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_IMG_8343-d9ac12c1-fda0-490f-b5f0-e7218478c884.png',
    out: 'patio-stone-flagstone-walkway.webp',
    category: 'patio-stone',
  },
];

async function run() {
  fs.mkdirSync(outDir, { recursive: true });
  for (const job of jobs) {
    const input = path.join(assetsDir, job.src);
    const output = path.join(outDir, job.out);
    const before = fs.statSync(input).size;
    await sharp(input)
      .rotate()
      .resize({ width: 1400, withoutEnlargement: true })
      .webp({ quality: 82, effort: 4 })
      .toFile(output);
    const after = fs.statSync(output).size;
    console.log(
      `${job.out}: ${(before / 1024).toFixed(0)}KB -> ${(after / 1024).toFixed(0)}KB (${job.category})`
    );
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
