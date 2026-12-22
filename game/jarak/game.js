(()=>{var _0=Object.create;var Zl=Object.defineProperty;var y0=Object.getOwnPropertyDescriptor;var x0=Object.getOwnPropertyNames;var v0=Object.getPrototypeOf,b0=Object.prototype.hasOwnProperty;var Yf=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},io=(n,e)=>{for(var t in e)Zl(n,t,{get:e[t],enumerable:!0})},M0=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of x0(e))!b0.call(n,r)&&r!==t&&Zl(n,r,{get:()=>e[r],enumerable:!(i=y0(e,r))||i.enumerable});return n};var Kl=(n,e,t)=>(t=n!=null?_0(v0(n)):{},M0(e||!n||!n.__esModule?Zl(t,"default",{value:n,enumerable:!0}):t,n));var Kp=Yf((Jp,Zp)=>{var $p=(function(){var n=function(M,A){var b=236,y=17,v=M,R=t[A],E=null,m=0,g=null,S=[],I={},w=function(X,O){m=v*4+17,E=(function(F){for(var G=new Array(F),$=0;$<F;$+=1){G[$]=new Array(F);for(var K=0;K<F;K+=1)G[$][K]=null}return G})(m),P(0,0),P(m-7,0),P(0,m-7),V(),N(),Z(X,O),v>=7&&z(X),g==null&&(g=Pe(v,R,S)),ne(g,O)},P=function(X,O){for(var F=-1;F<=7;F+=1)if(!(X+F<=-1||m<=X+F))for(var G=-1;G<=7;G+=1)O+G<=-1||m<=O+G||(0<=F&&F<=6&&(G==0||G==6)||0<=G&&G<=6&&(F==0||F==6)||2<=F&&F<=4&&2<=G&&G<=4?E[X+F][O+G]=!0:E[X+F][O+G]=!1)},D=function(){for(var X=0,O=0,F=0;F<8;F+=1){w(!0,F);var G=r.getLostPoint(I);(F==0||X>G)&&(X=G,O=F)}return O},N=function(){for(var X=8;X<m-8;X+=1)E[X][6]==null&&(E[X][6]=X%2==0);for(var O=8;O<m-8;O+=1)E[6][O]==null&&(E[6][O]=O%2==0)},V=function(){for(var X=r.getPatternPosition(v),O=0;O<X.length;O+=1)for(var F=0;F<X.length;F+=1){var G=X[O],$=X[F];if(E[G][$]==null)for(var K=-2;K<=2;K+=1)for(var be=-2;be<=2;be+=1)K==-2||K==2||be==-2||be==2||K==0&&be==0?E[G+K][$+be]=!0:E[G+K][$+be]=!1}},z=function(X){for(var O=r.getBCHTypeNumber(v),F=0;F<18;F+=1){var G=!X&&(O>>F&1)==1;E[Math.floor(F/3)][F%3+m-8-3]=G}for(var F=0;F<18;F+=1){var G=!X&&(O>>F&1)==1;E[F%3+m-8-3][Math.floor(F/3)]=G}},Z=function(X,O){for(var F=R<<3|O,G=r.getBCHTypeInfo(F),$=0;$<15;$+=1){var K=!X&&(G>>$&1)==1;$<6?E[$][8]=K:$<8?E[$+1][8]=K:E[m-15+$][8]=K}for(var $=0;$<15;$+=1){var K=!X&&(G>>$&1)==1;$<8?E[8][m-$-1]=K:$<9?E[8][15-$-1+1]=K:E[8][15-$-1]=K}E[m-8][8]=!X},ne=function(X,O){for(var F=-1,G=m-1,$=7,K=0,be=r.getMaskFunction(O),Ee=m-1;Ee>0;Ee-=2)for(Ee==6&&(Ee-=1);;){for(var U=0;U<2;U+=1)if(E[G][Ee-U]==null){var ae=!1;K<X.length&&(ae=(X[K]>>>$&1)==1);var J=be(G,Ee-U);J&&(ae=!ae),E[G][Ee-U]=ae,$-=1,$==-1&&(K+=1,$=7)}if(G+=F,G<0||m<=G){G-=F,F=-F;break}}},le=function(X,O){for(var F=0,G=0,$=0,K=new Array(O.length),be=new Array(O.length),Ee=0;Ee<O.length;Ee+=1){var U=O[Ee].dataCount,ae=O[Ee].totalCount-U;G=Math.max(G,U),$=Math.max($,ae),K[Ee]=new Array(U);for(var J=0;J<K[Ee].length;J+=1)K[Ee][J]=255&X.getBuffer()[J+F];F+=U;var se=r.getErrorCorrectPolynomial(ae),re=a(K[Ee],se.getLength()-1),ye=re.mod(se);be[Ee]=new Array(se.getLength()-1);for(var J=0;J<be[Ee].length;J+=1){var de=J+ye.getLength()-be[Ee].length;be[Ee][J]=de>=0?ye.getAt(de):0}}for(var Te=0,J=0;J<O.length;J+=1)Te+=O[J].totalCount;for(var Ge=new Array(Te),ze=0,J=0;J<G;J+=1)for(var Ee=0;Ee<O.length;Ee+=1)J<K[Ee].length&&(Ge[ze]=K[Ee][J],ze+=1);for(var J=0;J<$;J+=1)for(var Ee=0;Ee<O.length;Ee+=1)J<be[Ee].length&&(Ge[ze]=be[Ee][J],ze+=1);return Ge},Pe=function(X,O,F){for(var G=o.getRSBlocks(X,O),$=l(),K=0;K<F.length;K+=1){var be=F[K];$.put(be.getMode(),4),$.put(be.getLength(),r.getLengthInBits(be.getMode(),X)),be.write($)}for(var Ee=0,K=0;K<G.length;K+=1)Ee+=G[K].dataCount;if($.getLengthInBits()>Ee*8)throw"code length overflow. ("+$.getLengthInBits()+">"+Ee*8+")";for($.getLengthInBits()+4<=Ee*8&&$.put(0,4);$.getLengthInBits()%8!=0;)$.putBit(!1);for(;!($.getLengthInBits()>=Ee*8||($.put(b,8),$.getLengthInBits()>=Ee*8));)$.put(y,8);return le($,G)};I.addData=function(X,O){O=O||"Byte";var F=null;switch(O){case"Numeric":F=c(X);break;case"Alphanumeric":F=u(X);break;case"Byte":F=h(X);break;case"Kanji":F=f(X);break;default:throw"mode:"+O}S.push(F),g=null},I.isDark=function(X,O){if(X<0||m<=X||O<0||m<=O)throw X+","+O;return E[X][O]},I.getModuleCount=function(){return m},I.make=function(){if(v<1){for(var X=1;X<40;X++){for(var O=o.getRSBlocks(X,R),F=l(),G=0;G<S.length;G++){var $=S[G];F.put($.getMode(),4),F.put($.getLength(),r.getLengthInBits($.getMode(),X)),$.write(F)}for(var K=0,G=0;G<O.length;G++)K+=O[G].dataCount;if(F.getLengthInBits()<=K*8)break}v=X}w(!1,D())},I.createTableTag=function(X,O){X=X||2,O=typeof O>"u"?X*4:O;var F="";F+='<table style="',F+=" border-width: 0px; border-style: none;",F+=" border-collapse: collapse;",F+=" padding: 0px; margin: "+O+"px;",F+='">',F+="<tbody>";for(var G=0;G<I.getModuleCount();G+=1){F+="<tr>";for(var $=0;$<I.getModuleCount();$+=1)F+='<td style="',F+=" border-width: 0px; border-style: none;",F+=" border-collapse: collapse;",F+=" padding: 0px; margin: 0px;",F+=" width: "+X+"px;",F+=" height: "+X+"px;",F+=" background-color: ",F+=I.isDark(G,$)?"#000000":"#ffffff",F+=";",F+='"/>';F+="</tr>"}return F+="</tbody>",F+="</table>",F},I.createSvgTag=function(X,O,F,G){var $={};typeof arguments[0]=="object"&&($=arguments[0],X=$.cellSize,O=$.margin,F=$.alt,G=$.title),X=X||2,O=typeof O>"u"?X*4:O,F=typeof F=="string"?{text:F}:F||{},F.text=F.text||null,F.id=F.text?F.id||"qrcode-description":null,G=typeof G=="string"?{text:G}:G||{},G.text=G.text||null,G.id=G.text?G.id||"qrcode-title":null;var K=I.getModuleCount()*X+O*2,be,Ee,U,ae,J="",se;for(se="l"+X+",0 0,"+X+" -"+X+",0 0,-"+X+"z ",J+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',J+=$.scalable?"":' width="'+K+'px" height="'+K+'px"',J+=' viewBox="0 0 '+K+" "+K+'" ',J+=' preserveAspectRatio="xMinYMin meet"',J+=G.text||F.text?' role="img" aria-labelledby="'+je([G.id,F.id].join(" ").trim())+'"':"",J+=">",J+=G.text?'<title id="'+je(G.id)+'">'+je(G.text)+"</title>":"",J+=F.text?'<description id="'+je(F.id)+'">'+je(F.text)+"</description>":"",J+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',J+='<path d="',U=0;U<I.getModuleCount();U+=1)for(ae=U*X+O,be=0;be<I.getModuleCount();be+=1)I.isDark(U,be)&&(Ee=be*X+O,J+="M"+Ee+","+ae+se);return J+='" stroke="transparent" fill="black"/>',J+="</svg>",J},I.createDataURL=function(X,O){X=X||2,O=typeof O>"u"?X*4:O;var F=I.getModuleCount()*X+O*2,G=O,$=F-O;return p(F,F,function(K,be){if(G<=K&&K<$&&G<=be&&be<$){var Ee=Math.floor((K-G)/X),U=Math.floor((be-G)/X);return I.isDark(U,Ee)?0:1}else return 1})},I.createImgTag=function(X,O,F){X=X||2,O=typeof O>"u"?X*4:O;var G=I.getModuleCount()*X+O*2,$="";return $+="<img",$+=' src="',$+=I.createDataURL(X,O),$+='"',$+=' width="',$+=G,$+='"',$+=' height="',$+=G,$+='"',F&&($+=' alt="',$+=je(F),$+='"'),$+="/>",$};var je=function(X){for(var O="",F=0;F<X.length;F+=1){var G=X.charAt(F);switch(G){case"<":O+="&lt;";break;case">":O+="&gt;";break;case"&":O+="&amp;";break;case'"':O+="&quot;";break;default:O+=G;break}}return O},Le=function(X){var O=1;X=typeof X>"u"?O*2:X;var F=I.getModuleCount()*O+X*2,G=X,$=F-X,K,be,Ee,U,ae,J={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},se={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},re="";for(K=0;K<F;K+=2){for(Ee=Math.floor((K-G)/O),U=Math.floor((K+1-G)/O),be=0;be<F;be+=1)ae="\u2588",G<=be&&be<$&&G<=K&&K<$&&I.isDark(Ee,Math.floor((be-G)/O))&&(ae=" "),G<=be&&be<$&&G<=K+1&&K+1<$&&I.isDark(U,Math.floor((be-G)/O))?ae+=" ":ae+="\u2588",re+=X<1&&K+1>=$?se[ae]:J[ae];re+=`
`}return F%2&&X>0?re.substring(0,re.length-F-1)+Array(F+1).join("\u2580"):re.substring(0,re.length-1)};return I.createASCII=function(X,O){if(X=X||1,X<2)return Le(O);X-=1,O=typeof O>"u"?X*2:O;var F=I.getModuleCount()*X+O*2,G=O,$=F-O,K,be,Ee,U,ae=Array(X+1).join("\u2588\u2588"),J=Array(X+1).join("  "),se="",re="";for(K=0;K<F;K+=1){for(Ee=Math.floor((K-G)/X),re="",be=0;be<F;be+=1)U=1,G<=be&&be<$&&G<=K&&K<$&&I.isDark(Ee,Math.floor((be-G)/X))&&(U=0),re+=U?ae:J;for(Ee=0;Ee<X;Ee+=1)se+=re+`
`}return se.substring(0,se.length-1)},I.renderTo2dContext=function(X,O){O=O||2;for(var F=I.getModuleCount(),G=0;G<F;G++)for(var $=0;$<F;$++)X.fillStyle=I.isDark(G,$)?"black":"white",X.fillRect(G*O,$*O,O,O)},I};n.stringToBytesFuncs={default:function(M){for(var A=[],b=0;b<M.length;b+=1){var y=M.charCodeAt(b);A.push(y&255)}return A}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(M,A){var b=(function(){for(var v=T(M),R=function(){var N=v.read();if(N==-1)throw"eof";return N},E=0,m={};;){var g=v.read();if(g==-1)break;var S=R(),I=R(),w=R(),P=String.fromCharCode(g<<8|S),D=I<<8|w;m[P]=D,E+=1}if(E!=A)throw E+" != "+A;return m})(),y=63;return function(v){for(var R=[],E=0;E<v.length;E+=1){var m=v.charCodeAt(E);if(m<128)R.push(m);else{var g=b[v.charAt(E)];typeof g=="number"?(g&255)==g?R.push(g):(R.push(g>>>8),R.push(g&255)):R.push(y)}}return R}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},i={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},r=(function(){var M=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],A=1335,b=7973,y=21522,v={},R=function(E){for(var m=0;E!=0;)m+=1,E>>>=1;return m};return v.getBCHTypeInfo=function(E){for(var m=E<<10;R(m)-R(A)>=0;)m^=A<<R(m)-R(A);return(E<<10|m)^y},v.getBCHTypeNumber=function(E){for(var m=E<<12;R(m)-R(b)>=0;)m^=b<<R(m)-R(b);return E<<12|m},v.getPatternPosition=function(E){return M[E-1]},v.getMaskFunction=function(E){switch(E){case i.PATTERN000:return function(m,g){return(m+g)%2==0};case i.PATTERN001:return function(m,g){return m%2==0};case i.PATTERN010:return function(m,g){return g%3==0};case i.PATTERN011:return function(m,g){return(m+g)%3==0};case i.PATTERN100:return function(m,g){return(Math.floor(m/2)+Math.floor(g/3))%2==0};case i.PATTERN101:return function(m,g){return m*g%2+m*g%3==0};case i.PATTERN110:return function(m,g){return(m*g%2+m*g%3)%2==0};case i.PATTERN111:return function(m,g){return(m*g%3+(m+g)%2)%2==0};default:throw"bad maskPattern:"+E}},v.getErrorCorrectPolynomial=function(E){for(var m=a([1],0),g=0;g<E;g+=1)m=m.multiply(a([1,s.gexp(g)],0));return m},v.getLengthInBits=function(E,m){if(1<=m&&m<10)switch(E){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+E}else if(m<27)switch(E){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+E}else if(m<41)switch(E){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+E}else throw"type:"+m},v.getLostPoint=function(E){for(var m=E.getModuleCount(),g=0,S=0;S<m;S+=1)for(var I=0;I<m;I+=1){for(var w=0,P=E.isDark(S,I),D=-1;D<=1;D+=1)if(!(S+D<0||m<=S+D))for(var N=-1;N<=1;N+=1)I+N<0||m<=I+N||D==0&&N==0||P==E.isDark(S+D,I+N)&&(w+=1);w>5&&(g+=3+w-5)}for(var S=0;S<m-1;S+=1)for(var I=0;I<m-1;I+=1){var V=0;E.isDark(S,I)&&(V+=1),E.isDark(S+1,I)&&(V+=1),E.isDark(S,I+1)&&(V+=1),E.isDark(S+1,I+1)&&(V+=1),(V==0||V==4)&&(g+=3)}for(var S=0;S<m;S+=1)for(var I=0;I<m-6;I+=1)E.isDark(S,I)&&!E.isDark(S,I+1)&&E.isDark(S,I+2)&&E.isDark(S,I+3)&&E.isDark(S,I+4)&&!E.isDark(S,I+5)&&E.isDark(S,I+6)&&(g+=40);for(var I=0;I<m;I+=1)for(var S=0;S<m-6;S+=1)E.isDark(S,I)&&!E.isDark(S+1,I)&&E.isDark(S+2,I)&&E.isDark(S+3,I)&&E.isDark(S+4,I)&&!E.isDark(S+5,I)&&E.isDark(S+6,I)&&(g+=40);for(var z=0,I=0;I<m;I+=1)for(var S=0;S<m;S+=1)E.isDark(S,I)&&(z+=1);var Z=Math.abs(100*z/m/m-50)/5;return g+=Z*10,g},v})(),s=(function(){for(var M=new Array(256),A=new Array(256),b=0;b<8;b+=1)M[b]=1<<b;for(var b=8;b<256;b+=1)M[b]=M[b-4]^M[b-5]^M[b-6]^M[b-8];for(var b=0;b<255;b+=1)A[M[b]]=b;var y={};return y.glog=function(v){if(v<1)throw"glog("+v+")";return A[v]},y.gexp=function(v){for(;v<0;)v+=255;for(;v>=256;)v-=255;return M[v]},y})();function a(M,A){if(typeof M.length>"u")throw M.length+"/"+A;var b=(function(){for(var v=0;v<M.length&&M[v]==0;)v+=1;for(var R=new Array(M.length-v+A),E=0;E<M.length-v;E+=1)R[E]=M[E+v];return R})(),y={};return y.getAt=function(v){return b[v]},y.getLength=function(){return b.length},y.multiply=function(v){for(var R=new Array(y.getLength()+v.getLength()-1),E=0;E<y.getLength();E+=1)for(var m=0;m<v.getLength();m+=1)R[E+m]^=s.gexp(s.glog(y.getAt(E))+s.glog(v.getAt(m)));return a(R,0)},y.mod=function(v){if(y.getLength()-v.getLength()<0)return y;for(var R=s.glog(y.getAt(0))-s.glog(v.getAt(0)),E=new Array(y.getLength()),m=0;m<y.getLength();m+=1)E[m]=y.getAt(m);for(var m=0;m<v.getLength();m+=1)E[m]^=s.gexp(s.glog(v.getAt(m))+R);return a(E,0).mod(v)},y}var o=(function(){var M=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],A=function(v,R){var E={};return E.totalCount=v,E.dataCount=R,E},b={},y=function(v,R){switch(R){case t.L:return M[(v-1)*4+0];case t.M:return M[(v-1)*4+1];case t.Q:return M[(v-1)*4+2];case t.H:return M[(v-1)*4+3];default:return}};return b.getRSBlocks=function(v,R){var E=y(v,R);if(typeof E>"u")throw"bad rs block @ typeNumber:"+v+"/errorCorrectionLevel:"+R;for(var m=E.length/3,g=[],S=0;S<m;S+=1)for(var I=E[S*3+0],w=E[S*3+1],P=E[S*3+2],D=0;D<I;D+=1)g.push(A(w,P));return g},b})(),l=function(){var M=[],A=0,b={};return b.getBuffer=function(){return M},b.getAt=function(y){var v=Math.floor(y/8);return(M[v]>>>7-y%8&1)==1},b.put=function(y,v){for(var R=0;R<v;R+=1)b.putBit((y>>>v-R-1&1)==1)},b.getLengthInBits=function(){return A},b.putBit=function(y){var v=Math.floor(A/8);M.length<=v&&M.push(0),y&&(M[v]|=128>>>A%8),A+=1},b},c=function(M){var A=e.MODE_NUMBER,b=M,y={};y.getMode=function(){return A},y.getLength=function(E){return b.length},y.write=function(E){for(var m=b,g=0;g+2<m.length;)E.put(v(m.substring(g,g+3)),10),g+=3;g<m.length&&(m.length-g==1?E.put(v(m.substring(g,g+1)),4):m.length-g==2&&E.put(v(m.substring(g,g+2)),7))};var v=function(E){for(var m=0,g=0;g<E.length;g+=1)m=m*10+R(E.charAt(g));return m},R=function(E){if("0"<=E&&E<="9")return E.charCodeAt(0)-48;throw"illegal char :"+E};return y},u=function(M){var A=e.MODE_ALPHA_NUM,b=M,y={};y.getMode=function(){return A},y.getLength=function(R){return b.length},y.write=function(R){for(var E=b,m=0;m+1<E.length;)R.put(v(E.charAt(m))*45+v(E.charAt(m+1)),11),m+=2;m<E.length&&R.put(v(E.charAt(m)),6)};var v=function(R){if("0"<=R&&R<="9")return R.charCodeAt(0)-48;if("A"<=R&&R<="Z")return R.charCodeAt(0)-65+10;switch(R){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+R}};return y},h=function(M){var A=e.MODE_8BIT_BYTE,b=M,y=n.stringToBytes(M),v={};return v.getMode=function(){return A},v.getLength=function(R){return y.length},v.write=function(R){for(var E=0;E<y.length;E+=1)R.put(y[E],8)},v},f=function(M){var A=e.MODE_KANJI,b=M,y=n.stringToBytesFuncs.SJIS;if(!y)throw"sjis not supported.";(function(E,m){var g=y(E);if(g.length!=2||(g[0]<<8|g[1])!=m)throw"sjis not supported."})("\u53CB",38726);var v=y(M),R={};return R.getMode=function(){return A},R.getLength=function(E){return~~(v.length/2)},R.write=function(E){for(var m=v,g=0;g+1<m.length;){var S=(255&m[g])<<8|255&m[g+1];if(33088<=S&&S<=40956)S-=33088;else if(57408<=S&&S<=60351)S-=49472;else throw"illegal char at "+(g+1)+"/"+S;S=(S>>>8&255)*192+(S&255),E.put(S,13),g+=2}if(g<m.length)throw"illegal char at "+(g+1)},R},d=function(){var M=[],A={};return A.writeByte=function(b){M.push(b&255)},A.writeShort=function(b){A.writeByte(b),A.writeByte(b>>>8)},A.writeBytes=function(b,y,v){y=y||0,v=v||b.length;for(var R=0;R<v;R+=1)A.writeByte(b[R+y])},A.writeString=function(b){for(var y=0;y<b.length;y+=1)A.writeByte(b.charCodeAt(y))},A.toByteArray=function(){return M},A.toString=function(){var b="";b+="[";for(var y=0;y<M.length;y+=1)y>0&&(b+=","),b+=M[y];return b+="]",b},A},x=function(){var M=0,A=0,b=0,y="",v={},R=function(m){y+=String.fromCharCode(E(m&63))},E=function(m){if(!(m<0)){if(m<26)return 65+m;if(m<52)return 97+(m-26);if(m<62)return 48+(m-52);if(m==62)return 43;if(m==63)return 47}throw"n:"+m};return v.writeByte=function(m){for(M=M<<8|m&255,A+=8,b+=1;A>=6;)R(M>>>A-6),A-=6},v.flush=function(){if(A>0&&(R(M<<6-A),M=0,A=0),b%3!=0)for(var m=3-b%3,g=0;g<m;g+=1)y+="="},v.toString=function(){return y},v},T=function(M){var A=M,b=0,y=0,v=0,R={};R.read=function(){for(;v<8;){if(b>=A.length){if(v==0)return-1;throw"unexpected end of file./"+v}var m=A.charAt(b);if(b+=1,m=="=")return v=0,-1;if(m.match(/^\s$/))continue;y=y<<6|E(m.charCodeAt(0)),v+=6}var g=y>>>v-8&255;return v-=8,g};var E=function(m){if(65<=m&&m<=90)return m-65;if(97<=m&&m<=122)return m-97+26;if(48<=m&&m<=57)return m-48+52;if(m==43)return 62;if(m==47)return 63;throw"c:"+m};return R},_=function(M,A){var b=M,y=A,v=new Array(M*A),R={};R.setPixel=function(S,I,w){v[I*b+S]=w},R.write=function(S){S.writeString("GIF87a"),S.writeShort(b),S.writeShort(y),S.writeByte(128),S.writeByte(0),S.writeByte(0),S.writeByte(0),S.writeByte(0),S.writeByte(0),S.writeByte(255),S.writeByte(255),S.writeByte(255),S.writeString(","),S.writeShort(0),S.writeShort(0),S.writeShort(b),S.writeShort(y),S.writeByte(0);var I=2,w=m(I);S.writeByte(I);for(var P=0;w.length-P>255;)S.writeByte(255),S.writeBytes(w,P,255),P+=255;S.writeByte(w.length-P),S.writeBytes(w,P,w.length-P),S.writeByte(0),S.writeString(";")};var E=function(S){var I=S,w=0,P=0,D={};return D.write=function(N,V){if(N>>>V)throw"length over";for(;w+V>=8;)I.writeByte(255&(N<<w|P)),V-=8-w,N>>>=8-w,P=0,w=0;P=N<<w|P,w=w+V},D.flush=function(){w>0&&I.writeByte(P)},D},m=function(S){for(var I=1<<S,w=(1<<S)+1,P=S+1,D=g(),N=0;N<I;N+=1)D.add(String.fromCharCode(N));D.add(String.fromCharCode(I)),D.add(String.fromCharCode(w));var V=d(),z=E(V);z.write(I,P);var Z=0,ne=String.fromCharCode(v[Z]);for(Z+=1;Z<v.length;){var le=String.fromCharCode(v[Z]);Z+=1,D.contains(ne+le)?ne=ne+le:(z.write(D.indexOf(ne),P),D.size()<4095&&(D.size()==1<<P&&(P+=1),D.add(ne+le)),ne=le)}return z.write(D.indexOf(ne),P),z.write(w,P),z.flush(),V.toByteArray()},g=function(){var S={},I=0,w={};return w.add=function(P){if(w.contains(P))throw"dup key:"+P;S[P]=I,I+=1},w.size=function(){return I},w.indexOf=function(P){return S[P]},w.contains=function(P){return typeof S[P]<"u"},w};return R},p=function(M,A,b){for(var y=_(M,A),v=0;v<A;v+=1)for(var R=0;R<M;R+=1)y.setPixel(R,v,b(R,v));var E=d();y.write(E);for(var m=x(),g=E.toByteArray(),S=0;S<g.length;S+=1)m.writeByte(g[S]);return m.flush(),"data:image/gif;base64,"+m};return n})();(function(){$p.stringToBytesFuncs["UTF-8"]=function(n){function e(t){for(var i=[],r=0;r<t.length;r++){var s=t.charCodeAt(r);s<128?i.push(s):s<2048?i.push(192|s>>6,128|s&63):s<55296||s>=57344?i.push(224|s>>12,128|s>>6&63,128|s&63):(r++,s=65536+((s&1023)<<10|t.charCodeAt(r)&1023),i.push(240|s>>18,128|s>>12&63,128|s>>6&63,128|s&63))}return i}return e(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof Jp=="object"&&(Zp.exports=n())})(function(){return $p})});var lf=Yf((WS,cf)=>{"use strict";var ge={};ge.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};ge.localCName=ge.generateIdentifier();ge.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};ge.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};ge.getDescription=function(n){let e=ge.splitSections(n);return e&&e[0]};ge.getMediaSections=function(n){let e=ge.splitSections(n);return e.shift(),e};ge.matchPrefix=function(n,e){return ge.splitLines(n).filter(t=>t.indexOf(e)===0)};ge.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};ge.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};ge.parseIceOptions=function(n){return n.substring(14).split(" ")};ge.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};ge.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};ge.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};ge.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};ge.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[r,...s]=t[i].trim().split("=");e[r.trim()]=s.length?s.join("="):void 0}return e};ge.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(r=>{n.parameters[r]!==void 0?i.push(r+"="+n.parameters[r]):i.push(r)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};ge.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};ge.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};ge.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};ge.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};ge.getMid=function(n){let e=ge.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};ge.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};ge.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:ge.matchPrefix(n+e,"a=fingerprint:").map(ge.parseFingerprint)}};ge.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};ge.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};ge.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?ge.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};ge.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};ge.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};ge.getCryptoParameters=function(n,e){return ge.matchPrefix(n+e,"a=crypto:").map(ge.parseCryptoLine)};ge.getIceParameters=function(n,e){let t=ge.matchPrefix(n+e,"a=ice-ufrag:")[0],i=ge.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};ge.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};ge.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=ge.splitLines(n)[0].split(" ");e.profile=i[2];for(let s=3;s<i.length;s++){let a=i[s],o=ge.matchPrefix(n,"a=rtpmap:"+a+" ")[0];if(o){let l=ge.parseRtpMap(o),c=ge.matchPrefix(n,"a=fmtp:"+a+" ");switch(l.parameters=c.length?ge.parseFmtp(c[0]):{},l.rtcpFeedback=ge.matchPrefix(n,"a=rtcp-fb:"+a+" ").map(ge.parseRtcpFb),e.codecs.push(l),l.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(l.name.toUpperCase());break;default:break}}}ge.matchPrefix(n,"a=extmap:").forEach(s=>{e.headerExtensions.push(ge.parseExtmap(s))});let r=ge.matchPrefix(n,"a=rtcp-fb:* ").map(ge.parseRtcpFb);return e.codecs.forEach(s=>{r.forEach(a=>{s.rtcpFeedback.find(l=>l.type===a.type&&l.parameter===a.parameter)||s.rtcpFeedback.push(a)})}),e};ge.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(r=>r.preferredPayloadType!==void 0?r.preferredPayloadType:r.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(r=>{t+=ge.writeRtpMap(r),t+=ge.writeFmtp(r),t+=ge.writeRtcpFb(r)});let i=0;return e.codecs.forEach(r=>{r.maxptime>i&&(i=r.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(r=>{t+=ge.writeExtmap(r)}),t};ge.parseRtpEncodingParameters=function(n){let e=[],t=ge.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,r=t.fecMechanisms.indexOf("ULPFEC")!==-1,s=ge.matchPrefix(n,"a=ssrc:").map(u=>ge.parseSsrcMedia(u)).filter(u=>u.attribute==="cname"),a=s.length>0&&s[0].ssrc,o,l=ge.matchPrefix(n,"a=ssrc-group:FID").map(u=>u.substring(17).split(" ").map(f=>parseInt(f,10)));l.length>0&&l[0].length>1&&l[0][0]===a&&(o=l[0][1]),t.codecs.forEach(u=>{if(u.name.toUpperCase()==="RTX"&&u.parameters.apt){let h={ssrc:a,codecPayloadType:parseInt(u.parameters.apt,10)};a&&o&&(h.rtx={ssrc:o}),e.push(h),i&&(h=JSON.parse(JSON.stringify(h)),h.fec={ssrc:a,mechanism:r?"red+ulpfec":"red"},e.push(h))}}),e.length===0&&a&&e.push({ssrc:a});let c=ge.matchPrefix(n,"b=");return c.length&&(c[0].indexOf("b=TIAS:")===0?c=parseInt(c[0].substring(7),10):c[0].indexOf("b=AS:")===0?c=parseInt(c[0].substring(5),10)*1e3*.95-2e3*8:c=void 0,e.forEach(u=>{u.maxBitrate=c})),e};ge.parseRtcpParameters=function(n){let e={},t=ge.matchPrefix(n,"a=ssrc:").map(s=>ge.parseSsrcMedia(s)).filter(s=>s.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=ge.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let r=ge.matchPrefix(n,"a=rtcp-mux");return e.mux=r.length>0,e};ge.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};ge.parseMsid=function(n){let e,t=ge.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=ge.matchPrefix(n,"a=ssrc:").map(r=>ge.parseSsrcMedia(r)).filter(r=>r.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};ge.parseSctpDescription=function(n){let e=ge.parseMLine(n),t=ge.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let r=ge.matchPrefix(n,"a=sctp-port:");if(r.length>0)return{port:parseInt(r[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let s=ge.matchPrefix(n,"a=sctpmap:");if(s.length>0){let a=s[0].substring(10).split(" ");return{port:parseInt(a[0],10),protocol:a[1],maxMessageSize:i}}};ge.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};ge.generateSessionId=function(){return Math.random().toString().substr(2,22)};ge.writeSessionBoilerplate=function(n,e,t){let i,r=e!==void 0?e:2;return n?i=n:i=ge.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+r+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};ge.getDirection=function(n,e){let t=ge.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?ge.getDirection(e):"sendrecv"};ge.getKind=function(n){return ge.splitLines(n)[0].split(" ")[0].substring(2)};ge.isRejected=function(n){return n.split(" ",2)[1]==="0"};ge.parseMLine=function(n){let t=ge.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};ge.parseOLine=function(n){let t=ge.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};ge.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=ge.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof cf=="object"&&(cf.exports=ge)});var Ad=0,zu=1,wd=2;var Hu=1,fc=2,Jn=3,pi=0,Kt=1,Xt=2,vi=0,er=1,Vu=2,Gu=3,Wu=4,Cd=5,Li=100,Rd=101,Pd=102,Id=103,kd=104,Dd=200,Ld=201,Ud=202,Nd=203,Lo=204,Uo=205,Fd=206,Od=207,Bd=208,zd=209,Hd=210,Vd=211,Gd=212,Wd=213,Xd=214,dc=0,pc=1,mc=2,tr=3,gc=4,_c=5,yc=6,xc=7,Xu=0,jd=1,qd=2,bi=0,Yd=1,$d=2,Jd=3,Zd=4,Kd=5,Qd=6,ep=7;var ju=300,or=301,cr=302,vc=303,bc=304,va=306,No=1e3,Di=1001,Fo=1002,nn=1003,tp=1004;var ba=1005;var On=1006,Mc=1007;var Oi=1008;var Bn=1009,qu=1010,Yu=1011,os=1012,Sc=1013,Bi=1014,zn=1015,cs=1016,Tc=1017,Ec=1018,ls=1020,$u=35902,Ju=35899,Zu=1021,Ku=1022,_n=1023,Gr=1026,us=1027,Ac=1028,wc=1029,Qu=1030,Cc=1031;var Rc=1033,Ma=33776,Sa=33777,Ta=33778,Ea=33779,Pc=35840,Ic=35841,kc=35842,Dc=35843,Lc=36196,Uc=37492,Nc=37496,Fc=37808,Oc=37809,Bc=37810,zc=37811,Hc=37812,Vc=37813,Gc=37814,Wc=37815,Xc=37816,jc=37817,qc=37818,Yc=37819,$c=37820,Jc=37821,Zc=36492,Kc=36494,Qc=36495,el=36283,tl=36284,nl=36285,il=36286;var Gs=2300,Oo=2301,ko=2302,wu=2400,Cu=2401,Ru=2402;var np=3200,ip=3201;var eh=0,rp=1,Mi="",Tn="srgb",nr="srgb-linear",Ws="linear",gt="srgb";var Qi=7680;var Pu=519,sp=512,ap=513,op=514,th=515,cp=516,lp=517,up=518,hp=519,Iu=35044;var nh="300 es",Fn=2e3,Xs=2001;var mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Do=Math.PI/180,Bo=180/Math.PI;function hs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function S0(n,e){return(n%e+e)%e}function Ql(n,e,t){return(1-t)*n+t*e}function ks(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ve=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=s[a+0],d=s[a+1],x=s[a+2],T=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=x,e[t+3]=T;return}if(h!==T||l!==f||c!==d||u!==x){let _=1-o,p=l*f+c*d+u*x+h*T,M=p>=0?1:-1,A=1-p*p;if(A>Number.EPSILON){let y=Math.sqrt(A),v=Math.atan2(y,p*M);_=Math.sin(_*v)/y,o=Math.sin(o*v)/y}let b=o*M;if(l=l*_+f*b,c=c*_+d*b,u=u*_+x*b,h=h*_+T*b,_===1-o){let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[a],f=s[a+1],d=s[a+2],x=s[a+3];return e[t]=o*x+u*h+l*d-c*f,e[t+1]=l*x+u*f+c*h-o*d,e[t+2]=c*x+u*d+o*f-l*h,e[t+3]=u*x-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(s/2),f=l(i/2),d=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=f*u*h+c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h-f*d*x;break;case"YXZ":this._x=f*u*h+c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h+f*d*x;break;case"ZXY":this._x=f*u*h-c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h-f*d*x;break;case"ZYX":this._x=f*u*h-c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h+f*d*x;break;case"YZX":this._x=f*u*h+c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h-f*d*x;break;case"XZY":this._x=f*u*h-c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($f.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($f.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return eu.copy(this).projectOnVector(e),this.sub(eu)}reflect(e){return this.sub(eu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eu=new H,$f=new Jt,nt=class n{constructor(e,t,i,r,s,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],x=i[8],T=r[0],_=r[3],p=r[6],M=r[1],A=r[4],b=r[7],y=r[2],v=r[5],R=r[8];return s[0]=a*T+o*M+l*y,s[3]=a*_+o*A+l*v,s[6]=a*p+o*b+l*R,s[1]=c*T+u*M+h*y,s[4]=c*_+u*A+h*v,s[7]=c*p+u*b+h*R,s[2]=f*T+d*M+x*y,s[5]=f*_+d*A+x*v,s[8]=f*p+d*b+x*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*s,d=c*s-a*l,x=t*h+i*f+r*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/x;return e[0]=h*T,e[1]=(r*c-u*i)*T,e[2]=(o*i-r*a)*T,e[3]=f*T,e[4]=(u*t-r*l)*T,e[5]=(r*s-o*t)*T,e[6]=d*T,e[7]=(i*l-c*t)*T,e[8]=(a*t-i*s)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(tu.makeScale(e,t)),this}rotate(e){return this.premultiply(tu.makeRotation(-e)),this}translate(e,t){return this.premultiply(tu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tu=new nt;function ih(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function js(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fp(){let n=js("canvas");return n.style.display="block",n}var Jf={};function Wr(n){n in Jf||(Jf[n]=!0,console.warn(n))}function dp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Zf=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kf=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T0(){let n={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===gt&&(r.r=di(r.r),r.g=di(r.g),r.b=di(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(r.r=Vr(r.r),r.g=Vr(r.g),r.b=Vr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Mi?Ws:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[nr]:{primaries:e,whitePoint:i,transfer:Ws,toXYZ:Zf,fromXYZ:Kf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:Zf,fromXYZ:Kf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),n}var ut=T0();function di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Rr,zo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Rr===void 0&&(Rr=js("canvas")),Rr.width=e.width,Rr.height=e.height;let r=Rr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Rr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=js("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=di(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(di(t[i]/255)*255):t[i]=di(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},E0=0,Xr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(nu(r[a].image)):s.push(nu(r[a]))}else s=nu(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function nu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var A0=0,iu=new H,mn=class n extends mi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Di,r=Di,s=On,a=Oi,o=_n,l=Bn,c=n.DEFAULT_ANISOTROPY,u=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=hs(),this.name="",this.source=new Xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(iu).x}get height(){return this.source.getSize(iu).y}get depth(){return this.source.getSize(iu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ju)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case No:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case Fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case No:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case Fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=ju;mn.DEFAULT_ANISOTROPY=1;var kt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],x=l[9],T=l[2],_=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-T)<.01&&Math.abs(x-_)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+T)<.1&&Math.abs(x+_)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,b=(d+1)/2,y=(p+1)/2,v=(u+f)/4,R=(h+T)/4,E=(x+_)/4;return A>b&&A>y?A<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(A),r=v/i,s=R/i):b>y?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=v/r,s=E/r):y<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),i=R/s,r=E/s),this.set(i,r,s,t),this}let M=Math.sqrt((_-x)*(_-x)+(h-T)*(h-T)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(_-x)/M,this.y=(h-T)/M,this.z=(f-u)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ho=class extends mi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new mn(r);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Xr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends Ho{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},qs=class extends mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ln):Ln.fromBufferAttribute(s,a),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ro.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ro.copy(i.boundingBox)),ro.applyMatrix4(e.matrixWorld),this.union(ro)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ds),so.subVectors(this.max,Ds),Pr.subVectors(e.a,Ds),Ir.subVectors(e.b,Ds),kr.subVectors(e.c,Ds),wi.subVectors(Ir,Pr),Ci.subVectors(kr,Ir),$i.subVectors(Pr,kr);let t=[0,-wi.z,wi.y,0,-Ci.z,Ci.y,0,-$i.z,$i.y,wi.z,0,-wi.x,Ci.z,0,-Ci.x,$i.z,0,-$i.x,-wi.y,wi.x,0,-Ci.y,Ci.x,0,-$i.y,$i.x,0];return!ru(t,Pr,Ir,kr,so)||(t=[1,0,0,0,1,0,0,0,1],!ru(t,Pr,Ir,kr,so))?!1:(ao.crossVectors(wi,Ci),t=[ao.x,ao.y,ao.z],ru(t,Pr,Ir,kr,so))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oi=[new H,new H,new H,new H,new H,new H,new H,new H],Ln=new H,ro=new Yn,Pr=new H,Ir=new H,kr=new H,wi=new H,Ci=new H,$i=new H,Ds=new H,so=new H,ao=new H,Ji=new H;function ru(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Ji.fromArray(n,s);let o=r.x*Math.abs(Ji.x)+r.y*Math.abs(Ji.y)+r.z*Math.abs(Ji.z),l=e.dot(Ji),c=t.dot(Ji),u=i.dot(Ji);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var w0=new Yn,Ls=new H,su=new H,gi=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):w0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ls.subVectors(e,this.center);let t=Ls.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ls,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ls.copy(e.center).add(su)),this.expandByPoint(Ls.copy(e.center).sub(su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ci=new H,au=new H,oo=new H,Ri=new H,ou=new H,co=new H,cu=new H,jr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){au.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(au);let s=e.distanceTo(t)*.5,a=-this.direction.dot(oo),o=Ri.dot(this.direction),l=-Ri.dot(oo),c=Ri.lengthSq(),u=Math.abs(1-a*a),h,f,d,x;if(u>0)if(h=a*l-o,f=a*o-l,x=s*u,h>=0)if(f>=-x)if(f<=x){let T=1/u;h*=T,f*=T,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-x?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=x?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(au).addScaledVector(oo,f),d}intersectSphere(e,t){ci.subVectors(e.center,this.origin);let i=ci.dot(this.direction),r=ci.dot(ci)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,i,r,s){ou.subVectors(t,e),co.subVectors(i,e),cu.crossVectors(ou,co);let a=this.direction.dot(cu),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ri.subVectors(this.origin,e);let l=o*this.direction.dot(co.crossVectors(Ri,co));if(l<0)return null;let c=o*this.direction.dot(ou.cross(Ri));if(c<0||l+c>a)return null;let u=-o*Ri.dot(cu);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class n{constructor(e,t,i,r,s,a,o,l,c,u,h,f,d,x,T,_){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,h,f,d,x,T,_)}set(e,t,i,r,s,a,o,l,c,u,h,f,d,x,T,_){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=x,p[11]=T,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Dr.setFromMatrixColumn(e,0).length(),s=1/Dr.setFromMatrixColumn(e,1).length(),a=1/Dr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=a*u,d=a*h,x=o*u,T=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+x*c,t[5]=f-T*c,t[9]=-o*l,t[2]=T-f*c,t[6]=x+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,x=c*u,T=c*h;t[0]=f+T*o,t[4]=x*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-x,t[6]=T+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,x=c*u,T=c*h;t[0]=f-T*o,t[4]=-a*h,t[8]=x+d*o,t[1]=d+x*o,t[5]=a*u,t[9]=T-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,x=o*u,T=o*h;t[0]=l*u,t[4]=x*c-d,t[8]=f*c+T,t[1]=l*h,t[5]=T*c+f,t[9]=d*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,x=o*l,T=o*c;t[0]=l*u,t[4]=T-f*h,t[8]=x*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+x,t[10]=f-T*h}else if(e.order==="XZY"){let f=a*l,d=a*c,x=o*l,T=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+T,t[5]=a*u,t[9]=d*h-x,t[2]=x*h-d,t[6]=o*u,t[10]=T*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(C0,e,R0)}lookAt(e,t,i){let r=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Pi.crossVectors(i,Mn),Pi.lengthSq()===0&&(Math.abs(i.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Pi.crossVectors(i,Mn)),Pi.normalize(),lo.crossVectors(Mn,Pi),r[0]=Pi.x,r[4]=lo.x,r[8]=Mn.x,r[1]=Pi.y,r[5]=lo.y,r[9]=Mn.y,r[2]=Pi.z,r[6]=lo.z,r[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],x=i[2],T=i[6],_=i[10],p=i[14],M=i[3],A=i[7],b=i[11],y=i[15],v=r[0],R=r[4],E=r[8],m=r[12],g=r[1],S=r[5],I=r[9],w=r[13],P=r[2],D=r[6],N=r[10],V=r[14],z=r[3],Z=r[7],ne=r[11],le=r[15];return s[0]=a*v+o*g+l*P+c*z,s[4]=a*R+o*S+l*D+c*Z,s[8]=a*E+o*I+l*N+c*ne,s[12]=a*m+o*w+l*V+c*le,s[1]=u*v+h*g+f*P+d*z,s[5]=u*R+h*S+f*D+d*Z,s[9]=u*E+h*I+f*N+d*ne,s[13]=u*m+h*w+f*V+d*le,s[2]=x*v+T*g+_*P+p*z,s[6]=x*R+T*S+_*D+p*Z,s[10]=x*E+T*I+_*N+p*ne,s[14]=x*m+T*w+_*V+p*le,s[3]=M*v+A*g+b*P+y*z,s[7]=M*R+A*S+b*D+y*Z,s[11]=M*E+A*I+b*N+y*ne,s[15]=M*m+A*w+b*V+y*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],x=e[3],T=e[7],_=e[11],p=e[15];return x*(+s*l*h-r*c*h-s*o*f+i*c*f+r*o*d-i*l*d)+T*(+t*l*d-t*c*f+s*a*f-r*a*d+r*c*u-s*l*u)+_*(+t*c*h-t*o*d-s*a*h+i*a*d+s*o*u-i*c*u)+p*(-r*o*u-t*l*h+t*o*f+r*a*h-i*a*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],x=e[12],T=e[13],_=e[14],p=e[15],M=h*_*c-T*f*c+T*l*d-o*_*d-h*l*p+o*f*p,A=x*f*c-u*_*c-x*l*d+a*_*d+u*l*p-a*f*p,b=u*T*c-x*h*c+x*o*d-a*T*d-u*o*p+a*h*p,y=x*h*l-u*T*l-x*o*f+a*T*f+u*o*_-a*h*_,v=t*M+i*A+r*b+s*y;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/v;return e[0]=M*R,e[1]=(T*f*s-h*_*s-T*r*d+i*_*d+h*r*p-i*f*p)*R,e[2]=(o*_*s-T*l*s+T*r*c-i*_*c-o*r*p+i*l*p)*R,e[3]=(h*l*s-o*f*s-h*r*c+i*f*c+o*r*d-i*l*d)*R,e[4]=A*R,e[5]=(u*_*s-x*f*s+x*r*d-t*_*d-u*r*p+t*f*p)*R,e[6]=(x*l*s-a*_*s-x*r*c+t*_*c+a*r*p-t*l*p)*R,e[7]=(a*f*s-u*l*s+u*r*c-t*f*c-a*r*d+t*l*d)*R,e[8]=b*R,e[9]=(x*h*s-u*T*s-x*i*d+t*T*d+u*i*p-t*h*p)*R,e[10]=(a*T*s-x*o*s+x*i*c-t*T*c-a*i*p+t*o*p)*R,e[11]=(u*o*s-a*h*s-u*i*c+t*h*c+a*i*d-t*o*d)*R,e[12]=y*R,e[13]=(u*T*r-x*h*r+x*i*f-t*T*f-u*i*_+t*h*_)*R,e[14]=(x*o*r-a*T*r-x*i*l+t*T*l+a*i*_-t*o*_)*R,e[15]=(a*h*r-u*o*r+u*i*l-t*h*l-a*i*f+t*o*f)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,f=s*c,d=s*u,x=s*h,T=a*u,_=a*h,p=o*h,M=l*c,A=l*u,b=l*h,y=i.x,v=i.y,R=i.z;return r[0]=(1-(T+p))*y,r[1]=(d+b)*y,r[2]=(x-A)*y,r[3]=0,r[4]=(d-b)*v,r[5]=(1-(f+p))*v,r[6]=(_+M)*v,r[7]=0,r[8]=(x+A)*R,r[9]=(_-M)*R,r[10]=(1-(f+T))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Dr.set(r[0],r[1],r[2]).length(),a=Dr.set(r[4],r[5],r[6]).length(),o=Dr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Un.copy(this);let c=1/s,u=1/a,h=1/o;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=h,Un.elements[9]*=h,Un.elements[10]*=h,t.setFromRotationMatrix(Un),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Fn,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r),x,T;if(l)x=s/(a-s),T=a*s/(a-s);else if(o===Fn)x=-(a+s)/(a-s),T=-2*a*s/(a-s);else if(o===Xs)x=-a/(a-s),T=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Fn,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),d=-(i+r)/(i-r),x,T;if(l)x=1/(a-s),T=a/(a-s);else if(o===Fn)x=-2/(a-s),T=-(a+s)/(a-s);else if(o===Xs)x=-1/(a-s),T=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Dr=new H,Un=new dt,C0=new H(0,0,0),R0=new H(1,1,1),Pi=new H,lo=new H,Mn=new H,Qf=new dt,ed=new Jt,gn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Qf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ed.setFromEuler(this),this.setFromQuaternion(ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},P0=0,td=new H,Lr=new Jt,li=new dt,uo=new H,Us=new H,I0=new H,k0=new Jt,nd=new H(1,0,0),id=new H(0,1,0),rd=new H(0,0,1),sd={type:"added"},D0={type:"removed"},Ur={type:"childadded",child:null},lu={type:"childremoved",child:null},Zt=class n extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new gn,i=new Jt,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new dt},normalMatrix:{value:new nt}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.premultiply(Lr),this}rotateX(e){return this.rotateOnAxis(nd,e)}rotateY(e){return this.rotateOnAxis(id,e)}rotateZ(e){return this.rotateOnAxis(rd,e)}translateOnAxis(e,t){return td.copy(e).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nd,e)}translateY(e){return this.translateOnAxis(id,e)}translateZ(e){return this.translateOnAxis(rd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?uo.copy(e):uo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Us,uo,this.up):li.lookAt(uo,Us,this.up),this.quaternion.setFromRotationMatrix(li),r&&(li.extractRotation(r.matrixWorld),Lr.setFromRotationMatrix(li),this.quaternion.premultiply(Lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sd),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(D0),lu.child=e,this.dispatchEvent(lu),lu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sd),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,I0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,k0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=r,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Zt.DEFAULT_UP=new H(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new H,ui=new H,uu=new H,hi=new H,Nr=new H,Fr=new H,ad=new H,hu=new H,fu=new H,du=new H,pu=new kt,mu=new kt,gu=new kt,fi=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Nn.subVectors(e,t),r.cross(Nn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Nn.subVectors(r,t),ui.subVectors(i,t),uu.subVectors(e,t);let a=Nn.dot(Nn),o=Nn.dot(ui),l=Nn.dot(uu),c=ui.dot(ui),u=ui.dot(uu),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,x=(a*u-o*l)*f;return s.set(1-d-x,x,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,hi.x),l.addScaledVector(a,hi.y),l.addScaledVector(o,hi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return pu.setScalar(0),mu.setScalar(0),gu.setScalar(0),pu.fromBufferAttribute(e,t),mu.fromBufferAttribute(e,i),gu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(pu,s.x),a.addScaledVector(mu,s.y),a.addScaledVector(gu,s.z),a}static isFrontFacing(e,t,i,r){return Nn.subVectors(i,t),ui.subVectors(e,t),Nn.cross(ui).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Nn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Nr.subVectors(r,i),Fr.subVectors(s,i),hu.subVectors(e,i);let l=Nr.dot(hu),c=Fr.dot(hu);if(l<=0&&c<=0)return t.copy(i);fu.subVectors(e,r);let u=Nr.dot(fu),h=Fr.dot(fu);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Nr,a);du.subVectors(e,s);let d=Nr.dot(du),x=Fr.dot(du);if(x>=0&&d<=x)return t.copy(s);let T=d*c-l*x;if(T<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(Fr,o);let _=u*x-d*h;if(_<=0&&h-u>=0&&d-x>=0)return ad.subVectors(s,r),o=(h-u)/(h-u+(d-x)),t.copy(r).addScaledVector(ad,o);let p=1/(_+T+f);return a=T*p,o=f*p,t.copy(i).addScaledVector(Nr,a).addScaledVector(Fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},ho={h:0,s:0,l:0};function _u(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ut.workingColorSpace){if(e=S0(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=_u(a,s,e+1/3),this.g=_u(a,s,e),this.b=_u(a,s,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,t=Tn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){let i=pp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=Vr(e.r),this.g=Vr(e.g),this.b=Vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return ut.workingToColorSpace(tn.copy(this),e),Math.round(rt(tn.r*255,0,255))*65536+Math.round(rt(tn.g*255,0,255))*256+Math.round(rt(tn.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(tn.copy(this),t);let i=tn.r,r=tn.g,s=tn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Tn){ut.workingToColorSpace(tn.copy(this),e);let t=tn.r,i=tn.g,r=tn.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(ho);let i=Ql(Ii.h,ho.h,t),r=Ql(Ii.s,ho.s,t),s=Ql(Ii.l,ho.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Ze;Ze.NAMES=pp;var L0=0,_i=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=er,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lo,this.blendDst=Uo,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(i.blending=this.blending),this.side!==pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Lo&&(i.blendSrc=this.blendSrc),this.blendDst!==Uo&&(i.blendDst=this.blendDst),this.blendEquation!==Li&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rn=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new H,fo=new ve,U0=0,Ot=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Iu,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix3(e),this.setXY(t,fo.x,fo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ks(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ks(t,this.array)),t}setX(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ks(t,this.array)),t}setY(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ks(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ks(t,this.array)),t}setW(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array),r=pn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array),r=pn(r,this.array),s=pn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Iu&&(e.usage=this.usage),e}};var Ys=class extends Ot{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var $s=class extends Ot{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Qe=class extends Ot{constructor(e,t,i){super(new Float32Array(e),t,i)}},N0=0,In=new dt,yu=new Zt,Or=new H,Sn=new Yn,Ns=new Yn,Wt=new H,At=class n extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ih(e)?$s:Ys)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new nt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,i){return In.makeTranslation(e,t,i),this.applyMatrix4(In),this}scale(e,t,i){return In.makeScale(e,t,i),this.applyMatrix4(In),this}lookAt(e){return yu.lookAt(e),yu.updateMatrix(),this.applyMatrix4(yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ns.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(Sn.min,Ns.min),Sn.expandByPoint(Wt),Wt.addVectors(Sn.max,Ns.max),Sn.expandByPoint(Wt)):(Sn.expandByPoint(Ns.min),Sn.expandByPoint(Ns.max))}Sn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Wt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Wt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Wt.fromBufferAttribute(o,c),l&&(Or.fromBufferAttribute(e,c),Wt.add(Or)),r=Math.max(r,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<i.count;E++)o[E]=new H,l[E]=new H;let c=new H,u=new H,h=new H,f=new ve,d=new ve,x=new ve,T=new H,_=new H;function p(E,m,g){c.fromBufferAttribute(i,E),u.fromBufferAttribute(i,m),h.fromBufferAttribute(i,g),f.fromBufferAttribute(s,E),d.fromBufferAttribute(s,m),x.fromBufferAttribute(s,g),u.sub(c),h.sub(c),d.sub(f),x.sub(f);let S=1/(d.x*x.y-x.x*d.y);isFinite(S)&&(T.copy(u).multiplyScalar(x.y).addScaledVector(h,-d.y).multiplyScalar(S),_.copy(h).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(S),o[E].add(T),o[m].add(T),o[g].add(T),l[E].add(_),l[m].add(_),l[g].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let E=0,m=M.length;E<m;++E){let g=M[E],S=g.start,I=g.count;for(let w=S,P=S+I;w<P;w+=3)p(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let A=new H,b=new H,y=new H,v=new H;function R(E){y.fromBufferAttribute(r,E),v.copy(y);let m=o[E];A.copy(m),A.sub(y.multiplyScalar(y.dot(m))).normalize(),b.crossVectors(v,m);let S=b.dot(l[E])<0?-1:1;a.setXYZW(E,A.x,A.y,A.z,S)}for(let E=0,m=M.length;E<m;++E){let g=M[E],S=g.start,I=g.count;for(let w=S,P=S+I;w<P;w+=3)R(e.getX(w+0)),R(e.getX(w+1)),R(e.getX(w+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new H,s=new H,a=new H,o=new H,l=new H,c=new H,u=new H,h=new H;if(e)for(let f=0,d=e.count;f<d;f+=3){let x=e.getX(f+0),T=e.getX(f+1),_=e.getX(f+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,T),a.fromBufferAttribute(t,_),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,_),o.add(u),l.add(u),c.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(T,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,x=0;for(let T=0,_=l.length;T<_;T++){o.isInterleavedBufferAttribute?d=l[T]*o.data.stride+o.offset:d=l[T]*u;for(let p=0;p<u;p++)f[x++]=c[d++]}return new Ot(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},od=new dt,Zi=new jr,po=new gi,cd=new H,mo=new H,go=new H,_o=new H,xu=new H,yo=new H,ld=new H,xo=new H,ct=class extends Zt{constructor(e=new At,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){yo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],h=s[l];u!==0&&(xu.fromBufferAttribute(h,e),a?yo.addScaledVector(xu,u):yo.addScaledVector(xu.sub(t),u))}t.add(yo)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),po.copy(i.boundingSphere),po.applyMatrix4(s),Zi.copy(e.ray).recast(e.near),!(po.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(po,cd)===null||Zi.origin.distanceToSquared(cd)>(e.far-e.near)**2))&&(od.copy(s).invert(),Zi.copy(e.ray).applyMatrix4(od),!(i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,T=f.length;x<T;x++){let _=f[x],p=a[_.materialIndex],M=Math.max(_.start,d.start),A=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let b=M,y=A;b<y;b+=3){let v=o.getX(b),R=o.getX(b+1),E=o.getX(b+2);r=vo(this,p,e,i,c,u,h,v,R,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),T=Math.min(o.count,d.start+d.count);for(let _=x,p=T;_<p;_+=3){let M=o.getX(_),A=o.getX(_+1),b=o.getX(_+2);r=vo(this,a,e,i,c,u,h,M,A,b),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,T=f.length;x<T;x++){let _=f[x],p=a[_.materialIndex],M=Math.max(_.start,d.start),A=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let b=M,y=A;b<y;b+=3){let v=b,R=b+1,E=b+2;r=vo(this,p,e,i,c,u,h,v,R,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),T=Math.min(l.count,d.start+d.count);for(let _=x,p=T;_<p;_+=3){let M=_,A=_+1,b=_+2;r=vo(this,a,e,i,c,u,h,M,A,b),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};function F0(n,e,t,i,r,s,a,o){let l;if(e.side===Kt?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===pi,o),l===null)return null;xo.copy(o),xo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(xo);return c<t.near||c>t.far?null:{distance:c,point:xo.clone(),object:n}}function vo(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,mo),n.getVertexPosition(l,go),n.getVertexPosition(c,_o);let u=F0(n,e,t,i,mo,go,_o,ld);if(u){let h=new H;fi.getBarycoord(ld,mo,go,_o,h),r&&(u.uv=fi.getInterpolatedAttribute(r,o,l,c,h,new ve)),s&&(u.uv1=fi.getInterpolatedAttribute(s,o,l,c,h,new ve)),a&&(u.normal=fi.getInterpolatedAttribute(a,o,l,c,h,new H),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new H,materialIndex:0};fi.getNormal(mo,go,_o,f.normal),u.face=f,u.barycoord=h}return u}var sn=class n extends At{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;x("z","y","x",-1,-1,i,t,e,a,s,0),x("z","y","x",1,-1,i,t,-e,a,s,1),x("x","z","y",1,1,e,i,t,r,a,2),x("x","z","y",1,-1,e,i,-t,r,a,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(h,2));function x(T,_,p,M,A,b,y,v,R,E,m){let g=b/R,S=y/E,I=b/2,w=y/2,P=v/2,D=R+1,N=E+1,V=0,z=0,Z=new H;for(let ne=0;ne<N;ne++){let le=ne*S-w;for(let Pe=0;Pe<D;Pe++){let je=Pe*g-I;Z[T]=je*M,Z[_]=le*A,Z[p]=P,c.push(Z.x,Z.y,Z.z),Z[T]=0,Z[_]=0,Z[p]=v>0?1:-1,u.push(Z.x,Z.y,Z.z),h.push(Pe/R),h.push(1-ne/E),V+=1}}for(let ne=0;ne<E;ne++)for(let le=0;le<R;le++){let Pe=f+le+D*ne,je=f+le+D*(ne+1),Le=f+(le+1)+D*(ne+1),X=f+(le+1)+D*ne;l.push(Pe,je,X),l.push(je,Le,X),z+=6}o.addGroup(d,z,m),d+=z,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function lr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function an(n){let e={};for(let t=0;t<n.length;t++){let i=lr(n[t]);for(let r in i)e[r]=i[r]}return e}function O0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function rh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var mp={clone:lr,merge:an},B0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B0,this.fragmentShader=z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=O0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Js=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new H,ud=new ve,hd=new ve,$t=class extends Js{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,ud,hd),t.subVectors(hd,ud)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Do*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Br=-90,zr=1,Go=class extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new $t(Br,zr,e,t);r.layers=this.layers,this.add(r);let s=new $t(Br,zr,e,t);s.layers=this.layers,this.add(s);let a=new $t(Br,zr,e,t);a.layers=this.layers,this.add(a);let o=new $t(Br,zr,e,t);o.layers=this.layers,this.add(o);let l=new $t(Br,zr,e,t);l.layers=this.layers,this.add(l);let c=new $t(Br,zr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let T=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=T,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Zs=class extends mn{constructor(e=[],t=or,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wo=class extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Zs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new sn(5,5,5),s=new un({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:vi});s.uniforms.tEquirect.value=t;let a=new ct(r,s),o=t.minFilter;return t.minFilter===Oi&&(t.minFilter=On),new Go(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},vt=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},H0={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let T of e.hand.values()){let _=t.getJointPose(T,i),p=this._getHandJoint(c,T);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(H0)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Ks=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ze(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qs=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var $r=class extends mn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=nn,u=nn,h,f){super(null,a,o,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jr=class extends Ot{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hr=new dt,fd=new dt,bo=[],dd=new Yn,V0=new dt,Fs=new ct,Os=new gi,Zr=class extends ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Jr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,V0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hr),dd.copy(e.boundingBox).applyMatrix4(Hr),this.boundingBox.union(dd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hr),Os.copy(e.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(Os)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Fs.geometry=this.geometry,Fs.material=this.material,Fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Os.copy(this.boundingSphere),Os.applyMatrix4(i),e.ray.intersectsSphere(Os)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Hr),fd.multiplyMatrices(i,Hr),Fs.matrixWorld=fd,Fs.raycast(e,bo);for(let a=0,o=bo.length;a<o;a++){let l=bo[a];l.instanceId=s,l.object=this,t.push(l)}bo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new $r(new Float32Array(r*this.count),r,this.count,Ac,zn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vu=new H,G0=new H,W0=new nt,Xn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=vu.subVectors(i,t).cross(G0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(vu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||W0.getNormalMatrix(e),r=this.coplanarPoint(vu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new gi,X0=new ve(.5,.5),Mo=new H,Kr=class{constructor(e=new Xn,t=new Xn,i=new Xn,r=new Xn,s=new Xn,a=new Xn){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fn,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],x=s[8],T=s[9],_=s[10],p=s[11],M=s[12],A=s[13],b=s[14],y=s[15];if(r[0].setComponents(c-a,d-u,p-x,y-M).normalize(),r[1].setComponents(c+a,d+u,p+x,y+M).normalize(),r[2].setComponents(c+o,d+h,p+T,y+A).normalize(),r[3].setComponents(c-o,d-h,p-T,y-A).normalize(),i)r[4].setComponents(l,f,_,b).normalize(),r[5].setComponents(c-l,d-f,p-_,y-b).normalize();else if(r[4].setComponents(c-l,d-f,p-_,y-b).normalize(),t===Fn)r[5].setComponents(c+l,d+f,p+_,y+b).normalize();else if(t===Xs)r[5].setComponents(l,f,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);let t=X0.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Mo.x=r.normal.x>0?e.max.x:e.min.x,Mo.y=r.normal.y>0?e.max.y:e.min.y,Mo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ir=class extends _i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xo=new H,jo=new H,pd=new dt,Bs=new jr,So=new gi,bu=new H,md=new H,qo=class extends Zt{constructor(e=new At,t=new ir){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Xo.fromBufferAttribute(t,r-1),jo.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Xo.distanceTo(jo);e.setAttribute("lineDistance",new Qe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(r),So.radius+=s,e.ray.intersectsSphere(So)===!1)return;pd.copy(r).invert(),Bs.copy(e.ray).applyMatrix4(pd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let T=d,_=x-1;T<_;T+=c){let p=u.getX(T),M=u.getX(T+1),A=To(this,e,Bs,l,p,M,T);A&&t.push(A)}if(this.isLineLoop){let T=u.getX(x-1),_=u.getX(d),p=To(this,e,Bs,l,T,_,x-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let T=d,_=x-1;T<_;T+=c){let p=To(this,e,Bs,l,T,T+1,T);p&&t.push(p)}if(this.isLineLoop){let T=To(this,e,Bs,l,x-1,d,x-1);T&&t.push(T)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function To(n,e,t,i,r,s,a){let o=n.geometry.attributes.position;if(Xo.fromBufferAttribute(o,r),jo.fromBufferAttribute(o,s),t.distanceSqToSegment(Xo,jo,bu,md)>i)return;bu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(bu);if(!(c<e.near||c>e.far))return{distance:c,point:md.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var gd=new H,_d=new H,Qr=class extends qo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)gd.fromBufferAttribute(t,r),_d.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+gd.distanceTo(_d);e.setAttribute("lineDistance",new Qe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ea=class extends mn{constructor(e,t,i=Bi,r,s,a,o=nn,l=nn,c,u=Gr,h=1){if(u!==Gr&&u!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ta=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},En=class n extends At{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,x=i*2+s,T=r+1,_=new H,p=new H;for(let M=0;M<=x;M++){let A=0,b=0,y=0,v=0;if(M<=i){let m=M/i,g=m*Math.PI/2;b=-u-e*Math.cos(g),y=e*Math.sin(g),v=-e*Math.cos(g),A=m*h}else if(M<=i+s){let m=(M-i)/s;b=-u+m*t,y=e,v=0,A=h+m*f}else{let m=(M-i-s)/i,g=m*Math.PI/2;b=u+e*Math.sin(g),y=e*Math.cos(g),v=e*Math.sin(g),A=h+f+m*h}let R=Math.max(0,Math.min(1,A/d)),E=0;M===0?E=.5/r:M===x&&(E=-.5/r);for(let m=0;m<=r;m++){let g=m/r,S=g*Math.PI*2,I=Math.sin(S),w=Math.cos(S);p.x=-y*w,p.y=b,p.z=y*I,o.push(p.x,p.y,p.z),_.set(-y*w,v,y*I),_.normalize(),l.push(_.x,_.y,_.z),c.push(g+E,R)}if(M>0){let m=(M-1)*T;for(let g=0;g<r;g++){let S=m+g,I=m+g+1,w=M*T+g,P=M*T+g+1;a.push(S,I,w),a.push(I,P,w)}}}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},es=class n extends At{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new H,u=new ve;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},An=class n extends At{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],x=0,T=[],_=i/2,p=0;M(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(d,2));function M(){let b=new H,y=new H,v=0,R=(t-e)/i;for(let E=0;E<=s;E++){let m=[],g=E/s,S=g*(t-e)+e;for(let I=0;I<=r;I++){let w=I/r,P=w*l+o,D=Math.sin(P),N=Math.cos(P);y.x=S*D,y.y=-g*i+_,y.z=S*N,h.push(y.x,y.y,y.z),b.set(D,R,N).normalize(),f.push(b.x,b.y,b.z),d.push(w,1-g),m.push(x++)}T.push(m)}for(let E=0;E<r;E++)for(let m=0;m<s;m++){let g=T[m][E],S=T[m+1][E],I=T[m+1][E+1],w=T[m][E+1];(e>0||m!==0)&&(u.push(g,S,w),v+=3),(t>0||m!==s-1)&&(u.push(S,I,w),v+=3)}c.addGroup(p,v,0),p+=v}function A(b){let y=x,v=new ve,R=new H,E=0,m=b===!0?e:t,g=b===!0?1:-1;for(let I=1;I<=r;I++)h.push(0,_*g,0),f.push(0,g,0),d.push(.5,.5),x++;let S=x;for(let I=0;I<=r;I++){let P=I/r*l+o,D=Math.cos(P),N=Math.sin(P);R.x=m*N,R.y=_*g,R.z=m*D,h.push(R.x,R.y,R.z),f.push(0,g,0),v.x=D*.5+.5,v.y=N*.5*g+.5,d.push(v.x,v.y),x++}for(let I=0;I<r;I++){let w=y+I,P=S+I;b===!0?u.push(P,P+1,w):u.push(P+1,P,w),E+=3}c.addGroup(p,E,b===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ts=class n extends An{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ns=class n extends At{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),c(i),u(),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(s.slice(),3)),this.setAttribute("uv",new Qe(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let A=new H,b=new H,y=new H;for(let v=0;v<t.length;v+=3)d(t[v+0],A),d(t[v+1],b),d(t[v+2],y),l(A,b,y,M)}function l(M,A,b,y){let v=y+1,R=[];for(let E=0;E<=v;E++){R[E]=[];let m=M.clone().lerp(b,E/v),g=A.clone().lerp(b,E/v),S=v-E;for(let I=0;I<=S;I++)I===0&&E===v?R[E][I]=m:R[E][I]=m.clone().lerp(g,I/S)}for(let E=0;E<v;E++)for(let m=0;m<2*(v-E)-1;m++){let g=Math.floor(m/2);m%2===0?(f(R[E][g+1]),f(R[E+1][g]),f(R[E][g])):(f(R[E][g+1]),f(R[E+1][g+1]),f(R[E+1][g]))}}function c(M){let A=new H;for(let b=0;b<s.length;b+=3)A.x=s[b+0],A.y=s[b+1],A.z=s[b+2],A.normalize().multiplyScalar(M),s[b+0]=A.x,s[b+1]=A.y,s[b+2]=A.z}function u(){let M=new H;for(let A=0;A<s.length;A+=3){M.x=s[A+0],M.y=s[A+1],M.z=s[A+2];let b=_(M)/2/Math.PI+.5,y=p(M)/Math.PI+.5;a.push(b,1-y)}x(),h()}function h(){for(let M=0;M<a.length;M+=6){let A=a[M+0],b=a[M+2],y=a[M+4],v=Math.max(A,b,y),R=Math.min(A,b,y);v>.9&&R<.1&&(A<.2&&(a[M+0]+=1),b<.2&&(a[M+2]+=1),y<.2&&(a[M+4]+=1))}}function f(M){s.push(M.x,M.y,M.z)}function d(M,A){let b=M*3;A.x=e[b+0],A.y=e[b+1],A.z=e[b+2]}function x(){let M=new H,A=new H,b=new H,y=new H,v=new ve,R=new ve,E=new ve;for(let m=0,g=0;m<s.length;m+=9,g+=6){M.set(s[m+0],s[m+1],s[m+2]),A.set(s[m+3],s[m+4],s[m+5]),b.set(s[m+6],s[m+7],s[m+8]),v.set(a[g+0],a[g+1]),R.set(a[g+2],a[g+3]),E.set(a[g+4],a[g+5]),y.copy(M).add(A).add(b).divideScalar(3);let S=_(y);T(v,g+0,M,S),T(R,g+2,A,S),T(E,g+4,b,S)}}function T(M,A,b,y){y<0&&M.x===1&&(a[A]=M.x-1),b.x===0&&b.z===0&&(a[A]=y/2/Math.PI+.5)}function _(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},is=class n extends ns{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Eo=new H,Ao=new H,Mu=new H,wo=new fi,rs=class extends At{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Do*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),f={},d=[];for(let x=0;x<l;x+=3){a?(c[0]=a.getX(x),c[1]=a.getX(x+1),c[2]=a.getX(x+2)):(c[0]=x,c[1]=x+1,c[2]=x+2);let{a:T,b:_,c:p}=wo;if(T.fromBufferAttribute(o,c[0]),_.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),wo.getNormal(Mu),h[0]=`${Math.round(T.x*r)},${Math.round(T.y*r)},${Math.round(T.z*r)}`,h[1]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,h[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let M=0;M<3;M++){let A=(M+1)%3,b=h[M],y=h[A],v=wo[u[M]],R=wo[u[A]],E=`${b}_${y}`,m=`${y}_${b}`;m in f&&f[m]?(Mu.dot(f[m].normal)<=s&&(d.push(v.x,v.y,v.z),d.push(R.x,R.y,R.z)),f[m]=null):E in f||(f[E]={index0:c[M],index1:c[A],normal:Mu.clone()})}}for(let x in f)if(f[x]){let{index0:T,index1:_}=f[x];Eo.fromBufferAttribute(o,T),Ao.fromBufferAttribute(o,_),d.push(Eo.x,Eo.y,Eo.z),d.push(Ao.x,Ao.y,Ao.z)}this.setAttribute("position",new Qe(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let u=i[r],f=i[r+1]-u,d=(a-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ve:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new H,r=[],s=[],a=[],o=new H,l=new dt;for(let d=0;d<=e;d++){let x=d/e;r[d]=this.getTangentAt(x,new H)}s[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(rt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,x))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(rt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],d*x)),a[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ss=class extends wn{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ve){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yo=class extends ss{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function sh(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,r(a,o,f,d)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}var Co=new H,Su=new sh,Tu=new sh,Eu=new sh,$o=class extends wn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new H){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Co.subVectors(r[0],r[1]).add(r[0]),c=Co);let h=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Co.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Co),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(h),d),T=Math.pow(h.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d);T<1e-4&&(T=1),x<1e-4&&(x=T),_<1e-4&&(_=T),Su.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,x,T,_),Tu.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,x,T,_),Eu.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,x,T,_)}else this.curveType==="catmullrom"&&(Su.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Tu.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Eu.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Su.calc(l),Tu.calc(l),Eu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yd(n,e,t,i,r){let s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function j0(n,e){let t=1-n;return t*t*e}function q0(n,e){return 2*(1-n)*n*e}function Y0(n,e){return n*n*e}function Hs(n,e,t,i){return j0(n,e)+q0(n,t)+Y0(n,i)}function $0(n,e){let t=1-n;return t*t*t*e}function J0(n,e){let t=1-n;return 3*t*t*n*e}function Z0(n,e){return 3*(1-n)*n*n*e}function K0(n,e){return n*n*n*e}function Vs(n,e,t,i,r){return $0(n,e)+J0(n,t)+Z0(n,i)+K0(n,r)}var na=class extends wn{constructor(e=new ve,t=new ve,i=new ve,r=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ve){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Vs(e,r.x,s.x,a.x,o.x),Vs(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jo=class extends wn{constructor(e=new H,t=new H,i=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new H){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Vs(e,r.x,s.x,a.x,o.x),Vs(e,r.y,s.y,a.y,o.y),Vs(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ia=class extends wn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends wn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ra=class extends wn{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Hs(e,r.x,s.x,a.x),Hs(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends wn{constructor(e=new H,t=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new H){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Hs(e,r.x,s.x,a.x),Hs(e,r.y,s.y,a.y),Hs(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return i.set(yd(o,l.x,c.x,u.x,h.x),yd(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ve().fromArray(r))}return this}},ku=Object.freeze({__proto__:null,ArcCurve:Yo,CatmullRomCurve3:$o,CubicBezierCurve:na,CubicBezierCurve3:Jo,EllipseCurve:ss,LineCurve:ia,LineCurve3:Zo,QuadraticBezierCurve:ra,QuadraticBezierCurve3:Ko,SplineCurve:sa}),Qo=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ku[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new ku[r.type]().fromJSON(r))}return this}},aa=class extends Qo{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ia(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new ra(this.currentPoint.clone(),new ve(e,t),new ve(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new na(this.currentPoint.clone(),new ve(e,t),new ve(i,r),new ve(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new sa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let c=new ss(e,t,i,r,s,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ui=class extends aa{constructor(e){super(e),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new aa().fromJSON(r))}return this}};function Q0(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=gp(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=rg(n,e,s,t)),n.length>80*t){o=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=t;f<r;f+=t){let d=n[f],x=n[f+1];d<o&&(o=d),x<l&&(l=x),d>u&&(u=d),x>h&&(h=x)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return oa(s,a,t,o,l,c,0),a}function gp(n,e,t,i,r){let s;if(r===mg(n,e,t,i)>0)for(let a=e;a<t;a+=i)s=xd(a/i|0,n[a],n[a+1],s);else for(let a=t-i;a>=e;a-=i)s=xd(a/i|0,n[a],n[a+1],s);return s&&as(s,s.next)&&(la(s),s=s.next),s}function rr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(as(t,t.next)||It(t.prev,t,t.next)===0)){if(la(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function oa(n,e,t,i,r,s,a){if(!n)return;!a&&s&&lg(n,i,r,s);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?tg(n,i,r,s):eg(n)){e.push(l.i,n.i,c.i),la(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=ng(rr(n),e),oa(n,e,t,i,r,s,2)):a===2&&ig(n,e,t,i,r,s):oa(rr(n),e,t,i,r,s,1);break}}}function eg(n){let e=n.prev,t=n,i=n.next;if(It(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(r,s,a),h=Math.min(o,l,c),f=Math.max(r,s,a),d=Math.max(o,l,c),x=i.next;for(;x!==e;){if(x.x>=u&&x.x<=f&&x.y>=h&&x.y<=d&&zs(r,o,s,l,a,c,x.x,x.y)&&It(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function tg(n,e,t,i){let r=n.prev,s=n,a=n.next;if(It(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,u=r.y,h=s.y,f=a.y,d=Math.min(o,l,c),x=Math.min(u,h,f),T=Math.max(o,l,c),_=Math.max(u,h,f),p=Du(d,x,e,t,i),M=Du(T,_,e,t,i),A=n.prevZ,b=n.nextZ;for(;A&&A.z>=p&&b&&b.z<=M;){if(A.x>=d&&A.x<=T&&A.y>=x&&A.y<=_&&A!==r&&A!==a&&zs(o,u,l,h,c,f,A.x,A.y)&&It(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=d&&b.x<=T&&b.y>=x&&b.y<=_&&b!==r&&b!==a&&zs(o,u,l,h,c,f,b.x,b.y)&&It(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=p;){if(A.x>=d&&A.x<=T&&A.y>=x&&A.y<=_&&A!==r&&A!==a&&zs(o,u,l,h,c,f,A.x,A.y)&&It(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=M;){if(b.x>=d&&b.x<=T&&b.y>=x&&b.y<=_&&b!==r&&b!==a&&zs(o,u,l,h,c,f,b.x,b.y)&&It(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ng(n,e){let t=n;do{let i=t.prev,r=t.next.next;!as(i,r)&&yp(i,t,t.next,r)&&ca(i,r)&&ca(r,i)&&(e.push(i.i,t.i,r.i),la(t),la(t.next),t=n=r),t=t.next}while(t!==n);return rr(t)}function ig(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&fg(a,o)){let l=xp(a,o);a=rr(a,a.next),l=rr(l,l.next),oa(a,e,t,i,r,s,0),oa(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function rg(n,e,t,i){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,c=gp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(hg(c))}r.sort(sg);for(let s=0;s<r.length;s++)t=ag(r[s],t);return t}function sg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function ag(n,e){let t=og(n,e);if(!t)return e;let i=xp(t,n);return rr(i,i.next),rr(t,t.next)}function og(n,e){let t=e,i=n.x,r=n.y,s=-1/0,a;if(as(n,t))return t;do{if(as(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&_p(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let h=Math.abs(r-t.y)/(i-t.x);ca(t,n)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&cg(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function cg(n,e){return It(n.prev,n,e.prev)<0&&It(e.next,n,n.next)<0}function lg(n,e,t,i){let r=n;do r.z===0&&(r.z=Du(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,ug(r)}function ug(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,t*=2}while(e>1);return n}function Du(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function hg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function _p(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function zs(n,e,t,i,r,s,a,o){return!(n===a&&e===o)&&_p(n,e,t,i,r,s,a,o)}function fg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!dg(n,e)&&(ca(n,e)&&ca(e,n)&&pg(n,e)&&(It(n.prev,n,e.prev)||It(n,e.prev,e))||as(n,e)&&It(n.prev,n,n.next)>0&&It(e.prev,e,e.next)>0)}function It(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function as(n,e){return n.x===e.x&&n.y===e.y}function yp(n,e,t,i){let r=Po(It(n,e,t)),s=Po(It(n,e,i)),a=Po(It(t,i,n)),o=Po(It(t,i,e));return!!(r!==s&&a!==o||r===0&&Ro(n,t,e)||s===0&&Ro(n,i,e)||a===0&&Ro(t,n,i)||o===0&&Ro(t,e,i))}function Ro(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Po(n){return n>0?1:n<0?-1:0}function dg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&yp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ca(n,e){return It(n.prev,n,n.next)<0?It(n,e,n.next)>=0&&It(n,n.prev,e)>=0:It(n,e,n.prev)<0||It(n,n.next,e)<0}function pg(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function xp(n,e){let t=Lu(n.i,n.x,n.y),i=Lu(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function xd(n,e,t,i){let r=Lu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function la(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Lu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mg(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var Uu=class{static triangulate(e,t,i=2){return Q0(e,t,i)}},jn=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];vd(e),bd(i,e);let a=e.length;t.forEach(vd);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,bd(i,t[l]);let o=Uu.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function vd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function bd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ua=class n extends At{constructor(e=new Ui([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Qe(r,3)),this.setAttribute("uv",new Qe(s,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:d-.1,T=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:gg,A,b=!1,y,v,R,E;p&&(A=p.getSpacedPoints(u),b=!0,f=!1,y=p.computeFrenetFrames(u,!1),v=new H,R=new H,E=new H),f||(_=0,d=0,x=0,T=0);let m=o.extractPoints(c),g=m.shape,S=m.holes;if(!jn.isClockWise(g)){g=g.reverse();for(let ae=0,J=S.length;ae<J;ae++){let se=S[ae];jn.isClockWise(se)&&(S[ae]=se.reverse())}}function w(ae){let se=10000000000000001e-36,re=ae[0];for(let ye=1;ye<=ae.length;ye++){let de=ye%ae.length,Te=ae[de],Ge=Te.x-re.x,ze=Te.y-re.y,L=Ge*Ge+ze*ze,C=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(re.x),Math.abs(re.y)),q=se*C*C;if(L<=q){ae.splice(de,1),ye--;continue}re=Te}}w(g),S.forEach(w);let P=S.length,D=g;for(let ae=0;ae<P;ae++){let J=S[ae];g=g.concat(J)}function N(ae,J,se){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(J,se)}let V=g.length;function z(ae,J,se){let re,ye,de,Te=ae.x-J.x,Ge=ae.y-J.y,ze=se.x-ae.x,L=se.y-ae.y,C=Te*Te+Ge*Ge,q=Te*L-Ge*ze;if(Math.abs(q)>Number.EPSILON){let te=Math.sqrt(C),he=Math.sqrt(ze*ze+L*L),ie=J.x-Ge/te,Ue=J.y+Te/te,Se=se.x-L/he,Ne=se.y+ze/he,Fe=((Se-ie)*L-(Ne-Ue)*ze)/(Te*L-Ge*ze);re=ie+Te*Fe-ae.x,ye=Ue+Ge*Fe-ae.y;let _e=re*re+ye*ye;if(_e<=2)return new ve(re,ye);de=Math.sqrt(_e/2)}else{let te=!1;Te>Number.EPSILON?ze>Number.EPSILON&&(te=!0):Te<-Number.EPSILON?ze<-Number.EPSILON&&(te=!0):Math.sign(Ge)===Math.sign(L)&&(te=!0),te?(re=-Ge,ye=Te,de=Math.sqrt(C)):(re=Te,ye=Ge,de=Math.sqrt(C/2))}return new ve(re/de,ye/de)}let Z=[];for(let ae=0,J=D.length,se=J-1,re=ae+1;ae<J;ae++,se++,re++)se===J&&(se=0),re===J&&(re=0),Z[ae]=z(D[ae],D[se],D[re]);let ne=[],le,Pe=Z.concat();for(let ae=0,J=P;ae<J;ae++){let se=S[ae];le=[];for(let re=0,ye=se.length,de=ye-1,Te=re+1;re<ye;re++,de++,Te++)de===ye&&(de=0),Te===ye&&(Te=0),le[re]=z(se[re],se[de],se[Te]);ne.push(le),Pe=Pe.concat(le)}let je;if(_===0)je=jn.triangulateShape(D,S);else{let ae=[],J=[];for(let se=0;se<_;se++){let re=se/_,ye=d*Math.cos(re*Math.PI/2),de=x*Math.sin(re*Math.PI/2)+T;for(let Te=0,Ge=D.length;Te<Ge;Te++){let ze=N(D[Te],Z[Te],de);$(ze.x,ze.y,-ye),re===0&&ae.push(ze)}for(let Te=0,Ge=P;Te<Ge;Te++){let ze=S[Te];le=ne[Te];let L=[];for(let C=0,q=ze.length;C<q;C++){let te=N(ze[C],le[C],de);$(te.x,te.y,-ye),re===0&&L.push(te)}re===0&&J.push(L)}}je=jn.triangulateShape(ae,J)}let Le=je.length,X=x+T;for(let ae=0;ae<V;ae++){let J=f?N(g[ae],Pe[ae],X):g[ae];b?(R.copy(y.normals[0]).multiplyScalar(J.x),v.copy(y.binormals[0]).multiplyScalar(J.y),E.copy(A[0]).add(R).add(v),$(E.x,E.y,E.z)):$(J.x,J.y,0)}for(let ae=1;ae<=u;ae++)for(let J=0;J<V;J++){let se=f?N(g[J],Pe[J],X):g[J];b?(R.copy(y.normals[ae]).multiplyScalar(se.x),v.copy(y.binormals[ae]).multiplyScalar(se.y),E.copy(A[ae]).add(R).add(v),$(E.x,E.y,E.z)):$(se.x,se.y,h/u*ae)}for(let ae=_-1;ae>=0;ae--){let J=ae/_,se=d*Math.cos(J*Math.PI/2),re=x*Math.sin(J*Math.PI/2)+T;for(let ye=0,de=D.length;ye<de;ye++){let Te=N(D[ye],Z[ye],re);$(Te.x,Te.y,h+se)}for(let ye=0,de=S.length;ye<de;ye++){let Te=S[ye];le=ne[ye];for(let Ge=0,ze=Te.length;Ge<ze;Ge++){let L=N(Te[Ge],le[Ge],re);b?$(L.x,L.y+A[u-1].y,A[u-1].x+se):$(L.x,L.y,h+se)}}}O(),F();function O(){let ae=r.length/3;if(f){let J=0,se=V*J;for(let re=0;re<Le;re++){let ye=je[re];K(ye[2]+se,ye[1]+se,ye[0]+se)}J=u+_*2,se=V*J;for(let re=0;re<Le;re++){let ye=je[re];K(ye[0]+se,ye[1]+se,ye[2]+se)}}else{for(let J=0;J<Le;J++){let se=je[J];K(se[2],se[1],se[0])}for(let J=0;J<Le;J++){let se=je[J];K(se[0]+V*u,se[1]+V*u,se[2]+V*u)}}i.addGroup(ae,r.length/3-ae,0)}function F(){let ae=r.length/3,J=0;G(D,J),J+=D.length;for(let se=0,re=S.length;se<re;se++){let ye=S[se];G(ye,J),J+=ye.length}i.addGroup(ae,r.length/3-ae,1)}function G(ae,J){let se=ae.length;for(;--se>=0;){let re=se,ye=se-1;ye<0&&(ye=ae.length-1);for(let de=0,Te=u+_*2;de<Te;de++){let Ge=V*de,ze=V*(de+1),L=J+re+Ge,C=J+ye+Ge,q=J+ye+ze,te=J+re+ze;be(L,C,q,te)}}}function $(ae,J,se){l.push(ae),l.push(J),l.push(se)}function K(ae,J,se){Ee(ae),Ee(J),Ee(se);let re=r.length/3,ye=M.generateTopUV(i,r,re-3,re-2,re-1);U(ye[0]),U(ye[1]),U(ye[2])}function be(ae,J,se,re){Ee(ae),Ee(J),Ee(re),Ee(J),Ee(se),Ee(re);let ye=r.length/3,de=M.generateSideWallUV(i,r,ye-6,ye-3,ye-2,ye-1);U(de[0]),U(de[1]),U(de[3]),U(de[1]),U(de[2]),U(de[3])}function Ee(ae){r.push(l[ae*3+0]),r.push(l[ae*3+1]),r.push(l[ae*3+2])}function U(ae){s.push(ae.x),s.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return _g(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ku[r.type]().fromJSON(r)),new n(i,e.options)}},gg={generateTopUV:function(n,e,t,i,r){let s=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new ve(s,a),new ve(o,l),new ve(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[r*3],d=e[r*3+1],x=e[r*3+2],T=e[s*3],_=e[s*3+1],p=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ve(a,1-l),new ve(c,1-h),new ve(f,1-x),new ve(T,1-p)]:[new ve(o,1-l),new ve(u,1-h),new ve(d,1-x),new ve(_,1-p)]}};function _g(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var yi=class n extends ns{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ha=class n extends At{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=rt(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],u=1/t,h=new H,f=new ve,d=new H,x=new H,T=new H,_=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:_=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-_,d.z=p*0,T.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(T.x,T.y,T.z);break;default:_=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-_,d.z=p*0,x.copy(d),d.x+=T.x,d.y+=T.y,d.z+=T.z,d.normalize(),l.push(d.x,d.y,d.z),T.copy(x)}for(let M=0;M<=t;M++){let A=i+M*u*r,b=Math.sin(A),y=Math.cos(A);for(let v=0;v<=e.length-1;v++){h.x=e[v].x*b,h.y=e[v].y,h.z=e[v].x*y,a.push(h.x,h.y,h.z),f.x=M/t,f.y=v/(e.length-1),o.push(f.x,f.y);let R=l[3*v+0]*b,E=l[3*v+1],m=l[3*v+0]*y;c.push(R,E,m)}}for(let M=0;M<t;M++)for(let A=0;A<e.length-1;A++){let b=A+M*e.length,y=b,v=b+e.length,R=b+e.length+1,E=b+1;s.push(y,v,E),s.push(R,E,v)}this.setIndex(s),this.setAttribute("position",new Qe(a,3)),this.setAttribute("uv",new Qe(o,2)),this.setAttribute("normal",new Qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},sr=class n extends ns{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},$n=class n extends At{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,f=t/l,d=[],x=[],T=[],_=[];for(let p=0;p<u;p++){let M=p*f-a;for(let A=0;A<c;A++){let b=A*h-s;x.push(b,-M,0),T.push(0,0,1),_.push(A/o),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let A=M+c*p,b=M+c*(p+1),y=M+1+c*(p+1),v=M+1+c*p;d.push(A,b,v),d.push(b,y,v)}this.setIndex(d),this.setAttribute("position",new Qe(x,3)),this.setAttribute("normal",new Qe(T,3)),this.setAttribute("uv",new Qe(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},fa=class n extends At{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],c=[],u=[],h=e,f=(t-e)/r,d=new H,x=new ve;for(let T=0;T<=r;T++){for(let _=0;_<=i;_++){let p=s+_/i*a;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,u.push(x.x,x.y)}h+=f}for(let T=0;T<r;T++){let _=T*(i+1);for(let p=0;p<i;p++){let M=p+_,A=M,b=M+i+1,y=M+i+2,v=M+1;o.push(A,b,v),o.push(b,y,v)}}this.setIndex(o),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},da=class n extends At{constructor(e=new Ui([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(s,3)),this.setAttribute("uv",new Qe(a,2));function c(u){let h=r.length/3,f=u.extractPoints(t),d=f.shape,x=f.holes;jn.isClockWise(d)===!1&&(d=d.reverse());for(let _=0,p=x.length;_<p;_++){let M=x[_];jn.isClockWise(M)===!0&&(x[_]=M.reverse())}let T=jn.triangulateShape(d,x);for(let _=0,p=x.length;_<p;_++){let M=x[_];d=d.concat(M)}for(let _=0,p=d.length;_<p;_++){let M=d[_];r.push(M.x,M.y,0),s.push(0,0,1),a.push(M.x,M.y)}for(let _=0,p=T.length;_<p;_++){let M=T[_],A=M[0]+h,b=M[1]+h,y=M[2]+h;i.push(A,b,y),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return yg(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];i.push(a)}return new n(i,e.curveSegments)}};function yg(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var Bt=class n extends At{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new H,f=new H,d=[],x=[],T=[],_=[];for(let p=0;p<=i;p++){let M=[],A=p/i,b=0;p===0&&a===0?b=.5/t:p===i&&l===Math.PI&&(b=-.5/t);for(let y=0;y<=t;y++){let v=y/t;h.x=-e*Math.cos(r+v*s)*Math.sin(a+A*o),h.y=e*Math.cos(a+A*o),h.z=e*Math.sin(r+v*s)*Math.sin(a+A*o),x.push(h.x,h.y,h.z),f.copy(h).normalize(),T.push(f.x,f.y,f.z),_.push(v+b,1-A),M.push(c++)}u.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){let A=u[p][M+1],b=u[p][M],y=u[p+1][M],v=u[p+1][M+1];(p!==0||a>0)&&d.push(A,b,v),(p!==i-1||l<Math.PI)&&d.push(b,y,v)}this.setIndex(d),this.setAttribute("position",new Qe(x,3)),this.setAttribute("normal",new Qe(T,3)),this.setAttribute("uv",new Qe(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hn=class n extends At{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],c=[],u=new H,h=new H,f=new H;for(let d=0;d<=i;d++)for(let x=0;x<=r;x++){let T=x/r*s,_=d/i*Math.PI*2;h.x=(e+t*Math.cos(_))*Math.cos(T),h.y=(e+t*Math.cos(_))*Math.sin(T),h.z=t*Math.sin(_),o.push(h.x,h.y,h.z),u.x=e*Math.cos(T),u.y=e*Math.sin(T),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(x/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=r;x++){let T=(r+1)*d+x-1,_=(r+1)*(d-1)+x-1,p=(r+1)*(d-1)+x,M=(r+1)*d+x;a.push(T,_,M),a.push(_,p,M)}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var xi=class extends _i{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ze(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ec=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tc=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Io(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function xg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ar=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nc=class extends ar{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wu,endingEnd:wu}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cu:s=e,o=2*t-i;break;case Ru:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Cu:a=e,l=2*i-t;break;case Ru:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(i-t)/(r-t),T=x*x,_=T*x,p=-f*_+2*f*T-f*x,M=(1+f)*_+(-1.5-2*f)*T+(-.5+f)*x+1,A=(-1-d)*_+(1.5+d)*T+.5*x,b=d*_-d*T;for(let y=0;y!==o;++y)s[y]=p*a[u+y]+M*a[c+y]+A*a[l+y]+b*a[h+y];return s}},ic=class extends ar{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(r-t),h=1-u;for(let f=0;f!==o;++f)s[f]=a[c+f]*h+a[l+f]*u;return s}},rc=class extends ar{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Cn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Io(t,this.TimeBufferType),this.values=Io(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Io(e.times,Array),values:Io(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Gs:t=this.InterpolantFactoryMethodDiscrete;break;case Oo:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return Oo;case this.InterpolantFactoryMethodSmooth:return ko}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&xg(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ko,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,f=h-i,d=h+i;for(let x=0;x!==i;++x){let T=t[h+x];if(T!==t[f+x]||T!==t[d+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Oo;var Ni=class extends Cn{constructor(e,t,i){super(e,t,i)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Gs;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Cn{constructor(e,t,i,r){super(e,t,i,r)}};sc.prototype.ValueTypeName="color";var ac=class extends Cn{constructor(e,t,i,r){super(e,t,i,r)}};ac.prototype.ValueTypeName="number";var oc=class extends ar{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)Jt.slerpFlat(s,0,a,c-o,a,c,l);return s}},pa=class extends Cn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new oc(this.times,this.values,this.getValueSize(),e)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Cn{constructor(e,t,i){super(e,t,i)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Gs;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends Cn{constructor(e,t,i,r){super(e,t,i,r)}};cc.prototype.ValueTypeName="vector";var lc=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],x=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},vp=new lc,uc=class{constructor(e){this.manager=e!==void 0?e:vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};uc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ma=class extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ga=class extends ma{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Au=new dt,Md=new H,Sd=new H,Nu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Md.setFromMatrixPosition(e.matrixWorld),t.position.copy(Md),Sd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sd),t.updateMatrixWorld(),Au.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Au,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Au)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var _a=class extends Js{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fu=class extends Nu{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ya=class extends ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Fu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var hc=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ah="\\[\\]\\.:\\/",vg=new RegExp("["+ah+"]","g"),oh="[^"+ah+"]",bg="[^"+ah.replace("\\.","")+"]",Mg=/((?:WC+[\/:])*)/.source.replace("WC",oh),Sg=/(WCOD+)?/.source.replace("WCOD",bg),Tg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),Eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),Ag=new RegExp("^"+Mg+Sg+Tg+Eg+"$"),wg=["material","materials","bones","map"],Ou=class{constructor(e,t,i){let r=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vg,"")}static parseTrackName(e){let t=Ag.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);wg.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Ou;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fb=new Float32Array(1);var Td=new dt,xa=class{constructor(e,t,i=0,r=1/0){this.ray=new jr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Td.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Td),this}intersectObject(e,t=!0,i=[]){return Bu(e,this,i,t),i.sort(Ed),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Bu(e[r],this,i,t);return i.sort(Ed),i}};function Ed(n,e){return n.distance-e.distance}function Bu(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Bu(s[a],e,t,!0)}}function ch(n,e,t,i){let r=Cg(i);switch(t){case Zu:return n*e;case Ac:return n*e/r.components*r.byteLength;case wc:return n*e/r.components*r.byteLength;case Qu:return n*e*2/r.components*r.byteLength;case Cc:return n*e*2/r.components*r.byteLength;case Ku:return n*e*3/r.components*r.byteLength;case _n:return n*e*4/r.components*r.byteLength;case Rc:return n*e*4/r.components*r.byteLength;case Ma:case Sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ic:case Dc:return Math.max(n,16)*Math.max(e,8)/4;case Pc:case kc:return Math.max(n,8)*Math.max(e,8)/2;case Lc:case Uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case zc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case qc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case $c:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Jc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zc:case Kc:case Qc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case el:case tl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case nl:case il:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cg(n){switch(n){case Bn:case qu:return{byteLength:1,components:1};case os:case Yu:case cs:return{byteLength:2,components:1};case Tc:case Ec:return{byteLength:2,components:4};case Bi:case Sc:case zn:return{byteLength:4,components:1};case $u:case Ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Wp(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Ug(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<h.length;d++){let x=h[f],T=h[d];T.start<=x.start+x.count+1?x.count=Math.max(x.count,T.start+T.count-x.start):(++f,h[f]=T)}h.length=f+1;for(let d=0,x=h.length;d<x;d++){let T=h[d];n.bufferSubData(c,T.start*u.BYTES_PER_ELEMENT,u,T.start,T.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,$g=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Jg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,n_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,i_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,r_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,s_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,a_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,o_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,c_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f_="gl_FragColor = linearToOutputTexel( gl_FragColor );",d_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,m_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,g_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,__=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,x_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,T_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,C_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,R_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,L_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,U_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,N_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,F_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,X_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,J_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,K_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ry=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,sy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ay=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ly=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,py=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,my=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,yy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,xy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,vy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,by=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,My=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Sy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ty=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ey=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ay=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ry=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Py=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ly=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Uy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ny=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Oy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Vy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Gy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Wy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$y=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Jy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ky=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ex=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,nx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ix=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ax=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ox=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ux=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,dx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,px=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,it={alphahash_fragment:Ng,alphahash_pars_fragment:Fg,alphamap_fragment:Og,alphamap_pars_fragment:Bg,alphatest_fragment:zg,alphatest_pars_fragment:Hg,aomap_fragment:Vg,aomap_pars_fragment:Gg,batching_pars_vertex:Wg,batching_vertex:Xg,begin_vertex:jg,beginnormal_vertex:qg,bsdfs:Yg,iridescence_fragment:$g,bumpmap_pars_fragment:Jg,clipping_planes_fragment:Zg,clipping_planes_pars_fragment:Kg,clipping_planes_pars_vertex:Qg,clipping_planes_vertex:e_,color_fragment:t_,color_pars_fragment:n_,color_pars_vertex:i_,color_vertex:r_,common:s_,cube_uv_reflection_fragment:a_,defaultnormal_vertex:o_,displacementmap_pars_vertex:c_,displacementmap_vertex:l_,emissivemap_fragment:u_,emissivemap_pars_fragment:h_,colorspace_fragment:f_,colorspace_pars_fragment:d_,envmap_fragment:p_,envmap_common_pars_fragment:m_,envmap_pars_fragment:g_,envmap_pars_vertex:__,envmap_physical_pars_fragment:C_,envmap_vertex:y_,fog_vertex:x_,fog_pars_vertex:v_,fog_fragment:b_,fog_pars_fragment:M_,gradientmap_pars_fragment:S_,lightmap_pars_fragment:T_,lights_lambert_fragment:E_,lights_lambert_pars_fragment:A_,lights_pars_begin:w_,lights_toon_fragment:R_,lights_toon_pars_fragment:P_,lights_phong_fragment:I_,lights_phong_pars_fragment:k_,lights_physical_fragment:D_,lights_physical_pars_fragment:L_,lights_fragment_begin:U_,lights_fragment_maps:N_,lights_fragment_end:F_,logdepthbuf_fragment:O_,logdepthbuf_pars_fragment:B_,logdepthbuf_pars_vertex:z_,logdepthbuf_vertex:H_,map_fragment:V_,map_pars_fragment:G_,map_particle_fragment:W_,map_particle_pars_fragment:X_,metalnessmap_fragment:j_,metalnessmap_pars_fragment:q_,morphinstance_vertex:Y_,morphcolor_vertex:$_,morphnormal_vertex:J_,morphtarget_pars_vertex:Z_,morphtarget_vertex:K_,normal_fragment_begin:Q_,normal_fragment_maps:ey,normal_pars_fragment:ty,normal_pars_vertex:ny,normal_vertex:iy,normalmap_pars_fragment:ry,clearcoat_normal_fragment_begin:sy,clearcoat_normal_fragment_maps:ay,clearcoat_pars_fragment:oy,iridescence_pars_fragment:cy,opaque_fragment:ly,packing:uy,premultiplied_alpha_fragment:hy,project_vertex:fy,dithering_fragment:dy,dithering_pars_fragment:py,roughnessmap_fragment:my,roughnessmap_pars_fragment:gy,shadowmap_pars_fragment:_y,shadowmap_pars_vertex:yy,shadowmap_vertex:xy,shadowmask_pars_fragment:vy,skinbase_vertex:by,skinning_pars_vertex:My,skinning_vertex:Sy,skinnormal_vertex:Ty,specularmap_fragment:Ey,specularmap_pars_fragment:Ay,tonemapping_fragment:wy,tonemapping_pars_fragment:Cy,transmission_fragment:Ry,transmission_pars_fragment:Py,uv_pars_fragment:Iy,uv_pars_vertex:ky,uv_vertex:Dy,worldpos_vertex:Ly,background_vert:Uy,background_frag:Ny,backgroundCube_vert:Fy,backgroundCube_frag:Oy,cube_vert:By,cube_frag:zy,depth_vert:Hy,depth_frag:Vy,distanceRGBA_vert:Gy,distanceRGBA_frag:Wy,equirect_vert:Xy,equirect_frag:jy,linedashed_vert:qy,linedashed_frag:Yy,meshbasic_vert:$y,meshbasic_frag:Jy,meshlambert_vert:Zy,meshlambert_frag:Ky,meshmatcap_vert:Qy,meshmatcap_frag:ex,meshnormal_vert:tx,meshnormal_frag:nx,meshphong_vert:ix,meshphong_frag:rx,meshphysical_vert:sx,meshphysical_frag:ax,meshtoon_vert:ox,meshtoon_frag:cx,points_vert:lx,points_frag:ux,shadow_vert:hx,shadow_frag:fx,sprite_vert:dx,sprite_frag:px},Re={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Zn={basic:{uniforms:an([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:an([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ze(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:an([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:an([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:an([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ze(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:an([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:an([Re.points,Re.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:an([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:an([Re.common,Re.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:an([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:an([Re.sprite,Re.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:an([Re.common,Re.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:an([Re.lights,Re.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Zn.physical={uniforms:an([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var rl={r:0,b:0,g:0},ur=new gn,mx=new dt;function gx(n,e,t,i,r,s,a){let o=new Ze(0),l=s===!0?0:1,c,u,h=null,f=0,d=null;function x(A){let b=A.isScene===!0?A.background:null;return b&&b.isTexture&&(b=(A.backgroundBlurriness>0?t:e).get(b)),b}function T(A){let b=!1,y=x(A);y===null?p(o,l):y&&y.isColor&&(p(y,1),b=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(A,b){let y=x(b);y&&(y.isCubeTexture||y.mapping===va)?(u===void 0&&(u=new ct(new sn(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:lr(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(v,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ur.copy(b.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(mx.makeRotationFromEuler(ur)),u.material.toneMapped=ut.getTransfer(y.colorSpace)!==gt,(h!==y||f!==y.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=y,f=y.version,d=n.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ct(new $n(2,2),new un({name:"BackgroundMaterial",uniforms:lr(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ut.getTransfer(y.colorSpace)!==gt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,d=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function p(A,b){A.getRGB(rl,rh(n)),i.buffers.color.setClear(rl.r,rl.g,rl.b,b,a)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,b=1){o.set(A),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,p(o,l)},render:T,addToRenderList:_,dispose:M}}function _x(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,a=!1;function o(g,S,I,w,P){let D=!1,N=h(w,I,S);s!==N&&(s=N,c(s.object)),D=d(g,w,I,P),D&&x(g,w,I,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,b(g,S,I,w),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return n.createVertexArray()}function c(g){return n.bindVertexArray(g)}function u(g){return n.deleteVertexArray(g)}function h(g,S,I){let w=I.wireframe===!0,P=i[g.id];P===void 0&&(P={},i[g.id]=P);let D=P[S.id];D===void 0&&(D={},P[S.id]=D);let N=D[w];return N===void 0&&(N=f(l()),D[w]=N),N}function f(g){let S=[],I=[],w=[];for(let P=0;P<t;P++)S[P]=0,I[P]=0,w[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:I,attributeDivisors:w,object:g,attributes:{},index:null}}function d(g,S,I,w){let P=s.attributes,D=S.attributes,N=0,V=I.getAttributes();for(let z in V)if(V[z].location>=0){let ne=P[z],le=D[z];if(le===void 0&&(z==="instanceMatrix"&&g.instanceMatrix&&(le=g.instanceMatrix),z==="instanceColor"&&g.instanceColor&&(le=g.instanceColor)),ne===void 0||ne.attribute!==le||le&&ne.data!==le.data)return!0;N++}return s.attributesNum!==N||s.index!==w}function x(g,S,I,w){let P={},D=S.attributes,N=0,V=I.getAttributes();for(let z in V)if(V[z].location>=0){let ne=D[z];ne===void 0&&(z==="instanceMatrix"&&g.instanceMatrix&&(ne=g.instanceMatrix),z==="instanceColor"&&g.instanceColor&&(ne=g.instanceColor));let le={};le.attribute=ne,ne&&ne.data&&(le.data=ne.data),P[z]=le,N++}s.attributes=P,s.attributesNum=N,s.index=w}function T(){let g=s.newAttributes;for(let S=0,I=g.length;S<I;S++)g[S]=0}function _(g){p(g,0)}function p(g,S){let I=s.newAttributes,w=s.enabledAttributes,P=s.attributeDivisors;I[g]=1,w[g]===0&&(n.enableVertexAttribArray(g),w[g]=1),P[g]!==S&&(n.vertexAttribDivisor(g,S),P[g]=S)}function M(){let g=s.newAttributes,S=s.enabledAttributes;for(let I=0,w=S.length;I<w;I++)S[I]!==g[I]&&(n.disableVertexAttribArray(I),S[I]=0)}function A(g,S,I,w,P,D,N){N===!0?n.vertexAttribIPointer(g,S,I,P,D):n.vertexAttribPointer(g,S,I,w,P,D)}function b(g,S,I,w){T();let P=w.attributes,D=I.getAttributes(),N=S.defaultAttributeValues;for(let V in D){let z=D[V];if(z.location>=0){let Z=P[V];if(Z===void 0&&(V==="instanceMatrix"&&g.instanceMatrix&&(Z=g.instanceMatrix),V==="instanceColor"&&g.instanceColor&&(Z=g.instanceColor)),Z!==void 0){let ne=Z.normalized,le=Z.itemSize,Pe=e.get(Z);if(Pe===void 0)continue;let je=Pe.buffer,Le=Pe.type,X=Pe.bytesPerElement,O=Le===n.INT||Le===n.UNSIGNED_INT||Z.gpuType===Sc;if(Z.isInterleavedBufferAttribute){let F=Z.data,G=F.stride,$=Z.offset;if(F.isInstancedInterleavedBuffer){for(let K=0;K<z.locationSize;K++)p(z.location+K,F.meshPerAttribute);g.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let K=0;K<z.locationSize;K++)_(z.location+K);n.bindBuffer(n.ARRAY_BUFFER,je);for(let K=0;K<z.locationSize;K++)A(z.location+K,le/z.locationSize,Le,ne,G*X,($+le/z.locationSize*K)*X,O)}else{if(Z.isInstancedBufferAttribute){for(let F=0;F<z.locationSize;F++)p(z.location+F,Z.meshPerAttribute);g.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let F=0;F<z.locationSize;F++)_(z.location+F);n.bindBuffer(n.ARRAY_BUFFER,je);for(let F=0;F<z.locationSize;F++)A(z.location+F,le/z.locationSize,Le,ne,le*X,le/z.locationSize*F*X,O)}}else if(N!==void 0){let ne=N[V];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(z.location,ne);break;case 3:n.vertexAttrib3fv(z.location,ne);break;case 4:n.vertexAttrib4fv(z.location,ne);break;default:n.vertexAttrib1fv(z.location,ne)}}}}M()}function y(){E();for(let g in i){let S=i[g];for(let I in S){let w=S[I];for(let P in w)u(w[P].object),delete w[P];delete S[I]}delete i[g]}}function v(g){if(i[g.id]===void 0)return;let S=i[g.id];for(let I in S){let w=S[I];for(let P in w)u(w[P].object),delete w[P];delete S[I]}delete i[g.id]}function R(g){for(let S in i){let I=i[S];if(I[g.id]===void 0)continue;let w=I[g.id];for(let P in w)u(w[P].object),delete w[P];delete I[g.id]}}function E(){m(),a=!0,s!==r&&(s=r,c(s.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:E,resetDefaultState:m,dispose:y,releaseStatesOfGeometry:v,releaseStatesOfProgram:R,initAttributes:T,enableAttribute:_,disableUnusedAttributes:M}}function yx(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let x=0;x<h;x++)d+=u[x];t.update(d,i,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)a(c[x],u[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let x=0;for(let T=0;T<h;T++)x+=u[T]*f[T];t.update(x,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function xx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==_n&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let E=R===cs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Bn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==zn&&!E)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=x>0,v=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:T,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:b,vertexTextures:y,maxSamples:v}}function vx(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Xn,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||r;return r=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let x=h.clippingPlanes,T=h.clipIntersection,_=h.clipShadows,p=n.get(h);if(!r||x===null||x.length===0||s&&!_)s?u(null):c();else{let M=s?0:i,A=M*4,b=p.clippingState||null;l.value=b,b=u(x,f,A,d);for(let y=0;y!==A;++y)b[y]=t[y];p.clippingState=b,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,x){let T=h!==null?h.length:0,_=null;if(T!==0){if(_=l.value,x!==!0||_===null){let p=d+T*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(_===null||_.length<p)&&(_=new Float32Array(p));for(let A=0,b=d;A!==T;++A,b+=4)a.copy(h[A]).applyMatrix4(M,o),a.normal.toArray(_,b),_[b+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,_}}function bx(n){let e=new WeakMap;function t(a,o){return o===vc?a.mapping=or:o===bc&&(a.mapping=cr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===vc||o===bc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Wo(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var ds=4,bp=[.125,.215,.35,.446,.526,.582],dr=20,lh=new _a,Mp=new Ze,uh=null,hh=0,fh=0,dh=!1,fr=(1+Math.sqrt(5))/2,fs=1/fr,Sp=[new H(-fr,fs,0),new H(fr,fs,0),new H(-fs,0,fr),new H(fs,0,fr),new H(0,fr,-fs),new H(0,fr,fs),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Mx=new H,ol=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=Mx}=s;uh=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ap(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ep(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uh,hh,fh),this._renderer.xr.enabled=dh,e.scissorTest=!1,sl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===or||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uh=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:On,minFilter:On,generateMipmaps:!1,type:cs,format:_n,colorSpace:nr,depthBuffer:!1},r=Tp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tp(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sx(s)),this._blurMaterial=Tx(s,e,t)}return r}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,lh)}_sceneToCubeUV(e,t,i,r,s){let l=new $t(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Mp),h.toneMapping=bi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let T=new rn({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),_=new ct(new sn,T),p=!1,M=e.background;M?M.isColor&&(T.color.copy(M),e.background=null,p=!0):(T.color.copy(Mp),p=!0);for(let A=0;A<6;A++){let b=A%3;b===0?(l.up.set(0,c[A],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[A],s.y,s.z)):b===1?(l.up.set(0,0,c[A]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[A],s.z)):(l.up.set(0,c[A],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[A]));let y=this._cubeSize;sl(r,b*y,A>2?y:0,y,y),h.setRenderTarget(r),p&&h.render(_,l),h.render(e,l)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===or||e.mapping===cr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ap()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ep());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new ct(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;sl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,lh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Sp[(r-s-1)%Sp.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ct(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*dr-1),T=s/x,_=isFinite(s)?1+Math.floor(u*T):dr;_>dr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${dr}`);let p=[],M=0;for(let R=0;R<dr;++R){let E=R/T,m=Math.exp(-E*E/2);p.push(m),R===0?M+=m:R<_&&(M+=2*m)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;f.envMap.value=e.texture,f.samples.value=_,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:A}=this;f.dTheta.value=x,f.mipInt.value=A-i;let b=this._sizeLods[r],y=3*b*(r>A-ds?r-A+ds:0),v=4*(this._cubeSize-b);sl(t,y,v,3*b,2*b),l.setRenderTarget(t),l.render(h,lh)}};function Sx(n){let e=[],t=[],i=[],r=n,s=n-ds+1+bp.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>n-ds?l=bp[a-n+ds-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,x=6,T=3,_=2,p=1,M=new Float32Array(T*x*d),A=new Float32Array(_*x*d),b=new Float32Array(p*x*d);for(let v=0;v<d;v++){let R=v%3*2/3-1,E=v>2?0:-1,m=[R,E,0,R+2/3,E,0,R+2/3,E+1,0,R,E,0,R+2/3,E+1,0,R,E+1,0];M.set(m,T*x*v),A.set(f,_*x*v);let g=[v,v,v,v,v,v];b.set(g,p*x*v)}let y=new At;y.setAttribute("position",new Ot(M,T)),y.setAttribute("uv",new Ot(A,_)),y.setAttribute("faceIndex",new Ot(b,p)),e.push(y),r>ds&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Tp(n,e,t){let i=new qn(n,e,t);return i.texture.mapping=va,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function sl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Tx(n,e,t){let i=new Float32Array(dr),r=new H(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Ep(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Ap(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Sh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ex(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===vc||l===bc,u=l===or||l===cr;if(c||u){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new ol(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let d=o.image;return c&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new ol(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Ax(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Wr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function wx(n,e,t,i){let r={},s=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,x=h.attributes.position,T=0;if(d!==null){let M=d.array;T=d.version;for(let A=0,b=M.length;A<b;A+=3){let y=M[A+0],v=M[A+1],R=M[A+2];f.push(y,v,v,R,R,y)}}else if(x!==void 0){let M=x.array;T=x.version;for(let A=0,b=M.length/3-1;A<b;A+=3){let y=A+0,v=A+1,R=A+2;f.push(y,v,v,R,R,y)}}else return;let _=new(ih(f)?$s:Ys)(f,1);_.version=T;let p=s.get(h);p&&e.remove(p),s.set(h,_)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Cx(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*a),t.update(d,i,1)}function c(f,d,x){x!==0&&(n.drawElementsInstanced(i,d,s,f*a,x),t.update(d,i,x))}function u(f,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,x);let _=0;for(let p=0;p<x;p++)_+=d[p];t.update(_,i,1)}function h(f,d,x,T){if(x===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],T[p]);else{_.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,T,0,x);let p=0;for(let M=0;M<x;M++)p+=d[M]*T[M];t.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Rx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Px(n,e,t){let i=new WeakMap,r=new kt;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let m=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",m)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;d===!0&&(A=1),x===!0&&(A=2),T===!0&&(A=3);let b=o.attributes.position.count*A,y=1;b>e.maxTextureSize&&(y=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let v=new Float32Array(b*y*4*h),R=new qs(v,b,y,h);R.type=zn,R.needsUpdate=!0;let E=A*4;for(let g=0;g<h;g++){let S=_[g],I=p[g],w=M[g],P=b*y*4*g;for(let D=0;D<S.count;D++){let N=D*E;d===!0&&(r.fromBufferAttribute(S,D),v[P+N+0]=r.x,v[P+N+1]=r.y,v[P+N+2]=r.z,v[P+N+3]=0),x===!0&&(r.fromBufferAttribute(I,D),v[P+N+4]=r.x,v[P+N+5]=r.y,v[P+N+6]=r.z,v[P+N+7]=0),T===!0&&(r.fromBufferAttribute(w,D),v[P+N+8]=r.x,v[P+N+9]=r.y,v[P+N+10]=r.z,v[P+N+11]=w.itemSize===4?r.w:1)}}f={count:h,texture:R,size:new ve(b,y)},i.set(o,f),o.addEventListener("dispose",m)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let T=0;T<c.length;T++)d+=c[T];let x=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Ix(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var Xp=new mn,wp=new ea(1,1),jp=new qs,qp=new Vo,Yp=new Zs,Cp=[],Rp=[],Pp=new Float32Array(16),Ip=new Float32Array(9),kp=new Float32Array(4);function ms(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Cp[r];if(s===void 0&&(s=new Float32Array(r),Cp[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ll(n,e){let t=Rp[e];t===void 0&&(t=new Int32Array(e),Rp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function kx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Dx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function Lx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function Ux(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function Nx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;kp.set(i),n.uniformMatrix2fv(this.addr,!1,kp),Vt(t,i)}}function Fx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;Ip.set(i),n.uniformMatrix3fv(this.addr,!1,Ip),Vt(t,i)}}function Ox(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;Pp.set(i),n.uniformMatrix4fv(this.addr,!1,Pp),Vt(t,i)}}function Bx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function zx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function Hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function Vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function Gx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function Xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function jx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function qx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(wp.compareFunction=th,s=wp):s=Xp,t.setTexture2D(e||s,r)}function Yx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||qp,r)}function $x(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Yp,r)}function Jx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||jp,r)}function Zx(n){switch(n){case 5126:return kx;case 35664:return Dx;case 35665:return Lx;case 35666:return Ux;case 35674:return Nx;case 35675:return Fx;case 35676:return Ox;case 5124:case 35670:return Bx;case 35667:case 35671:return zx;case 35668:case 35672:return Hx;case 35669:case 35673:return Vx;case 5125:return Gx;case 36294:return Wx;case 36295:return Xx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Jx}}function Kx(n,e){n.uniform1fv(this.addr,e)}function Qx(n,e){let t=ms(e,this.size,2);n.uniform2fv(this.addr,t)}function ev(n,e){let t=ms(e,this.size,3);n.uniform3fv(this.addr,t)}function tv(n,e){let t=ms(e,this.size,4);n.uniform4fv(this.addr,t)}function nv(n,e){let t=ms(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function iv(n,e){let t=ms(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function rv(n,e){let t=ms(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function sv(n,e){n.uniform1iv(this.addr,e)}function av(n,e){n.uniform2iv(this.addr,e)}function ov(n,e){n.uniform3iv(this.addr,e)}function cv(n,e){n.uniform4iv(this.addr,e)}function lv(n,e){n.uniform1uiv(this.addr,e)}function uv(n,e){n.uniform2uiv(this.addr,e)}function hv(n,e){n.uniform3uiv(this.addr,e)}function fv(n,e){n.uniform4uiv(this.addr,e)}function dv(n,e,t){let i=this.cache,r=e.length,s=ll(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Vt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Xp,s[a])}function pv(n,e,t){let i=this.cache,r=e.length,s=ll(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Vt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||qp,s[a])}function mv(n,e,t){let i=this.cache,r=e.length,s=ll(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Vt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Yp,s[a])}function gv(n,e,t){let i=this.cache,r=e.length,s=ll(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Vt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||jp,s[a])}function _v(n){switch(n){case 5126:return Kx;case 35664:return Qx;case 35665:return ev;case 35666:return tv;case 35674:return nv;case 35675:return iv;case 35676:return rv;case 5124:case 35670:return sv;case 35667:case 35671:return av;case 35668:case 35672:return ov;case 35669:case 35673:return cv;case 5125:return lv;case 36294:return uv;case 36295:return hv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}var mh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Zx(t.type)}},gh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_v(t.type)}},_h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},ph=/(\w+)(\])?(\[|\.)?/g;function Dp(n,e){n.seq.push(e),n.map[e.id]=e}function yv(n,e,t){let i=n.name,r=i.length;for(ph.lastIndex=0;;){let s=ph.exec(i),a=ph.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Dp(t,c===void 0?new mh(o,n,e):new gh(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new _h(o),Dp(t,h)),t=h}}}var ps=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);yv(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Lp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var xv=37297,vv=0;function bv(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Up=new nt;function Mv(n){ut._getMatrix(Up,ut.workingColorSpace,n);let e=`mat3( ${Up.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Ws:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Np(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+bv(n.getShaderSource(e),o)}else return s}function Sv(n,e){let t=Mv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Tv(n,e){let t;switch(e){case Yd:t="Linear";break;case $d:t="Reinhard";break;case Jd:t="Cineon";break;case Zd:t="ACESFilmic";break;case Qd:t="AgX";break;case ep:t="Neutral";break;case Kd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var al=new H;function Ev(){ut.getLuminanceCoefficients(al);let n=al.x.toFixed(4),e=al.y.toFixed(4),t=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Av(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function wv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Cv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Aa(n){return n!==""}function Fp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Op(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(n){return n.replace(Rv,Iv)}var Pv=new Map;function Iv(n,e){let t=it[e];if(t===void 0){let i=Pv.get(e);if(i!==void 0)t=it[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return yh(t)}var kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bp(n){return n.replace(kv,Dv)}function Dv(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function zp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Lv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Hu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===fc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function Uv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case or:case cr:e="ENVMAP_TYPE_CUBE";break;case va:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Nv(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===cr&&(e="ENVMAP_MODE_REFRACTION"),e}function Fv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xu:e="ENVMAP_BLENDING_MULTIPLY";break;case jd:e="ENVMAP_BLENDING_MIX";break;case qd:e="ENVMAP_BLENDING_ADD";break}return e}function Ov(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Bv(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Lv(t),c=Uv(t),u=Nv(t),h=Fv(t),f=Ov(t),d=Av(t),x=wv(s),T=r.createProgram(),_,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Aa).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Aa).join(`
`),p.length>0&&(p+=`
`)):(_=[zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),p=[zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?it.tonemapping_pars_fragment:"",t.toneMapping!==bi?Tv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Sv("linearToOutputTexel",t.outputColorSpace),Ev(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Aa).join(`
`)),a=yh(a),a=Fp(a,t),a=Op(a,t),o=yh(o),o=Fp(o,t),o=Op(o,t),a=Bp(a),o=Bp(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let A=M+_+a,b=M+p+o,y=Lp(r,r.VERTEX_SHADER,A),v=Lp(r,r.FRAGMENT_SHADER,b);r.attachShader(T,y),r.attachShader(T,v),t.index0AttributeName!==void 0?r.bindAttribLocation(T,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(T,0,"position"),r.linkProgram(T);function R(S){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(T)||"",w=r.getShaderInfoLog(y)||"",P=r.getShaderInfoLog(v)||"",D=I.trim(),N=w.trim(),V=P.trim(),z=!0,Z=!0;if(r.getProgramParameter(T,r.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,T,y,v);else{let ne=Np(r,y,"vertex"),le=Np(r,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(T,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+D+`
`+ne+`
`+le)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||V==="")&&(Z=!1);Z&&(S.diagnostics={runnable:z,programLog:D,vertexShader:{log:N,prefix:_},fragmentShader:{log:V,prefix:p}})}r.deleteShader(y),r.deleteShader(v),E=new ps(r,T),m=Cv(r,T)}let E;this.getUniforms=function(){return E===void 0&&R(this),E};let m;this.getAttributes=function(){return m===void 0&&R(this),m};let g=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=r.getProgramParameter(T,xv)),g},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vv++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=y,this.fragmentShader=v,this}var zv=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new vh(e),t.set(e,i)),i}},vh=class{constructor(e){this.id=zv++,this.code=e,this.usedTimes=0}};function Hv(n,e,t,i,r,s,a){let o=new qr,l=new xh,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(m){return c.add(m),m===0?"uv":`uv${m}`}function _(m,g,S,I,w){let P=I.fog,D=w.geometry,N=m.isMeshStandardMaterial?I.environment:null,V=(m.isMeshStandardMaterial?t:e).get(m.envMap||N),z=V&&V.mapping===va?V.image.height:null,Z=x[m.type];m.precision!==null&&(d=r.getMaxPrecision(m.precision),d!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",d,"instead."));let ne=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,le=ne!==void 0?ne.length:0,Pe=0;D.morphAttributes.position!==void 0&&(Pe=1),D.morphAttributes.normal!==void 0&&(Pe=2),D.morphAttributes.color!==void 0&&(Pe=3);let je,Le,X,O;if(Z){let st=Zn[Z];je=st.vertexShader,Le=st.fragmentShader}else je=m.vertexShader,Le=m.fragmentShader,l.update(m),X=l.getVertexShaderID(m),O=l.getFragmentShaderID(m);let F=n.getRenderTarget(),G=n.state.buffers.depth.getReversed(),$=w.isInstancedMesh===!0,K=w.isBatchedMesh===!0,be=!!m.map,Ee=!!m.matcap,U=!!V,ae=!!m.aoMap,J=!!m.lightMap,se=!!m.bumpMap,re=!!m.normalMap,ye=!!m.displacementMap,de=!!m.emissiveMap,Te=!!m.metalnessMap,Ge=!!m.roughnessMap,ze=m.anisotropy>0,L=m.clearcoat>0,C=m.dispersion>0,q=m.iridescence>0,te=m.sheen>0,he=m.transmission>0,ie=ze&&!!m.anisotropyMap,Ue=L&&!!m.clearcoatMap,Se=L&&!!m.clearcoatNormalMap,Ne=L&&!!m.clearcoatRoughnessMap,Fe=q&&!!m.iridescenceMap,_e=q&&!!m.iridescenceThicknessMap,Ae=te&&!!m.sheenColorMap,Xe=te&&!!m.sheenRoughnessMap,ke=!!m.specularMap,Y=!!m.specularColorMap,Me=!!m.specularIntensityMap,B=he&&!!m.transmissionMap,oe=he&&!!m.thicknessMap,fe=!!m.gradientMap,Ce=!!m.alphaMap,ue=m.alphaTest>0,ce=!!m.alphaHash,we=!!m.extensions,He=bi;m.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(He=n.toneMapping);let tt={shaderID:Z,shaderType:m.type,shaderName:m.name,vertexShader:je,fragmentShader:Le,defines:m.defines,customVertexShaderID:X,customFragmentShaderID:O,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:d,batching:K,batchingColor:K&&w._colorsTexture!==null,instancing:$,instancingColor:$&&w.instanceColor!==null,instancingMorph:$&&w.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:F===null?n.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:nr,alphaToCoverage:!!m.alphaToCoverage,map:be,matcap:Ee,envMap:U,envMapMode:U&&V.mapping,envMapCubeUVHeight:z,aoMap:ae,lightMap:J,bumpMap:se,normalMap:re,displacementMap:f&&ye,emissiveMap:de,normalMapObjectSpace:re&&m.normalMapType===rp,normalMapTangentSpace:re&&m.normalMapType===eh,metalnessMap:Te,roughnessMap:Ge,anisotropy:ze,anisotropyMap:ie,clearcoat:L,clearcoatMap:Ue,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ne,dispersion:C,iridescence:q,iridescenceMap:Fe,iridescenceThicknessMap:_e,sheen:te,sheenColorMap:Ae,sheenRoughnessMap:Xe,specularMap:ke,specularColorMap:Y,specularIntensityMap:Me,transmission:he,transmissionMap:B,thicknessMap:oe,gradientMap:fe,opaque:m.transparent===!1&&m.blending===er&&m.alphaToCoverage===!1,alphaMap:Ce,alphaTest:ue,alphaHash:ce,combine:m.combine,mapUv:be&&T(m.map.channel),aoMapUv:ae&&T(m.aoMap.channel),lightMapUv:J&&T(m.lightMap.channel),bumpMapUv:se&&T(m.bumpMap.channel),normalMapUv:re&&T(m.normalMap.channel),displacementMapUv:ye&&T(m.displacementMap.channel),emissiveMapUv:de&&T(m.emissiveMap.channel),metalnessMapUv:Te&&T(m.metalnessMap.channel),roughnessMapUv:Ge&&T(m.roughnessMap.channel),anisotropyMapUv:ie&&T(m.anisotropyMap.channel),clearcoatMapUv:Ue&&T(m.clearcoatMap.channel),clearcoatNormalMapUv:Se&&T(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&T(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&T(m.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&T(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&T(m.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&T(m.sheenRoughnessMap.channel),specularMapUv:ke&&T(m.specularMap.channel),specularColorMapUv:Y&&T(m.specularColorMap.channel),specularIntensityMapUv:Me&&T(m.specularIntensityMap.channel),transmissionMapUv:B&&T(m.transmissionMap.channel),thicknessMapUv:oe&&T(m.thicknessMap.channel),alphaMapUv:Ce&&T(m.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(re||ze),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!D.attributes.uv&&(be||Ce),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:G,skinning:w.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Pe,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:He,decodeVideoTexture:be&&m.map.isVideoTexture===!0&&ut.getTransfer(m.map.colorSpace)===gt,decodeVideoTextureEmissive:de&&m.emissiveMap.isVideoTexture===!0&&ut.getTransfer(m.emissiveMap.colorSpace)===gt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Xt,flipSided:m.side===Kt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:we&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&m.extensions.multiDraw===!0||K)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return tt.vertexUv1s=c.has(1),tt.vertexUv2s=c.has(2),tt.vertexUv3s=c.has(3),c.clear(),tt}function p(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let S in m.defines)g.push(S),g.push(m.defines[S]);return m.isRawShaderMaterial===!1&&(M(g,m),A(g,m),g.push(n.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()}function M(m,g){m.push(g.precision),m.push(g.outputColorSpace),m.push(g.envMapMode),m.push(g.envMapCubeUVHeight),m.push(g.mapUv),m.push(g.alphaMapUv),m.push(g.lightMapUv),m.push(g.aoMapUv),m.push(g.bumpMapUv),m.push(g.normalMapUv),m.push(g.displacementMapUv),m.push(g.emissiveMapUv),m.push(g.metalnessMapUv),m.push(g.roughnessMapUv),m.push(g.anisotropyMapUv),m.push(g.clearcoatMapUv),m.push(g.clearcoatNormalMapUv),m.push(g.clearcoatRoughnessMapUv),m.push(g.iridescenceMapUv),m.push(g.iridescenceThicknessMapUv),m.push(g.sheenColorMapUv),m.push(g.sheenRoughnessMapUv),m.push(g.specularMapUv),m.push(g.specularColorMapUv),m.push(g.specularIntensityMapUv),m.push(g.transmissionMapUv),m.push(g.thicknessMapUv),m.push(g.combine),m.push(g.fogExp2),m.push(g.sizeAttenuation),m.push(g.morphTargetsCount),m.push(g.morphAttributeCount),m.push(g.numDirLights),m.push(g.numPointLights),m.push(g.numSpotLights),m.push(g.numSpotLightMaps),m.push(g.numHemiLights),m.push(g.numRectAreaLights),m.push(g.numDirLightShadows),m.push(g.numPointLightShadows),m.push(g.numSpotLightShadows),m.push(g.numSpotLightShadowsWithMaps),m.push(g.numLightProbes),m.push(g.shadowMapType),m.push(g.toneMapping),m.push(g.numClippingPlanes),m.push(g.numClipIntersection),m.push(g.depthPacking)}function A(m,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),g.gradientMap&&o.enable(22),m.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),m.push(o.mask)}function b(m){let g=x[m.type],S;if(g){let I=Zn[g];S=mp.clone(I.uniforms)}else S=m.uniforms;return S}function y(m,g){let S;for(let I=0,w=u.length;I<w;I++){let P=u[I];if(P.cacheKey===g){S=P,++S.usedTimes;break}}return S===void 0&&(S=new Bv(n,g,m,s),u.push(S)),S}function v(m){if(--m.usedTimes===0){let g=u.indexOf(m);u[g]=u[u.length-1],u.pop(),m.destroy()}}function R(m){l.remove(m)}function E(){l.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:b,acquireProgram:y,releaseProgram:v,releaseShaderCache:R,programs:u,dispose:E}}function Vv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Gv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Hp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Vp(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h,f,d,x,T,_){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:x,renderOrder:h.renderOrder,z:T,group:_},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=T,p.group=_),e++,p}function o(h,f,d,x,T,_){let p=a(h,f,d,x,T,_);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(h,f,d,x,T,_){let p=a(h,f,d,x,T,_);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||Gv),i.length>1&&i.sort(f||Hp),r.length>1&&r.sort(f||Hp)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function Wv(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Vp,n.set(i,[a])):r>=s.length?(a=new Vp,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Xv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Ze};break;case"SpotLight":t={position:new H,direction:new H,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function jv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var qv=0;function Yv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $v(n){let e=new Xv,t=jv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let r=new H,s=new dt,a=new dt;function o(c){let u=0,h=0,f=0;for(let m=0;m<9;m++)i.probe[m].set(0,0,0);let d=0,x=0,T=0,_=0,p=0,M=0,A=0,b=0,y=0,v=0,R=0;c.sort(Yv);for(let m=0,g=c.length;m<g;m++){let S=c[m],I=S.color,w=S.intensity,P=S.distance,D=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)u+=I.r*w,h+=I.g*w,f+=I.b*w;else if(S.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(S.sh.coefficients[N],w);R++}else if(S.isDirectionalLight){let N=e.get(S);if(N.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let V=S.shadow,z=t.get(S);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=D,i.directionalShadowMatrix[d]=S.shadow.matrix,M++}i.directional[d]=N,d++}else if(S.isSpotLight){let N=e.get(S);N.position.setFromMatrixPosition(S.matrixWorld),N.color.copy(I).multiplyScalar(w),N.distance=P,N.coneCos=Math.cos(S.angle),N.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),N.decay=S.decay,i.spot[T]=N;let V=S.shadow;if(S.map&&(i.spotLightMap[y]=S.map,y++,V.updateMatrices(S),S.castShadow&&v++),i.spotLightMatrix[T]=V.matrix,S.castShadow){let z=t.get(S);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,i.spotShadow[T]=z,i.spotShadowMap[T]=D,b++}T++}else if(S.isRectAreaLight){let N=e.get(S);N.color.copy(I).multiplyScalar(w),N.halfWidth.set(S.width*.5,0,0),N.halfHeight.set(0,S.height*.5,0),i.rectArea[_]=N,_++}else if(S.isPointLight){let N=e.get(S);if(N.color.copy(S.color).multiplyScalar(S.intensity),N.distance=S.distance,N.decay=S.decay,S.castShadow){let V=S.shadow,z=t.get(S);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,z.shadowCameraNear=V.camera.near,z.shadowCameraFar=V.camera.far,i.pointShadow[x]=z,i.pointShadowMap[x]=D,i.pointShadowMatrix[x]=S.shadow.matrix,A++}i.point[x]=N,x++}else if(S.isHemisphereLight){let N=e.get(S);N.skyColor.copy(S.color).multiplyScalar(w),N.groundColor.copy(S.groundColor).multiplyScalar(w),i.hemi[p]=N,p++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let E=i.hash;(E.directionalLength!==d||E.pointLength!==x||E.spotLength!==T||E.rectAreaLength!==_||E.hemiLength!==p||E.numDirectionalShadows!==M||E.numPointShadows!==A||E.numSpotShadows!==b||E.numSpotMaps!==y||E.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=T,i.rectArea.length=_,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=b+y-v,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=R,E.directionalLength=d,E.pointLength=x,E.spotLength=T,E.rectAreaLength=_,E.hemiLength=p,E.numDirectionalShadows=M,E.numPointShadows=A,E.numSpotShadows=b,E.numSpotMaps=y,E.numLightProbes=R,i.version=qv++)}function l(c,u){let h=0,f=0,d=0,x=0,T=0,_=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let A=c[p];if(A.isDirectionalLight){let b=i.directional[h];b.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(_),h++}else if(A.isSpotLight){let b=i.spot[d];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(_),b.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(_),d++}else if(A.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(_),a.identity(),s.copy(A.matrixWorld),s.premultiply(_),a.extractRotation(s),b.halfWidth.set(A.width*.5,0,0),b.halfHeight.set(0,A.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(A.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(_),f++}else if(A.isHemisphereLight){let b=i.hemi[T];b.direction.setFromMatrixPosition(A.matrixWorld),b.direction.transformDirection(_),T++}}}return{setup:o,setupView:l,state:i}}function Gp(n){let e=new $v(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Jv(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Gp(n),e.set(r,[o])):s>=a.length?(o=new Gp(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Qv(n,e,t){let i=new Kr,r=new ve,s=new ve,a=new kt,o=new ec({depthPacking:ip}),l=new tc,c={},u=t.maxTextureSize,h={[pi]:Kt,[Kt]:pi,[Xt]:Xt},f=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:Zv,fragmentShader:Kv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new At;x.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new ct(x,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hu;let p=this.type;this.render=function(v,R,E){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||v.length===0)return;let m=n.getRenderTarget(),g=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),I=n.state;I.setBlending(vi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let w=p!==Jn&&this.type===Jn,P=p===Jn&&this.type!==Jn;for(let D=0,N=v.length;D<N;D++){let V=v[D],z=V.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let Z=z.getFrameExtents();if(r.multiply(Z),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Z.x),r.x=s.x*Z.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Z.y),r.y=s.y*Z.y,z.mapSize.y=s.y)),z.map===null||w===!0||P===!0){let le=this.type!==Jn?{minFilter:nn,magFilter:nn}:{};z.map!==null&&z.map.dispose(),z.map=new qn(r.x,r.y,le),z.map.texture.name=V.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let ne=z.getViewportCount();for(let le=0;le<ne;le++){let Pe=z.getViewport(le);a.set(s.x*Pe.x,s.y*Pe.y,s.x*Pe.z,s.y*Pe.w),I.viewport(a),z.updateMatrices(V,le),i=z.getFrustum(),b(R,E,z.camera,V,this.type)}z.isPointLightShadow!==!0&&this.type===Jn&&M(z,E),z.needsUpdate=!1}p=this.type,_.needsUpdate=!1,n.setRenderTarget(m,g,S)};function M(v,R){let E=e.update(T);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new qn(r.x,r.y)),f.uniforms.shadow_pass.value=v.map.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(R,null,E,f,T,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(R,null,E,d,T,null)}function A(v,R,E,m){let g=null,S=E.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(S!==void 0)g=S;else if(g=E.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let I=g.uuid,w=R.uuid,P=c[I];P===void 0&&(P={},c[I]=P);let D=P[w];D===void 0&&(D=g.clone(),P[w]=D,R.addEventListener("dispose",y)),g=D}if(g.visible=R.visible,g.wireframe=R.wireframe,m===Jn?g.side=R.shadowSide!==null?R.shadowSide:R.side:g.side=R.shadowSide!==null?R.shadowSide:h[R.side],g.alphaMap=R.alphaMap,g.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,g.map=R.map,g.clipShadows=R.clipShadows,g.clippingPlanes=R.clippingPlanes,g.clipIntersection=R.clipIntersection,g.displacementMap=R.displacementMap,g.displacementScale=R.displacementScale,g.displacementBias=R.displacementBias,g.wireframeLinewidth=R.wireframeLinewidth,g.linewidth=R.linewidth,E.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let I=n.properties.get(g);I.light=E}return g}function b(v,R,E,m,g){if(v.visible===!1)return;if(v.layers.test(R.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&g===Jn)&&(!v.frustumCulled||i.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,v.matrixWorld);let w=e.update(v),P=v.material;if(Array.isArray(P)){let D=w.groups;for(let N=0,V=D.length;N<V;N++){let z=D[N],Z=P[z.materialIndex];if(Z&&Z.visible){let ne=A(v,Z,m,g);v.onBeforeShadow(n,v,R,E,w,ne,z),n.renderBufferDirect(E,null,w,ne,v,z),v.onAfterShadow(n,v,R,E,w,ne,z)}}}else if(P.visible){let D=A(v,P,m,g);v.onBeforeShadow(n,v,R,E,w,D,null),n.renderBufferDirect(E,null,w,D,v,null),v.onAfterShadow(n,v,R,E,w,D,null)}}let I=v.children;for(let w=0,P=I.length;w<P;w++)b(I[w],R,E,m,g)}function y(v){v.target.removeEventListener("dispose",y);for(let E in c){let m=c[E],g=v.target.uuid;g in m&&(m[g].dispose(),delete m[g])}}}var eb={[dc]:pc,[mc]:yc,[gc]:xc,[tr]:_c,[pc]:dc,[yc]:mc,[xc]:gc,[_c]:tr};function tb(n,e){function t(){let B=!1,oe=new kt,fe=null,Ce=new kt(0,0,0,0);return{setMask:function(ue){fe!==ue&&!B&&(n.colorMask(ue,ue,ue,ue),fe=ue)},setLocked:function(ue){B=ue},setClear:function(ue,ce,we,He,tt){tt===!0&&(ue*=He,ce*=He,we*=He),oe.set(ue,ce,we,He),Ce.equals(oe)===!1&&(n.clearColor(ue,ce,we,He),Ce.copy(oe))},reset:function(){B=!1,fe=null,Ce.set(-1,0,0,0)}}}function i(){let B=!1,oe=!1,fe=null,Ce=null,ue=null;return{setReversed:function(ce){if(oe!==ce){let we=e.get("EXT_clip_control");ce?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),oe=ce;let He=ue;ue=null,this.setClear(He)}},getReversed:function(){return oe},setTest:function(ce){ce?F(n.DEPTH_TEST):G(n.DEPTH_TEST)},setMask:function(ce){fe!==ce&&!B&&(n.depthMask(ce),fe=ce)},setFunc:function(ce){if(oe&&(ce=eb[ce]),Ce!==ce){switch(ce){case dc:n.depthFunc(n.NEVER);break;case pc:n.depthFunc(n.ALWAYS);break;case mc:n.depthFunc(n.LESS);break;case tr:n.depthFunc(n.LEQUAL);break;case gc:n.depthFunc(n.EQUAL);break;case _c:n.depthFunc(n.GEQUAL);break;case yc:n.depthFunc(n.GREATER);break;case xc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=ce}},setLocked:function(ce){B=ce},setClear:function(ce){ue!==ce&&(oe&&(ce=1-ce),n.clearDepth(ce),ue=ce)},reset:function(){B=!1,fe=null,Ce=null,ue=null,oe=!1}}}function r(){let B=!1,oe=null,fe=null,Ce=null,ue=null,ce=null,we=null,He=null,tt=null;return{setTest:function(st){B||(st?F(n.STENCIL_TEST):G(n.STENCIL_TEST))},setMask:function(st){oe!==st&&!B&&(n.stencilMask(st),oe=st)},setFunc:function(st,Qt,Yt){(fe!==st||Ce!==Qt||ue!==Yt)&&(n.stencilFunc(st,Qt,Yt),fe=st,Ce=Qt,ue=Yt)},setOp:function(st,Qt,Yt){(ce!==st||we!==Qt||He!==Yt)&&(n.stencilOp(st,Qt,Yt),ce=st,we=Qt,He=Yt)},setLocked:function(st){B=st},setClear:function(st){tt!==st&&(n.clearStencil(st),tt=st)},reset:function(){B=!1,oe=null,fe=null,Ce=null,ue=null,ce=null,we=null,He=null,tt=null}}}let s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],x=null,T=!1,_=null,p=null,M=null,A=null,b=null,y=null,v=null,R=new Ze(0,0,0),E=0,m=!1,g=null,S=null,I=null,w=null,P=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=V>=1):z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=V>=2);let Z=null,ne={},le=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),je=new kt().fromArray(le),Le=new kt().fromArray(Pe);function X(B,oe,fe,Ce){let ue=new Uint8Array(4),ce=n.createTexture();n.bindTexture(B,ce),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let we=0;we<fe;we++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(oe+we,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return ce}let O={};O[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),O[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),O[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),F(n.DEPTH_TEST),a.setFunc(tr),se(!1),re(zu),F(n.CULL_FACE),ae(vi);function F(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function G(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function $(B,oe){return h[B]!==oe?(n.bindFramebuffer(B,oe),h[B]=oe,B===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=oe),B===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function K(B,oe){let fe=d,Ce=!1;if(B){fe=f.get(oe),fe===void 0&&(fe=[],f.set(oe,fe));let ue=B.textures;if(fe.length!==ue.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,we=ue.length;ce<we;ce++)fe[ce]=n.COLOR_ATTACHMENT0+ce;fe.length=ue.length,Ce=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(fe)}function be(B){return x!==B?(n.useProgram(B),x=B,!0):!1}let Ee={[Li]:n.FUNC_ADD,[Rd]:n.FUNC_SUBTRACT,[Pd]:n.FUNC_REVERSE_SUBTRACT};Ee[Id]=n.MIN,Ee[kd]=n.MAX;let U={[Dd]:n.ZERO,[Ld]:n.ONE,[Ud]:n.SRC_COLOR,[Lo]:n.SRC_ALPHA,[Hd]:n.SRC_ALPHA_SATURATE,[Bd]:n.DST_COLOR,[Fd]:n.DST_ALPHA,[Nd]:n.ONE_MINUS_SRC_COLOR,[Uo]:n.ONE_MINUS_SRC_ALPHA,[zd]:n.ONE_MINUS_DST_COLOR,[Od]:n.ONE_MINUS_DST_ALPHA,[Vd]:n.CONSTANT_COLOR,[Gd]:n.ONE_MINUS_CONSTANT_COLOR,[Wd]:n.CONSTANT_ALPHA,[Xd]:n.ONE_MINUS_CONSTANT_ALPHA};function ae(B,oe,fe,Ce,ue,ce,we,He,tt,st){if(B===vi){T===!0&&(G(n.BLEND),T=!1);return}if(T===!1&&(F(n.BLEND),T=!0),B!==Cd){if(B!==_||st!==m){if((p!==Li||b!==Li)&&(n.blendEquation(n.FUNC_ADD),p=Li,b=Li),st)switch(B){case er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vu:n.blendFunc(n.ONE,n.ONE);break;case Gu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,A=null,y=null,v=null,R.set(0,0,0),E=0,_=B,m=st}return}ue=ue||oe,ce=ce||fe,we=we||Ce,(oe!==p||ue!==b)&&(n.blendEquationSeparate(Ee[oe],Ee[ue]),p=oe,b=ue),(fe!==M||Ce!==A||ce!==y||we!==v)&&(n.blendFuncSeparate(U[fe],U[Ce],U[ce],U[we]),M=fe,A=Ce,y=ce,v=we),(He.equals(R)===!1||tt!==E)&&(n.blendColor(He.r,He.g,He.b,tt),R.copy(He),E=tt),_=B,m=!1}function J(B,oe){B.side===Xt?G(n.CULL_FACE):F(n.CULL_FACE);let fe=B.side===Kt;oe&&(fe=!fe),se(fe),B.blending===er&&B.transparent===!1?ae(vi):ae(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),s.setMask(B.colorWrite);let Ce=B.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),de(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?F(n.SAMPLE_ALPHA_TO_COVERAGE):G(n.SAMPLE_ALPHA_TO_COVERAGE)}function se(B){g!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),g=B)}function re(B){B!==Ad?(F(n.CULL_FACE),B!==S&&(B===zu?n.cullFace(n.BACK):B===wd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):G(n.CULL_FACE),S=B}function ye(B){B!==I&&(N&&n.lineWidth(B),I=B)}function de(B,oe,fe){B?(F(n.POLYGON_OFFSET_FILL),(w!==oe||P!==fe)&&(n.polygonOffset(oe,fe),w=oe,P=fe)):G(n.POLYGON_OFFSET_FILL)}function Te(B){B?F(n.SCISSOR_TEST):G(n.SCISSOR_TEST)}function Ge(B){B===void 0&&(B=n.TEXTURE0+D-1),Z!==B&&(n.activeTexture(B),Z=B)}function ze(B,oe,fe){fe===void 0&&(Z===null?fe=n.TEXTURE0+D-1:fe=Z);let Ce=ne[fe];Ce===void 0&&(Ce={type:void 0,texture:void 0},ne[fe]=Ce),(Ce.type!==B||Ce.texture!==oe)&&(Z!==fe&&(n.activeTexture(fe),Z=fe),n.bindTexture(B,oe||O[B]),Ce.type=B,Ce.texture=oe)}function L(){let B=ne[Z];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function te(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Se(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ne(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Fe(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _e(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(B){je.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),je.copy(B))}function Xe(B){Le.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Le.copy(B))}function ke(B,oe){let fe=c.get(oe);fe===void 0&&(fe=new WeakMap,c.set(oe,fe));let Ce=fe.get(B);Ce===void 0&&(Ce=n.getUniformBlockIndex(oe,B.name),fe.set(B,Ce))}function Y(B,oe){let Ce=c.get(oe).get(B);l.get(oe)!==Ce&&(n.uniformBlockBinding(oe,Ce,B.__bindingPointIndex),l.set(oe,Ce))}function Me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Z=null,ne={},h={},f=new WeakMap,d=[],x=null,T=!1,_=null,p=null,M=null,A=null,b=null,y=null,v=null,R=new Ze(0,0,0),E=0,m=!1,g=null,S=null,I=null,w=null,P=null,je.set(0,0,n.canvas.width,n.canvas.height),Le.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:F,disable:G,bindFramebuffer:$,drawBuffers:K,useProgram:be,setBlending:ae,setMaterial:J,setFlipSided:se,setCullFace:re,setLineWidth:ye,setPolygonOffset:de,setScissorTest:Te,activeTexture:Ge,bindTexture:ze,unbindTexture:L,compressedTexImage2D:C,compressedTexImage3D:q,texImage2D:Fe,texImage3D:_e,updateUBOMapping:ke,uniformBlockBinding:Y,texStorage2D:Se,texStorage3D:Ne,texSubImage2D:te,texSubImage3D:he,compressedTexSubImage2D:ie,compressedTexSubImage3D:Ue,scissor:Ae,viewport:Xe,reset:Me}}function nb(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,C){return d?new OffscreenCanvas(L,C):js("canvas")}function T(L,C,q){let te=1,he=ze(L);if((he.width>q||he.height>q)&&(te=q/Math.max(he.width,he.height)),te<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ie=Math.floor(te*he.width),Ue=Math.floor(te*he.height);h===void 0&&(h=x(ie,Ue));let Se=C?x(ie,Ue):h;return Se.width=ie,Se.height=Ue,Se.getContext("2d").drawImage(L,0,0,ie,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ie+"x"+Ue+")."),Se}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),L;return L}function _(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(L,C,q,te,he=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ie=C;if(C===n.RED&&(q===n.FLOAT&&(ie=n.R32F),q===n.HALF_FLOAT&&(ie=n.R16F),q===n.UNSIGNED_BYTE&&(ie=n.R8)),C===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ie=n.R8UI),q===n.UNSIGNED_SHORT&&(ie=n.R16UI),q===n.UNSIGNED_INT&&(ie=n.R32UI),q===n.BYTE&&(ie=n.R8I),q===n.SHORT&&(ie=n.R16I),q===n.INT&&(ie=n.R32I)),C===n.RG&&(q===n.FLOAT&&(ie=n.RG32F),q===n.HALF_FLOAT&&(ie=n.RG16F),q===n.UNSIGNED_BYTE&&(ie=n.RG8)),C===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ie=n.RG8UI),q===n.UNSIGNED_SHORT&&(ie=n.RG16UI),q===n.UNSIGNED_INT&&(ie=n.RG32UI),q===n.BYTE&&(ie=n.RG8I),q===n.SHORT&&(ie=n.RG16I),q===n.INT&&(ie=n.RG32I)),C===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),q===n.UNSIGNED_INT&&(ie=n.RGB32UI),q===n.BYTE&&(ie=n.RGB8I),q===n.SHORT&&(ie=n.RGB16I),q===n.INT&&(ie=n.RGB32I)),C===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),q===n.UNSIGNED_INT&&(ie=n.RGBA32UI),q===n.BYTE&&(ie=n.RGBA8I),q===n.SHORT&&(ie=n.RGBA16I),q===n.INT&&(ie=n.RGBA32I)),C===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),C===n.RGBA){let Ue=he?Ws:ut.getTransfer(te);q===n.FLOAT&&(ie=n.RGBA32F),q===n.HALF_FLOAT&&(ie=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ie=Ue===gt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function b(L,C){let q;return L?C===null||C===Bi||C===ls?q=n.DEPTH24_STENCIL8:C===zn?q=n.DEPTH32F_STENCIL8:C===os&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Bi||C===ls?q=n.DEPTH_COMPONENT24:C===zn?q=n.DEPTH_COMPONENT32F:C===os&&(q=n.DEPTH_COMPONENT16),q}function y(L,C){return _(L)===!0||L.isFramebufferTexture&&L.minFilter!==nn&&L.minFilter!==On?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function v(L){let C=L.target;C.removeEventListener("dispose",v),E(C),C.isVideoTexture&&u.delete(C)}function R(L){let C=L.target;C.removeEventListener("dispose",R),g(C)}function E(L){let C=i.get(L);if(C.__webglInit===void 0)return;let q=L.source,te=f.get(q);if(te){let he=te[C.__cacheKey];he.usedTimes--,he.usedTimes===0&&m(L),Object.keys(te).length===0&&f.delete(q)}i.remove(L)}function m(L){let C=i.get(L);n.deleteTexture(C.__webglTexture);let q=L.source,te=f.get(q);delete te[C.__cacheKey],a.memory.textures--}function g(L){let C=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(C.__webglFramebuffer[te]))for(let he=0;he<C.__webglFramebuffer[te].length;he++)n.deleteFramebuffer(C.__webglFramebuffer[te][he]);else n.deleteFramebuffer(C.__webglFramebuffer[te]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[te])}else{if(Array.isArray(C.__webglFramebuffer))for(let te=0;te<C.__webglFramebuffer.length;te++)n.deleteFramebuffer(C.__webglFramebuffer[te]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let te=0;te<C.__webglColorRenderbuffer.length;te++)C.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[te]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let q=L.textures;for(let te=0,he=q.length;te<he;te++){let ie=i.get(q[te]);ie.__webglTexture&&(n.deleteTexture(ie.__webglTexture),a.memory.textures--),i.remove(q[te])}i.remove(L)}let S=0;function I(){S=0}function w(){let L=S;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),S+=1,L}function P(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function D(L,C){let q=i.get(L);if(L.isVideoTexture&&Te(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let te=L.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(q,L,C);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+C)}function N(L,C){let q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){O(q,L,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+C)}function V(L,C){let q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){O(q,L,C);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+C)}function z(L,C){let q=i.get(L);if(L.version>0&&q.__version!==L.version){F(q,L,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+C)}let Z={[No]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[Fo]:n.MIRRORED_REPEAT},ne={[nn]:n.NEAREST,[tp]:n.NEAREST_MIPMAP_NEAREST,[ba]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[Mc]:n.LINEAR_MIPMAP_NEAREST,[Oi]:n.LINEAR_MIPMAP_LINEAR},le={[sp]:n.NEVER,[hp]:n.ALWAYS,[ap]:n.LESS,[th]:n.LEQUAL,[op]:n.EQUAL,[up]:n.GEQUAL,[cp]:n.GREATER,[lp]:n.NOTEQUAL};function Pe(L,C){if(C.type===zn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===On||C.magFilter===Mc||C.magFilter===ba||C.magFilter===Oi||C.minFilter===On||C.minFilter===Mc||C.minFilter===ba||C.minFilter===Oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Z[C.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Z[C.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Z[C.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,ne[C.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,ne[C.minFilter]),C.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,le[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===nn||C.minFilter!==ba&&C.minFilter!==Oi||C.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function je(L,C){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",v));let te=C.source,he=f.get(te);he===void 0&&(he={},f.set(te,he));let ie=P(C);if(ie!==L.__cacheKey){he[ie]===void 0&&(he[ie]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),he[ie].usedTimes++;let Ue=he[L.__cacheKey];Ue!==void 0&&(he[L.__cacheKey].usedTimes--,Ue.usedTimes===0&&m(C)),L.__cacheKey=ie,L.__webglTexture=he[ie].texture}return q}function Le(L,C,q){return Math.floor(Math.floor(L/q)/C)}function X(L,C,q,te){let ie=L.updateRanges;if(ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,q,te,C.data);else{ie.sort((_e,Ae)=>_e.start-Ae.start);let Ue=0;for(let _e=1;_e<ie.length;_e++){let Ae=ie[Ue],Xe=ie[_e],ke=Ae.start+Ae.count,Y=Le(Xe.start,C.width,4),Me=Le(Ae.start,C.width,4);Xe.start<=ke+1&&Y===Me&&Le(Xe.start+Xe.count-1,C.width,4)===Y?Ae.count=Math.max(Ae.count,Xe.start+Xe.count-Ae.start):(++Ue,ie[Ue]=Xe)}ie.length=Ue+1;let Se=n.getParameter(n.UNPACK_ROW_LENGTH),Ne=n.getParameter(n.UNPACK_SKIP_PIXELS),Fe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let _e=0,Ae=ie.length;_e<Ae;_e++){let Xe=ie[_e],ke=Math.floor(Xe.start/4),Y=Math.ceil(Xe.count/4),Me=ke%C.width,B=Math.floor(ke/C.width),oe=Y,fe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,Me,B,oe,fe,q,te,C.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Se),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,Fe)}}function O(L,C,q){let te=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(te=n.TEXTURE_3D);let he=je(L,C),ie=C.source;t.bindTexture(te,L.__webglTexture,n.TEXTURE0+q);let Ue=i.get(ie);if(ie.version!==Ue.__version||he===!0){t.activeTexture(n.TEXTURE0+q);let Se=ut.getPrimaries(ut.workingColorSpace),Ne=C.colorSpace===Mi?null:ut.getPrimaries(C.colorSpace),Fe=C.colorSpace===Mi||Se===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let _e=T(C.image,!1,r.maxTextureSize);_e=Ge(C,_e);let Ae=s.convert(C.format,C.colorSpace),Xe=s.convert(C.type),ke=A(C.internalFormat,Ae,Xe,C.colorSpace,C.isVideoTexture);Pe(te,C);let Y,Me=C.mipmaps,B=C.isVideoTexture!==!0,oe=Ue.__version===void 0||he===!0,fe=ie.dataReady,Ce=y(C,_e);if(C.isDepthTexture)ke=b(C.format===us,C.type),oe&&(B?t.texStorage2D(n.TEXTURE_2D,1,ke,_e.width,_e.height):t.texImage2D(n.TEXTURE_2D,0,ke,_e.width,_e.height,0,Ae,Xe,null));else if(C.isDataTexture)if(Me.length>0){B&&oe&&t.texStorage2D(n.TEXTURE_2D,Ce,ke,Me[0].width,Me[0].height);for(let ue=0,ce=Me.length;ue<ce;ue++)Y=Me[ue],B?fe&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Y.width,Y.height,Ae,Xe,Y.data):t.texImage2D(n.TEXTURE_2D,ue,ke,Y.width,Y.height,0,Ae,Xe,Y.data);C.generateMipmaps=!1}else B?(oe&&t.texStorage2D(n.TEXTURE_2D,Ce,ke,_e.width,_e.height),fe&&X(C,_e,Ae,Xe)):t.texImage2D(n.TEXTURE_2D,0,ke,_e.width,_e.height,0,Ae,Xe,_e.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){B&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,ke,Me[0].width,Me[0].height,_e.depth);for(let ue=0,ce=Me.length;ue<ce;ue++)if(Y=Me[ue],C.format!==_n)if(Ae!==null)if(B){if(fe)if(C.layerUpdates.size>0){let we=ch(Y.width,Y.height,C.format,C.type);for(let He of C.layerUpdates){let tt=Y.data.subarray(He*we/Y.data.BYTES_PER_ELEMENT,(He+1)*we/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,He,Y.width,Y.height,1,Ae,tt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Y.width,Y.height,_e.depth,Ae,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,ke,Y.width,Y.height,_e.depth,0,Y.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Y.width,Y.height,_e.depth,Ae,Xe,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,ke,Y.width,Y.height,_e.depth,0,Ae,Xe,Y.data)}else{B&&oe&&t.texStorage2D(n.TEXTURE_2D,Ce,ke,Me[0].width,Me[0].height);for(let ue=0,ce=Me.length;ue<ce;ue++)Y=Me[ue],C.format!==_n?Ae!==null?B?fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,Y.width,Y.height,Ae,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,ke,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?fe&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Y.width,Y.height,Ae,Xe,Y.data):t.texImage2D(n.TEXTURE_2D,ue,ke,Y.width,Y.height,0,Ae,Xe,Y.data)}else if(C.isDataArrayTexture)if(B){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,ke,_e.width,_e.height,_e.depth),fe)if(C.layerUpdates.size>0){let ue=ch(_e.width,_e.height,C.format,C.type);for(let ce of C.layerUpdates){let we=_e.data.subarray(ce*ue/_e.data.BYTES_PER_ELEMENT,(ce+1)*ue/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,_e.width,_e.height,1,Ae,Xe,we)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ae,Xe,_e.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,_e.width,_e.height,_e.depth,0,Ae,Xe,_e.data);else if(C.isData3DTexture)B?(oe&&t.texStorage3D(n.TEXTURE_3D,Ce,ke,_e.width,_e.height,_e.depth),fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ae,Xe,_e.data)):t.texImage3D(n.TEXTURE_3D,0,ke,_e.width,_e.height,_e.depth,0,Ae,Xe,_e.data);else if(C.isFramebufferTexture){if(oe)if(B)t.texStorage2D(n.TEXTURE_2D,Ce,ke,_e.width,_e.height);else{let ue=_e.width,ce=_e.height;for(let we=0;we<Ce;we++)t.texImage2D(n.TEXTURE_2D,we,ke,ue,ce,0,Ae,Xe,null),ue>>=1,ce>>=1}}else if(Me.length>0){if(B&&oe){let ue=ze(Me[0]);t.texStorage2D(n.TEXTURE_2D,Ce,ke,ue.width,ue.height)}for(let ue=0,ce=Me.length;ue<ce;ue++)Y=Me[ue],B?fe&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Ae,Xe,Y):t.texImage2D(n.TEXTURE_2D,ue,ke,Ae,Xe,Y);C.generateMipmaps=!1}else if(B){if(oe){let ue=ze(_e);t.texStorage2D(n.TEXTURE_2D,Ce,ke,ue.width,ue.height)}fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,Xe,_e)}else t.texImage2D(n.TEXTURE_2D,0,ke,Ae,Xe,_e);_(C)&&p(te),Ue.__version=ie.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function F(L,C,q){if(C.image.length!==6)return;let te=je(L,C),he=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+q);let ie=i.get(he);if(he.version!==ie.__version||te===!0){t.activeTexture(n.TEXTURE0+q);let Ue=ut.getPrimaries(ut.workingColorSpace),Se=C.colorSpace===Mi?null:ut.getPrimaries(C.colorSpace),Ne=C.colorSpace===Mi||Ue===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Fe=C.isCompressedTexture||C.image[0].isCompressedTexture,_e=C.image[0]&&C.image[0].isDataTexture,Ae=[];for(let ce=0;ce<6;ce++)!Fe&&!_e?Ae[ce]=T(C.image[ce],!0,r.maxCubemapSize):Ae[ce]=_e?C.image[ce].image:C.image[ce],Ae[ce]=Ge(C,Ae[ce]);let Xe=Ae[0],ke=s.convert(C.format,C.colorSpace),Y=s.convert(C.type),Me=A(C.internalFormat,ke,Y,C.colorSpace),B=C.isVideoTexture!==!0,oe=ie.__version===void 0||te===!0,fe=he.dataReady,Ce=y(C,Xe);Pe(n.TEXTURE_CUBE_MAP,C);let ue;if(Fe){B&&oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,Me,Xe.width,Xe.height);for(let ce=0;ce<6;ce++){ue=Ae[ce].mipmaps;for(let we=0;we<ue.length;we++){let He=ue[we];C.format!==_n?ke!==null?B?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we,0,0,He.width,He.height,ke,He.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we,Me,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we,0,0,He.width,He.height,ke,Y,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we,Me,He.width,He.height,0,ke,Y,He.data)}}}else{if(ue=C.mipmaps,B&&oe){ue.length>0&&Ce++;let ce=ze(Ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,Me,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(_e){B?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ae[ce].width,Ae[ce].height,ke,Y,Ae[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Me,Ae[ce].width,Ae[ce].height,0,ke,Y,Ae[ce].data);for(let we=0;we<ue.length;we++){let tt=ue[we].image[ce].image;B?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we+1,0,0,tt.width,tt.height,ke,Y,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we+1,Me,tt.width,tt.height,0,ke,Y,tt.data)}}else{B?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ke,Y,Ae[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Me,ke,Y,Ae[ce]);for(let we=0;we<ue.length;we++){let He=ue[we];B?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we+1,0,0,ke,Y,He.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we+1,Me,ke,Y,He.image[ce])}}}_(C)&&p(n.TEXTURE_CUBE_MAP),ie.__version=he.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function G(L,C,q,te,he,ie){let Ue=s.convert(q.format,q.colorSpace),Se=s.convert(q.type),Ne=A(q.internalFormat,Ue,Se,q.colorSpace),Fe=i.get(C),_e=i.get(q);if(_e.__renderTarget=C,!Fe.__hasExternalTextures){let Ae=Math.max(1,C.width>>ie),Xe=Math.max(1,C.height>>ie);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,ie,Ne,Ae,Xe,C.depth,0,Ue,Se,null):t.texImage2D(he,ie,Ne,Ae,Xe,0,Ue,Se,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),de(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,he,_e.__webglTexture,0,ye(C)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,he,_e.__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $(L,C,q){if(n.bindRenderbuffer(n.RENDERBUFFER,L),C.depthBuffer){let te=C.depthTexture,he=te&&te.isDepthTexture?te.type:null,ie=b(C.stencilBuffer,he),Ue=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=ye(C);de(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se,ie,C.width,C.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se,ie,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,ie,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,L)}else{let te=C.textures;for(let he=0;he<te.length;he++){let ie=te[he],Ue=s.convert(ie.format,ie.colorSpace),Se=s.convert(ie.type),Ne=A(ie.internalFormat,Ue,Se,ie.colorSpace),Fe=ye(C);q&&de(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,Ne,C.width,C.height):de(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe,Ne,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function K(L,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=i.get(C.depthTexture);te.__renderTarget=C,(!te.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),D(C.depthTexture,0);let he=te.__webglTexture,ie=ye(C);if(C.depthTexture.format===Gr)de(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0);else if(C.depthTexture.format===us)de(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function be(L){let C=i.get(L),q=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let te=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),te){let he=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,te.removeEventListener("dispose",he)};te.addEventListener("dispose",he),C.__depthDisposeCallback=he}C.__boundDepthTexture=te}if(L.depthTexture&&!C.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let te=L.texture.mipmaps;te&&te.length>0?K(C.__webglFramebuffer[0],L):K(C.__webglFramebuffer,L)}else if(q){C.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[te]),C.__webglDepthbuffer[te]===void 0)C.__webglDepthbuffer[te]=n.createRenderbuffer(),$(C.__webglDepthbuffer[te],L,!1);else{let he=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=C.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,ie)}}else{let te=L.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),$(C.__webglDepthbuffer,L,!1);else{let he=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,ie)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(L,C,q){let te=i.get(L);C!==void 0&&G(te.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&be(L)}function U(L){let C=L.texture,q=i.get(L),te=i.get(C);L.addEventListener("dispose",R);let he=L.textures,ie=L.isWebGLCubeRenderTarget===!0,Ue=he.length>1;if(Ue||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=C.version,a.memory.textures++),ie){q.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer[Se]=[];for(let Ne=0;Ne<C.mipmaps.length;Ne++)q.__webglFramebuffer[Se][Ne]=n.createFramebuffer()}else q.__webglFramebuffer[Se]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer=[];for(let Se=0;Se<C.mipmaps.length;Se++)q.__webglFramebuffer[Se]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let Se=0,Ne=he.length;Se<Ne;Se++){let Fe=i.get(he[Se]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&de(L)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Se=0;Se<he.length;Se++){let Ne=he[Se];q.__webglColorRenderbuffer[Se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Se]);let Fe=s.convert(Ne.format,Ne.colorSpace),_e=s.convert(Ne.type),Ae=A(Ne.internalFormat,Fe,_e,Ne.colorSpace,L.isXRRenderTarget===!0),Xe=ye(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,Ae,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,q.__webglColorRenderbuffer[Se])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),$(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ie){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),Pe(n.TEXTURE_CUBE_MAP,C);for(let Se=0;Se<6;Se++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ne=0;Ne<C.mipmaps.length;Ne++)G(q.__webglFramebuffer[Se][Ne],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ne);else G(q.__webglFramebuffer[Se],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);_(C)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let Se=0,Ne=he.length;Se<Ne;Se++){let Fe=he[Se],_e=i.get(Fe),Ae=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ae=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,_e.__webglTexture),Pe(Ae,Fe),G(q.__webglFramebuffer,L,Fe,n.COLOR_ATTACHMENT0+Se,Ae,0),_(Fe)&&p(Ae)}t.unbindTexture()}else{let Se=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Se=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,te.__webglTexture),Pe(Se,C),C.mipmaps&&C.mipmaps.length>0)for(let Ne=0;Ne<C.mipmaps.length;Ne++)G(q.__webglFramebuffer[Ne],L,C,n.COLOR_ATTACHMENT0,Se,Ne);else G(q.__webglFramebuffer,L,C,n.COLOR_ATTACHMENT0,Se,0);_(C)&&p(Se),t.unbindTexture()}L.depthBuffer&&be(L)}function ae(L){let C=L.textures;for(let q=0,te=C.length;q<te;q++){let he=C[q];if(_(he)){let ie=M(L),Ue=i.get(he).__webglTexture;t.bindTexture(ie,Ue),p(ie),t.unbindTexture()}}}let J=[],se=[];function re(L){if(L.samples>0){if(de(L)===!1){let C=L.textures,q=L.width,te=L.height,he=n.COLOR_BUFFER_BIT,ie=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(L),Se=C.length>1;if(Se)for(let Fe=0;Fe<C.length;Fe++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Ne=L.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Fe=0;Fe<C.length;Fe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),Se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Fe]);let _e=i.get(C[Fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_e,0)}n.blitFramebuffer(0,0,q,te,0,0,q,te,he,n.NEAREST),l===!0&&(J.length=0,se.length=0,J.push(n.COLOR_ATTACHMENT0+Fe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(J.push(ie),se.push(ie),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,se)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Se)for(let Fe=0;Fe<C.length;Fe++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Fe]);let _e=i.get(C[Fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,_e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let C=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function ye(L){return Math.min(r.maxSamples,L.samples)}function de(L){let C=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Te(L){let C=a.render.frame;u.get(L)!==C&&(u.set(L,C),L.update())}function Ge(L,C){let q=L.colorSpace,te=L.format,he=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==nr&&q!==Mi&&(ut.getTransfer(q)===gt?(te!==_n||he!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),C}function ze(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=w,this.resetTextureUnits=I,this.setTexture2D=D,this.setTexture2DArray=N,this.setTexture3D=V,this.setTextureCube=z,this.rebindTextures=Ee,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=G,this.useMultisampledRTT=de}function ib(n,e){function t(i,r=Mi){let s,a=ut.getTransfer(r);if(i===Bn)return n.UNSIGNED_BYTE;if(i===Tc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ec)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$u)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ju)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qu)return n.BYTE;if(i===Yu)return n.SHORT;if(i===os)return n.UNSIGNED_SHORT;if(i===Sc)return n.INT;if(i===Bi)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===cs)return n.HALF_FLOAT;if(i===Zu)return n.ALPHA;if(i===Ku)return n.RGB;if(i===_n)return n.RGBA;if(i===Gr)return n.DEPTH_COMPONENT;if(i===us)return n.DEPTH_STENCIL;if(i===Ac)return n.RED;if(i===wc)return n.RED_INTEGER;if(i===Qu)return n.RG;if(i===Cc)return n.RG_INTEGER;if(i===Rc)return n.RGBA_INTEGER;if(i===Ma||i===Sa||i===Ta||i===Ea)if(a===gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ma)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ma)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ea)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pc||i===Ic||i===kc||i===Dc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Pc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ic)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lc||i===Uc||i===Nc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Lc||i===Uc)return a===gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Nc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Fc||i===Oc||i===Bc||i===zc||i===Hc||i===Vc||i===Gc||i===Wc||i===Xc||i===jc||i===qc||i===Yc||i===$c||i===Jc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Fc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$c)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zc||i===Kc||i===Qc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Zc)return a===gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===el||i===tl||i===nl||i===il)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===el)return s.COMPRESSED_RED_RGTC1_EXT;if(i===tl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===il)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var rb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new un({vertexShader:rb,fragmentShader:sb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new $n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends mi{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,x=null,T=typeof XRWebGLBinding<"u",_=new bh,p={},M=t.getContextAttributes(),A=null,b=null,y=[],v=[],R=new ve,E=null,m=new $t;m.viewport=new kt;let g=new $t;g.viewport=new kt;let S=[m,g],I=new hc,w=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let F=y[O];return F===void 0&&(F=new Yr,y[O]=F),F.getTargetRaySpace()},this.getControllerGrip=function(O){let F=y[O];return F===void 0&&(F=new Yr,y[O]=F),F.getGripSpace()},this.getHand=function(O){let F=y[O];return F===void 0&&(F=new Yr,y[O]=F),F.getHandSpace()};function D(O){let F=v.indexOf(O.inputSource);if(F===-1)return;let G=y[F];G!==void 0&&(G.update(O.inputSource,O.frame,c||a),G.dispatchEvent({type:O.type,data:O.inputSource}))}function N(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",V);for(let O=0;O<y.length;O++){let F=v[O];F!==null&&(v[O]=null,y[O].disconnect(F))}w=null,P=null,_.reset();for(let O in p)delete p[O];e.setRenderTarget(A),d=null,f=null,h=null,r=null,b=null,X.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){s=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&T&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(O){if(r=O,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",N),r.addEventListener("inputsourceschange",V),M.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(R),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,$=null,K=null;M.depth&&(K=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=M.stencil?us:Gr,$=M.stencil?ls:Bi);let be={colorFormat:t.RGBA8,depthFormat:K,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(be),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new qn(f.textureWidth,f.textureHeight,{format:_n,type:Bn,depthTexture:new ea(f.textureWidth,f.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let G={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,G),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new qn(d.framebufferWidth,d.framebufferHeight,{format:_n,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),X.setContext(r),X.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function V(O){for(let F=0;F<O.removed.length;F++){let G=O.removed[F],$=v.indexOf(G);$>=0&&(v[$]=null,y[$].disconnect(G))}for(let F=0;F<O.added.length;F++){let G=O.added[F],$=v.indexOf(G);if($===-1){for(let be=0;be<y.length;be++)if(be>=v.length){v.push(G),$=be;break}else if(v[be]===null){v[be]=G,$=be;break}if($===-1)break}let K=y[$];K&&K.connect(G)}}let z=new H,Z=new H;function ne(O,F,G){z.setFromMatrixPosition(F.matrixWorld),Z.setFromMatrixPosition(G.matrixWorld);let $=z.distanceTo(Z),K=F.projectionMatrix.elements,be=G.projectionMatrix.elements,Ee=K[14]/(K[10]-1),U=K[14]/(K[10]+1),ae=(K[9]+1)/K[5],J=(K[9]-1)/K[5],se=(K[8]-1)/K[0],re=(be[8]+1)/be[0],ye=Ee*se,de=Ee*re,Te=$/(-se+re),Ge=Te*-se;if(F.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Ge),O.translateZ(Te),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),K[10]===-1)O.projectionMatrix.copy(F.projectionMatrix),O.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let ze=Ee+Te,L=U+Te,C=ye-Ge,q=de+($-Ge),te=ae*U/L*ze,he=J*U/L*ze;O.projectionMatrix.makePerspective(C,q,te,he,ze,L),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function le(O,F){F===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(F.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(r===null)return;let F=O.near,G=O.far;_.texture!==null&&(_.depthNear>0&&(F=_.depthNear),_.depthFar>0&&(G=_.depthFar)),I.near=g.near=m.near=F,I.far=g.far=m.far=G,(w!==I.near||P!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),w=I.near,P=I.far),I.layers.mask=O.layers.mask|6,m.layers.mask=I.layers.mask&3,g.layers.mask=I.layers.mask&5;let $=O.parent,K=I.cameras;le(I,$);for(let be=0;be<K.length;be++)le(K[be],$);K.length===2?ne(I,m,g):I.projectionMatrix.copy(m.projectionMatrix),Pe(O,I,$)};function Pe(O,F,G){G===null?O.matrix.copy(F.matrixWorld):(O.matrix.copy(G.matrixWorld),O.matrix.invert(),O.matrix.multiply(F.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(F.projectionMatrix),O.projectionMatrixInverse.copy(F.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Bo*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(O){l=O,f!==null&&(f.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(I)},this.getCameraTexture=function(O){return p[O]};let je=null;function Le(O,F){if(u=F.getViewerPose(c||a),x=F,u!==null){let G=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let $=!1;G.length!==I.cameras.length&&(I.cameras.length=0,$=!0);for(let U=0;U<G.length;U++){let ae=G[U],J=null;if(d!==null)J=d.getViewport(ae);else{let re=h.getViewSubImage(f,ae);J=re.viewport,U===0&&(e.setRenderTargetTextures(b,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(b))}let se=S[U];se===void 0&&(se=new $t,se.layers.enable(U),se.viewport=new kt,S[U]=se),se.matrix.fromArray(ae.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(ae.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(J.x,J.y,J.width,J.height),U===0&&(I.matrix.copy(se.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),$===!0&&I.cameras.push(se)}let K=r.enabledFeatures;if(K&&K.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&T){h=i.getBinding();let U=h.getDepthInformation(G[0]);U&&U.isValid&&U.texture&&_.init(U,r.renderState)}if(K&&K.includes("camera-access")&&T){e.state.unbindTexture(),h=i.getBinding();for(let U=0;U<G.length;U++){let ae=G[U].camera;if(ae){let J=p[ae];J||(J=new ta,p[ae]=J);let se=h.getCameraImage(ae);J.sourceTexture=se}}}}for(let G=0;G<y.length;G++){let $=v[G],K=y[G];$!==null&&K!==void 0&&K.update($,F,c||a)}je&&je(O,F),F.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:F}),x=null}let X=new Wp;X.setAnimationLoop(Le),this.setAnimationLoop=function(O){je=O},this.dispose=function(){}}},hr=new gn,ab=new dt;function ob(n,e){function t(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function i(_,p){p.color.getRGB(_.fogColor.value,rh(n)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function r(_,p,M,A,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(_,p):p.isMeshToonMaterial?(s(_,p),h(_,p)):p.isMeshPhongMaterial?(s(_,p),u(_,p)):p.isMeshStandardMaterial?(s(_,p),f(_,p),p.isMeshPhysicalMaterial&&d(_,p,b)):p.isMeshMatcapMaterial?(s(_,p),x(_,p)):p.isMeshDepthMaterial?s(_,p):p.isMeshDistanceMaterial?(s(_,p),T(_,p)):p.isMeshNormalMaterial?s(_,p):p.isLineBasicMaterial?(a(_,p),p.isLineDashedMaterial&&o(_,p)):p.isPointsMaterial?l(_,p,M,A):p.isSpriteMaterial?c(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,t(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===Kt&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,t(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===Kt&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,t(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,t(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);let M=e.get(p),A=M.envMap,b=M.envMapRotation;A&&(_.envMap.value=A,hr.copy(b),hr.x*=-1,hr.y*=-1,hr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),_.envMapRotation.value.setFromMatrix4(ab.makeRotationFromEuler(hr)),_.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,_.aoMapTransform))}function a(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform))}function o(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,M,A){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*M,_.scale.value=A*.5,p.map&&(_.map.value=p.map,t(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function u(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function h(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function f(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function d(_,p,M){_.ior.value=p.ior,p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=M.texture,_.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,p){p.matcap&&(_.matcap.value=p.matcap)}function T(_,p){let M=e.get(p).light;_.referencePosition.value.setFromMatrixPosition(M.matrixWorld),_.nearDistance.value=M.shadow.camera.near,_.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function cb(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,A){let b=A.program;i.uniformBlockBinding(M,b)}function c(M,A){let b=r[M.id];b===void 0&&(x(M),b=u(M),r[M.id]=b,M.addEventListener("dispose",_));let y=A.program;i.updateUBOMapping(M,y);let v=e.render.frame;s[M.id]!==v&&(f(M),s[M.id]=v)}function u(M){let A=h();M.__bindingPointIndex=A;let b=n.createBuffer(),y=M.__size,v=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,v),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,b),b}function h(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let A=r[M.id],b=M.uniforms,y=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let v=0,R=b.length;v<R;v++){let E=Array.isArray(b[v])?b[v]:[b[v]];for(let m=0,g=E.length;m<g;m++){let S=E[m];if(d(S,v,m,y)===!0){let I=S.__offset,w=Array.isArray(S.value)?S.value:[S.value],P=0;for(let D=0;D<w.length;D++){let N=w[D],V=T(N);typeof N=="number"||typeof N=="boolean"?(S.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,I+P,S.__data)):N.isMatrix3?(S.__data[0]=N.elements[0],S.__data[1]=N.elements[1],S.__data[2]=N.elements[2],S.__data[3]=0,S.__data[4]=N.elements[3],S.__data[5]=N.elements[4],S.__data[6]=N.elements[5],S.__data[7]=0,S.__data[8]=N.elements[6],S.__data[9]=N.elements[7],S.__data[10]=N.elements[8],S.__data[11]=0):(N.toArray(S.__data,P),P+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,A,b,y){let v=M.value,R=A+"_"+b;if(y[R]===void 0)return typeof v=="number"||typeof v=="boolean"?y[R]=v:y[R]=v.clone(),!0;{let E=y[R];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return y[R]=v,!0}else if(E.equals(v)===!1)return E.copy(v),!0}return!1}function x(M){let A=M.uniforms,b=0,y=16;for(let R=0,E=A.length;R<E;R++){let m=Array.isArray(A[R])?A[R]:[A[R]];for(let g=0,S=m.length;g<S;g++){let I=m[g],w=Array.isArray(I.value)?I.value:[I.value];for(let P=0,D=w.length;P<D;P++){let N=w[P],V=T(N),z=b%y,Z=z%V.boundary,ne=z+Z;b+=Z,ne!==0&&y-ne<V.storage&&(b+=y-ne),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=b,b+=V.storage}}}let v=b%y;return v>0&&(b+=y-v),M.__size=b,M.__cache={},this}function T(M){let A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=48,A.storage=48):M.isMatrix4?(A.boundary=64,A.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),A}function _(M){let A=M.target;A.removeEventListener("dispose",_);let b=a.indexOf(A.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function p(){for(let M in r)n.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}var cl=class{constructor(e={}){let{canvas:t=fp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let x=new Uint32Array(4),T=new Int32Array(4),_=null,p=null,M=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,y=!1;this._outputColorSpace=Tn;let v=0,R=0,E=null,m=-1,g=null,S=new kt,I=new kt,w=null,P=new Ze(0),D=0,N=t.width,V=t.height,z=1,Z=null,ne=null,le=new kt(0,0,N,V),Pe=new kt(0,0,N,V),je=!1,Le=new Kr,X=!1,O=!1,F=new dt,G=new H,$=new kt,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Ee(){return E===null?z:1}let U=i;function ae(k,W){return t.getContext(k,W)}try{let k={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ue,!1),U===null){let W="webgl2";if(U=ae(W,k),U===null)throw ae(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let J,se,re,ye,de,Te,Ge,ze,L,C,q,te,he,ie,Ue,Se,Ne,Fe,_e,Ae,Xe,ke,Y,Me;function B(){J=new Ax(U),J.init(),ke=new ib(U,J),se=new xx(U,J,e,ke),re=new tb(U,J),se.reversedDepthBuffer&&f&&re.buffers.depth.setReversed(!0),ye=new Rx(U),de=new Vv,Te=new nb(U,J,re,de,se,ke,ye),Ge=new bx(b),ze=new Ex(b),L=new Ug(U),Y=new _x(U,L),C=new wx(U,L,ye,Y),q=new Ix(U,C,L,ye),_e=new Px(U,se,Te),Se=new vx(de),te=new Hv(b,Ge,ze,J,se,Y,Se),he=new ob(b,de),ie=new Wv,Ue=new Jv(J),Fe=new gx(b,Ge,ze,re,q,d,l),Ne=new Qv(b,q,se),Me=new cb(U,ye,se,re),Ae=new yx(U,J,ye),Xe=new Cx(U,J,ye),ye.programs=te.programs,b.capabilities=se,b.extensions=J,b.properties=de,b.renderLists=ie,b.shadowMap=Ne,b.state=re,b.info=ye}B();let oe=new Mh(b,U);this.xr=oe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let k=J.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=J.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(k){k!==void 0&&(z=k,this.setSize(N,V,!1))},this.getSize=function(k){return k.set(N,V)},this.setSize=function(k,W,Q=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=k,V=W,t.width=Math.floor(k*z),t.height=Math.floor(W*z),Q===!0&&(t.style.width=k+"px",t.style.height=W+"px"),this.setViewport(0,0,k,W)},this.getDrawingBufferSize=function(k){return k.set(N*z,V*z).floor()},this.setDrawingBufferSize=function(k,W,Q){N=k,V=W,z=Q,t.width=Math.floor(k*Q),t.height=Math.floor(W*Q),this.setViewport(0,0,k,W)},this.getCurrentViewport=function(k){return k.copy(S)},this.getViewport=function(k){return k.copy(le)},this.setViewport=function(k,W,Q,ee){k.isVector4?le.set(k.x,k.y,k.z,k.w):le.set(k,W,Q,ee),re.viewport(S.copy(le).multiplyScalar(z).round())},this.getScissor=function(k){return k.copy(Pe)},this.setScissor=function(k,W,Q,ee){k.isVector4?Pe.set(k.x,k.y,k.z,k.w):Pe.set(k,W,Q,ee),re.scissor(I.copy(Pe).multiplyScalar(z).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(k){re.setScissorTest(je=k)},this.setOpaqueSort=function(k){Z=k},this.setTransparentSort=function(k){ne=k},this.getClearColor=function(k){return k.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(k=!0,W=!0,Q=!0){let ee=0;if(k){let j=!1;if(E!==null){let xe=E.texture.format;j=xe===Rc||xe===Cc||xe===wc}if(j){let xe=E.texture.type,Ie=xe===Bn||xe===Bi||xe===os||xe===ls||xe===Tc||xe===Ec,Be=Fe.getClearColor(),De=Fe.getClearAlpha(),$e=Be.r,Ke=Be.g,We=Be.b;Ie?(x[0]=$e,x[1]=Ke,x[2]=We,x[3]=De,U.clearBufferuiv(U.COLOR,0,x)):(T[0]=$e,T[1]=Ke,T[2]=We,T[3]=De,U.clearBufferiv(U.COLOR,0,T))}else ee|=U.COLOR_BUFFER_BIT}W&&(ee|=U.DEPTH_BUFFER_BIT),Q&&(ee|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Fe.dispose(),ie.dispose(),Ue.dispose(),de.dispose(),Ge.dispose(),ze.dispose(),q.dispose(),Y.dispose(),Me.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Yt),oe.removeEventListener("sessionend",Ps),qi.stop()};function fe(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let k=ye.autoReset,W=Ne.enabled,Q=Ne.autoUpdate,ee=Ne.needsUpdate,j=Ne.type;B(),ye.autoReset=k,Ne.enabled=W,Ne.autoUpdate=Q,Ne.needsUpdate=ee,Ne.type=j}function ue(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function ce(k){let W=k.target;W.removeEventListener("dispose",ce),we(W)}function we(k){He(k),de.remove(k)}function He(k){let W=de.get(k).programs;W!==void 0&&(W.forEach(function(Q){te.releaseProgram(Q)}),k.isShaderMaterial&&te.releaseShaderCache(k))}this.renderBufferDirect=function(k,W,Q,ee,j,xe){W===null&&(W=K);let Ie=j.isMesh&&j.matrixWorld.determinant()<0,Be=h0(k,W,Q,ee,j);re.setMaterial(ee,Ie);let De=Q.index,$e=1;if(ee.wireframe===!0){if(De=C.getWireframeAttribute(Q),De===void 0)return;$e=2}let Ke=Q.drawRange,We=Q.attributes.position,at=Ke.start*$e,yt=(Ke.start+Ke.count)*$e;xe!==null&&(at=Math.max(at,xe.start*$e),yt=Math.min(yt,(xe.start+xe.count)*$e)),De!==null?(at=Math.max(at,0),yt=Math.min(yt,De.count)):We!=null&&(at=Math.max(at,0),yt=Math.min(yt,We.count));let Lt=yt-at;if(Lt<0||Lt===1/0)return;Y.setup(j,ee,Be,Q,De);let Mt,xt=Ae;if(De!==null&&(Mt=L.get(De),xt=Xe,xt.setIndex(Mt)),j.isMesh)ee.wireframe===!0?(re.setLineWidth(ee.wireframeLinewidth*Ee()),xt.setMode(U.LINES)):xt.setMode(U.TRIANGLES);else if(j.isLine){let qe=ee.linewidth;qe===void 0&&(qe=1),re.setLineWidth(qe*Ee()),j.isLineSegments?xt.setMode(U.LINES):j.isLineLoop?xt.setMode(U.LINE_LOOP):xt.setMode(U.LINE_STRIP)}else j.isPoints?xt.setMode(U.POINTS):j.isSprite&&xt.setMode(U.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))xt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let qe=j._multiDrawStarts,Rt=j._multiDrawCounts,ft=j._multiDrawCount,vn=De?L.get(De).bytesPerElement:1,Cr=de.get(ee).currentProgram.getUniforms();for(let bn=0;bn<ft;bn++)Cr.setValue(U,"_gl_DrawID",bn),xt.render(qe[bn]/vn,Rt[bn])}else if(j.isInstancedMesh)xt.renderInstances(at,Lt,j.count);else if(Q.isInstancedBufferGeometry){let qe=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Rt=Math.min(Q.instanceCount,qe);xt.renderInstances(at,Lt,Rt)}else xt.render(at,Lt)};function tt(k,W,Q){k.transparent===!0&&k.side===Xt&&k.forceSinglePass===!1?(k.side=Kt,k.needsUpdate=!0,no(k,W,Q),k.side=pi,k.needsUpdate=!0,no(k,W,Q),k.side=Xt):no(k,W,Q)}this.compile=function(k,W,Q=null){Q===null&&(Q=k),p=Ue.get(Q),p.init(W),A.push(p),Q.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),k!==Q&&k.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let ee=new Set;return k.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let xe=j.material;if(xe)if(Array.isArray(xe))for(let Ie=0;Ie<xe.length;Ie++){let Be=xe[Ie];tt(Be,Q,j),ee.add(Be)}else tt(xe,Q,j),ee.add(xe)}),p=A.pop(),ee},this.compileAsync=function(k,W,Q=null){let ee=this.compile(k,W,Q);return new Promise(j=>{function xe(){if(ee.forEach(function(Ie){de.get(Ie).currentProgram.isReady()&&ee.delete(Ie)}),ee.size===0){j(k);return}setTimeout(xe,10)}J.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let st=null;function Qt(k){st&&st(k)}function Yt(){qi.stop()}function Ps(){qi.start()}let qi=new Wp;qi.setAnimationLoop(Qt),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(k){st=k,oe.setAnimationLoop(k),k===null?qi.stop():qi.start()},oe.addEventListener("sessionstart",Yt),oe.addEventListener("sessionend",Ps),this.render=function(k,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(W),W=oe.getCamera()),k.isScene===!0&&k.onBeforeRender(b,k,W,E),p=Ue.get(k,A.length),p.init(W),A.push(p),F.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Le.setFromProjectionMatrix(F,Fn,W.reversedDepth),O=this.localClippingEnabled,X=Se.init(this.clippingPlanes,O),_=ie.get(k,M.length),_.init(),M.push(_),oe.enabled===!0&&oe.isPresenting===!0){let xe=b.xr.getDepthSensingMesh();xe!==null&&$l(xe,W,-1/0,b.sortObjects)}$l(k,W,0,b.sortObjects),_.finish(),b.sortObjects===!0&&_.sort(Z,ne),be=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,be&&Fe.addToRenderList(_,k),this.info.render.frame++,X===!0&&Se.beginShadows();let Q=p.state.shadowsArray;Ne.render(Q,k,W),X===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=_.opaque,j=_.transmissive;if(p.setupLights(),W.isArrayCamera){let xe=W.cameras;if(j.length>0)for(let Ie=0,Be=xe.length;Ie<Be;Ie++){let De=xe[Ie];Wf(ee,j,k,De)}be&&Fe.render(k);for(let Ie=0,Be=xe.length;Ie<Be;Ie++){let De=xe[Ie];Gf(_,k,De,De.viewport)}}else j.length>0&&Wf(ee,j,k,W),be&&Fe.render(k),Gf(_,k,W);E!==null&&R===0&&(Te.updateMultisampleRenderTarget(E),Te.updateRenderTargetMipmap(E)),k.isScene===!0&&k.onAfterRender(b,k,W),Y.resetDefaultState(),m=-1,g=null,A.pop(),A.length>0?(p=A[A.length-1],X===!0&&Se.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?_=M[M.length-1]:_=null};function $l(k,W,Q,ee){if(k.visible===!1)return;if(k.layers.test(W.layers)){if(k.isGroup)Q=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(W);else if(k.isLight)p.pushLight(k),k.castShadow&&p.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||Le.intersectsSprite(k)){ee&&$.setFromMatrixPosition(k.matrixWorld).applyMatrix4(F);let Ie=q.update(k),Be=k.material;Be.visible&&_.push(k,Ie,Be,Q,$.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||Le.intersectsObject(k))){let Ie=q.update(k),Be=k.material;if(ee&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),$.copy(k.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),$.copy(Ie.boundingSphere.center)),$.applyMatrix4(k.matrixWorld).applyMatrix4(F)),Array.isArray(Be)){let De=Ie.groups;for(let $e=0,Ke=De.length;$e<Ke;$e++){let We=De[$e],at=Be[We.materialIndex];at&&at.visible&&_.push(k,Ie,at,Q,$.z,We)}}else Be.visible&&_.push(k,Ie,Be,Q,$.z,null)}}let xe=k.children;for(let Ie=0,Be=xe.length;Ie<Be;Ie++)$l(xe[Ie],W,Q,ee)}function Gf(k,W,Q,ee){let j=k.opaque,xe=k.transmissive,Ie=k.transparent;p.setupLightsView(Q),X===!0&&Se.setGlobalState(b.clippingPlanes,Q),ee&&re.viewport(S.copy(ee)),j.length>0&&to(j,W,Q),xe.length>0&&to(xe,W,Q),Ie.length>0&&to(Ie,W,Q),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Wf(k,W,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new qn(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?cs:Bn,minFilter:Oi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let xe=p.state.transmissionRenderTarget[ee.id],Ie=ee.viewport||S;xe.setSize(Ie.z*b.transmissionResolutionScale,Ie.w*b.transmissionResolutionScale);let Be=b.getRenderTarget(),De=b.getActiveCubeFace(),$e=b.getActiveMipmapLevel();b.setRenderTarget(xe),b.getClearColor(P),D=b.getClearAlpha(),D<1&&b.setClearColor(16777215,.5),b.clear(),be&&Fe.render(Q);let Ke=b.toneMapping;b.toneMapping=bi;let We=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),X===!0&&Se.setGlobalState(b.clippingPlanes,ee),to(k,Q,ee),Te.updateMultisampleRenderTarget(xe),Te.updateRenderTargetMipmap(xe),J.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let yt=0,Lt=W.length;yt<Lt;yt++){let Mt=W[yt],xt=Mt.object,qe=Mt.geometry,Rt=Mt.material,ft=Mt.group;if(Rt.side===Xt&&xt.layers.test(ee.layers)){let vn=Rt.side;Rt.side=Kt,Rt.needsUpdate=!0,Xf(xt,Q,ee,qe,Rt,ft),Rt.side=vn,Rt.needsUpdate=!0,at=!0}}at===!0&&(Te.updateMultisampleRenderTarget(xe),Te.updateRenderTargetMipmap(xe))}b.setRenderTarget(Be,De,$e),b.setClearColor(P,D),We!==void 0&&(ee.viewport=We),b.toneMapping=Ke}function to(k,W,Q){let ee=W.isScene===!0?W.overrideMaterial:null;for(let j=0,xe=k.length;j<xe;j++){let Ie=k[j],Be=Ie.object,De=Ie.geometry,$e=Ie.group,Ke=Ie.material;Ke.allowOverride===!0&&ee!==null&&(Ke=ee),Be.layers.test(Q.layers)&&Xf(Be,W,Q,De,Ke,$e)}}function Xf(k,W,Q,ee,j,xe){k.onBeforeRender(b,W,Q,ee,j,xe),k.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),j.onBeforeRender(b,W,Q,ee,k,xe),j.transparent===!0&&j.side===Xt&&j.forceSinglePass===!1?(j.side=Kt,j.needsUpdate=!0,b.renderBufferDirect(Q,W,ee,j,k,xe),j.side=pi,j.needsUpdate=!0,b.renderBufferDirect(Q,W,ee,j,k,xe),j.side=Xt):b.renderBufferDirect(Q,W,ee,j,k,xe),k.onAfterRender(b,W,Q,ee,j,xe)}function no(k,W,Q){W.isScene!==!0&&(W=K);let ee=de.get(k),j=p.state.lights,xe=p.state.shadowsArray,Ie=j.state.version,Be=te.getParameters(k,j.state,xe,W,Q),De=te.getProgramCacheKey(Be),$e=ee.programs;ee.environment=k.isMeshStandardMaterial?W.environment:null,ee.fog=W.fog,ee.envMap=(k.isMeshStandardMaterial?ze:Ge).get(k.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&k.envMap===null?W.environmentRotation:k.envMapRotation,$e===void 0&&(k.addEventListener("dispose",ce),$e=new Map,ee.programs=$e);let Ke=$e.get(De);if(Ke!==void 0){if(ee.currentProgram===Ke&&ee.lightsStateVersion===Ie)return qf(k,Be),Ke}else Be.uniforms=te.getUniforms(k),k.onBeforeCompile(Be,b),Ke=te.acquireProgram(Be,De),$e.set(De,Ke),ee.uniforms=Be.uniforms;let We=ee.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(We.clippingPlanes=Se.uniform),qf(k,Be),ee.needsLights=d0(k),ee.lightsStateVersion=Ie,ee.needsLights&&(We.ambientLightColor.value=j.state.ambient,We.lightProbe.value=j.state.probe,We.directionalLights.value=j.state.directional,We.directionalLightShadows.value=j.state.directionalShadow,We.spotLights.value=j.state.spot,We.spotLightShadows.value=j.state.spotShadow,We.rectAreaLights.value=j.state.rectArea,We.ltc_1.value=j.state.rectAreaLTC1,We.ltc_2.value=j.state.rectAreaLTC2,We.pointLights.value=j.state.point,We.pointLightShadows.value=j.state.pointShadow,We.hemisphereLights.value=j.state.hemi,We.directionalShadowMap.value=j.state.directionalShadowMap,We.directionalShadowMatrix.value=j.state.directionalShadowMatrix,We.spotShadowMap.value=j.state.spotShadowMap,We.spotLightMatrix.value=j.state.spotLightMatrix,We.spotLightMap.value=j.state.spotLightMap,We.pointShadowMap.value=j.state.pointShadowMap,We.pointShadowMatrix.value=j.state.pointShadowMatrix),ee.currentProgram=Ke,ee.uniformsList=null,Ke}function jf(k){if(k.uniformsList===null){let W=k.currentProgram.getUniforms();k.uniformsList=ps.seqWithValue(W.seq,k.uniforms)}return k.uniformsList}function qf(k,W){let Q=de.get(k);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function h0(k,W,Q,ee,j){W.isScene!==!0&&(W=K),Te.resetTextureUnits();let xe=W.fog,Ie=ee.isMeshStandardMaterial?W.environment:null,Be=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:nr,De=(ee.isMeshStandardMaterial?ze:Ge).get(ee.envMap||Ie),$e=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ke=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),We=!!Q.morphAttributes.position,at=!!Q.morphAttributes.normal,yt=!!Q.morphAttributes.color,Lt=bi;ee.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Lt=b.toneMapping);let Mt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,xt=Mt!==void 0?Mt.length:0,qe=de.get(ee),Rt=p.state.lights;if(X===!0&&(O===!0||k!==g)){let ln=k===g&&ee.id===m;Se.setState(ee,k,ln)}let ft=!1;ee.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Rt.state.version||qe.outputColorSpace!==Be||j.isBatchedMesh&&qe.batching===!1||!j.isBatchedMesh&&qe.batching===!0||j.isBatchedMesh&&qe.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&qe.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&qe.instancing===!1||!j.isInstancedMesh&&qe.instancing===!0||j.isSkinnedMesh&&qe.skinning===!1||!j.isSkinnedMesh&&qe.skinning===!0||j.isInstancedMesh&&qe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&qe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&qe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&qe.instancingMorph===!1&&j.morphTexture!==null||qe.envMap!==De||ee.fog===!0&&qe.fog!==xe||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Se.numPlanes||qe.numIntersection!==Se.numIntersection)||qe.vertexAlphas!==$e||qe.vertexTangents!==Ke||qe.morphTargets!==We||qe.morphNormals!==at||qe.morphColors!==yt||qe.toneMapping!==Lt||qe.morphTargetsCount!==xt)&&(ft=!0):(ft=!0,qe.__version=ee.version);let vn=qe.currentProgram;ft===!0&&(vn=no(ee,W,j));let Cr=!1,bn=!1,Is=!1,Pt=vn.getUniforms(),Rn=qe.uniforms;if(re.useProgram(vn.program)&&(Cr=!0,bn=!0,Is=!0),ee.id!==m&&(m=ee.id,bn=!0),Cr||g!==k){re.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Pt.setValue(U,"projectionMatrix",k.projectionMatrix),Pt.setValue(U,"viewMatrix",k.matrixWorldInverse);let dn=Pt.map.cameraPosition;dn!==void 0&&dn.setValue(U,G.setFromMatrixPosition(k.matrixWorld)),se.logarithmicDepthBuffer&&Pt.setValue(U,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Pt.setValue(U,"isOrthographic",k.isOrthographicCamera===!0),g!==k&&(g=k,bn=!0,Is=!0)}if(j.isSkinnedMesh){Pt.setOptional(U,j,"bindMatrix"),Pt.setOptional(U,j,"bindMatrixInverse");let ln=j.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Pt.setValue(U,"boneTexture",ln.boneTexture,Te))}j.isBatchedMesh&&(Pt.setOptional(U,j,"batchingTexture"),Pt.setValue(U,"batchingTexture",j._matricesTexture,Te),Pt.setOptional(U,j,"batchingIdTexture"),Pt.setValue(U,"batchingIdTexture",j._indirectTexture,Te),Pt.setOptional(U,j,"batchingColorTexture"),j._colorsTexture!==null&&Pt.setValue(U,"batchingColorTexture",j._colorsTexture,Te));let Pn=Q.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&_e.update(j,Q,vn),(bn||qe.receiveShadow!==j.receiveShadow)&&(qe.receiveShadow=j.receiveShadow,Pt.setValue(U,"receiveShadow",j.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Rn.envMap.value=De,Rn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&W.environment!==null&&(Rn.envMapIntensity.value=W.environmentIntensity),bn&&(Pt.setValue(U,"toneMappingExposure",b.toneMappingExposure),qe.needsLights&&f0(Rn,Is),xe&&ee.fog===!0&&he.refreshFogUniforms(Rn,xe),he.refreshMaterialUniforms(Rn,ee,z,V,p.state.transmissionRenderTarget[k.id]),ps.upload(U,jf(qe),Rn,Te)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(ps.upload(U,jf(qe),Rn,Te),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Pt.setValue(U,"center",j.center),Pt.setValue(U,"modelViewMatrix",j.modelViewMatrix),Pt.setValue(U,"normalMatrix",j.normalMatrix),Pt.setValue(U,"modelMatrix",j.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let ln=ee.uniformsGroups;for(let dn=0,Jl=ln.length;dn<Jl;dn++){let Yi=ln[dn];Me.update(Yi,vn),Me.bind(Yi,vn)}}return vn}function f0(k,W){k.ambientLightColor.needsUpdate=W,k.lightProbe.needsUpdate=W,k.directionalLights.needsUpdate=W,k.directionalLightShadows.needsUpdate=W,k.pointLights.needsUpdate=W,k.pointLightShadows.needsUpdate=W,k.spotLights.needsUpdate=W,k.spotLightShadows.needsUpdate=W,k.rectAreaLights.needsUpdate=W,k.hemisphereLights.needsUpdate=W}function d0(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(k,W,Q){let ee=de.get(k);ee.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),de.get(k.texture).__webglTexture=W,de.get(k.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,W){let Q=de.get(k);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0};let p0=U.createFramebuffer();this.setRenderTarget=function(k,W=0,Q=0){E=k,v=W,R=Q;let ee=!0,j=null,xe=!1,Ie=!1;if(k){let De=de.get(k);if(De.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(U.FRAMEBUFFER,null),ee=!1;else if(De.__webglFramebuffer===void 0)Te.setupRenderTarget(k);else if(De.__hasExternalTextures)Te.rebindTextures(k,de.get(k.texture).__webglTexture,de.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let We=k.depthTexture;if(De.__boundDepthTexture!==We){if(We!==null&&de.has(We)&&(k.width!==We.image.width||k.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(k)}}let $e=k.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Ie=!0);let Ke=de.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(Ke[W])?j=Ke[W][Q]:j=Ke[W],xe=!0):k.samples>0&&Te.useMultisampledRTT(k)===!1?j=de.get(k).__webglMultisampledFramebuffer:Array.isArray(Ke)?j=Ke[Q]:j=Ke,S.copy(k.viewport),I.copy(k.scissor),w=k.scissorTest}else S.copy(le).multiplyScalar(z).floor(),I.copy(Pe).multiplyScalar(z).floor(),w=je;if(Q!==0&&(j=p0),re.bindFramebuffer(U.FRAMEBUFFER,j)&&ee&&re.drawBuffers(k,j),re.viewport(S),re.scissor(I),re.setScissorTest(w),xe){let De=de.get(k.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+W,De.__webglTexture,Q)}else if(Ie){let De=W;for(let $e=0;$e<k.textures.length;$e++){let Ke=de.get(k.textures[$e]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+$e,Ke.__webglTexture,Q,De)}}else if(k!==null&&Q!==0){let De=de.get(k.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,De.__webglTexture,Q)}m=-1},this.readRenderTargetPixels=function(k,W,Q,ee,j,xe,Ie,Be=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=de.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ie!==void 0&&(De=De[Ie]),De){re.bindFramebuffer(U.FRAMEBUFFER,De);try{let $e=k.textures[Be],Ke=$e.format,We=$e.type;if(!se.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=k.width-ee&&Q>=0&&Q<=k.height-j&&(k.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Be),U.readPixels(W,Q,ee,j,ke.convert(Ke),ke.convert(We),xe))}finally{let $e=E!==null?de.get(E).__webglFramebuffer:null;re.bindFramebuffer(U.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(k,W,Q,ee,j,xe,Ie,Be=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=de.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ie!==void 0&&(De=De[Ie]),De)if(W>=0&&W<=k.width-ee&&Q>=0&&Q<=k.height-j){re.bindFramebuffer(U.FRAMEBUFFER,De);let $e=k.textures[Be],Ke=$e.format,We=$e.type;if(!se.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,at),U.bufferData(U.PIXEL_PACK_BUFFER,xe.byteLength,U.STREAM_READ),k.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Be),U.readPixels(W,Q,ee,j,ke.convert(Ke),ke.convert(We),0);let yt=E!==null?de.get(E).__webglFramebuffer:null;re.bindFramebuffer(U.FRAMEBUFFER,yt);let Lt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await dp(U,Lt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,at),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,xe),U.deleteBuffer(at),U.deleteSync(Lt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,W=null,Q=0){let ee=Math.pow(2,-Q),j=Math.floor(k.image.width*ee),xe=Math.floor(k.image.height*ee),Ie=W!==null?W.x:0,Be=W!==null?W.y:0;Te.setTexture2D(k,0),U.copyTexSubImage2D(U.TEXTURE_2D,Q,0,0,Ie,Be,j,xe),re.unbindTexture()};let m0=U.createFramebuffer(),g0=U.createFramebuffer();this.copyTextureToTexture=function(k,W,Q=null,ee=null,j=0,xe=null){xe===null&&(j!==0?(Wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=j,j=0):xe=0);let Ie,Be,De,$e,Ke,We,at,yt,Lt,Mt=k.isCompressedTexture?k.mipmaps[xe]:k.image;if(Q!==null)Ie=Q.max.x-Q.min.x,Be=Q.max.y-Q.min.y,De=Q.isBox3?Q.max.z-Q.min.z:1,$e=Q.min.x,Ke=Q.min.y,We=Q.isBox3?Q.min.z:0;else{let Pn=Math.pow(2,-j);Ie=Math.floor(Mt.width*Pn),Be=Math.floor(Mt.height*Pn),k.isDataArrayTexture?De=Mt.depth:k.isData3DTexture?De=Math.floor(Mt.depth*Pn):De=1,$e=0,Ke=0,We=0}ee!==null?(at=ee.x,yt=ee.y,Lt=ee.z):(at=0,yt=0,Lt=0);let xt=ke.convert(W.format),qe=ke.convert(W.type),Rt;W.isData3DTexture?(Te.setTexture3D(W,0),Rt=U.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Te.setTexture2DArray(W,0),Rt=U.TEXTURE_2D_ARRAY):(Te.setTexture2D(W,0),Rt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,W.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,W.unpackAlignment);let ft=U.getParameter(U.UNPACK_ROW_LENGTH),vn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Cr=U.getParameter(U.UNPACK_SKIP_PIXELS),bn=U.getParameter(U.UNPACK_SKIP_ROWS),Is=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Mt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Mt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,$e),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ke),U.pixelStorei(U.UNPACK_SKIP_IMAGES,We);let Pt=k.isDataArrayTexture||k.isData3DTexture,Rn=W.isDataArrayTexture||W.isData3DTexture;if(k.isDepthTexture){let Pn=de.get(k),ln=de.get(W),dn=de.get(Pn.__renderTarget),Jl=de.get(ln.__renderTarget);re.bindFramebuffer(U.READ_FRAMEBUFFER,dn.__webglFramebuffer),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,Jl.__webglFramebuffer);for(let Yi=0;Yi<De;Yi++)Pt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,de.get(k).__webglTexture,j,We+Yi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,de.get(W).__webglTexture,xe,Lt+Yi)),U.blitFramebuffer($e,Ke,Ie,Be,at,yt,Ie,Be,U.DEPTH_BUFFER_BIT,U.NEAREST);re.bindFramebuffer(U.READ_FRAMEBUFFER,null),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(j!==0||k.isRenderTargetTexture||de.has(k)){let Pn=de.get(k),ln=de.get(W);re.bindFramebuffer(U.READ_FRAMEBUFFER,m0),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,g0);for(let dn=0;dn<De;dn++)Pt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pn.__webglTexture,j,We+dn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pn.__webglTexture,j),Rn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ln.__webglTexture,xe,Lt+dn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ln.__webglTexture,xe),j!==0?U.blitFramebuffer($e,Ke,Ie,Be,at,yt,Ie,Be,U.COLOR_BUFFER_BIT,U.NEAREST):Rn?U.copyTexSubImage3D(Rt,xe,at,yt,Lt+dn,$e,Ke,Ie,Be):U.copyTexSubImage2D(Rt,xe,at,yt,$e,Ke,Ie,Be);re.bindFramebuffer(U.READ_FRAMEBUFFER,null),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Rn?k.isDataTexture||k.isData3DTexture?U.texSubImage3D(Rt,xe,at,yt,Lt,Ie,Be,De,xt,qe,Mt.data):W.isCompressedArrayTexture?U.compressedTexSubImage3D(Rt,xe,at,yt,Lt,Ie,Be,De,xt,Mt.data):U.texSubImage3D(Rt,xe,at,yt,Lt,Ie,Be,De,xt,qe,Mt):k.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,xe,at,yt,Ie,Be,xt,qe,Mt.data):k.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,xe,at,yt,Mt.width,Mt.height,xt,Mt.data):U.texSubImage2D(U.TEXTURE_2D,xe,at,yt,Ie,Be,xt,qe,Mt);U.pixelStorei(U.UNPACK_ROW_LENGTH,ft),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,vn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Cr),U.pixelStorei(U.UNPACK_SKIP_ROWS,bn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Is),xe===0&&W.generateMipmaps&&U.generateMipmap(Rt),re.unbindTexture()},this.initRenderTarget=function(k){de.get(k).__webglFramebuffer===void 0&&Te.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?Te.setTextureCube(k,0):k.isData3DTexture?Te.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?Te.setTexture2DArray(k,0):Te.setTexture2D(k,0),re.unbindTexture()},this.resetState=function(){v=0,R=0,E=null,re.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Hm=Kl(Kp(),1);var Qp=7.2,me=(n=0,e=0,t=0)=>new H(n,e,t),lb=(n,e,t)=>{let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},Qn=(n,e)=>{let t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},em=[[-1e4,1e4,0]];var AS=em.slice(0,-1).map((n,e)=>[(n[1]-.35)/Qp,(em[e+1][0]+.35)/Qp]);var Ca=2.5,wa=.3;function ub(n){let e=(n%1+1)%1,t=Ca*wa/2;if(e<wa)return{z:t-Ca*e,y:.08,ayun:0};let i=(e-wa)/(1-wa),r=-Ca*(1-wa),s=i*i,a=s*i,o=(2*a-3*s+1)*-t+(a-2*s+i)*r+(-2*a+3*s)*t+(a-s)*r;return{z:Math.max(-.72,Math.min(.62,o)),y:.08+.46*Math.pow(Math.sin(Math.PI*Math.pow(i,.8)),2),ayun:Math.sin(Math.PI*i)}}var zi=new $r(new Uint8Array([105,105,105,255,175,175,175,255,255,255,255,255]),3,1,_n);zi.magFilter=zi.minFilter=nn;zi.needsUpdate=!0;var Kn=n=>new xi({color:n,gradientMap:zi}),hb=(n,e="#140c18")=>new un({side:Kt,uniforms:{t:{value:n},c:{value:new Ze(e)}},vertexShader:"uniform float t; void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*t,1.0); }",fragmentShader:"uniform vec3 c; void main(){ gl_FragColor=vec4(c,1.0); }"}),fb=hb(.018);function Je(n,e,t,i=!0){let r=new ct(n,e);return r.castShadow=r.receiveShadow=!0,t.add(r),i&&r.add(new ct(n,fb)),r}function tm(){let n=new vt,e=new vt;n.add(e);let t=Kn("#26396a"),i=Kn("#1a2850"),r=Kn("#15141c"),s=Je(new En(.19,.34,8,24),t,e);s.position.y=.3,s.scale.set(1.12,1,.85);let a=Je(new Bt(.23,40,28),t,e);a.position.y=.85;let o=Je(new hn(.155,.078,16,40),r,e);o.position.y=.62,o.rotation.x=Math.PI/2+.12;let l=(g,S)=>{let I=Je(new An(S*.8,S,1,20),g,n),w=Je(new Bt(1,20,14),g,n,!1);return w.scale.setScalar(S*.95),{o:I,u:w}},c=(g,S,I)=>{g.o.position.copy(S).add(I).multiplyScalar(.5),g.o.scale.set(1,S.distanceTo(I),1),g.o.quaternion.setFromUnitVectors(me(0,1,0),I.clone().sub(S).normalize()),g.u.position.copy(S)},u=[-1,1].map(g=>({s:g,a:l(i,.105),b:l(i,.085),sp:Je(new En(.085,.14,6,16),r,n)})),h=[-1,1].map(g=>({s:g,a:l(t,.085),b:l(t,.07),kp:Je(new Bt(.08,20,14),t,n)}));h.forEach(g=>{let S=new ct(new sn(.12,.12,.14),Kn("#8a94a8")),I=new ct(new Bt(.035,10,8),new rn({color:"#ffd24a"}));I.position.y=.075,S.add(I),g.kp.add(S)});let f=26,d=new At,x=new Float32Array(f*3*4),T=[];for(let g=0;g<f-1;g++)for(let S=0;S<4;S++){let I=g*4+S,w=g*4+(S+1)%4;T.push(I,I+4,w,w,I+4,w+4)}d.setAttribute("position",new Ot(x,3)),d.setIndex(T);let _=new ct(d,new xi({color:"#1d1b28",gradientMap:zi,side:Xt}));_.frustumCulled=!1,_.castShadow=!0,n.add(_);let p=[],M=[],A=me(),b=me(),y=[],v=0,R=0,E=null,m=(g,S,I,w,P)=>{let D=S.clone().sub(g),N=Math.min(D.length(),I+w-.002);D.normalize();let V=Math.acos(Math.min(1,Math.max(-1,(I*I+N*N-w*w)/(2*I*N))));return{tengah:g.clone().add(D.clone().applyAxisAngle(me(1,0,0),V*P).multiplyScalar(I)),ujung:g.clone().add(D.multiplyScalar(N))}};return{root:n,kepalan:g=>h[g?0:1].kp,syal:()=>y,pantatDunia:()=>e.localToWorld(me(0,.2,-.17)),tanganDunia:g=>h[g?0:1].kp.getWorldPosition(new H),gerak(g){let S=g.ekstra,I=S?.w??0,w=g.ayun??0,P=g.dua??0,D=g.jatuh??0,N=g.manjat??0,V=g.vault??0,z=g.gulung??0,Z=Math.max(g.lipat??0,z),ne=g.sentak??0,le=g.cepat??0,Pe=(g.panjat??0)*3.2,je=Math.max(-.45,Math.min(.45,-g.naik/34)),Le=g.jarak/Ca*Math.PI*2,X=g.udara,O=g.tekuk,F=g.lari,G=g.t,$=Math.min(1,Math.max(0,.5-g.naik/22)),K=(g.jalan??0)*(1-X),be=1.35,Ee=Y=>((g.jarak/be+(Y>0?.5:0))%1+1)%1,U=.8-.03*F+(1-X)*F*(.5-.5*Math.cos(Le*2))*.07-O*.2+(1-F)*(1-K)*Math.sin(G*2.2)*.008+K*(.012-Math.cos(Ee(-1)*Math.PI*4)*.018)-z*.16-(g.ekstra?.turun??0)*(g.ekstra?.w??0)+(1-X)*(1-F)*(1-K)*(1-z)*.133;e.position.set(0,U,0),e.rotation.set(.04+.32*F-X*.1+O*.24+K*.02+Z*.85-ne*.45+(S?.tunduk??0)*I-D*.15-N*.1,Math.sin(Le)*.12*(1-X)*F+Math.cos(Ee(-1)*Math.PI*2)*.07*K,Math.sin(Le)*.035*(1-X)*F);let ae=Y=>Y.applyEuler(e.rotation).add(e.position);u.forEach(Y=>{let Me=ub(g.jarak/Ca+(Y.s>0?.5:0)),B=me(Y.s*.13,.08,.02).lerp(me(Y.s*.13,Me.y,Me.z),F),oe=Ee(Y.s),fe=be*.3,Ce=oe<.6?0:(oe-.6)/.4;B.lerp(me(Y.s*.11,.08+Math.sin(Ce*Math.PI)*.12,oe<.6?fe-be*oe:-fe+2*fe*(Ce*Ce*(3-2*Ce))),K);let ue=oe<.6?oe<.1?-.25*(1-oe/.1):oe>.45?.45*(oe-.45)/.15:0:.45*(1-Ce)-.25*Ce,ce=me(Y.s*.15,Y.s>0?.42:.25,Y.s>0?.42:-.5),we=B.lerp(ce,X),He=me(Y.s*.12,U,0),tt=Y.s>0;if(we.lerp(me(Y.s*.14,tt?.34:.14,je+(tt?.28:-.12)),w),we.lerp(me(Y.s*.07,.12+(tt?.05:0),-.3-(tt?0:.06)),P),S&&I>.01){let Yt=Y.s>0?0:1,Ps=G*13+Yt*Math.PI;we.lerp(S.kaki[Yt].clone().add(me(0,Math.sin(Ps)*.17*S.kayuh,Math.cos(Ps)*.26*S.kayuh)),I)}we.lerp(me(Y.s*.11,.1,-.62),ne),we.lerp(me(Y.s*.34,.34+Math.sin(G*9+Y.s)*.05,-.34),D);let st=Math.sin(Pe+(tt?Math.PI:0));we.lerp(me(Y.s*.14,.3+Math.max(0,st)*.34,.3-Math.max(0,-st)*.14),N),we.lerp(me(.42+Y.s*.08,.5+(tt?.12:0),tt?.3:.05),V),we.lerp(me(Y.s*.11,U-.36-(tt?0:.05),.2),Z);let Qt=m(He,we,.42,.44,-1);c(Y.a,He,Qt.tengah),c(Y.b,Qt.tengah,Qt.ujung),Y.sp.position.copy(Qt.ujung).add(me(0,-.01,.07)),Y.sp.rotation.x=Math.PI/2+(1-X)*Me.ayun*.75*F+ue*K+X*.35}),h.forEach(Y=>{let Me=ae(me(Y.s*.25,.5,0)),B=Le-.3+(Y.s>0?0:Math.PI),oe=me(Y.s*.31,-.3,.02).lerp(me(Y.s*.33,-.2+(.5+.5*Math.sin(B))**2*.24,Math.sin(B)*.42-O*.2),F),fe=Math.cos(Ee(Y.s)*Math.PI*2);oe.lerp(me(Y.s*.3,-.52+Math.abs(fe)*.03,-fe*.23+.02),K);let Ce=me(Y.s*(.56+Math.sin($*Math.PI)*.06),-.14+Math.sin($*Math.PI)*.22,-.34+$*.2),ue=oe.lerp(Ce,X),ce=Y.s>0;ue.lerp(me(Y.s*.46,.12-g.naik/90,-.12),w),ue.lerp(me(Y.s*.24,-.46,-.3),P),S&&I>.01&&ue.lerp(S.tangan[Y.s>0?0:1],I),ue.lerp(me(Y.s*.55,.14+Math.sin(G*11+Y.s*2)*.04,.1),D),ue.lerp(me(Y.s*.24,.24+Math.sin(Pe+(ce?0:Math.PI))*.24,.36),N),ue.lerp(ce?me(.2,-.52,.2):me(-.5,.28,-.1),V),ue.lerp(me(Y.s*.04,-.3,.38),Z);let we=Me.clone().add(ue),He=g.bidik?.[Y.s>0?0:1];if(He&&He.w>.01&&Z<.3){let st=n.worldToLocal(He.ke.clone()).sub(Me).normalize();we.lerp(Me.clone().addScaledVector(st,.595),He.w)}let tt=m(Me,we,.3,.3,1);c(Y.a,Me,tt.tengah),c(Y.b,tt.tengah,tt.ujung),Y.kp.position.copy(tt.ujung)});let J=ae(me(.06,.62,-.17));n.updateWorldMatrix(!0,!1);let se=n.getWorldScale(new H).y,re=n.getWorldQuaternion(new Jt),ye=n.localToWorld(J.clone()),de=me(0,0,-1).applyQuaternion(re),Te=me(1,0,0).applyQuaternion(re),Ge=Math.min(.05,g.dt??1/60),ze=1/120,L=1.3*se/(f-1),C=de.clone().setY(de.y-.35).normalize();if(!E||E.distanceTo(ye)>6){E=ye.clone(),A.set(0,0,0),b.copy(de).multiplyScalar(.7),R=0,p.length=0,M.length=0;for(let Y=0;Y<f;Y++){let Me=C.clone().multiplyScalar(L*Y*.4);Me.y-=L*Y*.8,p.push(Me),M.push(Me.clone())}}let q=ye.clone().sub(E).divideScalar(Math.max(Ge,.001)).clampLength(0,40);E.copy(ye);let te=A.clone();A.lerp(q,1-Math.exp(-Ge*8));let he=A.clone().sub(te).divideScalar(Math.max(Ge,.001)).clampLength(0,25);b.lerp(de.clone().multiplyScalar(.7+le*5).sub(A),1-Math.exp(-Ge*5));let ie=b.length()/(b.length()+6),Ue=n.localToWorld(ae(me(0,.08,0))).sub(ye),Se=n.localToWorld(ae(me(0,.86,0))).sub(ye).sub(Ue),Ne=.24*se,Fe=(g.lantaiY??-1e9)+.04-ye.y;for(R=Math.min(R+Ge,.06);R>=ze;){R-=ze,v+=ze*(3+ie*5);for(let Y=1;Y<f;Y++){let Me=p[Y],B=Me.clone().sub(M[Y]).divideScalar(ze),oe=Y/(f-1),fe=b.clone().sub(B).multiplyScalar(3).addScaledVector(he,-.3);fe.y-=9.8,fe.addScaledVector(Te,Math.sin(v-Y*.42)*oe*(2.6+ie*7)),fe.y+=Math.sin(v*.8-Y*.36)*oe*(1.6+ie*5),M[Y].copy(Me),Me.addScaledVector(B,ze*.985).addScaledVector(fe,ze*ze)}for(let Y=0;Y<6;Y++){p[0].set(0,0,0),p[1].lerp(C.clone().multiplyScalar(L),.12);for(let Me=1;Me<f;Me++){let B=p[Me].clone().sub(p[Me-1]),oe=B.length()||1e-6;B.multiplyScalar((oe-L)/oe),Me===1?p[Me].sub(B):(p[Me].addScaledVector(B,-.5),p[Me-1].addScaledVector(B,.5))}for(let Me=2;Me<f;Me++){let B=p[Me].clone().sub(p[Me-2]),oe=B.length()||1e-6,fe=L*1.82;oe<fe&&(B.multiplyScalar((fe-oe)/oe*.1),p[Me].add(B),Me>2&&p[Me-2].sub(B))}}for(let Y=3;Y<f;Y++){let Me=p[Y],B=Math.max(0,Math.min(1,Me.clone().sub(Ue).dot(Se)/Se.lengthSq())),oe=Ue.clone().addScaledVector(Se,B),fe=Me.distanceTo(oe);fe<Ne&&Me.addScaledVector(fe>1e-4?Me.clone().sub(oe).divideScalar(fe):de,(Ne-fe)*.35),Me.y<Fe&&(Me.y=Fe,M[Y].lerp(Me,.2))}}let _e=R/ze,Ae=[],Xe=new H;for(let Y=0;Y<f;Y++)Xe.copy(M[Y]).lerp(p[Y],_e),Y&&Xe.sub(Ae[Y-1]).setLength(L).add(Ae[Y-1]),Ae.push(Xe.clone());for(let Y=0;Y<f;Y++)n.worldToLocal(Ae[Y].add(ye));y.length=0,y.push(...Ae);let ke=me(1,0,0);for(let Y=0;Y<f;Y++){let Me=Y/(f-1),B=Ae[Y],oe=Ae[Math.min(f-1,Y+1)].clone().sub(Ae[Math.max(0,Y-1)]).normalize();ke.addScaledVector(oe,-ke.dot(oe)),ke.lengthSq()<1e-4&&ke.set(0,0,1).addScaledVector(oe,-oe.z),ke.normalize();let fe=oe.clone().cross(ke).normalize(),Ce=Math.sin(v*.7-Me*3)*.25*Me,ue=ke.clone().multiplyScalar(Math.cos(Ce)).addScaledVector(fe,Math.sin(Ce)),ce=fe.clone().multiplyScalar(Math.cos(Ce)).addScaledVector(ke,-Math.sin(Ce)),we=.075+Me*.075-lb(.93,1,Me)*.06,He=.028;[[-we,-He],[we,-He],[we,He],[-we,He]].forEach(([tt,st],Qt)=>{let Yt=B.clone().addScaledVector(ue,tt).addScaledVector(ce,st);x.set([Yt.x,Yt.y,Yt.z],(Y*4+Qt)*3)})}d.attributes.position.needsUpdate=!0,d.computeVertexNormals()}}}function nm(){let n=new vt,e=new vt;n.add(e);let t=Kn("#E46F9E"),i=Kn("#B94F7E"),r=Kn("#fff3da"),s=Kn("#d8324f"),a=Kn("#7a4a32"),o=Je(new ha([[0,.56],[.13,.55],[.185,.48],[.2,.36],[.24,.16],[.33,-.08],[.32,-.11],[0,-.09]].reverse().map(([P,D])=>new ve(P,D)),32),t,e);o.scale.z=.86;let l=Je(new hn(.215,.022,8,32),r,e,!1);l.rotation.x=Math.PI/2,l.position.y=.3,l.scale.y=.88;let c=Je(new Bt(.235,36,26),t,e);c.position.y=.76;let u=new vt;u.position.set(0,1,0),u.rotation.order="YXZ",u.scale.setScalar(1.3),e.add(u);let h=new Ui;h.moveTo(0,0),h.bezierCurveTo(.05,.09,.15,.16,.2,.12),h.bezierCurveTo(.235,.06,.235,-.05,.2,-.1),h.bezierCurveTo(.15,-.13,.05,-.07,0,0);let f=new ua(h,{depth:.05,bevelEnabled:!0,bevelSize:.03,bevelThickness:.06,bevelSegments:4,curveSegments:10});f.translate(0,0,-.025);{let P=f.attributes.position;for(let D=0;D<P.count;D++)P.setZ(D,P.getZ(D)*(.45+Math.min(1,Math.max(0,P.getX(D))/.16)*.75));f.computeVertexNormals()}let d=[1,-1].map(P=>{let D=Je(f,r,u);return P<0&&(D.rotation.y=Math.PI),D});Je(new Bt(.055,18,12),s,u).scale.set(.9,1.1,1);let T=(P,D)=>{let N=Je(new An(D*.9,D,1,14),P,n),V=Je(new Bt(D,14,10),P,n,!1);return{o:N,u:V}},_=(P,D,N)=>{P.o.position.copy(D).add(N).multiplyScalar(.5),P.o.scale.set(1,D.distanceTo(N),1),P.o.quaternion.setFromUnitVectors(me(0,1,0),N.clone().sub(D).normalize()),P.u.position.copy(D)},p=[1,-1].map(P=>({s:P,a:T(i,.08),b:T(i,.075),sp:Je(new En(.075,.1,5,12),i,n)})),M=[1,-1].map(P=>({s:P,a:T(t,.066),b:T(t,.06),kp:Je(new Bt(.072,16,12),t,n)})),A=(P,D,N,V)=>{let z=D.clone().sub(P),Z=Math.min(z.length(),N*2-.004);z.normalize();let ne=Math.sqrt(Math.max(0,N*N-Z*Z/4)),le=V.clone().addScaledVector(z,-V.dot(z)).normalize();return{m:P.clone().addScaledVector(z,Z/2).addScaledVector(le,ne),u:P.clone().addScaledVector(z,Z)}},b=new vt;n.add(b);let y=new Ui,v=.17;y.moveTo(0,0),y.lineTo(Math.sin(-v)*.68,Math.cos(v)*.68),y.absarc(0,0,.68,Math.PI/2+v,Math.PI/2-v,!0),y.lineTo(0,0);let R=new da(y,4),E=[r,s].map(P=>{let D=P.clone();return D.side=Xt,D}),m=Array.from({length:9},(P,D)=>{let N=new vt,V=new ct(R,E[D%2]);V.castShadow=!0,N.add(V);let z=Je(new sn(.026,.7,.026),a,N,!1);return z.position.y=.33,N.position.z=(D-4)*.008,b.add(N),N});Je(new Bt(.045,12,8),a,b,!1);let g=0,S=0,I=0,w=0;return{root:n,tanganDunia:()=>M[1].kp.getWorldPosition(new H),gerak(P){let{t:D,dt:N}=P,V=P.jalan,z=(Le,X)=>Le+((X?1:0)-Le)*(1-Math.exp(-N*9));g=z(g,P.tiup),S=z(S,P.sorak),I=z(I,P.sapa&&!P.sorak),w=z(w,P.tiup);let Z=P.jarak/1.25*Math.PI*2,ne=Math.abs(Math.sin(D*7))*.16*S,le=.66+V*Math.abs(Math.sin(Z))*.035+(1-V)*Math.sin(D*2.1)*.008+ne;e.position.y=le,e.rotation.set(V*.1+w*.16+Math.sin(D*24)*.012*w,Math.sin(Z)*.08*V,Math.sin(Z)*.03*V+Math.sin(D*3.5)*.05*S),u.rotation.set(-.3,P.hadapKamera,-.14),d.forEach((Le,X)=>{Le.rotation.z=(X?1:-1)*(Math.sin(Z*2)*.1*V+Math.sin(D*2.1)*.03+Math.sin(D*20)*.12*w)*(X?-1:1)});let Pe=Le=>Le.applyEuler(e.rotation).add(e.position);p.forEach(Le=>{let X=Z+(Le.s>0?0:Math.PI),O=me(Le.s*.1,le,0),F=me(Le.s*.1,.075+Math.max(0,Math.cos(X))*.17*V+ne,Math.sin(X)*.3*V+w*(Le.s>0?.17:-.2)),G=A(O,F,.33,me(0,0,1));_(Le.a,O,G.m),_(Le.b,G.m,G.u),Le.sp.position.copy(G.u).add(me(0,0,.05)),Le.sp.rotation.x=Math.PI/2+Math.max(0,-Math.sin(X))*.5*V}),M.forEach(Le=>{let X=Pe(me(Le.s*.19,.46,0)),O=Z+(Le.s>0?Math.PI:0),F=Le.s<0,G=me(Le.s*.17,-.42,Math.sin(O)*.28*V+.03);F&&G.lerp(me(-.24,-.2,.18),1-w),G.lerp(F?me(.1+Math.sin(D*15)*.12,.02+Math.cos(D*15)*.07,.4):me(-.12,-.16,.36),w),G.lerp(me(Le.s*.2,.42,.04),S),F||G.lerp(me(.34,.3+Math.sin(D*13)*.02,.08+Math.sin(D*13)*.02),I*(1-w));let $=X.clone().add(G),K=A(X,$,.235,me(Le.s*.6,-.5,-.6));_(Le.a,X,K.m),_(Le.b,K.m,K.u),Le.kp.position.copy(K.u)});let je=M[1].kp.position;b.position.copy(je),b.rotation.set((1-g)*2.5+g*(.35+Math.sin(D*15)*.5)+Math.sin(Z)*.06*V,0,(1-g)*-.12),b.scale.setScalar(.62+.38*g),m.forEach((Le,X)=>{Le.rotation.z=(X-4)*(.035+.285*g)})}}}function hl(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new At,c=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let x=0;x<d.count;++x)h.push(d.getX(x)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(let u in s){let h=im(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let T=0;T<a[u].length;++T)d.push(a[u][T][f]);let x=im(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function im(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let a=new e(s),o=new Ot(a,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let x=0;x<t;x++){let T=u.getComponent(f,x);o.setComponent(f+h,x,T)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}var Si=["fael","acha"],Dn=n=>n==="fael"?"acha":"fael",gr={fael:{c:1,r:11},acha:{c:5,r:11}},xs={fael:{c:2,r:0},acha:{c:4,r:0}},sm=n=>()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},et="0000000",Hi="1111111",Vi=".......",rm="2222222",gs="xxx0xxx",pr="~~~~~~~",Ye=(n,e)=>Array(e).fill(n),_s=(n,...e)=>e.map(t=>[n,t]),Hn=(n,...e)=>e.map(t=>[t,n]),db=[{peta:[...Ye(et,4),"xxx0xxx",...Ye(et,3),"xxx0xxx",...Ye(et,4)],gerak:[{id:"a",jenis:"pintu",petak:[[3,8]]},{id:"b",jenis:"pintu",petak:[[3,4]]}],alat:[{jenis:"plat",c:1,r:9,ke:"a"},{jenis:"plat",c:5,r:6,ke:"a"},{jenis:"plat",c:1,r:6,ke:"b"},{jenis:"plat",c:5,r:2,ke:"b"}]},{peta:[...Ye(Hi,6),...Ye(et,7)],gerak:[{id:"a",jenis:"lift",petak:[[3,6]]}],alat:[{jenis:"tuas",c:1,r:7,ke:"a"},{jenis:"tuas",c:5,r:4,ke:"a"}]},{peta:[...Ye(Hi,5),...Ye(et,3),Vi,...Ye(et,4)],gerak:[{id:"a",jenis:"jembatan",petak:Hn(8,2,3,4),n:3},{id:"b",jenis:"tangga",petak:[[3,5],[3,4]],n:3}],alat:[{jenis:"kipas",p:"acha",c:5,r:9,ke:"a"},{jenis:"cincin",p:"fael",c:4,r:4,ke:"b",dari:[...Hn(6,3,4,5),...Hn(7,3,4,5)]}]},{peta:[...Ye(et,3),pr,...Ye(et,2),pr,...Ye(et,6)],gerak:[{id:"a",jenis:"kotak",asal:[2,9],petak:[[2,6]],n:3},{id:"b",jenis:"kotak",asal:[4,1],petak:[[4,3]],n:2}],alat:[{jenis:"kipas",p:"acha",c:2,r:9,ke:"a",ikut:"a",dari:_s(2,10,9,8,7,11)},{jenis:"cincin",p:"fael",c:4,r:1,ke:"b",ikut:"b",dari:_s(4,5,4)}]},{peta:[...Ye(et,3),Vi,...Ye(et,2),"xxx0xxx",...Ye(et,6)],gerak:[{id:"a",jenis:"pintu",petak:[[3,6]],bareng:!0},{id:"b",jenis:"jembatan",petak:Hn(3,2,3,4),semua:!0}],alat:[{jenis:"engkol",p:"fael",c:1,r:7,ke:"a"},{jenis:"engkol",p:"acha",c:5,r:7,ke:"a"},{jenis:"plat",c:1,r:4,ke:"b"},{jenis:"plat",c:5,r:4,ke:"b"}]},{peta:[...Ye(Hi,6),...Ye(et,7)],gerak:[{id:"a",jenis:"lift",petak:[[1,6]],bunga:!0},{id:"b",jenis:"lift",petak:[[5,6]],bunga:!0}],alat:[{jenis:"kipas",p:"acha",c:2,r:7,ke:"a",dari:[[3,7],[2,8],[3,8]]},{jenis:"cincin",p:"fael",c:4,r:5,ke:"b"}]},{peta:[...Ye(et,4),...Ye(pr,5),...Ye(et,4)],gerak:[{id:"a",jenis:"rakit",petak:[...Hn(7,2,3,4),...Hn(8,2,3,4)],h:-3,awal:1,tiang:[3,7]}],alat:[{jenis:"cincin",p:"fael",c:3,r:7,ke:"a",ikut:"a",dari:[...Hn(9,3,2,4,1,5),...Hn(10,3,2,4)]},{jenis:"kipas",p:"acha",c:3,r:7,ke:"a",ikut:"a",dari:[...Hn(8,3,4,2),...Hn(7,4,2)]}]},{peta:[...Ye(et,2),"xxx0xxx",...Ye(et,10)],gerak:[{id:"a",jenis:"pintu",petak:[[3,2]]}],alat:[{jenis:"cermin",p:"fael",c:3,r:8,ke:"a"},{jenis:"cermin",p:"acha",c:3,r:5,ke:"a"},{jenis:"cermin",p:"fael",c:5,r:5,ke:"a"}],cahaya:{dari:{c:0,r:8},arah:[1,0],m:[{c:3,r:8},{c:3,r:5},{c:5,r:5}],kristal:{c:5,r:3}}},{peta:[...Ye(Hi,3),...Ye(Vi,4),...Ye(et,6)],gerak:[0,1,2,3].map(n=>({id:"u"+n,jenis:"undak",petak:[[3,6-n]],h:.25*(n+1)})),alat:[{jenis:"engkol",p:"fael",c:1,r:8,ke:"u0,u2"},{jenis:"engkol",p:"acha",c:5,r:8,ke:"u1,u3"}]},{peta:[...Ye(Hi,5),...Ye(et,3),"xxx0xxx",...Ye(et,4)],gerak:[{id:"a",jenis:"pintu",petak:[[3,8]],bareng:!0},{id:"b",jenis:"lift",petak:[[1,5]],bunga:!0},{id:"c",jenis:"tangga",petak:[[5,5],[5,4]],n:3}],alat:[{jenis:"engkol",p:"fael",c:1,r:9,ke:"a"},{jenis:"engkol",p:"acha",c:5,r:9,ke:"a"},{jenis:"kipas",p:"acha",c:2,r:6,ke:"b",dari:[[3,6],[2,7],[3,7]]},{jenis:"cincin",p:"fael",c:4,r:4,ke:"c",dari:[[3,4],[4,3],[3,3]]}]},{peta:[et,et,gs,et,gs,Vi,"00...00",Vi,...Ye(et,5)],gerak:[{id:"a",jenis:"putar",petak:[[3,6]]},{id:"b",jenis:"pintu",petak:[[3,4]],n:1},{id:"c",jenis:"pintu",petak:[[3,2]],n:1}],alat:[{jenis:"tuas",c:1,r:9,ke:"a"},{jenis:"tuas",c:0,r:6,ke:"b"},{jenis:"tuas",c:6,r:6,ke:"c"}]},{peta:[...Ye(Hi,5),...Ye(et,8)],gerak:[{id:"a",jenis:"lontar",petak:[[2,6]],ke:[2,3]},{id:"b",jenis:"tangga",petak:[[5,5],[5,4]],n:1}],alat:[{jenis:"tuas",c:4,r:7,ke:"a"},{jenis:"tuas",c:4,r:3,ke:"b"}]},{peta:[...Ye(Hi,6),...Ye(et,7)],gerak:[{id:"a",jenis:"lift",petak:[[2,6]]},{id:"b",jenis:"lift",petak:[[4,6]],lawan:"a",awal:1}],alat:[{jenis:"tuas",c:3,r:8,ke:"a"},{jenis:"tuas",c:3,r:4,ke:"a"}]},{peta:[...Ye(et,4),pr,"000~000",pr,"000~000",pr,...Ye(et,4)],gerak:[["a1",5,8],["f1",1,8],["a2",5,6],["f2",1,6],["a3",5,4],["f3",1,4]].map(([n,e,t])=>({id:n,jenis:"jembatan",petak:[[e,t]]})),alat:[["a1",0,9],["f1",6,7],["a2",0,7],["f2",6,5],["a3",0,5],["f3",6,3]].map(([n,e,t])=>({jenis:"plat",c:e,r:t,ke:n}))},{peta:[...Ye(et,3),...Ye(pr,5),...Ye(et,5)],gerak:[{id:"a",jenis:"lontar",petak:[[3,8]],ke:[3,2],rupa:"meriam"},{id:"b",jenis:"jembatan",petak:_s(3,3,4,5,6,7),n:4}],alat:[{jenis:"tuas",c:5,r:9,ke:"a"},{jenis:"engkol",c:5,r:1,ke:"b"}]},{peta:[...Ye(et,3),...Ye(Vi,6),...Ye(et,4)],gerak:[{id:"a",jenis:"rakit",petak:Hn(8,2,3,4),h:-5,n:5,tiang:[3,8],rupa:"pompa"}],alat:[{jenis:"pompa",c:3,r:8,ke:"a",ikut:"a",dari:[[2,8],[4,8]]}]},{peta:[...Ye(et,3),gs,...Ye(et,4),gs,...Ye(et,4)],gerak:[{id:"a",jenis:"pintu",petak:[[3,8]]},{id:"b",jenis:"pintu",petak:[[3,3]]},{id:"ka",jenis:"kotak",asal:[2,11],petak:[[2,9]],n:2,tekan:!0},{id:"kb",jenis:"kotak",asal:[4,4],petak:[[4,6]],n:2,tekan:!0}],alat:[{jenis:"plat",c:2,r:9,ke:"a"},{jenis:"plat",c:4,r:6,ke:"b"},{jenis:"kipas",p:"acha",c:2,r:11,ke:"ka",ikut:"ka",dari:_s(2,12,11)},{jenis:"cincin",p:"fael",c:4,r:4,ke:"kb",ikut:"kb",dari:_s(4,7)}]},{peta:[...Ye(rm,3),...Ye(Vi,5),...Ye(et,5)],gerak:[{id:"a",jenis:"rakit",petak:[[3,7]],h:-4,naik:2,rupa:"gondola"}],alat:[{jenis:"tuas",c:1,r:8,ke:"a"},{jenis:"tuas",c:5,r:1,ke:"a"}]},{peta:[...Ye(rm,3),...Ye(Hi,4),...Ye(et,6)],gerak:[{id:"a",jenis:"lontar",petak:[[1,8]],ke:[1,5]},{id:"b",jenis:"tangga",petak:[[4,7],[4,6]],n:1},{id:"c",jenis:"lift",petak:[[1,3]],rupa:"balon"},{id:"d",jenis:"lift",petak:[[5,3]],rupa:"balon"}],alat:[{jenis:"tuas",c:3,r:9,ke:"a"},{jenis:"tuas",c:6,r:5,ke:"b"},{jenis:"kipas",p:"acha",c:2,r:4,ke:"c",dari:[[3,4],[2,5],[3,5]]},{jenis:"cincin",p:"fael",c:4,r:2,ke:"d"}]},{peta:[et,et,gs,et,...Ye(Vi,3),et,et,gs,...Ye(et,3)],gerak:[{id:"a",jenis:"pintu",petak:[[3,9]],bareng:!0},{id:"b",jenis:"lontar",petak:[[2,8]],ke:[2,3],rupa:"meriam"},{id:"c",jenis:"jembatan",petak:_s(3,4,5,6),n:1},{id:"d",jenis:"pintu",petak:[[3,2]],semua:!0}],alat:[{jenis:"engkol",p:"fael",c:1,r:10,ke:"a"},{jenis:"engkol",p:"acha",c:5,r:10,ke:"a"},{jenis:"tuas",c:5,r:8,ke:"b"},{jenis:"tuas",c:6,r:3,ke:"c"},{jenis:"plat",c:1,r:3,ke:"d"},{jenis:"plat",c:5,r:3,ke:"d"}]}],Tt=n=>db[(n.n-1)%20],Gi=(n,e)=>Tt(n).gerak.find(t=>t.id===e);function vs(n,e=Math.floor(Math.random()*2**31)){let t={};return Tt({n}).gerak.forEach(i=>{t[i.id]=i.awal??0}),{n,benih:e,d:{g:t,v:{...t},m:Tt({n}).alat.filter(i=>i.jenis==="cermin").map(()=>0),ketuk:{fael:-9,acha:-9},akhir:""},t:0,tahan:0,selesai:!1,lama:0}}var Ra=(n,e)=>({c:n.asal[0],r:n.asal[1]+(n.petak[0][1]-n.asal[1])*e}),kn=(n,e,t,i=0)=>n.some(r=>r[0]===e&&r[1]+i===t),am=(n,e)=>{let t=n.rupa==="pompa"?n.n:1,i=Math.round(e*t);return Math.abs(e*t-i)<.02?Math.round(n.h*i/t):null};function mr(n,e,t){if(e<0||t<0||e>=7||t>=13||(t===0||t===12)&&(e===0||e===6))return null;let i=Tt(n),r=n.d.v;for(let a of i.alat)if(a.jenis!=="plat"&&!a.ikut&&a.c===e&&a.r===t)return null;if(i.cahaya){for(let a of[i.cahaya.dari,i.cahaya.kristal])if(a.c===e&&a.r===t)return null}let s={0:0,1:1,2:2}[i.peta[t][e]]??null;for(let a of i.gerak){let o=r[a.id];if(a.jenis==="pintu"&&kn(a.petak,e,t)&&o<.7)return null;if(a.jenis==="jembatan"&&kn(a.petak,e,t)&&(s=o>.95?0:null),a.jenis==="undak"&&kn(a.petak,e,t)&&(s=o>.95?a.h:null),a.jenis==="lift"&&kn(a.petak,e,t)&&(s=(s??0)+o),a.jenis==="putar"){let[l,c]=a.petak[0];(e===l&&t===c||o<.02&&e===l&&Math.abs(t-c)===1||o>.98&&t===c&&Math.abs(e-l)===1)&&(s=0)}if(a.jenis==="kotak"){if(kn(a.petak,e,t)&&o>.98)s=a.tekan?null:0;else if(o<=.98){let l=Ra(a,o);if(l.c===e&&Math.abs(l.r-t)<.6)return null}}if(a.jenis==="rakit"){let l=am(a,o);l!==null&&kn(a.petak,e,t,l)&&(s=a.tiang&&e===a.tiang[0]&&t===a.tiang[1]+l?null:(a.naik??0)*o)}}return s}function Th(n,e,t){let i=mr(n,e.c,e.r),r=mr(n,t.c,t.r);return i===null||r===null?!1:Math.abs(i-r)<.27?!0:Tt(n).gerak.some(s=>s.jenis==="tangga"&&n.d.v[s.id]>.95&&(kn([s.petak[0]],e.c,e.r)&&kn([s.petak[1]],t.c,t.r)||kn([s.petak[1]],e.c,e.r)&&kn([s.petak[0]],t.c,t.r)))}var ys=[[1,0],[-1,0],[0,1],[0,-1]];function dl(n,e,t){let i=new Map([[e.r*7+e.c,-1]]),r=[e.r*7+e.c],s=r[0],a=1/0;for(let l=0;l<r.length;l++){let c=r[l],u=c%7,h=Math.floor(c/7),f=Math.hypot(u-t.c,h-t.r);f<a-1e-9&&(a=f,s=c);for(let d of Math.abs(t.r-h)>Math.abs(t.c-u)?[ys[2],ys[3],ys[0],ys[1]]:ys){let x=u+d[0],T=h+d[1],_=T*7+x;x>=0&&x<7&&!i.has(_)&&Th(n,{c:u,r:h},{c:x,r:T})&&(i.set(_,c),r.push(_))}}let o=[];for(let l=s;i.get(l)!==-1;l=i.get(l))o.unshift({c:l%7,r:Math.floor(l/7)});return o}var fl=(n,e)=>Tt(n).gerak.find(t=>{let i=t.jenis==="rakit"?am(t,n.d.v[t.id]):null;return i!==null&&kn(t.petak,e.c,e.r,i)}),pb=(n,e)=>{if(!e.ikut)return 0;let t=Gi(n,e.ikut),i=n.d.v[t.id];return t.jenis==="rakit"?t.h*i:Ra(t,i).r-e.r},om=(n,e)=>({c:e.c,r:e.r+pb(n,e)});function cm(n,e){let t=om(n,e),i=e.ikut?Gi(n,e.ikut):null,r=e.jenis==="pompa"?Math.round(t.r)-e.r:0;return(e.dari?.map(s=>[s[0],s[1]+r])??ys.map(s=>[e.c+s[0],e.r-s[1]])).filter(([s,a])=>mr(n,s,a)!==null&&!(i?.jenis==="kotak"&&a<=t.r))}function pl(n,e,t){let i=cm(n,e);if(i.some(s=>s[0]===t.c&&s[1]===t.r))return[];let r=null;for(let[s,a]of i){let o=dl(n,t,{c:s,r:a}),l=o.at(-1);l&&l.c===s&&l.r===a&&(!r||o.length<r.length)&&(r=o)}return r}function Eh(n){let e=Tt(n).cahaya,{c:t,r:i}=e.dari,r=e.arah,s=[[t,i]],a=!1;for(let o=0;o<40&&(t+=r[0],i+=r[1],s.push([t,i]),!(t<0||t>6||i>9||i<3));o++){if(e.kristal.c===t&&e.kristal.r===i){a=!0;break}let l=e.m.findIndex(c=>c.c===t&&c.r===i);l>=0&&(r=n.d.m[l]?[-r[1],-r[0]]:[r[1],r[0]])}return{jalan:s,kena:a}}function lm(n,e,t,i){let r=Tt(n),s=r.alat[i?.i],a=n.d,o=t[e];if(!s||s.jenis==="plat"||s.p&&s.p!==e||n.selesai||!o||!cm(n,s).some(h=>h[0]===o.c&&h[1]===o.r))return"";if(s.jenis==="cermin"){if(a.g[s.ke])return"";let h=r.cahaya.m.findIndex(f=>f.c===s.c&&f.r===s.r);return a.m[h]^=1,Eh(n).kena?(a.g[s.ke]=1,"maju"):"ya"}let l=s.ke.split(",");if(l.length>1){let h=l.find(d=>!a.g[d]);if(!h)return"";let f=+h.slice(1);return f&&a.v["u"+(f-1)]<.95?"salah":(a.g[h]=1,"maju")}let c=Gi(n,s.ke),u=a.v[c.id];if(c.jenis==="lift"){a.g[c.id]=a.g[c.id]?0:1;let h=r.gerak.find(f=>f.lawan===c.id);return h&&(a.g[h.id]=1-a.g[c.id]),"ya"}if(c.jenis==="lontar"){let h=t[Dn(e)];return!h||h.c!==c.petak[0][0]||h.r!==c.petak[0][1]?"salah":(a.g[c.id]=a.g[c.id]?0:1,"maju")}if(c.jenis==="putar"){let[h,f]=c.petak[0];return a.g[c.id]!==u||Si.some(d=>t[d]&&Math.abs(t[d].c-h)+Math.abs(t[d].r-f)===1&&r.peta[t[d].r][t[d].c]===".")?"salah":(a.g[c.id]=u?0:1,"ya")}if(s.jenis==="pompa")return u!==a.g[c.id]||u>=1?"":a.akhir===e||!Si.every(h=>t[h]&&fl(n,t[h])===c)?"salah":(a.akhir=e,a.g[c.id]=Math.min(1,Math.round((u+1/c.n)*100)/100),a.g[c.id]===1?"maju":"ya");if(c.jenis==="rakit"&&s.jenis==="tuas")return a.g[c.id]!==u?"":(a.g[c.id]=u?0:1,"ya");if(c.jenis==="kotak"){let h=Ra(c,a.g[c.id]),f=Math.sign(c.petak[0][1]-h.r);if(Si.some(d=>t[d]&&t[d].c===h.c&&t[d].r===Math.round(h.r)+f))return"salah"}if(c.jenis==="rakit")return s.jenis==="cincin"?a.g[c.id]?(a.g[c.id]=0,"ya"):"":a.g[c.id]?"":u>.02||!Si.every(h=>t[h]&&fl(n,t[h])===c)?"salah":(a.g[c.id]=1,"maju");if(a.g[c.id]>=1)return"";if(c.bareng){a.ketuk[e]=n.t;let h=n.t-a.ketuk[Dn(e)]<1.3;return a.g[c.id]=Math.min(h?1:.3,Math.max(a.g[c.id],h?a.g[c.id]+.09:Math.min(.3,a.g[c.id]+.09))),a.g[c.id]>=1?"maju":"ya"}return a.g[c.id]=Math.min(1,Math.round((a.g[c.id]+1/c.n)*100)/100),a.g[c.id]>.97&&(a.g[c.id]=1),a.g[c.id]===1?"maju":"ya"}var mb={pintu:1.8,jembatan:1.6,lift:.75,tangga:1.6,kotak:1,rakit:.42,undak:1.8,putar:1.1,lontar:6};function Ah(n,e){for(let t of Tt(n).gerak){let i=mb[t.jenis]*e,r=n.d.g[t.id]-n.d.v[t.id];n.d.v[t.id]=Math.abs(r)<=i?n.d.g[t.id]:n.d.v[t.id]+Math.sign(r)*i}}function um(n,e,t){n.t+=t,n.selesai||(n.lama+=t);let i=Tt(n),r=(o,l)=>Si.some(c=>e[c]?.c===o&&e[c]?.r===l),s=(o,l)=>r(o,l)||i.gerak.some(c=>c.tekan&&n.d.v[c.id]>.98&&kn(c.petak,o,l));for(let o of i.gerak){let l=i.alat.filter(c=>c.jenis==="plat"&&c.ke===o.id);l.length&&(o.semua?l.every(c=>s(c.c,c.r))&&(n.d.g[o.id]=1):n.d.g[o.id]=l.some(c=>s(c.c,c.r))||o.petak.some(c=>r(c[0],c[1]))?1:0),o.bareng&&n.d.g[o.id]<1&&(n.d.g[o.id]=Math.max(0,n.d.g[o.id]-t*.12))}Ah(n,t);let a=Si.every(o=>e[o]&&e[o].c===xs[o].c&&e[o].r===xs[o].r);n.tahan=a?n.tahan+t:0,n.tahan>.6&&(n.selesai=!0)}var Pa=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)},ml=new Map,gl=new Map,mt=n=>ml.get(n)??(ml.set(n,new xi({color:n,gradientMap:zi})),ml.get(n)),Ia=n=>gl.get(n)??(gl.set(n,new rn({color:n})),gl.get(n)),ei={fael:"#4f8be0",acha:"#ee6fa3"},bt=n=>n-3,ht=n=>n-6;function wh(){let n=[],e=[],t=[],i=(s,a,o,l,c,u)=>{let h=(s.index?s.toNonIndexed():s.clone()).applyMatrix4(new dt().compose(me(o,l,c),new Jt().setFromEuler(new gn(u.rx??0,u.ry??0,u.rz??0)),me(...u.s??[1,1,1])));h.deleteAttribute("uv"),h.clearGroups();let f=new Ze(a),d=h.attributes.position.count,x=new Float32Array(d*3);for(let T=0;T<d;T++)x.set([f.r,f.g,f.b],T*3);return h.setAttribute("color",new Ot(x,3)),h},r=(s,a,o,l,c,u={})=>{let h=i(s,a,o,l,c,u);n.push(h),u.garis&&e.push(new rs(h,35))};return{tambah:r,kotak:(s,a,o,l,c,u,h,f={})=>r(new sn(s,a,o),l,c,u,h,{garis:!0,...f}),nyala:(s,a,o,l,c,u={})=>{t.push(i(s,a,o,l,c,u))},jadi(s){if(n.length){let a=new ct(hl(n),new xi({vertexColors:!0,gradientMap:zi}));a.castShadow=a.receiveShadow=!0,s.add(a)}t.length&&s.add(new ct(hl(t),new rn({vertexColors:!0}))),e.length&&s.add(new Qr(hl(e),new ir({color:"#2c1c34",transparent:!0,opacity:.6})))}}}var Ve=(n,e,t,i=10)=>new An(n,e,t,i),Et=(n,e=14)=>new Bt(n,e,Math.ceil(e*.7)),bs=(n,e,t=8)=>new ts(n,e,t),gb=n=>(e,t,i,r)=>{let s=.8+Qn(r,3)*.35;e.tambah(Ve(.07*s,.1*s,.9*s,7),"#6f4538",t,.45*s,i),[[0,1.15,0,.42],[.22,.95,.1,.3],[-.22,1,-.06,.32]].forEach(([a,o,l,c])=>e.tambah(new yi(c*s,1),n,t+a*s,o*s,i+l*s))},Ut={kardus:(n,e,t,i)=>{if(i%2)return gb("#ef9a45")(n,e,t,i);[[0,0,.62,.2],[.05,.5,.42,.7]].forEach(([r,s,a,o])=>{n.kotak(a,a*.8,a,"#d79a5c",e+r,s+a*.4,t,{ry:o}),n.kotak(a*.2,a*.81,a*1.01,"#f7e3b4",e+r,s+a*.4,t,{ry:o,garis:!1})})},jamur:(n,e,t,i)=>{let r=.7+Qn(i,5)*.5,s=["#4fe3d0","#c67bff","#ff8ad0"][i%3];n.tambah(Ve(.09*r,.15*r,.9*r,9),"#e9e0ff",e,.45*r,t),n.nyala(new Bt(.44*r,16,8,0,7,0,1.5),s,e,.82*r,t),[0,2,4].forEach(a=>n.nyala(Et(.06*r,8),"#ffffff",e+Math.cos(a)*.26*r,1.17*r,t+Math.sin(a)*.26*r)),n.tambah(Ve(.05,.07,.3,7),"#e9e0ff",e+.36,.15,t+.15),n.nyala(new Bt(.15,10,6,0,7,0,1.5),s,e+.36,.28,t+.15)},tenda:(n,e,t,i)=>{let r=["#e0476b","#2f8f8a","#efb54a"][i%3];n.kotak(.8,.5,.55,"#8a5a3c",e,.25,t);for(let s of[-.36,.36])n.kotak(.06,1.25,.06,"#5a3a2c",e+s,.62,t-.2,{garis:!1});for(let s=0;s<5;s++)n.kotak(.2,.06,.85,s%2?"#fff3da":r,e-.4+s*.2,1.3,t,{rx:.3,garis:!1});[-.2,.05,.25].forEach((s,a)=>n.nyala(Et(.09,8),["#ffd24a","#ff9a6b","#fff0a8"][a],e+s,.58,t+.08))},palem:(n,e,t,i)=>{for(let r=0;r<5;r++)n.tambah(Ve(.075,.095,.32,7),r%2?"#b98552":"#a57243",e+r*r*.018,.15+r*.29,t);for(let r=0;r<7;r++){let s=r*.9+i;n.tambah(new Bt(.42,7,4),"#3fa56a",e+.3+Math.cos(s)*.32,1.5-.06,t+Math.sin(s)*.32,{ry:-s,rz:-.35,s:[1,.12,.32]})}n.tambah(Et(.09,8),"#7a4a32",e+.34,1.38,t+.1)},kaktus:(n,e,t,i)=>{if(i%2){n.tambah(Ve(.26,.3,.22,8),"#d9a76a",e,.1,t),n.tambah(Ve(.2,.22,1.1+Qn(i,2)*.5,8),"#edc98e",e,.7,t),n.kotak(.55,.16,.55,"#d9a76a",e,1.3+Qn(i,2)*.25,t);return}n.tambah(new En(.16,.85,5,9),"#4c9a5e",e,.55,t),n.tambah(new En(.09,.28,4,8),"#4c9a5e",e+.29,.75,t),n.tambah(new En(.09,.22,4,8),"#4c9a5e",e-.28,.6,t),n.tambah(Et(.08,8),"#ff7fa4",e,1.16,t)},bunga:(n,e,t,i)=>{[[0,0,1],[.28,.2,.65],[-.26,.16,.75]].forEach(([r,s,a],o)=>{let l=["#ff7fa4","#ffd24a","#8f7bff","#ff9a5c"][(i+o)%4];n.tambah(Ve(.03,.04,.9*a,6),"#3f9a5a",e+r,.45*a,t+s);for(let c=0;c<6;c++)n.tambah(Et(.14*a,8),l,e+r+Math.cos(c*1.047)*.18*a,.93*a,t+s+Math.sin(c*1.047)*.18*a,{s:[1,.55,1]});n.tambah(Et(.12*a,8),"#fff3a8",e+r,.97*a,t+s)})},cemara:(n,e,t,i)=>{if(i%3===2){[[.3,.26],[.22,.68],[.16,1]].forEach(([r,s])=>n.tambah(Et(r),"#ffffff",e,s,t)),n.tambah(bs(.05,.24,6),"#ff8a3c",e,1,t+.22,{rx:1.57}),n.tambah(new hn(.15,.05,6,14),"#e0476b",e,.86,t,{rx:1.57});return}n.tambah(Ve(.07,.09,.3,7),"#6f4538",e,.15,t),[[.46,.55,.45],[.36,.5,.82],[.24,.45,1.15]].forEach(([r,s,a])=>{n.tambah(bs(r,s,9),"#2f7f78",e,a,t),n.tambah(bs(r*.62,s*.5,9),"#ffffff",e,a+s*.27,t)})},kristal:(n,e,t,i)=>{let r=["#7fd4ff","#c79bff","#8effd8"][i%3];[[0,0,1.2,0],[.24,.1,.75,-.35],[-.22,.08,.6,.4],[.05,.28,.45,.1]].forEach(([s,a,o,l])=>{n.nyala(Ve(.12,.15,o,5),r,e+s,o/2,t+a,{rz:l}),n.nyala(bs(.12,.2,5),"#ffffff",e+s-Math.sin(l)*o*.55,o/2+Math.cos(l)*(o/2+.1),t+a,{rz:l})})},gir:(n,e,t,i)=>{n.tambah(Ve(.42,.42,.16,18),["#d79a3a","#b8683c"][i%2],e,.52,t,{rx:1.35});for(let a=0;a<9;a++){let o=a*Math.PI*2/9;n.kotak(.15,.15,.15,["#d79a3a","#b8683c"][i%2],e+Math.cos(o)*(.42+.04),.52+Math.sin(o)*(.42+.04)*.97,t-Math.sin(o)*.1,{rz:o,garis:!1})}n.tambah(Ve(.14,.14,.24,12),"#5a4048",e,.52,t,{rx:1.35}),n.tambah(Ve(.06,.09,1.1,8),"#5a4048",e+.4,.55,t-.2),n.nyala(Et(.12,10),"#ffd98a",e+.4,1.18,t-.2)},gerhana:(n,e,t,i)=>{n.tambah(Ve(.3,.36,.25,8),"#4a3a78",e,.12,t),n.tambah(Ve(.17,.2,1.1,8),"#6a55a8",e,.8,t),n.tambah(Ve(.28,.2,.16,8),"#4a3a78",e,1.42,t),n.nyala(Et(.16,12),i%2?"#ffd98a":"#9ad4ff",e,1.66,t)}};Object.assign(Ut,{sakura:((n,e,t,i)=>{let r=.85+Qn(i,3)*.3;n.tambah(Ve(.08*r,.12*r,.8*r,7),"#6a4048",e,.4*r,t),[[0,1.15,0,.42],[.3,.95,.12,.32],[-.3,1.02,-.05,.34],[.05,1,.3,.26]].forEach(([s,a,o,l],c)=>n.tambah(new yi(l*r,1),c%2?"#ffd0e0":"#ffabc8",e+s*r,a*r,t+o*r))}),permen:((n,e,t,i)=>{if(i%2){n.tambah(Ve(.045,.045,.95,8),"#ffffff",e,.47,t);let r=["#ff6f91","#59d6c4"][(i>>1)%2];n.tambah(Ve(.4,.4,.13,24),r,e,1.15,t,{rx:1.2}),n.tambah(new hn(.24,.045,6,22),"#ffffff",e,1.19,t+.07,{rx:-.37});return}n.tambah(Ve(.34,.24,.42,14),"#ff9ac0",e,.21,t),[[0,.55,.32],[0,.82,.23],[0,1.02,.13]].forEach(([,r,s])=>n.tambah(Et(s),"#fff3da",e,r,t,{s:[1,.7,1]})),n.tambah(Et(.09,8),"#d8324f",e,1.17,t)}),neon:((n,e,t,i)=>{let r=1.1+Qn(i,4)*.7;n.kotak(.62,r,.62,["#2a2f5a","#3a2858"][i%2],e,r/2,t);for(let s=0;s<4;s++)for(let a of[-.17,.17])Qn(i*9+s,a*50)>.3&&n.nyala(new sn(.18,.12,.02),["#ffd98a","#59e6ff","#ff7fd0"][(s+i)%3],e+a,.2+s*r/4.4,t+.32);n.nyala(new sn(.66,.05,.66),["#ff5fb0","#4fe3ff"][i%2],e,r+.02,t)}),gunung:((n,e,t,i)=>{if(i%2){n.tambah(new is(.36,0),"#4a3038",e,.24,t,{ry:i,garis:!0}),n.tambah(new is(.2,0),"#5a3a40",e+.32,.14,t+.2,{ry:1,garis:!0});return}n.tambah(Ve(.18,.5,.95,9),"#4a3038",e,.47,t),n.nyala(Ve(.16,.16,.05,9),"#ffb52e",e,.95,t),[[.12,.7,.24],[-.1,.62,.3]].forEach(([r,s,a])=>n.nyala(Et(.07,8),"#ff6a2e",e+r,s,t+a,{s:[.8,2.4,.6]})),n.tambah(Et(.17,10),"#8a7078",e+.05,1.25,t),n.tambah(Et(.12,10),"#a08890",e-.08,1.48,t)}),laut:((n,e,t,i)=>{if(i%2){n.tambah(Ve(.26,.24,.6,14),"#9a5f38",e,.3,t);for(let r of[.12,.48])n.tambah(Ve(.285,.285,.07,14),"#5a4048",e,r,t);n.tambah(Ve(.19,.18,.42,14),"#b87040",e+.36,.21,t+.16);return}n.tambah(Ve(.045,.06,1.6,8),"#7a4a32",e,.8,t),n.kotak(.62,.42,.03,"#2a2036",e+.32,1.32,t,{garis:!1}),n.nyala(Et(.1,10),"#fff3da",e+.32,1.35,t+.03,{s:[1,1,.3]})}),tambang:((n,e,t,i)=>{if(i%2){n.kotak(.62,.36,.48,"#7a5a48",e,.34,t);for(let[r,s]of[[-.2,.25],[.2,.25]])n.tambah(Ve(.12,.12,.06,12),"#3a3040",e+r,.13,t+s,{rx:1.57});[[-.15,.58],[.12,.6],[0,.7]].forEach(([r,s])=>n.nyala(new sr(.15),["#59d6ff","#ffd24a","#7ee0a0"][i%3],e+r,s,t));return}for(let r of[-.32,.32])n.kotak(.12,1.2,.12,"#8a5a3c",e+r,.6,t);n.kotak(.9,.14,.16,"#a06a44",e,1.22,t),n.nyala(Et(.11,10),"#ffd98a",e,.98,t)}),buku:((n,e,t,i)=>{let r=["#d8584a","#3f7fc0","#e8b04a","#4f9a6a","#8a5ab0"];if(i%2){for(let s=0;s<5;s++)n.kotak(.66-s*.05,.16,.48,r[(s+i)%5],e,.08+s*.165,t,{ry:(Qn(i,s)-.5)*.7});return}n.kotak(.8,1.35,.4,"#7a4a32",e,.67,t);for(let s=0;s<3;s++)for(let a=0;a<5;a++)n.kotak(.11,.28+Qn(a,s)*.07,.05,r[(a*2+s+i)%5],e-.27+a*.135,.28+s*.42,t+.2,{garis:!1})}),salju:((n,e,t,i)=>Ut.cemara(n,e,t,i%3)),langit:((n,e,t,i)=>{if(i%2){[[0,.25,.32],[.28,.18,.22],[-.27,.2,.24],[.08,.42,.22]].forEach(([s,a,o])=>n.tambah(Et(o),"#ffffff",e+s,a,t));return}let r=["#ff7f6a","#ffd24a","#59b6e8"];n.tambah(Ve(.02,.02,.8,5),"#8a6a5a",e,.45,t),n.kotak(.2,.16,.2,"#b87848",e,.1,t);for(let s=0;s<6;s++)n.tambah(new Bt(.38,4,12,s*Math.PI/3,Math.PI/3),r[s%3],e,1.15,t,{s:[1,1.12,1]})}),bulan:((n,e,t,i)=>{if(i%2){n.tambah(Ve(.4,.46,.16,14),"#c8c4e0",e,.08,t),n.tambah(Ve(.26,.3,.06,14),"#8a86b0",e,.17,t),n.nyala(new sr(.17),"#8effd8",e,.55,t);return}n.tambah(new En(.21,.6,6,14),"#fff3f8",e,.72,t),n.tambah(bs(.215,.36,14),"#e0476b",e,1.3,t),n.nyala(Et(.09,10),"#59d6ff",e,.86,t+.17);for(let r of[0,2.1,4.2])n.kotak(.06,.34,.24,"#e0476b",e+Math.sin(r)*.24,.26,t+Math.cos(r)*.24,{ry:r,garis:!1})})});var ka=[{langit:["#5a4a9c","#d06c8e","#ffc592"],ubin:["#f8e7c4","#f0d2a0","#e8bf88"],tepi:"#7fae5a",batu:["#a5675a","#8f5650"],surya:"#ffe2b8",terang:2.5,amb:["#ffe9dc","#9a78b8",1.9],awan:"#ffe0cc",hias:Ut.kardus},{langit:["#141a44","#2b2a6b","#2f6f8a"],ubin:["#6a63b0","#5b559c","#7a70c4"],tepi:"#2f9a86",batu:["#3a3468","#2e2a56"],surya:"#b8c4ff",terang:2.2,amb:["#a8b0ff","#3f5a8a",2.1],awan:"#4b58a8",hias:Ut.jamur},{langit:["#2a1440","#7a2450","#e06a4a"],ubin:["#c98a5c","#b87848","#d79c6c"],tepi:"#a8324f",batu:["#5a3040","#4a2638"],surya:"#ffd0a0",terang:2.3,amb:["#ffc8b0","#6a3a68",2],awan:"#a84a68",hias:Ut.tenda},{langit:["#2f9fd0","#6fd0dc","#d8f4e4"],ubin:["#ffeab8","#ffe0a0","#fff3d0"],tepi:"#f0c880",batu:["#d8a878","#c49468"],surya:"#fff4d8",terang:2.6,amb:["#ffffff","#8ac8d8",1.9],awan:"#ffffff",hias:Ut.palem},{langit:["#e88a4a","#f4b86a","#ffe6b0"],ubin:["#f0c88a","#e4b474","#f8d8a4"],tepi:"#c98a4c",batu:["#c4784a","#a8623c"],surya:"#fff0c8",terang:2.6,amb:["#fff0d8","#c88a68",1.8],awan:"#fff0d0",hias:Ut.kaktus},{langit:["#7ac8f0","#b8e4f0","#ffe4f0"],ubin:["#a8d878","#98cc6a","#b8e48a"],tepi:"#5fae58",batu:["#a88068","#927058"],surya:"#fff8e0",terang:2.5,amb:["#ffffff","#a8c8a0",1.9],awan:"#ffffff",hias:Ut.bunga},{langit:["#1c3a6e","#3f8aa8","#a8e8d8"],ubin:["#ffffff","#eef6ff","#e0eefc"],tepi:"#d8ecff",batu:["#7a9cc4","#6888b4"],surya:"#fff4e8",terang:2.2,amb:["#e8f4ff","#6a90c8",2],awan:"#d0ecf8",hias:Ut.cemara},{langit:["#0e1030","#2a1e5a","#5a3a9a"],ubin:["#4a4a80","#40406e","#565692"],tepi:"#5f6ac8",batu:["#2c2850","#242044"],surya:"#c8c0ff",terang:2.1,amb:["#b8b8ff","#4a3a88",2.2],awan:"#4a3a88",hias:Ut.kristal},{langit:["#3a1e28","#8a4a34","#e0a050"],ubin:["#d8a868","#c89656","#e4b87c"],tepi:"#8a4c34",batu:["#5a4048","#4a343c"],surya:"#ffe0a8",terang:2.4,amb:["#ffe0c0","#7a4a48",1.9],awan:"#c07a50",hias:Ut.gir},{langit:["#070818","#1a1238","#3a1e58"],ubin:["#7a6ab8","#6a5aa6","#8a7ac8"],tepi:"#e8b85a",batu:["#352a60","#2a214e"],surya:"#ffe4b8",terang:2.3,amb:["#c8b8ff","#5a3a88",2.1],awan:"#3a2a68",hias:Ut.gerhana,akhir:"bulan"},{langit:["#8fb4e8","#f4c0d8","#ffe8ec"],ubin:["#d8e8b0","#cbdf9f","#e4f0c0"],tepi:"#f08fb0",batu:["#9a7a80","#86686e"],surya:"#fff0e8",terang:2.4,amb:["#fff4f8","#c090a8",1.9],awan:"#ffe0ec",hias:Ut.sakura},{langit:["#7fd8e0","#ffc8dc","#fff0c8"],ubin:["#f4b4cc","#eca4c0","#f8c4d6"],tepi:"#8fe0d0",batu:["#b8785a","#a0644a"],surya:"#fff4e8",terang:2.4,amb:["#ffffff","#e0a0c0",1.9],awan:"#ffffff",hias:Ut.permen},{langit:["#0c0f2e","#3a1a60","#c03a88"],ubin:["#4a5088","#424878","#565c98"],tepi:"#28d0e0",batu:["#262a50","#1f2244"],surya:"#d8c8ff",terang:2.2,amb:["#c0b8ff","#5a3a80",2.2],awan:"#5a2a78",hias:Ut.neon},{langit:["#2a1020","#8a2a28","#ff8a3c"],ubin:["#a07878","#927070","#b08888"],tepi:"#5a3a44",batu:["#3f2830","#352028"],surya:"#ffd0a0",terang:2.4,amb:["#ffc8b0","#8a3a30",2],awan:"#7a3034",hias:Ut.gunung,air:["#ff7a2a","#ff9238"]},{langit:["#1f6fa8","#58b0d0","#ffe2b0"],ubin:["#d8a878","#cc9a68","#e4b88a"],tepi:"#7a4a32",batu:["#7a5a50","#6a4c44"],surya:"#fff0d0",terang:2.5,amb:["#fff4e8","#6a90a8",1.9],awan:"#fff0dc",hias:Ut.laut,air:["#2a86b8","#3494c4"]},{langit:["#1c1a2e","#4a3448","#c8885a"],ubin:["#b89878","#a88a6c","#c8a888"],tepi:"#e8b04a",batu:["#5a4a50","#4c3e44"],surya:"#ffe0b0",terang:2.3,amb:["#ffe0c8","#5a4a68",2],awan:"#6a4a58",hias:Ut.tambang},{langit:["#2a4a48","#7a9a78","#f0dca8"],ubin:["#e8d4a8","#dcc698","#f2e2bc"],tepi:"#a8543c",batu:["#7a5040","#6a4436"],surya:"#fff0d0",terang:2.4,amb:["#fff4e0","#8a8a68",1.9],awan:"#dce0b8",hias:Ut.buku},{langit:["#e0607a","#f8a888","#ffe8c8"],ubin:["#d4dcf4","#c6d0ee","#e2e8fa"],tepi:"#b0c4f0",batu:["#8088b8","#7078a8"],surya:"#ffe4c8",terang:2.3,amb:["#fff0f0","#a888b8",1.9],awan:"#ffe4dc",hias:Ut.salju},{langit:["#4a9ae8","#90ccf8","#f0faff"],ubin:["#f4dca0","#ecd08c","#f8e6b8"],tepi:"#ffc85a",batu:["#c8d4ec","#b4c2e0"],surya:"#fffae8",terang:2.4,amb:["#ffffff","#a0b8e0",1.9],awan:"#ffffff",hias:Ut.langit},{langit:["#05081c","#123050","#2a8a80"],ubin:["#a8a4cc","#9a96be","#b8b4d8"],tepi:"#59e0b8",batu:["#4a4870","#3e3c60"],surya:"#e8e4ff",terang:2.2,amb:["#d0d8ff","#3a6a78",2.1],awan:"#1f5a68",hias:Ut.bulan,akhir:"bulan"}],Nt=1.1,_b=["#ffd24a","#59d6a4","#ff8a5c","#b79bff"],dm=n=>{n.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&![...ml.values(),...gl.values()].includes(e.material)&&e.material.dispose()}),n.clear()};function Ch(n){let e=new vt,t=ka[(n.n-1)%ka.length],i=sm(n.n*91),r=wh(),s=Tt(n),a=t.ubin,o={...n.d.v},l=[],c={},u={},h=[],f=(y,v)=>s.peta[v]?.[y]??".",d=(y,v)=>(+f(y,v)||0)*Nt,x=y=>_b[Math.max(0,s.gerak.findIndex(v=>v.id===y))%4],T=(y,v)=>(v===0||v===12)&&(y===0||y===6);for(let y=0;y<13;y++)for(let v=0;v<7;v++){let R=f(v,y);if(R===".")continue;let E=bt(v),m=ht(y),g=i(),S=d(v,y),I=R==="~";I?r.kotak(1,.2,1,(t.air??["#3fa9d8","#4bb6e2"])[(v+y)%2],E,-.42,m,{garis:!1}):(r.kotak(1,.2,1,T(v,y)?t.tepi:a[g<.45?0:g<.8?1:2],E,S-.1,m,{garis:!1}),!T(v,y)&&g>.55&&r.kotak(.8,.02,.8,a[g>.8?0:2],E,S+.005,m,{garis:!1}));let w=I?-.52:S-.2;r.kotak(1.02,.22,1.02,t.tepi,E,w-.1,m,{garis:!1});let P=9;for(let N=-1;N<=13;N++)for(let V=-1;V<=7;V++)f(V,N)==="."&&(P=Math.min(P,Math.hypot(V-v,N-y)));let D=.6+P*.8+i()*.7+w+.2;r.kotak(1,D,1,t.batu[i()<.5?0:1],E,w-.21-D/2,m,{garis:!1}),R==="x"&&(r.kotak(1,.8,.62,t.batu[(v+y)%2],E,.4,m),r.kotak(1.02,.16,.72,t.tepi,E,.86,m,{garis:!1}))}[[0,0],[6,0],[0,12],[6,12]].forEach(([y,v],R)=>{let E=wh(),m=new vt;t.hias(E,0,0,R+n.n),m.position.set(bt(y),d(y,v),ht(v)),E.jadi(m),e.add(m)});for(let y=0;y<7;y++){let v=y%2?1:-1,R=1.1+i()*.7,E=wh(),m=-3+i()*3;E.tambah(Ve(R*.75,R*.78,.25,7),t.tepi,0,-.12,0),E.tambah(bs(R*.74,1.5+i(),7),t.batu[y%2],0,-1.05,0,{rx:Math.PI}),t.hias(E,0,0,y);let g=new vt;g.position.set(v*(6.6+i()*5.5),m,-7+y*2.1),E.jadi(g),g.userData.f=i()*9,g.userData.y=m,g.name="pecah",e.add(g)}let _=(y,v,R,E,m,g=0,S=0,I=0,w=!0)=>{let P=Je(new sn(y,v,R),mt(E),m,w);return P.position.set(g,S,I),P},p=(y,v,R,E)=>{let m=new ct(new hn(v,.035,6,28),Ia(y));return m.rotation.x=Math.PI/2,m.position.y=E,R.add(m),m},M=(y,v,R,E=e)=>{let m=new vt;return m.position.set(y,v,R),E.add(m),m};Si.forEach(y=>{let v=xs[y],R=M(bt(v.c),d(v.c,v.r),ht(v.r)),E=Je(Ve(.46,.5,.1,28),mt(ei[y]),R);p("#fff3da",.33,E,.06),h.push((m,g,S,I)=>{let w=I(v.c,v.r);E.position.y+=((w?0:.03)-E.position.y)*Math.min(1,S*12)})});let A={};if(s.gerak.forEach(y=>{let v=x(y.id),[R,E]=y.petak[0],m=bt(R),g=ht(E);if(y.jenis==="pintu"){for(let w of[-.56,.56])r.kotak(.2,1.3,.76,t.batu[0],m+w,.65,g),r.nyala(Et(.13,10),v,m+w,1.42,g);let S=M(m,0,g),I=_(.92,1.06,.3,"#8a5a3c",S,0,.53);for(let w of[-.3,0,.3])_(.05,1.07,.32,"#6b432c",I,w,0,0,!1);_(.94,.12,.34,v,I,0,.3,0,!1),_(.94,.12,.34,v,I,0,-.25,0,!1),h.push(()=>{S.position.y=-1.12*Pa(o[y.id])})}if(y.jenis==="jembatan"&&y.petak.forEach(([S,I],w)=>{let P=_(.97,.16,.97,w%2?n.n===14?"#6a4a50":"#c98a54":n.n===14?"#7a565c":"#d99b62",e,bt(S),0,ht(I));for(let D of[-.25,.25])_(.98,.02,.05,"#8a5a3c",P,0,.08,D,!1);h.push(()=>{let D=Pa(o[y.id]*1.3-.3*w/y.petak.length);P.position.y=-.08-(1-D)*.95,P.rotation.x=(1-D)*.5})}),y.jenis==="undak"){let S=M(m,0,g),I=y.h*Nt;_(.96,.18,.96,Number(y.id.slice(1))%2?ei.acha:ei.fael,S,0,I-.09),_(.5,1.6,.5,"#8a6a4c",S,0,I-.95);let w=Je(Ve(.34,.34,.1,12),mt("#ffd98a"),S);w.rotation.x=1.57,w.position.set(0,I-.6,.3),h.push(()=>{let P=Pa(o[y.id]);S.position.y=-(1-P)*2.1,w.rotation.y=P*6})}if(y.jenis==="tangga"){let[S,I]=y.petak[1],w=M(bt(S),Nt,(g+ht(I))/2+.03);w.rotation.x=-.2;let P=Nt+.1;for(let D of[-.27,.27])_(.08,P,.08,"#d99b62",w,D,-P/2,.02);for(let D=0;D<5;D++)_(.56,.07,.09,"#ffd98a",w,0,-.14-D*.23,.03,!1);_(.72,.12,.16,v,e,bt(S),Nt+.02,(g+ht(I))/2),h.push(()=>{w.scale.y=.13+.87*o[y.id]})}if(y.jenis==="lift"){let S=A[y.id]=M(m,0,g),I=d(R,E);if(y.rupa==="balon"){let w=_(.9,.14,.9,"#b87848",S,0,0);for(let[N,V]of[[-.42,-.42],[.42,-.42]])Je(Ve(.02,.02,1.9,5),mt("#8a6a5a"),S,!1).position.set(N*.9,.95,V);let P=Je(Et(.62,20),mt(y.id==="c"?ei.acha:ei.fael),S);P.position.set(0,2.3,-.62),P.scale.y=1.1;let D=Je(new hn(.62,.05,6,28),mt("#fff3da"),S,!1);D.position.copy(P.position),D.rotation.x=Math.PI/2}else if(y.bunga){for(let D=0;D<8;D++){let N=M(0,0,0,S);N.rotation.y=D*Math.PI/4;let V=Je(Et(.2,10),mt(D%2?"#ff9ac0":"#ff7fa4"),N);V.scale.set(.85,.3,1.25),V.position.set(0,.02,.36)}let w=Je(Ve(.38,.34,.1,24),mt("#ffe07a"),S);w.position.y=.03;let P=Je(Ve(.1,.13,1,8),mt("#3f9a5a"),e);h.push(()=>{let D=Math.max(.02,o[y.id]*Nt);P.scale.y=D,P.position.set(m,D/2,g)})}else{_(.94,.12,.94,"#b8683c",S,0,0),p(v,.34,S,.075);for(let P of[-.53,.53])r.kotak(.1,Nt+.7,.12,"#5a4048",m+P,(Nt+.7)/2,g-.36),r.nyala(Et(.1,8),v,m+P,Nt+.78,g-.36);let w=Je(Ve(.12,.12,1,8),mt("#5a4048"),e,!1);if(h.push(()=>{let P=Math.max(.02,o[y.id]*Nt);w.scale.y=P,w.position.set(m,P/2-.05,g)}),y.lawan){let P=bt(Gi(n,y.lawan).petak[0][0]),D=Nt+.7;r.kotak(Math.abs(m-P)+1.2,.12,.14,"#5a4048",(m+P)/2,D,g-.36);let N=Je(Ve(.24,.24,.12,18),mt("#ffd24a"),e);N.rotation.x=Math.PI/2,N.position.set((m+P)/2,D,g-.2),h.push(()=>{N.rotation.y=o[y.id]*5})}}h.push(()=>{S.position.y=I+o[y.id]*Nt})}if(y.jenis==="kotak"){let S=A[y.id]=M(m,0,g),I=s.alat.find(D=>D.ikut===y.id).p;_(.88,.84,.88,"#c9824a",S,0,.42);for(let D of[-.28,.28])_(.92,.1,.92,ei[I],S,0,.42+D,0,!1);let[w,P]=y.petak[0];for(let D of[-.42,.42])r.kotak(.07,.02,Math.abs(ht(P)-ht(y.asal[1])),t.tepi,bt(w)+D,.012,(ht(P)+ht(y.asal[1]))/2+(P<y.asal[1]?.5:-.5),{garis:!1});h.push(()=>{let D=o[y.id],N=Ra(y,D);S.position.set(bt(N.c),-.84*Pa((D-.86)/.14)*(y.tekan?0:1),ht(N.r))})}if(y.jenis==="putar"){let S=M(m,0,g),I=_(.94,.16,2.96,"#d99b62",S,0,-.08);for(let D=-4;D<=4;D++)_(.95,.02,.04,"#8a5a3c",I,0,.085,D*.33,!1);for(let D of[-.45,.45])_(.06,.08,2.96,v,I,D,.1,0,!1);let w=Je(Ve(.3,.3,.03,24),mt(v),S);w.position.y=.03;let P=Je(Ve(.32,.5,2.2,12),mt(t.batu[0]),S);P.position.y=-1.28,h.push(()=>{S.rotation.y=Pa(o[y.id])*Math.PI/2})}if(y.jenis==="lontar"){let S=M(m,d(R,E),g),I=n.d.g[y.id],w=0;if(h.push((P,D,N)=>{P.d.g[y.id]!==I&&(I=P.d.g[y.id],w=1),w=Math.max(0,w-N*2.2)}),y.rupa==="meriam"){_(.9,.1,.9,"#8a5a3c",S,0,0);let P=M(0,.1,0,S);P.rotation.x=-.5;let D=Je(new An(.44,.5,.75,20,1,!0),mt("#4a4458").clone(),P);D.material.side=Xt,D.position.y=.14;let N=p("#ffd24a",.45,P,.52);for(let V of[-.5,.5]){let z=Je(Ve(.26,.26,.09,16),mt("#d99b62"),S);z.rotation.z=Math.PI/2,z.position.set(V,.2,0)}h.push(()=>{P.scale.set(1+w*.25,1-w*.3,1+w*.25)})}else{let P=Je(Ve(.46,.46,.1,24),mt("#ff7fb0"),S);P.position.y=.06;let D=Je(new hn(.44,.08,8,26),mt("#fff3da"),S);D.rotation.x=Math.PI/2,D.position.y=.08;let N=new ct(new es(.22,3),Ia("#ffffff"));N.rotation.x=-Math.PI/2,N.rotation.z=Math.PI/2,N.position.y=.12,S.add(N),h.push((V,z)=>{D.position.y=.08+Math.sin(w*18)*w*.22,N.position.z=-Math.abs(Math.sin(z*2.5))*.1})}}if(y.jenis==="rakit"&&y.rupa==="pompa"){let S=A[y.id]=M(0,0,g);_(2.9,.14,.9,"#a8543c",S,0,-.07),_(2.7,.03,.12,"#ffd24a",S,0,.01,.38,!1);for(let I of[-1,1])for(let w of[-.3,.3]){let P=Je(Ve(.17,.17,.1,14),mt("#4a4458"),S);P.rotation.z=Math.PI/2,P.position.set(I,-.2,w)}for(let I of[-1,1])r.kotak(.1,.1,6.2,"#8a8098",I,-.42,ht(5.5));for(let I=0;I<12;I++)r.kotak(2.8,.08,.2,"#7a5a48",0,-.52,ht(3)+I*.5-.3,{garis:!1})}if(y.jenis==="rakit"&&y.rupa==="gondola"){let S=A[y.id]=M(m,0,g),I=2.15,w=g+1.3,P=g+y.h-1.4,D=y.naik*Nt,N=D/Math.abs(y.h),V=Math.hypot(w-P,N*(w-P));_(.96,.14,.96,"#e0476b",S,0,-.07);for(let[Z,ne]of[[-.43,-.43],[.43,-.43],[-.43,.43],[.43,.43]])_(.07,Z&&ne>0?.35:1.7,.07,"#fff3da",S,Z,ne>0?.17:.85,ne);_(1.02,.1,.5,"#e0476b",S,0,1.72,-.25),_(.05,.45,.05,"#4a4458",S,0,I-.22,-.25,!1);let z=_(.05,.05,V,"#4a4458",e,0,I+D/2,(P+w)/2-.25,!1);z.position.set(m,I+N*(g-(P+w)/2),(P+w)/2-.25),z.rotation.x=Math.atan(N);for(let[Z,ne]of[[w,0],[P,D]]){let le=I+N*(g-Z);r.kotak(.14,le-ne,.14,"#8088b8",m+.62,(le+ne)/2,Z-.25),r.kotak(.8,.12,.14,"#8088b8",m+.3,le,Z-.25)}h.push(()=>{let Z=o[y.id];S.position.set(m,D*Z,g+y.h*Z)})}if(y.jenis==="rakit"&&y.rupa==="pompa"&&h.push(()=>{A[y.id].position.z=g+y.h*o[y.id]}),y.jenis==="rakit"&&!y.rupa){let S=A[y.id]=M(0,0,ht(7.5));for(let P=0;P<6;P++){let D=Je(Ve(.17,.17,2.9,9),mt(P%2?"#c98a54":"#d99b62"),S);D.rotation.z=Math.PI/2,D.position.set(0,-.17,-.84+P*.335)}for(let P of[-1,1])_(.12,.06,1.9,"#8a5a3c",S,P,0,0,!1);Je(Ve(.06,.07,1.9,8),mt("#8a5a3c"),S).position.set(0,.95,-.5);let w=new vt;w.position.set(0,1.35,-.42),S.add(w);for(let P=0;P<4;P++)_(.32,.85,.05,P%2?"#fff3da":ei.acha,w,-.48+P*.32,0,0,!1);h.push((P,D)=>{let N=o[y.id],V=Math.abs(P.d.g[y.id]-N)>.01;S.position.z=ht(7.5)+y.h*N,S.position.y=Math.sin(D*1.6)*.025,w.rotation.x=V&&P.d.g[y.id]?-.3:Math.sin(D*1.3)*.06})}}),s.alat.forEach((y,v)=>{let R=y.p?ei[y.p]:x(y.ke),E=bt(y.c),m=ht(y.r),g=d(y.c,y.r),S=y.ikut?A[y.ikut]:null;if(u[v]=0,y.jenis==="plat"){let V=M(E,0,m),z=x(y.ke);r.kotak(.88,.06,.88,"#4a3a50",E,.02,m,{garis:!1});let Z=_(.74,.12,.74,z,V,0,.1);p("#ffffff",.2,Z,.065),h.push((ne,le,Pe,je)=>{Z.position.y+=((je(y.c,y.r)?0:.1)-Z.position.y)*Math.min(1,Pe*14)});return}let I=me(E,g+.6,m),w=S?M(0,0,0,S):M(E,g,m),P=y.ikut&&Gi(n,y.ikut).jenis==="rakit"&&y.jenis!=="pompa";l.push({kej:{n:"alat",i:v},p:y.p,at:I,r:P?.9:.66,jenis:y.jenis}),P&&(w.position.z=-.5),S&&h.push(()=>{S.getWorldPosition(I),I.y+=P?.8:.5,P&&(I.z-=.5)});let D=()=>{r.tambah(Ve(.26,.34,.2,12),"#5a4048",E,g+.1,m)},N=V=>c[v]=Math.max(0,(c[v]??0)-V*3);if(y.jenis==="tuas"){D();let V=M(0,.18,0,w),z=Je(Ve(.06,.06,.8,8),mt("#fff3da"),V);z.position.y=.4;let Z=Je(Et(.19,14),mt(R),V);Z.position.y=.78,h.push((ne,le,Pe)=>{V.rotation.z+=((ne.d.g[y.ke]?-.75:.75)-V.rotation.z)*Math.min(1,Pe*12)})}if(y.jenis==="cincin"){let V=Je(new hn(.24,.065,10,24),mt("#ffd24a"),w);P?V.position.set(0,.5,.2):S?V.position.set(0,.45,.5):(D(),r.tambah(Ve(.05,.06,.6,8),"#5a4048",E,g+.4,m),V.position.set(0,.85,0)),h.push((z,Z,ne)=>{let le=N(ne);V.scale.setScalar(1+Math.sin(Z*3.5+v)*.07+le*.4)})}if(y.jenis==="kipas"&&!P){let V=M(0,S?.95:.85,S?0:.1,w);V.rotation.x=-.5,S||(D(),r.tambah(Ve(.05,.06,.7,8),"#5a4048",E,g+.45,m));let z=new vt;V.add(z);for(let ne=0;ne<4;ne++){let le=new vt;le.rotation.z=ne*Math.PI/2;let Pe=_(.2,.34,.04,ne%2?"#fff3da":ei.acha,le,.07,.23,0);Pe.rotation.y=.35,z.add(le)}let Z=Je(Et(.07,8),mt("#ffd24a"),z,!1);Z.position.z=.05,h.push((ne,le,Pe)=>{z.rotation.z+=Pe*(.7+N(Pe)*16)})}if(y.jenis==="engkol"){D();let V=M(0,.6,.05,w);V.rotation.x=-.6,r.tambah(Ve(.07,.09,.5,8),"#5a4048",E,g+.35,m);let z=new vt;V.add(z),Je(new hn(.3,.06,10,26),mt(R),z);for(let ne=0;ne<3;ne++){let le=_(.58,.06,.06,"#ffd98a",z,0,0,0,!1);le.rotation.z=ne*Math.PI/3}Je(Et(.1,10),mt("#fff3da"),z).position.set(0,.3,.08),h.push((ne,le,Pe)=>{N(Pe),z.rotation.z+=(-u[v]*1.05-z.rotation.z)*Math.min(1,Pe*12)})}if(y.jenis==="pompa"){let V=_(.16,.7,.16,"#4a4458",w,0,.35),z=M(0,.75,0,w);_(1.3,.09,.09,"#ffd98a",z);for(let ne of Si){let le=Je(Ve(.06,.06,.5,10),mt(ei[ne]),z);le.rotation.x=Math.PI/2,le.position.x=ne==="fael"?-.62:.62}let Z=.25;h.push((ne,le,Pe)=>{let je=ne.d.akhir==="fael"?.3:-.3;Z+=(je-Z)*Math.min(1,Pe*10),z.rotation.z=Z})}if(y.jenis==="cermin"){let V=s.cahaya.m.findIndex(ne=>ne.c===y.c&&ne.r===y.r);r.tambah(Ve(.32,.38,.16,16),R,E,.08,m);let z=_(.92,.72,.1,R,w,0,.54);for(let ne of[-1,1]){let le=new ct(new $n(.78,.58),Ia("#e4f6ff"));le.position.z=ne*.056,ne<0&&(le.rotation.y=Math.PI),z.add(le)}let Z=n.d.m[V]?1:-1;h.push((ne,le,Pe)=>{Z+=((ne.d.m[V]?1:-1)-Z)*(1-Math.exp(-Pe*13)),w.rotation.y=Z*Math.PI/4})}}),s.cahaya){let{dari:y,kristal:v}=s.cahaya,R=Je(Ve(.2,.32,.5,12),mt("#ffd98a"),e);R.rotation.z=-Math.PI/2,R.position.set(bt(y.c),.5,ht(y.r)),r.tambah(Ve(.3,.36,.3,10),"#4a3a78",bt(y.c),.15,ht(y.r)),r.tambah(Ve(.26,.34,.2,8),"#2f2a58",bt(v.c),.1,ht(v.r));let E=Je(new sr(.33),mt("#ffd24a"),e);E.scale.y=1.45,E.position.set(bt(v.c),.72,ht(v.r));let m=M(0,0,0),g="";h.push((S,I)=>{let w=Eh(S);E.material=w.kena?Ia("#ffffff"):mt("#ffd24a"),E.rotation.y=I*(w.kena?5:.7);let P=S.d.m.join();if(P!==g){g=P,dm(m);for(let D=1;D<w.jalan.length;D++){let[N,V]=w.jalan[D-1],[z,Z]=w.jalan[D],ne=new ct(new sn(Math.abs(z-N)+.09,.09,Math.abs(Z-V)+.09),Ia("#fff2a0"));ne.position.set(bt((N+z)/2),.5,ht((V+Z)/2)),m.add(ne)}}})}if(t.akhir){let y=n.n%20===0?[["#8effd8",10.6,0],["#dafff4",10,.05],["#f4f0e0",9.5,.1]]:[["#ffb04a",10.6,0],["#ffe6b0",10,.05],["#0b0718",9.5,.1]],v=new vt;v.position.set(0,-13,-7),v.rotation.x=-.95,e.add(v),y.forEach(([R,E,m])=>{let g=new ct(new es(E,64),new rn({color:R,fog:!1}));g.position.z=m,v.add(g)})}r.jadi(e);let b=n;return{grup:e,benda:l,vis:o,n:n.n,benih:n.benih,alas(y,v,R){for(let m of s.gerak){if(m.jenis==="lift"&&m.petak[0][0]===v&&m.petak[0][1]===R)return d(v,R)+o[m.id]*Nt;if(m.jenis==="putar"&&Math.abs(v-m.petak[0][0])+Math.abs(R-m.petak[0][1])<=1&&f(v,R)===".")return 0;if(m.jenis==="rakit"){let g=Math.round(m.h*o[m.id]);if(m.petak.some(S=>S[0]===v&&S[1]+g===R))return(m.naik??0)*o[m.id]*Nt}if(m.jenis==="undak"&&m.petak[0][0]===v&&m.petak[0][1]===R)return y.d.v[m.id]>.5?m.h*Nt:null}let E=f(v,R);return E==="1"?Nt:E==="2"?2*Nt:E==="."&&!s.gerak.some(m=>m.jenis==="jembatan"&&m.petak.some(g=>g[0]===v&&g[1]===R))?null:0},denyut(y){c[y]=1,u[y]=(u[y]??0)+1},gerak(y,v,R,E){let m=y?b=y:b;for(let g in o){let S=m.d.v[g]-o[g];o[g]=Math.abs(S)<.002?m.d.v[g]:o[g]+S*(1-Math.exp(-R*16))}h.forEach(g=>g(m,v,R,E)),e.children.forEach(g=>{g.name==="pecah"&&(g.position.y=g.userData.y+Math.sin(v*.7+g.userData.f)*.25)})},buang(){dm(e),e.removeFromParent()}}}var Rh=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return yb(e).buffer}};function yb(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n){let s=new Uint8Array(r.buffer,r.byteOffset,r.byteLength);t.set(s,i),i+=r.byteLength}return t}function kh(n){return new Ph(n).unpack()}function Dh(n){let e=new Ih,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var Ph=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,r="",s,a;for(;i<e;)s=t[i],s<160?(a=s,i++):(s^192)<32?(a=(s&31)<<6|t[i+1]&63,i+=2):(s^224)<16?(a=(s&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(a=(s&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),r+=String.fromCodePoint(a);return this.index+=e,r}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let r=this.unpack();t[r]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,r=(e>>20&2047)-1023,a=(e&1048575|1048576)*2**(r-20)+t*2**(r-52);return(i===0?1:-1)*a}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Ih=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=r=>{if(r<t){let s=this.pack(e[r]);return s instanceof Promise?s.then(()=>i(r+1)):i(r+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),r=e/2**i-1,s=Math.floor(r*2**52),a=2**32,o=t<<31|i+1023<<20|s/a&1048575,l=s%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(l)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let r=s=>{if(s<t.length){let a=t[s];if(e.hasOwnProperty(a)){this.pack(a);let o=this.pack(e[a]);if(o instanceof Promise)return o.then(()=>r(s+1))}return r(s+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new Rh,this._textEncoder=new TextEncoder}};var mm=!0,gm=!0;function Ms(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function ti(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Da("Unable to polyfill events");return}let r=n.RTCPeerConnection.prototype,s=r.addEventListener;r.addEventListener=function(o,l){if(o!==e)return s.apply(this,arguments);let c=u=>{let h=t(u);h&&(l.handleEvent?l.handleEvent(h):l(h))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(l,c),s.apply(this,[o,c])};let a=r.removeEventListener;r.removeEventListener=function(o,l){if(o!==e||!this._eventMap||!this._eventMap[e])return a.apply(this,arguments);if(!this._eventMap[e].has(l))return a.apply(this,arguments);let c=this._eventMap[e].get(l);return this._eventMap[e].delete(l),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,c])},Object.defineProperty(r,"on"+e,{get(){return this["_on"+e]},set(o){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),o&&this.addEventListener(e,this["_on"+e]=o)},enumerable:!0,configurable:!0})}function _m(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(mm=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function ym(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(gm=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function Da(){if(typeof window=="object"){if(mm)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Ss(n,e){gm&&console.warn(n+" is deprecated, please use "+e+" instead.")}function xm(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(r=>r.brand==="Chromium");if(i){let r=parseInt(i.version,10);if(r>=90)return{browser:"chrome",version:r}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Ms(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Ms(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Ms(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=Ms(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function pm(n){return Object.prototype.toString.call(n)==="[object Object]"}function Uh(n){return pm(n)?Object.keys(n).reduce(function(e,t){let i=pm(n[t]),r=i?Uh(n[t]):n[t],s=i&&!Object.keys(r).length;return r===void 0||s?e:Object.assign(e,{[t]:r})},{}):n}function Lh(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?Lh(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(r=>{Lh(n,n.get(r),t)})}))}function Nh(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",r=new Map;if(e===null)return r;let s=[];return n.forEach(a=>{a.type==="track"&&a.trackIdentifier===e.id&&s.push(a)}),s.forEach(a=>{n.forEach(o=>{o.type===i&&o.trackId===a.id&&Lh(n,o,r)})}),r}var xl={};io(xl,{fixNegotiationNeeded:()=>Vh,shimAddTrackRemoveTrack:()=>Hh,shimAddTrackRemoveTrackWithNative:()=>bm,shimGetSendersWithDtmf:()=>Bh,shimGetUserMedia:()=>_l,shimMediaStream:()=>Fh,shimOnTrack:()=>Oh,shimPeerConnection:()=>yl,shimSenderReceiverGetStats:()=>zh});var vm=Da;function _l(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;let l={};return Object.keys(o).forEach(c=>{if(c==="require"||c==="advanced"||c==="mediaSource")return;let u=typeof o[c]=="object"?o[c]:{ideal:o[c]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);let h=function(f,d){return f?f+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(u.ideal!==void 0){l.optional=l.optional||[];let f={};typeof u.ideal=="number"?(f[h("min",c)]=u.ideal,l.optional.push(f),f={},f[h("max",c)]=u.ideal,l.optional.push(f)):(f[h("",c)]=u.ideal,l.optional.push(f))}u.exact!==void 0&&typeof u.exact!="number"?(l.mandatory=l.mandatory||{},l.mandatory[h("",c)]=u.exact):["min","max"].forEach(f=>{u[f]!==void 0&&(l.mandatory=l.mandatory||{},l.mandatory[h(f,c)]=u[f])})}),o.advanced&&(l.optional=(l.optional||[]).concat(o.advanced)),l},r=function(o,l){if(e.version>=61)return l(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){let c=function(u,h,f){h in u&&!(f in u)&&(u[f]=u[h],delete u[h])};o=JSON.parse(JSON.stringify(o)),c(o.audio,"autoGainControl","googAutoGainControl"),c(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=i(o.audio)}if(o&&typeof o.video=="object"){let c=o.video.facingMode;c=c&&(typeof c=="object"?c:{ideal:c});let u=e.version<66;if(c&&(c.exact==="user"||c.exact==="environment"||c.ideal==="user"||c.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete o.video.facingMode;let h;if(c.exact==="environment"||c.ideal==="environment"?h=["back","rear"]:(c.exact==="user"||c.ideal==="user")&&(h=["front"]),h)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(x=>x.kind==="videoinput");let d=f.find(x=>h.some(T=>x.label.toLowerCase().includes(T)));return!d&&f.length&&h.includes("back")&&(d=f[f.length-1]),d&&(o.video.deviceId=c.exact?{exact:d.deviceId}:{ideal:d.deviceId}),o.video=i(o.video),vm("chrome: "+JSON.stringify(o)),l(o)})}o.video=i(o.video)}return vm("chrome: "+JSON.stringify(o)),l(o)},s=function(o){return e.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,l,c){r(o,u=>{t.webkitGetUserMedia(u,l,h=>{c&&c(s(h))})})};if(t.getUserMedia=a.bind(t),t.mediaDevices.getUserMedia){let o=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(l){return r(l,c=>o(c).then(u=>{if(c.audio&&!u.getAudioTracks().length||c.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(h=>{h.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(s(u))))}}}function Fh(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function Oh(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=r=>{r.stream.addEventListener("addtrack",s=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(l=>l.track&&l.track.id===s.track.id):a={track:s.track};let o=new Event("track");o.track=s.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[r.stream],this.dispatchEvent(o)}),r.stream.getTracks().forEach(s=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(l=>l.track&&l.track.id===s.id):a={track:s};let o=new Event("track");o.track=s,o.receiver=a,o.transceiver={receiver:a},o.streams=[r.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else ti(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Bh(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(r,s){return{track:s,get dtmf(){return this._dtmf===void 0&&(s.kind==="audio"?this._dtmf=r.createDTMFSender(s):this._dtmf=null),this._dtmf},_pc:r}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let r=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,l){let c=r.apply(this,arguments);return c||(c=e(this,o),this._senders.push(c)),c};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){s.apply(this,arguments);let l=this._senders.indexOf(o);l!==-1&&this._senders.splice(l,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(s){this._senders=this._senders||[],t.apply(this,[s]),s.getTracks().forEach(a=>{this._senders.push(e(this,a))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(s){this._senders=this._senders||[],i.apply(this,[s]),s.getTracks().forEach(a=>{let o=this._senders.find(l=>l.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function zh(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let a=i.apply(this,[]);return a.forEach(o=>o._pc=this),a});let r=n.RTCPeerConnection.prototype.addTrack;r&&(n.RTCPeerConnection.prototype.addTrack=function(){let a=r.apply(this,arguments);return a._pc=this,a}),n.RTCRtpSender.prototype.getStats=function(){let a=this;return this._pc.getStats().then(o=>Nh(o,a.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let s=i.apply(this,[]);return s.forEach(a=>a._pc=this),s}),ti(n,"track",r=>(r.receiver._pc=r.srcElement,r)),n.RTCRtpReceiver.prototype.getStats=function(){let s=this;return this._pc.getStats().then(a=>Nh(a,s.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let r=arguments[0],s,a,o;return this.getSenders().forEach(l=>{l.track===r&&(s?o=!0:s=l)}),this.getReceivers().forEach(l=>(l.track===r&&(a?o=!0:a=l),l.track===r)),o||s&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):s?s.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function bm(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let l=e.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(l)===-1&&this._shimmedLocalStreams[o.id].push(l):this._shimmedLocalStreams[o.id]=[o,l],l};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(c=>{if(this.getSenders().find(h=>h.track===c))throw new DOMException("Track already exists.","InvalidAccessError")});let o=this.getSenders();t.apply(this,arguments);let l=this.getSenders().filter(c=>o.indexOf(c)===-1);this._shimmedLocalStreams[a.id]=[a].concat(l)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],i.apply(this,arguments)};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{let l=this._shimmedLocalStreams[o].indexOf(a);l!==-1&&this._shimmedLocalStreams[o].splice(l,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),r.apply(this,arguments)}}function Hh(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return bm(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let u=t.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(h=>this._reverseStreams[h.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(h=>{if(this.getSenders().find(d=>d.track===h))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){let h=new n.MediaStream(u.getTracks());this._streams[u.id]=h,this._reverseStreams[h.id]=u,u=h}i.apply(this,[u])};let r=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},r.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},n.RTCPeerConnection.prototype.addTrack=function(u,h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(T=>T===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(T=>T.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let x=this._streams[h.id];if(x)x.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let T=new n.MediaStream([u]);this._streams[h.id]=T,this._reverseStreams[T.id]=h,this.addStream(T)}return this.getSenders().find(T=>T.track===u)};function s(c,u){let h=u.sdp;return Object.keys(c._reverseStreams||[]).forEach(f=>{let d=c._reverseStreams[f],x=c._streams[d.id];h=h.replace(new RegExp(x.id,"g"),d.id)}),new RTCSessionDescription({type:u.type,sdp:h})}function a(c,u){let h=u.sdp;return Object.keys(c._reverseStreams||[]).forEach(f=>{let d=c._reverseStreams[f],x=c._streams[d.id];h=h.replace(new RegExp(d.id,"g"),x.id)}),new RTCSessionDescription({type:u.type,sdp:h})}["createOffer","createAnswer"].forEach(function(c){let u=n.RTCPeerConnection.prototype[c],h={[c](){let f=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[x=>{let T=s(this,x);f[0].apply(null,[T])},x=>{f[1]&&f[1].apply(null,x)},arguments[2]]):u.apply(this,arguments).then(x=>s(this,x))}};n.RTCPeerConnection.prototype[c]=h[c]});let o=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};let l=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let c=l.get.apply(this);return c.type===""?c:s(this,c)}}),n.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(T=>u.track===T)&&(f=this._streams[d])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function yl(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]})}function Vh(n,e){e.version>102||ti(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var Ml={};io(Ml,{shimAddTransceiver:()=>$h,shimCreateAnswer:()=>Kh,shimCreateOffer:()=>Zh,shimGetDisplayMedia:()=>Mm,shimGetParameters:()=>Jh,shimGetStats:()=>Wh,shimGetUserMedia:()=>vl,shimOnTrack:()=>Gh,shimPeerConnection:()=>bl,shimRTCDataChannel:()=>Yh,shimReceiverGetStats:()=>jh,shimRemoveStream:()=>qh,shimSenderGetStats:()=>Xh});function vl(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(r,s,a){Ss("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(r).then(s,a)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let r=function(a,o,l){o in a&&!(l in a)&&(a[l]=a[o],delete a[o])},s=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),r(a.audio,"autoGainControl","mozAutoGainControl"),r(a.audio,"noiseSuppression","mozNoiseSuppression")),s(a)},i&&i.prototype.getSettings){let a=i.prototype.getSettings;i.prototype.getSettings=function(){let o=a.apply(this,arguments);return r(o,"mozAutoGainControl","autoGainControl"),r(o,"mozNoiseSuppression","noiseSuppression"),o}}if(i&&i.prototype.applyConstraints){let a=i.prototype.applyConstraints;i.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),r(o,"autoGainControl","mozAutoGainControl"),r(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function Mm(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let r=new DOMException("getDisplayMedia without video constraints is undefined");return r.name="NotFoundError",r.code=8,Promise.reject(r)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function Gh(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function bl(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]}))}function Wh(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[s,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[s||null]).then(l=>{if(e.version<53&&!a)try{l.forEach(c=>{c.type=t[c.type]||c.type})}catch(c){if(c.name!=="TypeError")throw c;l.forEach((u,h)=>{l.set(h,Object.assign({},u,{type:t[u.type]||u.type}))})}return l}).then(a,o)}}function Xh(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let r=e.apply(this,[]);return r.forEach(s=>s._pc=this),r});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let r=t.apply(this,arguments);return r._pc=this,r}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function jh(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i}),ti(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function qh(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){Ss("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function Yh(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function $h(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let r=arguments[1]&&arguments[1].sendEncodings;r===void 0&&(r=[]),r=[...r];let s=r.length>0;s&&r.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let a=t.apply(this,arguments);if(s){let{sender:o}=a,l=o.getParameters();(!("encodings"in l)||l.encodings.length===1&&Object.keys(l.encodings[0]).length===0)&&(l.encodings=r,o.sendEncodings=r,this.setParametersPromises.push(o.setParameters(l).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function Jh(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let r=t.apply(this,arguments);return"encodings"in r||(r.encodings=[].concat(this.sendEncodings||[{}])),r})}function Zh(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Kh(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Sl={};io(Sl,{shimAudioContext:()=>of,shimCallbacksAPI:()=>tf,shimConstraints:()=>Sm,shimCreateOfferLegacy:()=>af,shimGetUserMedia:()=>nf,shimLocalStreamsAPI:()=>Qh,shimRTCIceServerUrls:()=>rf,shimRemoteStreamsAPI:()=>ef,shimTrackEventTransceiver:()=>sf});function Qh(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(r=>e.call(this,r,i)),i.getVideoTracks().forEach(r=>e.call(this,r,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...r){return r&&r.forEach(s=>{this._localStreams?this._localStreams.includes(s)||this._localStreams.push(s):this._localStreams=[s]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let r=t.getTracks();this.getSenders().forEach(s=>{r.includes(s.track)&&this.removeTrack(s)})})}}function ef(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(r=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(r))return;this._remoteStreams.push(r);let s=new Event("addstream");s.stream=r,this.dispatchEvent(s)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(r){r.streams.forEach(s=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(s)>=0)return;i._remoteStreams.push(s);let a=new Event("addstream");a.stream=s,i.dispatchEvent(a)})}),e.apply(i,arguments)}}}function tf(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,r=e.setLocalDescription,s=e.setRemoteDescription,a=e.addIceCandidate;e.createOffer=function(c,u){let h=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[h]);return u?(f.then(c,u),Promise.resolve()):f},e.createAnswer=function(c,u){let h=arguments.length>=2?arguments[2]:arguments[0],f=i.apply(this,[h]);return u?(f.then(c,u),Promise.resolve()):f};let o=function(l,c,u){let h=r.apply(this,[l]);return u?(h.then(c,u),Promise.resolve()):h};e.setLocalDescription=o,o=function(l,c,u){let h=s.apply(this,[l]);return u?(h.then(c,u),Promise.resolve()):h},e.setRemoteDescription=o,o=function(l,c,u){let h=a.apply(this,[l]);return u?(h.then(c,u),Promise.resolve()):h},e.addIceCandidate=o}function nf(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=r=>i(Sm(r))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,r,s){e.mediaDevices.getUserMedia(i).then(r,s)}.bind(e))}function Sm(n){return n&&n.video!==void 0?Object.assign({},n,{video:Uh(n.video)}):n}function rf(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,r){if(i&&i.iceServers){let s=[];for(let a=0;a<i.iceServers.length;a++){let o=i.iceServers[a];o.urls===void 0&&o.url?(Ss("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,s.push(o)):s.push(i.iceServers[a])}i.iceServers=s}return new e(i,r)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function sf(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function af(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let r=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveAudio===!0&&!r&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let s=this.getTransceivers().find(a=>a.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveVideo===!0&&!s&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function of(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var uf={};io(uf,{removeExtmapAllowMixed:()=>Al,shimAddIceCandidateNullOrEmpty:()=>Fa,shimConnectionState:()=>El,shimMaxMessageSize:()=>Ua,shimParameterlessSetLocalDescription:()=>Oa,shimRTCIceCandidate:()=>La,shimRTCIceCandidateRelayProtocol:()=>Tl,shimSendThrowTypeError:()=>Na});var Ts=Kl(lf());function La(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let r=new e(i),s=Ts.default.parseCandidate(i.candidate);for(let a in s)a in r||Object.defineProperty(r,a,{value:s[a]});return r.toJSON=function(){return{candidate:r.candidate,sdpMid:r.sdpMid,sdpMLineIndex:r.sdpMLineIndex,usernameFragment:r.usernameFragment}},r}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,ti(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Tl(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||ti(n,"icecandidate",e=>{if(e.candidate){let t=Ts.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Ua(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(o){if(!o||!o.sdp)return!1;let l=Ts.default.splitSections(o.sdp);return l.shift(),l.some(c=>{let u=Ts.default.parseMLine(c);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},i=function(o){let l=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(l===null||l.length<2)return-1;let c=parseInt(l[1],10);return c!==c?-1:c},r=function(o){let l=65536;return e.browser==="firefox"&&(e.version<57?o===-1?l=16384:l=2147483637:e.version<60?l=e.version===57?65535:65536:l=2147483637),l},s=function(o,l){let c=65536;e.browser==="firefox"&&e.version===57&&(c=65535);let u=Ts.default.matchPrefix(o.sdp,"a=max-message-size:");return u.length>0?c=parseInt(u[0].substring(19),10):e.browser==="firefox"&&l!==-1&&(c=2147483637),c},a=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:l}=this.getConfiguration();l==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let l=i(arguments[0]),c=r(l),u=s(arguments[0],l),h;c===0&&u===0?h=Number.POSITIVE_INFINITY:c===0||u===0?h=Math.max(c,u):h=Math.min(c,u);let f={};Object.defineProperty(f,"maxMessageSize",{get(){return h}}),this._sctp=f}return a.apply(this,arguments)}}function Na(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(r,s){let a=r.send;r.send=function(){let l=arguments[0],c=l.length||l.size||l.byteLength;if(r.readyState==="open"&&s.sctp&&c>s.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+s.sctp.maxMessageSize+" bytes)");return a.apply(r,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let s=i.apply(this,arguments);return t(s,this),s},ti(n,"datachannel",r=>(t(r.channel,r.target),r))}function El(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=r=>{let s=r.target;if(s._lastConnectionState!==s.connectionState){s._lastConnectionState=s.connectionState;let a=new Event("connectionstatechange",r);s.dispatchEvent(a)}return r},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function Al(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(r){if(r&&r.sdp&&r.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let s=r.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&r instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:r.type,sdp:s}):r.sdp=s}return t.apply(this,arguments)}}function Fa(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Oa(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let r=arguments[0]||{};if(typeof r!="object"||r.type&&r.sdp)return t.apply(this,arguments);if(r={type:r.type,sdp:r.sdp},!r.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":r.type="offer";break;default:r.type="answer";break}return r.sdp||r.type!=="offer"&&r.type!=="answer"?t.apply(this,[r]):(r.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>t.apply(this,[a]))})}var xb=Kl(lf());function Tm({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=Da,i=xm(n),r={browserDetails:i,commonShim:uf,extractVersion:Ms,disableLog:_m,disableWarnings:ym,sdp:xb};switch(i.browser){case"chrome":if(!xl||!yl||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),r;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),r;t("adapter.js shimming chrome."),r.browserShim=xl,Fa(n,i),Oa(n,i),_l(n,i),Fh(n,i),yl(n,i),Oh(n,i),Hh(n,i),Bh(n,i),zh(n,i),Vh(n,i),La(n,i),Tl(n,i),El(n,i),Ua(n,i),Na(n,i),Al(n,i);break;case"firefox":if(!Ml||!bl||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),r;t("adapter.js shimming firefox."),r.browserShim=Ml,Fa(n,i),Oa(n,i),vl(n,i),bl(n,i),Wh(n,i),Gh(n,i),qh(n,i),Xh(n,i),jh(n,i),Yh(n,i),$h(n,i),Jh(n,i),Zh(n,i),Kh(n,i),La(n,i),El(n,i),Ua(n,i),Na(n,i);break;case"safari":if(!Sl||!e.shimSafari)return t("Safari shim is not included in this adapter release."),r;t("adapter.js shimming safari."),r.browserShim=Sl,Fa(n,i),Oa(n,i),rf(n,i),af(n,i),tf(n,i),Qh(n,i),ef(n,i),sf(n,i),nf(n,i),of(n,i),La(n,i),Tl(n,i),Ua(n,i),Na(n,i),Al(n,i);break;default:t("Unsupported browser!");break}return r}var vb=Tm({window:typeof window>"u"?void 0:window}),hf=vb;function yr(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var Cl=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,r=Math.ceil(i/this.chunkedMTU),s=0,a=0;for(;a<i;){let o=Math.min(i,a+this.chunkedMTU),l=e.slice(a,o),c={__peerData:this._dataCount,n:s,data:l,total:r};t.push(c),a=o,s++}return this._dataCount++,t}}};function bb(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n)t.set(r,i),i+=r.byteLength;return t}var ff=hf.default||hf,Ba=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return ff.browserDetails.browser}getVersion(){return ff.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=ff.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Mb=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),Am=()=>Math.random().toString(36).slice(2),Em={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},df=class extends Cl{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(r){r.target&&t(r.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Em,this.browser=Ba.getBrowser(),this.browserVersion=Ba.getVersion(),this.pack=Dh,this.unpack=kh,this.supports=(function(){let t={browser:Ba.isBrowserSupported(),webRTC:Ba.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(Em),t.audioVideo=!0;let r;try{r=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!r.ordered;try{r.binaryType="blob",t.binaryBlob=!Ba.isIOS}catch{}}catch{}finally{r&&r.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=Mb,this.randomToken=Am}},yn=new df,Sb="PeerJS: ";var pf=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[Sb,...t];for(let r in i)i[r]instanceof Error&&(i[r]="("+i[r].name+") "+i[r].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},Oe=new pf,bf={},Tb=Object.prototype.hasOwnProperty,fn="~";function Ha(){}Object.create&&(Ha.prototype=Object.create(null),new Ha().__proto__||(fn=!1));function Eb(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function wm(n,e,t,i,r){if(typeof t!="function")throw new TypeError("The listener must be a function");var s=new Eb(t,i||n,r),a=fn?fn+e:e;return n._events[a]?n._events[a].fn?n._events[a]=[n._events[a],s]:n._events[a].push(s):(n._events[a]=s,n._eventsCount++),n}function wl(n,e){--n._eventsCount===0?n._events=new Ha:delete n._events[e]}function cn(){this._events=new Ha,this._eventsCount=0}cn.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)Tb.call(t,i)&&e.push(fn?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};cn.prototype.listeners=function(e){var t=fn?fn+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var r=0,s=i.length,a=new Array(s);r<s;r++)a[r]=i[r].fn;return a};cn.prototype.listenerCount=function(e){var t=fn?fn+e:e,i=this._events[t];return i?i.fn?1:i.length:0};cn.prototype.emit=function(e,t,i,r,s,a){var o=fn?fn+e:e;if(!this._events[o])return!1;var l=this._events[o],c=arguments.length,u,h;if(l.fn){switch(l.once&&this.removeListener(e,l.fn,void 0,!0),c){case 1:return l.fn.call(l.context),!0;case 2:return l.fn.call(l.context,t),!0;case 3:return l.fn.call(l.context,t,i),!0;case 4:return l.fn.call(l.context,t,i,r),!0;case 5:return l.fn.call(l.context,t,i,r,s),!0;case 6:return l.fn.call(l.context,t,i,r,s,a),!0}for(h=1,u=new Array(c-1);h<c;h++)u[h-1]=arguments[h];l.fn.apply(l.context,u)}else{var f=l.length,d;for(h=0;h<f;h++)switch(l[h].once&&this.removeListener(e,l[h].fn,void 0,!0),c){case 1:l[h].fn.call(l[h].context);break;case 2:l[h].fn.call(l[h].context,t);break;case 3:l[h].fn.call(l[h].context,t,i);break;case 4:l[h].fn.call(l[h].context,t,i,r);break;default:if(!u)for(d=1,u=new Array(c-1);d<c;d++)u[d-1]=arguments[d];l[h].fn.apply(l[h].context,u)}}return!0};cn.prototype.on=function(e,t,i){return wm(this,e,t,i,!1)};cn.prototype.once=function(e,t,i){return wm(this,e,t,i,!0)};cn.prototype.removeListener=function(e,t,i,r){var s=fn?fn+e:e;if(!this._events[s])return this;if(!t)return wl(this,s),this;var a=this._events[s];if(a.fn)a.fn===t&&(!r||a.once)&&(!i||a.context===i)&&wl(this,s);else{for(var o=0,l=[],c=a.length;o<c;o++)(a[o].fn!==t||r&&!a[o].once||i&&a[o].context!==i)&&l.push(a[o]);l.length?this._events[s]=l.length===1?l[0]:l:wl(this,s)}return this};cn.prototype.removeAllListeners=function(e){var t;return e?(t=fn?fn+e:e,this._events[t]&&wl(this,t)):(this._events=new Ha,this._eventsCount=0),this};cn.prototype.off=cn.prototype.removeListener;cn.prototype.addListener=cn.prototype.on;cn.prefixed=fn;cn.EventEmitter=cn;bf=cn;var xr={};yr(xr,"ConnectionType",()=>Xi);yr(xr,"PeerErrorType",()=>zt);yr(xr,"BaseConnectionErrorType",()=>mf);yr(xr,"DataConnectionErrorType",()=>Mf);yr(xr,"SerializationType",()=>Ll);yr(xr,"SocketEventType",()=>Wi);yr(xr,"ServerMessageType",()=>on);var Xi=(function(n){return n.Data="data",n.Media="media",n})({}),zt=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),mf=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),Mf=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),Ll=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),Wi=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),on=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),Cm="1.5.5",gf=class extends bf.EventEmitter{constructor(e,t,i,r,s,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let o=e?"wss://":"ws://";this._baseUrl=o+t+":"+i+r+"peerjs?key="+s}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+Cm),this._disconnected=!1,this._socket.onmessage=r=>{let s;try{s=JSON.parse(r.data),Oe.log("Server message received:",s)}catch{Oe.log("Invalid server message",r.data);return}this.emit(Wi.Message,s)},this._socket.onclose=r=>{this._disconnected||(Oe.log("Socket closed.",r),this._cleanup(),this._disconnected=!0,this.emit(Wi.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Oe.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Oe.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:on.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Wi.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},Rl=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Xi.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,r={ordered:!!e.reliable},s=t.createDataChannel(i.label,r);i._initializeDataChannel(s),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Oe.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,r=this.connection.type,s=this.connection.provider;Oe.log("Listening for ICE candidates."),e.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(Oe.log(`Received ICE candidates for ${t}:`,a.candidate),s.socket.send({type:on.Candidate,payload:{candidate:a.candidate,type:r,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Oe.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(mf.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Oe.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(mf.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Oe.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Oe.log("Listening for data channel"),e.ondatachannel=a=>{Oe.log("Received data channel");let o=a.channel;s.getConnection(t,i)._initializeDataChannel(o)},Oe.log("Listening for remote stream"),e.ontrack=a=>{Oe.log("Received remote stream");let o=a.streams[0],l=s.getConnection(t,i);if(l.type===Xi.Media){let c=l;this._addStreamToMediaConnection(o,c)}}}cleanup(){Oe.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,r=this.connection.dataChannel;r&&(i=!!r.readyState&&r.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);Oe.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Oe.log("Set localDescription:",i,`for:${this.connection.peer}`);let r={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Xi.Data){let s=this.connection;r={...r,label:s.label,reliable:s.reliable,serialization:s.serialization}}t.socket.send({type:on.Offer,payload:r,dst:this.connection.peer})}catch(r){r!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(zt.WebRTC,r),Oe.log("Failed to setLocalDescription, ",r))}}catch(i){t.emitError(zt.WebRTC,i),Oe.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();Oe.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Oe.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:on.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(r){t.emitError(zt.WebRTC,r),Oe.log("Failed to setLocalDescription, ",r)}}catch(i){t.emitError(zt.WebRTC,i),Oe.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,r=this.connection.provider;Oe.log("Setting remote description",t);let s=this;try{await i.setRemoteDescription(t),Oe.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await s._makeAnswer()}catch(a){r.emitError(zt.WebRTC,a),Oe.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(e){Oe.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Oe.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(zt.WebRTC,t),Oe.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Oe.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Oe.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Oe.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},Pl=class extends bf.EventEmitter{emitError(e,t){Oe.error("Error:",t),this.emit("error",new _f(`${e}`,t))}},_f=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},Il=class extends Pl{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},kl=class n extends Il{static#e=this.ID_PREFIX="mc_";get type(){return Xi.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+yn.randomToken(),this._negotiator=new Rl(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Oe.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Oe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Oe.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case on.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case on.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Oe.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Oe.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let r of i)this.handleMessage(r);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},yf=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:r,path:s,key:a}=this._options,o=new URL(`${t}://${i}:${r}${s}${a}/${e}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",Cm),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Oe.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==yn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===yn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Oe.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},Dl=class n extends Il{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Xi.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+Am(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Rl(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Oe.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Oe.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Oe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Mf.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case on.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case on.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Oe.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},Va=class extends Dl{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Dl.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Oe.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},za=class extends Va{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new Cl,this.serialization=Ll.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=kh(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let r=bb(i.data);this._handleDataMessage({data:r})}}_send(e,t){let i=Dh(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Oe.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},xf=class extends Va{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Ll.None}},vf=class extends Va{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=yn.chunkedMTU){this.emitError(Mf.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=Ll.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var Ga=class n extends Pl{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:xf,json:vf,binary:za,"binary-utf8":za,default:za},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:yn.CLOUD_HOST,port:yn.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:yn.randomToken(),config:yn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==yn.CLOUD_HOST?this._options.secure=yn.isSecure():this._options.host==yn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Oe.setLogFunction(this._options.logFunction),Oe.logLevel=this._options.debug||0,this._api=new yf(t),this._socket=this._createServerConnection(),!yn.supports.audioVideo&&!yn.supports.data){this._delayedAbort(zt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!yn.validateId(i)){this._delayedAbort(zt.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(r=>this._initialize(r)).catch(r=>this._abort(zt.ServerError,r))}_createServerConnection(){let e=new gf(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Wi.Message,t=>{this._handleMessage(t)}),e.on(Wi.Error,t=>{this._abort(zt.SocketError,t)}),e.on(Wi.Disconnected,()=>{this.disconnected||(this.emitError(zt.Network,"Lost connection to server."),this.disconnect())}),e.on(Wi.Close,()=>{this.disconnected||this._abort(zt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,r=e.src;switch(t){case on.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case on.Error:this._abort(zt.ServerError,i.msg);break;case on.IdTaken:this._abort(zt.UnavailableID,`ID "${this.id}" is taken`);break;case on.InvalidKey:this._abort(zt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case on.Leave:Oe.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case on.Expire:this.emitError(zt.PeerUnavailable,`Could not connect to peer ${r}`);break;case on.Offer:{let s=i.connectionId,a=this.getConnection(r,s);if(a&&(a.close(),Oe.warn(`Offer received for existing Connection ID:${s}`)),i.type===Xi.Media){let l=new kl(r,this,{connectionId:s,_payload:i,metadata:i.metadata});a=l,this._addConnection(r,a),this.emit("call",l)}else if(i.type===Xi.Data){let l=new this._serializers[i.serialization](r,this,{connectionId:s,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});a=l,this._addConnection(r,a),this.emit("connection",l)}else{Oe.warn(`Received malformed connection type:${i.type}`);return}let o=this._getMessages(s);for(let l of o)a.handleMessage(l);break}default:{if(!i){Oe.warn(`You received a malformed message from ${r} of type ${t}`);return}let s=i.connectionId,a=this.getConnection(r,s);a&&a.peerConnection?a.handleMessage(e):s?this._storeMessage(s,e):Oe.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Oe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(zt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Oe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(zt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Oe.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let r=new kl(e,this,{...i,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){Oe.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let r of i)if(r.connectionId===t)return r;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Oe.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Oe.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;Oe.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Oe.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Oe.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(zt.ServerError,t))}};var Rm="jarak-hf1-",Pm="ABCDEFGHJKMNPQRSTUVWXYZ23456789",Im=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),n=>Pm[n%Pm.length]).join(""),Sf=n=>n.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6);function km({kode:n,tuan:e,aku:t,pesan:i,status:r}){let s,a=null,o="",l=0,c=!1,u=0,h=0,f="",d=0,x=y=>{clearTimeout(u),c||(u=window.setTimeout(A,y))},T=y=>{y.on("data",v=>{if(!(!v||typeof v!="object")){if(v.k==="penuh"&&!e){r("penuh");return}if(v.k==="halo"&&e&&y!==a){if(a?.open&&o!==v.id&&performance.now()-l<5e3){y.send({k:"penuh"}),setTimeout(()=>y.close(),500);return}let R=a;a=y,o=String(v.id),l=performance.now(),R?.close(),r("sambung"),y.send({k:"halo"}),i({k:"halo"}),p();return}if(y===a){if(l=performance.now(),v.k==="halo"){r("sambung"),p(),i(v);return}if(v.k==="ping"){y.send({k:"pong",t:v.t});return}if(v.k==="pong"){h=Math.round(performance.now()-v.t);return}i(v)}}}),y.on("close",()=>{y===a&&_()}),y.on("error",()=>{y===a&&_()})},_=()=>{let y=a;a=null,l=0;try{y?.close()}catch{}c||(r("putus"),e||x(1200))},p=()=>setTimeout(async()=>{try{let y=await a?.peerConnection?.getStats(),v=[];y?.forEach(g=>v.push(g));let R=v.find(g=>g.type==="candidate-pair"&&g.nominated&&g.state==="succeeded"),E=v.find(g=>g.id===R?.localCandidateId),m=v.find(g=>g.id===R?.remoteCandidateId);f=R?E?.candidateType==="relay"||m?.candidateType==="relay"?"perantara":"langsung":""}catch{}},1500),M=()=>{d=performance.now();let y=a=s.connect(Rm+n,{reliable:!0,serialization:"json"});y.on("open",()=>y.send({k:"halo",id:t})),T(y)};function A(){if(c)return;if(s&&!s.destroyed&&!s.disconnected&&s.open){e||(r("nyari"),M());return}s?.destroy(),r("nyari");let y=s=e?new Ga(Rm+n,{debug:0}):new Ga({debug:0});y.on("open",()=>{y===s&&(e?r(a?"sambung":"siap"):M())}),y.on("connection",T),y.on("disconnected",()=>{!c&&!y.destroyed&&setTimeout(()=>{y===s&&!y.destroyed&&y.disconnected&&y.reconnect()},1500)}),y.on("error",v=>{y===s&&(v.type==="peer-unavailable"?(a=null,r("takada"),x(2500)):v.type==="unavailable-id"?(y.destroy(),x(2500)):a?.open||(r("gangguan"),y.destroy(),x(3e3)))})}A();let b=window.setInterval(()=>{a?.open&&l?performance.now()-l>7e3?_():a.send({k:"ping",t:performance.now()}):!e&&a&&!a.open&&performance.now()-d>14e3&&(r("gangguan"),_())},1500);return{kirim:y=>{a?.open&&l&&(y.k!=="p"&&y.k!=="s"||(a.dataChannel?.bufferedAmount??0)<2e4)&&a.send(y)},ada:()=>!!a?.open&&l>0,info:()=>({ping:h,jenis:f}),tutup(){c=!0,clearInterval(b),clearTimeout(u),s?.destroy()}}}function Dm(){let n=null,e,t,i,r=!1,s=0,a=()=>{if(n){n.resume();return}n=new AudioContext,e=n.createGain(),e.gain.value=r?0:.6;let c=n.createDynamicsCompressor();e.connect(c).connect(n.destination),t=n.createBuffer(1,n.sampleRate,n.sampleRate);let u=t.getChannelData(0);for(let x=0;x<u.length;x++)u[x]=Math.random()*2-1;let h=n.createBufferSource();h.buffer=t,h.loop=!0;let f=n.createBiquadFilter();f.type="bandpass",f.frequency.value=620,f.Q.value=.7,i=n.createGain(),i.gain.value=0,h.connect(f).connect(i).connect(e),h.start();let d=[[57,64,69,72],[53,60,65,69],[48,55,64,67],[55,62,67,71]];setInterval(()=>{if(!n||n.state!=="running"||document.hidden)return;let x=d[(s>>3)%4],T=s%8;T===0&&o("sine",x[0]-12,.1,2.6),[0,2,3,5,6].includes(T)&&o("triangle",x[[0,1,2,3,2,1,3,2][T]]+12,.035,.9),s++},330)},o=(c,u,h,f,d=0,x)=>{if(!n)return;let T=n.currentTime+d,_=n.createOscillator(),p=n.createGain(),M=A=>440*2**((A-69)/12);_.type=c,_.frequency.setValueAtTime(M(u),T),x&&_.frequency.exponentialRampToValueAtTime(M(x),T+f),p.gain.setValueAtTime(1e-4,T),p.gain.exponentialRampToValueAtTime(h,T+.008),p.gain.exponentialRampToValueAtTime(1e-4,T+f),_.connect(p).connect(e),_.start(T),_.stop(T+f+.05)},l=(c,u,h)=>{if(!n)return;let f=n.currentTime,d=n.createBufferSource(),x=n.createBiquadFilter(),T=n.createGain();d.buffer=t,x.type="bandpass",x.frequency.value=c,T.gain.setValueAtTime(u,f),T.gain.exponentialRampToValueAtTime(1e-4,f+h),d.connect(x).connect(T).connect(e),d.start(f,Math.random()*.5),d.stop(f+h)};return{mulai:a,bisukan(c){r=c,n&&e.gain.setTargetAtTime(c?0:.6,n.currentTime,.03)},tap(){o("sine",76,.12,.09)},langkah(){l(300+Math.random()*200,.1,.06)},tolak(){o("triangle",52,.2,.13),o("triangle",49,.2,.16,.1)},kait(){l(2600,.5,.12),o("triangle",90,.12,.25,.05)},kipas(){l(620,.5,.13),l(900,.55,.2)},lontar(){o("sine",40,.6,.25,0,64),l(400,.7,.14)},kubus(){o("square",60,.06,.05),l(1200,.4,.05),o("triangle",84,.12,.2,.05)},tuas(){o("square",45,.15,.08),l(500,.7,.12)},papan(c){o("triangle",60+c*2,.16,.16),l(420,.4,.07)},nada(c){o("triangle",[64,67,71,76][c],.32,.6),o("sine",[76,79,83,88][c],.1,.5)},maju(){[76,81,88].forEach((c,u)=>o("triangle",c,.2,.3,u*.07))},naik(){o("sine",48,.3,1.9,0,72),l(900,.35,1.6)},darat(){o("sine",48,.4,.2,0,36),l(300,.6,.15)},luncur(){l(3200,.3,.4)},beres(){[72,76,79,84].forEach((c,u)=>o("triangle",c,.2,.5,u*.09))},menang(){[60,64,67,72,76,79,84,88].forEach((c,u)=>{o("triangle",c,.2,.9,u*.1),o("sine",c+12,.08,1.1,u*.1)}),l(3e3,.4,.6)},pesan(){o("sine",79,.16,.1),o("sine",84,.16,.16,.08)},masuk(){[67,74,79].forEach((c,u)=>o("sine",c,.2,.35,u*.1))},angin(c){n&&i.gain.setTargetAtTime(c,n.currentTime,.12)}}}var pt=n=>document.getElementById(n),Ab=new URLSearchParams(location.search).has("uji"),eo=matchMedia("(pointer:coarse)").matches,Df={fael:"Fael",acha:"Acha"},Dt=Dm(),ai=new cl({antialias:!0,powerPreference:"high-performance"});ai.shadowMap.enabled=!0;ai.shadowMap.type=fc;var Wa=Math.min(devicePixelRatio,eo?1.75:1.5);ai.setPixelRatio(Wa);document.body.prepend(ai.domElement);var Er=ai.domElement,Wn=new Qs,Bl=new Ks("#d9809a",32,62);Wn.fog=Bl;var Wl=new ct(new $n(2,2),new un({depthTest:!1,depthWrite:!1,fog:!1,uniforms:{a:{value:new Ze},b:{value:new Ze},c:{value:new Ze}},vertexShader:"varying float y; void main(){ y=position.y*.5+.5; gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:`uniform vec3 a,b,c; varying float y; void main(){ vec3 w=y>.5?mix(b,a,(y-.5)*2.):mix(c,b,y*2.); gl_FragColor=vec4(w,1.); 
#include <colorspace_fragment>
 }`}));Wl.frustumCulled=!1;Wl.renderOrder=-10;Wn.add(Wl);var Xa=new ga("#fff","#888",1.9),si=new ya("#fff",2.5);si.position.set(-7,15,7);si.castShadow=!0;si.shadow.mapSize.setScalar(eo?1024:2048);Object.assign(si.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:36});si.shadow.bias=-6e-4;si.shadow.normalBias=.04;Wn.add(Xa,si);var Vm=new rn({transparent:!0,opacity:.85}),Lf=new Zr(new yi(1,2),Vm,70);{let n=new dt;for(let e=0;e<70;e++){let t=Math.floor(e/5),i=s=>{let a=Math.sin(t*91.7+s*47.3)*9871.3;return a-Math.floor(a)},r=.7+e*37%10/9;n.compose(me((i(1)-.5)*34+e%5*1.1,-11-i(2)*5,(i(3)-.5)*30-4),new Jt,me(r*1.5,r*.5,r)),Lf.setMatrixAt(e,n)}}Wn.add(Lf);var ri=new $t(26,1,1,120),Rf=.13,Tf=.98,Sr=1,zl=me(),Gm=me(),Hl=30;function Uf(){let n=innerWidth,e=innerHeight,t=n<e,i=wr!=="main",r=i?t?{l:6,r:6,t:148,b:e*.44}:n>900?{l:n*.36,r:20,t:20,b:20}:{l:10,r:n*.5,t:10,b:10}:{l:5,r:5,t:t?62:14,b:t?74:16},s=me(Math.sin(Rf)*Math.cos(Tf),Math.sin(Tf),Math.cos(Rf)*Math.cos(Tf)),a=me(0,0,0),o=30,l=new $t(ri.fov,n/e,1,200),c=[-3.55,3.55].flatMap(u=>[[-6.5,1+Nt*Math.max(...Tt(pe).peta.map(h=>Math.max(...[...h].map(f=>+f||0))))],[6.5,-.6],[6.5,.8]].map(([h,f])=>me(u,f,h)));for(let u=0;u<14;u++){l.position.copy(a).addScaledVector(s,o),l.lookAt(a),l.updateMatrixWorld();let h=9,f=-9,d=9,x=-9;c.forEach(R=>{let E=R.clone().project(l);h=Math.min(h,E.x),f=Math.max(f,E.x),d=Math.min(d,E.y),x=Math.max(x,E.y)});let T=-1+2*r.l/n,_=1-2*r.r/n,p=-1+2*r.b/e,M=1-2*r.t/e,A=Math.max((f-h)/(_-T),(x-d)/(M-p)),b=o*Math.tan(ri.fov*Math.PI/360),y=me(1,0,0).applyQuaternion(l.quaternion),v=me(0,1,0).applyQuaternion(l.quaternion);a.addScaledVector(y,((h+f)/2-(T+_)/2*A)*b*n/e).addScaledVector(v,((d+x)/2-(p+M)/2*A)*b),o*=A}zl.copy(a),Hl=o,Gm.copy(s)}var wr="lobi",Wm=()=>{ai.setSize(innerWidth,innerHeight),ri.aspect=innerWidth/innerHeight,ri.updateProjectionMatrix(),Uf()};addEventListener("resize",Wm);var Lm=n=>{let e=document.createElement("div");e.className="gel "+n,pt("hud").append(e);let t=gr[n];return{x:bt(t.c),y:0,z:ht(t.r),h:Math.PI,jx:bt(t.c),jz:ht(t.r),tc:t.c,tr:t.r,jarak:0,laju:0,sapaT:0,aksiT:0,aksiKe:me(),geleng:0,gel:e,gelT:0,alas:0,petakK:"",sel:0,naikY:0,terbang:null}},lt={fael:Lm("fael"),acha:Lm("acha")},vr=tm(),$a=nm();vr.root.scale.setScalar(.92);$a.root.scale.setScalar(.95);Wn.add(vr.root,$a.root);var ot="fael",pe=vs(1),Ei=structuredClone(pe),Ct=Ch(pe),As=null,_t=null;Wn.add(Ct.grup);var ja=new ct(new An(.02,.02,1,6),new rn({color:"#2a2036"}));Wn.add(ja);var Xl=200,Ar=new Zr(new $n(1,1),new rn({side:Xt,transparent:!0,opacity:.92,depthWrite:!1}),Xl),Xm=Array.from({length:Xl},()=>({p:me(),v:me(),u:0,l:1,s:0,w:1,g:0})),Ul=0;Ar.frustumCulled=!1;Wn.add(Ar);var Ja=(n,e,t,i,r,s=1,a=0)=>{let o=Xm[Ul];o.p.copy(n),o.v.copy(e),o.u=o.l=t,o.s=i,o.w=s,o.g=a,Ar.setColorAt(Ul,new Ze(r)),Ar.instanceColor.needsUpdate=!0,Ul=(Ul+1)%Xl};for(let n=0;n<Xl;n++)Ar.setColorAt(n,new Ze("#fff"));var ws=new ct(new fa(.24,.32,28),new rn({color:"#fff",transparent:!0,depthWrite:!1}));ws.rotation.x=-Math.PI/2;Wn.add(ws);var qa=9,qt=!0,jl="",Gt=null,Vl="nyari",Gn=!1,wt=[],jm=3.6,Vn=null,br=!1,Mr=0,Nf="",wb=sessionStorage.idku??=Math.random().toString(36).slice(2),Ff="jarak-v3",Ka=sessionStorage.suratKu??null,jt=n=>({c:Math.round(n.x)+3,r:Math.round(n.z)+6}),Of=n=>({c:Math.round(n.jx)+3,r:Math.round(n.jz)+6}),ql=()=>{if(!(!Gt||!Gn))try{let n=jt(lt[ot]);sessionStorage[Ff]=JSON.stringify({kode:jl,tuan:qt,aku:ot,s:pe,q:n}),qt&&(localStorage.jarakLantai=String(pe.n))}catch{}};addEventListener("pagehide",ql);var Pf=n=>{let e=pt("toast");e.textContent=n,e.classList.add("ada"),clearTimeout(e.w),e.w=setTimeout(()=>e.classList.remove("ada"),2400)},xn=(n,e)=>{let t=pt(n);t.textContent!==e&&(t.textContent=e)};function Bf(n){wr=n,document.body.dataset.layar=n,Uf()}var ni=n=>typeof n=="number"&&Number.isFinite(n);function Tr(n,e){let t=lt[n];t.x=t.jx=bt(e.c),t.z=t.jz=ht(e.r),t.tc=e.c,t.tr=e.r,t.h=Math.PI,t.sel=0,t.petakK="",t.terbang=null,n===ot&&(Cs=null,br=!1,wt=[],Vn=null)}function zf(n){if(Ct.n===pe.n&&Ct.benih===pe.benih)return;let e=Ct;Ct=Ch(pe),Wn.add(Ct.grup),As?.buang(),As=null,Mr=0,pt("tamat").classList.remove("ada"),wt=[],Vn=null,xn("nomor",`Lantai ${pe.n}`),n?(As=e,_t={t:0,dari:{fael:me(lt.fael.x,lt.fael.y,lt.fael.z),acha:me(lt.acha.x,lt.acha.y,lt.acha.z)}},Ct.grup.position.y=17,Dt.naik()):(e.buang(),_t=null,Ct.grup.position.y=0),Tr("fael",gr.fael),Tr("acha",gr.acha),n&&pe.n%10===1&&(Ka=null,Nf="",sessionStorage.removeItem("suratKu"),qm()),Uf()}var qm=()=>{pt("isiSurat").value="",xn("bukaDi",`Baru kebuka di lantai ${Math.ceil(pe.n/10)*10}.`),pt("suratku").classList.add("ada")};function Rs(){if(Ei.n===pe.n&&Ei.benih===pe.benih){pe.selesai&&!Ei.selesai&&(Dt.menang(),Mr=.001,wt=[],pe.n%10===0&&Gt?.kirim({k:"surat",t:Ka??""}));for(let n of Tt(pe).gerak){let e=pe.d.g[n.id],t=Ei.d.g[n.id];e!==t&&((n.bareng?e>=1:n.jenis==="pintu"&&e>=1&&Tt(pe).cahaya)?Dt.beres():["pintu","lift","rakit","jembatan","putar"].includes(n.jenis)&&!n.bareng&&Dt.papan(4))}}else wr==="main"&&zf(pe.n!==Ei.n&&Gn);Ei=structuredClone(pe)}function Ym(n,e,t){Ct.denyut(e.i),t==="salah"?(Dt.tolak(),lt[n].geleng=.5):t==="maju"?Dt.maju():Dt.kubus();let i=!Tt(pe).alat[e.i].ke.includes(",")&&Gi(pe,Tt(pe).alat[e.i].ke);if(i&&i.jenis==="lontar"&&t==="maju"){let r=Dn(n),s=lt[r];s.terbang={t:0,dari:me(s.x,s.y,s.z),ke:{c:i.ke[0],r:i.ke[1]}},r===ot&&(wt=[],Vn=null),Dt.lontar()}}var Cs=null,Qa=()=>Tt(pe).gerak.some(n=>n.jenis==="rakit"&&pe.d.v[n.id]!==pe.d.g[n.id]);function Hf(n,e,t,i=0){if(Qa()&&i<12){let o=pe.n;setTimeout(()=>{pe.n===o&&Hf(n,e,t,i+1)},60);return}let r=Dn(n),s={[n]:t,[r]:r===ot?jt(lt[r]):Of(lt[r])},a=lm(pe,n,s,e);a&&(Ym(n,e,a),Gt?.kirim({k:"hasil",p:n,e,h:a}),Gt?.kirim({k:"s",s:pe}),Rs())}function Cb(n){let e=Dn(ot),t=lt[e];if(n.k==="halo"){qt&&Gt.kirim({k:"mulai",peran:e,s:pe});return}if(n.k==="mulai"&&!qt&&(n.peran==="fael"||n.peran==="acha")){ot=n.peran,pe=n.s;let i=ii?.kode===jl&&ii.s.n===pe.n&&ii.s.benih===pe.benih&&ii.aku===ot;Ei=structuredClone(pe);let r=Gn;zf(!1),i&&!r&&Tr(ot,ii.q),Jm();return}if(n.k==="p"&&ni(n.x)&&ni(n.z)&&ni(n.h)&&ni(n.c)&&ni(n.r)){if(n.n!==pe.n)return;!_t&&Math.hypot(n.x-t.x,n.z-t.z)>8&&(t.x=n.x,t.z=n.z),t.jx=n.x,t.jz=n.z,t.tc=n.c,t.tr=n.r,t.laju<.3&&(t.h=n.h);return}if(n.k==="s"&&!qt&&n.s){pe=n.s,Rs();return}if(n.k==="aksi"&&qt&&n.e&&n.n===pe.n){n.o&&ni(n.o.c)&&ni(n.o.r)&&Hf(e,{n:"alat",i:n.e.i},{c:n.o.c,r:n.o.r});return}if(n.k==="hasil"&&!qt&&n.e&&(n.p==="fael"||n.p==="acha")){Ym(n.p,n.e,n.h);return}if(n.k==="lagak"&&ni(n.x)&&ni(n.y)&&ni(n.z)){o0(e,me(n.x,n.y,n.z));return}if(n.k==="kata"&&typeof n.t=="string"){n0(e,n.t.slice(0,80));return}if(n.k==="surat"&&typeof n.t=="string"){Nf=n.t.slice(0,300);return}n.k==="ulang"&&qt&&$m(),n.k==="lanjut"&&qt&&pe.selesai&&Vf()}var Yl=()=>Gt?.kirim({k:"s",s:pe});function $m(){pe.selesai||_t||(pe=vs(pe.n),Rs(),Yl())}function Vf(){let n=pe.n>=20?1:pe.n+1;pe=vs(n),Rs(),Yl(),ql()}function Jm(){Gn||(Dt.masuk(),Ka===null&&qm(),xn("untuk",Df[Dn(ot)])),Gn=!0,document.body.dataset.aku=ot,xn("nomor",`Lantai ${pe.n}`),Bf("main")}var Zm={siap:"Nunggu pasanganmu masuk\u2026",nyari:"Nyambungin\u2026",sambung:"Tersambung!",putus:"Putus. Nyambungin lagi\u2026",takada:"Room-nya belum ketemu. Dicoba terus\u2026",penuh:"Room ini udah berdua.",gangguan:"Jaringannya susah ditembus. Dicoba lagi\u2026"};function Rb(n){Vl=n,xn("st",Zm[n]),n==="sambung"&&qt&&Jm()}var ii=null;try{ii=JSON.parse(sessionStorage[Ff]??"null")}catch{}function Gl(n,e,t){jl=n,qt=e,ot=t,Gn=!1,history.replaceState(null,"",location.pathname+location.search+"#"+n),Bf("tunggu"),zf(!1);let i=location.origin==="null"?location.href:`${location.origin}${location.pathname}#${n}`;if(xn("kode",n),pt("undang").hidden=pt("salin").hidden=!e,xn("judulTunggu",e?`Kamu jadi ${Df[t]}`:"Masuk room"),e){let r=(0,Hm.default)(0,"M");r.addData(i),r.make(),pt("qr").innerHTML=r.createSvgTag({cellSize:4,margin:2,scalable:!0})}pt("salin").onclick=async()=>{try{eo&&navigator.share?await navigator.share({text:`Main JARAK bareng yuk: ${i}`}):(await navigator.clipboard.writeText(i),Pf("Link disalin"))}catch{let r=document.createElement("textarea");r.value=i,document.body.append(r),r.select(),document.execCommand("copy"),r.remove(),Pf("Link disalin")}},Gt=km({kode:n,tuan:e,aku:wb,pesan:Cb,status:Rb})}function Pb(){ql(),Gt?.tutup(),Gt=null,sessionStorage.removeItem(Ff),sessionStorage.removeItem("suratKu"),history.replaceState(null,"",location.pathname+location.search),location.reload()}var Km="fael";document.querySelectorAll("[data-pilih]").forEach(n=>n.onclick=()=>{Km=n.dataset.pilih,document.querySelectorAll("[data-pilih]").forEach(e=>e.setAttribute("aria-pressed",String(e===n))),Dt.mulai(),Dt.tap()});var Qm=n=>{Dt.mulai(),pe=vs(n),Ei=structuredClone(pe),Gl(Im(),!0,Km)};pt("buat").onclick=()=>Qm(1);{let n=Math.min(20,Math.max(1,Math.floor(+localStorage.jarakLantai)||1));pt("terus").hidden=n<2,xn("terus",`Lanjut dari lantai ${n}`),pt("terus").onclick=()=>Qm(n)}pt("gabung").onsubmit=n=>{n.preventDefault(),Dt.mulai();let e=Sf(pt("isi").value);if(e.length!==6){Pf("Kodenya 6 huruf/angka");return}ii=null,Gl(e,!1,"acha")};document.querySelectorAll(".keluar").forEach(n=>n.onclick=Pb);pt("titik").onclick=()=>{let n=pt("menu").classList.toggle("buka");pt("titik").setAttribute("aria-expanded",String(n))};pt("ulang").onclick=()=>{pt("menu").classList.remove("buka"),qt?$m():Gt?.kirim({k:"ulang"})};pt("lanjut").onclick=()=>{qt?pe.selesai&&Vf():Gt?.kirim({k:"lanjut"})};var Za=localStorage.jarakBisu==="1",e0=()=>{Dt.bisukan(Za),xn("bisu",Za?"Nyalain suara":"Matiin suara")};pt("bisu").onclick=()=>{Za=!Za,localStorage.jarakBisu=Za?"1":"0",e0()};e0();var t0=n=>{n0(ot,n),Gt?.kirim({k:"kata",t:n})};["Sekarang!","Tunggu","Bukan","Kangen"].forEach(n=>{let e=document.createElement("button");e.textContent=n,e.onclick=()=>t0(n),pt("kata").append(e)});pt("ketik").onsubmit=n=>{n.preventDefault();let e=pt("isiKata"),t=e.value.trim();t&&t0(t),e.value="",eo&&e.blur()};pt("formSurat").onsubmit=n=>{n.preventDefault(),Ka=pt("isiSurat").value.trim().slice(0,300),sessionStorage.suratKu=Ka,pt("suratku").classList.remove("ada")};function n0(n,e){let t=lt[n];if(t.gel.textContent=e,t.gelT=2.4+e.length*.06,t.sapaT=1.2,Dt.pesan(),/kangen|sayang|love/i.test(e))for(let i=0;i<10;i++)Ja(me(t.x,1.5,t.z),me((Math.random()-.5)*1.6,1+Math.random(),(Math.random()-.5)*1.6),1.2,.13,"#ff7fa4")}{let n=Sf(location.hash.slice(1));if(addEventListener("pointerdown",()=>Dt.mulai()),Wm(),ii?.kode&&ii.kode===n){let e=ii;e.tuan&&(pe=e.s,Ei=structuredClone(pe)),Gl(e.kode,e.tuan,e.aku),e.tuan&&(Tr(e.aku,e.q),Gn=!0)}else n.length===6?Gl(n,!1,"acha"):Bf("lobi")}var Um=new xa,Ai=new Map,i0=0,r0=!1,s0=(n,e)=>(Um.setFromCamera(new ve(n/innerWidth*2-1,1-e/innerHeight*2),ri),Um.ray);function a0(n,e){let t=s0(n,e),i=null,r=1;for(let s of Ct.benda){if(s.p&&s.p!==ot)continue;let a=t.distanceToPoint(s.at)/s.r;a<r&&(r=a,i=s)}return i}function Ib(n,e){let{origin:t,direction:i}=s0(n,e),r=null;for(let s of[2,1,.75,.5,.25,0]){let a=(s*Nt-t.y)/i.y,o=t.x+i.x*a,l=t.z+i.z*a,c=Math.round(o)+3,u=Math.round(l)+6;if(s===0&&Math.abs(o)<4.6&&(r={c:Math.max(0,Math.min(6,c)),r:Math.max(0,Math.min(12,u))}),c<0||c>6||u<0||u>12)continue;let h=Ct.alas(pe,c,u);if(h!==null&&Math.abs(h-s*Nt)<.14)return{c,r:u}}return r}function o0(n,e){let t=lt[n];t.aksiT=.42,t.aksiKe.copy(e),t.h=Math.atan2(e.x-t.x,e.z-t.z);let i=t.y;if(n==="fael")Dt.kait();else{Dt.kipas();let r=e.clone().sub(me(t.x,i+.7,t.z)).normalize();for(let s=0;s<7;s++)Ja(me(t.x,i+.6+Math.random()*.6,t.z).addScaledVector(r,.5),r.clone().multiplyScalar(5).add(me((Math.random()-.5)*.8,.2,(Math.random()-.5)*.8)),.35,.05,"#ffffff",7)}}var kb=()=>{lt[ot].geleng=.4,Dt.tolak()};function c0(n){let e=lt[ot],t=Tt(pe).alat[n.i],i=Ct.benda.find(s=>s.kej.i===n.i),r=jt(e);pl(pe,t,r)?.length===0&&(e.h=Math.atan2(i.at.x-e.x,i.at.z-e.z),(t.jenis==="cincin"||t.jenis==="kipas")&&(o0(ot,i.at),Gt?.kirim({k:"lagak",x:i.at.x,y:i.at.y,z:i.at.z})),qt?Hf(ot,n,r):Gt?.kirim({k:"aksi",e:n,n:pe.n,o:r}))}function Db(n,e){if(wr!=="main"||pe.selesai||_t||lt[ot].terbang)return;let t=a0(n,e);if(Dt.tap(),Vn=null,Cs=null,jm=3.6,t&&Qa()&&(br||Tt(pe).alat[t.kej.i].ikut)){Vn=t.kej;return}if(t){let r=pl(pe,Tt(pe).alat[t.kej.i],jt(lt[ot]));if(!r){wt=[];let s=lt[ot];s.h=Math.atan2(t.at.x-s.x,t.at.z-s.z),kb();return}wt=r,r.length?(Vn=t.kej,Ef(r.at(-1))):c0(t.kej);return}let i=Ib(n,e);if(i){if(br&&Qa()){Cs=i,Ef(i);return}wt=dl(pe,jt(lt[ot]),i),wt.length&&Ef(wt.at(-1))}}function Ef(n){ws.position.set(bt(n.c),(Ct.alas(pe,n.c,n.r)??0)+.05,ht(n.r)),qa=0}Er.addEventListener("pointerdown",n=>{if(document.activeElement?.blur?.(),pt("menu").classList.remove("buka"),Ai.set(n.pointerId,{x:n.clientX,y:n.clientY}),r0=Ai.size>1,Ai.size===2){let[e,t]=[...Ai.values()];i0=Math.hypot(e.x-t.x,e.y-t.y)*Sr}});Er.addEventListener("pointermove",n=>{if(Ai.has(n.pointerId)&&Ai.set(n.pointerId,{x:n.clientX,y:n.clientY}),Ai.size===2){let[e,t]=[...Ai.values()];Sr=Math.min(1.3,Math.max(.55,i0/Math.max(20,Math.hypot(e.x-t.x,e.y-t.y))))}else eo||(Er.style.cursor=wr==="main"&&a0(n.clientX,n.clientY)?"pointer":"default")});var l0=n=>{Ai.delete(n.pointerId)&&!r0&&n.type==="pointerup"&&Db(n.clientX,n.clientY)};Er.addEventListener("pointerup",l0);Er.addEventListener("pointercancel",l0);Er.addEventListener("wheel",n=>{n.preventDefault(),Sr=Math.min(1.3,Math.max(.55,Sr*Math.exp(n.deltaY*.001)))},{passive:!1});Er.addEventListener("contextmenu",n=>n.preventDefault());var Nm=performance.now(),Af=0;setInterval(()=>{let n=performance.now(),e=Math.min(1.2,(n-Nm)/1e3);if(Nm=n,!Gt)return;let t=Gt.ada(),i=Dn(ot);if(Af++,qt&&Gn){let r={[ot]:jt(lt[ot]),[i]:t?Of(lt[i]):null};if(!_t&&t)for(let s=e;s>0;s-=.05)um(pe,r,Math.min(s,.05));Rs(),pe.selesai&&pe.n%10&&Mr>1.7&&Vf()}else!qt&&Gn&&(pe.t+=e,_t||Ah(pe,e));if(t&&Gn){let r=lt[ot],s=o=>Math.round(o*1e3)/1e3,a=wt.at(-1)??jt(r);Gt.kirim({k:"p",n:pe.n,x:s(r.x),z:s(r.z),h:s(r.h),c:a.c,r:a.r}),qt&&Af%3===0&&Yl()}if(Af%20===0){ql();let r=Gt.info();xn("sinyal",t?`${r.ping} ms${r.jenis?" \xB7 "+r.jenis:""}`:Zm[Vl==="sambung"?"putus":Vl]),pt("sinyal").classList.toggle("jelek",!t||r.ping>300)}},50);var Nl=(n,e,t)=>{let i=(e-n)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),n+i*t},Fl=0,Fm=performance.now(),Ti=0,Ol=0,Om=0,Bm=!0,wf=new dt,Cf=new Jt,Es=new Ze,Lb=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)},If=n=>{let e=n.clone().project(ri);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight}},zm=me(),Ya=me(),ji=34,Ub=(n,e)=>["fael","acha"].some(t=>{let i=jt(lt[t]);return i.c===n&&i.r===e});function u0(){requestAnimationFrame(u0);let n=performance.now(),e=(n-Fm)/1e3,t=Math.min(.05,e);Fm=n,Ti+=t,!document.hidden&&e<.5&&(Ol=Ol*.97+(e>.03?.03:0),Ol>.8&&Wa>.8&&(Wa=Math.max(.8,Wa-.25),ai.setPixelRatio(Wa),Ol=0));let i=lt[ot],r=lt[Dn(ot)],s=ka[(pe.n-1)%ka.length],a=Bm?1:1-Math.exp(-t*2.2);Bm=!1;let o=Wl.material.uniforms;["a","b","c"].forEach((w,P)=>o[w].value.lerp(Es.set(s.langit[P]),a)),Bl.color.lerp(Es.set(s.langit[1]),a),si.color.lerp(Es.set(s.surya),a),si.intensity+=(s.terang-si.intensity)*a,Xa.color.lerp(Es.set(s.amb[0]),a),Xa.groundColor.lerp(Es.set(s.amb[1]),a),Xa.intensity+=(s.amb[2]-Xa.intensity)*a,Vm.color.lerp(Es.set(s.awan),a);let l=0,c=0;if(_t){let w=Math.min(.1,e);_t.t+=w/2.3;let P=Lb(_t.t);Ct.grup.position.y=17*(1-P),As&&(As.grup.position.y=-17*P,As.gerak(null,Ti,t,()=>!1)),c=Math.sin(Math.min(1,_t.t)*Math.PI),["fael","acha"].forEach(D=>{let N=_t.dari[D],V=gr[D],z=lt[D];z.x=z.jx=N.x+(bt(V.c)-N.x)*P,z.z=z.jz=N.z+(ht(V.r)-N.z)*P,z.h=Math.PI,z.naikY=N.y*(1-P)}),l=c*2.4,_t.t>=1&&(_t=null,Ct.grup.position.y=0,Tr("fael",gr.fael),Tr("acha",gr.acha),Dt.darat())}let u=i.x,h=i.z,f=r.x,d=r.z,x=jm*t;for(;!_t&&wt.length&&x>0;){let w=wt[0],P=bt(w.c),D=ht(w.r),N=Math.hypot(P-i.x,D-i.z);if(N<.001){wt.shift();continue}let V=jt(i);if(N>.5&&!Th(pe,V,w)){if(Vn=null,wt=mr(pe,V.c,V.r)!==null&&(V.c!==w.c||V.r!==w.r)?[V]:[],!wt.length||Math.abs(bt(V.c)-i.x)+Math.abs(ht(V.r)-i.z)<.001){wt=[];break}continue}let z=Math.abs((Ct.alas(pe,w.c,w.r)??0)-i.y)>.4,Z=Math.min(1,x*(z?.4:1)/N);i.h=Nl(i.h,Math.atan2(P-i.x,D-i.z),1-Math.exp(-t*16)),i.x+=(P-i.x)*Z,i.z+=(D-i.z)*Z,x-=N,Z>=1&&wt.shift()}if(Cs&&!_t&&!Qa()&&(wt=dl(pe,jt(i),Cs),Cs=null),Vn&&!wt.length&&!_t&&!Qa()){let w=Vn;Vn=null;let P=pl(pe,Tt(pe).alat[w.i],jt(i));P?.length?(wt=P,Vn=w):P&&c0(w)}let T=1-Math.exp(-t*11);!_t&&!r.terbang&&(r.x+=(r.jx-r.x)*T,r.z+=(r.jz-r.z)*T);let _=pe.selesai&&pe.n%10===0&&Mr>.8,p=Tt(pe).gerak.find(w=>w.jenis==="rakit"),M=!!p&&Math.abs(pe.d.v[p.id]-pe.d.g[p.id])>.01;M&&br&&(wt=[]),[i,r].forEach(w=>{let P=w.terbang;if(!P)return;if(_t){w.terbang=null;return}P.t+=t/1.05;let D=Math.min(1,P.t),N=bt(P.ke.c),V=ht(P.ke.r);if(w.x=w.jx=P.dari.x+(N-P.dari.x)*D,w.z=w.jz=P.dari.z+(V-P.dari.z)*D,w.h=Math.atan2(N-P.dari.x,V-P.dari.z),D>=1){w.terbang=null,w.tc=P.ke.c,w.tr=P.ke.r,w.sel=0,w.petakK="",Dt.darat();for(let z=0;z<8;z++)Ja(me(N,(Ct.alas(pe,P.ke.c,P.ke.r)??0)+.08,V),me((Math.random()-.5)*2.4,.5,(Math.random()-.5)*2.4),.45,.1,"#fff0d8")}});{let w=jt(i);if(!_t&&!i.terbang&&!wt.length&&!M&&Gn&&mr(pe,w.c,w.r)===null&&Tt(pe).gerak.every(P=>Math.abs(pe.d.v[P.id]-pe.d.g[P.id])<.02)){if(Fl+=t,Fl>.5){let P=null,D=99;for(let N=0;N<13;N++)for(let V=0;V<7;V++){let z=Math.hypot(V-w.c,N-w.r)-N*.01;z<D&&mr(pe,V,N)!==null&&(D=z,P={c:V,r:N})}P&&Tr(ot,P),Fl=0}}else Fl=0}[[i,u,h,ot],[r,f,d,Dn(ot)]].forEach(([w,P,D,N])=>{let V=_t?0:Math.hypot(w.x-P,w.z-D);w.jarak+=w.terbang||M&&w.laju<4?0:V,w.laju+=(V/Math.max(t,.001)-w.laju)*(1-Math.exp(-t*12)),w===r&&V/Math.max(t,.001)>.5&&(w.h=Nl(w.h,Math.atan2(w.x-P,w.z-D),1-Math.exp(-t*14))),w.sapaT-=t,w.gelT-=t,w.aksiT-=t,w.geleng=Math.max(0,w.geleng-t);let z=jt(w).r===0&&jt(w).c===xs[N].c&&!_t,Z=jt(w),ne=Z.c+","+Z.r,le=(Ct.alas(pe,Z.c,Z.r)??w.alas)+(z?.06:0);if(_t?(w.sel=0,w.alas=w.naikY,w.petakK=""):(w.petakK&&ne!==w.petakK&&(w.sel+=w.alas-le),w.petakK=ne,w.alas=le,w.sel*=Math.exp(-t*9)),w.y=w.alas+w.sel,w.terbang){let Pe=w.terbang,je=Ct.alas(pe,Pe.ke.c,Pe.ke.r)??0;w.y=Pe.dari.y+(je-Pe.dari.y)*Pe.t+Math.sin(Math.PI*Pe.t)*2.1,w.sel=0,w.petakK=""}_?(w.x=w.jx+=((N==="fael"?-.42:.42)-w.jx)*(1-Math.exp(-t*3)),w.z=w.jz+=(-5-w.jz)*(1-Math.exp(-t*3)),w.h=Nl(w.h,(N==="fael"?1:-1)*.75,1-Math.exp(-t*4))):pe.selesai&&!_t&&(w.h=Nl(w.h,.1,1-Math.exp(-t*6)))}),Math.floor(i.jarak/.6)!==Om&&(Om=Math.floor(i.jarak/.6),i.laju>1&&(Dt.langkah(),Ja(me(i.x,i.y+.06,i.z),me((Math.random()-.5)*.5,.35,(Math.random()-.5)*.5),.35,.09,"#fff0d8"))),p&&!_t&&fl(pe,jt(i))?br=!0:p&&!M&&(br=!1);let A=p?Ct.vis[p.id]:0;if(Ct.gerak(pe,Ti,t,Ub),p&&br){let w=Ct.vis[p.id]-A;i.z+=p.h*w,!w&&!M&&!wt.length&&(i.z=ht(jt(i).r))}let b=pe.selesai&&!_t,y=lt.fael,v=lt.acha,R=w=>w.geleng>0?Math.sin(w.geleng*30)*.28:0,E=[me(.12,.08,.02),me(-.12,.08,.02)],m=M?0:Math.min(1,y.laju/3),g=M?0:Math.min(1,v.laju/3);vr.root.position.set(y.x,y.y+l+(b&&!_?Math.abs(Math.sin(Ti*7+1))*.16:0),y.z),vr.root.rotation.y=y.h+R(y),$a.root.position.set(v.x,v.y+l,v.z),$a.root.rotation.y=v.h+R(v);let S=y.aksiT>0;if(vr.gerak({jarak:y.jarak,lari:m*.75,jalan:0,udara:_t?c:y.terbang?Math.sin(Math.PI*y.terbang.t):0,naik:0,tekuk:S?.3:0,t:Ti,dt:t,lantaiY:l>.1||y.terbang?void 0:y.y,bidik:S?[null,{ke:y.aksiKe,w:1}]:void 0,ekstra:b||y.sapaT>0?{w:1,kaki:E,tangan:b?[me(.24,.5,.05),me(-.24,.5,.05)]:[me(.3,-.45,0),me(-.36,.38+Math.sin(Ti*13)*.05,.12)],tunduk:0,kayuh:0,turun:0}:void 0}),$a.gerak({jarak:v.jarak,jalan:g,t:Ti,dt:t,tiup:v.aksiT>0||!!v.terbang||!!_t&&c>.15,sorak:b,sapa:v.sapaT>0,hadapKamera:Rf-v.h}),vr.root.updateMatrixWorld(!0),ja.visible=S,S){let w=vr.tanganDunia(1),P=Math.min(1,(.42-y.aksiT)/.1),D=w.clone().lerp(y.aksiKe,P),N=D.sub(w);ja.position.copy(w).addScaledVector(N,.5),ja.scale.y=Math.max(.01,N.length()),ja.quaternion.setFromUnitVectors(me(0,1,0),N.normalize())}b&&(Mr+=t,Mr<3.5&&Math.random()<t*45&&Ja(me((Math.random()-.5)*6,4.2,-5+(Math.random()-.5)*3),me((Math.random()-.5)*1.5,.5,(Math.random()-.5)*1.5),2.2,.14,["#e0476b","#efb54a","#fff3da","#4f7fd0","#2f8f8a"][Math.floor(Math.random()*5)],.6,2.4),pe.n%10===0&&Mr>2.2&&!pt("tamat").classList.contains("ada")&&(pt("tamat").classList.add("ada"),xn("lanjut",pe.n>=20?"Naik lagi dari lantai 1":`Lanjut ke lantai ${pe.n+1}`),xn("dariSiapa",`Pesan dari ${Df[Dn(ot)]}`)),pe.n%10===0&&xn("suratDia",Nf||"(nggak nulis apa-apa, tagih langsung!)")),Xm.forEach((w,P)=>{if(w.u-=t,w.u<=0)wf.makeScale(0,0,0);else{w.v.y-=w.g*t,w.p.addScaledVector(w.v,t);let D=w.s*Math.min(1,w.u/w.l*2.5);w.w>2?Cf.setFromUnitVectors(me(1,0,0),w.v.clone().normalize()):Cf.copy(ri.quaternion).multiply(new Jt().setFromEuler(new gn(w.g?Ti*5+P:0,w.g?P:0,P))),wf.compose(w.p,Cf,me(D*w.w,D,D))}Ar.setMatrixAt(P,wf)}),Ar.instanceMatrix.needsUpdate=!0,qa+=t,ws.visible=qa<.6,ws.scale.setScalar(1.3-qa*.6),ws.material.opacity=1-qa/.6,Lf.position.x=Math.sin(Ti*.03)*6;let I=1-Math.exp(-t*4);Ya.lerp(Sr<.95?me(i.x,0,i.z).lerp(zl,(Sr-.55)/.45):zl,I),ji+=(Hl*Sr-ji)*I,_&&(Ya.lerp(me(0,i.y+.8,-5),I*.8),ji+=(Hl*.45-ji)*I),zm.copy(Ya).addScaledVector(Gm,ji),ri.position.copy(zm),ri.lookAt(Ya),Bl.near=ji+6,Bl.far=ji+34,wr==="main"&&[i,r].forEach(w=>{let P=If(me(w.x,w.y+l+1.75,w.z));w.gel.classList.toggle("ada",w.gelT>0);let D=w.gel.offsetWidth/2+6;w.gel.style.transform=`translate(${Math.min(innerWidth-D,Math.max(D,P.x))}px,${Math.max(100,P.y)}px) translate(-50%,-100%)`}),ai.render(Wn,ri)}Ya.copy(zl);ji=Hl;xn("nomor",`Lantai ${pe.n}`);u0();Ab&&(window.__jarak={keadaan:()=>({layar:wr,aku:ot,tuan:qt,s:pe,st:Vl,kode:jl,sibuk:wt.length>0||!!_t||!!lt.fael.terbang||!!lt.acha.terbang,o:jt(lt[ot]),q:Of(lt[Dn(ot)]),info:Gt?.info(),gambar:ai.info.render.calls,segitiga:ai.info.render.triangles}),layar:(n,e)=>If(me(bt(n),Ct.alas(pe,n,e)??0,ht(e))),benda:(n,e)=>{let t=Ct.benda.find(i=>(!i.p||i.p===ot)&&i.kej.n===n&&i.kej.i===e);return t&&If(t.at)},loncat:n=>{pe=vs(n),Rs(),Yl()}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
