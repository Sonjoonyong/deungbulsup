// 시험에 쓰는 꾸러미를 찾아요: 여기 node_modules, 없으면 DBS_NODE, 없으면 전역
const L=[__dirname+'/node_modules',process.env.DBS_NODE,'/opt/node-tools/node_modules'].filter(Boolean);
const path=n=>{for(const d of L){const p=d+'/'+n;if(require('fs').existsSync(p))return p}throw Error('없음: '+n+' (test 폴더에서 npm i 하세요)')};
module.exports=n=>require(path(n));module.exports.path=path;
