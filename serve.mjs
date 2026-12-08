import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=fileURLToPath(new URL('.',import.meta.url));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg','.png':'image/png'};
const server=http.createServer(async(req,res)=>{
 try {
  const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const relative=name==='/'?'index.html':name.slice(1);
  if(relative!=='index.html'&&!/^assets\/[a-z.]+$/.test(relative))throw Error();
  const file=await readFile(path.join(root,relative));
  res.writeHead(200,{'Content-Type':types[path.extname(relative)]});res.end(file);
 }catch{res.writeHead(404);res.end('Not found')}
});
server.listen(Number(process.env.PORT||4173),'127.0.0.1',()=>console.log('请打开 http://127.0.0.1:'+server.address().port));
