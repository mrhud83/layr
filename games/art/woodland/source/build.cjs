process.chdir(__dirname)
const fs=require('fs')
const code=['art.js','pen.js','guild.js','export.js','terrain.js','pieces.js'].map(n=>fs.readFileSync(n,'utf8')).join('\n')
new Function('require',code.replace("shadow='#28395067'","shadow='#00000000'").replace("c.save();c.translate(6,9);quill(c,seed).block(-W*.5,-H*.5,W,H,shadow,.1);c.restore()","").replaceAll('#302d2850','#00000000').replaceAll('#29262066','#00000000').replaceAll('#27272970','#00000000'))(require)
