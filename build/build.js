// Builds ../dist with code that older TV browsers understand (Chromium 38 / webOS 3 and up)
const fs=require('fs'),path=require('path'),b=require('@babel/core'),acorn=require('acorn');
const A=path.join(__dirname,'..','app'),D=path.join(__dirname,'..','dist');
fs.rmSync(D,{recursive:true,force:true});fs.cpSync(A,D,{recursive:true});
const t=f=>b.transformSync(fs.readFileSync(f,'utf8'),{presets:[[require.resolve('@babel/preset-env'),{targets:{chrome:'38'},modules:false}]],configFile:false,babelrc:false,sourceType:'script',compact:false}).code;
fs.writeFileSync(D+'/app.js',t(A+'/app.js'));
const N=__dirname+'/node_modules/';
fs.writeFileSync(D+'/polyfill.js',[N+'core-js-bundle/minified.js',N+'whatwg-fetch/dist/fetch.umd.js',N+'abortcontroller-polyfill/dist/umd-polyfill.js'].map(f=>fs.readFileSync(f,'utf8').replace(/\/\/# sourceMappingURL.*/g,'')).join(';\n'));
for(const f of [D+'/app.js',D+'/polyfill.js',D+'/countries.js',D+'/qr.js',D+'/languages.js',A+'/../service/service.js'])acorn.parse(fs.readFileSync(f,'utf8'),{ecmaVersion:f.includes('app.js')?6:5});
console.log('Build OK: dist/');
