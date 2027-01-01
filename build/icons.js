// Draws the icons and the share picture as SVG with the same pen as the game.   node icons.js outdir
const fs=require('fs'),path=require('path');require('../pp.js');const PP=globalThis.PP,o=process.argv[2];fs.mkdirSync(o,{recursive:true});
const icon=(z)=>{const p=PP.svgPen();PP.pete(p,{x:256,y:262,s:z,noHands:1,mouth:.75,look:[.15,-.1]});return p.svg('0 0 512 512')};
const bg=(s,r)=>s.replace('>',`><rect width="512" height="512" rx="${r}" fill="#8fe3d6"/>`);
fs.writeFileSync(path.join(o,'icon.svg'),bg(icon(1.5),110));fs.writeFileSync(path.join(o,'mask.svg'),bg(icon(1.18),0));
const p=PP.svgPen();for(const[x,y,r]of[[90,90,40],[1120,120,60],[1020,520,34],[180,540,50],[600,70,26]])PP.bubble(p,x,y,r);PP.pete(p,{x:330,y:390,s:1.35,mouth:.7,look:[.5,0],armR:[62,-70]});PP.polly(p,{x:850,y:380,s:1.2,mouth:.5,look:[-.5,0]});
fs.writeFileSync(path.join(o,'share.svg'),p.svg('0 0 1200 630').replace('>','><rect width="1200" height="630" fill="#8fe3d6"/>'));
