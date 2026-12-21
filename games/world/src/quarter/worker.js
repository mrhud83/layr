import {generate,bake} from './scene.js'
self.onmessage=({data})=>{
  const shade=bake(generate(data))
  postMessage(shade,[shade.buffer])
}
