import{readFileSync as r,writeFileSync as w,mkdirSync as d,readdirSync as D}from'fs';
import{join as J}from'path';
var I=process.env.MAKEFUN_INPUT_DIR,O=process.env.MAKEFUN_OUTPUT_DIR,K=(c,r)=>r*32+c;
var E={D:{e:'#DIV/0!'},V:{e:'#VALUE!'},R:{e:'#REF!'},N:{e:'#NAME?'},A:{e:'#N/A'},M:{e:'#NUM!'},C:{e:'#CIRC!'}};
var e=v=>v&&v.e,N=v=>v&&v.q?E.V:v;
var co=s=>s[0]==="'"?s.slice(1):/^-?\d+(\.\d+)?$/.test(s)?+s:{TRUE:!0,FALSE:!1}[s]??s;
var ce=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
var RG=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|([A-Z][1-9]\d{0,2}(?::[A-Z][1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
var P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
var C={'=':q=>q===0,'<>':q=>q!==0,'<':q=>q<0,'>':q=>q>0,'<=':q=>q<=0,'>=':q=>q>=0};
var at,cr=new Set,ing=new Set,TS,II,id;
function op(v){return TS[II]&&TS[II][5]===v}
function pr(){var t=TS[II++],p,z,w,A,f,a,b;
if(t[1])return+t[1];if(t[2])return t[2].slice(1,-1).replaceAll('""','"');
if(t[3]){p=t[3].split(':');a=ce(p[0]);b=ce(p[1]||p[0]);z={c1:Math.min(a.c,b.c),r1:Math.min(a.r,b.r),c2:Math.max(a.c,b.c),r2:Math.max(a.r,b.r)};if(!p[1])return cv(z.c1,z.r1);z.q=1;return z}
w=t[4]&&t[4].toUpperCase();
if(w){if(w==='TRUE'||w==='FALSE')return w==='TRUE';if(op('(')){II++;A=[];if(!op(')')){A.push(ex(1));while(op(',')){II++;A.push(ex(1))}}op(')')&&II++;f=F[w];return f?f(A):E.N}return E.N}
if(t[5]==='('){z=ex(1);op(')')&&II++;return z}
return E.V}
function pf(){var a,z,n,o;
if(op('-')||op('+')){o=TS[II++][5];z=pf();if(o==='+')return z;n=tn(z);return e(n)?n:n===0?0:-n}
a=pr();while(op('%')){II++;n=tn(a);a=e(n)?n:n/100}return a}
function ex(m){var a=pf(),o;while(TS[II]&&TS[II][5]&&P[TS[II][5]]>=m){o=TS[II++][5];a=bn(o,a,ex(P[o]+1))}return a}
function ev(T){var a=TS,b=II,z;TS=T;II=0;z=ex(1);TS=a;II=b;return z}
function bk(t){var o=[];for(var l of t.split('\n'))if(l){var b=l.indexOf('\t');o.push({ref:l.slice(0,b),c:l.charCodeAt(0)-64,r:+l.slice(1,b),s:l.slice(b+1)})}return o}
function sh(c){at={};for(var x of c){var f=x.s[0]==='=';at[K(x.c,x.r)]={...x,ts:f?[...x.s.slice(1).replaceAll('$','').matchAll(RG)]:null,v:f?undefined:co(x.s)}}}
function cv(c,r){var x=at[K(c,r)],a,i;if(!x)return null;if(!x.ts)return x.v;if(cr.has(x))return E.C;if(ing.has(x)){a=[...ing];i=a.indexOf(x);for(;i<a.length;i++)cr.add(a[i]);return E.C}if(x.v===undefined){ing.add(x);x.v=rs(ev(x.ts));ing.delete(x)}return x.v}
var rs=v=>v===null?0:N(v),fn=x=>isFinite(x)?x:E.M;
var NR=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(%?)$/i;
function tn(v){var m;v=N(v);if(typeof v==='number'||v===null||e(v))return v===null?0:v;if(typeof v==='boolean')return v?1:0;m=NR.exec(v.trim());return m?(m[2]?+m[1]/100:+m[1]):E.V}
var nt=n=>n===0?'0':String(+n.toPrecision(15));
function tx(v){v=N(v);if(typeof v==='string'||v===null||e(v))return v===null?'':v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return nt(v)}
function tb(v){var u;v=N(v);if(typeof v==='boolean'||e(v))return v;if(v===null)return!1;if(typeof v==='number')return v!==0;u=v.toUpperCase();return u==='TRUE'?!0:u==='FALSE'?!1:E.V}
var rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;function or(a,b){var x,y;if(a===null||b===null){if(a===null&&b===null)return 0;a=a===null?[0,'',!1][rk(b)]:a;b=b===null?[0,'',!1][rk(a)]:b}x=rk(a);y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
var sa=(a,b)=>a!==null&&b!==null&&!e(a)&&!e(b)&&rk(a)===rk(b),rc=v=>v&&v.q?v:null;
function cs(q){var o=[];for(var r=q.r1;r<=q.r2;r++)for(var c=q.c1;c<=q.c2;c++)o.push(cv(c,r));return o}function ns(A){var o=[];for(var a of A){var q=rc(a),v=q?cs(q):[tn(a)];for(var x of v){if(e(x))return x;if(typeof x==='number')o.push(x)}}return o}
var wh=v=>e(v)?v:v|0;function vl(a){var v=N(a[0]),q;if(e(v))return v;if(v===null)return E.A;q=rc(a[1]);return q?[v,q]:E.V}
function lk(v,l,t){var f=-1,k,x,o;v=N(v);for(k=0;k<l.length;k++){x=l[k];if(!sa(x,v))continue;o=or(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f}
function ag(a,t){var x=ns(a),s,n;if(e(x))return x;if(t===1&&!x.length)return E.D;s=t===2?1/0:t===3?-1/0:0;for(n of x)s=t===2?Math.min(s,n):t===3?Math.max(s,n):s+n;return t===1?fn(s/x.length):t>1&&!isFinite(s)?0:s}
var F={SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{var n=0,x,q,v;for(x of a){q=rc(x);if(q){for(v of cs(q))if(typeof v==='number')n++}else if(typeof x==='number'||typeof x==='boolean'||typeof x==='string'&&!e(tn(x)))n++}return n},
IF:a=>{var c=tb(a[0]);if(e(c))return c;return c?a[1]:a.length===3?a[2]:!1},
VLOOKUP:a=>{var z=vl(a),v,q,c,p,k;if(e(z))return z;v=z[0];q=z[1];c=wh(tn(a[2]));if(e(c))return c;p=a.length===4?tb(a[3]):!0;if(e(p))return p;if(c>q.c2-q.c1+1)return E.R;k=lk(v,cs({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),p?1:0);return k<0?E.A:cv(q.c1+c-1,q.r1+k)},
INDEX:a=>{var q=rc(a[0]),r,c;if(!q)return E.V;r=wh(tn(a[1]));if(e(r))return r;c=1;if(a.length===3){c=wh(tn(a[2]));if(e(c))return c}else if(q.r1===q.r2&&q.c2>q.c1){c=r;r=1}if(r<1||c<1)return E.V;if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return E.R;return cv(q.c1+c-1,q.r1+r-1)},
MATCH:a=>{var z=vl(a),v,q,t,k;if(e(z))return z;v=z[0];q=z[1];t=1;if(a.length===3){t=wh(tn(a[2]));if(e(t))return t;t=Math.sign(t)}if(q.r1!==q.r2&&q.c1!==q.c2)return E.A;k=lk(v,cs(q),t);return k<0?E.A:k+1},
CONCAT:a=>{var s='',x,q,v,t;for(x of a){q=rc(x);for(v of q?cs(q):[x]){t=tx(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,!0),RIGHT:a=>sd(a,!1),LEN:a=>{var t=tx(a[0]);return e(t)?t:t.length},
DATE:a=>{var p=[],x,n,y,m,d,s;for(x of a){n=wh(tn(x));if(e(n))return n;p.push(n)}y=p[0];m=p[1];d=p[2];if(y<1900||y>9999)return E.M;s=ds(y,m,d);return s<61||s>2958465?E.M:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){var t=tx(a[0]);if(e(t))return t;var n=a.length===2?wh(tn(a[1])):1;if(e(n))return n;return l?t.slice(0,n):n===0?'':t.slice(-n)}function pt(a,k){var n=tn(a[0]);if(e(n))return n;n=n|0;if(n<61||n>2958465)return E.M;return cvl(n)[k]}
function bn(o,a,b){var s,t,x,y,p;a=N(a);b=N(b);
if(o==='&'){s=tx(a);if(e(s))return s;t=tx(b);return e(t)?t:s+t}
if(C[o]){if(e(a))return a;if(e(b))return b;return C[o](or(a,b))}
x=tn(a);if(e(x))return x;y=tn(b);if(e(y))return y;
if(o==='+')return fn(x+y);if(o==='-')return fn(x-y);if(o==='*')return fn(x*y);
if(o==='/')return y===0?E.D:fn(x/y);if(!x)return y<0?E.D:y?0:E.M;p=x**y;return isNaN(p)?E.M:fn(p)}
var EP=Date.UTC(1899,11,30),ds=(y,m,d)=>(Date.UTC(y,m-1,d)-EP)/864e5;
function cvl(z){var t=new Date(EP+z*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]}function fm(v){return e(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):v===null?'0':String(v===0?0:v)}
for(id of D(I)){sh(bk(r(J(I,id,'workbook.txt'),'utf8')));var o='';for(var k in at){var c=at[k];if(c.ts)o+=c.ref+'\t'+fm(cv(c.c,c.r))+'\n'}
var p=J(O,id);d(p,{recursive:true});w(p+'/values.txt',o)}
