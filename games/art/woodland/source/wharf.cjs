process.chdir(__dirname)
require('sharp')('../previews/Old-Town-Alexandria.png').extract({left:1570,top:606,width:1580,height:1860}).jpeg({quality:94}).toFile('../previews/King-Street-Wharf.jpg')
