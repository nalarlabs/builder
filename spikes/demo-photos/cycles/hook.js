// Runs before any model code: notes on every material which functions made it, e.g. "satin<satinDress". materials.py picks the finish from that.
Error.stackTraceLimit=30;
const SKIP=/^(mat|new |Array\.|Object\.|window|Module|Mesh|eval|async|boot|<anonymous>)/;
window.onMat=m=>{const f=[];for(const l of new Error().stack.split('\n').slice(2)){const k=l.match(/at (?:Object\.)?([\w$-]+)(?: \[as [^\]]+\])? \(/);if(!k||SKIP.test(k[1]))continue;const n=k[1].replace(/\d+$/,'');if(n==='build'||n==='stage'){if(!f.length)f.push(n);break}if(f.at(-1)!==n)f.push(n)}m.userData.from=f.join('<')||'scene'};
