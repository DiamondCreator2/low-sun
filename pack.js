// Download code: gathers every file of the game into one zip, in the browser, and hands it over to be saved. Nothing in it is compressed: pictures and sounds already are
const $=id=>document.getElementById(id),list=(s,dir='')=>s.trim().split(/\s+/).flatMap(n=>{const m=/^(.*)\{(.*)\}(.*)$/.exec(n);if(!m)return[dir+n];const r=/^(\d+)-(\d+)$/.exec(m[2]);return(r?Array.from({length:r[2]-r[1]+1},(_,i)=>+r[1]+i):m[2].split(',')).map(x=>dir+m[1]+x+m[3])});
const pair=(s,e)=>s.split(' ').flatMap(n=>e.map(x=>n+x)).join(' ');
export const FILES=[
  ...list('auto.js body.js car.js clip.js cloth.js cost.js fall.js fx.js game.js land.js lee-canyon.js lee.js light.js lines.js loose.js main.js map.js motion.js noise.js pack.js play.js roads.js rocks.js run-canyon-rocks.js run-canyon.js run-coast.js run-forest.js see.js shaders.js skeleton.js sound.js start.js unpack.js world.js'),
  ...list('packed.json probes.json world.json world_{0-2}.png','assets-canyon/'),
  ...list('packed.json probes.json world.json world_{0-1}.png ta_6.webp tn_6.jpg pd_{0,1,2,4,5,6,15,17,18}.jpg pn_{0,1,2,4,5,6,15,17,18}.jpg '+pair('cliff_side dry_ground_rocks withered_grass',['_d.jpg','_n.jpg']),'assets-forest/'),
  ...list('packed.json probes.json props.json rider.json world.json print.png shore.png waves.png sky.jpg props_0.png rider_{0-2}.png world_{0-2}.png start_{canyon,coast,forest}.webp ta_{0-5}.webp tn_{0-5}.jpg cd_{0-4}.jpg cn_{0-4}.jpg pd_{0-18}.jpg pn_{0-18}.jpg '+pair('arm canvas denim',['_c.jpg','_s.jpg'])+' '+pair('asphalt_01 cliff_side dry_ground_rocks rock_face_03 rocks_ground_02 withered_grass worn_asphalt',['_d.jpg','_n.jpg'])
    +' board_{a,b,c,d}.mp3 brake.mp3 car_{a,b}.mp3 cloth.mp3 cone_{a,b}.mp3 dig.mp3 dirt_{a,b,c}.mp3 drag_{a,b}.mp3 fall_{a,b,c}.mp3 gull_{a,b}.mp3 helm_{a,b}.mp3 horn.mp3 joint_{a,b}.mp3 limb_{a,b,c,d}.mp3 pass_{a,b,c}.mp3 pebble_{a,b}.mp3 post.mp3 puck.mp3 rock.mp3 roll_{a,b}.mp3 sea.mp3 slide_{a,b}.mp3 stone_{a,b,c,d}.mp3 wind_{a,b}.mp3 wood.mp3','assets/')];
const README=`LOW SUN: the complete game

TO PLAY
The game has to be opened through a small web server. Double-clicking index.html will not work.
You need Python 3 (python.org) and a browser with WebGPU, such as a current Chrome or Edge.

  Windows: double-click start-windows.bat
  Mac:     open Terminal in this folder and run:  sh start-mac-linux.sh
  Linux:   the same as Mac

Then open http://localhost:8000 in your browser. Close the window to stop.

KEYS
Left/Right steer, Up tuck, Space slide, J or E jump, O auto ride, R start over, N another course, P pause, M mute, Q smoother or sharper picture

WHERE THINGS ARE
index.html       the page, its styles and the text on screen
game.js          riding, jumping, the rivals (RIVALS: names, speed, shirts), traffic
play.js          keys, messages, the finish screen
run-*.js         the three courses
main.js          drawing.  shaders.js: the graphics code, with the shirt colors (tint)
rocks.js         rockfalls, fallen trees, cones
sound.js         sound
assets*/         pictures, sounds and 3D shapes

CREDITS
Low Sun was created by @brandongalang. This copy adds Gribo, Gary, race places, jumping and auto ride.
No license comes with it, so ask him before you share or sell it.
`;
const OWN=[['README.txt',README],['start-windows.bat','@echo off\r\ncd /d "%~dp0"\r\nstart "" http://localhost:8000\r\npy -3 -m http.server 8000 || python -m http.server 8000\r\npause\r\n'],['start-mac-linux.sh','#!/bin/sh\ncd "$(dirname "$0")"\necho "Open http://localhost:8000 in your browser"\npython3 -m http.server 8000\n']];
const TAB=Uint32Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^n>>>1:n>>>1;return n>>>0}),crc=b=>{let c=~0;for(let i=0;i<b.length;i++)c=TAB[(c^b[i])&255]^c>>>8;return~c>>>0};
export const zip=files=>{const out=[],dir=[],T=new TextEncoder;let at=0,size=0;for(const[name,b]of files){const n=T.encode('low-sun/'+name),c=crc(b),head=(central)=>{const v=new DataView(new ArrayBuffer(central?46:30)),o=central?2:0;v.setUint32(0,central?0x02014b50:0x04034b50,true);if(central)v.setUint16(4,20,true);v.setUint16(4+o,20,true);v.setUint16(12+o,0x5d9c,true);v.setUint32(14+o,c,true);v.setUint32(18+o,b.length,true);v.setUint32(22+o,b.length,true);v.setUint16(26+o,n.length,true);if(central)v.setUint32(42,at,true);return new Uint8Array(v.buffer)};
    out.push(head(false),n,b);const h=head(true);dir.push(h,n);size+=h.length+n.length;at+=30+n.length+b.length}
  const e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,size,true);e.setUint32(16,at,true);return new Blob([...out,...dir,e.buffer],{type:'application/zip'})};
const get=async n=>{for(let t=1;;t++)try{const r=await fetch(n);if(!r.ok)throw new Error('answer '+r.status);return new Uint8Array(await r.arrayBuffer())}catch(e){if(t>2)throw new Error(n);await new Promise(f=>setTimeout(f,600*t))}};
// page.txt is index.html as it was written, since the place that shows the page may add things of its own to it
export const gather=async tell=>{const l=[['index.html','page.txt'],['page.txt','page.txt'],...FILES.map(f=>[f,f])],o=[];let next=0,done=0;await Promise.all(Array.from({length:6},async()=>{while(next<l.length){const i=next++;o[i]=[l[i][0],await get(l[i][1])];tell?.(++done/l.length)}}));return zip([...OWN.map(([n,t])=>[n,new TextEncoder().encode(t)]),...o])};
export const button=()=>{const b=$('s_zip');let blob=null,busy=false;b.onclick=async()=>{if(busy)return;busy=true;try{blob??=await gather(x=>b.textContent=`Packing ${Math.floor(x*100)}%`);b.textContent='Saving';const dl=await window.claude?.use?.('downloads');
      if(dl)await dl.save({filename:'low-sun-code.zip',data:blob});else if(window.claude){b.textContent='Saving is not available here';busy=false;return}else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='low-sun-code.zip';a.click()}b.textContent='Saved. Download again'}
    catch(e){console.error(e);b.textContent=e?.code==='host_unavailable'?'Open this on a computer to save it':blob?'Save the zip':'Did not finish. Try again'}busy=false}};
