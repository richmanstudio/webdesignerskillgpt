// Optional pixel difference for PNGs; not a design score. npm install --no-save pngjs in a test workspace.
'use strict';
const fs=require('node:fs'),path=require('node:path');
function compare(a,b,threshold=16){
  if(a.width!==b.width||a.height!==b.height)throw Error('Image dimensions differ; recapture under identical conditions');
  if(!Number.isInteger(threshold)||threshold<0||threshold>255)throw Error('Threshold must be 0–255');
  const data=Buffer.alloc(a.data.length);let changed=0;
  for(let i=0;i<a.data.length;i+=4){
    const different=Math.max(...[0,1,2,3].map(c=>Math.abs(a.data[i+c]-b.data[i+c])))>threshold;
    if(different){changed++;data[i]=235;data[i+1]=35;data[i+2]=75;}else{const gray=Math.round((a.data[i]+a.data[i+1]+a.data[i+2])/3*.45+140);data[i]=data[i+1]=data[i+2]=gray;}data[i+3]=255;
  }
  return {width:a.width,height:a.height,changed,total:a.width*a.height,percentage:changed/(a.width*a.height)*100,data};
}
module.exports={compare};
if(require.main===module){
  try{
    const [before,after,out,raw='16']=process.argv.slice(2);if(!before||!after||!out)throw Error('Usage: compare-images.cjs before.png after.png output.png [threshold]');
    if([before,after].some(f=>path.resolve(f)===path.resolve(out)))throw Error('Output must differ from inputs');
    const {PNG}=require(require.resolve('pngjs',{paths:[process.cwd(),__dirname]}));
    const r=compare(PNG.sync.read(fs.readFileSync(before)),PNG.sync.read(fs.readFileSync(after)),Number(raw));
    const {data,...summary}=r;fs.mkdirSync(path.dirname(path.resolve(out)),{recursive:true});fs.writeFileSync(out,PNG.sync.write({width:r.width,height:r.height,data}));console.log(JSON.stringify(summary,null,2));
  }catch(e){console.error(e.message);process.exitCode=1;}
}
