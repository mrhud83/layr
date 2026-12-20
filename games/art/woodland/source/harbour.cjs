process.chdir(__dirname+'/../editor')
const fs=require('fs'),{createCanvas:make,loadImage}=require('@napi-rs/canvas')
const code=['map','art','pen','guild','scene','etch'].map(f=>fs.readFileSync(f+'.js','utf8')).join('\n')
Promise.all(['ink.png','houses.png'].map(f=>loadImage(f))).then(([sheet,houses])=>{
new Function('make','sheet','houses','fs',code+`
for(let [name,x,y,s] of [['Harbour',781,792,1.6],['Bridge',663,620,3.8],['Fair',899,1170,5.1]]){
let m=haven(),c=make(2048,2048),g=c.getContext('2d');g.translate(1024,1024);g.scale(s,s);g.translate(-x,-y);land(g,m,paper(make(376,376)));objects(g,m,0,0);fs.writeFileSync('../previews/LAYR-'+name+'.png',c.toBuffer('image/png'))}`)(make,sheet,houses,fs)})
