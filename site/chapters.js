var xg=Object.defineProperty;var hd=a=>e=>{var t=a[e];if(t)return t();throw new Error("Module not found in bundle: "+e)};var ve=(a,e,t)=>()=>{if(t)throw t[0];try{return a&&(e=a(a=0)),e}catch(o){throw t=[o],o}};var ia=(a,e)=>{for(var t in e)xg(a,t,{get:e[t],enumerable:!0})};function ko(a,e,t){let s=(a.getTime()/864e5+24405875e-1-2451545)/36525,r=(280.46646+s*(36000.76983+3032e-7*s))%360,n=357.52911+s*(35999.05029-1537e-7*s),i=.016708634-s*(42037e-9+1267e-10*s),l=Math.sin(n*tt)*(1.914602-s*(.004817+14e-6*s))+Math.sin(2*n*tt)*(.019993-101e-6*s)+Math.sin(3*n*tt)*289e-6,c=r+l,h=125.04-1934.136*s,d=c-.00569-.00478*Math.sin(h*tt),f=23+(26+(21.448-s*(46.815+s*(59e-5-s*.001813)))/60)/60+.00256*Math.cos(h*tt),p=Math.asin(Math.sin(f*tt)*Math.sin(d*tt))/tt,m=Math.tan(f/2*tt)**2,g=4/tt*(m*Math.sin(2*r*tt)-2*i*Math.sin(n*tt)+4*i*m*Math.sin(n*tt)*Math.cos(2*r*tt)-.5*m*m*Math.sin(4*r*tt)-1.25*i*i*Math.sin(2*n*tt)),v=(a.getUTCHours()*60+a.getUTCMinutes()+a.getUTCSeconds()/60+g+4*t+1440)%1440,w=v/4<0?v/4+180:v/4-180,S=Math.sin(e*tt)*Math.sin(p*tt)+Math.cos(e*tt)*Math.cos(p*tt)*Math.cos(w*tt),b=Math.acos(Math.min(1,Math.max(-1,S)))/tt,y=Math.acos(Math.min(1,Math.max(-1,(Math.sin(e*tt)*S-Math.sin(p*tt))/(Math.cos(e*tt)*Math.sin(b*tt)))))/tt;return y=w>0?(y+180)%360:(540-y)%360,{elevation:90-b,azimuth:y}}function xd(a,e,t){let o=a*tt,s=e*tt;return t.set(Math.cos(o)*Math.sin(s),Math.sin(o),-Math.cos(o)*Math.cos(s)),t}function Tg(a){let e=218.3164477+a*(481267.88123421+a*(-.0015786+a*(1855835023689734e-21-a/65194e3))),t=297.8501921+a*(445267.1114034+a*(-.0018819+a*(1/545868-a/113065e3))),o=357.5291092+a*(35999.0502909+a*(-1536e-7+a/2449e4)),s=134.9633964+a*(477198.8675055+a*(.0087414+a*(1/69699-a/14712e3))),r=93.272095+a*(483202.0175233+a*(-.0036539+a*(-1/3526e3+a/86331e4))),n=119.75+131.849*a,i=53.09+479264.29*a,l=313.45+481266.484*a,c=1-a*(.002516+74e-7*a),h=[1,c,c*c],d=0,u=0,f=0;for(let[p,m,g,x,v,w]of yg){let S=Ie(p*t+m*o+g*s+x*r),b=h[Math.abs(m)];d+=v*b*Math.sin(S),u+=w*b*Math.cos(S)}for(let[p,m,g,x,v]of Sg)f+=v*h[Math.abs(m)]*Math.sin(Ie(p*t+m*o+g*s+x*r));return d+=3958*Math.sin(Ie(n))+1962*Math.sin(Ie(e-r))+318*Math.sin(Ie(i)),f+=-2235*Math.sin(Ie(e))+382*Math.sin(Ie(l))+175*Math.sin(Ie(n-r))+175*Math.sin(Ie(n+r))+127*Math.sin(Ie(e-s))-115*Math.sin(Ie(e+s)),{lambda:e+d/1e6,beta:f/1e6,dist:385000.56+u/1e3}}function _g(a){let e=280.46646+a*(36000.76983+3032e-7*a),t=357.52911+a*(35999.05029-1537e-7*a),o=.016708634-a*(42037e-9+1267e-10*a),s=Math.sin(Ie(t))*(1.914602-a*(.004817+14e-6*a))+Math.sin(Ie(2*t))*(.019993-101e-6*a)+Math.sin(Ie(3*t))*289e-6,r=t+s,n=1.000001018*(1-o*o)/(1+o*Math.cos(Ie(r)));return{lambda:e+s,beta:0,dist:n}}function gd(a,e,t){let o=Ie(a),s=Ie(e),r=Ie(t),n=Math.cos(s)*Math.cos(o),i=Math.cos(s)*Math.sin(o),l=Math.sin(s);return[n,i*Math.cos(r)-l*Math.sin(r),i*Math.sin(r)+l*Math.cos(r)]}function wd(a,e,t){let o=a.getTime()/864e5+24405875e-1,s=(o+md/86400-2451545)/36525,r=125.04452-1934.136261*s,n=280.4665+36000.7698*s,i=218.3165+481267.8813*s,l=(-17.2*Math.sin(Ie(r))-1.32*Math.sin(Ie(2*n))-.23*Math.sin(Ie(2*i))+.21*Math.sin(Ie(2*r)))/3600,c=(9.2*Math.cos(Ie(r))+.57*Math.cos(Ie(2*n))+.1*Math.cos(Ie(2*i))-.09*Math.cos(Ie(2*r)))/3600,d=23+26/60+(21.448-s*(46.815+s*(59e-5-.001813*s)))/3600+c,u=Tg(s),f=Co(gd(u.lambda+l,u.beta,d),u.dist),p=_g(s),m=Co(gd(p.lambda+l-20.4898/3600/p.dist,0,d),p.dist*vd),x=280.46061837+360.98564736629*(o-2451545)+(387933e-9-s/3871e4)*s*s,v=Ie(w0(x+l*Math.cos(Ie(d))+t)),w=Ie(e),S=Math.atan(.99664719*Math.tan(w)),b=.99664719*Math.sin(S),y=Math.cos(S),C=[b0*y*Math.cos(v),b0*y*Math.sin(v),b0*b],R=as(f,C),E=Math.hypot(...R),k=as(m,C),B=Math.sin(v),W=Math.cos(v),I=Math.sin(w),U=Math.cos(w),G=Pe=>{let Qe=-B*Pe[0]+W*Pe[1],Ze=-I*W*Pe[0]-I*B*Pe[1]+U*Pe[2],St=U*W*Pe[0]+U*B*Pe[1]+I*Pe[2];return[Qe,St,-Ze]},X=As(G(R)),$=Math.asin(X[1])/tt,V=w0(Math.atan2(X[0],-X[2])/tt),Q=Math.max($,-1.5),K=1.02/Math.tan(Ie(Q+10.3/(Q+5.11)))/60,le=$+($>-1.5?K:0),_=As(as(k,R)),H=As(Co(R,-1)),F=Math.max(-1,Math.min(1,ts(_,H))),N=Math.acos(F)/tt,A=As(R),P=As(as([0,0,1],Co(A,A[2]))),M=y0(P,A),T=Pe=>w0(Math.atan2(ts(Pe,M),ts(Pe,P))/tt),L=T(as(_,Co(A,ts(_,A)))),q=o+md/86400-2451545,Y=[125.045-.0529921*q,250.089-.1059842*q,260.008+13.0120009*q,176.625+13.3407154*q,357.529+.9856003*q,311.589+26.4057084*q,134.963+13.064993*q,276.617+.3287146*q,34.226+1.7484877*q,15.134-.1589763*q,119.743+.0036096*q,239.961+.1643573*q,25.053+12.9590088*q].map(Pe=>Ie(Pe)),[oe,ee,D,Z,O,ae,re,se,j,te,we,ne,xe]=Y,pe=Math.sin,Se=Math.cos,Ne=269.9949+.0031*s-3.8787*pe(oe)-.1204*pe(ee)+.07*pe(D)-.0172*pe(Z)+.0072*pe(ae)-.0052*pe(te)+.0043*pe(xe),et=66.5392+.013*s+1.5419*Se(oe)+.0239*Se(ee)-.0278*Se(D)+.0068*Se(Z)-.0029*Se(ae)+9e-4*Se(re)+8e-4*Se(te)-9e-4*Se(xe),ot=38.3213+13.17635815*q-14e-13*q*q+3.561*pe(oe)+.1208*pe(ee)-.0642*pe(D)+.0158*pe(Z)+.0252*pe(O)-.0066*pe(ae)-.0047*pe(re)-.0046*pe(se)+.0028*pe(j)+.0052*pe(te)+.004*pe(we)+.0019*pe(ne)-.0044*pe(xe),mt=[Se(Ie(et))*Se(Ie(Ne)),Se(Ie(et))*pe(Ie(Ne)),pe(Ie(et))],lt=[-pe(Ie(Ne)),Se(Ie(Ne)),0],J=Ie(ot),fe=as(Co(lt,Se(J)),Co(y0(lt,mt),pe(J))),ge=Ie((2306.2181*s+.30188*s*s+.017998*s**3)/3600),be=Ie((2306.2181*s+1.09468*s*s+.018203*s**3)/3600),_e=Ie((2004.3109*s-.42665*s*s-.041833*s**3)/3600),z=Pe=>{let Qe=Se(ge)*Pe[0]-pe(ge)*Pe[1],Ze=pe(ge)*Pe[0]+Se(ge)*Pe[1],St=Pe[2],Vt=Se(_e)*Qe-pe(_e)*St,co=pe(_e)*Qe+Se(_e)*St;return Qe=Vt,St=co,[Se(be)*Qe-pe(be)*Ze,pe(be)*Qe+Se(be)*Ze,St]},ce=As(z(mt)),de=As(z(fe)),ie=y0(ce,de),me=Math.asin(ts(H,ce))/tt,Re=Math.atan2(ts(H,ie),ts(H,de))/tt,ke=T(as(ce,Co(A,ts(ce,A)))),Me=Ie(le),je=Ie(V);return{elevation:le,azimuth:V,distanceKm:E,illumination:(1+F)/2,phaseAngle:N,brightLimbAngle:L,poleAngle:ke,subObserverLon:Re,subObserverLat:me,angularRadius:Math.asin(Eg/E),sunDistanceAu:Math.hypot(...as(m,f))/vd,dir:[Math.cos(Me)*Math.sin(je),Math.sin(Me),-Math.cos(Me)*Math.cos(je)],sunDir:G(_),frame:[G(de),G(ie),G(ce)]}}var tt,md,Ie,w0,yg,Sg,Eg,b0,vd,ts,y0,Co,as,As,nr=ve(()=>{tt=Math.PI/180;md=69.2,Ie=a=>a*tt,w0=a=>(a%360+360)%360,yg=[[0,0,1,0,6288774,-20905355],[2,0,-1,0,1274027,-3699111],[2,0,0,0,658314,-2955968],[0,0,2,0,213618,-569925],[0,1,0,0,-185116,48888],[0,0,0,2,-114332,-3149],[2,0,-2,0,58793,246158],[2,-1,-1,0,57066,-152138],[2,0,1,0,53322,-170733],[2,-1,0,0,45758,-204586],[0,1,-1,0,-40923,-129620],[1,0,0,0,-34720,108743],[0,1,1,0,-30383,104755],[2,0,0,-2,15327,10321],[0,0,1,2,-12528,0],[0,0,1,-2,10980,79661],[4,0,-1,0,10675,-34782],[0,0,3,0,10034,-23210],[4,0,-2,0,8548,-21636],[2,1,-1,0,-7888,24208],[2,1,0,0,-6766,30824],[1,0,-1,0,-5163,-8379],[1,1,0,0,4987,-16675],[2,-1,1,0,4036,-12831],[2,0,2,0,3994,-10445],[4,0,0,0,3861,-11650],[2,0,-3,0,3665,14403],[0,1,-2,0,-2689,-7003],[2,0,-1,2,-2602,0],[2,-1,-2,0,2390,10056],[1,0,1,0,-2348,6322],[2,-2,0,0,2236,-9884],[0,1,2,0,-2120,5751],[0,2,0,0,-2069,0],[2,-2,-1,0,2048,-4950],[2,0,1,-2,-1773,4130],[2,0,0,2,-1595,0],[4,-1,-1,0,1215,-3958],[0,0,2,2,-1110,0],[3,0,-1,0,-892,3258],[2,1,1,0,-810,2616],[4,-1,-2,0,759,-1897],[0,2,-1,0,-713,-2117],[2,2,-1,0,-700,2354],[2,1,-2,0,691,0],[2,-1,0,-2,596,0],[4,0,1,0,549,-1423],[0,0,4,0,537,-1117],[4,-1,0,0,520,-1571],[1,0,-2,0,-487,-1739],[2,1,0,-2,-399,0],[0,0,2,-2,-381,-4421],[1,1,1,0,351,0],[3,0,-2,0,-340,0],[4,0,-3,0,330,0],[2,-1,2,0,327,0],[0,2,1,0,-323,1165],[1,1,-1,0,299,0],[2,0,3,0,294,0],[2,0,-1,-2,0,8752]],Sg=[[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],[0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021],[4,0,-1,1,833],[0,0,1,-3,777],[4,0,-2,1,671],[2,0,0,-3,607],[2,0,2,-1,596],[2,-1,1,-1,491],[2,0,-2,1,-451],[0,0,3,-1,439],[2,0,2,1,422],[2,0,-3,-1,421],[2,1,-1,1,-366],[2,1,0,1,-351],[4,0,0,1,331],[2,-1,1,1,315],[2,-2,0,-1,302],[0,0,1,3,-283],[2,1,1,-1,-229],[1,1,0,-1,223],[1,1,0,1,223],[0,1,-2,-1,-220],[2,1,-1,-1,-220],[1,0,1,1,-185],[2,-1,-2,-1,181],[0,1,2,1,-177],[4,0,-2,-1,176],[4,-1,-1,-1,166],[1,0,1,-1,-164],[4,0,1,-1,132],[1,0,-1,-1,-119],[4,-1,0,-1,115],[2,-2,0,1,107]],Eg=1737.4,b0=6378.14,vd=1495978707e-1;ts=(a,e)=>a[0]*e[0]+a[1]*e[1]+a[2]*e[2],y0=(a,e)=>[a[1]*e[2]-a[2]*e[1],a[2]*e[0]-a[0]*e[2],a[0]*e[1]-a[1]*e[0]],Co=(a,e)=>[a[0]*e,a[1]*e,a[2]*e],as=(a,e)=>[a[0]-e[0],a[1]-e[1],a[2]-e[2]],As=a=>Co(a,1/Math.hypot(a[0],a[1],a[2]))});import*as Da from"./vendor/three-0.187.0/three.module.js";var un,la,za,he,di,Ms,Lt=ve(()=>{un=20,la={lat:36.42,lon:-121.915},za=new Date("2026-12-22T00:21:00Z"),he={uTime:{value:0},uSunDir:{value:new Da.Vector3(-.82,.096,.56).normalize()},uSunColor:{value:new Da.Color(un*.5,un*.32,un*.16)},uPreExposure:{value:1},uSkyCube:{value:null},uCloudShadowMap:{value:null},uCloudShadowMatrix:{value:new Da.Matrix4},uHeightMap:{value:null},uHeightBounds:{value:new Da.Vector4(0,0,1,1)},uMoonDir:{value:new Da.Vector3(.29,.32,-.9).normalize()},uMoonSunDir:{value:new Da.Vector3(-.82,.096,.56).normalize()},uMoonPhase:{value:new Da.Vector4(.94,.5,.0048,0)},uMoonFrame:{value:new Da.Matrix3},uMoonRadiance:{value:0},uMoonMean:{value:0}},di=6e4,Ms=.3});function ua(a,e,t){let o=Math.imul(a+65536,2376512323)^Math.imul(e+65536,3625334849)^Math.imul(t+65536,3407524639);return o=Math.imul(o^o>>>13,2246822507),o^=o>>>16,(o>>>0)/4294967296}function ui(a,e){return ua(a,e,0)}function Ge(a,e){let t=Math.floor(a),o=Math.floor(e),s=a-t,r=e-o,n=fn(s),i=fn(r),l=ui(t,o),c=ui(t+1,o),h=ui(t,o+1),d=ui(t+1,o+1);return l+(c-l)*n+(h-l)*i+(l-c-h+d)*n*i}function Ha(a,e,t){let o=Math.floor(a),s=Math.floor(e),r=Math.floor(t),n=a-o,i=e-s,l=t-r,c=fn(n),h=fn(i),d=fn(l),u=ua(o,s,r),f=ua(o+1,s,r),p=ua(o,s+1,r),m=ua(o+1,s+1,r),g=ua(o,s,r+1),x=ua(o+1,s,r+1),v=ua(o,s+1,r+1),w=ua(o+1,s+1,r+1),S=u+(f-u)*c,b=p+(m-p)*c,y=g+(x-g)*c,C=v+(w-v)*c,R=S+(b-S)*h,E=y+(C-y)*h;return R+(E-R)*d}function ta(a,e,t=5,o=2.03,s=.5){let r=0,n=.5,i=0;for(let l=0;l<t;l++){r+=n*Ge(a,e),i+=n;let c=.8*a-.6*e,h=.6*a+.8*e;a=c*o+17.3,e=h*o+9.1,n*=s}return r/i}function A0(a,e,t=5,o=2.07,s=.5){let r=0,n=.5,i=0,l=1;for(let c=0;c<t;c++){let h=1-Math.abs(Ge(a,e)*2-1);h*=h,h*=l,l=Math.min(1,Math.max(0,h*1.6)),r+=n*h,i+=n;let d=.8*a-.6*e,u=.6*a+.8*e;a=d*o+31.7,e=u*o+3.3,n*=s}return r/i}function We(a){let e=a>>>0;return function(){e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var fn,Qt=ve(()=>{fn=a=>a*a*a*(a*(a*6-15)+10)});function zd(a){let t=(a/864e5+24405875e-1-2415020)/36525,o=(a/36e5%24+24)%24;return{T:Ls(180+15*o),s:Ls(270.434164+481267.8831*t-.001133*t*t+19e-7*t*t*t),h:Ls(279.696678+36000.768925*t+303e-6*t*t),p:Ls(334.329556+4069.0340329*t-.010325*t*t-12e-6*t*t*t),N:Ls(259.183275-1934.142008*t+.002078*t*t+2e-6*t*t*t),p1:Ls(281.220833+1.719175*t+453e-6*t*t+3e-6*t*t*t),omega:23.452294-.0130125*t}}function Og(a){let e=5.145*Fs,t=a.omega*Fs,o=a.N*Fs,s=Math.acos(Math.cos(e)*Math.cos(t)-Math.sin(e)*Math.sin(t)*Math.cos(o)),r=Math.atan(Math.cos(.5*(t-e))/Math.cos(.5*(t+e))*Math.tan(.5*o)),n=Math.atan(Math.sin(.5*(t-e))/Math.sin(.5*(t+e))*Math.tan(.5*o));r-=.5*o,n-=.5*o;let i=-(r+n),l=r-n,c=Math.atan2(Math.sin(2*s)*Math.sin(l),Math.sin(2*s)*Math.cos(l)+.3347),h=Math.atan2(Math.sin(s)**2*Math.sin(2*l),Math.sin(s)**2*Math.cos(2*l)+.0727),d=a.p*Fs-i,u=Math.tan(.5*s)**2,f=Math.atan2(Math.sin(2*d),1/(6*u)-Math.cos(2*d)),p=Math.sqrt(1-12*u*Math.cos(2*d)+36*u*u),m=Math.atan2((5*Math.cos(s)-1)*Math.sin(d),(7*Math.cos(s)+1)*Math.cos(d)),g=Math.sqrt(.25+1.5*Math.cos(s)*Math.cos(2*d)/Math.cos(.5*s)**2+2.25*Math.cos(s)**2/Math.cos(.5*s)**4);return{I:s,xi:i,nu:l,nup:c,nupp2:h,R:f,invRa:p,Q:m,invQa:g}}function Gg(a){let{I:e,nu:t}=a,o=Math.sin(e),s=Math.cos(.5*e),r=Math.sin(.5*e);return{Mf:o*o/.1578,O1:o*s*s/.38,J1:Math.sin(2*e)/.7214,OO1:o*r*r/.0164,M2:s**4/.9154,K1:Math.sqrt(.8965*Math.sin(2*e)**2+.6001*Math.sin(2*e)*Math.cos(t)+.1006),K2:Math.sqrt(19.0444*o**4+2.7702*o*o*Math.cos(2*t)+.0981)}}function Ig(a){let e=Hd.get(a);if(e)return e;let t=Date.UTC(a,0,1),o=Date.UTC(a,6,2),s=zd(t),r=zd(o),n=Og(r),i=Gg(n),l=[],c=[],h=[];for(let[d,u,f,p]of Wg){let m=Bg[d],g=m.v[0]*s.T+m.v[1]*s.s+m.v[2]*s.h+m.v[3]*s.p+m.v[4]*s.p1+m.v[5];l.push(u*m.f(i,n)),c.push(Ls(g+m.u(n)/Fs-f)*Fs),h.push(p*Fs/3600)}return e={t0:t,amp:Float64Array.from(l),phase:Float64Array.from(c),speed:Float64Array.from(h)},Hd.set(a,e),e}function Ps(a){let e=typeof a=="number"?a:a.getTime(),t=Ig(new Date(e).getUTCFullYear()),o=(e-t.t0)/1e3,s=0;for(let r=0;r<t.amp.length;r++)s+=t.amp[r]*Math.cos(t.speed[r]*o+t.phase[r]);return s}var Dd,kE,Wg,Fs,Ls,ct,Na,fi,Bg,Hd,pi=ve(()=>{Dd={MHHW:2.657,MHW:2.443,MSL:1.893,MTL:1.904,MLW:1.364,MLLW:1.031},kE=Dd.MSL-Dd.MLLW,Wg=[["M2",.491,181.3,28.984104],["S2",.13,180.1,30],["N2",.112,155,28.43973],["K1",.366,219.6,15.041069],["M4",.001,272.7,57.96821],["O1",.229,203.5,13.943035],["S4",.001,343.5,60],["MN4",.001,233.4,57.423832],["NU2",.022,160.9,28.512583],["MU2",.013,114.7,27.968208],["2N2",.014,125.4,27.895355],["OO1",.011,246.4,16.139101],["LAM2",.003,213.6,29.455626],["S1",.008,317.1,15],["M1",.013,224.9,14.496694],["J1",.022,232.3,15.5854435],["SSA",.02,264.6,.0821373],["SA",.062,198.5,.0410686],["MF",.011,138.1,1.0980331],["RHO",.007,197,13.471515],["Q1",.041,194.8,13.398661],["T2",.007,165.3,29.958933],["R2",.001,163.2,30.041067],["2Q1",.005,191.7,12.854286],["P1",.115,215.8,14.958931],["2SM2",.001,348.1,31.015896],["M3",.003,7,43.47616],["L2",.011,213.4,29.528479],["2MK3",.001,126.8,42.92714],["K2",.037,170.6,30.082138],["MS4",.001,264,58.984104]],Fs=Math.PI/180,Ls=a=>(a%360+360)%360;ct=(a,e,t,o,s,r,n,i)=>({v:[a,e,t,o,s,r],u:n,f:i}),Na=a=>2*a.xi-2*a.nu,fi=a=>2*a.xi-a.nu,Bg={M2:ct(2,-2,2,0,0,0,Na,a=>a.M2),S2:ct(2,0,0,0,0,0,()=>0,()=>1),N2:ct(2,-3,2,1,0,0,Na,a=>a.M2),K1:ct(1,0,1,0,0,-90,a=>-a.nup,a=>a.K1),M4:ct(4,-4,4,0,0,0,a=>2*Na(a),a=>a.M2**2),O1:ct(1,-2,1,0,0,90,fi,a=>a.O1),S4:ct(4,0,0,0,0,0,()=>0,()=>1),MN4:ct(4,-5,4,1,0,0,a=>2*Na(a),a=>a.M2**2),NU2:ct(2,-3,4,-1,0,0,Na,a=>a.M2),MU2:ct(2,-4,4,0,0,0,Na,a=>a.M2),"2N2":ct(2,-4,2,2,0,0,Na,a=>a.M2),OO1:ct(1,2,1,0,0,-90,a=>-2*a.xi-a.nu,a=>a.OO1),LAM2:ct(2,-1,0,1,0,180,Na,a=>a.M2),S1:ct(1,0,0,0,0,0,()=>0,()=>1),M1:ct(1,-1,1,1,0,-90,a=>a.xi-a.nu+a.Q,(a,e)=>a.O1*e.invQa),J1:ct(1,1,1,-1,0,-90,a=>-a.nu,a=>a.J1),SSA:ct(0,0,2,0,0,0,()=>0,()=>1),SA:ct(0,0,1,0,0,0,()=>0,()=>1),MF:ct(0,2,0,0,0,0,a=>-2*a.xi,a=>a.Mf),RHO:ct(1,-3,3,-1,0,90,fi,a=>a.O1),Q1:ct(1,-3,1,1,0,90,fi,a=>a.O1),T2:ct(2,0,-1,0,1,0,()=>0,()=>1),R2:ct(2,0,1,0,-1,180,()=>0,()=>1),"2Q1":ct(1,-4,1,2,0,90,fi,a=>a.O1),P1:ct(1,0,-1,0,0,90,()=>0,()=>1),"2SM2":ct(2,2,-2,0,0,0,a=>-Na(a),a=>a.M2),M3:ct(3,-3,3,0,0,0,a=>1.5*Na(a),a=>a.M2**1.5),L2:ct(2,-1,2,-1,0,180,a=>Na(a)-a.R,(a,e)=>a.M2*e.invRa),"2MK3":ct(3,-4,3,0,0,90,a=>2*Na(a)+a.nup,a=>a.M2**2*a.K1),K2:ct(2,0,2,0,0,0,a=>-a.nupp2,a=>a.K2),MS4:ct(4,-2,2,0,0,0,Na,a=>a.M2)},Hd=new Map});function ox(a){return a===Lo.s||(Lo.s=a,Lo.fade=ht(-1250,-950,a)*ht(760,560,a),Lo.c1=58+12*Math.sin(a/260*2*Math.PI+.7)+(Ge(a/90,1.7)-.5)*12,Lo.a1=ex*(.85+.3*Ge(a/150,3.3)),Lo.c2=115+18*Math.sin(a/520*2*Math.PI+2.1)+(Ge(a/160,6.1)-.5)*16,Lo.a2=tx*(.85+.3*Ge(a/230,8.9))),Lo}function Ud(a){Ds.on=!!a}function sx(a,e){if(!Ds.on)return 0;let t=Math.exp(-(((e-Ds.z)/Ds.width)**2));return t<.001?0:t*Ds.depth*ht(Ds.head-40,Ds.head+120,a)*ht(650,380,a)}function rx(a,e=0){let t=u=>Id*(Math.pow(u+Wd,.6666666666666666)-Math.pow(Wd,.6666666666666666))+Jg*u,o=sx(a,e),s=t(a)+o;if(a>400)return-s;let r=ox(e),n=Math.exp(-(((a-r.c1)/14)**2)),i=Math.exp(-(((a-r.c2)/24)**2)),l=s-(Math.max(t(r.c1)-r.a1,0)*n+Math.max(t(r.c2)-r.a2,0)*i*(1-Math.min(o/4,1)))*r.fade,c=s+(Zg-s)*r.fade,h=r.fade>0?r.c1:60,d=ax(Bd*a,c,.4)*(1-ht(h-26,h-6,a)*r.fade);return-k0(l,d,.3)}function Od(a,e){let t=ht(-1050,-900,a)*ht(720,600,a);if(t<=0||e<-3.4||e>2.8)return 0;let o=a/190+.45*(Ge(a/420,12.7)-.5),s=nx*(.55+.45*Ge(a/300,14.1))*Math.sin(2*Math.PI*o),r=ht(-3.4,-1.8,e)*ht(2.8,1.2,e),n=a/Vd+1.3*(Ge(a/55,16.3)-.5)+.6*(Ge(a/21,18.9)-.5),i=n-Math.floor(n),l=2*(lx-qd(i)),c=M0[0]+(M0[1]-M0[0])*Ge(a/80,20.5),h=ht(-1.5,-.6,e)*ht(2.3,1.4,e);return t*(s*r+.5*c*l*h)}function Gd(a){let e=ht(Nd[0],Nd[1],a);return Bd*a*(1-e)+Qg*e}function cx(a){return 250*(1-Math.exp(-a/600))+.09*a}function hx(a,e,t,o){let s=Kg.at(e),r=cx(t),n=e+340*(ta(t/800+3.1,e/800-1.7,3)-.5)+.12*t,i=ta(n/430+11.3,t/2600+.4,3),l=1-Math.min(1,Math.abs(i-.5)*2),c=l*l*(3-2*l),h=n+60*(Ge(t/150+7.7,e/150)-.5),d=Ge(h/95+5.5,t/600+2.2),u=1-Math.min(1,Math.abs(d-.5)*3.2),f=u*Math.sqrt(u),p=ht(10,400,t),m=ht(0,60,t),g=r*(1.08-.36*c*p)-(8+.1*r)*f*m;return g+=(ta(a/1500+2,e/1500,3)-.5)*260*ht(300,2500,t),g+=(ta(a/120,e/120,3)-.5)*14*ht(20,200,t),o.canyon=Math.max(c*p,.55*f*m),g*s}function dx(a,e,t,o,s,r){let n=s-t,i=r-o,l=C0(((a-t)*n+(e-o)*i)/(n*n+i*i),0,1),c=a-(t+n*l),h=e-(o+i*l);return[Math.sqrt(c*c+h*h),l]}function ux(a,e,t,o){let[s,r]=dx(e,t,a.a[0],a.a[1],a.b[0],a.b[1]),n=Math.max(a.r0,a.r1);if(s>n*1.6+60)return-1/0;let i=Math.min(Math.max(a.r0,60),400),l=(Ge(e/(.45*i),t/(.45*i))-.5)*.5+(Ge(e/(.15*i)+5,t/(.15*i))-.5)*.12,c=(a.r0+(a.r1-a.r0)*r)*(1+l*a.rough),h=a.h0+(a.h1-a.h0)*Math.pow(r,1.3),d=s/c,u;if(d<1){let f=Math.max(a.r0,120),p=ta(e/(.7*f)+3.3,t/(.7*f),3),m=h*Math.pow(1-d*d,.8)*(.7+.55*p),g=(A0(e/(.3*f),t/(.3*f),3)-.45)*.1*h*a.rough;u=m+g*(1-d);let x=ht(.62,1,d+.12*(Ge(e/(.2*f),t/(.2*f))-.5));u=u*(1-x)+-7*x+x*(1-x)*h*.35}else u=-7-(d-1)*30;return o&&(o.headland=Math.max(o.headland,ht(1.05,.7,d)),o.headlandQ=Math.min(o.headlandQ,d)),u}function fx(a,e,t){let o=e-a.x,s=t-a.z,r=(o*o+s*s)/(a.r*a.r);if(r>=1.4)return-1/0;let n=.75+.5*Ge(e/(a.r*.45)+a.x,t/(a.r*.45));return-3+(a.h+3)*Math.pow(Math.max(0,1-r),.45)*n}function Pt(a,e,t={}){let o=Ft.at(e),s=Ft.d(e),r=1/Math.sqrt(1+s*s),n=(a-o)*r;t.n=n,t.s=e,t.headland=0,t.headlandQ=99,t.rock=0,t.canyon=0;let i=Ug.at(e)+(Ge(e/90,3.1)-.5)*8,l=Vg.at(e)*(.9+.2*Ge(e/60,7.7)),c=Math.exp(-(((e+165)/22)**2));l*=1-.75*c;let h=((Ge(e/2.1,5.1)-.5)*.9+(Ge(e/.8,9.3)-.5)*.35)*Math.min(1,l/4),d=Math.max(0,Ge(e/23,2.2)*2-1),u=d*d*(1-c),f=i+(ta(e/11,1.3,2)-.5)*3+h-1.5*u,p=Math.max(3.2,l/1.5)+7*u,m=f+p,g=Gd(f),x=g+l+jg.at(e)*(1-.6*c),v=qg.at(e),w=i+Math.max(3.2,l/1.5)+v,S=$g.at(e),b;if(n<0)b=rx(-n,e),b+=Od(e,b);else{let B=Math.min(n,f);b=Gd(B),b+=Od(e,b);let W=(ta(a/6,e/6,3)-.5)*.35*ht(1.6,2.4,b);if(b+=W,n>f){let I=(n-f)/p,U=ht(0,1,I),G=.18*ht(0,.35,I);if(b=g+l*Math.max(U,Math.min(G,U+.1))+W*(1-U),b+=(ta(a/3,e/3,3)-.5)*.6*U*(1-U)*4,n>m){let X=ht(0,v+S,n-m);b=g+l+(x-g-l)*X,b+=(ta(a/9,e/9,3)-.5)*.7*ht(0,3,n-m);let $=n-w-S-8;if($>0){let V=(hx(a,e,$,t)-c*25*ht(0,120,$))*ht(0,30,$);b+=Math.max(V,-.5*V)}}}}for(let B of Xg){let W=ux(B,a,e,t);W>-1/0&&(b=k0(b,W,10))}for(let B of Yg){let W=fx(B,a,e);W>b&&(t.rock=Math.max(t.rock,ht(b-.5,b+.5,W)),b=W)}if(b<0){let B=ht(450,700,e)+ht(-950,-1150,e)*ht(-1700,-1400,e);B>0&&(b+=(A0(a/40,e/40,3)-.35)*3*B*ht(0,-6,b)),b=Math.max(b,-60)}let R=-((o+w/r+S/r-a)*r),E=4.2,k=Math.abs(R);if(k<E+14&&n>0){let B=1-ht(E,E+14,k);b=b*(1-B)+x*B}return t.y=b,t.beachW=i,t.toeN=f,t.crestN=m,t.bluffH=l,t.roadDist=R,t.roadY=x,t.zone=n<0?"sea":n<f?"beach":n<m?"bluff":"land",t}function Fe(a,e){return Pt(a,e,px).y}function Po(a){let e=Ft.at(a),t=Ft.d(a),o=Math.sqrt(1+t*t);return{x:e,z:a,nx:1/o,nz:-t/o}}function $d(a,e){let t=Po(a),o=l=>Fe(t.x+t.nx*l,t.z+t.nz*l),s=-40,r=28;for(let l=0;l<40;l++){let c=(s+r)/2;o(c)<e?s=c:r=c}let n=(s+r)/2,i=l=>Math.round(l*100)/100;return{x:i(t.x+t.nx*n),z:i(t.z+t.nz*n)}}var Fo,Ft,Ug,Vg,qg,$g,jg,Kg,Xg,Yg,C0,ht,k0,Qg,Bd,Nd,Zg,Jg,ex,tx,Id,Wd,ax,Lo,Ds,nx,M0,Vd,ix,ir,qd,lx,px,aa,Do,jd,L0,Ke,Kd,_t=ve(()=>{Qt();pi();Lt();Fo=class{constructor(e){this.z=e.map(o=>o[0]),this.v=e.map(o=>o[1]);let t=this.z.length;this.m=new Float64Array(t);for(let o=1;o<t-1;o++){let s=this.z[o]-this.z[o-1],r=this.z[o+1]-this.z[o],n=(this.v[o]-this.v[o-1])/s,i=(this.v[o+1]-this.v[o])/r;this.m[o]=n*i>0?3*(s+r)/((2*r+s)/n+(r+2*s)/i):0}}seg(e){let t=this.z,o=0,s=t.length-1;for(;s-o>1;){let r=o+s>>1;t[r]<=e?o=r:s=r}return o}at(e){let t=this.z;if(e<=t[0])return this.v[0];if(e>=t[t.length-1])return this.v[t.length-1];let o=this.seg(e),s=t[o+1]-t[o],r=(e-t[o])/s,n=r*r,i=n*r;return(2*i-3*n+1)*this.v[o]+(i-2*n+r)*s*this.m[o]+(-2*i+3*n)*this.v[o+1]+(i-n)*s*this.m[o+1]}d(e){let t=this.z;if(e<=t[0]||e>=t[t.length-1])return 0;let o=this.seg(e),s=t[o+1]-t[o],r=(e-t[o])/s,n=r*r;return((6*n-6*r)*this.v[o]+(3*n-4*r+1)*s*this.m[o]+(-6*n+6*r)*this.v[o+1]+(3*n-2*r)*s*this.m[o+1])/s}},Ft=new Fo([[-7e3,1900],[-4800,900],[-3200,380],[-2200,90],[-1500,-110],[-1150,-185],[-900,-150],[-600,-72],[-300,-18],[0,0],[260,-18],[460,-64],[610,-125],[740,-195],[900,-240],[1200,-215],[1700,-260],[2600,-420],[4200,-620],[6e3,-820],[8500,-1050],[11e3,-1300],[14e3,-1500]]),Ug=new Fo([[-3e3,6],[-1350,8],[-1120,10],[-1e3,24],[-850,36],[-600,48],[-300,46],[0,43],[250,38],[450,30],[600,19],[700,8],[800,2],[1500,3],[6e3,3]]),Vg=new Fo([[-3e3,9],[-1300,6],[-1060,3.5],[-900,3.4],[-700,4.4],[-400,5.2],[0,5.6],[300,6.1],[450,8],[600,14],[720,26],[860,38],[1500,30],[6e3,40]]),qg=new Fo([[-3e3,30],[-1e3,30],[-500,24],[0,22],[400,18],[700,14],[1500,14]]),$g=new Fo([[-7e3,0],[440,0],[650,45],[850,170],[1100,200],[2e3,140],[6e3,90]]),jg=new Fo([[-3e3,4],[-1100,3],[-900,2],[0,1.5],[400,2],[650,6],[850,24],[1100,30],[2e3,12]]),Kg=new Fo([[-7e3,.8],[-2200,.7],[-1400,.42],[-1e3,.4],[-650,.72],[0,1],[700,1.1],[3e3,1.2]]),Xg=[{name:"south",a:[-175,900],b:[-600,905],r0:135,r1:95,h0:165,h1:95,rough:1},{name:"north-horn",a:[-110,-1110],b:[-300,-1135],r0:80,r1:45,h0:12,h1:5,rough:1},{name:"south-1",a:[650,2900],b:[-980,3420],r0:430,r1:170,h0:390,h1:120,rough:1},{name:"south-2",a:[950,5600],b:[-1750,6550],r0:620,r1:240,h0:570,h1:170,rough:1},{name:"south-3",a:[1300,9200],b:[-2650,10650],r0:920,r1:360,h0:760,h1:230,rough:1},{name:"north-far",a:[900,-4600],b:[-420,-5250],r0:320,r1:130,h0:70,h1:22,rough:.7}],Yg=(()=>{let a=[],e=(t,o,s,r)=>a.push({x:t,z:o,r:s,h:r});return e(-640,880,22,9),e(-610,840,12,4),e(-560,812,9,2.5),e(-680,930,30,16),e(-500,820,7,1.6),e(-450,800,6,1.2),e(-720,860,10,3),e(-395,790,8,.8),e(-330,760,5,.9),e(-290,742,4,.5),e(-330,-1120,14,4),e(-350,-1150,8,2),e(-300,-1090,7,1.5),e(-255,-1065,6,.8),e(-370,-1100,5,1),e(-220,-1040,4,.5),a})(),C0=(a,e,t)=>a<e?e:a>t?t:a,ht=(a,e,t)=>{let o=C0((t-a)/(e-a),0,1);return o*o*(3-2*o)},k0=(a,e,t)=>{let o=C0(.5+.5*(e-a)/t,0,1);return a*(1-o)+e*o+t*o*(1-o)},Qg=2.8,Bd=.09,Nd=[14,40],Zg=3,Jg=.03,ex=1.8,tx=3,Id=.12,Wd=Math.pow(2/3*Id*31,3),ax=(a,e,t)=>-k0(-a,-e,t),Lo={s:NaN,fade:0,c1:0,a1:0,c2:0,a2:0};Ds={on:!1,z:325,head:170,width:55,depth:12};nx=.6,M0=[.15,.45],Vd=17,ix=1,ir=Math.PI*ix/Vd,qd=a=>{let e=Math.sin(Math.PI*a);return(Math.sqrt(e*e+ir*ir)-ir)/(Math.sqrt(1+ir*ir)-ir)},lx=(()=>{let a=0;for(let e=0;e<1e3;e++)a+=qd((e+.5)/1e3);return a/1e3})();px={};aa=[-1e3,690],Do=[-1060,735];jd=Ps(za.getTime()),L0=2.55,Ke={...$d(0,jd+L0),eye:1.7},Kd=$d(-10,jd+.35)});import*as Qd from"./vendor/three-0.187.0/three.module.js";var mi,mx,Zd,vi,Xd,vx,gx,xx,wx,zo,Yd,bx,F0,pn,gi,Jd=ve(()=>{mi=1/120,mx=9.81,Zd=.7,vi=2.2,Xd=.015,vx=.025,gx=.01,xx=.004,wx=.0025,zo={rate0:.25,rate1:.7,lift0:.002,lift1:.005,nod0:9e-4,nod1:.004},Yd=.035,bx=.003,F0=a=>{let e=Math.min(1,Math.max(0,a));return e*e*(3-2*e)},pn=(a,e,t,o)=>a+(e-a)*(1-Math.exp(-o/t)),gi=class{constructor({onStep:e=null}={}){this.enabled=!0,this.onStep=e,this.speed=0,this.stride=.5,this.heelAge=1,this.heelSize=0,this.exertion=0,this.breath=0,this.lean=0,this.crouch=0,this.amount=0,this._acc=0,this.offset={up:0,right:0,pitch:0,roll:0}}advance(e,t){this._acc=Math.min(this._acc+e,.25);let o=Math.floor(this._acc/mi);this._acc-=o*mi;let s=t.x-t.vx*e,r=t.z-t.vz*e;for(let n=0;n<o;n++){let i=e>0?Math.min(1,((n+1)*mi+this._acc)/e):1;this._step(mi,t,s+(t.x-s)*i,r+(t.z-r)*i)}return this._pose(),this.offset}_step(e,t,o,s){let r=Math.hypot(t.vx,t.vz);this.speed=pn(this.speed,t.fly?0:r,.12,e),this.amount=pn(this.amount,t.fly||!this.enabled?0:1,.25,e),this.crouch=this.enabled?pn(this.crouch,t.crouch&&!t.fly?1:0,.07,e):t.crouch&&!t.fly?1:0;let n=F0((this.speed-.8)/7);this.exertion=pn(this.exertion,n,n>this.exertion?6:20,e),this.breath+=e*(zo.rate0+(zo.rate1-zo.rate0)*this.exertion);let i=Qd.MathUtils.clamp(.5*Math.atan(this.speed*(t.turn||0)/mx),-Yd,Yd);if(this.lean=pn(this.lean,t.fly?0:i,.15,e),this.heelAge+=e,t.fly||this.speed<.05)return;let l=(1.6+.3*Math.min(this.speed,6))*(1-.3*this.crouch),c=Math.floor(this.stride);if(this.stride+=l*e,Math.floor(this.stride)!==c){this.heelAge=0,this.heelSize=Math.min(2,this.speed/vi);let h=Math.floor(this.stride)%2?1:-1,d=t.rightZ??0,u=-(t.rightX??1);r>.05&&(d=t.vx/r,u=t.vz/r),this.onStep?.({x:o-h*.1*u,z:s+h*.1*d,cx:o,cz:s,dx:d,dz:u,foot:h,speed:this.speed,crouch:this.crouch})}}_pose(){let e=this.offset,t=this.amount;if(t<1e-4){e.up=e.right=e.pitch=e.roll=0;return}let o=this.speed,s=F0(o/vi),r=F0((o-vi)/(9-vi)),n=1-.4*this.crouch,i=2*Math.PI*(this.stride-.15*r),l=(Xd+(vx-Xd)*r)*s*n,c=-Math.sin(Math.PI*this.stride),h=gx*s*n*c,d=this.heelAge,u=this.heelSize*Math.exp(-d*22)*Math.sin(2*Math.PI*7*d),f=this.exertion,p=Math.sin(2*Math.PI*this.breath),m=(zo.lift0+(zo.lift1-zo.lift0)*f)*p,g=(zo.nod0+(zo.nod1-zo.nod0)*f)*p;e.up=t*(-l*Math.cos(i)-xx*u+m),e.right=t*h,e.pitch=t*(-wx*u+g),e.roll=t*(this.lean+bx*s*c)}}});import*as Eo from"./vendor/three-0.187.0/three.module.js";function wi(a,e,t=new Eo.Vector3){let o=a*xi,s=e*xi;return t.set(Math.cos(s)*Math.sin(o),Math.sin(s),-Math.cos(s)*Math.cos(o))}function eu(a,e){let t=Sx,o=au;if(Fe(t,a)>=e)return t;if(Fe(o,a)<=e)return o;for(let s=0;s<40;s++){let r=.5*(t+o);Fe(r,a)<e?t=r:o=r}return Math.round(50*(t+o))/100}function P0(a,e){let t=lr[a];if(!t||t.fly)return t;if(a==="At the waterline")return{...t,x:eu(t.z,e+yx)};let o=eu(Ke.z,e+L0);return t.x===Ke.x&&t.z===Ke.z?{...t,x:o}:{...t,x:Math.min(au,Math.max(t.x,o+Ex))}}var xi,lr,tu,yx,Sx,au,Ex,bi,D0=ve(()=>{_t();Jd();xi=Math.PI/180;lr={"West, into the sun":{x:Ke.x,z:Ke.z,yaw:248,pitch:1.5,fov:55,fly:!1},"North along the crescent":{x:Ke.x,z:Ke.z,yaw:325,pitch:1,fov:55,fly:!1},"South to the headland":{x:Ke.x,z:Ke.z,yaw:200,pitch:3,fov:55,fly:!1},"Behind: hills and rays":{x:26,z:0,yaw:62,pitch:12,fov:65,fly:!1},"Overhead rays":{x:Ke.x,z:Ke.z,yaw:236,pitch:55,fov:80,fly:!1},"At the waterline":{...Kd,yaw:255,pitch:-4,fov:55,fly:!1},"Aerial: the wave field":{x:450,y:650,z:-150,yaw:250,pitch:-38,fov:55,fly:!0}},tu=Object.fromEntries(Object.entries(lr).filter(([,a])=>!a.fly)),yx=.35,Sx=-45,au=40,Ex=4;bi=class{constructor(e,t,{allowFly:o=!0,allowRun:s=!0,onStep:r=null}={}){this.allowFly=o,this.allowRun=s,this.camera=e,this.dom=t,this.yaw=248,this.pitch=1.5,this.fly=!1,this.eye=Ke.eye,this.keys=new Set,this.speed=2.2,this.enabled=!0,this.sensitivity=.12,this.locked=!1,this.crouched=!1,this.moving=!1,this.feel=new gi({onStep:l=>this.onStep?.(l)}),this.onStep=r;let n=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null;this._headMotion=null,this.feel.enabled=!n?.matches,this._applied=new Eo.Vector3,this._shown=null,this._lastYaw=null,this._abort=new AbortController;let i=this._abort.signal;t.addEventListener("click",()=>{this.enabled&&!this.locked&&this.lock()},{signal:i}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t,this.locked||this.keys.clear()},{signal:i}),document.addEventListener("mousemove",l=>{if(!this.locked)return;let c=this.sensitivity*e.fov/55;this.yaw+=l.movementX*c,this.pitch=Eo.MathUtils.clamp(this.pitch-l.movementY*c,-85,85)},{signal:i}),t.addEventListener("wheel",l=>{this.enabled&&(e.fov=Eo.MathUtils.clamp(e.fov*Math.exp(l.deltaY*.001),10,100),e.updateProjectionMatrix(),l.preventDefault())},{passive:!1,signal:i}),n?.addEventListener?.("change",()=>{this._headMotion==null&&(this.feel.enabled=!n.matches)},{signal:i}),addEventListener("keydown",l=>{!this.enabled||l.target.closest&&l.target.closest(".lil-gui")||(this.keys.add(l.code),l.code==="KeyF"&&this.allowFly&&this.setFly(!this.fly),l.code==="KeyC"&&!l.repeat&&!l.ctrlKey&&!l.metaKey&&(this.crouched=!this.crouched))},{signal:i}),addEventListener("keyup",l=>this.keys.delete(l.code),{signal:i}),addEventListener("blur",()=>this.keys.clear(),{signal:i})}get headMotion(){return this.feel.enabled}set headMotion(e){this._headMotion=e;let t=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;this.feel.enabled=e==null?!t:!!e}dispose(){this._abort.abort(),this.locked&&document.exitPointerLock()}lock(){let e=this.dom.requestPointerLock({unadjustedMovement:!0});e&&e.catch&&e.catch(()=>this.dom.requestPointerLock())}setFly(e){this.fly=e&&this.allowFly,e||(this.camera.position.y=Fe(this.camera.position.x,this.camera.position.z)+this.eye)}apply(e){let t=this.camera.position;this._shown=null,this._lastYaw=null,this.fly=!!e.fly&&this.allowFly,t.set(e.x,this.fly&&e.y!=null?e.y:Fe(e.x,e.z)+this.eye,e.z),this.yaw=e.yaw,this.pitch=e.pitch,e.fov&&(this.camera.fov=e.fov,this.camera.updateProjectionMatrix()),this.update(0)}update(e){let t=this.camera,o=t.position;this._shown&&o.equals(this._shown)&&o.sub(this._applied);let s=this.feel,r=wi(this.yaw,this.fly?this.pitch:0),n=new Eo.Vector3(-r.z,0,r.x).normalize(),i=new Eo.Vector3;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&i.add(r),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&i.sub(r),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&i.add(n),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&i.sub(n),this.fly&&this.keys.has("KeyE")&&(i.y+=1),this.fly&&this.keys.has("KeyQ")&&(i.y-=1);let l=o.x,c=o.z;if(this.moving=i.lengthSq()>0,this.moving){let f=this.allowRun&&(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")),p=this.fly?f?400:60:(f?9:this.speed)*(1-.55*s.crouch);o.addScaledVector(i.normalize(),p*e)}let h=this.yaw*xi,d=this._lastYaw==null||!(e>0)?0:Eo.MathUtils.clamp((h-this._lastYaw)/e,-6,6);this._lastYaw=h;let u=s.advance(e,{vx:e>0?(o.x-l)/e:0,vz:e>0?(o.z-c)/e:0,turn:d,fly:this.fly,crouch:this.crouched,x:o.x,z:o.z,rightX:n.x,rightZ:n.z});this.fly?o.y=Math.max(o.y,Fe(o.x,o.z)+1):o.y=Fe(o.x,o.z)+this.eye-Zd*s.crouch,this._applied.set(n.x*u.right,u.up,n.z*u.right),o.add(this._applied),(this._shown??=new Eo.Vector3).copy(o),t.up.set(0,1,0),t.lookAt(o.clone().add(wi(this.yaw,this.pitch+u.pitch/xi))),u.roll&&t.rotateZ(-u.roll)}}});function ou(){let a=0,e=null,t=()=>performance.now()/1e3;return{now:()=>(e??t())-a,stop(){e==null&&(e=t())},resume(){e!=null&&(a+=t()-e,e=null)},get stopped(){return e!=null}}}var os,vt,mn=ve(()=>{os=a=>a<0?0:a>1?1:a,vt=a=>(a=os(a),a*a*(3-2*a))});function Ax(a){if(a.getElementById("sg-intro-style"))return;for(let[t,o,s]of[["preconnect","https://fonts.googleapis.com"],["preconnect","https://fonts.gstatic.com",!0],["stylesheet",Tx]]){let r=a.createElement("link");r.rel=t,r.href=o,s&&(r.crossOrigin=""),a.head.append(r)}let e=a.createElement("style");e.id="sg-intro-style",e.textContent=_x,a.head.append(e)}function su(a){let e=a.ownerDocument;Ax(e);let t=e.createElement("div");return t.className="sgo",t.innerHTML=Rx,a.append(t),{root:t,$:s=>t.querySelector("#sg-"+s)}}var Tx,_x,Rx,ru=ve(()=>{Tx="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;700&family=IBM+Plex+Mono:wght@400;600&family=IBM+Plex+Sans:wght@400;600&display=swap",_x=`
@property --sg-bg{syntax:'<color>';inherits:true;initial-value:#17120e}
@property --sg-panel{syntax:'<color>';inherits:true;initial-value:#221a14}
@property --sg-line{syntax:'<color>';inherits:true;initial-value:#3a2e23}
@property --sg-muted{syntax:'<color>';inherits:true;initial-value:#a8987f}
@property --sg-key{syntax:'<color>';inherits:true;initial-value:#d9a23d}
@property --sg-hl{syntax:'<color>';inherits:true;initial-value:#3b2c1c}
@property --sg-prose{syntax:'<color>';inherits:true;initial-value:#ddd2bd}
.sgo{
  --sg-bg:#17120e; --sg-panel:#221a14; --sg-line:#3a2e23; --sg-case:#dccdb0; --sg-case-shade:#b8a685;
  --sg-ink:#efe6d4; --sg-muted:#a8987f; --sg-key:#d9a23d; --sg-key-ink:#2b1d0a; --sg-hl:#3b2c1c; --sg-stop:#e0573a;
  --sg-display:"Chakra Petch","Arial Narrow",sans-serif;
  --sg-body:"IBM Plex Sans",system-ui,-apple-system,"Segoe UI",sans-serif;
  --sg-mono:"IBM Plex Mono",ui-monospace,Menlo,Consolas,monospace;
  --sg-prose:#ddd2bd; --sg-frameA:1; --sg-speed:1;
  color-scheme:dark;
  position:absolute;inset:0;overflow:hidden;
  color:var(--sg-ink);font-family:var(--sg-body);font-size:15px;line-height:1.55;
  transition:--sg-bg calc(14s / var(--sg-speed)) ease,--sg-panel calc(14s / var(--sg-speed)) ease,--sg-line calc(14s / var(--sg-speed)) ease,--sg-muted calc(14s / var(--sg-speed)) ease,--sg-key calc(14s / var(--sg-speed)) ease,--sg-hl calc(14s / var(--sg-speed)) ease,--sg-prose calc(14s / var(--sg-speed)) ease;
}
.sgo.dream{--sg-bg:#0d0f1f;--sg-panel:#151930;--sg-line:#2a2f4c;--sg-muted:#9ba1c6;--sg-key:#a6dcec;--sg-hl:#222a4e;--sg-prose:#d8dbf0}
.sgo.dream{--sg-panel:#151930c8}
.sgo *,.sgo *::before,.sgo *::after{box-sizing:content-box}
.sgo .sg-bgfill{position:absolute;inset:0;background:var(--sg-bg);pointer-events:none}
.sgo .sg-smear{position:absolute;inset:0;z-index:0;pointer-events:none}
.sgo #sg-bgsmear{position:absolute;inset:0;width:100%;height:100%;z-index:0;opacity:0;pointer-events:none;filter:blur(14px) saturate(1.15) brightness(0.42);transform:scale(1.06)}
.sgo .sgo-scroll{position:absolute;inset:0;overflow:auto;z-index:1;container-type:inline-size;container-name:sgo}
.sgo .wrap{max-width:1180px;margin:0 auto;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));padding-block:28px 56px;position:relative;z-index:1}
.sgo header{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:10px 32px;margin-bottom:24px}
.sgo .eyebrow{font-family:var(--sg-display);font-weight:500;text-transform:uppercase;letter-spacing:.14em;font-size:12px;color:var(--sg-key);margin:0 0 6px}
.sgo h1{font-family:var(--sg-display);font-weight:700;text-transform:uppercase;letter-spacing:.05em;font-size:clamp(28px,4.6cqw,46px);line-height:1;margin:0;text-wrap:balance;transition:text-shadow calc(14s / var(--sg-speed)) ease}
.sgo .sub{color:var(--sg-muted);margin:0;max-width:54ch;font-size:14px}
.sgo .sub a{color:var(--sg-key);text-underline-offset:2px}
.sgo .sub a:hover{color:var(--sg-ink)}
.sgo .sub a:focus-visible{outline:2px solid var(--sg-ink);outline-offset:2px;border-radius:2px}
.sgo .grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:28px;align-items:start}
.sgo .stage{position:sticky;top:calc(env(safe-area-inset-top,0px) + 16px);display:flex;flex-direction:column;gap:14px;min-width:0}
@container sgo (max-width:880px){.sgo .grid{grid-template-columns:minmax(0,1fr)}.sgo .stage{position:static}}
.sgo .tv{position:relative;border-radius:22px;padding:16px 16px 12px}
.sgo .tv > .sg-case{position:absolute;inset:0;border-radius:22px;background:linear-gradient(170deg,var(--sg-case),var(--sg-case-shade));box-shadow:0 22px 44px #000a,inset 0 1px 0 #ffffff70;opacity:var(--sg-frameA,1);pointer-events:none}
.sgo .tv > :not(.sg-case){position:relative}
.sgo .tube{position:relative;border-radius:16px/20px;overflow:hidden;background:#000;box-shadow:0 0 0 3px rgb(0 0 0 / calc(0.3*var(--sg-frameA,1)));aspect-ratio:4/3;margin-inline:auto}
.sgo #sg-scr{display:block;width:100%;height:auto;aspect-ratio:4/3;image-rendering:pixelated}
.sgo #sg-gl{position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;image-rendering:pixelated}
.sgo .scan{position:absolute;inset:0;pointer-events:none;opacity:0;background-image:linear-gradient(to bottom,#0000 50%,#00000042 50%);background-size:100% calc(100% / 240)}
.sgo .tube::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 45%,#0000 58%,#0000008c 100%);box-shadow:inset 0 0 40px #0008;opacity:var(--sg-frameA,1)}
.sgo .console{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-top:12px}
.sgo .keys{display:flex;gap:8px;flex-wrap:wrap}
.sgo .key{font-family:var(--sg-display);font-weight:700;font-size:13px;letter-spacing:.12em;color:var(--sg-key-ink);background:#d9a23d;border:0;border-radius:4px;padding:9px 14px 8px;cursor:pointer;box-shadow:0 3px 0 #8a6220,0 4px 6px #0005;transition:transform .06s,box-shadow .06s;line-height:normal}
.sgo .key:active{transform:translateY(2px);box-shadow:0 1px 0 #8a6220,0 2px 3px #0005}
.sgo .key:focus-visible,.sgo .sound:focus-visible{outline:2px solid var(--sg-ink);outline-offset:3px}
.sgo .key.dim{background:#c9b48a;box-shadow:0 3px 0 #8b7a58,0 4px 6px #0005}
.sgo .sound{font-family:var(--sg-body);font-weight:600;font-size:13px;color:var(--sg-ink);background:#2a2018;border:1px solid #00000040;border-radius:999px;padding:8px 14px;cursor:pointer;display:inline-flex;align-items:center;gap:8px;line-height:normal}
.sgo .sound .dot{width:9px;height:9px;border-radius:50%;background:#6b5c48;flex:none}
.sgo .sound[aria-pressed="true"] .dot{background:#6fd36a;box-shadow:0 0 8px #6fd36a}
.sgo .mem{display:flex;align-items:center;gap:12px;margin-top:10px;font-family:var(--sg-display);font-weight:700;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--sg-key-ink)}
.sgo .mem i{flex:1;min-width:0;height:4px;border-radius:2px;background:#00000026;overflow:hidden}
.sgo .mem b{display:block;height:100%;width:0;background:#2a2018}
.sgo #sg-memLabel{white-space:nowrap}
.sgo .watch{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));background:var(--sg-panel);border:1px solid var(--sg-line);border-radius:10px;overflow:hidden}
.sgo .watch div{padding:8px 12px;border-left:1px solid var(--sg-line);min-width:0}
.sgo .watch div:first-child{border-left:0}
.sgo .watch span{display:block;font-family:var(--sg-display);font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--sg-muted)}
.sgo .watch b{font-family:var(--sg-mono);font-weight:600;font-size:18px;font-variant-numeric:tabular-nums}
.sgo .listing{background:var(--sg-panel);border:1px solid var(--sg-line);border-radius:10px;overflow:hidden;min-width:0}
.sgo .lh{display:flex;justify-content:space-between;align-items:baseline;padding:10px 14px;border-bottom:1px solid var(--sg-line);font-family:var(--sg-display);letter-spacing:.14em;text-transform:uppercase;font-size:12px;color:var(--sg-muted)}
.sgo .lh strong{color:var(--sg-ink);font-weight:700}
.sgo .fix{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:10px 14px;border-bottom:1px solid var(--sg-line);font-size:13px;color:var(--sg-muted)}
.sgo .seg{display:inline-flex;border:1px solid var(--sg-line);border-radius:999px;overflow:hidden}
.sgo .seg button{font:600 12px var(--sg-mono);color:var(--sg-muted);background:transparent;border:0;padding:6px 12px;cursor:pointer}
.sgo .seg button[aria-pressed="true"]{background:var(--sg-key);color:var(--sg-key-ink)}
.sgo .seg button:focus-visible{outline:2px solid var(--sg-ink);outline-offset:-2px}
.sgo .seg.onCase{border-color:#00000045;background:#d8c8a8}
.sgo .seg.onCase button{color:var(--sg-key-ink);font-family:var(--sg-display);letter-spacing:.06em;font-size:12px}
.sgo .seg.onCase button[aria-pressed="true"]{background:#2a2018;color:var(--sg-ink)}
.sgo #sg-list{margin:0;padding-block:8px;font:13px/1.65 var(--sg-mono);white-space:pre-wrap;overflow-wrap:anywhere}
.sgo .ln{display:block;padding:0 12px 0 calc(11px + 4ch);text-indent:-4ch;border-left:3px solid transparent}
.sgo .ln b{color:var(--sg-muted);font-weight:400}
.sgo .ln.on{background:var(--sg-hl);border-left-color:var(--sg-key)}
.sgo .ln.on b{color:var(--sg-key)}
.sgo .ln.stop{background:#3d1d14;border-left-color:var(--sg-stop)}
.sgo .ln.stop b{color:var(--sg-stop)}
.sgo .notes{margin-top:40px}
.sgo .notes h2{font-family:var(--sg-display);font-weight:700;text-transform:uppercase;letter-spacing:.08em;font-size:18px;margin:0 0 14px}
.sgo .notes dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:12px 28px;margin:0}
.sgo .notes .n{display:grid;grid-template-columns:7.5em minmax(0,1fr);gap:12px;padding-block:12px;border-top:1px solid var(--sg-line)}
.sgo .notes dt{font-family:var(--sg-mono);font-size:13px;color:var(--sg-key);padding-top:2px}
.sgo .notes dd{margin:0;color:var(--sg-prose);max-width:62ch;white-space:pre-line}
.sgo #sg-subText{white-space:pre-line}
.sgo.dream .sub .credit{display:block;margin-top:1em}
@container sgo (max-width:480px){.sgo .watch{grid-template-columns:repeat(3,minmax(0,1fr))}.sgo .watch div:nth-child(4){border-left:0}.sgo .watch div:nth-child(n+4){border-top:1px solid var(--sg-line)}.sgo .notes .n{grid-template-columns:minmax(0,1fr);gap:2px}}
@media (prefers-reduced-motion:reduce){.sgo .key{transition:none}.sgo{transition:none}}
.sgo .mem,.sgo .mem i,.sgo .mem b,.sgo .sound{transition:color calc(10s / var(--sg-speed)) ease,background-color calc(10s / var(--sg-speed)) ease,border-color calc(10s / var(--sg-speed)) ease}
.sgo.dream .mem{color:var(--sg-muted)}
.sgo.dream .mem i{background:#ffffff1f}
.sgo.dream .mem b{background:var(--sg-key)}
.sgo.dream .sound{border-color:#ffffff33}
.sgo.dream .listing,.sgo.dream .watch{backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.sgo.dream h1{text-shadow:0 0 22px #a6dcec55}
`,Rx=`
<div class="sg-bgfill" data-sg-part="background"></div>
<div class="sg-smear" data-sg-part="smear"><canvas id="sg-bgsmear" aria-hidden="true"></canvas></div>
<div class="sgo-scroll">
<div class="wrap">
  <header data-sg-part="header">
    <div>
      <p class="eyebrow" id="sg-eyebrow">Atari 400/800 \xB7 BASIC type-in</p>
      <h1 id="sg-title">Seagull Over Ocean</h1>
    </div>
    <p class="sub"><span id="sg-subText">A type-in listing, running on a small emulation of the GRAPHICS 1 screen and the POKEY sound chip, beside the beach a child could hear in it. Leave it on As imagined and the memory keeps filling in.</span> <span class="credit">The listing is from the <a href="https://archive.org/details/atari-basic-reference-manual/page/n116/mode/1up" target="_blank" rel="noopener">Atari BASIC Reference Manual on the Internet Archive</a>.</span></p>
  </header>

  <div class="grid">
    <div class="stage">
      <div class="tv">
        <div class="sg-case" aria-hidden="true" data-sg-part="case"></div>
        <div class="tube">
          <canvas id="sg-scr" width="768" height="480" role="img" aria-label="Atari screen showing the seagull program: a gull flapping over the words the ocean"></canvas>
          <canvas id="sg-gl" aria-hidden="true"></canvas>
          <div class="scan" id="sg-scan"></div>
        </div>
        <div class="console" data-sg-part="console">
          <div class="keys">
            <button class="key" id="sg-kRun" type="button" title="Start the program from line 10">RUN</button>
            <button class="key" id="sg-kBreak" type="button" title="Stop at the current line, like the BREAK key">BREAK</button>
            <button class="key dim" id="sg-kReset" type="button" title="System reset: back to READY and silence the sound chip">RESET</button>
          </div>
          <div class="seg onCase" role="group" aria-label="Screen"><button type="button" id="sg-vReal" aria-pressed="true">As it ran</button><button type="button" id="sg-vDream" aria-pressed="false">As imagined</button></div>
          <button class="sound" id="sg-kSound" type="button" aria-pressed="false"><span class="dot"></span><span id="sg-sLabel">Turn on sound</span></button>
        </div>
        <div class="mem" data-sg-part="mem"><span id="sg-memLabel">As it ran</span><i><b id="sg-memBar"></b></i></div>
      </div>
      <div class="watch" aria-live="off" data-sg-part="watch">
        <div><span>Line</span><b id="sg-wL">\u2013</b></div>
        <div><span>T</span><b id="sg-wT">\u2013</b></div>
        <div><span>Row</span><b id="sg-wR">\u2013</b></div>
        <div><span>Col</span><b id="sg-wC">\u2013</b></div>
        <div><span>Flag</span><b id="sg-wF">\u2013</b></div>
      </div>
    </div>

    <section class="listing" aria-label="Program listing" data-sg-part="listing">
      <div class="lh"><span id="sg-listTitle">List</span><span id="sg-state"><strong>Running</strong></span></div>
      <div class="fix"><span id="sg-fixLabel">Line 120 pitch</span><div class="seg" role="group" aria-label="Line 120 pitch"><button type="button" id="sg-fixOn" aria-pressed="true">Fixed: D</button><button type="button" id="sg-fixOff" aria-pressed="false">As printed: 0</button></div></div>
      <pre id="sg-list"></pre>
    </section>
  </div>

  <section class="notes" data-sg-part="notes">
    <h2 id="sg-notesTitle">What the program is doing</h2>
    <dl>
      <div class="n"><dt>20, 220</dt><dd>The four bird characters are CTRL-G and CTRL-F (the two diagonals) and CTRL-R twice (a horizontal bar). Line 220 prints two at a time, so the gull swaps between a V and a flat line as FLAG steps 1, 3, 1, 3.</dd></div>
      <div class="n"><dt>40, 50, 320</dt><dd>POKE 756,226 points GRAPHICS 1 at the half of the character set with lowercase letters and graphics symbols. In that half a blank space draws as a heart in color register 0, so line 50 makes that register black. When line 320 erases the gull, it is printing two black hearts on a black sky.</dd></div>
      <div class="n"><dt>90 to 190</dt><dd>The ocean is voice 0 in distortion 8, POKEY's noise mode. Pitch climbs from 0 to 10 and back, so the hiss darkens and brightens about every four seconds.</dd></div>
      <div class="n"><dt>120, 175</dt><dd>Voice 1 is the gull. Line 175 steps a pure tone from pitch 10 to 5, about 2.9 to 5.3 kHz, which makes the chirp. As printed, line 120 uses pitch 0, around 32 kHz and far above hearing, so the incoming wave only gets clicks from the random volume. It is almost certainly a misprinted D, and the switch above the listing plays it with D by default.</dd></div>
      <div class="n"><dt>70, 80</dt><dd>R is never used, and the POSITION is replaced before anything prints. Leftovers like this were common in book listings.</dd></div>
      <div class="n"><dt>As imagined</dt><dd>Same program and gull, painted the way a later Atari game might have: display list interrupts for the sky, sea and sand bands, player graphics for the clouds, color cycling for the flecks. The program runs at under half speed, so a wave comes in about every eight seconds, and the surf runs furthest up the beach when the hiss is brightest. Switching dissolves outward from the horizon.</dd></div>
      <div class="n"><dt>Filling in</dt><dd>Stay on As imagined and the memory keeps going. A few seconds in, a 3D Pacific takes over at Atari resolution with a handful of colors, then over about a minute it sharpens, fills with light, and drifts south toward a Big Sur coastline of cliffs and ridges fading into haze. The sound chip gives way to a low ocean roar that swells and crashes with each set, slow pads that change chord every ten seconds, and gull calls, spaced out by long quiet stretches, that trail off into glitchy echoes. The BASIC program still drives the waves, the gull and every call.</dd></div>
      <div class="n"><dt>BREAK</dt><dd>As on the real machine, BREAK stops the program but leaves the sound chip playing whatever it was last told. RESET silences it. In the imagined modes BREAK drops back to the text screen, as a full-screen GRAPHICS 17 version would.</dd></div>
    </dl>
  </section>
</div>
</div>
`});function fa(a){if(z0.has(a))return z0.get(a);let e=a>>4,t=a>>1&7,o=t===0?e?.08:0:.06+t*.134,s=e?.2:0,r=((e-1)*24-20)*Math.PI/180,n=s*Math.cos(r),i=s*Math.sin(r),l=f=>Math.round(255*Math.min(1,Math.max(0,f))),c=l(o+.956*n+.621*i),h=l(o-.272*n-.647*i),d=l(o-1.106*n+1.703*i),u=(255<<24|d<<16|h<<8|c)>>>0;return z0.set(a,u),u}function yi(a){return()=>{a|=0,a=a+1831565813|0;let e=Math.imul(a^a>>>15,1|a);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function lu(a,e){let t=a.disp={mode:0,chbas:224,colpf:H0.slice(),colbk:0,gr1:new Uint8Array(400),gr0:cr(24),tw:cr(4),cursor:null,bird:null};a.dirty=!0;function o(_,H,F){let N=_[H];for(let A=0;A<F.length&&2+A<40;A++)N[2+A]=F.charCodeAt(A)}function s(_){let H=_&128;return _&=127,(_<32?_+64:_<96?_-32:_)|H}function r(_,H,F){for(let N=0;N<F.length;N++){let A=_+N;A<20&&H<20&&(t.gr1[H*20+A]=s(F.charCodeAt(N)))}}function n(_,H){t.mode=0,t.gr0=cr(24),_.forEach((F,N)=>o(t.gr0,N,F)),t.cursor=H==null?null:{row:H,col:2}}function i(){t.bird=null,t.mode=1,t.gr1.fill(0),t.chbas=224,t.colpf=H0.slice(),t.colbk=0,t.tw=cr(4),t.cursor={row:0,col:2}}function l(){t.colpf=H0.slice(),t.colbk=0,t.chbas=224}let c=document.createElement("canvas");c.width=wa,c.height=ss;let h=c.getContext("2d"),d=h.createImageData(wa,ss),u=new Uint32Array(d.data.buffer),f=new Uint32Array(wa*ss),p=new Uint32Array(wa*ss),m=u,g=e.getContext("2d");function x(_,H,F,N,A){for(let P=H;P<H+N;P++){if(P<0||P>=ss)continue;let M=P*wa;for(let T=_;T<_+F;T++)T>=0&&T<wa&&(m[M+T]=A)}}function v(_,H,F,N,A){let P=iu[F];if(P)for(let M=0;M<8;M++){let T=P[M];if(!T)continue;let L=(H+M)*wa+_;for(let q=0;q<8;q++)if(T&128>>q)for(let Y=0;Y<A;Y++)m[L+q*A+Y]=N}}function w(_,H,F){let N=fa(t.colpf[2]),A=fa(t.colpf[2]&240|t.colpf[1]&14);x(Ho,H,320,F*8,N);for(let P=0;P<F;P++)for(let M=0;M<40;M++){let T=_[P][M];T!==32&&v(Ho+M*8,H+P*8,T,A,1)}t.cursor&&x(Ho+t.cursor.col*8,H+t.cursor.row*8,8,8,A)}a.waveT=0,a.waveL=1,a.wetMax=1,a.gpos=null,a.flapV=0,a.glideAmt=0,a.bobV=0;function S(_,H){a.waveL+=(os((10-a.waveT)/10)-a.waveL)*(1-Math.exp(-H*4)),a.wetMax=Math.max(a.waveL,a.wetMax-H*.08);let F=t.bird;if(!F)a.gpos=null;else{let A=Ho+F.c*16+16,P=Ma+F.r*8+4;a.gpos||(a.gpos={x:A,y:P,vx:0});let M=a.gpos,T=1-Math.exp(-H*1.4),L=M.x+(A-M.x)*T;H>0&&(M.vx+=((L-M.x)/H-M.vx)*.1),M.x=L,M.y+=(P-M.y)*T}let N=a.reduceMotion?0:_;a.glideAmt=Math.max(0,Math.sin(N*.5)),a.flapV=Math.sin(N*6.5)*(1-.85*a.glideAmt)+.15*a.glideAmt,a.bobV=Math.sin(N*6.5+1.4)*1.3*(1-a.glideAmt)}let b=yi(1986),y=[130,132,132,134,134,150,150,152,152,152,154,154,154],C=[132,132,148,148,150,150,166,166,166,168,168,184,184,184],R=[24,26,28,28,28,26,26,24],E=_=>_===103?156:_<104?y[_>>3]:_<160?C[_-104>>2]:R[_-160>>2],k=Array.from({length:80},()=>{let _=106+Math.floor(b()*50);return{x:Math.floor(b()*158),y:_,len:1+Math.floor((_-104)/18),ph:b()*6.283,sp:.7+b()*1.1}}),B=Array.from({length:90},()=>({x:Math.floor(b()*192)-16,y:163+Math.floor(b()*29),c:b()<.5?20:30}));function W(_,H,F){let N=new Uint8Array(_*H),A=H-Math.max(2,Math.round(H*.28));for(let P=0;P<H;P++)for(let M=0;M<_;M++)for(let[T,L,q]of F){let Y=(M-T)/q,oe=(P-L)/(q*1.65);if(Y*Y+oe*oe<=1){N[P*_+M]=P>=A?2:1;break}}return{w:_,h:H,m:N}}let I=[{c:W(34,16,[[6,12,4],[13,10,6],[21,10,6],[28,12,4.5]]),y:16,x0:30,sp:1.5},{c:W(24,11,[[5,8,3.5],[11,7,4.5],[18,8,4]]),y:42,x0:130,sp:.8},{c:W(44,18,[[6,13,4.5],[14,11,6.5],[24,12,7],[33,12,6],[39,14,4]]),y:62,x0:95,sp:1.1}];function U(_){let H=a.reduceMotion?0:_*.6,F=fa(14),N=fa(156),A=a.waveL,P=a.wetMax;x(0,0,wa,Ma,fa(y[0]));for(let L=0;L<192;L++)x(0,Ma+L,wa,1,fa(E(L)));x(0,Ma+192,wa,ss-Ma-192,fa(R[R.length-1]));for(let L of B)x(Ho+L.x*2,Ma+L.y,2,1,fa(L.c));for(let L=-16;L<176;L++){let q=1.6*Math.sin(L*.09+H*.7)+Math.sin(L*.23-H*.9),Y=Math.round(161+A*15+q),oe=Math.round(161+P*15+q*.6);for(let ee=160;ee<=Math.min(191,Math.max(Y,oe));ee++){let D=ee<Y-1?ee<165?168:170:ee<=Y?14:22;x(Ho+L*2,Ma+ee,2,1,fa(D))}}for(let L of k){let q=Math.sin(H*L.sp+L.ph);q>.6-.45*A&&x(Ho+L.x*2,Ma+L.y,L.len*2,1,q>.85?F:N)}for(let L=0;L<160;L++)Math.sin(L*1.7+H*2.1)+Math.sin(L*.53-H*1.3)>1.2-A*1.4&&x(Ho+L*2,Ma+156+L*7%3,2,1,F);let M=fa(14),T=fa(10);for(let L of I){let{w:q,h:Y,m:oe}=L.c,ee=192+q,D=Math.floor(((L.x0-H*L.sp)%ee+ee)%ee-q);for(let Z=0;Z<Y;Z++)for(let O=0;O<q;O++){let ae=oe[Z*q+O];if(!ae)continue;let re=(D+O)*2;re<0||re>=wa||x(re,Ma+L.y+Z,2,1,ae===1?M:T)}}$()}function G(_,H,F){_>=0&&_<wa&&H>=0&&H<ss&&(m[H*wa+_]=F)}function X(_,H,F,N,A,P){let M=Math.max(Math.abs(F-_),Math.abs(N-H),1);for(let T=0;T<=M;T++){let L=Math.round(_+(F-_)*T/M),q=Math.round(H+(N-H)*T/M);G(L,q,A),P&&G(L,q+1,A)}}function $(){let _=a.gpos;if(!_)return;let H=Math.round(_.x),F=Math.round(_.y+a.bobV),N=a.flapV,A=fa(12),P=fa(4),M=fa(14);for(let T of[-1,1]){let L=H+T*7,q=Math.round(F-2-N*4),Y=H+T*15,oe=Math.round(q+2-N*3);X(H+T*2,F,L,q,A,!0),X(L,q,Y,oe,A,!1),X(H+T*12,Math.round(q+(oe-q)*.6),Y,oe,P,!1)}x(H-3,F-1,7,3,M)}function V(_,H){if(_?U(H):m.fill(fa(t.colbk)),t.mode===1){let F=t.chbas===226?64:0;for(let N=0;N<20;N++)for(let A=0;A<20;A++){let P=t.gr1[N*20+A],M=F+(P&63),T=M<64?M+32:M<96?M-64:M;T!==32&&!(_&&(T===0||T===6||T===7||T===18))&&v(Ho+A*16,Ma+N*8,T,fa(t.colpf[P>>6]),2)}(!_||t.tw.some(N=>N.some(A=>A!==32)))&&w(t.tw,Ma+160,4)}else w(t.gr0,Ma,24)}let Q=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];function K(_){for(let H=0;H<ss;H++){let F=Math.min(1,Math.abs(H-(Ma+104))/112)*.45,N=(H&3)*4;for(let A=0;A<wa;A++){let P=H*wa+A,M=Q[N+(A>>1&3)]/16*.55+F,T=(_*1.25-M)*5;if(T<=0)u[P]=f[P];else if(T>=1)u[P]=p[P];else{let L=f[P],q=p[P],Y=1-T,oe=(L&255)*Y+(q&255)*T,ee=(L>>8&255)*Y+(q>>8&255)*T,D=(L>>16&255)*Y+(q>>16&255)*T;u[P]=(255<<24|D<<16|ee<<8|oe)>>>0}}}}function le(_,H){t.mode!==1||H<=0?(m=u,V(!1,_)):H>=1?(m=u,V(!0,_)):(m=f,V(!1,_),m=p,V(!0,_),K(H),m=u),h.putImageData(d,0,0),g.imageSmoothingEnabled=!1,g.drawImage(c,0,0,768,480),g.fillStyle="rgba(0,0,0,0.26)";for(let F=1;F<480;F+=2)g.fillRect(0,F,768,1);a.dirty=!1}return{disp:t,putText:o,gr1Print:r,readyScreen:n,graphics1:i,resetColors:l,updateDynamics:S,render:le}}var iu,vn,nu,z0,wa,ss,Ho,Ma,H0,cr,Si=ve(()=>{mn();iu={},vn=(a,e)=>iu[a]=e.split(" ").map(t=>parseInt(t,16));vn(0,"00 36 7F 7F 3E 1C 08 00");vn(6,"03 07 0E 1C 38 70 E0 C0");vn(7,"C0 E0 70 38 1C 0E 07 03");vn(18,"00 00 00 FF FF 00 00 00");nu={A:"00 18 3C 66 66 7E 66 00",B:"00 7C 66 7C 66 66 7C 00",C:"00 3C 66 60 60 66 3C 00",D:"00 78 6C 66 66 6C 78 00",E:"00 7E 60 7C 60 60 7E 00",F:"00 7E 60 7C 60 60 60 00",G:"00 3E 60 60 6E 66 3E 00",H:"00 66 66 7E 66 66 66 00",I:"00 7E 18 18 18 18 7E 00",J:"00 06 06 06 06 66 3C 00",K:"00 66 6C 78 78 6C 66 00",L:"00 60 60 60 60 60 7E 00",M:"00 63 77 7F 6B 63 63 00",N:"00 66 76 7E 7E 6E 66 00",O:"00 3C 66 66 66 66 3C 00",P:"00 7C 66 66 7C 60 60 00",Q:"00 3C 66 66 66 6C 36 00",R:"00 7C 66 66 7C 6C 66 00",S:"00 3C 60 3C 06 06 3C 00",T:"00 7E 18 18 18 18 18 00",U:"00 66 66 66 66 66 7E 00",V:"00 66 66 66 66 3C 18 00",W:"00 63 63 6B 7F 77 63 00",X:"00 66 66 3C 3C 66 66 00",Y:"00 66 66 3C 18 18 18 00",Z:"00 7E 0C 18 30 60 7E 00",0:"00 3C 66 6E 76 66 3C 00",1:"00 18 38 18 18 18 7E 00",2:"00 3C 66 0C 18 30 7E 00",3:"00 7E 0C 18 0C 66 3C 00",4:"00 0C 1C 3C 6C 7E 0C 00",5:"00 7E 60 7C 06 66 3C 00",6:"00 3C 60 7C 66 66 3C 00",7:"00 7E 06 0C 18 30 30 00",8:"00 3C 66 3C 66 66 3C 00",9:"00 3C 66 3E 06 0C 38 00",a:"00 00 3C 06 3E 66 3E 00",c:"00 00 3C 60 60 60 3C 00",e:"00 00 3C 66 7E 60 3C 00",h:"00 60 60 7C 66 66 66 00",n:"00 00 7C 66 66 66 66 00",o:"00 00 3C 66 66 66 3C 00",t:"00 18 7E 18 18 18 0E 00"};for(let a in nu)vn(a.charCodeAt(0),nu[a]);z0=new Map;wa=384,ss=240,Ho=32,Ma=24,H0=[40,202,148,70],cr=a=>Array.from({length:a},()=>new Array(40).fill(32))});function cu(a,e,t,o){let{disp:s}=e,r=new hr,n=a.sndQ,i=new hr,l=o("list"),c={};for(let[A,P]of Ei){let M=document.createElement("span");M.className="ln";let T=document.createElement("b");T.textContent=A,M.append(T," "+P),l.append(M),c[A]=M}let h={T:0,ROW:0,COL:0,FLAG:0},d=0,u=!1,f=null,p=null,m=null,g=()=>1+Math.min(1,a.depth),x=A=>r.push({t:d,fn:A}),v=(A,P,M,T)=>n.push({t:d,ch:A,f:P&255,c:(M&14)<<4|T&15}),w=()=>Math.random(),S="\x07",b=!0;function*y(){if(yield[120,4.5],w()>.8){yield[120,2];for(let A=10;A>=5;A--)v(1,b?A:0,10,Math.floor(w()*10)),yield[120,8.5*g()];v(1,0,0,0),yield[120,4.5]}}function*C(){if(yield[175,4.5],w()>.8){yield[175,2];for(let A=10;A>=5;A--)v(1,A,10,8),yield[175,5.5*g()];v(1,0,0,0),yield[175,4.5]}}function*R(){let A=w()>.5;if(yield[300,4.5],A)return;yield[310,3.5];{let T=h.COL,L=h.ROW;x(()=>e.gr1Print(T,L,"  "))}yield[320,6];let P=Math.floor(w()*3)-1;yield[330,6.5];let M=Math.floor(w()*3)-1;yield[340,6.5],h.ROW+=P,yield[350,3],h.ROW===0&&(h.ROW=1),yield[360,3],h.ROW===20&&(h.ROW=19),yield[370,3],h.COL+=M,yield[380,3],h.COL===0&&(h.COL=1),yield[390,3],h.COL>18&&(h.COL=18),yield[400,3],yield[410,2]}function*E(){yield[200,2.5],yield*R(),yield[210,3.5];{let A=h.COL,P=h.ROW,M=h.FLAG;x(()=>{e.gr1Print(A,P,S.slice(M-1,M+1)),s.bird={c:A,r:P}})}yield[220,7],h.FLAG+=2,h.FLAG===5&&(h.FLAG=1),yield[230,5],yield[240,2]}function*k(){for(x(()=>e.readyScreen(["READY","RUN"],null)),yield[null,350],yield[10,4],yield[20,4],h.FLAG=1,h.ROW=10,h.COL=10,yield[30,6],x(e.graphics1),yield[40,40],x(()=>{s.chbas=226}),yield[40,4],yield[40,4],x(()=>{s.colpf[0]=0}),yield[50,4],x(()=>{s.colpf[1]=142}),yield[50,4],x(()=>e.gr1Print(0,0,"     the ocean")),yield[60,10];;){for(yield[70,7],yield[80,4],yield[90,3],h.T=0;h.T<=10;h.T++){v(0,h.T,8,4),yield[100,5],yield[110,2];for(let A=1;A<=50;A++)yield[110,1.8];yield*y(),yield[130,2.5],yield*E(),yield[140,3]}for(yield[150,3],h.T=10;h.T>=0;h.T--){v(0,h.T,8,4),yield[160,5],yield[170,2];for(let A=1;A<=50;A++)yield[170,1.8];yield*C(),yield[180,2];for(let A=1;A<=10;A++)yield[180,1.8];yield[185,2.5],yield*E(),yield[190,3]}yield[195,2]}}function B(){let A=f.next();if(A.done){u=!1;return}let[P,M]=A.value;P!==null&&P!==p&&(i.push({t:d,ln:P,v:{...h}}),p=P),d+=M/1e3*(1+1.2*Math.min(1,a.depth))}function W(){if(!u)return;let A=a.now();d<A-.5&&(d=A);let P=0;for(;u&&d<A+Mx&&P++<2e4;)B()}let I=o("wL"),U=o("wT"),G=o("wR"),X=o("wC"),$=o("wF"),V=o("state");function Q(A){m!==null&&c[m]&&(c[m].className="ln"),m=A?A.ln:null,A?(c[A.ln].className="ln on",a.waveT=A.v.T,I.textContent=A.ln,U.textContent=A.v.T,G.textContent=A.v.ROW,X.textContent=A.v.COL,$.textContent=A.v.FLAG):I.textContent=U.textContent=G.textContent=X.textContent=$.textContent="\u2013"}function K(A){V.innerHTML="<strong></strong>",V.firstChild.textContent=A}function le(A){for(;r.peek()&&r.peek().t<=A;)r.shift().fn(),a.dirty=!0;let P=null;for(;i.peek()&&i.peek().t<=A;)P=i.shift();if(P&&Q(P),!t.audioActive)for(;n.peek()&&n.peek().t<=A;)t.applySnd(n.shift())}function _(){r.clear(),n.clear(),i.clear(),t.silence(),h.T=0,h.ROW=0,h.COL=0,h.FLAG=0,f=k(),p=null,d=a.now()+.02,u=!0,Q(null),K("Running"),W()}function H(){if(!u)return;let A=a.now();le(A),u=!1,r.clear(),i.clear(),n.cutAfter(A);let P=m||10,M="STOPPED AT LINE "+P;s.mode===1&&a.depth>.5?e.readyScreen([M,"","READY"],null):s.mode===1?(s.tw=cr(4),e.putText(s.tw,0,M),e.putText(s.tw,2,"READY"),s.cursor=null):(e.putText(s.gr0,3,M),e.putText(s.gr0,5,"READY")),a.dirty=!0,c[P]&&(c[P].className="ln stop"),K("Stopped at "+P)}function F(){u=!1,r.clear(),n.clear(),i.clear(),t.silence(),e.resetColors(),e.readyScreen(["READY"],1),a.dirty=!0,Q(null),K("Ready")}function N(A){b=A}return o("kRun").addEventListener("click",_),o("kBreak").addEventListener("click",H),o("kReset").addEventListener("click",F),{lineEls:c,pump:W,flush:le,run:_,setFix:N}}var Mx,Ei,hr,N0=ve(()=>{Si();Mx=.35,Ei=[[10,"DIM BIRD$(4)"],[20,'BIRD$="\u2572\u2571\u2500\u2500"'],[30,"FLAG=1:ROW=10:COL=10"],[40,"GRAPHICS 1:POKE 756,226:POKE 752,1"],[50,"SETCOLOR 0,0,0:SETCOLOR 1,8,14"],[60,'PRINT #6;"     the ocean"'],[70,"R=INT(RND(0)*11)"],[80,"POSITION 17,17"],[90,"FOR T=0 TO 10"],[100,"SOUND 0,T,8,4"],[110,"FOR A=1 TO 50:NEXT A"],[120,"IF RND(0)>0.8 THEN FOR D=10 TO 5 STEP -1:SOUND 1,0,10,INT(RND(0)*10):NEXT D:SOUND 1,0,0,0"],[130,"GOSUB 200"],[140,"NEXT T"],[150,"FOR T=10 TO 0 STEP -1"],[160,"SOUND 0,T,8,4"],[170,"FOR A=1 TO 50:NEXT A"],[175,"IF RND(0)>0.8 THEN FOR D=10 TO 5 STEP -1:SOUND 1,D,10,8:NEXT D:SOUND 1,0,0,0"],[180,"FOR H=1 TO 10:NEXT H"],[185,"GOSUB 200"],[190,"NEXT T"],[195,"GOTO 70"],[200,"GOSUB 300"],[210,"POSITION COL,ROW"],[220,"PRINT #6;BIRD$(FLAG,FLAG+1)"],[230,"FLAG=FLAG+2:IF FLAG=5 THEN FLAG=1"],[240,"RETURN"],[300,"IF RND(0)>0.5 THEN RETURN"],[310,"POSITION COL,ROW"],[320,'PRINT #6;"  "'],[330,"A=INT(RND(0)*3)-1"],[340,"B=INT(RND(0)*3)-1"],[350,"ROW=ROW+A"],[360,"IF ROW=0 THEN ROW=1"],[370,"IF ROW=20 THEN ROW=19"],[380,"COL=COL+B"],[390,"IF COL=0 THEN COL=1"],[400,"IF COL>18 THEN COL=18"],[410,"RETURN"]],hr=class{constructor(){this.a=[],this.h=0}push(e){this.a.push(e)}peek(){return this.a[this.h]}shift(){let e=this.a[this.h++];return this.h>2048&&(this.a=this.a.slice(this.h),this.h=0),e}clear(){this.a=[],this.h=0}cutAfter(e){this.a=this.a.slice(this.h).filter(t=>t.t<=e),this.h=0}}});function du(a,{button:e,label:t,external:o=!1}){let s=[0,1,2,3].map(()=>({f:0,c:0})),r=[0,1,2,3].map(()=>({clk:0,out:0})),n=!1,i=null,l=null,c=null,h=null,d=!1,u=!1,f=null,p=new Set,m=1,g=!1,x=1,v=null,w=0,S=0,b=0,y=-99,C=0;function R(){if(v||!d||b-y<C)return;y=b,C=5+Math.random()*8+6*a.aRich;let X=760+Math.random()*220,$=Math.random()<.5?1:Math.random()<.6?2:3,V=[],Q=0,K=1+2.2*a.aDeep;for(let le=0;le<$;le++){let _=(le===0?.4+Math.random()*.15:.2+Math.random()*.08)*K;V.push({s:Q,dur:_,f0:X*(le?.94:1)}),Q+=_+(.08+Math.random()*.05)*K}w=0,v=V}function E(X){X.ch===1&&!(s[1].c&15)&&X.c&15&&R(),s[X.ch].f=X.f,s[X.ch].c=X.c}function k(){s.forEach(X=>{X.f=0,X.c=0})}let B=2654435769;function W(){return B^=B<<13,B^=B>>>17,B^=B<<5,B&1}function I(X){let $=i.sampleRate,V=4,Q=63921/($*V),K=1/$,le=1-Math.exp(-2*Math.PI*9e3/$),_=ze=>1-Math.exp(-K/ze),H=_(.7),F=_(.3),N=_(.08),A=_(2),P=_(1.5),M=1-Math.exp(-2*Math.PI*900/$),T=0,L=0,q=0,Y=0,oe=0,ee=0,D=0,Z=0,O=0,ae=0,re=0,se=0,j=0,te=0,we=0,ne=0,xe=10,pe=!0,Se=W0[0].map((ze,xt)=>({f:hu(ze),ph1:Math.random()*6.28,ph2:Math.random()*6.28,pan:xt%2?.75:.25})),Ne=0,et=0,ot=0,mt=0,lt=0,J=Math.ceil($*1.2),fe=new Float32Array(J),ge=new Float32Array(J),be=0,_e=0,z=0,ce=0,de=0,ie=0,me=0,Re=Math.floor($*.47),ke=Math.floor($*.71),Me=$/44100,je=.87,Pe=ze=>({b:new Float32Array(Math.floor(ze*Me)),i:0,f:0}),Qe=ze=>({b:new Float32Array(Math.floor(ze*Me)),i:0}),Ze=[1116,1277,1422,1557].map(Pe),St=[1139,1300,1445,1580].map(Pe),Vt=[556,441].map(Qe),co=[579,464].map(Qe),yo=(ze,xt)=>{let ra=ze.b[ze.i];return ze.f=ra*.7+ze.f*.3,ze.b[ze.i]=xt+ze.f*je,++ze.i>=ze.b.length&&(ze.i=0),ra},So=(ze,xt)=>{let ra=ze.b[ze.i],ha=-xt+ra;return ze.b[ze.i]=xt+ra*.5,++ze.i>=ze.b.length&&(ze.i=0),ha};h=i.createScriptProcessor(2048,1,2),l=i.createGain(),l.gain.value=0,c=i.createGain(),c.gain.value=m;let Le=a.sndQ;h.onaudioprocess=ze=>{let xt=ze.outputBuffer.getChannelData(0),ra=ze.outputBuffer.getChannelData(1),ha=xt.length,Yo=i.currentTime-a.now();f=f==null?Yo:f*.95+Yo*.05;let _s=i.outputLatency||i.baseLatency||.03,Rs=(ze.playbackTime||i.currentTime)-f+_s;d=!0;let ar=a.gullPan;for(let ga=0;ga<ha;ga++){let st=Rs+ga*K;for(b=st;Le.peek()&&Le.peek().t<=st;)E(Le.shift());ee+=(a.aMix-ee)*N,D+=(a.aRich-D)*N,Z+=(a.aDeep-Z)*N,je=.87+.08*Z;let ft=Math.cos(ee*1.5708),Tt=Math.sin(ee*1.5708),Xt=0,Wt=0;if(ft>.001){let xa=0;for(let Yt=0;Yt<V;Yt++)for(let Qo=0;Qo<4;Qo++){let ho=s[Qo],or=ho.c&15;if(!or)continue;let Ka=r[Qo],Zo=ho.f+1;for(Ka.clk+=Q;Ka.clk>=Zo;)Ka.clk-=Zo,ho.c>>4&2?Ka.out^=1:Ka.out=W();xa+=Ka.out*or}T+=(xa/V/30-T)*le;let Et=T-L+.996*q;L=T,q=Et,Xt+=Et*.9*ft,Wt+=Et*.9*ft}if(Tt>.001){let xa=s[0],Et=xa.c&15?1:0;oe+=(Et-oe)*F,Et&&(Y+=((10-Math.min(10,xa.f))/10-Y)*H);let Yt=Y,Qo=70+650*Yt*Yt,ho=Math.min(.8,6.2832*Qo/$),or=1.3/Math.sqrt(ho),Ka=Math.random()*2-1,Zo=Math.random()*2-1;O+=(Ka-O)*ho,ae+=(O-ae)*ho,re+=(Zo-re)*ho,se+=(re-se)*ho,j+=(Ka-j)*M,te+=(Zo-te)*M,we=.998*we+.012*Ka,ne=.998*ne+.012*Zo;let Zh=(.3+.7*Yt)*oe*or*.13,Jh=.07*Yt*Yt*Yt*Yt*oe,ed=.6*oe,u0=ae*Zh+(Ka-j)*Jh+we*ed,f0=se*Zh+(Zo-te)*Jh+ne*ed;if(Yt<.5&&(pe=!0),pe&&Yt>.85&&oe>.5&&(pe=!1,xe=0),xe<4){xe+=K;let qt=Math.min(1,xe/.45)*Math.exp(-Math.max(0,xe-.45)*1.1)*.22;u0+=(O*or*.35+(Ka-j)*.25)*qt,f0+=(re*or*.35+(Zo-te)*.25)*qt}let p0=0;if(v){w+=K;let qt=null;for(let na of v)if(w>=na.s&&w<na.s+na.dur){qt=na;break}if(qt){let na=(w-qt.s)/qt.dur,ea=qt.f0*(na<.18?1+.32*na/.18:1.32-.62*(na-.18)/.82);ea*=1+.02*Math.sin(43.98*w),S+=6.2832*ea*K,S>6283.2&&(S-=6283.2);let Jo=S,vg=Math.sin(Jo)+.6*Math.sin(2*Jo)+.42*Math.sin(3*Jo)+.25*Math.sin(4*Jo)+.12*Math.sin(5*Jo),gg=Math.min(1,(w-qt.s)/.015)*Math.pow(1-na,.6);p0=(vg*(.7+.3*Math.sin(345.6*w))*.07+(Math.random()*2-1)*.012)*gg}else{let na=v[v.length-1];w>na.s+na.dur&&(v=null)}}let td=(Math.max(-1,Math.min(1,ar))+1)*.7854,m0=p0*Math.cos(td),v0=p0*Math.sin(td);me+=6.2832*.23*K;let ad=Math.floor((1+Math.sin(me))*$*.003),pg=fe[(be-Re-ad+2*J)%J],mg=ge[(be-ke-ad+2*J)%J];++ce>=3&&(ce=0,_e=pg,z=mg),de+=(_e-de)*.3,ie+=(z-ie)*.3;let od=.5+.22*D+.2*Z;fe[be]=m0*D+ie*od,ge[be]=v0*D+de*od,be=(be+1)%J;let sd=de*.7*D,rd=ie*.7*D,nd=0,id=0;if(D>.01&&x>0){Ne+=K,Ne>10&&(Ne=0,et=(et+1)%W0.length),ot+=(.75+.25*Math.sin(Ne*.628)-ot)*P;for(let na=0;na<6;na++){let ea=Se[na];ea.f+=(hu(W0[et][na])-ea.f)*A,ea.ph1+=6.2832*ea.f*1.003*K,ea.ph2+=6.2832*ea.f*.997*K,ea.ph1>6283.2&&(ea.ph1-=6283.2),ea.ph2>6283.2&&(ea.ph2-=6283.2);let Jo=Math.sin(ea.ph1)+Math.sin(ea.ph2)+.25*Math.sin(ea.ph1*2);nd+=Jo*(1-ea.pan),id+=Jo*ea.pan}let qt=.022*ot*D*x;mt+=(nd*qt-mt)*.08,lt+=(id*qt-lt)*.08}else mt*=.999,lt*=.999;let ld=(mt+lt)*.5+(m0+v0)*.9+(sd+rd)*.5+(u0+f0)*.04,li=0,ci=0;for(let qt of Ze)li+=yo(qt,ld*.12);for(let qt of St)ci+=yo(qt,ld*.12);for(let qt of Vt)li=So(qt,li);for(let qt of co)ci=So(qt,ci);let cd=.15+.65*D;Xt+=(u0+m0+sd+mt+li*cd)*Tt,Wt+=(f0+v0+rd+lt+ci*cd)*Tt}xt[ga]=Math.tanh(Xt),ra[ga]=Math.tanh(Wt)}},l.connect(c),c.connect(X),g||h.connect(l)}async function U(){if(u=!u,u&&!h)try{i=new(window.AudioContext||window.webkitAudioContext),n=!0,I(i.destination)}catch{u=!1,t.textContent="This browser blocked audio";return}if(i){if(u&&!g&&i.state!=="running")try{await i.resume()}catch{}l.gain.setTargetAtTime(u?1:0,i.currentTime,.02)}e.setAttribute("aria-pressed",u?"true":"false"),t.textContent=u?"Sound on":"Sound off"}function G(X){e.setAttribute("aria-pressed",X?"true":"false"),t.textContent=X==null?"Turn on sound":X?"Sound on":"Sound off"}return e.addEventListener("click",()=>{if(o)for(let X of p)X();else U()}),{applySnd:E,silence:k,get audioActive(){return d&&!g},get soundOn(){return u},onKey(X){return p.add(X),()=>p.delete(X)},setKeyState:G,attach(X,$=X.destination){h||(i=X,n=!1,I($),l.gain.value=1,u=!0)},get output(){return c},setGain(X,$=0){if(m=X,!c)return;let V=i.currentTime;c.gain.cancelScheduledValues(V),$>0?(c.gain.setValueAtTime(c.gain.value,V),c.gain.linearRampToValueAtTime(X,V+$)):c.gain.setValueAtTime(X,V)},setPadGain(X){x=X},stop(){g||(g=!0,h&&h.disconnect(),i&&n&&i.suspend().catch(()=>{}))},resume(){g&&(g=!1,f=null,h&&h.connect(l),i&&n&&u&&i.resume().catch(()=>{}))}}}var hu,W0,uu=ve(()=>{hu=a=>440*Math.pow(2,(a-69)/12),W0=[[50,57,62,66,69,73],[47,54,59,62,66,69],[43,50,55,59,62,66],[45,52,57,61,64,69]]});import*as Ae from"./vendor/three-0.187.0/three.module.js";function Cx(a){let e;try{e=new Ae.WebGLRenderer({canvas:a,antialias:!1,powerPreference:"low-power",preserveDrawingBuffer:!0})}catch{return null}if(!e.getContext())return null;e.outputColorSpace=Ae.LinearSRGBColorSpace,e.setPixelRatio(1),e.setSize(96,72,!1);let t=new Ae.Scene,o=new Ae.PerspectiveCamera(gn,xn,.1,4e3),s={uTime:{value:0},uWave:{value:0},uLevel:{value:0},uWet:{value:0},uDetail:{value:0},uLevels:{value:4},uSmooth:{value:0},uDream:{value:0},uPx:{value:.1},uOp:{value:0},uSun:{value:ur.clone()}},r={uLevels:s.uLevels,uSmooth:s.uSmooth,uDream:s.uDream},n=new Ae.Mesh(new Ae.SphereGeometry(1500,32,16),new Ae.ShaderMaterial({uniforms:Object.assign({uSun:s.uSun},r),side:Ae.BackSide,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:dr+fu+"varying vec3 vDir; void main(){ vec3 d = normalize(vDir); vec3 c = d.y < 0.0 ? vec3(0.64,0.77,0.89) : skyCol(d); gl_FragColor = vec4(post(c), 1.0); }"}));n.renderOrder=-1,t.add(n);let i=new Ae.PlaneGeometry(2400,900,240,240);i.rotateX(-Math.PI/2);let l=new Ae.Mesh(i,new Ae.ShaderMaterial({uniforms:Object.assign({uSun:s.uSun,uTime:s.uTime,uWave:s.uWave,uLevel:s.uLevel,uDetail:s.uDetail},r),vertexShader:`
      uniform float uTime; uniform float uWave; uniform float uLevel;
      varying vec3 vW; varying vec3 vN; varying float vH;
      void wv(vec2 p, vec2 dir, float L, float A, float ph, inout float h, inout vec2 g){
        float k = 6.2832/L; float w = sqrt(9.8*k)*0.8; vec2 d = normalize(dir);
        float a = k*dot(d, p) - w*uTime + ph;
        h += A*sin(a); g += A*k*d*cos(a);
      }
      void main(){
        vec4 wp = modelMatrix*vec4(position, 1.0);
        vec2 p = wp.xz; float h = 0.0; vec2 g = vec2(0.0);
        float sw = 0.5 + 0.8*uWave;
        wv(p, vec2(0.10,1.0), 70.0, 0.50*sw, 0.0, h, g);
        wv(p, vec2(-0.25,1.0), 38.0, 0.28*sw, 1.7, h, g);
        wv(p, vec2(0.5,1.0), 21.0, 0.12, 4.1, h, g);
        wv(p, vec2(-0.7,0.8), 11.0, 0.03, 2.3, h, g);
        wv(p, vec2(0.35,0.94), 15.0, 0.06, 0.9, h, g);
        wv(p, vec2(-0.42,0.9), 27.0, 0.10*sw, 5.3, h, g);
        float damp = 1.0 - 0.85*smoothstep(-14.0, -1.0, p.y);
        h *= damp; g *= damp;
        wp.y += h + uLevel;
        vW = wp.xyz; vH = h; vN = normalize(vec3(-g.x, 1.0, -g.y));
        gl_Position = projectionMatrix*viewMatrix*wp;
      }`,fragmentShader:dr+fu+O0+`
      uniform float uTime; uniform float uDetail; uniform float uLevel;
      varying vec3 vW; varying vec3 vN; varying float vH;
      void main(){
        vec3 n = vN; vec2 q = vW.xz;
        float dist = length(vW.xz - cameraPosition.xz);
        float rip = uDetail*0.06*smoothstep(70.0, 6.0, dist);
        n.x += rip*(sin(q.x*1.37 + q.y*0.61 + uTime*1.3) + sin(q.y*2.71 - uTime*1.7 + q.x*0.93) + 0.6*sin(q.x*4.13 - q.y*3.07 + uTime*2.6));
        n.z += rip*(sin(q.y*2.29 - q.x*0.47 + uTime*1.1) + sin(q.x*3.11 - q.y*1.43 + uTime*2.0) + 0.6*sin(q.y*5.21 + q.x*2.17 - uTime*2.9));
        n = normalize(n);
        vec3 V = normalize(cameraPosition - vW);
        float fres = 0.05 + 0.95*pow(1.0 - max(dot(n, V), 0.0), 5.0);
        vec3 base = mix(vec3(0.10,0.42,0.48), vec3(0.02,0.13,0.25), smoothstep(8.0, 70.0, dist));
        base *= 0.75 + 0.35*max(dot(n, uSun), 0.0);
        vec3 R = reflect(-V, n); R.y = abs(R.y);
        vec3 c = mix(base, skyCol(R), fres);
        c += vec3(1.0,0.90,0.75)*pow(max(dot(R, uSun), 0.0), 200.0)*1.5;
        float zw = -1.0 + uLevel/0.067;
        float band = smoothstep(zw - 3.0, zw - 0.1, vW.z);
        float fn = hash(floor(vec2(vW.x*5.0, vW.z*8.0 - uTime*2.0)));
        float foam = band*smoothstep(0.45, 0.95, fn + band*0.5);
        foam = max(foam, smoothstep(0.45, 0.75, vH)*0.8*smoothstep(0.3, 0.9, hash(floor(vW.xz*4.0))));
        c = mix(c, vec3(0.97), clamp(foam, 0.0, 1.0));
        c = mix(c, vec3(0.68,0.80,0.92), smoothstep(150.0, 880.0, dist));
        gl_FragColor = vec4(post(c), 1.0);
      }`}));l.position.set(-600,0,-447),t.add(l);let c=new Ae.PlaneGeometry(2400,1700,120,140);c.rotateX(-Math.PI/2);let h=new Ae.Mesh(c,l.material);h.position.set(-600,0,-1747),t.add(h);let d=new Ae.Mesh(new Ae.PlaneGeometry(310,16,1,1),new Ae.ShaderMaterial({uniforms:Object.assign({uSun:s.uSun,uWet:s.uWet,uDetail:s.uDetail,uLevel:s.uLevel,uTime:s.uTime},r),vertexShader:"varying vec3 vW; void main(){ vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp; }",fragmentShader:dr+O0+`
      uniform vec3 uSun; uniform float uWet; uniform float uDetail; uniform float uLevel; uniform float uTime;
      varying vec3 vW;
      void main(){
        float g = hash(floor(vW.xz*vec2(36.0)));
        vec3 sand = vec3(0.87,0.77,0.57)*(0.93 + 0.12*g*(0.25 + 0.75*uDetail));
        float wet = smoothstep(uWet + 0.27, uWet + 0.19, vW.y);
        sand = mix(sand, vec3(0.56,0.47,0.35), wet);
        vec3 c = sand*(0.8 + 0.25*uSun.y);
        // swash: an irregular sheet of water and foam lapping up the sand, like the Atari surf line
        float wob = 0.06*sin(vW.x*0.35 + uTime*0.7) + 0.035*sin(vW.x*0.9 - uTime*0.9) + 0.02*sin(vW.x*2.1 + uTime*1.7);
        float edge = uLevel + 0.12 + wob;
        float under = smoothstep(edge + 0.004, edge - 0.02, vW.y);
        c = mix(c, mix(c*0.75, vec3(0.30,0.62,0.66), 0.55), under*0.85);
        float lip = smoothstep(edge - 0.04, edge - 0.006, vW.y)*smoothstep(edge + 0.02, edge, vW.y);
        float bits = step(0.5, hash(floor(vec2(vW.x*6.0, vW.z*9.0) + floor(uTime*3.0))));
        c = mix(c, vec3(0.97), clamp(lip*1.4, 0.0, 1.0)*(0.55 + 0.45*bits));
        float trail = under*smoothstep(edge - 0.14, edge - 0.03, vW.y)*step(0.78, hash(floor(vW.xz*vec2(5.0,8.0) + uTime*0.6)));
        c = mix(c, vec3(0.93), trail*0.8);
        float dist = length(vW.xz - cameraPosition.xz);
        c = mix(c, vec3(0.68,0.80,0.92), smoothstep(80.0, 250.0, dist));
        gl_FragColor = vec4(post(c), 1.0);
      }`}));d.rotation.x=-Math.PI/2-Math.atan(.067),d.position.set(95,8*.067,7),t.add(d);let u=(()=>{let W=(A,P)=>{let M=Math.imul(A,374761393)+Math.imul(P,668265263)|0;return M=Math.imul(M^M>>>13,1274126177),M^=M>>>16,(M>>>0)/4294967296},I=(A,P)=>{let M=Math.floor(A),T=Math.floor(P),L=A-M,q=P-T,Y=L*L*(3-2*L),oe=q*q*(3-2*q),ee=W(M,T),D=W(M+1,T),Z=W(M,T+1),O=W(M+1,T+1);return ee+(D-ee)*Y+(Z-ee)*oe+(ee-D-Z+O)*Y*oe},U=(A,P)=>{let M=0,T=.5,L=1;for(let q=0;q<5;q++)M+=T*I(A*L,P*L),L*=2.03,T*=.5;return M/.97},V=new Float32Array(113373),Q=new Float32Array(37791),K=new Float32Array(37791),le=[];for(let A=0;A<=170;A++)for(let P=0;P<=220;P++){let M=24+1576*Math.pow(P/220,1.7),T=-M,L=(12*Math.sin(M*.018)+7*Math.sin(M*.047+1.1)+3.5*Math.sin(M*.11+2)+18*(U(M*.012,3.3)-.5))*(1+M/500)*vt((M-30)/120),q=Math.max(0,M-30),Y=-1-q*(.6+.9*vt(q/1100))-L,oe=-30+460*Math.pow(A/170,1.4),ee=Y+oe,D=vt((M-35)/250)*(55+160*vt((M-250)/700))*(1-vt((M-850)/700))+4*(1-vt((M-1450)/150)),Z=1-Math.abs(2*U(T*.006+11,ee*.006)-1),O=D*(.3*vt((oe+1)/16)+.7*(1-Math.exp(-Math.max(0,oe)/120)))*(.65+.7*U(T*.012,ee*.012))*(.7+.5*Z),ae=(ee+1)*.067,re=1-vt((M-30)/60);O=O*(1-re)+(ae+.2+2*vt(oe/25)*vt((M-24)/30))*re;let se=vt(-oe/8);O=O*(1-se)-6*se;let j=A*221+P;V[j*3]=T,V[j*3+1]=O,V[j*3+2]=ee,Q[j]=O,K[j]=re}for(let A=0;A<170;A++)for(let P=0;P<220;P++){let M=A*221+P,T=M+1,L=M+220+1,q=L+1;le.push(M,T,L,T,q,L)}let _=new Ae.BufferGeometry;_.setAttribute("position",new Ae.BufferAttribute(V,3)),_.setIndex(le),_.computeVertexNormals();let H=_.attributes.normal.array,F=new Float32Array(37791*3),N=(A,P,M)=>[A[0]+(P[0]-A[0])*M,A[1]+(P[1]-A[1])*M,A[2]+(P[2]-A[2])*M];for(let A=0;A<37791;A++){let P=V[A*3],M=V[A*3+2],T=Q[A],L=1-H[A*3+1],q=N([.3,.35,.22],[.74,.63,.38],vt((U(P*.02+7,M*.02)-.42)/.22+T/320));q=N(q,[.46,.41,.36],vt((L-.3)/.25)),q=N(q,[.3,.28,.26],vt((3-T)/2.5)*(1-K[A])),q=N(q,[.87,.77,.57],K[A]*vt(((M+1)*.067+1.5-T)/1.2)),F[A*3]=q[0],F[A*3+1]=q[1],F[A*3+2]=q[2]}return _.setAttribute("aCol",new Ae.BufferAttribute(F,3)),new Ae.Mesh(_,new Ae.ShaderMaterial({uniforms:Object.assign({uSun:s.uSun,uLevel:s.uLevel,uTime:s.uTime},r),vertexShader:`attribute vec3 aCol; varying vec3 vW; varying vec3 vN; varying vec3 vC;
        void main(){ vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xyz; vN = normal; vC = aCol; gl_Position = projectionMatrix*viewMatrix*wp; }`,fragmentShader:dr+O0+`
        uniform vec3 uSun; uniform float uLevel; uniform float uTime;
        varying vec3 vW; varying vec3 vN; varying vec3 vC;
        void main(){
          vec3 n = normalize(vN); float sd = max(dot(n, uSun), 0.0);
          vec3 c = vC*(0.42 + 0.75*sd) + vec3(0.02,0.03,0.06)*(1.0 - sd);
          float fz = smoothstep(uLevel + 1.8, uLevel + 0.3, vW.y)*smoothstep(uLevel - 1.5, uLevel, vW.y);
          c = mix(c, vec3(0.96), fz*(0.55 + 0.45*hash(floor(vW.xz*1.5 + uTime*1.2))));
          float dist = length(vW.xz - cameraPosition.xz);
          c = mix(c, vec3(0.62,0.70,0.84), (1.0 - exp(-dist*0.0008))*0.86);
          gl_FragColor = vec4(post(c), 1.0);
        }`}))})();t.add(u);let f=W=>new Ae.ShaderMaterial({uniforms:Object.assign({map:{value:W}},r),transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:dr+"uniform sampler2D map; varying vec2 vUv; void main(){ vec4 t = texture2D(map, vUv); if (t.a < 0.02) discard; gl_FragColor = vec4(post(t.rgb), t.a); }"});function p(W){let I=document.createElement("canvas");I.width=256,I.height=128;let U=I.getContext("2d"),G=yi(W);for(let V=0;V<36;V++){let Q=36+G()*184,K=1-Math.abs(Q-128)/128,le=74-K*30+G()*22,_=14+G()*30*K+6,H=U.createRadialGradient(Q,le,0,Q,le,_);H.addColorStop(0,"rgba(255,255,255,0.95)"),H.addColorStop(.6,"rgba(255,255,255,0.6)"),H.addColorStop(1,"rgba(255,255,255,0)"),U.fillStyle=H,U.beginPath(),U.arc(Q,le,_,0,6.283),U.fill()}U.globalCompositeOperation="source-atop";let X=U.createLinearGradient(0,40,0,112);X.addColorStop(0,"rgba(190,196,214,0)"),X.addColorStop(1,"rgba(160,166,196,0.85)"),U.fillStyle=X,U.fillRect(0,0,256,128);let $=new Ae.CanvasTexture(I);return $.colorSpace=Ae.NoColorSpace,$}let m=[];[[110,-560,1,0],[170,-640,.7,420],[80,-520,1.3,900],[140,-700,.5,1250],[200,-600,.6,640]].forEach(([W,I,U,G],X)=>{let $=new Ae.Mesh(new Ae.PlaneGeometry(1,1),f(p(40+X)));$.scale.set(190-X*12,95-X*6,1),$.position.set(0,W,I),t.add($),m.push({m:$,sp:U*4,x0:G})});let g=260,x=new Float32Array(g*3),v=new Float32Array(g),w=yi(7);for(let W=0;W<g;W++)x[W*3]=w()*90-45,x[W*3+1]=w()*18,x[W*3+2]=6-w()*70,v[W]=w()*6.283;let S=new Ae.BufferGeometry;S.setAttribute("position",new Ae.Float32BufferAttribute(x,3)),S.setAttribute("aPh",new Ae.Float32BufferAttribute(v,1));let b=new Ae.Points(S,new Ae.ShaderMaterial({uniforms:{uTime:s.uTime,uOp:s.uOp,uPx:s.uPx},transparent:!0,depthWrite:!1,blending:Ae.AdditiveBlending,vertexShader:`uniform float uTime; uniform float uOp; uniform float uPx; attribute float aPh; varying float vA;
      void main(){ vec3 p = position; p.y = mod(p.y + uTime*0.25*(0.5 + fract(aPh)), 18.0); p.x += sin(uTime*0.2 + aPh)*1.5;
        vec4 mv = modelViewMatrix*vec4(p, 1.0); gl_PointSize = max(1.0, (140.0*uPx/-mv.z)*(0.6 + 0.4*sin(uTime*1.3 + aPh*3.0)));
        vA = uOp*(0.45 + 0.55*sin(uTime*0.9 + aPh*5.0)); gl_Position = projectionMatrix*mv; }`,fragmentShader:"varying float vA; void main(){ float a = smoothstep(0.5, 0.0, length(gl_PointCoord - 0.5))*max(vA, 0.0); gl_FragColor = vec4(vec3(1.0,0.92,0.98)*a, a); }"}));b.frustumCulled=!1,t.add(b);function y(W){let I=new Ae.BufferGeometry,U=[...W[0],...W[1],...W[2],...W[0],...W[2],...W[3]];return I.setAttribute("position",new Ae.Float32BufferAttribute(U,3)),I.computeVertexNormals(),I}let C=(W,I,U)=>new Ae.ShaderMaterial({side:Ae.DoubleSide,uniforms:Object.assign({uColor:{value:new Ae.Vector3(W,I,U)},uSun:s.uSun},r),vertexShader:"varying vec3 vN; void main(){ vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:dr+"uniform vec3 uColor; uniform vec3 uSun; varying vec3 vN; void main(){ float l = 0.6 + 0.45*abs(dot(normalize(vN), uSun)); gl_FragColor = vec4(post(uColor*l), 1.0); }"}),R=(W,I,U)=>new Ae.ShaderMaterial({side:Ae.DoubleSide,transparent:!0,depthWrite:!1,blending:Ae.AdditiveBlending,uniforms:{uColor:{value:new Ae.Vector3(W,I,U)},uA:{value:0}},vertexShader:"void main(){ gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"uniform vec3 uColor; uniform float uA; void main(){ gl_FragColor = vec4(uColor*uA, uA); }"});function E(W,I,U){let G=new Ae.Group,X=[],$=new Ae.Mesh(new Ae.SphereGeometry(1,12,8),U);$.scale.set(.16,.15,.55),G.add($);let V=new Ae.Mesh(new Ae.SphereGeometry(1,10,8),U);V.scale.set(.12,.12,.14),V.position.set(0,.06,-.5),G.add(V),G.add(new Ae.Mesh(y([[-.1,0,.4],[.1,0,.4],[.14,0,.75],[-.14,0,.75]]),U));for(let Q of[1,-1]){let K=new Ae.Group;K.scale.x=Q,G.add(K);let le=new Ae.Group;le.position.set(.1,.02,-.05),K.add(le),le.add(new Ae.Mesh(y([[0,0,-.22],[0,0,.18],[.9,0,.14],[.9,0,-.2]]),W));let _=new Ae.Group;_.position.set(.9,0,0),le.add(_),_.add(new Ae.Mesh(y([[0,0,-.2],[0,0,.14],[.6,0,.08],[.62,0,-.14]]),W)),_.add(new Ae.Mesh(y([[.6,0,-.14],[.6,0,.08],[.95,0,-.02],[.98,0,-.08]]),I)),X.push({inner:le,outer:_})}return G.scale.setScalar(.5),t.add(G),{grp:G,wings:X}}let k=E(C(.84,.86,.9),C(.12,.12,.14),C(1,1,1)),B=[[.35,.9,1],[1,.4,.9],[.6,.5,1]].map((W,I)=>{let U=R(...W),G=E(U,U,U);return G.mat=U,G.delay=.45*(I+1),G});return{r:e,scene:t,cam:o,sky:n,U:s,clouds:m,gull:k,ghosts:B,w:96,hist:[],v:new Ae.Vector3,d:new Ae.Vector3}}function pu(a,e){a.grp.position.set(e.x,e.y,e.z),a.grp.rotation.set(.15,e.ry,e.rz);for(let t of a.wings)t.inner.rotation.z=e.flap*.55+.05,t.outer.rotation.z=e.flap*.35-.3*e.gl}function G0(a,e,t){a.position.set(Math.sin(e*.031)*5*t,2.2+t*(.9+.5*Math.sin(e*.047)),10+t),a.rotation.set(.0367-t*.03,t*(.5+.12*Math.sin(e*.023)),t*.07*Math.sin(e*.037),"YXZ"),a.updateMatrixWorld()}function mu(a,e){let t=null;try{t=Cx(e)}catch{t=null}if(!t)return null;let o=r=>a.reduceMotion?0:vt((r-.3)/.6);function s(r,n){let i=t,l=i.U,c=i.cam,h=Math.max(240,Math.min(1800,Math.round((e.clientWidth||640)*(window.devicePixelRatio||1)))),d=vt(n),u=16,f=Math.round(96*Math.pow(h/96,Math.round(d*u)/u));f!==i.w&&(i.w=f,i.r.setSize(f,Math.round(f*.75),!1),e.style.imageRendering=f<h*.7?"pixelated":"auto");let p=o(n);l.uLevels.value=4+60*n*n,l.uSmooth.value=vt((n-.55)/.4),l.uDetail.value=vt((n-.25)/.6),l.uDream.value=p,l.uOp.value=vt((n-.4)/.4),l.uPx.value=f/800,l.uTime.value=r,l.uWave.value=a.waveL,l.uLevel.value=-.05+.16*a.waveL,l.uWet.value=-.05+.16*a.wetMax,G0(c,r,p),i.sky.position.copy(c.position);for(let v of i.clouds)v.m.position.x=((v.x0+r*v.sp)%1600+1600)%1600-800,v.m.quaternion.copy(c.quaternion);let m=null,g=a.gpos;if(g){let v=i.v.set(g.x/384*2-1,1-(g.y+a.bobV)/240*2,.5).unproject(c),w=i.d.copy(v).sub(c.position).normalize(),S=12;for(w.y<0&&(S=Math.min(S,(c.position.y-.8)/-w.y)),m={t:r,x:c.position.x+w.x*S,y:c.position.y+w.y*S,z:c.position.z+w.z*S,ry:Math.max(-.9,Math.min(.9,-g.vx*.015)),rz:Math.max(-.6,Math.min(.6,-g.vx*.01)),flap:a.flapV,gl:a.glideAmt},i.gull.grp.visible=!0,pu(i.gull,m),i.hist.push(m);i.hist.length&&i.hist[0].t<r-2;)i.hist.shift()}else i.gull.grp.visible=!1,i.hist.length=0;let x=vt((n-.45)/.4);for(let v of i.ghosts){let w=null;for(let S=i.hist.length-1;S>=0;S--)if(i.hist[S].t<=r-v.delay){w=i.hist[S];break}v.grp.visible=!!w&&x>0,v.grp.visible&&(pu(v,w),v.mat.uniforms.uA.value=x*(.42-v.delay*.2))}i.r.render(i.scene,c)}return{renderGL:s,drift:o,camera:t.cam,renderer:t.r}}var dr,fu,O0,ur,gn,xn,vu=ve(()=>{mn();Si();dr=`
uniform float uLevels; uniform float uSmooth; uniform float uDream;
vec3 post(vec3 c){
  c = clamp(c, 0.0, 1.0);
  vec3 g = pow(c, vec3(0.85))*vec3(1.02,0.96,1.07) + vec3(0.035,0.015,0.06);
  c = mix(c, clamp(g, 0.0, 1.0), uDream);
  vec3 q = floor(c*uLevels + 0.5)/uLevels;
  return mix(q, c, uSmooth);
}`,fu=`
uniform vec3 uSun;
vec3 skyCol(vec3 d){
  d = normalize(d);
  float h = clamp(d.y, 0.0, 1.0);
  vec3 c = mix(vec3(0.68,0.80,0.92), vec3(0.11,0.25,0.56), pow(h, 0.5));
  float s = max(dot(d, uSun), 0.0);
  c += vec3(1.0,0.80,0.55)*pow(s, 12.0)*(0.18 + 0.18*uDream);
  c += vec3(1.0,0.72,0.86)*pow(s, 4.0)*0.07*uDream;
  c += vec3(1.0,0.96,0.88)*smoothstep(0.9990, 0.9996, s)*1.6;
  return c;
}`,O0="float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }",ur=new Ae.Vector3(-.2,.17,-.96).normalize(),gn=50,xn=4/3});function wu(a,e,t,o,s){let r=[],n={};function i(b,y,C){let R={node:b,orig:b.textContent,alt:y,delay:C,state:0,anim:null,dirty:!1};return r.push(R),R}i(t("title"),"Strange Loop Over Ocean",0),i(t("eyebrow"),"Then \u21C4 now \xB7 the same forty lines",.6),i(t("subText"),Fx,1.2),["Line","Tide","Then","Now","Years"].forEach((b,y)=>i(e.querySelectorAll(".watch span")[y],b,1.8+y*.25)),i(t("listTitle"),"Listen",2.4),i(t("fixLabel"),"Line 120",2.6),i(t("fixOn"),"Mended",2.7),i(t("fixOff"),"As it was",2.8),Ei.forEach(([b],y)=>{n[b]=i(o[b].lastChild," "+kx[b],3+y*.14)});for(let[b,y,C]of Lx){let R=document.createElement("span"),E=document.createElement("b"),k=document.createTextNode("");R.className="ln",R.append(E,k),o[b].after(R);let B=3+Ei.findIndex(([W])=>W===b)*.14+.07;i(E,String(y),B),i(k," "+C,B)}i(t("notesTitle"),"What the listener was doing",3.4),e.querySelectorAll(".notes .n").forEach((b,y)=>{let C=3.8+y*.7;i(b.querySelector("dt"),xu[y][0],C),i(b.querySelector("dd"),xu[y][1],C+.1)});let l=!1,c=0;function h(b){let y=a.dreamTarget&&a.depth>=1.9;y!==l&&(l=y,c=b,e.classList.toggle("dream",y));let C=l?1:0,R=b-c;for(let E of r){if(E.anim&&E.anim.target!==C&&(E.anim=null,E.dirty=!0),!E.anim&&(E.state!==C||E.dirty)&&(E.dirty||R>=(C?E.delay*4:E.delay*.15))){let G=E.node.textContent,X=C?E.alt:E.orig,$=Math.max(G.length,X.length),V=new Float32Array($);for(let Q=0;Q<$;Q++)V[Q]=.12+.5*(Q/$)+.38*Math.random();E.anim={t0:b,from:G,to:X,target:C,L:$,th:V,seed:Math.random()*997|0,quick:E.dirty}}if(!E.anim)continue;let k=E.anim,B=a.reduceMotion?0:k.target&&!k.quick?Math.min(7,2.5+k.to.length*.012):.8,W=B?(b-k.t0)/B:1;if(W>=1){E.node.textContent=k.target?E.alt:E.orig,E.state=k.target,E.anim=null,E.dirty=!1;continue}let I=Math.floor(b*6),U="";for(let G=0;G<k.L;G++){let X=k.th[G],$=k.to[G]||"",V=k.from[G]||"";if(W>=X)U+=$;else if(W>=X-.16){let Q=$||V;U+=Q===" "||Q===`
`||Q===""?Q:gu[(G*31+I*17+k.seed)%gu.length]}else U+=V}E.node.textContent!==U&&(E.node.textContent=U)}}let d=()=>r.every(b=>!b.anim&&b.state===(l?1:0));function u(b){let y=" IF RND(0)>0.8 THEN FOR D=10 TO 5 STEP -1:SOUND 1,"+(b?"D":"0")+",10,INT(RND(0)*10):NEXT D:SOUND 1,0,0,0",C=n[120];C.orig=y,C.state===0&&!C.anim&&(C.node.textContent=y)}let f=t("bgsmear"),p=f.getContext("2d"),m=document.createElement("canvas"),g=m.getContext("2d"),x=e.querySelector(".tube"),v=0,w=-1;function S(b,y){v=l?Math.min(1,v+b/30):Math.max(0,v-b/3);let C=vt(v);if(a.aDeep=C,C!==w){w=C,e.style.setProperty("--sg-frameA",(1-C).toFixed(3));let le=C>.001?`radial-gradient(ellipse 50% 50% at 50% 50%, #000 ${(100-50*C).toFixed(1)}%, transparent 100%)`:"none";x.style.maskImage=le,x.style.webkitMaskImage=le,f.style.opacity=C.toFixed(3)}if(C<=.001)return;let R=e.getBoundingClientRect(),E=R.width||1,k=R.height||1,B=192,W=Math.max(64,Math.round(B*k/E));(f.width!==B||f.height!==W)&&(f.width=m.width=B,f.height=m.height=W);let I=x.getBoundingClientRect(),U=(I.left-R.left)/E*B,G=(I.top-R.top)/k*W,X=I.width/E*B,$=I.height/k*W,V=U+X/2,Q=G+$/2;g.clearRect(0,0,B,W),g.drawImage(f,0,0),p.globalAlpha=1,p.fillStyle="#0d0f1f",p.fillRect(0,0,B,W);let K=a.reduceMotion?1:1.03;if(p.globalAlpha=.965,p.drawImage(m,V-V*K,Q-Q*K,B*K,W*K),p.globalAlpha=1,y>0)try{p.drawImage(s,U,G,X,$)}catch{}}return{updateChrome:h,updateOuter:S,setLine120:u,textSettled:d,get chromeOn(){return l},get outer(){return v}}}var gu,kx,Lx,Fx,xu,bu=ve(()=>{mn();N0();gu="\u2571\u2572\u2500\u2502\u2588\u2593\u2592\u2591\u2665\u25C6\u25C7\u25CF\u25CB\u25E2\u25E3\u25E4\u25E5\u259A\u259E\u221E",kx={10:"DIM PLACE$(\u221E)",20:'PLACE$="\u2572\u2571\u2500\u2500"',30:"SMALL=1:WONDER=10:WHOEVER=10",40:"GRAPHICS \u221E:POKE THEN,HERE:POKE NOW,HERE",50:"SETCOLOR SKY,DUSK:SETCOLOR GULL,LIGHT",60:'PRINT #6;"the ocean, remembering"',70:"R=INT(RND(0)*EVERYTHING)",80:"POSITION HERE,NOW",90:"FOR TIDE=0 TO 10",100:"SOUND 0,TIDE,NOISE,BREATH",110:"FOR A=1 TO 50:NEXT ATTENTION",120:"IF NOISE>0.8 THEN LISTEN:LISTEN:CALL IT SURF",130:"GOSUB 200: REM GO BACK",140:"NEXT TIDE",150:"FOR TIDE=10 TO 0 STEP -LETTING GO",160:"SOUND NO SUCH SHORE,TIDE,8,4",170:"FOR A=1 TO 50:NEXT \u25C6",175:"IF WONDER>0.8 THEN CALL:ECHO:ECHO:ECHO\u2026",180:"FOR H=1 TO 10:NEXT HAND",185:"GOSUB 200",190:"NEXT TIDE",195:"GOTO 70: REM THERE IS NO LINE AFTER THIS",200:"GOSUB 300: REM BACK AGAIN, OLDER",210:"POSITION THEN,NOW",220:"PRINT #6;GULL$(ANY,ANY+1)",230:"YEARS=YEARS+2:IF YEARS=MANY THEN YEARS=1",240:"RETURN, CHANGED",300:"IF COMPLETE THEN RETURN",310:"GOSUB WHOEVER IS WATCHING: REM ONE LEVEL UP",320:'PRINT #6;"\u2665\u2665": REM ERASING IS ALSO A MARK',330:"A=CLIFFS+1",340:"B=COLD WATER+1",350:"COAST=COAST+LOW LIGHT",360:"IF MISSING THEN ASK THE CHILD",370:"IF TOOL>HAND THEN GIVE IT BACK",380:"TOOL=TOOL+EVERY GRAIN",390:"IF FILLED IN THEN LEAVE A GAP",400:"IF WAVE<>OCEAN THEN LOOK AGAIN",410:"RETURN TO 10"},Lx=[[350,355,"REM THERE WAS NO INSTRUCTION FOR THE LIGHT"]],Fx=`Forty lines went into a machine and a coastline came out, most of it supplied by whoever was listening.

Left running, the machine on this page will draw the whole coast.

Between them, the two machines leave something out.`,xu=[["10, 20",`Some things are handed to us in very small forms, at an age when we have no idea how much we have been given. A song taped off the radio. A map printed inside the lid of a game box. A page of instructions for making a world.

This one came in about forty lines of BASIC.

The world was four characters and a hiss.`],["100, 120",`The hiss was never the sea. A sound chip makes noise and the program slides its pitch up and down. That is the sum of what it knows about water.

A child listening to it hears surf.

And once there is surf, there has to be somewhere for it to break.`],["20, 220",`The gull is a V and then a flat line. Wings down, wings out. It is no particular gull, which gives it the considerable advantage of being any gull at all.

Of the beach there is no sign.

There is very little on the screen to contradict whatever coast a person brings to it. Perhaps this is how something you have never seen before can look so much like somewhere you remember.`],["300 to 360",`There are things true of a program that are nowhere in its instructions.

To find them you have to go up a level, to whoever is watching. A child, knowing very little about what a computer ought to be capable of, is wonderfully generous about what this one has managed.

There are cliffs. The water is cold. The light is coming in low from the west.

There is no instruction for the light.`],["200 to 240",`Decades later, the lines can be typed in again, exactly as they were. The machine will do exactly what it did.

The beach is harder to reproduce.

The ear that made it has had another thirty or forty years of listening. It knows things now. How far away a coast like that is. How late in the day the light has to come for the water to look that way. Who ought to be standing there too.

All of this gets into the picture.`],["150, 160",`It is a curious thing to miss a place you made up.

More curious still to find that, given everything you once needed to make it, you can no longer make it quite that way.

There is nowhere to go back to. There is a sound, a particular slant of light, a way of hearing that was once entirely ordinary.

The ache of it is mild and has a good deal of pleasure in it. Hearing the hiss again helps for a little while.

It settles nothing.`],["370 to 390",`We have machines now that can supply the cliffs, the light, the wet sand, the small dark places in the sand where the water has just been.

This page is one of them. Leave it running and it will finish the coast.

There is a great deal of pleasure in watching it happen. There is also the small difficulty of knowing when to ask it to stop.

Somewhere in the work the machine has taken over was the part where the beach became yours.`],["195, 400",`At line 195 the program goes back to line 70.

The tide comes in and goes out for as long as anyone cares to leave the machine on.

It may be that we have divided this up too neatly, into a program, a child and a grown-up remembering the child. A wave, after all, is something the whole ocean is doing.

Here is one small motion of it, passing through a book, a sound chip, a child's head, the same head many years later, and now, for a little while, yours.

There is no need to give it an ending.

Somewhere back at line 70 the water is coming in again.`]]});var yu={};ia(yu,{createIntro:()=>zx});import*as Wa from"./vendor/three-0.187.0/three.module.js";function Dx(a,e){if(a==="geographic")return Math.PI/2;let t=B0(ur,Math.PI/2);return Math.PI/2+(t-e)*Math.PI/180}function B0(a,e){let t=a.x*Math.cos(e)+a.z*Math.sin(e),o=-a.x*Math.sin(e)+a.z*Math.cos(e);return(Math.atan2(t,-o)*180/Math.PI+360)%360}function zx({container:a,morphSpeed:e=1,externalSound:t=!1,audio:o=null}={}){let{root:s,$:r}=su(a),n=ou(),i={now:n.now,reduceMotion:!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches),sndQ:new hr,depth:0,dreamTarget:!1,aMix:0,aRich:0,aDeep:0,gullPan:0},l=Math.max(.01,Number(e)||1);s.style.setProperty("--sg-speed",String(l));let c=r("gl"),h=r("scan"),d=s.querySelector(".tube"),u=lu(i,r("scr")),f=du(i,{button:r("kSound"),label:r("sLabel"),external:t||!!o});o&&f.attach(o.context,o.destination);let p=mu(i,c),m=cu(i,u,f,r),g=wu(i,s,r,m.lineEls,c),x=p?2:1,v=r("memLabel"),w=r("memBar"),S="",b=!1;function y(){if(b)return;let ne=i.depth,xe=i.dreamTarget,pe;ne<=0?pe="As it ran":ne<1?pe=xe?"Remembering":"Fading":ne<1.12&&x>1?pe=xe?"As imagined then":"Fading":ne<x?pe=xe?"Filling in":"Fading":pe=x>1?"As imagined now":"As imagined then",pe!==S&&(S=pe,v.textContent=pe),w.style.width=(ne/2*100).toFixed(1)+"%"}let C=`color ${10/l}s ease,background-color ${10/l}s ease,border-color ${10/l}s ease`,R=2/3,E=0;function k(ne,xe){return clearTimeout(E),w.style.transition=xe>0?`${C},width ${xe}s ease-in-out`:"",w.offsetWidth,w.style.width=ne.toFixed(2)+"%",new Promise(pe=>{E=setTimeout(()=>{w.style.transition="",pe()},xe*1e3)})}let B={get held(){return b},get ratio(){return R},extend({ratio:ne=2/3,duration:xe=1.5}={}){return b=!0,R=os(ne),k(R*100,xe)},setProgress(ne,xe=0){return b=!0,k((R+(1-R)*os(ne))*100,xe)},setLabel(ne){b=!0,v.textContent=ne},reset({duration:ne=1.5}={}){return b?k(i.depth/2*100,ne).then(()=>{b=!1,S="",y()}):Promise.resolve()},elements:{bar:w,track:w.parentElement,label:v}},W=new Set,I=new Set,U="ran";function G(){return i.dreamTarget&&i.depth>=x&&(x<2||g.outer>=1)?"settled":g.chromeOn?"frameFading":!i.dreamTarget&&i.depth<=0&&g.outer<=0?"ran":"morphing"}function X(){let ne=G();if(ne!==U){U=ne;for(let xe of W)xe(ne)}}let $=i.now(),V=$,Q=0,K=0,le=0,_=0,H=!1;function F(){let ne=i.now(),xe=Math.min(.1,Math.max(0,ne-$));$=ne,V=ne,m.flush(ne);let pe=xe*l;K+=pe,i.dreamTarget?i.depth=i.depth<1?Math.min(1,i.depth+pe/3):Math.min(x,i.depth+pe/60):i.depth=i.depth>1?Math.max(1,i.depth-pe/1.5):Math.max(0,i.depth-pe/2.5);let Se=i.depth;i.aMix=vt(Math.min(1,Se)),i.aRich=os((Se-1.12)/.88),u.updateDynamics(ne,xe),i.gullPan=i.gpos?(i.gpos.x-192)/170:0;let Ne=u.disp.mode===1,et=os((Se-1.12)/.88);Q=et;let ot=Ne&&p?vt((Se-1.12)/.1):0;ot>0?(c.style.opacity=ot.toFixed(3),p.renderGL(ne,et)):c.style.opacity!=="0"&&(c.style.opacity="0"),h.style.opacity=(ot*(1-vt((et-.1)/.5))).toFixed(3),ot<1&&(i.dirty||Ne&&Se>0)&&u.render(ne,Ne?vt(Math.min(1,Se)):0),y(),g.updateChrome(K),g.updateOuter(pe,ot),X(),le=requestAnimationFrame(F)}let N=r("vReal"),A=r("vDream");function P(ne){i.dreamTarget=ne,N.setAttribute("aria-pressed",ne?"false":"true"),A.setAttribute("aria-pressed",ne?"true":"false"),i.dirty=!0}let M=ne=>()=>{let xe=i.dreamTarget;if(P(ne),xe!==ne)for(let pe of I)pe(ne?"imagined":"ran")};N.addEventListener("click",M(!1)),A.addEventListener("click",M(!0));let T=r("fixOn"),L=r("fixOff");function q(ne){m.setFix(ne),T.setAttribute("aria-pressed",ne?"true":"false"),L.setAttribute("aria-pressed",ne?"false":"true"),g.setLine120(ne)}T.addEventListener("click",()=>q(!0)),L.addEventListener("click",()=>q(!1)),q(!0);let Y=s.querySelector(".sgo-scroll"),oe=s.querySelector(".grid"),ee=s.querySelector(".tv"),D=16,Z=200;function O(){d.style.maxWidth="";let ne=s.getBoundingClientRect(),xe=d.getBoundingClientRect(),pe=ee.getBoundingClientRect(),Se=oe.getBoundingClientRect().top-ne.top+Y.scrollTop+(xe.top-pe.top),Ne=pe.bottom-xe.bottom,et=Math.max(Z,(ne.height-Se-Ne-D)*4/3);et<xe.width&&(d.style.maxWidth=et.toFixed(1)+"px")}let ae=new ResizeObserver(O);ae.observe(s),ae.observe(s.querySelector("header")),document.fonts&&document.fonts.ready.then(O),u.readyScreen(["READY"],1),u.render(i.now(),0),m.run();function re(){_=setInterval(m.pump,15),$=i.now(),le=requestAnimationFrame(F)}re();let se=new Wa.PerspectiveCamera(gn,xn,.1,4e3),j=ne=>[ne.x,ne.y,ne.z];function te({mapping:ne="sun",sunAzimuthDeg:xe=Px,targetDistance:pe=100}={}){G0(se,V,p?p.drift(Q):0);let Se=new Wa.Vector3(0,0,-1).applyQuaternion(se.quaternion),Ne=new Wa.Vector3(0,1,0).applyQuaternion(se.quaternion),et=se.position.clone().addScaledVector(Se,pe),ot=Dx(ne,xe),mt=new Wa.Matrix4().makeRotationY(ot),lt=new Wa.Matrix4().makeTranslation(-Ti.x,-Ti.y,-Ti.z).premultiply(mt),J=se.position.clone().applyMatrix4(lt),fe=et.clone().applyMatrix4(lt),ge=Se.clone().transformDirection(mt),be=Ne.clone().transformDirection(mt),_e=ur.clone().transformDirection(mt),z=new Wa.Quaternion().setFromRotationMatrix(mt).multiply(se.quaternion),ce=180/Math.PI,de=new Wa.Vector3().crossVectors(ge,new Wa.Vector3(0,1,0)).normalize(),ie=Math.asin(Math.max(-1,Math.min(1,-be.dot(de))))*ce;return{position:j(se.position),target:j(et),up:j(Ne),quaternion:se.quaternion.toArray(),fov:gn,aspect:xn,near:.1,far:4e3,sun:j(ur),beach:{position:j(J),target:j(fe),up:j(be),quaternion:z.toArray(),fov:gn,aspect:xn,yaw:B0(Se,ot),pitch:Math.asin(ge.y)*ce,roll:ie,sun:{direction:j(_e),azimuth:B0(ur,ot),elevation:Math.asin(_e.y)*ce}},toBeach:{matrix:lt.toArray(),rotationY:ot,atariOrigin:j(Ti),beachOrigin:[0,0,0],scale:1,mapping:ne}}}let we={root:s,glCanvas:c,get view(){return i.dreamTarget?"imagined":"ran"},setView(ne){P(ne==="imagined")},onViewChange(ne){return I.add(ne),()=>I.delete(ne)},get phase(){return U},onPhase(ne){return W.add(ne),()=>W.delete(ne)},monitorRect(){return d.getBoundingClientRect()},cameraPose:te,stop(){H||(H=!0,cancelAnimationFrame(le),clearInterval(_),le=_=0,n.stop(),f.stop())},resume(){H&&(H=!1,n.resume(),f.resume(),re())},setPaused(ne){ne?we.stop():we.resume()},get stopped(){return H},get soundGain(){return f.output},setSoundGain(ne,xe=0){f.setGain(ne,xe)},setPadGain(ne){f.setPadGain(ne)},onSoundKey(ne){return f.onKey(ne)},attachAudio(ne,xe){f.attach(ne,xe)},setSoundKeyState(ne){f.setKeyState(ne)},meter:B,chromeElements(){return[...s.querySelectorAll("[data-sg-part]")]},scroller:Y,scrollToTop(){Y.scrollTop=0},dispose(){we.stop(),ae.disconnect(),p&&p.renderer.dispose(),s.remove()},_debug:{state:()=>({depth:i.depth,outer:g.outer,chromeOn:g.chromeOn,phase:U,t:V,p:Q,textSettled:g.textSettled(),mt:K}),setDepth(ne){i.depth=ne}}};return we}var Ti,Px,Su=ve(()=>{mn();ru();Si();N0();uu();vu();bu();Ti=new Wa.Vector3(0,0,-1),Px=236});function Tu(a){let e=Hx;if(a<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++){let[o,s]=e[t],[r,n]=e[t-1];if(a<=o)return n+(s-n)*(a-r)/(o-r)}return e[e.length-1][1]}function Nx(a,e,t){if(a<=0)return 0;let o=1/e,s=a<=o?.07:.09,r=Math.exp(-((a-o)**2)/(2*s*s*o*o));return Eu*Eu*Math.pow(2*Math.PI,-4)*Math.pow(a,-5)*Math.exp(-1.25*Math.pow(o/a,4))*Math.pow(t,r)}function Wx(a=Ca){let e=a.SAMPLES,t=a.DURATION,o=1/t,s=new Float64Array(e/2);for(let r of a.TRAINS){let n=new Float64Array(e/2),i=0;for(let c=1;c<e/2;c++)n[c]=Nx(c*o,r.Tp,r.gamma),i+=n[c]*o;let l=r.Hs*r.Hs/16/i;for(let c=1;c<e/2;c++)s[c]+=n[c]*l}return{S:s,df:o}}function I0(a,e,t){let o=a.length;for(let s=1,r=0;s<o;s++){let n=o>>1;for(;r&n;n>>=1)r^=n;if(r^=n,s<r){let i=a[s];a[s]=a[r],a[r]=i,i=e[s],e[s]=e[r],e[r]=i}}for(let s=2;s<=o;s<<=1){let r=t*2*Math.PI/s,n=Math.cos(r),i=Math.sin(r);for(let l=0;l<o;l+=s){let c=1,h=0;for(let d=0;d<s/2;d++){let u=l+d,f=u+s/2,p=a[f]*c-e[f]*h,m=a[f]*h+e[f]*c;a[f]=a[u]-p,e[f]=e[u]-m,a[u]+=p,e[u]+=m;let g=c*n-h*i;h=c*i+h*n,c=g}}}}function Ox(a=Ca){let e=a.SAMPLES,t=a.DURATION,{S:o,df:s}=Wx(a),r=We(a.SEED),n=()=>{let c=Math.max(r(),1e-12),h=r();return Math.sqrt(-2*Math.log(c))*Math.cos(2*Math.PI*h)},i=new Float64Array(e),l=new Float64Array(e);for(let c=1;c<e/2;c++){let h=Math.sqrt(o[c]*s);i[c]=h*n(),l[c]=h*n()}return I0(i,l,1),{re:i,im:l,dt:t/e}}function Gx(a,e){let t=a.length,o=[];for(let l=0;l<t;l++){let c=a[l],h=a[(l+1)%t];c<0&&h>=0&&o.push(l+c/(c-h))}let s=[],r=[],n=[];for(let l=0;l<o.length;l++){let c=o[l],h=l+1<o.length?o[l+1]:o[0]+t,d=-1,u=-1/0,f=1/0;for(let w=Math.ceil(c);w<=Math.floor(h);w++){let S=a[w%t];S>u&&(u=S,d=w),S<f&&(f=S)}let p=a[(d-1+t)%t],m=u,g=a[(d+1)%t],x=p-2*m+g,v=x<0?Math.max(-.5,Math.min(.5,.5*(p-g)/x)):0;s.push(((d+v)*e+t*e)%(t*e)),r.push(u-f),n.push((h-c)*e)}let i=s.map((l,c)=>c).sort((l,c)=>s[l]-s[c]);return{t:i.map(l=>s[l]),H:i.map(l=>r[l]),Tz:i.map(l=>n[l])}}function Bx(a,e=Ca){let t=a.re.length,o=a.dt,s=new Float64Array(t),r=new Float64Array(t);for(let v=0;v<t;v++)s[v]=a.re[v]*a.re[v]+a.im[v]*a.im[v];I0(s,r,-1);let[n,i]=e.IG_BAND,l=1/(t*o);for(let v=0;v<t;v++){let w=Math.min(v,t-v)*l,S=w<n?0:w>i?Math.max(0,Math.cos(Math.min(1,(w-i)/i)*Math.PI*.5))**2:1;s[v]*=S/t,r[v]*=S/t}I0(s,r,1);let c=1-Math.exp(-o/e.IG_RESPONSE),h=0,d=new Float64Array(t);for(let v=0;v<2;v++)for(let w=0;w<t;w++)h+=(s[w]-h)*c,d[w]=h;let u=0;for(let v=0;v<t;v++)u+=d[v];u/=t;let f=0;for(let v=0;v<t;v++)d[v]-=u,f+=d[v]*d[v];let p=Math.sqrt(f/t)||1,m=Math.round(e.BIN/o),g=Math.round(t*o/e.BIN),x=new Float32Array(g);for(let v=0;v<g;v++)x[v]=d[v*m]/p;return x}function _u(a=Ca){let e=Ox(a),t=Gx(e.re,e.dt),o=Bx(e,a),s=a.DURATION,r=t.t.length,n=o.length,i=Math.max(r+1,n),l=new Float32Array(i*2*4),c=i*4,h=Math.round(a.BEAT_MEMORY/a.BIN),d=-1;for(let u=0;u<n;u++){let f=u*a.BIN;for(;d+1<r&&t.t[d+1]<=f;)d++;let p=-1/0;for(let m=0;m<=h;m++)p=Math.max(p,o[(u-m+n)%n]);l[c+u*4]=d,l[c+u*4+1]=o[u],l[c+u*4+2]=p}for(let u=0;u<r;u++){let f=Math.fround(t.t[u]),p=u+1<r?t.t[u+1]:t.t[0]+s,m=f/a.BIN,g=Math.floor(m),x=m-g;l[u*4]=f,l[u*4+1]=t.H[u],l[u*4+2]=p-t.t[u],l[u*4+3]=o[g%n]*(1-x)+o[(g+1)%n]*x}return{duration:s,count:r,bins:n,bin:a.BIN,width:i,table:l,waves:t,beat:o}}var Ca,To,Hx,Eu,_i=ve(()=>{Qt();Ca={DURATION:4096,SAMPLES:65536,TRAINS:[{Hs:2.25,Tp:13,gamma:3.3},{Hs:.9,Tp:17,gamma:7}],TP:13,SEED:20261211,IG_BAND:[1/400,1/25],IG_RESPONSE:20,BEAT_MEMORY:150,BIN:1},To=Math.sqrt(Ca.TRAINS.reduce((a,e)=>a+e.Hs*e.Hs,0)),Hx=[[1,9],[To,Ca.TP],[4.6,15]];Eu=9.81});function Au(a,e,t){let o=rt.ENTRAIN[0]+(rt.ENTRAIN[1]-rt.ENTRAIN[0])*t,s=.5*Math.max(Math.min((rt.PLUME[0]+(rt.PLUME[1]-rt.PLUME[0])*t)*a,e),.01);return{V:o*a*a*a/(4*Math.max(e,.02)*s),tau:s/rt.RISE}}function Mu(a){let e=Math.min(Math.max(a,0),.999);return 2*e/(1-e)*rt.BUBBLE/((1-rt.ASYM)*1.5)}function pr(a,e,t){let o=fr((t-a)/(e-a),0,1);return o*o*(3-2*o)}function mr(a,e,t){let o=a.data,s=a.n-1;for(;s>0&&e<o[4*s+t];)s--;return 4*s}function ns(a,e){let t=a.clock;if(!t)return e;let o=mr(t,e,0),s=t.data;return s[o+1]+(e-s[o])*s[o+3]}function Cu(a,e){let t=a.clock;if(!t)return e;let o=mr(t,e,1),s=t.data;return s[o]+(e-s[o+1])*s[o+2]}function vr(a,e){let t=a.clock;if(!t)return 1;let o=Ee.PERIOD_MEMORY,s=mr(t,e,0);return s===mr(t,e-o,0)?t.data[s+2]:o/(ns(a,e)-ns(a,e-o))}function Ri(a,e,t){let o=Math.floor((e+.5)/a.count),s=(e-o*a.count)*4,r=a.table;return t[0]=r[s]+o*a.duration,t[1]=r[s+1],t[2]=r[s+2],t[3]=r[s+3],t}function wn(a,e,t=[0,0,0,0]){Ri(a,e,t),t[1]*=a.energy??1;let o=a.clock;if(o){let s=t[0],r=mr(o,s,1),n=o.data;t[0]=n[r]+(s-n[r+1])*n[r+2],t[2]=r===mr(o,s+t[2],1)?t[2]*n[r+2]:Cu(a,s+t[2])-t[0]}return t}function ls(a,e){return Cu(a,Ri(a,e,q0)[0])}function V0(a,e){let t=Math.floor((e+.5)/a.count);return a.table[(e-t*a.count)*4]+t*a.duration}function cs(a,e){return Lu(a,ns(a,e))}function ku(a,e,t){let o=a.clock?.lo??-1/0;if(e>=o)return cs(a,t-e);let s=t-o,r=Ee.PERIOD_MEMORY,n=ns(a,s);return Lu(a,n+(o-e)*(n-ns(a,s-r))/r)}function Lu(a,e){let t=a.duration,o=Math.floor(e/t),s=e-o*t,r=Math.min(Math.floor(s/a.bin),a.bins-1),n=a.table[a.width*4+r*4],i=V0(a,n),l=V0(a,n+1);for(let c=0;c<2&&l<=s;c++)n++,i=l,l=V0(a,n+1);return o*a.count+n+(s-i)/(l-i)}function Fu(a,e){let t=ns(a,e),o=a.duration,r=(t-Math.floor(t/o)*o)/a.bin,n=Math.floor(r),i=r-n,l=a.table,c=a.width*4,h=c+n%a.bins*4,d=c+(n+1)%a.bins*4;return[l[h+1]*(1-i)+l[d+1]*i,l[h+2]*(1-i)+l[d+2]*i]}function Mi(a,e,t){let o=Math.floor(t),s=t-o,r=Ri(a,o,q0)[1],n=Ri(a,o+1,q0)[1];return(r+(n-r)*s)*(a.energy??1)*(.88+.24*Ha(e/85,t,3.7))}function bn(a,e,t,o=1,s=1){return a+Math.sqrt(e*o)*s*(rs.setup+rs.beat*t)}function Pu(a){return 1-pr(0,Ee.SURF_DEPTH,a)}function Ru(a){let e=a*Math.pow(1-Math.exp(-Math.pow(a,1.25)),-.4);return Math.tanh(e)*(1+2*e/Math.sinh(2*e))}function Ux(a,e){if(e===1)return 1;let t=Ix*a;return Math.sqrt(Ru(t)/Ru(t/(e*e)))}function K0(a,e,t,o,s,r=1){let n=Math.max(-o,.15),i=Math.max(s-o,.02);t*=Ux(i,r);let l=t*n/i,c=Ee.LEVELS,h=fr(l,c[0],c[c.length-1]),d=Yx(h),u=0,f=0;for(let p=0;p<c.length;p++)d[p]&&(u+=d[p]*a[p],f+=d[p]*e[p]);return{H:t*u*(1+(h/l-1)*fr(f,0,1)),beta:f}}function Vx(a,e=1){return .5*Ee.R2_C*Ee.INC_C*Ee.BEACH_SLOPE*Math.sqrt(Math.max(a,0)*Ai)*e}function qx(a){let e=Ee.SWASH_DUR*Math.max(a,Ee.SWASH_MIN_T);return{tUp:Ee.SWASH_PEAK*e,dur:e}}function $x(a,e){return 1+.6*(.65*Ha(a/2.7,e,51.3)+.35*Ha(a/.9,e,57.9)-.5)}function Du(a,e,t,o,s){let r=wn(a,s),n=wn(a,s+1)[3],i=Mi(a,e,s),l=a.energy??1,c=vr(a,r[0]),h=vr(a,r[0]+r[2]),{tUp:d,dur:u}=qx(r[2]),f=-Ee.SWASH_LOW*rs.swash*Math.sqrt(t*l);return{m:s,t:r[0],H0:i,I:r[2],B0:bn(o,t,r[3],l,c),B1:bn(o,t,n,l,h),R:Vx(i*t,c)*$x(e,s),lo:f*c,lo1:f*h,tUp:d,dur:u}}function X0(a,e){return a.B0+(a.B1-a.B0)*fr(e/a.I,0,1)}function zu(a,e){return a.lo+(a.lo1-a.lo)*fr(e/a.I,0,1)}function Ci(a,e){let t=X0(a,e),o=zu(a,e);if(e<0||e>=a.dur)return t+o;if(e<a.tUp){let r=1-e/a.tUp;return t+o+(a.R-o)*(1-r*r)}let s=(e-a.tUp)/(a.dur-a.tUp);return t+a.R-(a.R-o)*Math.pow(s,1.6)}function ki(a){return X0(a,a.tUp)+a.R}function Hu(a,e){let t=a.tUp;for(let o=0;o<2;o++){let s=Math.pow(fr((a.R-(e-X0(a,t)))/Math.max(a.R-zu(a,t),.001),0,1),.625);t=a.tUp+s*(a.dur-a.tUp)}return t}function Y0(a,e,t,o,s,r=1){let n=Math.min(Math.max(t/(Ee.H0_MEAN*o),.5),1.6),i=Ha(a/30,e,21.7),l=pr(.34-.12*(n-1),.6,i)*Math.min(Math.max(.3+.6*n,0),1),c=10+24*Ha(a/80,e,33.1)+8*(n-1),h=(.02+.05*Ha(a/50,e,41.3))*Math.min(Math.max(t/Ee.H0_MEAN,.5),1.6);return{amount:Math.min(l*s,1),lifetime:Math.max(c,8)*r,bandWidth:h}}function Nu(a,e,t,o){let[s,r,n,i,l]=Ee.SECTION,c=pr(yn[0],yn[1],o);if(c<=0)return 0;let h=a/s,d=Math.floor(h),u=En,f=jx;for(let x=-2;x<=2;x++){let v=d+x;if(ua(v,e,431)<Q0)continue;let w=(v+.1+.8*ua(v,e,401))*s,S=r+(n-r)*ua(v,e,409),b=a-w;f=Math.min(f,i*ua(v,e,419)+(Math.sqrt(b*b+u*u)-u)/S)}let p=f/l,m=p*p,g=f/Math.sqrt(Math.sqrt(1+m*m))-Ee.SECTION[5];return c*(g>0?g*pr(Ee.SECTION_DEPTH[0],Ee.SECTION_DEPTH[1],t):g)}function Di(a,e,t=1){let o=a*t/Math.sqrt(Math.max(e,.03)/Ai),[s,r]=Ee.PLUNGE_XI;return pr(.75*s,1.25*s,o)*(1-pr(.75*r,1.25*r,o))}function Yx(a,e=Xx){let t=Ee.LEVELS.length,o=Math.min(Math.max(Math.log(Math.max(a,1e-6)/Ee.LEVEL_MIN)/Kx,0),t-1);e.fill(0);let s=Math.min(Math.floor(o),t-2),r=o-s;return e[s]=1-r,e[s+1]=r,e}var Ee,rt,$0,Ya,Sn,j0,Ai,U0,rs,fr,is,q0,Ix,Li,Fi,Pi,jx,yn,Q0,En,Kx,Xx,hs=ve(()=>{Qt();_i();Ee={G:9.81,HS:To,H0_MEAN:.627*To,TP:Ca.TP,GAMMA_B:.62,GAMMA_S:.35,DISS_K:.12,LEVEL_MIN:.4,LEVEL_RATIO:Math.pow(20,1/7),BEACH_SLOPE:.09,SETUP_C:.35,INC_C:.75,IG_C:.06,R2_C:1.1,SURF_DEPTH:2.5,SWASH_LOW:.35,SWASH_PEAK:.36,SWASH_DUR:.92,SWASH_MIN_T:6,PLUNGE_XI:[.4,2],PLUNGE_FACE:1.8,SECTION:[16,1.2,3,.8,4,1.6],SECTION_DEPTH:[.04,.18],SECTION_HAND:.1,CURL:[1,2],SQUASH:[.12,.9,.38],PERIOD_MEMORY:Ca.IG_RESPONSE};Ee.LEVELS=Array.from({length:8},(a,e)=>Ee.LEVEL_MIN*Math.pow(Ee.LEVEL_RATIO,e));rt={ENTRAIN:[.12,.4],ROLLER_AREA:.9,VOID:[.3,.45],PLUME:[.5,1],RISE:.25,BUBBLE:.0017,ASYM:.85,YIELD:.015,LIFE:30,SURF_C:.78},$0=[.482,.94,1.511],Ya=24,Sn=70,j0=Array.from({length:Ya},(a,e)=>Sn*(e/(Ya-1))**2);Ai=Ee.G*Ee.TP*Ee.TP/(2*Math.PI),U0=Math.sqrt(Ee.HS*Ai),rs={setup:Ee.SETUP_C*Ee.BEACH_SLOPE*U0,beat:Ee.IG_C*U0/4,swash:Ee.INC_C*Ee.BEACH_SLOPE*U0,L0:Ai},fr=(a,e,t)=>a<e?e:a>t?t:a;is=24;q0=[0,0,0,0];Ix=(2*Math.PI/Ca.TP)**2/Ee.G;Li=6,Fi=12,Pi=38.8,jx=9,yn=[.15,.4],Q0=.3,En=3;Kx=Math.log(Ee.LEVEL_RATIO),Xx=new Float64Array(8)});function Ou(a,e=Qx){let t=42844e-9+1/(.157*(a+64.993)**2-91.296),o=1.541+.01998*a-952e-7*a*a,s=7.974-.07561*a+4724e-7*a*a;return t*(1+o*e+s*e*e)}function Zx(a,e){let t=o=>(846e-7+163e-8*o-335e-10*o*o)*(Math.max(a,0)+3.354-.062*o)**2;return t(e)/t(wr)}function Bu(){return Qa.t}function Iu(){return Qa.c}function _n(a){let e=Gu(Number.isFinite(Number(a))?Number(a):wr,gr.min,gr.max);e!==Qa.t&&(Qa.t=e,Vu())}function Rn(a){let e=Gu(Number.isFinite(Number(a))?Number(a):Tn,xr.min,xr.max);e!==Qa.c&&(Qa.c=e,Vu())}function Uu(a){return J0.add(a),()=>J0.delete(a)}function Vu(){Qa.foam=null;for(let a of J0)a()}function No(){if(!Qa.foam){let a=Qa.c,e=Tn,t=Qa.t,o=Wu(a)/Wu(e),s=o*(Ou(t)/Ou(wr));Qa.foam={yield:rt.YIELD*(a/(a+Z0)/(e/(e+Z0))),life:rt.LIFE*s,persist:s,whitecapLife:s,whitecapCover:r=>o*Zx(r,t)}}return Qa.foam}var wr,gr,Tn,xr,Z0,Qx,Wu,Qa,J0,Gu,br=ve(()=>{hs();wr=12.3,gr={min:9,max:18,step:.1},Tn=.4,xr={min:.1,max:1.5,step:.05},Z0=.16,Qx=.0335,Wu=a=>1+Math.max(a,0)/Z0;Qa={t:wr,c:Tn,foam:null},J0=new Set,Gu=(a,e,t)=>Math.min(t,Math.max(e,a))});import*as Wo from"./vendor/three-0.187.0/three.module.js";function ew(a){let e=Math.max(a,.05),t=uo*tc/(e*e),o=3.5*(uo/e)*Math.pow(t,-.33),s=.877*uo/(2*Math.PI*e),r=Math.max(o,s),n=.0016*Math.sqrt(uo*tc)*e/uo,i=.21*e*e/uo,l=Math.max(.076*Math.pow(Math.min(t,14300*1e3),-.22),.0081);return{lp:uo/(2*Math.PI*r*r),hs:Math.min(n,i),wp:2*Math.PI*r,alpha:l}}function aw(a){let e=Math.max(a,.2),t=uo/(e*e),o=.84*Math.pow(Math.tanh(Math.pow(t*tc/22e3,.4)),-.75),s=t*o*o,r=ec(s),n=Math.sqrt((.8+.065*e)*.001)*e,i=Math.max(0,.01*(1+(n<=An?1:3)*Math.log(n/An))),l=.006*Math.sqrt(o),c=o<1?1.7:1.7+6*Math.log(o),h=.08*(1+4*Math.pow(o,-3)),d=p=>{let m=ec(p),g=Math.exp(-1.25*(s/p)**2),x=Math.pow(c,Math.exp(-((Math.sqrt(p/s)-1)**2)/(2*h*h))),v=g*x*Math.exp(-o/Math.sqrt(10)*(Math.sqrt(p/s)-1)),w=Math.exp(-.25*(p/Ku-1)**2);return .5*l*(r/m)*v+.5*i*(An/m)*w};return{mss:(p,m,g=()=>1)=>{let v=Math.log(p),w=(Math.log(m)-v)/48,S=0;for(let b=0;b<48;b++){let y=Math.exp(v+(b+.5)*w);S+=d(y)*g(y)*w}return S},spread:p=>{let m=ec(p);return Math.tanh(Math.log(2)/4+4*Math.pow(m/r,2.5)+.13*(n/An)*Math.pow(An/m,2.5))},kp:s}}function $u(a,e){let t=Math.PI*(a-.5);for(let o=0;o<6;o++)t-=((t+Math.PI/2+.5*e*Math.sin(2*t))/Math.PI-a)*Math.PI/(1+e*Math.cos(2*t));return t}function Za(){return ba.u10}function Sr(a){ba.u10=Math.max(0,Math.min(Number(a)||0,30)),Oi()}function Xu(a){if(!ba.sea){let e=We(4711),t=a*Math.PI/180,o=[];for(let r=0;r<kn;r++){let n=yr*Math.pow(Ni/yr,r/(kn-1)),i=e();for(let l=0;l<Mn;l++){let c=r*Mn+l;o.push({band:r,lam:n*Math.pow(Cn,.5*(e()-.5)),q:(l+i)/Mn%1,back:c%8===5})}}o.sort((r,n)=>n.lam-r.lam);let s=o.map(r=>{let n=2*Math.PI/r.lam;return new Wo.Vector4(n,0,Math.sqrt(uo*n+.074/1e3*n*n*n),0)});ba.sea={parts:o,base:t,uniforms:{uWindSea:{value:s},uWindSeaTail:{value:Array.from({length:Oo+2>>1},()=>new Wo.Vector4)},uWindDir:{value:new Wo.Vector2(Math.sin(t),-Math.cos(t))},uWindParams:{value:new Wo.Vector4},uWhitecap:{value:new Wo.Vector4}}},Oi()}return ba.sea.uniforms}function Wi(a){if(!ba.wave){let e=We(1234),t=a*Math.PI/180,o=[];for(let r=0;r<ac;r++){let n=e();for(let i=0;i<Hi;i++)o.push({band:r,at:e(),q:(i+n)/Hi%1})}let s=o.map(()=>new Wo.Vector4(1,0,0,0));ba.wave={parts:o,base:t,uniform:{value:s},chop:{value:new Wo.Vector4(2.5,0,0,0)}},Oi()}return{uWaveWind:ba.wave.uniform,uWindChop:ba.wave.chop}}function Oi(){let a=ba.u10,e=fo,t=aw(a),o=Jx(a)/t.mss(.05,2e4);if(ba.sea){let{parts:s,base:r,uniforms:n}=ba.sea,i=n.uWindSea.value,l=new Array(Oo),c=new Array(Oo);s.forEach((x,v)=>{let w=yr*Math.pow(Ni/yr,x.band/(kn-1)),S=2*Math.PI/w,b=Math.hypot(i[v].x,i[v].y),y=o*t.mss(S/Math.sqrt(Cn),S*Math.sqrt(Cn))/Mn*tw(x.lam,a),C=$u(x.q,t.spread(b)),R=r+C+(x.back?Math.PI:0);i[v].set(b*Math.sin(R),-b*Math.cos(R),i[v].z,Math.sqrt(2*y)),l[v]=y,c[v]=y*Math.cos(2*C)});let h=zi(1,2.2,a),d=Math.max(o*t.mss(qu,2e4)*h,4e-4),u=o*t.mss(qu,2e4,x=>.5*t.spread(x))*h,f=n.uWindSeaTail.value,p=x=>{let v=f[x>>1];x&1?(v.z=d,v.w=u):(v.x=d,v.y=u)};p(Oo);for(let x=Oo-1;x>=0;x--)d+=l[x],u+=c[x],p(x);let m=a<e?.3+.25*zi(.5,e,a):.55+.45*zi(4,7,a);n.uWindParams.value.set(.8,m,0,a);let g=.5*wt.BREAKER*ew(a).lp/(2*wt.AXES[1]);n.uWhitecap.value.set(Math.min(ju(a),wt.MEAN_AREA),g,wt.LIFE*No().whitecapLife/wt.SHAPE,wt.DRIFT*a)}if(ba.wave){let{parts:s,base:r,uniform:n,chop:i}=ba.wave,l=yr*Math.sqrt(Cn),c=2*Math.PI/t.kp,h=Math.max(1.15,Math.pow(1.5*c/l,1/ac));s.forEach((u,f)=>{let p=l*Math.pow(h,u.band),m=p*h,g=p*Math.pow(h,.25+.5*u.at),x=2*Math.PI/g,v=r+$u(u.q,t.spread(x)),w=o*t.mss(2*Math.PI/m,2*Math.PI/p)/Hi;n.value[f].set(x*Math.sin(v),-x*Math.cos(v),Math.sqrt(uo*x),Math.min(Math.sqrt(2*w),.1)/x)});let d=4*Math.sqrt(n.value.reduce((u,f)=>u+.5*f.w*f.w,0));i.value.set(Math.max(.4/Math.max(d,.001),1),0,0,0)}}var kn,Mn,Oo,ac,Hi,oc,fo,yr,Ni,Cn,qu,tc,uo,Jx,sc,ju,wt,zi,tw,Ku,An,ec,ba,Go=ve(()=>{Qt();br();kn=16,Mn=3,Oo=kn*Mn,ac=8,Hi=3,oc=ac*Hi,fo=3,yr=2.4,Ni=.017,Cn=Math.pow(yr/Ni,1/(kn-1)),qu=2*Math.PI/(Ni/Math.sqrt(Cn)),tc=1e5,uo=9.81,Jx=a=>.003+.00512*a,sc=a=>384e-8*Math.pow(Math.max(a,0),3.41),ju=(a=ba.u10)=>sc(a)*No().whitecapCover(a),wt={AXES:[.2,.4],GROW:.1,FADE:.7,LIFE:3.5,BREAKER:.25,DRIFT:.03};{let a=wt.GROW,e=wt.FADE,t=o=>o-(1+e)*o*o/2+e*o*o*o/3;wt.SHAPE=a/2-(1+e)*a*a/3+e*a*a*a/4+t(1)-t(a)}wt.MEAN_AREA=Math.PI*wt.AXES[0]*wt.AXES[1]*wt.SHAPE;zi=(a,e,t)=>{let o=Math.min(Math.max((t-a)/(e-a),0),1);return o*o*(3-2*o)};tw=(a,e)=>a<.3?zi(1,2.2,e):1,Ku=370,An=.23,ec=a=>Math.sqrt(uo/a*(1+(a/Ku)**2));ba={u10:fo,sea:null,wave:null,params:null};Uu(()=>Oi())});import*as nt from"./vendor/three-0.187.0/three.module.js";var ow,ds,Yu,rc,Bt,po=ve(()=>{ow=1024,ds=`
#ifndef BEACH_DATA_ATLAS
#define BEACH_DATA_ATLAS
uniform highp sampler2D uDataAtlas;   // RGBA32F, texelFetch only (src/lib/dataAtlas.js)
// The row is exact: the width is a power of two and i < 2^24.
vec4 da_texel(int i) {
  int w = textureSize(uDataAtlas, 0).x, y = int(float(i) / float(w));
  return texelFetch(uDataAtlas, ivec2(i - y * w, y), 0);
}
vec4 da_block(ivec4 region, ivec2 ij) { return texelFetch(uDataAtlas, region.xy + ij, 0); }
#endif
`,Yu=new nt.DataTexture(new Float32Array(4),1,1,nt.RGBAFormat,nt.FloatType);Yu.needsUpdate=!0;rc=class{constructor(){this.uniform={value:Yu},this.tables=[],this.texels=0,this.blocks=new Map,this.rt=null,this.width=0,this.height=0,this.layoutDirty=!0,this.staticDirty=!0}addTable(e){if(!(e instanceof Float32Array)||e.length%4)throw new Error("dataAtlas.addTable: RGBA Float32Array expected");let t=this.texels,o=e.length/4;return this.tables.push({data:e,base:t,texels:o}),this.texels+=o,this.layoutDirty=this.staticDirty=!0,t}block(e,t,o){let s=this.blocks.get(e);return s||(s={w:0,h:0,region:new nt.Vector4},this.blocks.set(e,s)),(s.w!==t||s.h!==o)&&(s.w=t,s.h=o,this.layoutDirty=!0),s.region}_layout(e){let t=Math.ceil(this.texels/e),o=0,s=0;for(let r of this.blocks.values())o+r.w>e&&(t+=s,o=0,s=0),r.region.set(o,t,r.w,r.h),o+=r.w,s=Math.max(s,r.h);return Math.max(1,t+s)}update(e){if(this.layoutDirty){let t=ow;for(let s of this.blocks.values())for(;t<s.w;)t*=2;t=Math.max(t,this.width);let o=this._layout(t);if(this.layoutDirty=!1,o>this.height||t!==this.width){let s=this.width===t?this.rt:null,r=this.height;s||this.rt?.dispose(),this.width=t,this.height=o+64,this.rt=new nt.WebGLRenderTarget(t,this.height,{type:nt.FloatType,format:nt.RGBAFormat,depthBuffer:!1,generateMipmaps:!1,minFilter:nt.NearestFilter,magFilter:nt.NearestFilter,wrapS:nt.ClampToEdgeWrapping,wrapT:nt.ClampToEdgeWrapping}),this.rt.texture.name="data-atlas",e.initRenderTarget(this.rt),s?(e.copyTextureToTexture(s.texture,this.rt.texture,new nt.Box2(new nt.Vector2(0,0),new nt.Vector2(t,r)),new nt.Vector2(0,0)),s.dispose()):this.staticDirty=!0,this.uniform.value=this.rt.texture}}if(this.staticDirty&&this.rt){let t=this.width,o=Math.ceil(this.texels/t);if(o){let s=new Float32Array(t*o*4);for(let n of this.tables)s.set(n.data,n.base*4);let r=new nt.DataTexture(s,t,o,nt.RGBAFormat,nt.FloatType);e.copyTextureToTexture(r,this.rt.texture,null,new nt.Vector2(0,0))}this.staticDirty=!1}}copy(e,t,o){this.update(e),e.copyTextureToTexture(t,this.rt.texture,new nt.Box2(new nt.Vector2(0,0),new nt.Vector2(o.z,o.w)),new nt.Vector2(o.x,o.y))}draw(e,t,o,s){this.update(e);let r=e.getRenderTarget();this.rt.viewport.set(s.x,s.y,s.z,s.w),this.rt.scissor.set(s.x,s.y,s.z,s.w),this.rt.scissorTest=!0,e.setRenderTarget(this.rt),e.render(t,o),e.setRenderTarget(r)}},Bt=new rc});import*as it from"./vendor/three-0.187.0/three.module.js";function sw(a,e,t){let o=us(-2.5,-1.2,t);return o<=0?0:o*.8*(.65*Ha(e/2.6,a/5,71.3)+.35*Ha(e/.9,a/1.7,77.9)-.5)}function iw(a,e){let o=a*a/Er*e,s=o*Math.pow(1-Math.exp(-Math.pow(o,1.25)),-.4)/e;for(let r=0;r<3;r++){let n=Math.tanh(s*e),i=Er*s*n-a*a,l=Er*n+Er*s*e*(1-n*n);s-=i/l}return s}function nc(a,e=-1/0){let t=new Float32Array(4*is);return t.set([0,0,a,1/a]),{n:1,data:t,v:0,lo:e}}function Tr(){return Ln||(Ln=new Fn),Ln}var Er,rw,nw,Rt,lw,cw,hw,dw,uw,fw,mo,Qu,us,Zu,pw,mw,Ln,Fn,_r=ve(()=>{_t();Lt();hs();Go();br();_i();pi();Qt();po();Er=Ee.G,rw={wsw:65,wnw:110},nw={period:13,dirDeg:rw.wnw,cell:3,bounds:[-1500,-2400,300,1300],far:{cell:50,bounds:[-5e3,-16e3,6e3,16e3]},shoreStep:1,levels:[-2.4,.2,25],sampleStep:5,iterations:2,transportIterations:2};Rt=20,lw=.5,cw=1,hw=7,dw=17,uw=8*3600,fw=.15/3600,mo=(a,e,t)=>a<e?e:a>t?t:a,Qu=a=>{let e=new Uint16Array(a.length);for(let t=0;t<a.length;t++)e[t]=it.DataUtils.toHalfFloat(a[t]);return e},us=(a,e,t)=>{let o=mo((t-a)/(e-a),0,1);return o*o*(3-2*o)},Zu=100,pw=.5,mw=.25;Ln=null;Fn=class a{constructor(e={}){let t=performance.now(),o={...nw,...e};this.period=o.period;let s=_u();this.sea={duration:s.duration,count:s.count,bins:s.bins,bin:s.bin,width:s.width,table:s.table,energy:1,clock:nc(1)},this.epoch=o.epoch??za.getTime(),this.tideMode="real",this.tideOffset=0,this.dirDeg=o.dirDeg,this.omega=2*Math.PI/o.period;let r=o.dirDeg*Math.PI/180;this.dir={x:Math.sin(r),z:-Math.cos(r)},this.c0=Er/this.omega,this.cg0=this.c0/2,this.cell=o.cell;let[n,i,l,c]=o.bounds;this.x0=n,this.z0=i,this.nx=Math.floor((l-n)/o.cell)+1,this.nz=Math.floor((c-i)/o.cell)+1,this.x1=n+(this.nx-1)*o.cell,this.z1=i+(this.nz-1)*o.cell;let h=1e-6;this.inflow={west:this.dir.x>h,east:this.dir.x<-h,north:this.dir.z>h,south:this.dir.z<-h},this.outflowZ=this.dir.z<-h?this.z0:this.dir.z>h?this.z1:null,this._solve(o);let d=performance.now();this._buildFar(o.far);let u=performance.now();this._buildShore(o),this._buildBeach(),this._buildShoreLevels(o.levels),this.timings={solve:d-t,far:u-d,shoreAndBeach:performance.now()-u},this.sea.clock.lo=this._seaWindow().lo,this.buildMs=performance.now()-t,Ln||(Ln=this)}_solve(e){let{nx:t,nz:o,cell:s,x0:r,z0:n,x1:i,z1:l,inflow:c}=this,h=t*o,d=new Float32Array(h),u=new Float32Array(h),f=new Float32Array(h),p=new Float32Array(h),m=new Uint8Array(h),g=new Float64Array(h).fill(1/0),x=this.dir,v=this.c0,w=this.cg0,S=this.omega,b=512,y=.05,C=200,R=new Float32Array(b),E=new Float32Array(b);for(let J=0;J<b;J++){let fe=y*Math.pow(C/y,J/(b-1)),ge=iw(S,fe),be=S/ge,_e=2*ge*fe,z=.5*(1+(_e>50?0:_e/Math.sinh(_e)));R[J]=be,E[J]=z*be}let k=Math.log(C/y),B=(J,fe)=>{let ge=mo(Math.log(Math.max(fe,y)/y)/k*(b-1),0,b-1.001),be=Math.floor(ge),_e=ge-be;return J[be]+(J[be+1]-J[be])*_e};this.ks6=Math.sqrt(w/B(E,6));let W={},I=.15;for(let J=0;J<o;J++){let fe=n+J*s,ge=Ft.at(fe);for(let be=0;be<t;be++){let _e=r+be*s,z=J*t+be;if(_e-ge>70){d[z]=10;continue}Pt(_e,fe,W);let ce=W.y;d[z]=ce;let de;if(ce<-I)de=-ce;else if(ce<=.2&&W.rock<.5)de=I;else if(W.zone==="beach"&&W.rock<.3&&W.headland<.3&&ce<3.5)de=I;else continue;let ie=B(R,de)*Math.sqrt(1+.7*Math.exp(-de/1.5)),me=B(E,de),Re=Math.min(c.west?_e-r:1/0,c.east?i-_e:1/0,c.north?fe-n:1/0,c.south?l-fe:1/0),ke=us(0,400,Re);ie=v+(ie-v)*ke,me=w+(me-w)*ke,u[z]=1/ie,f[z]=me,p[z]=de}}for(let J=0;J<o;J++)for(let fe=0;fe<t;fe++){if(!(c.west&&fe===0||c.east&&fe===t-1||c.north&&J===0||c.south&&J===o-1))continue;let ge=J*t+fe;if(u[ge]===0)continue;let be=r+fe*s,_e=n+J*s;g[ge]=(be*x.x+_e*x.z)/v,m[ge]=1}let U=[[1,1],[-1,1],[1,-1],[-1,-1]];for(let J=0;J<e.iterations;J++)for(let[fe,ge]of U){let be=ge>0?0:o-1,_e=ge>0?o:-1,z=fe>0?0:t-1,ce=fe>0?t:-1;for(let de=be;de!==_e;de+=ge){let ie=de*t;for(let me=z;me!==ce;me+=fe){let Re=ie+me,ke=u[Re];if(ke===0||m[Re])continue;let Me=Math.min(me>0?g[Re-1]:1/0,me<t-1?g[Re+1]:1/0),je=Math.min(de>0?g[Re-t]:1/0,de<o-1?g[Re+t]:1/0),Pe=ke*s,Qe,Ze=Me-je;Ze>=Pe||Ze<=-Pe?Qe=Math.min(Me,je)+Pe:Qe=.5*(Me+je+Math.sqrt(2*Pe*Pe-Ze*Ze)),Qe<g[Re]&&(g[Re]=Qe)}}}let G=new Float32Array(h),X=new Float32Array(h),$=J=>u[J]!==0&&g[J]<1/0;for(let J=0;J<o;J++)for(let fe=0;fe<t;fe++){let ge=J*t+fe;if(!$(ge))continue;let be=fe>0&&$(ge-1),_e=fe<t-1&&$(ge+1),z=J>0&&$(ge-t),ce=J<o-1&&$(ge+t);G[ge]=be&&_e?(g[ge+1]-g[ge-1])/(2*s):_e?(g[ge+1]-g[ge])/s:be?(g[ge]-g[ge-1])/s:x.x/v,X[ge]=z&&ce?(g[ge+t]-g[ge-t])/(2*s):ce?(g[ge+t]-g[ge])/s:z?(g[ge]-g[ge-t])/s:x.z/v}let V=Ee.LEVELS.length,Q=new Float32Array(h),K=new Float32Array(h),le=new Float32Array(h*V),_=new Float32Array(h*V),H=new Float32Array(h),F=new Float32Array(h),N=-x.z,A=x.x;for(let J=0;J<h;J++){if(!$(J))continue;let fe=Math.hypot(G[J],X[J])||1;if(H[J]=f[J]*G[J]/fe,F[J]=f[J]*X[J]/fe,m[J]){let ge=J%t,be=(J-ge)/t;Q[J]=1;for(let _e=0;_e<V;_e++)le[J*V+_e]=1;K[J]=(r+ge*s)*N+(n+be*s)*A}}let P=9,M=new Int32Array(4),T=new Float64Array(4),L=new Float64Array(V),q=new Float64Array(V),Y=Ee.DISS_K*s,oe=Ee.GAMMA_B,ee=Ee.GAMMA_S,D=Float64Array.from(Ee.LEVELS,J=>1/(J*J)),Z=new Int32Array(h*4).fill(-1),O=new Float32Array(h*2);for(let J=0;J<h;J++){if(!$(J)||m[J]||!f[J])continue;let fe=J%t,ge=(J-fe)/t,be=H[J]/f[J],_e=F[J]/f[J];if(!be&&!_e)continue;let z=Math.min(Math.sqrt(Er*ee*p[J])/f[J],1);for(let ce=0;ce<2;ce++){let de=ce?-1:1,ie=be-de*z*_e,me=_e+de*z*be,Re,ke,Me;if(Math.abs(ie)>=Math.abs(me)){let Qe=fe-Math.sign(ie),Ze=-me/Math.abs(ie),St=ge+Math.sign(Ze);if(Qe<0||Qe>=t)continue;Re=ge*t+Qe,ke=St>=0&&St<o?St*t+Qe:-1,Me=Math.abs(Ze)}else{let Qe=ge-Math.sign(me),Ze=-ie/Math.abs(me),St=fe+Math.sign(Ze);if(Qe<0||Qe>=o)continue;Re=Qe*t+fe,ke=St>=0&&St<t?Qe*t+St:-1,Me=Math.abs(Ze)}let je=$(Re),Pe=ke>=0&&$(ke);!je&&!Pe||(Pe?je||(Re=ke,Me=1):(ke=Re,Me=0),Z[J*4+ce*2]=Re,Z[J*4+ce*2+1]=ke,O[J*2+ce]=Me)}}let ae=new Uint8Array(h);for(let J=0;J<e.transportIterations;J++)for(let[fe,ge]of U){let be=ge>0?0:o-1,_e=ge>0?o:-1,z=fe>0?0:t-1,ce=fe>0?t:-1;for(let de=be;de!==_e;de+=ge)for(let ie=z;ie!==ce;ie+=fe){let me=de*t+ie;if(m[me]||u[me]===0)continue;let Re=0,ke=0,Me=0;for(let st=0;st<4;st++){let ft,Tt,Xt;if(st===0){if(ie===0){Re+=Math.max(0,-H[me]);continue}ft=me-1,Tt=-1,Xt=0}else if(st===1){if(ie===t-1){Re+=Math.max(0,H[me]);continue}ft=me+1,Tt=1,Xt=0}else if(st===2){if(de===0){Re+=Math.max(0,-F[me]);continue}ft=me-t,Tt=-1,Xt=1}else{if(de===o-1){Re+=Math.max(0,F[me]);continue}ft=me+t,Tt=1,Xt=1}let Wt=Xt===0?H[me]:F[me];if(u[ft]===0){let Et=Tt*Wt;Et>0&&(Re+=Et);continue}let xa=Tt*.5*(Wt+(Xt===0?H[ft]:F[ft]));xa>0?Re+=xa:(M[Me]=ft,T[Me]=-xa,Me++,ke+=-xa)}let je=me*V;if(ke<=0){Q[me]=0,le.fill(0,je,je+V);continue}let Pe=0,Qe=0;L.fill(0),q.fill(0);for(let st=0;st<Me;st++){let ft=M[st],Tt=T[st],Xt=ft*V;Pe+=Q[ft]*Tt,Qe+=K[ft]*Tt;for(let Wt=0;Wt<V;Wt++)L[Wt]+=le[Xt+Wt]*Tt,q[Wt]+=_[Xt+Wt]*Tt}K[me]=Qe/ke;let Ze=Re>1e-9?1/Re:0;Q[me]=Ze?Math.min(P,Pe*Ze):P;let St=p[me],Vt=Math.exp(-Y/St),co=1/ke,yo=(oe*St)**2,So=(ee*St)**2,Le=me*4,ze=me*2,xt=Z[Le],ra=Z[Le+1],ha=Z[Le+2],Yo=Z[Le+3],_s=xt>=0&&ae[xt]|ae[ra]||ha>=0&&ae[ha]|ae[Yo],Rs=O[ze],ar=O[ze+1],ga=0;for(let st=0;st<V;st++){let ft=Ze?Math.min(P,L[st]*Ze):P,Tt=q[st]*co;if(_s){let Wt=xt>=0?_[xt*V+st]+(_[ra*V+st]-_[xt*V+st])*Rs:0,xa=ha>=0?_[ha*V+st]+(_[Yo*V+st]-_[ha*V+st])*ar:0,Et=Math.max(Wt,xa);Et>.5&&Et>Tt&&(Tt=Et)}let Xt=yo*D[st];if(ft>Xt&&(ft=Xt,Tt=1),Tt>.5){let Wt=So*D[st];ft>Wt?ft=Wt+(ft-Wt)*Vt:Tt=0}le[je+st]=ft,_[je+st]=Tt,Tt>0&&(ga=1)}ae[me]=ga}}let re=(J,fe,ge)=>{let be=J;for(let _e=0;_e<ge;_e++){let z=new Float32Array(be.length);for(let ce=0;ce<o;ce++)for(let de=0;de<t;de++){let ie=ce*t+de;if($(ie))for(let me=0;me<fe;me++){let Re=0,ke=0;for(let Me=-1;Me<=1;Me++)for(let je=-1;je<=1;je++){let Pe=de+je,Qe=ce+Me;if(Pe<0||Qe<0||Pe>=t||Qe>=o)continue;let Ze=Qe*t+Pe;if(!$(Ze))continue;let St=(je===0?2:1)*(Me===0?2:1);Re+=be[Ze*fe+me]*St,ke+=St}z[ie*fe+me]=Re/ke}}be=z}return be};for(let J=0;J<h;J++)Q[J]=Math.sqrt(Q[J]);for(let J=0;J<le.length;J++)le[J]=Math.sqrt(le[J]);let se=re(Q,1,2),j=re(le,V,1),te=re(_,V,1),we=new Float32Array(h),ne=new Uint8Array(h);for(let J=0;J<h;J++)$(J)&&(we[J]=g[J],ne[J]=1);let xe=6+2*V,pe=[[-1,0],[1,0],[0,-1],[0,1]],Se=new Float64Array(xe*4096);for(let J=0;J<4;J++){let fe=0;for(let ge=0;ge<o;ge++)for(let be=0;be<t;be++){let _e=ge*t+be;if(ne[_e])continue;let z=0;for(let[de,ie]of pe){let me=be+de,Re=ge+ie;me>=0&&Re>=0&&me<t&&Re<o&&ne[Re*t+me]&&z++}if(!z)continue;if((fe+1)*xe>Se.length){let de=new Float64Array(Se.length*2);de.set(Se),Se=de}let ce=fe++*xe;Se.fill(0,ce,ce+xe),Se[ce]=_e;for(let[de,ie]of pe){let me=be+de,Re=ge+ie;if(me<0||Re<0||me>=t||Re>=o)continue;let ke=Re*t+me;if(ne[ke]){Se[ce+1]+=(we[ke]-(G[ke]*de+X[ke]*ie)*s)/z,Se[ce+2]+=G[ke]/z,Se[ce+3]+=X[ke]/z,Se[ce+4]+=se[ke]/z,Se[ce+5]+=K[ke]/z;for(let Me=0;Me<V;Me++)Se[ce+6+Me]+=j[ke*V+Me]/z,Se[ce+6+V+Me]+=te[ke*V+Me]/z}}}for(let ge=0;ge<fe;ge++){let be=ge*xe,_e=Se[be];we[_e]=Se[be+1],G[_e]=Se[be+2],X[_e]=Se[be+3],se[_e]=Se[be+4],K[_e]=Se[be+5];for(let z=0;z<V;z++)j[_e*V+z]=Se[be+6+z],te[_e*V+z]=Se[be+6+V+z];ne[_e]=1}}for(let J=0;J<o;J++)for(let fe=0;fe<t;fe++){let ge=J*t+fe;if(ne[ge])continue;let be=r+fe*s,_e=n+J*s;we[ge]=(be*x.x+_e*x.z)/v,G[ge]=x.x/v,X[ge]=x.z/v,se[ge]=0,K[ge]=be*N+_e*A}let Ne=new Float32Array(h);for(let J=0;J<o;J++){let fe=n+J*s,ge=Ft.at(fe);for(let be=0;be<t;be++){let _e=J*t+be;$(_e)&&(Ne[_e]=mo(Math.max(-d[_e],0)/Math.max(ge-(r+be*s),2),0,.3))}}let et=new Float32Array(h*4),ot=new Float32Array(h*4),mt=new Float32Array(h*V),lt=new Float32Array(h*V);for(let J=0;J<h;J++){et[J*4]=we[J],et[J*4+1]=G[J],et[J*4+2]=X[J],et[J*4+3]=d[J],ot[J*4]=se[J],ot[J*4+1]=K[J],ot[J*4+2]=Ne[J];for(let fe=0;fe<V;fe++){let ge=(fe<4?J*4:(h+J)*4)+(fe&3);mt[ge]=j[J*V+fe],lt[ge]=te[J*V+fe]}}this.dataA=et,this.dataB=ot;for(let J=0;J<mt.length;J++)mt[J]=it.DataUtils.fromHalfFloat(it.DataUtils.toHalfFloat(mt[J])),lt[J]=it.DataUtils.fromHalfFloat(it.DataUtils.toHalfFloat(lt[J]));this.dataC=mt,this.dataD=lt}_buildFar(e){let[t,o,s,r]=e.bounds,n=e.cell,i=Math.floor((s-t)/n)+1,l=Math.floor((r-o)/n)+1,c=new Float32Array(i*l*4),h={};for(let d=0;d<l;d++){let u=o+d*n,f=Ft.at(u);for(let p=0;p<i;p++){let m=t+p*n,g;m-f>200?g=50:g=Pt(m,u,h).y,c[(d*i+p)*4]=g}}this.far={x0:t,z0:o,cell:n,nx:i,nz:l,data:c}}sample(e,t,o={}){let{x0:s,z0:r,x1:n,z1:i,dir:l,c0:c}=this;if(o.KL||(o.KL=new Float64Array(8),o.BL=new Float64Array(8)),e>=s&&e<=n&&t>=r&&t<=i){this._bilin(e,t,o);let d=this.beach?this.beachGround(e,t):null;return d!==null&&(o.g+=(d-o.g)*this._beachW),o.T+=sw(e,t,o.g),o}let h=this.groundFar(e,t);return this._outflowEdge(e,t,o)?(o.g=h,o):(o.g=h,o.T=(e*l.x+t*l.z)/c,o.gx=l.x/c,o.gz=l.z/c,o.K=1,o.Q=e*-l.z+t*l.x,o.S=0,o.KL.fill(1),o.BL.fill(0),o)}_outflowEdge(e,t,o){let{x0:s,x1:r,z0:n,nz:i,cell:l,dir:c,c0:h,outflowZ:d}=this;if(d===null)return!1;let u=(t-d)/c.z;if(!(u>0))return!1;let f=e-c.x*u;return f<s||f>r?!1:(this._bilin(f,d===n?n:n+(i-1.001)*l,o),o.T+=u/h,!0)}_bilin(e,t,o){let{x0:s,z0:r,cell:n,nx:i,nz:l}=this;o.KL||(o.KL=new Float64Array(8),o.BL=new Float64Array(8));let c=mo((e-s)/n,0,i-1.0001),h=mo((t-r)/n,0,l-1.0001),d=Math.floor(c),u=Math.floor(h),f=c-d,p=h-u,m=(u*i+d)*4,g=m+4,x=m+i*4,v=x+4,w=(1-f)*(1-p),S=f*(1-p),b=(1-f)*p,y=f*p,C=(B,W)=>B[m+W]*w+B[g+W]*S+B[x+W]*b+B[v+W]*y,R=this.dataA,E=this.dataB;o.T=C(R,0),o.gx=C(R,1),o.gz=C(R,2),o.g=C(R,3),o.K=C(E,0),o.Q=C(E,1),o.S=C(E,2);let k=i*l*4;for(let B=0;B<4;B++)o.KL[B]=C(this.dataC,B),o.BL[B]=C(this.dataD,B),o.KL[B+4]=C(this.dataC,k+B),o.BL[B+4]=C(this.dataD,k+B);return o}groundFar(e,t){let o=this.far,s=(e-o.x0)/o.cell,r=(t-o.z0)/o.cell;if(s<0||r<0||s>o.nx-1||r>o.nz-1)return-60;let n=Math.min(Math.floor(s),o.nx-2),i=Math.min(Math.floor(r),o.nz-2),l=s-n,c=r-i,h=o.data,d=o.nx,u=h[(i*d+n)*4],f=h[(i*d+n+1)*4],p=h[((i+1)*d+n)*4],m=h[((i+1)*d+n+1)*4];return(u*(1-l)+f*l)*(1-c)+(p*(1-l)+m*l)*c}_buildShore(e){let[t,o]=Do,s=t-20,r=o+20,n={},i=[],l=new Float32Array(Rt*131072),c=0;for(let u=s;u<=r+1e-6;u+=e.sampleStep){let f=Ft.at(u);this.sample(f,u,n);let p=n.T,m=n.Q,g=c,x=f,v=u,w=null;for(let S=0;S<1500;S++){this.sample(x,v,n);let b=-n.g;if((c+1)*Rt>l.length){let E=new Float32Array(l.length*2);E.set(l),l=E}let y=c++*Rt;l[y]=x,l[y+1]=v,l[y+2]=b,l[y+3]=n.T;for(let E=0;E<8;E++)l[y+4+E]=n.KL[E],l[y+12+E]=n.BL[E];if(w===null&&b>=6&&(w=n.K/this.ks6),b>dw&&S>40)break;let C=Math.hypot(n.gx,n.gz)||1,R=b>hw?cw:lw;x-=n.gx/C*R,v-=n.gz/C*R}i.push({s:u,xs:f,Tshore:p,Q:m,Kr:Math.min(w??1,1.3),o:g,n:c-g})}this.profiles={s0:s,ds:e.sampleStep,rows:i,pk:l.slice(0,c*Rt)};let h=Math.floor((r-s)/e.shoreStep)+1,d=new Float32Array(h*4);for(let u=0;u<h;u++){let f=s+u*e.shoreStep,p=Ft.at(f);this.sample(p,f,n);let m=mo((f-s)/e.sampleStep,0,i.length-1.0001),g=Math.floor(m),x=m-g;d[u*4]=n.T,d[u*4+1]=n.Q,d[u*4+2]=i[g].Kr*(1-x)+i[g+1].Kr*x,d[u*4+3]=p}this.shoreTable={s0:s,ds:e.shoreStep,n:h,data:d},this.shoreSamples=[];for(let u=t;u<=o+1e-6;u+=e.sampleStep){let f=this._row(u),p=this._breaks(f,Ee.H0_MEAN,0,0,0),m=p[0]||{brk:{x:f.xs,z:u},tBreak:f.Tshore};this.shoreSamples.push({s:u,shore:{x:f.xs,z:u},brk:m.brk,Tshore:f.Tshore,Tbreak:m.tBreak,Kr:f.Kr,Q:f.Q,breaks:p})}}_buildBeach(){let e=this.shoreTable,t=-60,o=.25,s=Math.round((44-t)/o)+1,r=e.n,n=new Float32Array(s*r*4);for(let i=0;i<r;i++){let l=e.s0+i*e.ds,c=Ft.at(l),h=Ft.d(l),d=Math.sqrt(1+h*h);for(let u=0;u<s;u++)n[(i*s+u)*4]=Fe(c+(t+u*o)*d,l)}this.beach={n0:t,dn:o,nn:s,rows:r,data:n}}beachGround(e,t){let o=this.shoreTable,s=this.beach,r=(t-o.s0)/o.ds;if(r<0||r>s.rows-1)return null;let n=Ft.at(t),i=Ft.d(t),l=((e-n)/Math.sqrt(1+i*i)-s.n0)/s.dn;if(l<0||l>s.nn-1)return null;let c=Math.min(Math.floor(r),s.rows-2),h=Math.min(Math.floor(l),s.nn-2),d=r-c,u=l-h,f=s.data,p=s.nn;this._beachW=us(0,12,l)*us(0,12,p-1-l)*us(0,2,r)*us(0,2,s.rows-1-r);let m=f[(c*p+h)*4],g=f[(c*p+h+1)*4],x=f[((c+1)*p+h)*4],v=f[((c+1)*p+h+1)*4];return(m*(1-u)+g*u)*(1-d)+(x*(1-u)+v*u)*d}_buildShoreLevels([e,t,o]){let s=this.shoreTable,r=this.beach,n=new Float32Array(s.n*(1+o)*4);n.set(s.data);let i={},l=-220;for(let c=0;c<s.n;c++){let h=s.s0+c*s.ds,d=Ft.at(h),u=Ft.d(h),f=Math.sqrt(1+u*u),p=w=>{if(w>=r.n0){let S=Math.min((w-r.n0)/r.dn,r.nn-1.0001),b=Math.floor(S),y=S-b;return r.data[(c*r.nn+b)*4]*(1-y)+r.data[(c*r.nn+b+1)*4]*y}return this._bilin(d+w*f,h,i).g},m=o-1,g=(r.nn-1)*r.dn+r.n0,x=p(g),v=(w,S)=>{let b=d+S*f,y=((1+w)*s.n+c)*4;n[y]=this.sample(b,h,i).T,n[y+1]=b};for(;m>=0&&x<e+m*t;)v(m--,g);for(let w=g;m>=0&&w>l;){let S=w>r.n0?r.dn:1;w-=S;let b=p(w);for(;m>=0&&b<e+m*t;){let y=e+m*t;v(m--,w+S*((y-b)/Math.max(x-b,1e-6)))}x=b}for(;m>=0;)v(m--,l)}s.data=n,s.levels={z0:e,dz:t,count:o}}_row(e){let t=this.profiles;return t.rows[mo(Math.round((e-t.s0)/t.ds),0,t.rows.length-1)]}shoreAt(e){let t=this.shoreTable,o=mo((e-t.s0)/t.ds,0,t.n-1.0001),s=Math.floor(o),r=o-s,n=t.data,i=l=>n[s*4+l]*(1-r)+n[s*4+4+l]*r;return[i(0),i(1),i(2),i(3)]}shoreAtLevel(e,t){let o=this.shoreTable,s=o.levels,r=o.data,n=mo((e-o.s0)/o.ds,0,o.n-1.001),i=mo((t-s.z0)/s.dz,0,s.count-1.001),l=Math.floor(n),c=Math.floor(i)+1,h=n-l,d=i-Math.floor(i),u=(f,p)=>r[(f*o.n+l)*4+p]*(1-h)+r[(f*o.n+l+1)*4+p]*h;return[u(c,0)*(1-d)+u(c+1,0)*d,u(c,1)*(1-d)+u(c+1,1)*d]}_taper(e){let t=this.shoreTable,o=t.s0,s=t.s0+(t.n-1)*t.ds,r=(n,i,l)=>{let c=mo((l-n)/(i-n),0,1);return c*c*(3-2*c)};return r(o,o+20,e)*(1-r(s-20,s,e))}_breaks(e,t,o,s,r){let n=this.profiles.pk,i=e.n,l=[],c=this._brkKL||(this._brkKL=new Float64Array(8)),h=this._brkBL||(this._brkBL=new Float64Array(8)),d=this.sea,u=ls(d,o),f=vr(d,u),p=this._brkScratch&&this._brkScratch.B.length>=i?this._brkScratch:this._brkScratch={B:new Float64Array(i*2),H:new Float64Array(i*2),h:new Float64Array(i*2)};for(let v=i-1;v>=0;v--){let w=(e.o+v)*Rt,S=-n[w+2],b=n[w+1],y=s+this._taper(b)*Math.sqrt(this.shoreAt(b)[2])*Pu(s-S)*bn(0,1,r,d.energy,f);for(let R=0;R<8;R++)c[R]=n[w+4+R],h[R]=n[w+12+R];let C=K0(c,h,t,S,y,f);p.B[v]=C.beta,p.H[v]=C.H,p.h[v]=y-S}let m=v=>n[(e.o+v)*Rt+3],g=!0,x=i-1;for(let v=i-1;v>=0;v--){let w=(e.o+v)*Rt,S=Math.max(n[w+2],0)/Math.max(Math.hypot(n[w]-n[e.o*Rt],n[w+1]-n[e.o*Rt+1]),2),b=m(v)-Nu(e.Q,o,p.h[v],Di(S,p.H[v],f));for(;x>0&&m(x-1)<=b;)x--;let y=p.B[x],C=p.H[x];if(x>0&&m(x)<b){let E=(b-m(x))/Math.max(m(x-1)-m(x),1e-9);y+=(p.B[x-1]-y)*E,C+=(p.H[x-1]-C)*E}let R=b-m(v);if(Math.abs(R)>=.01){let E=us(0,Ee.SECTION_HAND,Math.sign(-R)*(p.B[v]-y));y=p.B[v]+(y-p.B[v])*E,C=p.H[v]+(C-p.H[v])*E}else y=p.B[v],C=p.H[v];if(g&&y>.5&&p.h[v]>.05){let E=(e.o+v)*Rt,k=(e.o+x)*Rt,B=Math.max(n[k+2],0)/Math.max(Math.hypot(n[k]-n[e.o*Rt],n[k+1]-n[e.o*Rt+1]),2);l.push({tBreak:n[E+3]+u,brk:{x:n[E],z:n[E+1]},Hb:C,depth:p.h[v],P:Di(B,C,f),from:{x:n[k],z:n[k+1],depth:p.h[x]}}),g=!1}else!g&&y<.3&&(g=!0)}return l}setClock(e,t=0){this.epoch=(typeof e=="number"?e:e.getTime())-1e3*t}setSwell(e,{immediate:t=!1}={}){let o=Math.max(Number(e)||To,.1);this.sea.energy=o/To,this._seaTarget=Tu(o)/Ca.TP,(t||this._seaTick===void 0&&!this.deserialized)&&this._setSeaClock(nc(this._seaTarget,this.sea.clock.lo))}get swell(){return To*(this.sea.energy??1)}get seaPeriod(){return Ca.TP*(this._seaTarget??1)}periodAt(e){return Ca.TP*vr(this.sea,e)}tickSea(e){let t=this._seaTick,o=Math.fround(this._seaTarget??1);this._seaTick=e;let s=this.sea.clock,r=s.data,n=this._seaWindow();if(t!==void 0&&e<t-1){(s.n>1||r[2]!==o)&&this._setSeaClock(nc(o,s.lo));return}let i=!1;for(;s.n>1&&r[4]<e-n.hi-Zu;)r.copyWithin(0,4,4*s.n),s.n--,i=!0;let l=4*(s.n-1),c=e-n.lo;if(r[l+2]!==o){if(s.n>1&&r[l]>c+mw)r[l-2]===o?s.n--:(r[l+2]=o,r[l+3]=Math.fround(1/o)),i=!0;else if(s.n<is){let h=Math.fround(Math.max(c+pw,s.n>1?r[l]+n.spacing:-1/0)),d=Math.fround(ns(this.sea,h));r.set([h,d,o,Math.fround(1/o)],4*s.n),s.n++,i=!0}}i&&s.v++}_seaWindow(){if(this._seaWin)return this._seaWin;let e=1/0,t=-1/0;for(let o=0;o<this.dataA.length;o+=4){let s=this.dataA[o];s<e&&(e=s),s>t&&(t=s)}return this._seaWin={lo:e,hi:t,spacing:(t-e+Zu)/(is-2)}}getSeaClock(){let e=this.sea.clock;return{n:e.n,data:e.data.slice(),v:e.v,lo:e.lo}}setSeaClock(e){this._setSeaClock(e)}_setSeaClock(e){let t=this.sea.clock;t.data.set(e.data),t.n=e.n,t.lo=e.lo??t.lo,t.v=Math.max(t.v,e.v??0)+1}setTide(e=this.tideMode,t=this.tideOffset){this.tideMode=e==="fixed"?"fixed":"real",this.tideOffset=Number(t)||0}tide(e){return(this.tideMode==="fixed"?0:Ps(this.epoch+1e3*e))+this.tideOffset}seepLevel(e){let t=-1/0;for(let o=0;o<=uw;o+=600)t=Math.max(t,this.tide(e-o)-fw*o);return t}levelAt(e,t){let[o,,s]=this.shoreAt(e);return bn(this.tide(t),s,Fu(this.sea,t-o)[0],this.sea.energy,vr(this.sea,t-o))}_since(e,t){return t-this.shoreAtLevel(e,this.levelAt(e,t))[0]}_arrival(e,t){let o=ls(this.sea,t),s=this.shoreAt(e)[0]+o;for(let r=0;r<4;r++)s=this.shoreAtLevel(e,this.levelAt(e,s))[0]+o;return s}_swash(e,t,o){let[,s,r]=this.shoreAt(e);return Du(this.sea,s,r,this.tide(o),t)}crestInfo(e,t){let o=this._arrival(e,t),s=this._swash(e,t,o),r=this._row(e),n=r.s===e?s.H0:Mi(this.sea,this.shoreAt(r.s)[1],t),i=r.s===e?o:this._arrival(r.s,t),l=this._breaks(r,n,t,this.tide(i),wn(this.sea,t)[3]),c=l[0]||{tBreak:o,brk:{x:this.shoreAtLevel(e,s.B0)[1],z:e},Hb:0,depth:0};return{s:e,m:t,H0:s.H0,Hb:c.Hb,breakDepth:c.depth,brk:c.brk,tBreak:c.tBreak,tShore:o,level:s.B0,runup:ki(s),backwash:s.B0+s.lo,swashUp:s.tUp,swashDur:s.dur,breaks:l,strandedFoam:Y0(e,t,s.H0,this.sea.energy??1,this.beachFoamSupply(),No().persist)}}crestOnRay(e,t,o,s={}){let r=this._row(e),n=this.profiles.pk,i=y=>n[(r.o+y)*Rt+3],l=o-ls(this.sea,t),c=0,h=r.n-1;if(r.n<2||l>i(0)||l<i(h))return null;for(;h-c>1;){let y=c+h>>1;i(y)>=l?c=y:h=y}let d=(r.o+c)*Rt,u=(r.o+h)*Rt,f=n[d+3]-n[u+3],p=f>0?(n[d+3]-l)/f:0;s.x=n[d]+(n[u]-n[d])*p,s.z=n[d+1]+(n[u+1]-n[d+1])*p;let m=Math.max(c-2,0),g=Math.min(h+2,r.n-1),x=(r.o+m)*Rt,v=(r.o+g)*Rt,w=n[x]-n[v],S=n[x+1]-n[v+1],b=Math.hypot(w,S)||1;return s.kx=w/b,s.kz=S/b,s.c=b/Math.max(n[x+3]-n[v+3],.001),s}crestAmplitude(e,t){let o=this._breaks(this._row(e),Mi(this.sea,this.shoreAt(e)[1],t),t,this.tide(this._arrival(e,t)),wn(this.sea,t)[3]);return o.length?o[0].Hb:0}runup(e,t){return ki(this._swash(e,t,this._arrival(e,t)))}crestTime(e){return ls(this.sea,e)}crestCountAt(e,t){return ku(this.sea,e,t)}crestIndexAt(e,t){return Math.floor(cs(this.sea,this._since(e,t)))}swashEdgeAt(e,t){let o=this._since(e,t),s=Math.floor(cs(this.sea,o)),r=this._swash(e,s,t),n=this._swash(e,s-1,t),i=Ci(r,o-ls(this.sea,s)),l=o-ls(this.sea,s-1);return l<n.dur?Math.max(i,Ci(n,l)):i}foamPopRate(e,t){let o=this._since(e,t),s=Math.floor(cs(this.sea,o)),r=-1/0,n=0,i=this.sea.energy??1,l=this.beachFoamSupply(),c=No().persist;for(let h=0;h<Fi;h++){let d=s-h,u=o-ls(this.sea,d),f=this._swash(e,d,t);if(h>=Li&&(c<=1||u-f.tUp>Pi*c))break;let p=ki(f),m=Ci(f,u),g=Y0(e,d,f.H0,i,l,c),x=Math.max(p-2*g.bandWidth,r),v=Math.max(p-.5*g.bandWidth,.5*(x+p));if(h<2&&u<f.dur&&v<m){r=Math.max(r,m);continue}if(g.amount>0&&p>x){let w=(u-Hu(f,v))/g.lifetime;if(w>0&&w<1){let S=(p-x+.03)/Ee.BEACH_SLOPE,b=720*.6*g.amount*S;n+=b*6*w*(1-w)/g.lifetime}}r=Math.max(r,u<f.tUp?m:p)}return n}carriedFoam(){let e=this.sea.energy??1,t=this._seaTarget??1,o=Za(),s=No();if(e!==this._supE||t!==this._supS||o!==this._supU||s!==this._supW){if(!this._carryRef){let i={yield:rt.YIELD,life:rt.LIFE,whitecapLife:1,whitecapCover:()=>1};this._carryRef=this._breakFoamCarry(1,1,i),this._supRef=this._carryRef[0]+this._windFoamFlux(fo,i)}let r=this._breakFoamCarry(e,t,s),n=this._windFoamFlux(o,s);for(let i=0;i<r.length;i++)r[i]+=n;this._carry=r,this._supply=r[0]/this._supRef,this._supE=e,this._supS=t,this._supU=o,this._supW=s}return this._carry}beachFoamSupply(){return this.carriedFoam(),this._supply}_breakFoamCarry(e,t,o){let s=this.profiles.pk,r=this.profiles.rows,n=Ya,i=new Float64Array(8),l=new Float64Array(8),c=new Float32Array(n),h=0;for(let u=0;u<r.length;u+=2,h++){let f=r[u],p=f.o*Rt,m=s[p+3],g=0,x=n-1,v=1/0,w=0;for(let S=f.n-1;S>=0;S--){let b=(f.o+S)*Rt,y=s[b+2],C=m-s[b+3];if(S<f.n-1&&(g*=Math.exp(-(s[b+3]-s[b+Rt+3])/o.life)),y>.02&&S>0){for(let k=0;k<8;k++)i[k]=s[b+4+k],l[k]=s[b+12+k];let R=Math.hypot(s[b]-s[b-Rt],s[b+1]-s[b-Rt+1]),E=y/Math.max(Math.hypot(s[b]-s[p],s[b+1]-s[p+1]),2);for(let k of $0){let B=K0(i,l,Ee.H0_MEAN*e*k,-y,0,t),W=us(.3,.7,B.beta);W>0&&(g+=W*Au(B.H,y,Di(E,B.H,t)).V*R/$0.length)}}for(;x>=0&&j0[x]>=C;){let R=j0[x];c[x]+=v===1/0||v===C?g:w+(g-w)*(v-R)/(v-C),x--}v=C,w=g}for(;x>=0;x--)c[x]+=g}let d=o.yield/(h*Ee.TP*t);for(let u=0;u<n;u++)c[u]*=d;return c}_windFoamFlux(e,t){let o=Math.min(sc(e)*t.whitecapCover(e),wt.MEAN_AREA),s=wt.GROW,r=wt.SHAPE/(s/2+(1-s)*(1-s)/2);return o/r*Mu(r)*wt.SHAPE/(wt.LIFE*t.whitecapLife)*t.yield*t.life*wt.DRIFT*e}shoreTime(e){return this.shoreAt(e)[0]}serialize(){let e=this.profiles,t=this.shoreTable,o=e.pk.slice(),s=t.data.slice(),r=this.sea.table.slice(),n={v:3,period:this.period,dirDeg:this.dirDeg,omega:this.omega,dir:{...this.dir},c0:this.c0,cg0:this.cg0,profiles:{s0:e.s0,ds:e.ds,rows:e.rows,pk:o},shoreTable:{s0:t.s0,ds:t.ds,n:t.n,levels:{...t.levels},data:s},sea:{...this.sea,table:r,clock:this.getSeaClock()},seaTarget:this._seaTarget,epoch:this.epoch,tideMode:this.tideMode,tideOffset:this.tideOffset,shoreSamples:this.shoreSamples,timings:this.timings,buildMs:this.buildMs};return{data:n,transfer:[o.buffer,s.buffer,r.buffer,n.sea.clock.data.buffer]}}static deserialize(e){if(!e||e.v!==3)throw new Error("WaveField.deserialize: unknown format");let t=Object.create(a.prototype);return Object.assign(t,e),t._seaTarget=e.seaTarget,delete t.v,delete t.seaTarget,t.deserialized=!0,t}gpu(){if(this._gpu)return this._gpu;let e=(n,i,l,c)=>{let h=new n[0].constructor(n.reduce((u,f)=>u+f.length,0));n.forEach((u,f)=>h.set(u,f*u.length));let d=new it.DataArrayTexture(h,i,l,n.length);return d.format=it.RGBAFormat,d.type=c,d.minFilter=d.magFilter=it.NearestFilter,d.wrapS=d.wrapT=it.ClampToEdgeWrapping,d.generateMipmaps=!1,d.needsUpdate=!0,d},t=this.far,o=this.shoreTable,s=[[t.data,t.nx],[o.data,o.n],[this.sea.table,this.sea.width],[this.beach.data,this.beach.nn]],r=s.map(([n])=>Bt.addTable(n));return this._gpu={uniforms:{uWaveField:{value:e([this.dataA,this.dataB],this.nx,this.nz,it.FloatType)},uWaveLevels:{value:e([Qu(this.dataC),Qu(this.dataD)],this.nx,2*this.nz,it.HalfFloatType)},uWaveTableBase:{value:new it.Vector4(...r)},uWaveTableWidth:{value:new it.Vector4(...s.map(([,n])=>n))},uDataAtlas:Bt.uniform},shoreLevels:new it.Vector3(o.levels.z0,o.levels.dz,o.levels.count),seaGrid:new it.Vector4(this.sea.duration,this.sea.count,this.sea.bin,this.sea.bins),beachGrid:new it.Vector3(this.beach.n0,this.beach.dn,this.beach.nn),grid:new it.Vector4(this.x0,this.z0,this.cell,0),gridN:new it.Vector2(this.nx,this.nz),farGrid:new it.Vector4(t.x0,t.z0,t.cell,0),farN:new it.Vector2(t.nx,t.nz),shoreGrid:new it.Vector3(o.s0,o.ds,o.n),dir:new it.Vector4(this.dir.x,this.dir.z,1/this.c0,this.period)},this._gpu}}});function Pn(a,e){let t=new Float32Array(a);for(let o=0;o<a;o++)t[o]=e()+e()+e()-1.5;return t}function ic(a,e){let t=Pn(a,e),o=new Float32Array(a),s=0,r=0,n=0,i=0,l=0,c=0,h=0;for(let d=0;d<a;d++){let u=t[d];s=.99886*s+u*.0555179,r=.99332*r+u*.0750759,n=.969*n+u*.153852,i=.8665*i+u*.3104856,l=.55*l+u*.5329522,c=-.7616*c-u*.016898,o[d]=s+r+n+i+l+c+h+u*.5362,h=u*.115926}return o}function xw(a,e,t){let o=Pn(a,e),s=new Float32Array(a),r=Math.exp(-2*Math.PI*20/t),n=0;for(let i=0;i<a;i++)n=r*n+o[i],s[i]=n;return s}function ww(a,e,t){let o=new Float32Array(a),s=Pn(a,e),r=Math.exp(-2*Math.PI*300/t),n=0,i=0,l=new Float32Array(a);for(let d=0;d<a;d++)n=r*n+(1-r)*(e()-.5),l[d]=Math.abs(n),i+=l[d];i/=a;for(let d=0;d<a;d++)o[d]=s[d]*(.35+.65*l[d]/i);Gi(o);let c=new Float32Array(a),h=2e4;for(let d=0;d+=Math.max(1,Math.round(-Math.log(1-e())/h*t)),!(d>=a);){let u=Math.max(-2.5,Math.min(2.5,(e()+e()+e()-1.5)*2)),f=.5+1.5*e();for(let p=0;p<6&&d+p<a;p++)c[d+p]+=u*Math.exp(-p/f)}Gi(c);for(let d=0;d<a;d++)o[d]=Math.sqrt(.75)*o[d]+.5*c[d];return o}function bw(a,e,t,o){let s=new Float32Array(a);for(let[r,n,i]of o){let l=Gi(r(a,e,t));for(let[h,d,u,f]of n)Ju(l,t,h,d,u,f);let c=Math.sqrt(i);for(let h=0;h<a;h++)s[h]+=c*l[h]}return s}function Ju(a,e,t,o,s,r=0){o=Math.min(o,.45*e);let n=2*Math.PI*o/e,i=Math.cos(n),l=Math.sin(n)/(2*s),c,h,d,u,f,p;if(t==="lowpass")h=1-i,c=d=h/2,u=1+l,f=-2*i,p=1-l;else if(t==="highpass")h=-(1+i),c=d=(1+i)/2,u=1+l,f=-2*i,p=1-l;else if(t==="bandpass")c=l,h=0,d=-l,u=1+l,f=-2*i,p=1-l;else{let w=Math.pow(10,r/40);c=1+l*w,h=-2*i,d=1-l*w,u=1+l/w,f=-2*i,p=1-l/w}c/=u,h/=u,d/=u,f/=u,p/=u;let m=0,g=0,x=0,v=0;for(let w=0;w<a.length;w++){let S=a[w],b=c*S+h*m+d*g-f*x-p*v;g=m,m=S,v=x,x=b,a[w]=b}return a}function Gi(a){let e=0;for(let o=0;o<a.length;o++)e+=a[o]*a[o];let t=1/Math.sqrt(e/a.length||1);for(let o=0;o<a.length;o++)a[o]*=t;return a}function yw(a,e,t,o){let s=new Float32Array(t);for(let r=o;r<t;r++)s[r]=a[e+r];for(let r=0;r<o;r++){let n=Math.PI/2*(r/o);s[r]=a[e+r]*Math.sin(n)+a[e+t+r]*Math.cos(n)}return s}function lc(a,e=1){let t={},o=0;for(let[s,r]of Object.entries(Sw)){let n=We(e*7919+ ++o*104729),i=Math.round(r.secs*a),l=Math.round(vw*a),c=Math.round(gw*a),h=Gi(r.gen(c+i+l,n,a));for(let[d,u,f,p]of r.filters)Ju(h,a,d,u,f,p);t[s]=yw(h,c,i,l)}return{sampleRate:a,data:t}}function ef(a,e=1,t=null){let{sampleRate:o,data:s}=t||lc(a.sampleRate,e),r={};for(let[n,i]of Object.entries(s)){let l=a.createBuffer(1,i.length,o);l.copyToChannel(i,0),r[n]=l}return r}var vw,gw,Sw,cc=ve(()=>{Qt();vw=.12,gw=.5;Sw={outer:{secs:18.7,filters:[],gen:(a,e,t)=>bw(a,e,t,[[ic,[["highpass",35,.6],["peaking",160,.8,3],["lowpass",1300,.5]],.85],[Pn,[["highpass",1200,.6],["lowpass",5e3,.6]],.15]])},crash:{gen:ic,secs:17.3,filters:[["highpass",45,.6],["peaking",250,.8,3],["lowpass",3400,.5]]},hiss:{gen:Pn,secs:13.1,filters:[["highpass",750,.6],["lowpass",8e3,.6]]},swash:{gen:ic,secs:16.1,filters:[["bandpass",2300,.5]]},fizz:{gen:ww,secs:14.9,filters:[["highpass",2600,.6],["highpass",2600,.6],["lowpass",12e3,.6]]},roar:{gen:xw,secs:12.7,filters:[["lowpass",380,.5]]}}});function uf(a,e,t,o,s=a.sampleRate){let r=Math.round(t*s),n=Math.round(.1*s),i=a.createBuffer(e,r,s);for(let l=0;l<e;l++){let c=new Float32Array(r+n);o(c);let h=0;for(let f=0;f<r+n;f++)h+=c[f]*c[f];let d=1/Math.sqrt(h/(r+n)||1),u=i.getChannelData(l);for(let f=0;f<r;f++)u[f]=c[f]*d;for(let f=0;f<n;f++){let p=(f+.5)/n;u[f]=u[f]*Math.sin(.5*Math.PI*p)+c[r+f]*d*Math.cos(.5*Math.PI*p)}}return i}function Vw(a,e){let t=0;for(let s=0;s<a.length;s++)t=.998*t+(e()-.5),a[s]=t;let o=0;for(let s=0;s<a.length;s++)o+=a[s];o/=a.length;for(let s=0;s<a.length;s++)a[s]-=o}function qw(a,e,t){let o=0;for(;;){o+=-Math.log(1-t())/250;let s=Math.floor(o*e);if(s>=a.length)break;let r=3e3+6e3*t(),n=(1e-4+3e-4*t())*e,i=.05+Math.pow(t(),4),l=t()<.5?-1:1,c=Math.min(a.length-s,Math.ceil(6*n));for(let h=0;h<c;h++)a[s+h]+=l*i*Math.sin(2*Math.PI*r*h/e)*Math.exp(-h/n)}}function ff(a,e,t,o,s){let r=a.sampleRate,n=Math.ceil(r*(.002+7*t)),i=a.createBuffer(1,n,r),l=i.getChannelData(0),c=.0015,h=s*t,d=0;for(let u=0;u<n;u++){let f=u/r,p=e*(1+o*(1-Math.exp(-f/h)));d+=2*Math.PI*p/r;let m=f<c?Math.sin(.5*Math.PI*f/c)**2:1,g=u>.85*n?.5+.5*Math.cos(Math.PI*(u-.85*n)/(.15*n)):1;l[u]=Math.sin(d)*m*Math.exp(-f/t)*g}return i}function $w(a,e){let t=a.sampleRate,o=Math.round(.6*t),s=a.createBuffer(2,o,t);for(let r=0;r<2;r++){let n=s.getChannelData(r),i=0,l=0;for(let c=0;c<o;c++){let h=c/t,d=e()+e()+e()-1.5;l+=.15*(d-l);let u=d-.6*i;i=d;let f=(h<.006?Math.sin(.5*Math.PI*h/.006)**2:1)*(.7*Math.exp(-h/.08)+.3*Math.exp(-h/.2))*(c>.9*o?(o-c)/(.1*o):1);n[c]=(.6*u+.6*l)*f}}return s}var tf,af,Ew,Tw,_w,Rw,Aw,of,Mw,Cw,sf,kw,Lw,Fw,Pw,rf,nf,Dw,lf,cf,hf,zw,Hw,Nw,Ww,Ow,Gw,Bw,Iw,df,Dn,Uw,Bi,pf=ve(()=>{Qt();tf=620,af=300,Ew=1.6,Tw=[.5176,.7071,1.9319],_w=[.5412,1.3066],Rw=180,Aw=4,of=.6,Mw=1.25,Cw=.15,sf=[-.1,.12],kw=.03,Lw=.07,Fw=1600,Pw=.05,rf=700,nf=12e3,Dw=.9,lf=.12,cf=.3,hf=.012,zw=15e-5,Hw=.12,Nw=.012,Ww=.05,Ow=.03,Gw=.8,Bw=.5,Iw=28,df=.03,Dn=(a,e,t)=>a<e?e:a>t?t:a,Uw=(a,e,t)=>{let o=Dn((t-a)/(e-a),0,1);return o*o*(3-2*o)},Bi=class{constructor(e,{input:t,output:o,seed:s=1,oneShots:r=!0,bed:n=!0}){this.ctx=e,this.oneShotsOn=r,this.bedOn=n,this.input=t,this.output=o,this.seed=s,this.rand=We(s*7919+17>>>0);let i=l=>{let c=e.createGain();return c.gain.value=l,c};this.gClean=i(1),this.gAir=i(1),t.connect(this.gClean).connect(this.gAir).connect(o),this.built=!1,this.u=0,this.depth=-1,this.sub=!1,this.lastNow=null,this.pos=null,this.speed=0,this.vy=0,this.fc=-1,this.voiceEnds=[],this.lastSurface=-1e9,this.lastDive=-1e9,this.loops=null,this.idleSince=0,this.rumbleW=-1,this._buffers()}get status(){return{u:this.u,depth:this.depth,under:this.sub}}_build(){let e=this.ctx;this.built=!0;let t=(n=0)=>{let i=e.createGain();return i.gain.value=n,i},o=(n,i,l)=>{let c=e.createBiquadFilter();return c.type=n,c.frequency.value=i,c.Q.value=l,c};this.earLp=_w.map(n=>o("lowpass",nf,n)),this.gEar=t(0),this.input.connect(this.earLp[0]).connect(this.earLp[1]).connect(this.gEar).connect(this.gAir),this.shelf=o("lowshelf",Rw,.7),this.shelf.gain.value=Aw,this.wetLp=Tw.map(n=>o("lowpass",tf,n));let s=t(Mw*of);s.channelCount=1,s.channelCountMode="explicit",s.channelInterpretation="speakers";let r=t(Cw*of);this.gWet=t(0),this.input.connect(this.shelf).connect(this.wetLp[0]).connect(this.wetLp[1]).connect(this.wetLp[2]),this.wetLp[2].connect(s).connect(this.gWet),this.wetLp[2].connect(r).connect(this.gWet),this.gWet.connect(this.output),this.gBed=t(0),this.bedOn&&this.gBed.connect(this.output),this.rumbleLp=o("lowpass",140,.7),this.gRumble=t(hf),this.rumbleLp.connect(this.gRumble).connect(this.gBed),this.gCrackle=t(zw),this.gCrackle.connect(this.gBed),this.oneShots=t(1),this.oneShots.connect(this.output)}_buffers(){let e=this.ctx,t=e.sampleRate,o=We(this.seed*104729+5>>>0);this.rumbleBuf=uf(e,1,7.3,s=>Vw(s,o),8e3),this.crackleBuf=uf(e,1,3.7,s=>qw(s,t,o)),this.bubbles=[];for(let s=0;s<16;s++){let r=.0045*Math.pow(4,(s+o())/16),n=3.26/r,i=8+10*o();this.bubbles.push({buf:ff(e,n,i/(Math.PI*n),.25+.45*o(),.7+o()),amp:Math.sqrt(r/.008)})}this.drips=[];for(let s=0;s<5;s++){let r=1300+1300*o();this.drips.push({buf:ff(e,r,(6+4*o())/(Math.PI*r),.6+.9*o(),.5),amp:1})}this.splashBuf=$w(e,o)}_startLoops(e){if(this.loops)return;let t=this.ctx,o=(s,r)=>{let n=t.createBufferSource();return n.buffer=s,n.loop=!0,n.connect(r),n.start(e,this.rand()*s.duration),n};this.loops=[o(this.rumbleBuf,this.rumbleLp),o(this.crackleBuf,this.gCrackle)]}_stopLoops(e){if(this.loops){for(let t of this.loops)try{t.stop(e)}catch{}this.loops=null}}stop(){this._stopLoops(this.ctx.currentTime)}_glide(e,t,o,s){e.cancelScheduledValues(o),e.setTargetAtTime(t,o,s),(t===0||t===1)&&e.setValueAtTime(t,o+10*s)}_fade(e,t,o,s){e.cancelScheduledValues(o),e.setValueAtTime(e.value,o),e.linearRampToValueAtTime(t,o+s)}_voiceFree(e){let t=this.voiceEnds;for(let o=t.length-1;o>=0;o--)t[o]<=e&&t.splice(o,1);return t.length<Iw}_play(e,t,o,s,r,n=this.oneShots){if(!this.oneShotsOn||!this._voiceFree(t))return;let i=this.ctx,l=i.createBufferSource();l.buffer=e.buf,l.playbackRate.value=s;let c=i.createGain();c.gain.value=o*e.amp;let h=c;if(r&&i.createStereoPanner){let d=i.createStereoPanner();d.pan.value=r,c.connect(d),h=d}l.connect(c),h.connect(n),l.start(t),this.voiceEnds.push(t+e.buf.duration/s)}_bubble(e,t,o=.5){let s=this.rand(),r=Math.min(this.bubbles.length-1,Math.floor(this.bubbles.length*Math.pow(s,1.6-1.2*o))),n=this.bubbles[this.bubbles.length-1-r];this._play(n,e,Hw*t*Math.exp(.5*(this.rand()-.5)),.85+.35*this.rand(),.5*(this.rand()*2-1))}_splash(e,t,o){if(!this.oneShotsOn)return;let s=this.ctx.createBufferSource();s.buffer=this.splashBuf,s.playbackRate.value=.9+.2*this.rand();let r=this.ctx.createGain();r.gain.value=t,s.connect(r).connect(o),s.start(e)}update(e,t,o){let s=this.lastNow===null?0:Dn(e-this.lastNow,0,.1);if(this.lastNow=e,this.pos&&s>0){let h=Math.hypot(t.px-this.pos[0],t.py-this.pos[1],t.pz-this.pos[2])/s,d=Math.min(1,s/.25);this.speed+=(Math.min(h,8)-this.speed)*d,this.vy+=((t.py-this.pos[1])/s-this.vy)*d}this.pos=this.pos||[0,0,0],this.pos[0]=t.px,this.pos[1]=t.py,this.pos[2]=t.pz;let r=this.u,n=o?.state,i=o?.surfaceAtCamera;if(i!=null&&Number.isFinite(i)&&(this.depth=i-t.py),!o||n==="air"||n==null?r=0:n==="under"?r=1:i!=null&&(r=Uw(sf[0],sf[1],this.depth)),r>.001&&!this.built&&this._build(),!this.built)return;if(r<.001?r=0:r>.999&&(r=1),r!==this.u){let h=r>this.u?kw:Lw;this._glide(this.gWet.gain,r,e,h),this._glide(this.gAir.gain,1-r,e,h),this.gBed.gain.cancelScheduledValues(e),this.gBed.gain.setTargetAtTime(r,e,2*h),this.u=r}r>0?(this.idleSince=e,this._startLoops(e)):this.loops&&e-this.idleSince>3&&this._stopLoops(e);let l=Math.max(0,this.depth),c=af+(tf-af)*Math.exp(-l/Ew);if(r>0&&Math.abs(c-this.fc)>.03*this.fc){for(let h of this.wetLp)h.frequency.setTargetAtTime(c,e,.2);this.fc=c}if(!this.sub&&r>=Gw){this.sub=!0;for(let p of this.wetLp)p.frequency.cancelScheduledValues(e),p.frequency.setValueAtTime(Fw,e),p.frequency.setTargetAtTime(c,e,Pw);this.fc=c;for(let p of this.earLp)p.frequency.cancelScheduledValues(e),p.frequency.setValueAtTime(rf,e);this._fade(this.gClean.gain,0,e,.03),this._fade(this.gEar.gain,1,e,.03);let h=Dn((e-this.lastSurface)/2,.25,1),d=Dn(-this.vy/1.5,0,1),u=h*(.5+.5*d);this._splash(e+.005,Ww*u,this.shelf);let f=Math.round(10+22*u);for(let p=0;p<f;p++)this._bubble(e+df+.35*-Math.log(1-.95*this.rand()),.6+.6*u,.7);this.lastDive=e}else if(this.sub&&r<=Bw){this.sub=!1,this.lastSurface=e;for(let u of this.earLp)u.frequency.cancelScheduledValues(e),u.frequency.setValueAtTime(rf,e),u.frequency.exponentialRampToValueAtTime(nf,e+Dw);for(let[u,f]of[[this.gClean.gain,1],[this.gEar.gain,0]])u.cancelScheduledValues(e),u.setValueAtTime(u.value,e),u.setTargetAtTime(f,e+lf,cf),u.setValueAtTime(f,e+lf+10*cf);let h=Dn((e-this.lastDive)/2,.3,1);this._splash(e+.01,Ow*h,this.input);let d=Math.round(4+6*h);for(let u=0;u<d;u++){let f=e+.05+2.2*Math.pow(this.rand(),1.7);this._play(this.drips[Math.floor(this.rand()*this.drips.length)],f,Nw*(.5+this.rand()),.9+.2*this.rand(),.6*(this.rand()*2-1),this.input)}}if(r>0&&s>0){let h=Math.exp(-(e-this.lastDive)/1.5),d=r*(1.5+3*this.speed+6*h)+20*r*(1-r),u=0;for(let f=d*s;f>0;f-=1)this.rand()<f&&u++;for(let f=0;f<u;f++)this._bubble(e+df+s*this.rand(),r*(.5+.5*this.rand()),r<.9?.3:.5)}if(r>0){let h=hf*Math.exp(.45*(Ge(e*.07,3.1)+.6*Ge(e*.31,7.7)-.8)*2);Math.abs(h-this.rumbleW)>.03*this.rumbleW&&(this.gRumble.gain.setTargetAtTime(h,e,.5),this.rumbleW=h)}}}});function Vi(a,e,t,o,s,r=0){let n=Fe(a,e),i=t==null?-1:t-n;if(i>.005)return{kind:"splash",depth:i,wade:i>Kw-Xw*r-jw};let l=-1/0;if(o?.swashEdgeAt)for(let c=0;c<4;c++)l=Math.max(l,o.swashEdgeAt(e,s-3*c));return{kind:n<l+.15||i>-.01?"wet":"dry",depth:i}}function mf({speed:a=2.2,crouch:e=0},t){return Qw*Math.min(2,Math.max(.4,a/2.2))*(1-.5*e)*Math.min(1,.5+.05/Math.max(t,.02))}function pc(a,e,t,o,s,r){let n=Math.floor(t*e),i=Math.min(a.length-n,Math.ceil(s*6*e));for(let l=0;l<i;l++){let c=l/e;a[n+l]+=r*Math.sin(Ar*o*c*(1-.3*c/(s*6)))*Math.exp(-c/s)*Math.min(1,c*600)}}function Oa(a,e,t){let o=1-Math.exp(-Ar*t/e),s=0;for(let r=0;r<a.length;r++)s+=o*(a[r]-s),a[r]=s;return a}function Rr(a,e,t){let o=Math.exp(-Ar*t/e),s=0,r=0;for(let n=0;n<a.length;n++)s=o*(s+a[n]-r),r=a[n],a[n]=s;return a}function uc(a,e,t,o,s,r,n){for(let i=0;i<r;i++){let l=o+s*Math.pow(t(),1.6),c=Math.floor(l*e),h=n*(.3+t())*(1-.6*(l-o)/s),d=Math.floor((4e-4+.0012*t())*e);for(let u=0;u<d&&c+u<a.length;u++)a[c+u]+=h*zn(t)*Math.exp(-u/(.3*d))}}function Hn(a,e,t=.9){let o=0;for(let r=0;r<a.length;r++)o=Math.max(o,Math.abs(a[r]));if(o>0)for(let r=0;r<a.length;r++)a[r]*=t/o;let s=Math.floor(.003*e);for(let r=0;r<s;r++)a[a.length-1-r]*=r/s;return a}function Zw(a,e){let t=new Float32Array(Math.floor(fc*a)),o=new Float32Array(t.length),s=.005,r=.09+.04*e();uc(o,a,e,s,.07,260,1),uc(o,a,e,r,.09,220,.75),Rr(o,a,1800),Oa(o,a,6e3),Oa(o,a,6e3);for(let n=0;n<t.length;n++)t[n]=o[n];return pc(t,a,s,70+20*e(),.014,.25),Hn(t,a)}function Jw(a,e){let t=new Float32Array(Math.floor(fc*a)),o=.005;pc(t,a,o,85+25*e(),.018,.8);let s=new Float32Array(t.length),r=.12+.05*e(),n=r+.1+.05*e();for(let i=0;i<t.length;i++){let l=i/a,c=Math.exp(-((l-.05)**2)/(2*.03**2))+.6*Math.exp(-((l-n)**2)/(2*.012**2));s[i]=zn(e)*c}uc(s,a,e,o,.05,40,.15),Rr(s,a,180),Oa(s,a,900),Oa(s,a,1100);for(let i=0;i<t.length;i++)t[i]+=1.6*s[i];return Hn(t,a)}function e2(a,e,t){let o=new Float32Array(Math.floor(fc*a)),s=Math.min(1,t/.25),r=new Float32Array(o.length);for(let l=0;l<Math.floor(.03*a);l++)r[l]=zn(e)*Math.exp(-l/(.006*a));Rr(r,a,900),Oa(r,a,3200),Oa(r,a,3200);for(let l=0;l<o.length;l++)o[l]+=(.7-.3*s)*r[l];pc(o,a,.01,380-180*s,.02+.04*s,.35+.4*s);let n=Math.round(8+30*s);for(let l=0;l<n;l++){let c=.04+(.08+.25*s)*Math.pow(e(),.8),d=3260/(1.5+2.5*e()),u=.006+.012*e(),f=(.1+.16*e())*(1-.5*(c-.04)/.33),p=Math.floor(c*a),m=Math.floor(u*6*a),g=0;for(let x=0;x<m&&p+x<o.length;x++){let v=x/a;g+=Ar*d*(1+.3*v/(u*6))/a,o[p+x]+=f*Math.sin(g)*Math.exp(-v/u)*Math.min(1,v*1e3)}}let i=new Float32Array(o.length);for(let l=0;l<o.length;l++){let c=l/a;i[l]=zn(e)*Math.exp(-c/(.05+.1*s))*Math.min(1,c*200)}Rr(i,a,2e3),Oa(i,a,5e3),Oa(i,a,5e3);for(let l=0;l<o.length;l++)o[l]+=.14*i[l];return Oa(o,a,6e3),Hn(o,a)}function t2(a,e){let t=Math.floor(Yw*a),o=new Float32Array(t),s=new Float32Array(t),r=new Float32Array(t);for(let c=0;c<t;c++)s[c]=r[c]=zn(e);Rr(s,a,300),Oa(s,a,700),Oa(s,a,800),Rr(r,a,700),Oa(r,a,1400),Oa(r,a,1600);let n=.14+.06*e(),i=.16+.08*e();for(let c=0;c<t;c++){let h=c/a,d=h<n?Math.pow(Math.sin(.5*Math.PI*h/n),2):Math.exp(-(h-n)/i),u=Math.min(1,h/(n+i));o[c]=d*((1-.6*u)*s[c]+(.3+.7*u)*r[c])}let l=2+Math.floor(2*e());for(let c=0;c<l;c++){let h=n+.25*e(),d=3260/(2.5+2.5*e()),u=.008+.01*e(),f=.05+.06*e(),p=Math.floor(h*a),m=Math.floor(u*6*a),g=0;for(let x=0;x<m&&p+x<t;x++){let v=x/a;g+=Ar*d*(1+.4*v/(u*6))/a,o[p+x]+=f*Math.sin(g)*Math.exp(-v/u)*Math.min(1,v*3e3)}}return Hn(o,a)}function a2(a,e){let t=new Float32Array(Math.floor(.25*a)),o=480+120*e();for(let[s,r,n]of[[1,1,.05],[2.76,.6,.035],[5.4,.35,.02],[8.93,.2,.012]]){let i=o*s*(.98+.04*e());for(let l=0;l<t.length;l++){let c=l/a;t[l]+=r*Math.sin(Ar*i*c)*Math.exp(-c/n)*Math.min(1,c*2e3)}}return Hn(t,a,.7)}var Ii,fc,hc,jw,Kw,Xw,Yw,dc,Qw,Ui,Ar,zn,mc=ve(()=>{Qt();_t();Ii=6,fc=.45,hc={dry:.18,wet:.14,splash:.18,wade:.07},jw=.6,Kw=1.7,Xw=.7,Yw=.75,dc=[.01,.03,.06,.1,.15,.25];Qw=.012;Ui=class{constructor(e,t,{seed:o=1}={}){this.ctx=e,this.out=t,this.rand=We(o*7919+13);let s=e.sampleRate;this.bank={dry:[...Array(Ii)].map((r,n)=>this._buffer(Zw(s,We(o*101+n)))),wet:[...Array(Ii)].map((r,n)=>this._buffer(Jw(s,We(o*211+n)))),splash:dc.map((r,n)=>this._buffer(e2(s,We(o*307+n),r))),clank:[...Array(3)].map((r,n)=>this._buffer(a2(s,We(o*409+n)))),wade:[...Array(Ii)].map((r,n)=>this._buffer(t2(s,We(o*503+n))))}}_buffer(e){let t=this.ctx.createBuffer(1,e.length,this.ctx.sampleRate);return t.copyToChannel(e,0),t}play({kind:e="dry",depth:t=0,speed:o=2.2,foot:s=1,crouch:r=0,feet:n="bare",wade:i=!1}={}){if(i){let m=this.rand,g=Math.min(2.2,Math.max(.35,o/2.2));this._voice(this.bank.wade[Math.floor(m()*Ii)],.85+.3*m(),hc.wade*Math.pow(g,.7)*(.8+.4*m()),.25*s,.005);return}let l=this.bank[e]||this.bank.dry,c=this.rand,h;if(e==="splash"){let m=0;for(;m<dc.length-1&&dc[m+1]<=t;)m++;h=l[m]}else h=l[Math.floor(c()*l.length)];let d=Math.min(2.2,Math.max(.35,o/2.2)),u=(hc[e]??hc.dry)*Math.pow(d,.7)*(1-.4*r),f=.12*s;if(n==="gull"){for(let m=0;m<3;m++)this._voice(e==="splash"?h:l[Math.floor(c()*l.length)],1.6+.3*c(),.3*u*(.7+.5*c()),-f*(m%2?1:-1),.005+m*(.06+.03*c()));return}let p=(n==="boots"?.85:n==="robot"?.78:1)*(.92+.16*c());this._voice(h,p,u*(n==="boots"?1.15:1)*(.8+.4*c()),f,.005,n==="boots"||n==="robot"?2400:0),n==="robot"&&this._voice(this.bank.clank[Math.floor(c()*3)],.95+.1*c(),.35*u,f,.012)}_voice(e,t,o,s,r,n=0){let i=this.ctx,l=i.createBufferSource();l.buffer=e,l.playbackRate.value=t;let c=i.createGain();c.gain.value=o;let h=[l,c];if(n){let d=i.createBiquadFilter();d.type="lowpass",d.frequency.value=n,h.splice(1,0,d)}if(i.createStereoPanner){let d=i.createStereoPanner();d.pan.value=s,h.push(d)}for(let d=0;d<h.length-1;d++)h[d].connect(h[d+1]);h[h.length-1].connect(this.out),l.start(i.currentTime+r),l.onended=()=>{for(let d of h)d.disconnect()}}},Ar=2*Math.PI,zn=a=>a()+a()+a()-1.5});function M2(a){let e=Math.log(3e3/Math.max(a,1));if(e<=Wn[0][1])return 60;for(let t=1;t<Wn.length;t++)if(e<=Wn[t][1]){let[o,s]=Wn[t-1],[r,n]=Wn[t];return Math.exp(o+(r-o)*(e-s)/(n-s))}return 2e4}function On(a,e,t,o,s){let r=0,n=o,i=600;for(let l=0;l<s;l++){let c=a*n,h=e/i+t*7.13+l*3.71;r+=Ge(.8*c-.6*h,.6*c+.8*h+t*1.37)-.5,n*=Ef,i/=Ef}return r*2.5/Math.sqrt(s)}function I2(a,e,t,o,s=.02){let r=a._last||(a._last=[NaN,NaN,NaN]);Math.abs(e-r[0])+Math.abs(t-r[1])+Math.abs(o-r[2])<s||(r[0]=e,r[1]=t,r[2]=o,a.positionX?(a.positionX.value=e,a.positionY.value=t,a.positionZ.value=o):a.setPosition(e,t,o))}function U2(a,e){if(a.isObject3D){a.updateMatrixWorld();let t=a.matrixWorld.elements;e.px=t[12],e.py=t[13],e.pz=t[14];let o=-t[8],s=-t[9],r=-t[10],n=t[4],i=t[5],l=t[6],c=Math.hypot(o,s,r)||1,h=Math.hypot(n,i,l)||1;e.fx=o/c,e.fy=s/c,e.fz=r/c,e.ux=n/h,e.uy=i/h,e.uz=l/h}else{let t=(o,s)=>o?Array.isArray(o)?o:[o.x,o.y,o.z]:s;[e.px,e.py,e.pz]=t(a.position,[0,0,0]),[e.fx,e.fy,e.fz]=t(a.forward,[0,0,-1]),[e.ux,e.uy,e.uz]=t(a.up,[0,1,0])}return e}function V2(a,e){let o=new Float32Array(4097);for(let s=0;s<4097;s++){let r=s/4096*2-1,n=Math.abs(r);o[s]=Math.sign(r)*(n<=a?n:a+e*Math.tanh((n-a)/e))}return o}var o2,vc,s2,r2,n2,i2,l2,Ki,wc,vf,gf,c2,h2,Mr,d2,u2,f2,p2,m2,Cr,xf,v2,g2,x2,w2,ka,b2,y2,S2,vo,gc,E2,wf,zs,Nn,T2,_2,R2,A2,Wn,C2,k2,L2,bf,F2,yf,Sf,Lr,P2,Af,D2,pa,fs,Ef,$i,xc,z2,H2,N2,kr,qi,Tf,W2,O2,G2,_f,B2,Rf,ji,Mf=ve(()=>{_t();hs();Qt();cc();pf();mc();o2=9.81,vc=.75,s2=Ee.H0_MEAN,r2=.28,n2=.005,i2=30,l2=15,Ki=15,wc=.45,vf=6,gf=10,c2=1/31,h2=.07,Mr=343,d2=200,u2=.6,f2=.7,p2=45,m2=45,Cr=3,xf=60,v2=.7,g2=90,x2=30,w2=[{name:"outer",ta:.9,td:1.8,tau:4,floor:.2},{name:"inner",ta:.5,td:1.1,tau:3,floor:.3},{name:"shore",ta:.3,td:.5,tau:1.4,floor:0}],ka={outerCrash:.02,outerHiss:.011,innerCrash:.055,innerHiss:.024,shoreCrash:.08,shoreHiss:.08,swash:.04,fizz:.009,foam:.0015,roar:.004,slap:.015,whitecap:.043},b2=[.3,.3,.3,.3],y2=.6,S2=40,vo={outer:0,innerCrash:1,innerHiss:2,shoreCrash:3,shoreHiss:4,swash:5,fizz:6},gc=[0,1,1,2,2,3,3],E2=["outer","crash","hiss","crash","hiss","swash","fizz"],wf=["outer","inner","inner","shore","shore","swash",null],zs=4,Nn=7,T2=[120,50,15,0],_2=[150,220,280,90],R2=120,A2=[[63,.1],[125,.4],[250,1.1],[500,2],[1e3,3.7],[2e3,8.8],[4e3,28],[8e3,100],[16e3,340]],Wn=A2.map(([a,e])=>[Math.log(a),Math.log(e)]);C2=.05,k2=.2,L2=(a,e=0)=>{if(a<=xf)return 1;let t=1-fs(C2,k2,Math.abs(e)/a);return t>0?Math.pow(xf/a,v2*t):1},bf=[-1400,720],F2=50,yf=100,Sf=3,Lr=150,P2=Math.PI*Math.log(1+Lr*Lr/4),Af=a=>384e-8*Math.pow(Math.max(a,0),3.41),D2=Af(12),pa=(a,e,t)=>a<e?e:a>t?t:a,fs=(a,e,t)=>{let o=pa((t-a)/(e-a),0,1);return o*o*(3-2*o)},Ef=2.31;$i=Ki/wc,xc=$i/Ki,z2=a=>a<=$i?a/Ki:xc+Math.log(a/$i)/wc,H2=a=>a<=xc?a*Ki:$i*Math.exp((a-xc)*wc),N2=["outer","inner","shore","swash","backwash","foam","roar","sea"],kr=24,qi=3,Tf=.32,W2=.2,O2={outer:0,inner:-5.1,shore:-10.6,swash:-12.1,backwash:-15.2,foam:5.3,roar:0},G2=10,_f=6,B2=24,Rf=4,ji=class{constructor(e,t={}){this.wf=e,this.opts=t,this.N=t.emitters||22,this.mix=Object.fromEntries(N2.map(o=>[o,(t.mix?.[o]??1)*Math.pow(10,(O2[o]??0)/20)])),this.volume=1,this.ctx=null,this.started=!1,this._prepareSamples(),this._layoutS=NaN,this.lastUpdateMs=0,this.state={pos:new Float32Array(this.N*zs*3),amp:new Float32Array(this.N*Nn)},this._acc=new Float64Array(Nn),this._cen=new Float64Array(zs*6),this.u10=Sf,this._coast=[];for(let o=bf[0];o<=bf[1];o+=F2){let s=Po(o);this._coast.push(s.x,s.z)}this._coastRef=this._coastSum(Ke.x,Fe(Ke.x,Ke.z)+Ke.eye,Ke.z)}setWindSpeed(e){this.u10=Math.max(0,Number(e)||0)}_coastSum(e,t,o){let s=this._coast,r=yf*yf,n=0;for(let i=0;i<s.length;i+=2){let l=s[i]-e,c=s[i+1]-o;n+=1/Math.max(l*l+t*t+c*c,r)}return n}_prepareSamples(){let e=[...this.wf.shoreSamples].sort((s,r)=>s.s-r.s),t=e.length,o=s=>Float64Array.from(e,s);this.smp={n:t,s:o(s=>s.s),sx:o(s=>s.shore.x),sz:o(s=>s.shore.z),bx:o(s=>s.brk.x),bz:o(s=>s.brk.z),Ts:o(s=>s.Tshore),Tb:o(s=>s.Tbreak)},this.sMin=Math.max(this.smp.s[0],Do[0]),this.sMax=Math.min(this.smp.s[t-1],Do[1]),this.grid=[];for(let s=this.sMin;s<=this.sMax+1e-6;s+=vf)this.grid.push(this._sampleAt(s,{}));this._pf=0}_sampleAt(e,t){let o=this.smp,s=0,r=o.n-1;if(e<=o.s[0])r=1;else if(e>=o.s[r])s=r-1;else for(;r-s>1;){let d=s+r>>1;o.s[d]<=e?s=d:r=d}let n=pa((e-o.s[s])/(o.s[r]-o.s[s]||1),0,1),i=d=>d[s]+(d[r]-d[s])*n;t.s=e,t.shx=i(o.sx),t.shz=i(o.sz),t.bkx=i(o.bx),t.bkz=i(o.bz),t.Ts=i(o.Ts),t.Tb=i(o.Tb);let l=Po(e);t.nx=l.nx,t.nz=l.nz;let c=Math.ceil(m2/Cr),h=c+Math.ceil(p2/Cr);t.face=new Float32Array(h+1),t.face0=c;for(let d=0;d<=h;d++){let u=(d-c)*Cr;t.face[d]=Fe(t.shx+t.nx*u,t.shz+t.nz*u)}return t.cache=new Array(kr).fill(null),t}_crest(e,t,o=!1){let s=(t%kr+kr)%kr,r=e.cache?.[s],n=this.wf.sea?.energy??1,i=this.wf.sea?.clock?.v??0;if(r&&r.m===t&&(r.E===n&&r.cv===i||o&&this._budget<=0))return r;if(o&&this._budget--<=0)return null;let l=this.wf,c=l.seaPeriod??l.period,h,d,u,f,p,m,g=0,x=0;if(l.crestInfo){let E=l.crestInfo(e.s,t);h=E.breaks?.length?E.breaks:[{tBreak:E.tBreak,brk:E.brk,Hb:E.Hb}],d=E.tShore,u=E.runup,f=E.swashUp,p=E.swashDur,m=E.H0,g=E.level??0,x=E.backwash??g}else{let E=l.crestTime?l.crestTime(t):t*c;h=[{tBreak:e.Tb+E,brk:{x:e.bkx,z:e.bkz},Hb:l.crestAmplitude(e.s,t)}],d=e.Ts+E,u=l.runup(e.s,t),f=.8*Math.sqrt(2*Math.max(u,.01)/o2)/c2,p=Math.min(3*f,.9*c),f=Math.min(f,.36*p)}let v=pa(m?m/s2:(h[0].Hb||vc)/vc,.2,3),w=h.map(E=>{let k=Math.hypot(E.brk.x-e.shx,E.brk.z-e.shz),B=Math.max(0,E.Hb),W=pa(E.P??.5,0,1);return{t:Math.min(E.tBreak,d-.3),x:E.brk.x,z:E.brk.z,Hb:B,line:k>=g2?0:k>=x2?1:2,loud:Math.pow(B/vc,1.3)*Math.pow(v,1.1),ck:Tf+(1-Tf)*W,hk:1+W2*(1-W),dur:pa(Math.sqrt(v),.7,1.5),bright:pa(11e3/Math.pow(v,1.2)*(.8+.45*(1-W)),2500,16e3)}}).sort((E,k)=>E.t-k.t),S=pa(f,.5,.45*c),b=w[w.length-1],y;l.shoreAtLevel?y=(l.shoreAtLevel(e.s,g)[1]-e.shx)*e.nx:y=this._faceRun(e,g);let C=l.levelAt?(l.levelAt(e.s,d+3)-l.levelAt(e.s,d-3))/6:0,R={m:t,brk:w,tShore:d,level:g,low:x,rise:Math.max(.02,u-x),run0:y,wx:e.shx+e.nx*y,wz:e.shz+e.nz*y,surge:pa(1+.5*C/n2,.7,1.8),Tu:S,Td:pa(p-S,.5,1.5*c-S),sz:v,collapse:b.line===2?0:.45*b.loud*b.ck,cdur:b.dur};return R.E=n,R.cv=i,e.cache&&(e.cache[s]=R),R}_faceRun(e,t){let o=e.face,s=o.length-1;if(t>=o[s])return(s-e.face0)*Cr;for(let r=s-1;r>=0;r--)if(o[r]<t)return(r-e.face0+(t-o[r])/Math.max(o[r+1]-o[r],1e-4))*Cr;return-e.face0*Cr}_bore(e,t,o,s,r,n,i){let l=e.brk,c=l[t],h=t+1<l.length?l[t+1]:null,d=Math.max(.5,(h?h.t:e.tShore)-c.t),u=o-c.t;if(i&&u-Math.max(0,Math.hypot(i.shx-s,i.shz-n)-d2)/Mr>d+3)return null;let f=h?h.x:e.wx,p=h?h.z:e.wz,m=.4,g=E=>1-Math.pow(1-pa(E/d,0,1),1.3),x=g(u),v=c.x+(f-c.x)*x,w=c.z+(p-c.z)*x;for(let E=0;E<2;E++){let k=o-c.t-Math.hypot(v-s,m-r,w-n)/Mr;x=g(k),v=c.x+(f-c.x)*x,w=c.z+(p-c.z)*x,u=k}if(u<=0||u>d+3)return null;let S=w2[c.line],b=S.ta*c.dur,y=S.td*c.dur,C=S.tau*c.dur,R=this._boreOut||(this._boreOut={});return R.crash=(u<b?fs(0,b,u):Math.exp(-(u-b)/y))*c.loud*(c.ck??1),R.hiss=fs(.1,.4+b,u)*(S.floor+(1-S.floor)*Math.exp(-u/C))*c.loud*(c.hk??1)*(u<d?1:Math.exp(-(u-d)/.8)),R.x=v,R.y=m,R.z=w,R.d=Math.hypot(v-s,m-r,w-n),R.tb=u,R}_swash(e,t,o){if(!(o>=0&&o<t.Tu+t.Td))return null;let s=Math.pow(t.rise/r2,.8)*Math.pow(t.sz,.8)*t.surge,r=this._swashOut||(this._swashOut={}),n;if(o<t.Tu){let c=o/t.Tu;r.swash=s*fs(0,.4,o)*Math.pow(.25+.75*(1-c),1.3),r.fizz=s*.5*fs(.2,1.2,o),n=1-(1-c)*(1-c)}else{let c=(o-t.Tu)/t.Td;r.swash=s*.15*Math.exp(-(o-t.Tu)/1.5),r.fizz=s*(.5+1.2*Math.pow(c,.6))*Math.pow(1-c,.8),n=1-Math.pow(c,1.6)}let i=t.low+n*t.rise,l=this._faceRun(e,i);return r.x=e.shx+e.nx*l,r.z=e.shz+e.nz*l,r.y=i+.1,r}_layout(e){this._layoutS=e,this._pmQueue=[];let t=c=>Math.sign(c-e)*z2(Math.abs(c-e)),o=c=>e+Math.sign(c)*H2(Math.abs(c)),s=t(this.sMin),r=t(this.sMax),n=(r-s)/this.N,i=this.grid,l=c=>pa(Math.round((c-this.sMin)/vf),0,i.length-1);for(let c=0;c<this.N;c++){let h=this.em[c],d=o(s+c*n),u=o(s+(c+1)*n),f=u-d;h.sc=o(s+(c+.5)*n);let p=pa(Math.round(gf*120/Math.max(1,Math.abs(h.sc-e))),4,gf),m=l(d),g=Math.max(m+1,l(u)),x=g-m,v=Math.max(1,Math.ceil(x/p));h.subs=[];for(let w=m+((x-1)%v>>1);w<g;w+=v)h.subs.push(i[w]);if(h.lsub=f/h.subs.length,this.opts.quality!=="low"){let w=Math.abs(h.sc-e);h.voices.forEach((S,b)=>{let y=w<_2[b]?"HRTF":"equalpower";S.p.panningModel!==y&&this._pmQueue.push([S.p,y])})}h.near=Math.abs(h.sc-e)<R2}}async start(){if(this.started){this.ctx.state==="suspended"&&!this._offline&&await this.ctx.resume();return}let e=this.ctx=this.opts.context||new AudioContext({latencyHint:"balanced"});this._offline=typeof OfflineAudioContext<"u"&&e instanceof OfflineAudioContext,this.started=!0;let t=We((this.opts.seed??1)*31337),o=ef(e,this.opts.seed??1,this.opts.voiceData),s=e.currentTime;this._sources=[];let r=m=>{let g=e.createBufferSource();return g.buffer=m,g.loop=!0,g.start(s,t()*m.duration),this._sources.push(g),g},n=(m,g,x)=>{let v=e.createBiquadFilter();return v.type=m,v.frequency.value=g,v.Q.value=x,v},i=(m=0)=>{let g=e.createGain();return g.gain.value=m,g},l=(...m)=>{for(let g=1;g<m.length;g++)m[g-1].connect(m[g]);return m[m.length-1]},c=()=>{let m=e.createPanner();return m.panningModel=this.opts.quality==="low"?"equalpower":"HRTF",m.distanceModel="linear",m.rolloffFactor=0,m.refDistance=1,m.maxDistance=1e5,m};this.bus=i(1),this.master=i(0);let h=e.createDynamicsCompressor();h.threshold.value=-14,h.knee.value=10,h.ratio.value=3,h.attack.value=.03,h.release.value=.4;let d=e.createWaveShaper();d.curve=V2(.6,.28),d.oversample="none";let u=l(this.bus,n("highpass",22,.7));l(this.master,h,d,this.opts.destination||e.destination),this.underwater=new Bi(e,{input:u,output:this.master,seed:this.opts.seed??1,...this.opts.underwater}),this.em=[];for(let m=0;m<this.N;m++){let g={subs:[],sc:0};g.voices=[...Array(zs)].map(()=>{let x={lp:n("lowpass",Math.min(12e3,.45*e.sampleRate),.6),p:c(),pos:null,fc:-1};return l(x.lp,x.p,this.bus),x}),g.g=E2.map((x,v)=>{let w=i();return l(r(o[x]),w,g.voices[gc[v]].lp),w}),g.last=new Float32Array(Nn).fill(-1),this.em.push(g)}let f=e.createChannelMerger(2);this.roarGs=[i(),i()],this.roarGs.forEach((m,g)=>{l(r(o.roar),m),m.connect(f,0,g)}),f.connect(this.bus),this._roar=[0,0];let p=e.createChannelMerger(2);this.seaGs=[0,1].map(m=>{let g=i(),x=i();return l(r(o.swash),n("lowpass",1400,.7),g),l(r(o.hiss),x),g.connect(p,0,m),x.connect(p,0,m),{slap:g,hiss:x,lastSlap:-1,lastHiss:-1}}),p.connect(this.bus),this._layout(pa(Ke.z,this.sMin,this.sMax));for(let[m,g]of this._pmQueue)m.panningModel=g;this._pmQueue=[],this.master.gain.setTargetAtTime(this._masterGain(),s,.4),!this._offline&&e.state==="suspended"&&await e.resume()}footstep(e,t){let o=Vi(e.x,e.z,this._water?.surfaceAtCamera??null,this.wf,t,e.crouch??0);return!this.started||!this.ctx||(this._steps??=new Ui(this.ctx,this.bus,{seed:this.opts.seed??1}),this._steps.play({...e,...o})),o}setVolume(e){this.volume=Math.max(0,e),this.ctx&&this.master&&this.master.gain.setTargetAtTime(this._masterGain(),this.ctx.currentTime,.05)}async stop(){if(!this.started)return;let e=this.ctx;if(this.started=!1,!this._offline){this.master.gain.setTargetAtTime(0,e.currentTime,.08),await new Promise(t=>setTimeout(t,400));for(let t of this._sources)try{t.stop()}catch{}this.underwater?.stop(),this.opts.context||await e.close(),this.ctx=null}}_masterGain(){return this._E=this.wf.sea?.energy??1,this.volume*u2*Math.pow(this._E,-f2)}update(e,t,o){if(this.master&&this.ctx&&(this.wf.sea?.energy??1)!==this._E&&this.master.gain.setTargetAtTime(this._masterGain(),this.ctx.currentTime,2),!this.started||!this.ctx)return;let s=performance.now(),r=this.ctx,n=r.currentTime,i=this.wf;this._water=o;let l=U2(t,this._pose||(this._pose={}));this._setListener(l),this.underwater.update(n,l,o);let c=pa(l.pz,this.sMin,this.sMax);Math.abs(c-this._layoutS)<5||this._layout(c);for(let Q=0;Q<2&&this._pmQueue.length;Q++){let[K,le]=this._pmQueue.shift();K.panningModel=le}let h=i.seaPeriod??i.period,d=l.px,u=l.py,f=l.pz,p=this._acc,m=this._cen,g=0,x=0,v=(Q,K,le,_,H,F,N)=>{p[Q]+=K;let A=gc[Q]*6;m[A]+=K,m[A+1]+=le*K,m[A+2]+=_*K,m[A+3]+=H*K,m[A+4]+=F*K,m[A+5]+=N*K},w=0,S=(Q,K)=>w/l2*(i2/Math.max(Q,3))**2*L2(Q,K),b=Math.log(16e3);this._budget=G2-_f,this._prefetch(e),this._budget=Math.max(this._budget,0)+_f,this._frame=(this._frame||0)+1;for(let Q=0;Q<this.N;Q++){let K=this.em[Q];if((this._frame+Q)%(K.near?2:4))continue;let le=K.lastNow===void 0?1:1-Math.exp(-pa(n-K.lastNow,0,.5)/.06);K.lastNow=n,p.fill(0),m.fill(0),w=K.lsub;for(let N of K.subs){let A=1e-9*w;for(let M=0;M<zs;M++){let T=T2[M],L=N.shx-N.nx*T,q=N.shz-N.nz*T;m[M*6]+=A,m[M*6+1]+=L*A,m[M*6+2]+=.4*A,m[M*6+3]+=q*A,m[M*6+4]+=Math.hypot(L-d,q-f)*A,m[M*6+5]+=b*A}let P=this._shoreCrest(N,e);if(P!==void 0)for(let M=P-qi;M<P+kr-qi-1;M++){let T=this._crest(N,M,!0);if(!T)continue;if(M>P&&T.brk[0].t>e)break;let L=T.brk;for(let Y=0;Y<L.length;Y++){let oe=L[Y];if(e<=oe.t)break;let ee=this._bore(T,Y,e,d,u,f,N);if(!ee)continue;let{x:D,y:Z,z:O,d:ae}=ee,re=S(ae,u-Z),se=Math.log(oe.bright);oe.line===0?v(vo.outer,re*((ka.outerCrash*ee.crash)**2+(ka.outerHiss*ee.hiss)**2),D,Z,O,ae,se):oe.line===1?(v(vo.innerCrash,re*(ka.innerCrash*ee.crash)**2,D,Z,O,ae,se),v(vo.innerHiss,re*(ka.innerHiss*ee.hiss)**2,D,Z,O,ae,se)):(v(vo.shoreCrash,re*(ka.shoreCrash*ee.crash)**2,D,Z,O,ae,se),v(vo.shoreHiss,re*(ka.shoreHiss*ee.hiss)**2,D,Z,O,ae,se)),Y===0&&Math.abs(N.s-f)>250&&ee.tb<h&&(g+=oe.loud*oe.loud*w,x+=w)}let q=e-T.tShore;if(T.collapse>0&&q>=0){let Y=T.wx,oe=T.wz,ee=T.level+.3,D=Math.hypot(Y-d,ee-u,oe-f),Z=q-D/Mr;if(Z>=0&&Z<3){let O=.25*T.cdur,ae=(Z<O?fs(0,O,Z):Math.exp(-(Z-O)/(.5*T.cdur)))*T.collapse,re=fs(.05,.4,Z)*Math.exp(-Z/(1.2*T.cdur))*T.collapse,se=S(D,u-ee),j=Math.log(12e3);v(vo.shoreCrash,se*(ka.shoreCrash*ae)**2,Y,ee,oe,D,j),v(vo.shoreHiss,se*(ka.shoreHiss*re)**2,Y,ee,oe,D,j)}}if(q>=0){let Y=null,oe=Math.hypot(T.wx-d,T.level-u,T.wz-f);if(q-oe/Mr>=0&&(Y=this._swash(N,T,q-oe/Mr)),Y&&(Y=this._swash(N,T,q-Math.hypot(Y.x-d,Y.y-u,Y.z-f)/Mr)),Y){let{x:ee,y:D,z:Z}=Y,O=Math.hypot(ee-d,D-u,Z-f),ae=S(O,u-D);v(vo.swash,ae*(ka.swash*Y.swash)**2,ee,D,Z,O,b),v(vo.fizz,ae*(ka.fizz*Y.fizz*this.mix.backwash)**2,ee,D,Z,O,b)}}}}if(K.near&&i.foamPopRate&&this.mix.foam>0){let N=K.subs[K.subs.length>>1],A=i.foamPopRate(N.s,e),P=A>0&&N.mS!==void 0?this._crest(N,N.mS,!0):null;if(P){let M=P.low+.85*P.rise,T=Math.max(P.run0,this._faceRun(N,M)),L=N.shx+N.nx*T,q=N.shz+N.nz*T,Y=M+.05,oe=Math.hypot(L-d,Y-u,q-f);w=K.lsub*K.subs.length,v(vo.fizz,S(oe,u-Y)*(A/S2)*(ka.foam*this.mix.foam)**2,L,Y,q,oe,b)}}let _=[];for(let N=0;N<zs;N++)_.push(Math.exp(b2[N]*On(e,K.sc,N+1,.03,7)));let H=Math.exp(y2*On(e,K.sc,7,.2,5)),F=this.state;for(let N=0;N<Nn;N++){let A=Math.sqrt(p[N])*(wf[N]?this.mix[wf[N]]:1)*(N===vo.fizz?H:_[gc[N]]),P=K.last[N];F.amp[Q*Nn+N]=A,Math.abs(A-P)>1e-5+.015*P&&(K.g[N].gain.setTargetAtTime(A,n,h2),K.last[N]=A)}for(let N=0;N<zs;N++){let A=m[N*6],P=K.voices[N],M=m[N*6+1]/A,T=m[N*6+2]/A,L=m[N*6+3]/A,q=P.pos||(P.pos=[M,T,L]);q[0]+=(M-q[0])*le,q[1]+=(T-q[1])*le,q[2]+=(L-q[2])*le,I2(P.p,q[0],q[1],q[2],.005*(m[N*6+4]/A));let Y=Math.min(M2(m[N*6+4]/A),Math.exp(m[N*6+5]/A),.45*r.sampleRate);Math.abs(Y-P.fc)>.05*P.fc&&(P.lp.frequency.value=Y,P.fc=Y),F.pos.set(q,(Q*zs+N)*3)}}let y=x>0?Math.sqrt(g/x):1,C=Math.sqrt(this._coastSum(d,u,f)/this._coastRef);for(let Q=0;Q<2;Q++){let K=ka.roar*this.mix.roar*C*(.3+.9*y)*Math.exp(.35*On(e,Q*300,11,.0015,6));(Math.abs(K-this._roar[Q])>.01*this._roar[Q]||this._roar[Q]===0)&&(this.roarGs[Q].gain.setTargetAtTime(K,n,2),this._roar[Q]=K)}let R=i.levelAt?i.levelAt(c,e):0,E=Po(c),k=i.shoreAtLevel?(i.shoreAtLevel(c,R)[1]-E.x)*E.nx:0,B=Math.abs(f-c),W=u-R,I=(d-E.x)*E.nx-k;B>0&&(I=Fe(d,f)<R?-Lr:Math.max(I,B));let U=Math.max(1,I>0?Math.hypot(I,W):Math.abs(W)),X=(1-.5*fs(-Lr,0,I))*Math.PI*Math.log(1+Lr*Lr/(U*U))/P2,$=this.u10,V=pa(.52*$,1,8);for(let Q=0;Q<2;Q++){let K=this.seaGs[Q],le=ka.slap*this.mix.sea*Math.sqrt(Math.pow($/Sf,3)*X)*Math.exp(.6*On(e,Q*157,13+Q,1/V,4)),_=ka.whitecap*this.mix.sea*Math.sqrt(Af($)/D2*X)*Math.exp(.5*On(e,Q*211,17+Q,.3,4));Math.abs(le-K.lastSlap)>1e-6+.02*K.lastSlap&&(K.slap.gain.setTargetAtTime(le,n,.15),K.lastSlap=le),Math.abs(_-K.lastHiss)>1e-6+.02*K.lastHiss&&(K.hiss.gain.setTargetAtTime(_,n,.15),K.lastHiss=_)}this.lastUpdateMs=performance.now()-s}_shoreCrest(e,t){let o=this.wf,s=o.seaPeriod??o.period,r=e.mS,n=r===void 0?null:this._crest(e,r,!0);if(!n||t<n.tShore-2*s||t>n.tShore+4*s){if(o.crestIndexAt||o.crestCountAt){if(this._budget<Rf)return e.mS=void 0;this._budget-=Rf}r=o.crestIndexAt?o.crestIndexAt(e.s,t):Math.floor(o.crestCountAt?o.crestCountAt(e.Ts,t):(t-e.Ts)/s)}else if(t<n.tShore){for(let i;(i=this._crest(e,r-1,!0))&&i.tShore>t;)r--;this._crest(e,r-1,!0)&&r--}else for(let i;(i=this._crest(e,r+1,!0))&&i.tShore<=t;)r++;return e.mS=r}_prefetch(e){let t=this.grid,o=this.wf,s=o.seaPeriod??o.period;for(let r=0;r<B2&&this._budget>0;r++){let n=t[this._pf],i=this._shoreCrest(n,e);if(i===void 0)break;let l=!0;for(let c=i-qi;c<i+kr-qi-1;c++){let h=this._crest(n,c,!0);if(!h){l=!1;break}if(c>i&&h.brk[0].t>e+2)break}if(!l)break;this._pf=(this._pf+1)%t.length}}_setListener(e){let t=this.ctx.listener;t.positionX?(t.positionX.value=e.px,t.positionY.value=e.py,t.positionZ.value=e.pz,t.forwardX.value=e.fx,t.forwardY.value=e.fy,t.forwardZ.value=e.fz,t.upX.value=e.ux,t.upY.value=e.uy,t.upZ.value=e.uz):(t.setPosition(e.px,e.py,e.pz),t.setOrientation(e.fx,e.fy,e.fz,e.ux,e.uy,e.uz))}}});import*as dt from"./vendor/three-0.187.0/three.module.js";function Ff(a,e,t,o,s){let r=new dt.DataArrayTexture(new Uint8Array([a,e,t,o,a,e,t,o]),1,1,2);return r.wrapS=r.wrapT=dt.RepeatWrapping,r.colorSpace=s?dt.SRGBColorSpace:dt.NoColorSpace,r.needsUpdate=!0,r}function Df(a){let e=a.gpu();pt.uWaveBeachGrid.value.copy(e.beachGrid)}async function K2(a){let e=await fetch(a);if(!e.ok)throw new Error(`sand texture ${a}: HTTP ${e.status}`);let t=await createImageBitmap(await e.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),o=new OffscreenCanvas(t.width,t.height),s=o.getContext("2d",{willReadFrequently:!0});s.drawImage(t,0,0);let r=s.getImageData(0,0,t.width,t.height).data;return t.close?.(),{px:r,w:o.width,h:o.height}}function Cf(a,e,t,o){let s=new dt.DataArrayTexture(a,e,e,2);return s.wrapS=s.wrapT=dt.RepeatWrapping,s.magFilter=dt.LinearFilter,s.minFilter=dt.LinearMipmapLinearFilter,s.generateMipmaps=!0,s.anisotropy=o,s.colorSpace=t?dt.SRGBColorSpace:dt.NoColorSpace,s.needsUpdate=!0,s}async function kf(a,e,t){let o=c=>new URL(`${a.file}_${c}_${e}.jpg`,t).href,[s,r,n,i]=await Promise.all(["diff","disp","nor_gl","rough"].map(c=>K2(o(c)))),l=s.w;for(let c of[r,n,i])if(c.w!==l||c.h!==l)throw new Error(`sand texture ${a.file}: map sizes differ`);return{diff:s,disp:r,nor:n,rough:i,n:l}}function Lf(a,e,t,o){let{diff:s,disp:r,nor:n,rough:i,n:l}=a,c=e*l*l*4;for(let h=0;h<l*l*4;h+=4)t[c+h]=s.px[h],t[c+h+1]=s.px[h+1],t[c+h+2]=s.px[h+2],t[c+h+3]=r.px[h],o[c+h]=n.px[h],o[c+h+1]=n.px[h+1],o[c+h+2]=i.px[h],o[c+h+3]=255}function zf({quality:a="high",renderer:e=null,base:t=q2}={}){if(Xi)return Xi;let o=a==="low"?"1k":"2k",s=e?Math.min(8,e.capabilities.getMaxAnisotropy()):4,r=performance.now();return Xi=Promise.all([kf(Gn.dry,o,t),kf(Gn.wet,o,t)]).then(([n,i])=>{let l=n.n;if(i.n!==l)throw new Error("sand textures: the dry and wet sets differ in size");let c=new Uint8Array(l*l*4*2),h=new Uint8Array(l*l*4*2);return Lf(n,0,c,h),Lf(i,1,c,h),pt.uSandA.value=Cf(c,l,!0,s),pt.uSandB.value=Cf(h,l,!1,s),pt.uSandTex.value.set(1,l,0,0),{bytes:Math.round(l*l*2*4*2*4/3),res:o,ms:performance.now()-r}}),Xi}var q2,Gn,$2,j2,Bo,ps,Pf,pt,Xi,Io=ve(()=>{q2=new URL("./assets/textures/sand/",import.meta.url).href,Gn={dry:{file:"sand_03",size:2,hScale:.042,hMean:.56,meanLin:[.1512,.1183,.0785]},wet:{file:"damp_beach_sand_02",size:1.87,hScale:.014,hMean:.505,meanLin:[.1096,.0928,.0611]}};$2=Ff(128,128,128,128,!0),j2=Ff(128,128,220,255,!1),Bo=5,ps=8,Pf=new dt.DataArrayTexture(new Uint8Array(4*Bo),1,1,Bo);Pf.needsUpdate=!0;pt={uSandA:{value:$2},uSandB:{value:j2},uSandTex:{value:new dt.Vector4(0,1,0,0)},uSandPatch:{value:new dt.Vector4(0,0,0,0)},uSandUnderwater:{value:-1e4},uSandWaterEnv:{value:null},uSandWaterTile:{value:new dt.Vector4(0,0,1,0)},uSandWaterLevel:{value:new dt.Vector2(-1e4,-1e4)},uSandWaterLensRegion:{value:new dt.Vector4},uSandWaterLensTile:{value:new dt.Vector4(0,0,1,0)},uWaveBeachGrid:{value:new dt.Vector3(0,0,0)},uPrintMap:{value:Pf},uPrintLevel:{value:Array.from({length:Bo},()=>new dt.Vector4(0,0,1,0))},uPrintInfo:{value:new dt.Vector4(0,0,0,0)},uPrintRecent:{value:Array.from({length:ps},()=>new dt.Vector4)},uPrintRecentB:{value:Array.from({length:ps},()=>new dt.Vector4)}};Xi=null});import*as Ue from"./vendor/three-0.187.0/three.module.js";function tb(){return new Ue.RawShaderMaterial({name:"footprint-stamp",glslVersion:Ue.GLSL3,vertexShader:J2,fragmentShader:eb,uniforms:{uLevel:{value:new Ue.Vector4}},side:Ue.DoubleSide,depthTest:!1,depthWrite:!1,transparent:!1,blending:Ue.CustomBlending,blendEquation:Ue.MaxEquation,blendEquationAlpha:Ue.MaxEquation,blendSrc:Ue.OneFactor,blendDst:Ue.OneFactor,blendSrcAlpha:Ue.OneFactor,blendDstAlpha:Ue.OneFactor})}function Wf(a){let e=new Ue.InstancedBufferGeometry;e.setAttribute("position",new Ue.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let t=(s,r)=>{let n=new Ue.InstancedBufferAttribute(new Float32Array(a*r),r);return n.setUsage(Ue.DynamicDrawUsage),e.setAttribute(s,n),n},o={p0:t("aP0",4),p1:t("aP1",4),p2:t("aP2",4),ext:t("aExt",2)};return e.instanceCount=0,{g:e,a:o}}function Of(a,e,t){a.p0.setXYZW(e,t.x,t.z,t.hx,t.hz),a.p1.setXYZW(e,X2[t.type],t.side,t.crisp,t.depth),a.p2.setXYZW(e,t.erode,t.soft,t.spray,t.seed),a.ext.setXY(e,Hs[t.type].ext[0],Hs[t.type].ext[1])}function ab(a,e){let t=Pt(a,e);return t.zone==="beach"&&t.n-t.toeN<-.35&&t.headland<.2&&t.rock<.01}function Bf({renderer:a,waveField:e}){let t=new Ue.WebGLArrayRenderTarget(ya,ya,Bo,{format:Ue.RGBAFormat,type:Ue.UnsignedByteType,minFilter:Ue.LinearFilter,magFilter:Ue.LinearFilter,depthBuffer:!1,generateMipmaps:!1});t.texture.name="footprints";let o=tb(),s=Wf(bc),r=Wf(16),n=new Ue.Mesh(s.g,o),i=new Ue.Mesh(r.g,o);n.frustumCulled=i.frustumCulled=!1;let l=new Ue.Scene,c=new Ue.Camera,h=pt,d=Array.from({length:Bo},(_,H)=>{let F=yc*2**H;return{k:H,texel:F,size:F*ya,cx:NaN,cz:NaN,dirty:null,drawn:!1,u:h.uPrintLevel.value[H]}}),u=[],f=Tc,p=null,m=0,g=1,x=1,v=We(1013),w=!1,S=0,b=!1,y=-1/0,C=new Ue.Color;function R(_,H,F){o.uniforms.uLevel.value.set(_.cx,_.cz,1/_.size,_.texel);let N=a.getRenderTarget(),A=a.autoClear;if(a.autoClear=!1,F&&(t.scissor.set(F[0],F[1],F[2]-F[0],F[3]-F[1]),t.scissorTest=!0),a.setRenderTarget(t,_.k),F){a.getClearColor(C);let P=a.getClearAlpha();a.setClearColor(0,0),a.clear(!0,!1,!1),a.setClearColor(C,P)}l.add(H),a.render(l,c),l.remove(H),t.scissorTest=!1,a.setRenderTarget(N),a.autoClear=A}function E(_,H){let F=Math.hypot(...Hs[H.type].ext)+.1,N=Math.floor(((H.x-F-_.cx)/_.size+.5)*ya)-2,A=Math.ceil(((H.x+F-_.cx)/_.size+.5)*ya)+2,P=Math.floor(((H.z-F-_.cz)/_.size+.5)*ya)-2,M=Math.ceil(((H.z+F-_.cz)/_.size+.5)*ya)+2;return A<=0||M<=0||N>=ya||P>=ya?null:[Math.max(0,N),Math.max(0,P),Math.min(ya,A),Math.min(ya,M)]}let k=(_,H)=>_?[Math.min(_[0],H[0]),Math.min(_[1],H[1]),Math.max(_[2],H[2]),Math.max(_[3],H[3])]:H;function B(_){for(let H of d){let F=E(H,_);F&&(H.dirty=k(H.dirty,F))}}function W(){let _=Math.min(u.length,bc);for(let H=0;H<_;H++)Of(s.a,H,u[H]);for(let H of Object.values(s.a))H.clearUpdateRanges(),H.addUpdateRange(0,_*H.itemSize),H.needsUpdate=!0;s.g.instanceCount=_,w=!1}function I(){w&&W();for(let _ of d)_.dirty&&((u.length||_.drawn)&&R(_,n,_.dirty),_.drawn=u.length>0,_.dirty=null)}function U(_){r.g.instanceCount=_.length,_.forEach((H,F)=>Of(r.a,F,H));for(let H of Object.values(r.a))H.needsUpdate=!0;for(let H of d)Number.isFinite(H.cx)&&_.some(F=>E(H,F))&&(R(H,i,null),H.drawn=!0)}function G(_){let H=_.position.x,F=_.position.z;for(let N of d){if(Math.max(Math.abs(H-N.cx),Math.abs(F-N.cz))<=Q2*N.size)continue;let A=16*N.texel;N.cx=Math.round(H/A)*A,N.cz=Math.round(F/A)*A,N.u.set(N.cx,N.cz,1/N.size,1),N.dirty=[0,0,ya,ya],b=!0}}function X(_){u.push(_),u.length>bc&&B(u.shift()),w=!0}function $(_,H,F,N,A,P,M,T){let L=Hs[_],q=Math.min(1.4,.85+.15*(T/2.2));return{type:_,x:H,z:F,hx:N,hz:A,side:P,crisp:M,ground:Fe(H,F),depth:(L.dry+(L.wet-L.dry)*M)*q,spray:L.spray*Math.min(1,T/2.2),erode:0,soft:0,drawnErode:0,drawnSoft:0,seed:x++*.61803%1*100,born:S,checked:S,nextWash:0}}function V(_){if(f==="off"||!Hs[f]){p=null;return}let H=_.cx??_.x,F=_.cz??_.z,N=_.dx??0,A=_.dz??-1,P=_.kind==="splash"&&_.depth>Y2,M=p;if(p={cx:H,cz:F,t:S},P)return;let T=Fe(H,F),L=_.kind==="dry"?Gf(1.15,.6,T):1,q=Hs[f],Y=[],oe=(ee,D,Z,O,ae,re,se)=>{let j=ee+O*Z-ae*re*se,te=D+ae*Z+O*re*se;if(!ab(j,te))return;let we=Math.cos(q.toeOut),ne=Math.sin(q.toeOut)*re,xe=$(f,j,te,O*we-ae*ne,ae*we+O*ne,re,L,_.speed??2.2);X(xe),Y.push(xe)};if(f==="gull"){let ee=H-N*.9,D=F-A*.9;M&&Math.hypot(H-M.cx,F-M.cz)<3&&S-M.t<2?(ee=M.cx,D=M.cz):m=0;let Z=Math.hypot(H-ee,F-D);if(Z<.001)return;let O=(H-ee)/Z,ae=(F-D)/Z;for(let re=Nf-m;re<=Z;re+=Nf){if(v()<.06&&re+.3<Z){re+=.3;for(let se of[-1,1])oe(ee,D,re,O,ae,se,q.half)}else g=-g,oe(ee,D,re,O,ae,g,q.half+.006*(v()-.5));m=Z-re}}else oe(H,F,0,N,A,_.foot??1,q.half);Y.length&&(h.uPrintInfo.value.x=1,U(Y.slice(-16)))}let Q=0;function K(_,H){let F=e.tide(_),N=Math.min(.08,55e-5*(Za()/3)**3),A=Math.min(u.length,Math.ceil(u.length*Math.min(1,H/Z2)));for(;A-- >0&&u.length;){Q>=u.length&&(Q=0);let P=u[Q],M=_-P.checked;if(P.checked=_,P.ground<F+4&&_>=P.nextWash){let T=Math.max(e.swashEdgeAt(P.z,_),F)-P.ground;T>0&&(P.erode=Math.min(1,P.erode+M*(.03+1.2*Math.min(T,.15)))),P.nextWash=_+Math.min(3,Math.max(0,-T-.2))}if(N>0&&P.crisp<.5&&(P.soft=Math.min(1,P.soft+M*N*(1-2*P.crisp))),P.erode>=.98){B(P),u.splice(Q,1),w=!0;continue}(Math.abs(P.erode-P.drawnErode)>Hf||Math.abs(P.soft-P.drawnSoft)>Hf)&&(P.drawnErode=P.erode,P.drawnSoft=P.soft,B(P),w=!0),Q++}u.length||(h.uPrintInfo.value.x=0)}function le(){let _=0;for(let H=u.length-1;H>=0&&_<ps;H--){let F=u[H],N=S-F.born;if(N>3)break;if(F.crisp<.6||F.type==="gull")continue;let A=Hs[F.type];h.uPrintRecent.value[_].set(F.x,F.z,F.hx,F.hz),h.uPrintRecentB.value[_].set(N,A.halo[0],A.halo[1],Gf(.6,1,F.crisp)*(1-F.erode)),_++}h.uPrintInfo.value.y=_}return{get feet(){return f},set feet(_){Bn.includes(_)&&(f=_,p=null)},get count(){return u.length},list(){return u.map(_=>({type:_.type,x:_.x,z:_.z,ground:_.ground,crisp:_.crisp,erode:_.erode,soft:_.soft,age:S-_.born}))},texture:t.texture,step:V,update(_,H){let F=Math.max(0,_-S);S=_,h.uPrintMap.value=t.texture,G(H),u.length&&F>0&&K(_,F),le(),d.some(N=>N.dirty)&&(b||_-y>=.25||_<y)&&(I(),y=_,b=!1)},clear(){u.length=0,p=null,w=!0,h.uPrintInfo.value.set(0,0,0,0);for(let _ of d)_.dirty=[0,0,ya,ya];b=!0},invalidate(){for(let _ of d)_.cx=NaN,_.cz=NaN},programs(){return[[n,c,l]]},dispose(){t.dispose(),o.dispose(),s.g.dispose(),r.g.dispose()}}}var ya,yc,Sc,Ec,Bn,Tc,X2,bc,Y2,Q2,Z2,Hf,Hs,Nf,J2,eb,Gf,Yi=ve(()=>{_t();Go();Qt();Io();ya=1024,yc=.008,Sc=.07,Ec=.02,Bn=["off","boots","bare","robot","gull"],Tc="bare",X2={boots:1,bare:2,robot:3,gull:4},bc=2048,Y2=.06,Q2=.2,Z2=.25,Hf=.03,Hs={boots:{dry:.03,wet:.009,half:.1,toeOut:.1,ext:[.27,.11],halo:[.19,.08],spray:.8},bare:{dry:.033,wet:.01,half:.09,toeOut:.12,ext:[.26,.1],halo:[.17,.075],spray:1},robot:{dry:.045,wet:.018,half:.14,toeOut:.05,ext:[.28,.15],halo:[.21,.13],spray:1},gull:{dry:.006,wet:.002,half:.026,toeOut:-.22,ext:[.06,.06],halo:[0,0],spray:0}},Nf=.11,J2=`
precision highp float;
in vec3 position;
in vec4 aP0;     // centre x, z; heading cos, sin
in vec4 aP1;     // foot type, side (+1 right), crisp (0 dry .. 1 wet), depth (m)
in vec4 aP2;     // swash erosion 0..1, wind softening 0..1, spray 0..1, seed
in vec2 aExt;    // half extent along, across (m)
uniform vec4 uLevel;   // centre x, z, 1 / size (m), texel (m)
out vec2 vQ;
flat out vec4 vP1;
flat out vec4 vP2;
void main() {
  // Foot coordinates: x heel to toe, y outward (the little toe's side).
  vec2 q = position.xy * (aExt + 0.06 * aP2.x + 0.02 * aP2.y + 2.0 * uLevel.w);
  vec2 f = aP0.zw, r = vec2(-f.y, f.x) * aP1.y;
  vec2 w = aP0.xy + f * q.x + r * q.y;
  gl_Position = vec4(((w - uLevel.xy) * uLevel.z) * 2.0, 0.0, 1.0);
  vQ = q; vP1 = aP1; vP2 = aP2;
}`,eb=`
precision highp float;
in vec2 vQ;
flat in vec4 vP1;
flat in vec4 vP2;
uniform vec4 uLevel;
out vec4 outColor;

float hash(vec2 p, float s) { return fract(sin(dot(p, vec2(127.1, 311.7)) + s * 74.7) * 43758.5453); }
float sdEll(vec2 p, vec2 c, vec2 r) { return (length((p - c) / r) - 1.0) * min(r.x, r.y); }
float sdBox(vec2 p, vec2 c, vec2 h, float rr) { vec2 d = abs(p - c) - h + rr; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - rr; }
float sdSeg(vec2 p, vec2 a, vec2 b, float r0, float r1) {
  vec2 pa = p - a, ba = b - a;
  float t = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * t) - mix(r0, r1, t);
}
float sdHex(vec2 p, float r) {
  const vec3 k = vec3(-0.8660254, 0.5, 0.57735027);
  p = abs(p);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y);
}
vec2 rot(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x + s * p.y, -s * p.x + c * p.y); }
// A groove of the given width every period along v (1 in it).
float groove(float v, float period, float width, float e) {
  float d = abs(fract(v / period) - 0.5) * period;
  return smoothstep(0.5 * width + e, 0.5 * width - e, 0.5 * period - d);
}

// The press of one part: its depth (relative) inside, the wall falling over
// [-ei, eo] across the outline (slumped sand runs outward).
float ei, eo;
float part(float d, float dep) { return dep * (1.0 - smoothstep(-ei, eo, d)); }

// One sample of the print at foot coordinates q: x relative depth, y signed
// distance to the outline (m), z detail (lugs, treads: relative depth to take
// off), w clumps' ground (where thrown sand can lie, 0..1).
vec4 foot(vec2 q, float type, float crisp) {
  float dep = 0.0, d = 1.0, det = 0.0, fan = 0.0;
  if (type < 1.5) {
    // Boots: a lugged outsole, heel block, shank barely touching.
    float fore = sdEll(q, vec2(0.052, -0.003), vec2(0.098, 0.054));
    float heel = sdBox(q, vec2(-0.104, 0.002), vec2(0.046, 0.043), 0.026);
    float shank = sdBox(q, vec2(-0.045, 0.004), vec2(0.032, 0.036), 0.012);
    dep = max(max(part(fore, 0.9), part(heel, 1.0)), part(shank, 0.4));
    d = min(min(fore, heel), shank);
    // Lugs: chevron blocks under the forefoot, bars under the heel, a
    // channel down the middle; the sole's grooves leave ridges.
    float e = 0.0012 + 0.003 * (1.0 - crisp);
    float u = q.x + 0.5 * abs(q.y + 0.002);
    float gf = max(groove(u, 0.021, 0.006, e), max(groove(q.y + 0.06, 0.03, 0.005, e), groove(q.y + 0.002, 1.0, 0.006, e)));
    float gh = max(groove(q.x + 0.2, 0.016, 0.005, e), groove(q.y + 0.002, 1.0, 0.006, e));
    det = 0.35 * mix(gh, gf, smoothstep(-0.07, -0.05, q.x)) * (1.0 - smoothstep(-0.006, 0.0, max(fore, heel) + 0.006));
    fan = smoothstep(0.1, 0.19, q.x);
  } else if (type < 2.5) {
    // Bare foot: heel, the outer edge of the arch, ball, five toes.
    float heel = sdEll(q, vec2(-0.086, 0.002), vec2(0.041, 0.031));
    float band = sdSeg(q, vec2(-0.06, 0.017), vec2(0.022, 0.027), 0.016, 0.018);
    float ball = sdEll(rot(q - vec2(0.036, -0.004), -0.18), vec2(0.0), vec2(0.03, 0.047));
    dep = max(max(part(heel, 1.0), part(band, 0.5)), part(ball, 0.85 + 0.15 * smoothstep(0.02, -0.035, q.y)));
    d = min(min(heel, band), ball);
    // Toes: the big toe inward (y < 0), the rest along an arc.
    vec4 T[5] = vec4[5](vec4(0.101, -0.03, 0.02, 0.0155), vec4(0.107, -0.0045, 0.0125, 0.0095),
                        vec4(0.1005, 0.0125, 0.0115, 0.009), vec4(0.0915, 0.0265, 0.0105, 0.0085), vec4(0.0795, 0.0385, 0.0095, 0.008));
    for (int i = 0; i < 5; i++) {
      float dt = sdEll(q, T[i].xy, T[i].zw);
      dep = max(dep, part(dt, i == 0 ? 0.95 : 0.7 - 0.05 * float(i)));
      d = min(d, dt);
    }
    fan = smoothstep(0.1, 0.17, q.x);
  } else if (type < 3.5) {
    // Robot: a hexagonal heel plate (a sunken ring and three bolts), three
    // splayed toes with tread bars and claw tips, a spur behind.
    vec2 hc = q - vec2(-0.075, 0.0);
    float plate = sdHex(hc.yx, 0.056);
    dep = part(plate, 1.0);
    d = plate;
    float e = 0.0012 + 0.003 * (1.0 - crisp);
    float ring = smoothstep(0.004 + e, 0.004 - e, abs(sdHex(hc.yx, 0.036)));
    float bolts = 0.0;
    for (int i = 0; i < 3; i++) {
      float a = 1.5708 + 2.0944 * float(i);
      bolts = max(bolts, smoothstep(0.0065 + e, 0.0065 - e, length(hc - 0.022 * vec2(cos(a), sin(a)))));
    }
    det = -0.2 * ring - 0.3 * bolts;
    for (int i = 0; i < 3; i++) {
      float a = 0.52 * float(i - 1);
      vec2 t = rot(q - vec2(-0.03, 0.0), a);
      float len = i == 1 ? 0.18 : 0.15;
      float toe = sdSeg(t, vec2(0.02, 0.0), vec2(len, 0.0), 0.022, 0.016);
      float claw = sdSeg(t, vec2(len, 0.0), vec2(len + 0.022, 0.0), 0.012, 0.002);
      dep = max(dep, max(part(toe, 0.9), part(claw, 1.15)));
      d = min(d, min(toe, claw));
      det = max(det, 0.3 * groove(t.x, 0.024, 0.008, e) * (1.0 - smoothstep(-0.004, 0.0, toe + 0.004)) * step(0.035, t.x));
    }
    float spur = sdBox(q, vec2(-0.145, 0.0), vec2(0.026, 0.011), 0.008);
    dep = max(dep, part(spur, 0.8));
    d = min(d, spur);
    fan = smoothstep(0.12, 0.22, q.x) + 0.5 * smoothstep(0.06, 0.12, abs(q.y)) * (1.0 - smoothstep(0.0, 0.15, q.x));
  } else {
    // Gull: three webbed toes from a small pad, claw pits at their tips, a
    // faint hind toe.
    vec2 p = q + vec2(0.022, 0.0);
    float L[3] = float[3](0.043, 0.055, 0.046);
    float A[3] = float[3](-0.7, 0.0, 0.66);
    float pad = length(p - vec2(0.002, 0.0)) - 0.0075;
    dep = part(pad, 1.0);
    d = pad;
    for (int i = 0; i < 3; i++) {
      vec2 dir = vec2(cos(A[i]), sin(A[i]));
      float toe = sdSeg(p, dir * 0.004, dir * L[i], 0.0038, 0.0024);
      float claw = length(p - dir * (L[i] + 0.0035)) - 0.0022;
      dep = max(dep, max(part(toe, 1.0), part(claw, 1.35)));
      d = min(d, toe);
    }
    // The web: between neighbouring toes, out to a curve hollowed between
    // their tips.
    float th = atan(p.y, p.x), r = length(p);
    for (int i = 0; i < 2; i++) {
      float t = (th - A[i]) / (A[i + 1] - A[i]);
      if (t > 0.0 && t < 1.0) {
        float edge = mix(L[i], L[i + 1], t) * 0.82 * (1.0 - 0.3 * sin(3.14159 * t));
        float web = r - edge;
        dep = max(dep, part(web, 0.42));
        d = min(d, web);
      }
    }
    float hind = length(p - vec2(-0.017, -0.004)) - 0.0026;
    dep = max(dep, part(hind, 0.45));
    fan = 0.0;
  }
  return vec4(dep, d, det, fan);
}

void main() {
  float type = vP1.x, crisp = vP1.z, depth = vP1.w;
  float erode = vP2.x, soft = vP2.y, spray = vP2.z, seed = vP2.w;
  float scale = type > 3.5 ? 0.25 : type > 2.5 ? 1.2 : 1.0;
  // Walls: crisp in firm wet sand, slumped toward the angle of repose in
  // loose dry sand; the swash and the wind widen them.
  float relax = (0.04 * erode + 0.016 * soft) * scale;
  ei = mix(0.006, 0.0012, crisp) * scale + relax + 0.5 * uLevel.w;
  eo = mix(0.026, 0.002, crisp) * scale + 1.5 * relax + 0.5 * uLevel.w;
  float amp = pow(1.0 - erode, 1.5) * (1.0 - 0.5 * soft);
  // Four samples a texel (rotated grid).
  vec2 dx = dFdx(vQ), dy = dFdy(vQ);
  vec4 o = vec4(0.0);
  for (int s = 0; s < 4; s++) {
    vec2 j = vec2(s == 0 ? 0.125 : s == 1 ? 0.375 : s == 2 ? -0.125 : -0.375, s == 0 ? 0.375 : s == 1 ? -0.125 : s == 2 ? -0.375 : 0.125);
    vec2 q = vQ + j.x * dx + j.y * dy;
    vec4 F = foot(q, type, crisp);
    float det = F.z * mix(0.35, 1.0, crisp) * (1.0 - erode) * (1.0 - soft);
    float press = max(F.x - det * step(0.0, F.x - 0.05), 0.0) * amp;
    // The rim: sand pushed out of the press, heaped toward the toe in dry
    // sand (the push-off), a thin bulge in wet.
    float rw = mix(0.018, 0.005, crisp) * scale + relax;
    float rim = exp(-pow((F.y - eo * 0.5 - rw) / rw, 2.0)) * mix(0.35, 0.12, crisp)
              * (0.45 + 0.55 * smoothstep(-0.06 * scale, 0.1 * scale, q.x)) * pow(1.0 - erode, 3.0) * (1.0 - 0.8 * soft);
    // Clumps of damper sand thrown out of a dry print: ahead of the toe,
    // one at most per 14 mm cell, 2-4.5 mm across.
    vec2 cell = floor(q / 0.014);
    float c = 0.0, ch = 0.0;
    float thrown = spray * (1.0 - crisp) * F.w * (1.0 - smoothstep(0.0, 0.12, erode)) * (1.0 - soft);
    if (thrown > 0.0 && F.y > eo && hash(cell, seed) < 0.55 * thrown * exp(-max(q.x - 0.15, 0.0) / 0.05)) {
      vec2 ctr = (cell + 0.32 + 0.36 * vec2(hash(cell, seed + 1.0), hash(cell, seed + 2.0))) * 0.014;
      float rad = 0.002 + 0.0025 * hash(cell, seed + 3.0);
      float k = 1.0 - smoothstep(0.6, 1.0, length(q - ctr) / rad);
      c = k; ch = k * rad * 0.7;
    }
    o += vec4(press * depth / ${Sc.toFixed(3)}, c, (rim * depth + ch) / ${Ec.toFixed(3)},
              smoothstep(0.5, 1.0, crisp) * (1.0 - erode) * (1.0 - smoothstep(-ei, 0.0, F.y)));
  }
  outColor = clamp(0.25 * o, 0.0, 1.0);
}`;Gf=(a,e,t)=>{let o=Math.min(1,Math.max(0,(t-a)/(e-a)));return o*o*(3-2*o)}});var Fr,_c=ve(()=>{Fr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`}});import{BufferGeometry as ob,Float32BufferAttribute as If,OrthographicCamera as sb,Mesh as rb}from"./vendor/three-0.187.0/three.module.js";var Zt,nb,Rc,ib,oa,go=ve(()=>{Zt=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},nb=new sb(-1,1,1,-1,0,1),Rc=class extends ob{constructor(){super(),this.setAttribute("position",new If([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new If([0,2,0,0,2,0],2))}},ib=new Rc,oa=class{constructor(e){this._mesh=new rb(ib,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,nb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});import{ShaderMaterial as Uf,UniformsUtils as lb}from"./vendor/three-0.187.0/three.module.js";var Pr,Ac=ve(()=>{go();Pr=class extends Zt{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Uf?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=lb.clone(e.uniforms),this.material=new Uf({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new oa(this.material)}render(e,t,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var In,Qi,Vf=ve(()=>{go();In=class extends Zt{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,o){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let n,i;this.inverse?(n=0,i=1):(n=1,i=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,n,4294967295),r.buffers.stencil.setClear(i),r.buffers.stencil.setLocked(!0),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Qi=class extends Zt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});import{HalfFloatType as cb,NoBlending as hb,Timer as db,Vector2 as qf,WebGLRenderTarget as ub}from"./vendor/three-0.187.0/three.module.js";var Zi,$f=ve(()=>{_c();Ac();Vf();Zi=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let o=e.getSize(new qf);this._width=o.width,this._height=o.height,t=new ub(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:cb}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Pr(Fr),this.copyPass.material.blending=hb,this.timer=new db}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),o=!1;for(let s=0,r=this.passes.length;s<r;s++){let n=this.passes[s];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,o),n.needsSwap){if(o){let i=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(i.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(i.EQUAL,1,4294967295)}this.swapBuffers()}In!==void 0&&(n instanceof In?o=!0:n instanceof Qi&&(o=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new qf);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let o=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(o,s),this.renderTarget2.setSize(o,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(o,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});import{Color as fb}from"./vendor/three-0.187.0/three.module.js";var jf,Kf=ve(()=>{jf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new fb(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`}});import{AdditiveBlending as pb,Color as Xf,HalfFloatType as Mc,MeshBasicMaterial as mb,ShaderMaterial as Ji,UniformsUtils as Yf,Vector2 as ms,Vector3 as Un,WebGLRenderTarget as Cc}from"./vendor/three-0.187.0/three.module.js";var Dr,Qf=ve(()=>{go();_c();Kf();Dr=class a extends Zt{constructor(e,t=1,o,s){super(),this.strength=t,this.radius=o,this.threshold=s,this.resolution=e!==void 0?new ms(e.x,e.y):new ms(256,256),this.clearColor=new Xf(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new Cc(r,n,{type:Mc,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Cc(r,n,{type:Mc,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Cc(r,n,{type:Mc,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),n=Math.round(n/2)}let i=jf;this.highPassUniforms=Yf.clone(i.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ji({uniforms:this.highPassUniforms,vertexShader:i.vertexShader,fragmentShader:i.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ms(1/r,1/n),r=Math.round(r/2),n=Math.round(n/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Un(1,1,1),new Un(1,1,1),new Un(1,1,1),new Un(1,1,1),new Un(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Yf.clone(Fr.uniforms),this.blendMaterial=new Ji({uniforms:this.copyUniforms,vertexShader:Fr.vertexShader,fragmentShader:Fr.fragmentShader,premultipliedAlpha:!0,blending:pb,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xf,this._oldClearAlpha=1,this._basic=new mb,this._fsQuad=new oa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let o=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(o,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(o,s),this.renderTargetsVertical[r].setSize(o,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ms(1/o,1/s),o=Math.round(o/2),s=Math.round(s/2)}render(e,t,o,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let i=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=i.texture,this.separableBlurMaterials[l].uniforms.direction.value=a.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=a.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),i=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=n}_getSeparableBlurMaterial(e){let t=[],o=e/3;for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(o*o))/o);let s=[],r=[];for(let n=1;n<e;n+=2){let i=t[n],l=n+1<e?t[n+1]:0,c=i+l;s.push((n*i+(n+1)*l)/c),r.push(c)}return new Ji({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ms(.5,.5)},direction:{value:new ms(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Ji({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Dr.BlurDirectionX=new ms(1,0);Dr.BlurDirectionY=new ms(0,1)});var Vn,Zf=ve(()=>{Vn={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`}});import{ColorManagement as vb,RawShaderMaterial as gb,UniformsUtils as xb,LinearToneMapping as wb,ReinhardToneMapping as bb,CineonToneMapping as yb,AgXToneMapping as Sb,ACESFilmicToneMapping as Eb,NeutralToneMapping as Tb,CustomToneMapping as _b,SRGBTransfer as Rb}from"./vendor/three-0.187.0/three.module.js";var el,Jf=ve(()=>{go();Zf();el=class extends Zt{constructor(){super(),this.isOutputPass=!0,this.uniforms=xb.clone(Vn.uniforms),this.material=new gb({name:Vn.name,uniforms:this.uniforms,vertexShader:Vn.vertexShader,fragmentShader:Vn.fragmentShader}),this._fsQuad=new oa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},vb.getTransfer(this._outputColorSpace)===Rb&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===wb?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===bb?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yb?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Eb?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Sb?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Tb?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===_b&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});import*as Sa from"./vendor/three-0.187.0/three.module.js";var Uo,vs,ap,op,Ab,Mb,Cb,kb,ep,tp,Lb,Fb,Pb,Db,tl,sp=ve(()=>{go();Lt();Uo=64,vs=36,ap=-16,op=32,Ab=6400,Mb=.3,Cb=-2.5,kb=1,ep=[3,5.5],tp=[.04,.12],Lb=.75,Fb=.25,Pb=2.5,Db={uniforms:{tDiffuse:{value:null},uTexel:{value:new Sa.Vector2}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
    precision highp float;
    precision highp sampler2D;
    uniform sampler2D tDiffuse;
    uniform vec2 uTexel;   // size of one grid cell in uv
    varying vec2 vUv;
    void main() {
      // Average log luminance over a 4x4 pattern inside this grid cell.
      float acc = 0.0;
      for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) {
        vec2 o = (vec2(float(i), float(j)) + 0.5) / 4.0 - 0.5;
        vec3 c = texture2D(tDiffuse, vUv + o * uTexel).rgb;
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        acc += log2(clamp(l, 1e-5, 6e4));
      }
      float v = clamp((acc / 16.0 - ${ap.toFixed(1)}) / ${op.toFixed(1)}, 0.0, 1.0);
      // Two-byte fixed point in R (high) and G (low).
      float hi = floor(v * 255.0) / 255.0;
      float lo = fract(v * 255.0);
      gl_FragColor = vec4(hi, lo, 0.0, 1.0);
    }`},tl=class extends Zt{constructor(e,t={}){super(),this.needsSwap=!1,this.renderer=e,this.enabled=!0,this.key=t.key??.11,this.compensation=t.compensation??0,this.tauUp=t.tauUp??1.2,this.tauDown=t.tauDown??.6,this.minExposure=.02,this.maxExposure=1e7,this.absExposure=null,this.follower=null,this.glare=0,this.adaptLuminance=1e3,this._readPre=1,this._lastSet=null,this.target=new Sa.WebGLRenderTarget(Uo,vs,{type:Sa.UnsignedByteType,depthBuffer:!1}),this.quad=new oa(new Sa.ShaderMaterial(Db)),this.pixels=new Uint8Array(Uo*vs*4),this.weights=this._meterWeights(),this.average=null,this.pending=!1,this.frame=0,this.lastTime=performance.now()}_meterWeights(){let e=new Float32Array(Uo*vs);for(let t=0;t<vs;t++)for(let o=0;o<Uo;o++){let s=(o+.5)/Uo-.5,r=(t+.5)/vs,n=Math.exp(-(s*s)/.18),i=r<.66?1:1-.7*(r-.66)/.34;e[t*Uo+o]=n*i}return e}reset(){this.average=null,this.absExposure=null,this.follower=null}render(e,t,o){let s=performance.now(),r=Math.min(.25,(s-this.lastTime)/1e3);if(this.lastTime=s,!this.pending&&this.frame++%3===0){let n=this.quad.material;n.uniforms.tDiffuse.value=o.texture,n.uniforms.uTexel.value.set(1/Uo,1/vs),e.setRenderTarget(this.target),this.quad.render(e),this.pending=!0;let i=he.uPreExposure.value;e.readRenderTargetPixelsAsync(this.target,0,0,Uo,vs,this.pixels).then(()=>{this._readPre=i,this._ingest()}).catch(()=>{}).finally(()=>{this.pending=!1})}if(this.average!=null){let n=he.uPreExposure.value;(this.absExposure==null||e.toneMappingExposure!==this._lastSet)&&(this.absExposure=this.follower=e.toneMappingExposure*n);let i=this.average/this._readPre;this.adaptLuminance=i*Ab;let l=Sa.MathUtils.smoothstep(Math.log10(Math.max(this.adaptLuminance,1e-9)),Cb,kb),c=this.key*Sa.MathUtils.lerp(Mb,1,l),h=2**(-Lb*Sa.MathUtils.smoothstep(this.glare,tp[0],tp[1])),d=Sa.MathUtils.clamp(c*2**this.compensation*h/i,this.minExposure,this.maxExposure),u=this.absExposure,f=d>u?this.tauUp:this.tauDown,p=this._snap,m=p?1:1-Math.exp(-r/f);this._snap=!1,this.absExposure=Math.exp(Math.log(u)+(Math.log(d)-Math.log(u))*m);let g=p?1:1-Math.exp(-r/Pb);this.follower=Math.exp(Math.log(this.follower)+(Math.log(this.absExposure)-Math.log(this.follower))*g);let x=Fb*Math.min(0,Math.log(this.absExposure)-Math.log(this.follower)),v=Sa.MathUtils.clamp(this.absExposure*Math.exp(x),this.minExposure,this.maxExposure);e.toneMappingExposure=this._lastSet=v/n}}_ingest(){let e=this.pixels,t=this.weights,o=new Float32Array(Uo*vs);for(let d=0;d<o.length;d++)o[d]=(e[4*d]+e[4*d+1]/255)/255*op+ap;let s=Float32Array.from(o).sort(),r=s[Math.floor(s.length*.97)],n=0,i=0;for(let d=0;d<o.length;d++){let u=Math.min(o[d],r);n+=u*t[d],i+=t[d]}let l=this.average==null,c=n/i;this.average=2**c;let h=0;for(let d=0;d<o.length;d++)h+=t[d]*Sa.MathUtils.smoothstep(o[d]-c,ep[0],ep[1]);this.glare=h/i,l&&(this._snap=!0)}setSize(){}dispose(){this.target.dispose(),this.quad.dispose()}}});import*as ol from"./vendor/three-0.187.0/three.module.js";var zb,Hb,Nb,Wb,al,rp=ve(()=>{go();zb=.65,Hb=.5,Nb=-2.5,Wb={uniforms:{tDiffuse:{value:null},uStrength:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
    precision highp float;
    precision highp sampler2D;
    uniform sampler2D tDiffuse;
    uniform float uStrength;
    varying vec2 vUv;
    void main() {
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      // Scotopic luminance, normalised so white keeps its luminance.
      float rod = dot(c, vec3(0.02, 0.45, 0.53));
      // A cool cast of luminance 1.
      vec3 tint = vec3(0.86, 0.98, 1.22) / dot(vec3(0.86, 0.98, 1.22), vec3(0.2126, 0.7152, 0.0722));
      gl_FragColor = vec4(mix(c, rod * tint, uStrength), 1.0);
    }`},al=class extends Zt{constructor(e){super(),this.autoExposure=e,this.quad=new oa(new ol.ShaderMaterial(Wb)),this.enabled=!1}update(){let e=Math.max(this.autoExposure.enabled?this.autoExposure.adaptLuminance:1e3,1e-9),t=zb*(1-ol.MathUtils.smoothstep(Math.log10(e),Nb,Hb));this.quad.material.uniforms.uStrength.value=t,this.enabled=t>.003}render(e,t,o){this.quad.material.uniforms.tDiffuse.value=o.texture,e.setRenderTarget(this.renderToScreen?null:t),this.quad.render(e)}dispose(){this.quad.dispose(),this.quad.material.dispose()}}});import{Vector2 as Ob}from"./vendor/three-0.187.0/three.module.js";var kc,np=ve(()=>{kc={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Ob(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`}});import*as ip from"./vendor/three-0.187.0/three.module.js";function Bb(){let a=kc.fragmentShader,e=(t,o,s)=>{t.test(a)?a=a.replace(t,o):console.warn(`fxaa: FXAAShader changed; ${s} stays at three's default`)};return e(/float\s+_SubpixelBlending\s*=\s*[0-9.]+\s*;/,"uniform float _SubpixelBlending;","subpixel blending"),e(/#define EDGE_STEP_COUNT 6\s*#define EDGE_GUESS 8\.0\s*#define EDGE_STEPS [^\n]*/,`#define EDGE_STEP_COUNT 10
#define EDGE_GUESS 12.0
#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 4.0, 8.0`,"the edge search"),{name:"FXAA",uniforms:{tDiffuse:{value:null},resolution:{value:new ip.Vector2(1/1024,1/512)},_SubpixelBlending:{value:.5}},vertexShader:kc.vertexShader,fragmentShader:Gb+a}}var Gb,sl,lp=ve(()=>{np();Ac();Gb=`
precision highp float;
precision highp int;
precision highp sampler2D;
`;sl=class extends Pr{constructor({subpixel:e=.5}={}){super(Bb()),this.material.name="fxaa",this.uniforms._SubpixelBlending&&(this.uniforms._SubpixelBlending.value=e)}get subpixel(){return this.uniforms._SubpixelBlending?.value??1}set subpixel(e){this.uniforms._SubpixelBlending&&(this.uniforms._SubpixelBlending.value=e)}setSize(e,t){this.uniforms.resolution.value.set(1/e,1/t)}}});function cp(a){let e=Ub(a),t=new Map,o=(f,p)=>{t.has(f)||t.set(f,[]),t.get(f).push(p)},s=e.replace(/\\\r?\n/g," ").split(`
`),r=[];for(let f of s){let p=/^\s*#\s*define\s+([A-Za-z_]\w*)(\([^)]*\))?\s*(.*)$/.exec(f);p&&o(p[1],p[3]),/^\s*#/.test(f)||r.push(f)}let n=r.join(`
`),i=0,l=-1,c=null;for(let f=0;f<n.length;f++){let p=n[f];if(p==="{"){if(i===0){let m=n.slice(Math.max(0,f-400),f),g=/([A-Za-z_]\w*)\s*\([^(){};]*\)\s*$/.exec(m);c=g?g[1]:null,l=f}i++}else p==="}"&&(i--,i===0&&c&&(o(c,n.slice(l,f+1)),c=null))}let h=new Set(["main"]),d=["main"],u="";for(;d.length;)for(let f of t.get(d.pop())||[]){u+=`${f}
`;for(let p of f.match(/[A-Za-z_]\w*/g)||[])t.has(p)&&!h.has(p)&&(h.add(p),d.push(p))}return u}function Vb(a,e,t,o){let s=t.program,r=a.getProgramParameter(s,a.ACTIVE_UNIFORMS),n=cp(a.getShaderSource(t.vertexShader)||""),i=cp(a.getShaderSource(t.fragmentShader)||""),l=[],c=0,h=0,d=0;for(let u=0;u<r;u++){let f=a.getActiveUniform(s,u),p=e.get(f.type);if(!p)continue;let m=f.name.replace(/\[0\]$/,""),g=m.split(".").pop().replace(/\[\d+\]/g,""),x=new RegExp(`\\b${g}\\b`),v=[];x.test(n)&&v.push("vertex"),(x.test(i)||!v.length)&&v.push("fragment"),l.push({name:m,type:p,size:f.size,stages:v}),d+=f.size,v.includes("vertex")&&(c+=f.size),v.includes("fragment")&&(h+=f.size)}return l.sort((u,f)=>u.name.localeCompare(f.name)),{name:o||t.name||"(unnamed)",id:t.id,total:d,vertex:c,fragment:h,samplers:l}}function hp(a,e=new Map,t=[]){let o=a.getContext(),s=new Map;for(let[l,c]of t){let h=c&&a.properties.get(c).programs;if(!h)continue;let d=`${l.name||l.type} / ${c.name||c.type}`;for(let u of h.values())s.has(u)||s.set(u,d)}let r=new Map;for(let l of Ib)o[l]!==void 0&&r.set(o[l],l);for(let l of a.info.programs)!l.program||e.has(l.cacheKey)||o.getProgramParameter(l.program,o.LINK_STATUS)&&e.set(l.cacheKey,Vb(o,r,l,s.get(l)));let n=[...e.values()].sort((l,c)=>c.total-l.total||c.fragment-l.fragment||l.name.localeCompare(c.name)),i={total:0,vertex:0,fragment:0};for(let l of n)for(let c in i)i[c]=Math.max(i[c],l[c]);return{programs:n,max:i,limits:{fragment:o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),vertex:o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),combined:o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS)}}}var Ib,Ub,dp=ve(()=>{Ib=["SAMPLER_2D","SAMPLER_3D","SAMPLER_CUBE","SAMPLER_2D_SHADOW","SAMPLER_2D_ARRAY","SAMPLER_2D_ARRAY_SHADOW","SAMPLER_CUBE_SHADOW","INT_SAMPLER_2D","INT_SAMPLER_3D","INT_SAMPLER_CUBE","INT_SAMPLER_2D_ARRAY","UNSIGNED_INT_SAMPLER_2D","UNSIGNED_INT_SAMPLER_3D","UNSIGNED_INT_SAMPLER_CUBE","UNSIGNED_INT_SAMPLER_2D_ARRAY"],Ub=a=>a.replace(/\/\*[\s\S]*?\*\//g," ").replace(/\/\/[^\n]*/g,"")});var Dt,_o=ve(()=>{Dt=`
#ifndef BEACH_NOISE
#define BEACH_NOISE
float hash3i(ivec3 p) {
  uvec3 q = uvec3(p + 65536);
  uint h = (q.x * 0x8da6b343u) ^ (q.y * 0xd8163841u) ^ (q.z * 0xcb1ab31fu);
  h = (h ^ (h >> 13u)) * 0x85ebca6bu;
  h ^= h >> 16u;
  return float(h) * (1.0 / 4294967296.0);
}
float hash2i(ivec2 p) { return hash3i(ivec3(p, 0)); }

vec3 quintic3(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic2(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }

float vnoise2(vec2 x) {
  vec2 fl = floor(x);
  ivec2 i = ivec2(fl);
  vec2 f = x - fl;
  vec2 u = quintic2(f);
  float a = hash2i(i), b = hash2i(i + ivec2(1, 0));
  float c = hash2i(i + ivec2(0, 1)), d = hash2i(i + ivec2(1, 1));
  return a + (b - a) * u.x + (c - a) * u.y + (a - b - c + d) * u.x * u.y;
}

float vnoise3(vec3 x) {
  vec3 fl = floor(x);
  ivec3 i = ivec3(fl);
  vec3 f = x - fl;
  vec3 u = quintic3(f);
  float n000 = hash3i(i), n100 = hash3i(i + ivec3(1, 0, 0));
  float n010 = hash3i(i + ivec3(0, 1, 0)), n110 = hash3i(i + ivec3(1, 1, 0));
  float n001 = hash3i(i + ivec3(0, 0, 1)), n101 = hash3i(i + ivec3(1, 0, 1));
  float n011 = hash3i(i + ivec3(0, 1, 1)), n111 = hash3i(i + ivec3(1, 1, 1));
  float x00 = mix(n000, n100, u.x), x10 = mix(n010, n110, u.x);
  float x01 = mix(n001, n101, u.x), x11 = mix(n011, n111, u.x);
  return mix(mix(x00, x10, u.y), mix(x01, x11, u.y), u.z);
}

float fbm2(vec2 p, int octaves) {
  float sum = 0.0, amp = 0.5, norm = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= octaves) break;
    sum += amp * vnoise2(p);
    norm += amp;
    p = vec2(0.8 * p.x - 0.6 * p.y, 0.6 * p.x + 0.8 * p.y) * 2.03 + vec2(17.3, 9.1);
    amp *= 0.5;
  }
  return sum / norm;
}

float fbm3(vec3 p, int octaves) {
  float sum = 0.0, amp = 0.5, norm = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= octaves) break;
    sum += amp * vnoise3(p);
    norm += amp;
    p = vec3(0.8 * p.x - 0.6 * p.z, p.y, 0.6 * p.x + 0.8 * p.z) * 2.03 + vec3(17.3, 5.7, 9.1);
    amp *= 0.5;
  }
  return sum / norm;
}
#endif
`});var Ve,Lc,Ga,Ns=ve(()=>{_o();po();hs();Ve=a=>Number.isInteger(a)?a.toFixed(1):String(a),Lc=Dt+ds+`
#ifndef BEACH_WAVE_CREST
#define BEACH_WAVE_CREST
uniform float uWaveTime;
// The tables live in the data atlas (WaveField.gpu): base texel and row width of
// x the far ground, y the shore table, z the sea table, w the beach table.
uniform ivec4 uWaveTableBase;
uniform ivec4 uWaveTableWidth;
// Shore table: row 0 per along-shore sample: (Tshore, Q, Kr, x of waterline) at mean sea level;
// row 1 + k: (T, x) of the waterline at water level z0 + k dz.
vec4 wv_shoreTexel(ivec2 ij) { return da_texel(uWaveTableBase.y + ij.y * uWaveTableWidth.y + ij.x); }
// Sea table (seaState.js): row 0 crests, row 1 time bins.
vec4 wv_seaTexel(ivec2 ij) { return da_texel(uWaveTableBase.z + ij.y * uWaveTableWidth.z + ij.x); }
uniform vec3 uWaveShoreGrid;      // s0, ds, count
uniform vec3 uWaveShoreLevels;    // z0, dz, count
uniform vec4 uWaveSeaGrid;        // duration (s), crest count, bin (s), bins
uniform vec4 uWaveTide;           // tide now, seepage line of the beach face (m above MSL), the sea's height scale E (WaveField.setSwell),
                                  // the beach foam supply S (WaveField.beachFoamSupply; 1 at the default sea)
uniform vec4 uWaveClock[${is}];  // the sea clock's breakpoints (u_k, tau_k, s_k, 1 / s_k), oldest first (crest.js seaClock)
uniform vec4 uWaveFoamWater;      // the water's foam (waterCondition.js waterFoam): residual yield, residual lifetime (s), foam persistence over the default water's
uniform float uWaveFoamCarry[${Ya}];   // residual foam flux the bores carry in (m^3 of air / s / m of beach) at travel times ${Sn} (k / ${Ya-1})^2 s from the waterline (WaveField.carriedFoam)
uniform vec2 uWaveClockN;         // breakpoints in use (>= 1), the travel time seaward of which the far rule applies (crestCountAt)

const float WV_PI = 3.14159265;
const float WV_G = ${Ve(Ee.G)};
const float WV_HS = ${Ve(Ee.HS)};
const float WV_H0_MEAN = ${Ve(Ee.H0_MEAN)};
const float WV_L0 = ${Ve(rs.L0)};
const float WV_GAMMA_B = ${Ve(Ee.GAMMA_B)};
const float WV_GAMMA_S = ${Ve(Ee.GAMMA_S)};
// Breaking levels: WV_LEVEL_MIN x ratio^i, i = 0..7 (crest.js WAVE.LEVELS).
const float WV_LEVEL_MIN = ${Ve(Ee.LEVEL_MIN)};
const float WV_LEVEL_MAX = ${Ve(Ee.LEVELS[7])};
const float WV_LEVEL_LOGR = ${Ve(Math.log(Ee.LEVEL_RATIO))};
const float WV_PERIOD_MEMORY = ${Ve(Ee.PERIOD_MEMORY)};
const float WV_SETUP = ${Ve(rs.setup)};
const float WV_BEAT = ${Ve(rs.beat)};
const float WV_RUNUP_INC = ${Ve(.5*Ee.R2_C*Ee.INC_C*Ee.BEACH_SLOPE)};
const float WV_SWASH_LO = ${Ve(Ee.SWASH_LOW*rs.swash)};
const float WV_SURF_DEPTH = ${Ve(Ee.SURF_DEPTH)};
const float WV_PEAK = ${Ve(Ee.SWASH_PEAK)};
const float WV_DUR = ${Ve(Ee.SWASH_DUR)};
const float WV_MIN_T = ${Ve(Ee.SWASH_MIN_T)};
const vec2 WV_PLUNGE_XI = vec2(${Ee.PLUNGE_XI.map(Ve).join(", ")});
const float WV_PLUNGE_FACE = ${Ve(Ee.PLUNGE_FACE)};
const float WV_SEC_L = ${Ve(Ee.SECTION[0])};
const vec4 WV_SEC = vec4(${Ee.SECTION.slice(1,5).map(Ve).join(", ")});   // peel speeds, peak delay, longest delay
const vec2 WV_SEC_DEPTH = vec2(${Ee.SECTION_DEPTH.map(Ve).join(", ")});
const float WV_SEC_EARLY = ${Ve(Ee.SECTION[5])};
const float WV_SEC_HAND = ${Ve(Ee.SECTION_HAND)};
const vec3 WV_SQUASH = vec3(${Ee.SQUASH.map(Ve).join(", ")});
const float WV_BEACH_SLOPE = ${Ve(Ee.BEACH_SLOPE)};
// Foam from breaking (crest.js FOAM): entrainment share and plume depth over
// H (spilling, plunging), bubble rise speed (m/s), reduced optical depth per
// m of air, residual-foam yield and lifetime (s; the water's condition's,
// uWaveFoamWater), surf water's beam attenuation (/m).
const vec2 WV_FOAM_ENTRAIN = vec2(${rt.ENTRAIN.map(Ve).join(", ")});
const vec2 WV_FOAM_PLUME = vec2(${rt.PLUME.map(Ve).join(", ")});
const float WV_FOAM_RISE = ${Ve(rt.RISE)};
const float WV_FOAM_OPT = ${Ve((1-rt.ASYM)*1.5/rt.BUBBLE)};
#define WV_FOAM_YIELD uWaveFoamWater.x
#define WV_FOAM_LIFE uWaveFoamWater.y
// The stranded foam's crest window (crest.js STRAND_CRESTS).
const int WV_STRAND_CRESTS = ${Li};
const int WV_STRAND_CRESTS_MAX = ${Fi};
const float WV_STRAND_LIFE_MAX = ${Ve(Pi)};
const float WV_SURF_C = ${Ve(rt.SURF_C)};
const vec2 WV_FOAM_VOID = vec2(${rt.VOID.map(Ve).join(", ")}) * ${Ve(rt.ROLLER_AREA)};   // roller void fraction x its area over H^2

// --- Sea table and sea clock (seaClock, crestRecord, crestTime, crestCount, beatAt, crestH0) ---

// The sea clock's segment holding v: a retarded time (byTau false) or a record time.
int wv_clockSeg(float v, bool byTau) {
  int k = int(uWaveClockN.x) - 1;
  for (; k > 0; k--) if (v >= (byTau ? uWaveClock[k].y : uWaveClock[k].x)) break;
  return k;
}
// Record time at retarded time u (seaClock).
float wv_seaClock(float u) {
  vec4 c = uWaveClock[wv_clockSeg(u, false)];
  return c.y + (u - c.x) * c.w;
}
// Retarded time at record time tau (seaClockInv).
float wv_seaClockInv(float tau) {
  vec4 c = uWaveClock[wv_clockSeg(tau, true)];
  return c.x + (tau - c.y) * c.z;
}
// The sea's period at retarded time u over the record's: the mean over the
// last WV_PERIOD_MEMORY s of crests (seaScale).
float wv_seaScale(float u) {
  int k = wv_clockSeg(u, false);
  if (k == wv_clockSeg(u - WV_PERIOD_MEMORY, false)) return uWaveClock[k].z;
  return WV_PERIOD_MEMORY / (wv_seaClock(u) - wv_seaClock(u - WV_PERIOD_MEMORY));
}

// Crest m's record entry: (record time, height at E = 1, record interval, surf beat).
vec4 wv_crestRaw(float m) {
  float n = floor((m + 0.5) / uWaveSeaGrid.y);   // m is whole; + 0.5 keeps the lap exact
  vec4 r = wv_seaTexel(ivec2(int(m - n * uWaveSeaGrid.y), 0));
  r.x += n * uWaveSeaGrid.x;
  return r;
}

// Crest m's record: (retarded time u_m, height H_m, interval to the next, surf beat at u_m).
vec4 wv_crestRec(float m) {
  vec4 r = wv_crestRaw(m);
  r.y *= uWaveTide.z;
  int k = wv_clockSeg(r.x, true);
  vec4 c = uWaveClock[k];
  float tau = r.x;
  r.x = c.x + (tau - c.y) * c.z;
  r.z = k == wv_clockSeg(tau + r.z, true) ? r.z * c.z : wv_seaClockInv(tau + r.z) - r.x;
  return r;
}

// Retarded time at which crest m passes (crest m reaches p at T(p) + this).
float wv_crestTime(float m) { return wv_seaClockInv(wv_crestRaw(m).x); }

// Continuous crest count at record time tau, and d count / d tau.
vec2 wv_recordCount(float tau) {
  float D = uWaveSeaGrid.x, n = floor(tau / D), r = tau - n * D;
  int b = int(min(floor(r / uWaveSeaGrid.z), uWaveSeaGrid.w - 1.0));
  float i = wv_seaTexel(ivec2(b, 1)).x;
  float ta = wv_crestRaw(i).x, tb = wv_crestRaw(i + 1.0).x;
  for (int k = 0; k < 2; k++) if (tb <= r) { i += 1.0; ta = tb; tb = wv_crestRaw(i + 1.0).x; }
  return vec2(n * uWaveSeaGrid.y + i + (r - ta) / (tb - ta), 1.0 / (tb - ta));
}

// Continuous crest count at retarded time u = t - T(p), and d count / du.
vec2 wv_crestCount(float u) {
  vec4 c = uWaveClock[wv_clockSeg(u, false)];
  vec2 r = wv_recordCount(c.y + (u - c.x) * c.w);
  return vec2(r.x, r.y * c.w);
}

// The same at time t at a point of travel time T, seaward of the field too (crestCountAt).
vec2 wv_crestCountAt(float T, float t) {
  float lo = uWaveClockN.y;
  if (T >= lo) return wv_crestCount(t - T);
  float uB = t - lo, tauB = wv_seaClock(uB);
  float rate = (tauB - wv_seaClock(uB - WV_PERIOD_MEMORY)) / WV_PERIOD_MEMORY;
  vec2 r = wv_recordCount(tauB + (lo - T) * rate);
  return vec2(r.x, r.y * rate);
}

// Surf beat (unit std) at retarded time u, and its highest value over the memory window.
vec2 wv_beat(float u) {
  float tau = wv_seaClock(u);
  float D = uWaveSeaGrid.x, r = tau - floor(tau / D) * D;
  float f = r / uWaveSeaGrid.z, b0 = floor(f), w = f - b0;
  float nb = uWaveSeaGrid.w;
  vec4 a = wv_seaTexel(ivec2(int(mod(b0, nb)), 1));
  vec4 b = wv_seaTexel(ivec2(int(mod(b0 + 1.0, nb)), 1));
  return a.yz * (1.0 - w) + b.yz * w;
}

// Short-crestedness: a crest's height varies along its length (+-12 %, ~85 m).
float wv_alongCrest(float Q, float w) { return 0.88 + 0.24 * vnoise3(vec3(Q / 85.0, w, 3.7)); }

// Deep-water height (m) at continuous crest count w on ray Q.
float wv_crestH0(float Q, float w) {
  float m = floor(w), a = wv_crestRaw(m).y, b = wv_crestRaw(m + 1.0).y;
  return (a + (b - a) * (w - m)) * uWaveTide.z * wv_alongCrest(Q, w);
}

// Seconds that breaking starts late (early if negative) on ray Q for crest m in water h deep:
// crests break in sections that peel away from their peaks (breakDelay in crest.js).
float wv_breakDelay(float Q, float m, float h, float P) {
  // No sections where breakers spill; cells two either side, some without
  // a peak, delays clamped at 9 s, each peak's start rounded (breakDelay).
  float sec = smoothstep(${Ve(yn[0])}, ${Ve(yn[1])}, P);
  if (sec <= 0.0) return 0.0;
  float f = Q / WV_SEC_L, i = floor(f), d = 9.0;
  for (int k = -2; k <= 2; k++) {
    int c = int(i) + k;
    if (hash3i(ivec3(c, int(m), 431)) < ${Ve(Q0)}) continue;
    float peak = (float(c) + 0.1 + 0.8 * hash3i(ivec3(c, int(m), 401))) * WV_SEC_L;
    float v = mix(WV_SEC.x, WV_SEC.y, hash3i(ivec3(c, int(m), 409)));
    float dq = Q - peak;
    d = min(d, WV_SEC.z * hash3i(ivec3(c, int(m), 419)) + (sqrt(dq * dq + ${Ve(En*En)}) - ${Ve(En)}) / v);
  }
  float r = d / WV_SEC.w, r2 = r * r;
  float late = d * inversesqrt(sqrt(1.0 + r2 * r2)) - WV_SEC_EARLY;
  return sec * (late > 0.0 ? late * smoothstep(WV_SEC_DEPTH.x, WV_SEC_DEPTH.y, h) : late);
}

// Plunging (1) against spilling or surging (0) for a crest of height H (m)
// with mean bed slope S to the shoreline, in a sea of period scale ps
// (wv_seaScale) (plungeFactor in crest.js).
float wv_plunge(float S, float H, float ps) {
  float xi = S * ps * inversesqrt(max(H, 0.03) / WV_L0);
  return smoothstep(0.75 * WV_PLUNGE_XI.x, 1.25 * WV_PLUNGE_XI.x, xi) * (1.0 - smoothstep(0.75 * WV_PLUNGE_XI.y, 1.25 * WV_PLUNGE_XI.y, xi));
}

// Interpolation weights of deep-water height H0 over the eight breaking
// levels, linear in log H0 (levelWeights in crest.js): levels 0-3 in w0, 4-7 in w1.
void wv_levelW(float H0, out vec4 w0, out vec4 w1) {
  float f = clamp(log(max(H0, 1e-6) / WV_LEVEL_MIN) / WV_LEVEL_LOGR, 0.0, 7.0);
  w0 = max(vec4(0.0), 1.0 - abs(vec4(f) - vec4(0.0, 1.0, 2.0, 3.0)));
  w1 = max(vec4(0.0), 1.0 - abs(vec4(f) - vec4(4.0, 5.0, 6.0, 7.0)));
}

// --- Water level ---

// Mean level at the shoreline: tide, setup and surf beat b for factor Kr and period scale ps.
float wv_shoreLevel(float Kr, float b, float ps) { return uWaveTide.x + sqrt(Kr * uWaveTide.z) * ps * (WV_SETUP + WV_BEAT * b); }

// Setup and surf beat fade out across the surf zone (hT: depth below the tide).
float wv_surfWeight(float hT) { return 1.0 - smoothstep(0.0, WV_SURF_DEPTH, hT); }

// Along the shore the sea's edge is not a ruled line: lobes a few metres
// across (a slowly changing pattern, wv_edgeLobes in 0..1) pull it back by
// up to 10 cm of elevation in the last 40 cm of depth h. The ocean draws its
// edge there, fading its water in over the first WV_EDGE_FADE of depth, and
// sandWetness keeps the sand the sea covers beyond that out of the wet-sand
// gloss, so both read the same pattern.
const float WV_EDGE_FADE = 0.01;
float wv_edgeLobes(vec2 p, float t) {
  return 0.6 * vnoise3(vec3(p.y / 3.1, p.x / 6.0, t * 0.05)) + 0.4 * vnoise3(vec3(p.y / 1.2, p.x / 2.5, t * 0.11 + 3.0));
}
float wv_seaLobe(float lobes, float h) { return 0.1 * smoothstep(0.3, 0.8, lobes) * (1.0 - smoothstep(0.0, 0.4, h)); }

// A crest of deep-water height H0 at ground g under water level z, from the
// Ks(ps TP, h) / Ks(TP, h): shoalRatio in crest.js.
const float WV_X0_TP = ${Ve((2*Math.PI/Ee.TP)**2/Ee.G)};
float wv_shoalD(float x0) {
  float kh = x0 * pow(1.0 - exp(-pow(x0, 1.25)), -0.4);
  return tanh(kh) * (1.0 + 2.0 * kh / sinh(min(2.0 * kh, 80.0)));
}
float wv_shoalRatio(float h, float ps) {
  if (ps == 1.0) return 1.0;
  float x0 = WV_X0_TP * h;
  return sqrt(wv_shoalD(x0) / wv_shoalD(x0 / (ps * ps)));
}

// fields transported at mean sea level (K and broken flag of levels 0-3 and
// 4-7), in a sea of period scale ps: (height, broken flag). See crestAtDepth.
vec2 wv_crestAtDepth(vec4 KL0, vec4 KL1, vec4 BL0, vec4 BL1, float H0, float g, float z, float ps) {
  float hM = max(-g, 0.15), h = max(z - g, 0.02);
  H0 *= wv_shoalRatio(h, ps);
  float He = H0 * hM / h;
  float Hc = clamp(He, WV_LEVEL_MIN, WV_LEVEL_MAX);
  vec4 w0, w1;
  wv_levelW(Hc, w0, w1);
  float beta = dot(BL0, w0) + dot(BL1, w1);
  return vec2(H0 * (dot(KL0, w0) + dot(KL1, w1)) * (1.0 + (Hc / He - 1.0) * clamp(beta, 0.0, 1.0)), beta);
}

// --- Shore table ---

// Shore table at along-shore position s (= z). inside = 1 within the table.
vec4 wv_shore(float s, out float inside) {
  float f = (s - uWaveShoreGrid.x) / uWaveShoreGrid.y;
  float n = uWaveShoreGrid.z;
  inside = step(0.0, f) * step(f, n - 1.0);
  f = clamp(f, 0.0, n - 1.001);
  float i = floor(f);
  vec4 a = wv_shoreTexel(ivec2(int(i), 0));
  vec4 b = wv_shoreTexel(ivec2(int(i) + 1, 0));
  return mix(a, b, f - i);
}

// (T, x) of the waterline at along-shore s for mean water level z.
vec2 wv_shoreAtLevel(float s, float z) {
  float f = clamp((s - uWaveShoreGrid.x) / uWaveShoreGrid.y, 0.0, uWaveShoreGrid.z - 1.001);
  float g = clamp((z - uWaveShoreLevels.x) / uWaveShoreLevels.y, 0.0, uWaveShoreLevels.z - 1.001);
  ivec2 i = ivec2(int(f), int(g) + 1);
  float u = fract(f);
  vec2 a = mix(wv_shoreTexel(i).xy, wv_shoreTexel(i + ivec2(1, 0)).xy, u);
  vec2 b = mix(wv_shoreTexel(i + ivec2(0, 1)).xy, wv_shoreTexel(i + ivec2(1, 1)).xy, u);
  return mix(a, b, fract(g));
}

// Fades setup and surf beat out at the ends of the shore table (20 m).
float wv_shoreTaper(float s) {
  float a = uWaveShoreGrid.x, b = a + (uWaveShoreGrid.z - 1.0) * uWaveShoreGrid.y;
  return smoothstep(a, a + 20.0, s) * (1.0 - smoothstep(b - 20.0, b, s));
}

// Mean water level (m above MSL) over ground g at along-shore s at time t,
// where the waves' travel time is T: the tide, and in the surf zone setup
// and the surf beat arriving with the waves. sh, inside: wv_shore(s).
float wv_level(vec4 sh, float inside, float s, float g, float T, float t) {
  float surfK = inside * wv_shoreTaper(s) * sqrt(sh.z * uWaveTide.z) * wv_seaScale(t - T);
  return uWaveTide.x + surfK * wv_surfWeight(uWaveTide.x - g) * (WV_SETUP + WV_BEAT * wv_beat(t - T).x);
}

// Time since crest 0 reached the waterline of the moment at s (shore sample sh):
// crest m is there when this equals wv_crestTime(m).
float wv_shoreSince(vec4 sh, float s, float t) {
  return t - wv_shoreAtLevel(s, wv_shoreLevel(sh.z, wv_beat(t - sh.x).x, wv_seaScale(t - sh.x))).x;
}

// --- Swash (crestSwash, swashEdge, swashPeak, swashUncover) ---

struct WvSwash {
  float m, t;      // crest index, its retarded arrival time (wv_crestTime)
  float H0, I;     // deep-water height (m), interval to the next crest (s)
  float B0, B1;    // mean level at its arrival and at the next crest's (m)
  float R, lo;     // run-up above the mean level, backwash low relative to it (m)
  float lo1;       // the backwash low at the next crest's arrival (m)
  float tUp, dur;  // rise time and swash duration (s)
};

// Along the beach a crest's run-up comes in tongues: lobes about 3 m and
// 1 m across reach up to 30% further or shorter, a pattern of their own for
// each crest (without them every swash edge is a contour, a ruled line on
// this straight beach). Q: the ray label (m along the beach). Same as
// swashLobes() in crest.js.
float wv_swashLobes(float Q, float m) {
  return 1.0 + 0.6 * (0.65 * vnoise3(vec3(Q / 2.7, m, 51.3)) + 0.35 * vnoise3(vec3(Q / 0.9, m, 57.9)) - 0.5);
}

WvSwash wv_crestSwash(vec4 sh, float m) {
  vec4 a = wv_crestRec(m);
  WvSwash c;
  c.m = m; c.t = a.x; c.I = a.z;
  c.H0 = a.y * wv_alongCrest(sh.y, m);
  float s0 = wv_seaScale(a.x), s1 = wv_seaScale(a.x + a.z);
  c.B0 = wv_shoreLevel(sh.z, a.w, s0);
  c.B1 = wv_shoreLevel(sh.z, wv_crestRaw(m + 1.0).w, s1);
  c.R = WV_RUNUP_INC * sqrt(max(c.H0 * sh.z, 0.0) * WV_L0) * s0 * wv_swashLobes(sh.y, m);
  // (Not lobed per crest: a drained crest's water stands at this low until
  // the next crest's front reaches it, and the two must agree.)
  float lo = -WV_SWASH_LO * sqrt(sh.z * uWaveTide.z);
  c.lo = lo * s0; c.lo1 = lo * s1;
  c.dur = WV_DUR * max(c.I, WV_MIN_T);
  c.tUp = WV_PEAK * c.dur;
  return c;
}

float wv_swashBase(WvSwash c, float tau) { return mix(c.B0, c.B1, clamp(tau / c.I, 0.0, 1.0)); }
float wv_swashLow(WvSwash c, float tau) { return mix(c.lo, c.lo1, clamp(tau / c.I, 0.0, 1.0)); }

// Swash edge elevation (m above MSL) tau s after the crest reached the waterline.
float wv_swashEdge(WvSwash c, float tau) {
  float b = wv_swashBase(c, tau), lo = wv_swashLow(c, tau);
  if (tau < 0.0 || tau >= c.dur) return b + lo;
  if (tau < c.tUp) { float x = 1.0 - tau / c.tUp; return b + lo + (c.R - lo) * (1.0 - x * x); }
  float x = (tau - c.tUp) / (c.dur - c.tUp);
  return b + c.R - (c.R - lo) * pow(x, 1.6);
}

float wv_swashPeak(WvSwash c) { return wv_swashBase(c, c.tUp) + c.R; }

// Time after arrival at which the draining edge uncovers elevation y (below the peak).
float wv_swashUncover(WvSwash c, float y) {
  float tau = c.tUp;
  for (int i = 0; i < 2; i++) {
    float x = pow(clamp((c.R - (y - wv_swashBase(c, tau))) / max(c.R - wv_swashLow(c, tau), 1e-3), 0.0, 1.0), 1.0 / 1.6);
    tau = c.tUp + x * (c.dur - c.tUp);
  }
  return tau;
}

// Cellular lace: a foam network around rounded holes (0 in the holes).
float wv_lace(vec2 p, int seed) {
  vec2 i = floor(p), fr = p - i;
  float d1 = 9.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec3 c = ivec3(ivec2(i) + ivec2(x, y), seed);
    vec2 o = 0.15 + 0.7 * vec2(hash3i(c), hash3i(c + ivec3(0, 0, 101)));
    vec2 d = vec2(x, y) + o - fr;
    float r = 0.75 + 0.5 * hash3i(c + ivec3(0, 0, 211));   // hole size varies
    d1 = min(d1, dot(d, d) / (r * r));
  }
  return smoothstep(0.18, 0.42, sqrt(d1));
}

// Bubble lace pattern at world point p (0 in hole centres, 1 on the network).
float wv_lacePat(vec2 p) {
  vec2 wq = p * 2.2 + 0.6 * vec2(vnoise3(vec3(p * 0.9, 1.0)), vnoise3(vec3(p * 0.9, 5.0)));
  return 0.65 * wv_lace(wq, 17) + 0.35 * wv_lace(wq * 2.7 + 9.0, 23);
}

// Edge softness of the lace threshold for pixel footprint fw (m).
float wv_laceSoft(float fw) { return 0.06 + clamp(fw * 2.5, 0.0, 0.5); }

// Bubble lace coverage for foam density dens (0..1) at world point p: as dens
// falls the holes grow, the network opens up and breaks into dots. fw is the
// pixel footprint (m); unresolved lace fades to its mean coverage.
float wv_bubbleLace(vec2 p, float dens, float fw) {
  if (dens <= 0.0) return 0.0;
  // Threshold chosen so coverage is exactly 0 at zero density (pat <= 1).
  float soft = wv_laceSoft(fw), thr = 1.0 + soft - dens * (1.0 + 2.0 * soft);
  float c = smoothstep(thr - soft, thr + soft, wv_lacePat(p));
  return mix(c, 0.9 * dens * dens, smoothstep(0.04, 0.25, fw));
}

// Inverse of smoothstep(0, 1, x) on [0, 1].
float wv_invSmooth(float y) { return 0.5 - sin(asin(1.0 - 2.0 * clamp(y, 0.0, 1.0)) / 3.0); }

// Swash film thickness (m) at elevation e below the edge, tau s after the
// bore's arrival (timing tm = rise, duration): thick sheet in the uprush,
// thin draining film after.
float wv_filmThick(float e, float tau, vec2 tm) {
  if (e <= 0.0) return 0.0;
  float drain = clamp((tau - tm.x) / (tm.y - tm.x), 0.0, 1.0);
  return min(e * mix(0.35, 0.2, drain), mix(0.07, 0.02, drain));
}

// --- Foam from breaking (crest.js FOAM: entrainedAir, foamWhite) ---

// Plume of a broken crest of height H in water h deep with plunging factor
// P: (air, m^3 per m^2 of surface; s for it to degas). The share of the
// dissipation rho g H^3 / (4 h) that pulls air down to the plume's mean depth.
vec2 wv_entrainedAir(float H, float h, float P) {
  float a = mix(WV_FOAM_ENTRAIN.x, WV_FOAM_ENTRAIN.y, P);
  float zbar = 0.5 * max(min(mix(WV_FOAM_PLUME.x, WV_FOAM_PLUME.y, P) * H, h), 0.01);
  return vec2(a * H * H * H / (4.0 * max(h, 0.02) * zbar), zbar / WV_FOAM_RISE);
}

// Air (m^3 per m^2) in the roller of a broken crest of height H, plunging
// factor P, len x H long: its void fraction over its cross-section.
float wv_rollerAir(float H, float P, float len) {
  return mix(WV_FOAM_VOID.x, WV_FOAM_VOID.y, P) * H / len;
}

// Whiteness (coverage 0..1) of V m^3 of air per m^2 in bubbles: the
// two-stream reflectance t / (2 + t) of its reduced optical depth.
float wv_foamWhite(float V) {
  float t = WV_FOAM_OPT * max(V, 0.0);
  return t / (2.0 + t);
}

// Residual foam flux (m^3 of air per s per m of beach) the bores carry in
// at tau s of travel time before the mean-sea-level waterline: the table of
// WaveField.carriedFoam, at travel times ${Sn} (k / ${Ya-1})^2 s.
float wv_carriedFoam(float tau) {
  float x = min(sqrt(max(tau, 0.0) / ${Ve(Sn)}), 1.0) * ${Ve(Ya-1)};
  int i = int(min(floor(x), ${Ve(Ya-2)}));
  return mix(uWaveFoamCarry[i], uWaveFoamCarry[i + 1], x - float(i));
}

// Stranded foam that crest m (deep-water height H0) leaves on the sand at
// along-shore s: (amount 0..1, lifetime s, band width m of elevation). About
// 70 % of crests leave some, patchy along the beach; the sea's bigger crests
// leave more. The amount follows the beach foam supply (uWaveTide.w), the
// lifetime the water's foam persistence (uWaveFoamWater.z), the band's
// width the crest's height. strandParams in crest.js.
vec3 wv_strandParams(float s, float m, float H0) {
  float big = clamp(H0 / (WV_H0_MEAN * uWaveTide.z), 0.5, 1.6);
  float n = vnoise3(vec3(s / 30.0, m, 21.7));
  float amt = smoothstep(0.34 - 0.12 * (big - 1.0), 0.6, n) * clamp(0.3 + 0.6 * big, 0.0, 1.0);
  float life = 10.0 + 24.0 * vnoise3(vec3(s / 80.0, m, 33.1)) + 8.0 * (big - 1.0);
  float bw = (0.02 + 0.05 * vnoise3(vec3(s / 50.0, m, 41.3))) * clamp(H0 / WV_H0_MEAN, 0.5, 1.6);
  return vec3(min(amt * uWaveTide.w, 1.0), max(life, 8.0) * uWaveFoamWater.z, bw);
}

// Fresh stranded-foam density of a crest at ground elevation y (world p):
// a lacy band along its run-up line and streaks down the uncovered slope.
float wv_strandDensity(vec3 sp, float R, float y, vec2 p, float m) {
  // The foam line meanders (up to ~3 cm of elevation over 0.5-6 m along the
  // beach), so its limits don't follow the straight elevation contours.
  y += 0.04 * (vnoise3(vec3(p * 0.17, m + 0.9)) - 0.5) + 0.03 * (vnoise3(vec3(p * 0.45, m + 0.7)) - 0.5)
     + 0.012 * (vnoise3(vec3(p * 1.7, m + 0.3)) - 0.5);
  float band = exp(-pow((R - y) / sp.z, 2.0));
  // Streaks down the slope, from domain-warped noise (unwarped value noise
  // thresholded this sharply shows its axis-aligned lattice).
  vec2 q = p + 2.5 * vec2(vnoise3(vec3(p * 0.21, m + 0.15)), vnoise3(vec3(p * 0.21, m + 0.55))) - 1.25;
  float streak = smoothstep(0.45, 0.9, vnoise3(vec3(q.y / 1.4, q.x / 5.0, m + 0.5)));
  // Ragged upper edge: the foam line wanders just below the run-up limit.
  float rag = vnoise3(vec3(p.y / 0.6, p.x / 0.6, m + 0.25));
  float below = smoothstep(R + 0.01, R - 0.05, y) * smoothstep(R - 0.3, R - 0.1, y);
  return sp.x * max(band, 0.5 * streak * below) * smoothstep(R, R - 0.004 - 0.02 * rag, y);
}
#endif
`,Ga=Lc+`
#ifndef BEACH_WAVE_FIELD
#define BEACH_WAVE_FIELD
uniform highp sampler2DArray uWaveField;    // layer 0: T, dT/dx, dT/dz, ground; layer 1: K, Q, bed slope along the ray
uniform highp sampler2DArray uWaveLevels;   // layer 0: K per height level, levels 0-3 in rows 0..nz-1, 4-7 in rows nz..2nz-1;
                                            // layer 1: broken flag per height level, the same layout (half float)
// Far ground (50 m cells) and accurate ground over the beach face (rows: s, columns: n), in the data atlas.
vec4 wv_farTexel(ivec2 ij) { return da_texel(uWaveTableBase.x + ij.y * uWaveTableWidth.x + ij.x); }
vec4 wv_beachTexel(ivec2 ij) { return da_texel(uWaveTableBase.w + ij.y * uWaveTableWidth.w + ij.x); }
uniform vec4 uWaveGrid;       // x0, z0, cell
uniform vec2 uWaveGridN;
uniform vec4 uWaveFarGrid;
uniform vec2 uWaveFarN;
uniform vec4 uWaveDir;        // deep-water direction (x, z), 1/c0, period
uniform vec3 uWaveBeachGrid;  // n0, dn, columns (rows follow uWaveShoreGrid)

struct WvField { float T; vec2 gT; float g; float K; float Q; float S; vec4 KL0; vec4 KL1; vec4 BL0; vec4 BL1; };

// In the inner surf the bores' fronts are not the crests' ruled lines: they
// run ahead in tongues and lag in bays a metre or so along the beach. A
// travel-time offset (s) over ground shallower than 2.5 m, a pattern a few
// metres and about one metre across. Same as boreJitter() in waveField.js.
float wv_boreJitter(vec2 p, float g) {
  float w = smoothstep(-2.5, -1.2, g);
  if (w <= 0.0) return 0.0;
  return w * 0.8 * (0.65 * vnoise3(vec3(p.y / 2.6, p.x / 5.0, 71.3)) + 0.35 * vnoise3(vec3(p.y / 0.9, p.x / 1.7, 77.9)) - 0.5);
}

vec4 wv_tex4(sampler2DArray tx, int layer, ivec2 ii, vec2 t) {
  ivec3 i = ivec3(ii, layer);
  vec4 a = texelFetch(tx, i, 0), b = texelFetch(tx, i + ivec3(1, 0, 0), 0);
  vec4 c = texelFetch(tx, i + ivec3(0, 1, 0), 0), d = texelFetch(tx, i + ivec3(1, 1, 0), 0);
  return mix(mix(a, b, t.x), mix(c, d, t.x), t.y);
}

void wv_bilin(vec2 f, inout WvField r, bool withGround) {
  f = clamp(f, vec2(0.0), uWaveGridN - 1.001);
  vec2 i = floor(f); vec2 t = f - i; ivec2 ii = ivec2(i);
  vec4 A = wv_tex4(uWaveField, 0, ii, t), B = wv_tex4(uWaveField, 1, ii, t);
  r.T = A.x; r.gT = A.yz; if (withGround) r.g = A.w;
  r.K = B.x; r.Q = B.y; r.S = B.z;
  ivec2 hi = ii + ivec2(0, int(uWaveGridN.y));
  r.KL0 = wv_tex4(uWaveLevels, 0, ii, t); r.KL1 = wv_tex4(uWaveLevels, 0, hi, t);
  r.BL0 = wv_tex4(uWaveLevels, 1, ii, t); r.BL1 = wv_tex4(uWaveLevels, 1, hi, t);
}

float wv_groundFar(vec2 p) {
  vec2 f = (p - uWaveFarGrid.xy) / uWaveFarGrid.z;
  if (any(lessThan(f, vec2(0.0))) || any(greaterThan(f, uWaveFarN - 1.0))) return -60.0;
  f = min(f, uWaveFarN - 1.001);
  vec2 i = floor(f); vec2 t = f - i; ivec2 ii = ivec2(i);
  float a = wv_farTexel(ii).x, b = wv_farTexel(ii + ivec2(1, 0)).x;
  float c = wv_farTexel(ii + ivec2(0, 1)).x, d = wv_farTexel(ii + ivec2(1, 1)).x;
  return mix(mix(a, b, t.x), mix(c, d, t.x), t.y);
}

// Accurate ground from the beach table at p (x, z). ok: its weight, 1
// inside, falling to 0 over the table's last 3 m (and two rows) so the ground
// hands over to the 3 m grid without a step (a step of a few centimetres
// showed as a straight seam in the thin swash film).
float wv_beachGround(vec2 p, out float ok) {
  ok = 0.0;
  float fr = (p.y - uWaveShoreGrid.x) / uWaveShoreGrid.y;
  if (fr < 0.0 || fr > uWaveShoreGrid.z - 1.0) return 0.0;
  float r = min(floor(fr), uWaveShoreGrid.z - 2.0), u = fr - r;
  int ri = int(r);
  float xa = wv_shoreTexel(ivec2(ri, 0)).w, xb = wv_shoreTexel(ivec2(ri + 1, 0)).w;
  float xs = mix(xa, xb, u), d = (xb - xa) / uWaveShoreGrid.y;
  float fc = ((p.x - xs) * inversesqrt(1.0 + d * d) - uWaveBeachGrid.x) / uWaveBeachGrid.y;
  if (fc < 0.0 || fc > uWaveBeachGrid.z - 1.0) return 0.0;
  float c = min(floor(fc), uWaveBeachGrid.z - 2.0), v = fc - c;
  ivec2 ii = ivec2(int(c), ri);
  float a = wv_beachTexel(ii).x, b = wv_beachTexel(ii + ivec2(1, 0)).x;
  float e = wv_beachTexel(ii + ivec2(0, 1)).x, g = wv_beachTexel(ii + ivec2(1, 1)).x;
  ok = smoothstep(0.0, 12.0, fc) * smoothstep(0.0, 12.0, uWaveBeachGrid.z - 1.0 - fc)
     * smoothstep(0.0, 2.0, fr) * smoothstep(0.0, 2.0, uWaveShoreGrid.z - 1.0 - fr);
  return mix(mix(a, b, v), mix(e, g, v), u);
}

// Ground height only: the beach table where it covers, else the 3 m grid.
float wv_ground(vec2 p) {
  float ok;
  float bg = wv_beachGround(p, ok);
  if (ok >= 1.0) return bg;
  vec2 f = clamp((p - uWaveGrid.xy) / uWaveGrid.z, vec2(0.0), uWaveGridN - 1.001);
  vec2 i = floor(f); vec2 t = f - i; ivec2 ii = ivec2(i);
  ivec3 i3 = ivec3(ii, 0);
  float a = texelFetch(uWaveField, i3, 0).w, b = texelFetch(uWaveField, i3 + ivec3(1, 0, 0), 0).w;
  float c = texelFetch(uWaveField, i3 + ivec3(0, 1, 0), 0).w, d = texelFetch(uWaveField, i3 + ivec3(1, 1, 0), 0).w;
  return mix(mix(mix(a, b, t.x), mix(c, d, t.x), t.y), bg, ok);
}

// Same rule as WaveField.sample(): grid inside, else the plane wave, except
// beyond the outflow edge (the south edge for a swell travelling south, the
// north for one travelling north), continued along straight rays.
WvField wv_field(vec2 p) {
  WvField r;
  vec2 gmax = uWaveGrid.xy + (uWaveGridN - 1.0) * uWaveGrid.z;
  vec2 d = uWaveDir.xy;
  if (all(greaterThanEqual(p, uWaveGrid.xy)) && all(lessThanEqual(p, gmax))) {
    wv_bilin((p - uWaveGrid.xy) / uWaveGrid.z, r, true);
    float ok;
    float bg = wv_beachGround(p, ok);
    r.g = mix(r.g, bg, ok);
    r.T += wv_boreJitter(p, r.g);
    return r;
  }
  r.g = wv_groundFar(p);
  // Beyond the outflow edge: back-trace along the deep-water direction to the
  // edge and continue its T at deep-water speed (WaveField._outflowEdge).
  bool south = d.y > 0.0;
  float ze = south ? gmax.y : uWaveGrid.y;
  float s = (p.y - ze) / d.y;
  if (abs(d.y) > 1e-6 && s > 0.0) {
    float xe = p.x - d.x * s;
    if (xe >= uWaveGrid.x && xe <= gmax.x) {
      wv_bilin(vec2((xe - uWaveGrid.x) / uWaveGrid.z, south ? uWaveGridN.y - 1.001 : 0.0), r, false);
      r.T += s * uWaveDir.z;
      return r;
    }
  }
  r.T = dot(p, d) * uWaveDir.z;
  r.gT = d * uWaveDir.z;
  r.K = 1.0;
  r.Q = dot(p, vec2(-d.y, d.x));
  r.S = 0.0;
  r.KL0 = r.KL1 = vec4(1.0);
  r.BL0 = r.BL1 = vec4(0.0);
  return r;
}

struct WvWave {
  float level;    // mean water level (m above MSL): tide, and setup and surf beat in the surf zone
  float eta;      // elevation above the mean level (m)
  vec2 grad;      // d eta / d(x, z)
  float H;        // local height, crest to trough (m)
  float h;        // water depth below the mean level (m)
  float b;        // steepening index of this crest, H / (GAMMA_B h); breaks near 1
  float surf;     // 0..1 fraction of a mean crest's energy already lost (surf zone)
  float w;        // continuous crest count
  float v;        // phase in (-0.5, 0.5]: 0 crest, < 0 front face, > 0 back
  float delta;    // front-face fraction of the wavelength
  float brk;      // 0..1 crest is broken (spilling bore)
  float fresh;    // 0..1 crest has just broken (heavy whitewater)
  float collapse; // 0..1 broken and settled into a bore
  float top;      // 0..1 height within the wave (1 = crest)
  vec2 k;         // propagation direction
  float L;        // local wavelength (m)
  float sharp;    // profile exponent (wv_shape)
  float plunge;   // 0..1 a plunging crest's face stands up while its lip is thrown (breakers.js)
  float ps;       // the sea's period here over the record's (wv_seaScale)
  float passed;   // 0..1 the crest that last passed p was broken here (the foam trail's source)
  float Hw;       // height (m) of the crest that last passed p, as it passed (the trail's plume)
};

// Asymmetric peaked profile: back face u in [0, 1-delta], front face
// [1-delta, 1], crest at u = 0. Returns (shape in [0,1], d shape / du).
vec2 wv_shape(float u, float delta, float p) {
  float th, dth;
  if (u < 1.0 - delta) { dth = WV_PI / (1.0 - delta); th = u * dth; }
  else { dth = WV_PI / delta; th = WV_PI + (u - (1.0 - delta)) * dth; }
  float c = max(0.5 + 0.5 * cos(th), 1e-5);
  float s = pow(c, p);
  return vec2(s, p * s / c * (-0.5 * sin(th)) * dth);
}

// Wave state at p. The crest's height and broken flag come from the
// breaking transport, interpolated by its deep-water height and the water
// level (wv_crestAtDepth). The breaking stage is a property of each crest,
// so it is evaluated where this crest is, not at p, with the setup and surf
// beat that crest carries; near the trough it blends back to the local
// value to keep eta continuous.
WvWave wv_wave(WvField f, vec2 p, float t) {
  WvWave r;
  vec2 cc = wv_crestCountAt(f.T, t);
  r.w = cc.x;
  float u = fract(r.w);
  r.v = u > 0.5 ? u - 1.0 : u;
  float inside;
  vec4 sh = wv_shore(p.y, inside);
  r.ps = wv_seaScale(t - max(f.T, uWaveClockN.y));   // seaward of the field, the edge's (wv_crestCountAt)
  float surfK = inside * wv_shoreTaper(p.y) * sqrt(sh.z * uWaveTide.z) * r.ps;
  float tide = uWaveTide.x;
  r.level = wv_level(sh, inside, p.y, f.g, f.T, t);
  r.h = r.level - f.g;
  float gl = max(length(f.gT), 1e-5);
  r.k = f.gT / gl;
  r.L = 1.0 / (gl * cc.y);   // crest spacing here (m)
  r.eta = 0.0; r.grad = vec2(0.0); r.H = 0.0; r.b = 0.0; r.surf = 0.0;
  r.delta = 0.5; r.brk = 0.0; r.fresh = 0.0; r.collapse = 0.0; r.top = 0.0; r.sharp = 1.0; r.plunge = 0.0; r.passed = 0.0; r.Hw = 0.0;
  if (r.h <= 0.0) return r;
  float hh = max(r.h, 0.01);
  vec2 cd = wv_crestAtDepth(f.KL0, f.KL1, f.BL0, f.BL1, wv_crestH0(f.Q, r.w), f.g, r.level, r.ps);
  r.H = cd.x;
  float beta = cd.y;
  float b = r.H / (WV_GAMMA_B * hh);
  float rs = r.H / (WV_GAMMA_S * hh);
  vec4 mw0, mw1;
  wv_levelW(WV_H0_MEAN * uWaveTide.z, mw0, mw1);
  r.surf = clamp(1.0 - (dot(f.KL0, mw0) + dot(f.KL1, mw1)) / max(f.K, 1e-3), 0.0, 1.0);
  float wt = smoothstep(0.3, 0.5, abs(r.v));
  float Sc = f.S, Hc = r.H;   // mean bed slope to the shore and height at the crest
  float betaHere = beta;      // the broken flag here, without sections
  if (wt < 1.0 && (b > 0.3 || beta > 0.02)) {
    // The crest's breaking state at its own place (pass 0), and where it
    // was wv_breakDelay s ago (pass 1). On the front face that is the crest
    // now; behind it, the crest as it passed this point, so the whitewater
    // it leaves starts where it broke and widens as the break peels along
    // it (a wedge from the peak), instead of the whole trail behind a
    // section turning white the moment its crest breaks. The delay only moves the onset of
    // breaking: a late section takes the delayed state only while it is
    // less broken than its own (an early one only while it is more), so
    // where the crest re-forms, and once its bore is established, every
    // section reads the same state. (Delaying the whole state shifted every
    // zone of the surf, each re-forming and breaking line, by a different
    // distance per section, and their edges showed as ruled stripes.)
    float mc = floor(r.w + 0.5);
    vec4 rc = wv_crestRaw(mc);   // its height (times E below) and surf beat
    rc.y *= uWaveTide.z;
    float dly = wv_breakDelay(f.Q, mc, hh, wv_plunge(f.S, r.H, r.ps));
    vec4 st = vec4(0.0); vec2 sh = vec2(0.0);   // (b, rs, beta, S), (H, h)
    for (int i = 0; i < 2; i++) {
      vec2 pc = p + r.k * (min(r.v, 0.0) * r.L - (i == 0 ? 0.0 : dly) / gl);
      WvField fc = wv_field(pc);
      float zc = tide + surfK * wv_surfWeight(tide - fc.g) * (WV_SETUP + WV_BEAT * rc.w);
      float hc = max(zc - fc.g, 0.01);
      vec2 cdc = wv_crestAtDepth(fc.KL0, fc.KL1, fc.BL0, fc.BL1, rc.y * wv_alongCrest(fc.Q, mc), fc.g, zc, r.ps);
      vec4 s4 = vec4(cdc.x / (WV_GAMMA_B * hc), cdc.x / (WV_GAMMA_S * hc), cdc.y, fc.S);
      if (i == 0) {
        st = s4; sh = vec2(cdc.x, hc);
        if (abs(dly) < 0.01) break;
      } else {
        float use = smoothstep(0.0, WV_SEC_HAND, sign(dly) * (st.z - s4.z));
        st = mix(st, s4, use); sh = mix(sh, vec2(cdc.x, hc), use);
      }
    }
    b = mix(st.x, b, wt);
    rs = mix(st.y, rs, wt);
    beta = mix(st.z, beta, wt);
    Sc = mix(st.w, Sc, wt);
    Hc = mix(sh.x, Hc, wt);
  }
  r.b = b;
  float shallow = smoothstep(0.2, 0.03, hh / r.L);
  r.brk = smoothstep(0.3, 0.7, beta);
  r.fresh = r.brk * smoothstep(1.3, 1.8, rs);
  r.collapse = r.brk * (1.0 - r.fresh);
  float pre = smoothstep(0.55, 1.0, b) * (1.0 - r.brk);
  // Spilling breakers: a moderately steep front carrying the roller.
  r.delta = mix(0.5 - 0.1 * shallow - 0.3 * pre * pre, mix(0.12, 0.18, r.collapse), r.brk);
  float sharp = mix(1.0 + 1.0 * shallow + 1.3 * pre * pre, mix(1.9, 1.5, r.collapse), r.brk);
  // Plunging: the front face stands up as the crest breaks, while its
  // broken flag is switching on (0.25-0.72, the crest's first metre or two
  // of travel after the break) and it is still at the breaking limit (b >
  // 0.8; a bore further in has relaxed to ~0.6, and near the waterline,
  // where b rises again, its flag is past 0.85). It collapses into the
  // roller as the lip (breakers.js's sheet) lands.
  r.plunge = wv_plunge(Sc, Hc, r.ps) * smoothstep(0.25, 0.45, beta) * (1.0 - smoothstep(0.55, 0.72, beta)) * smoothstep(0.75, 0.9, b);
  r.delta = mix(r.delta, max(min(r.delta, WV_PLUNGE_FACE * r.H / r.L), 0.008), r.plunge);
  // It stays glassy until the lip lands: the whitewater (the roller and its
  // foam) starts as the plunge ends.
  float glassy = 1.0 - r.plunge;
  r.brk *= glassy; r.fresh *= glassy; r.collapse *= glassy;
  // Ahead of this crest the water was last passed by the one before it:
  // its trail follows that crest's state here, not this crest's (which,
  // broken in sections, drew each section's footprint ahead of it). Past
  // half a wavelength behind a crest its state is the local one too.
  r.passed = r.v >= 0.0 ? r.brk : smoothstep(0.3, 0.7, betaHere);
  // Its height as it passed: behind a crest, the crest's own here; ahead of
  // one, the crest before it (floor of the count).
  r.Hw = r.v >= 0.0 ? Hc : wv_crestAtDepth(f.KL0, f.KL1, f.BL0, f.BL1, wv_crestH0(f.Q, floor(r.w)), f.g, r.level, r.ps).x;
  // A broken crest squashes flat as the water shallows: its front lengthens
  // and its profile rounds (its height already follows GAMMA_S h), so the
  // roller, which spans the front, thins and spreads.
  float squash = r.brk * (1.0 - smoothstep(WV_SQUASH.x, WV_SQUASH.y, hh));
  r.delta = mix(r.delta, max(r.delta, WV_SQUASH.z), squash);
  sharp = mix(sharp, 1.1, squash);
  r.sharp = sharp;
  vec2 s = wv_shape(u, r.delta, sharp);
  float mean = inversesqrt(WV_PI * (sharp + 0.25));
  r.top = s.x;
  r.eta = r.H * (s.x - mean);
  r.grad = -r.H * s.y * f.gT * cc.y;
  return r;
}
#endif
`});import*as gs from"./vendor/three-0.187.0/three.module.js";var Fc,up,Ja,Ro,zr,rl,fp,pp,mp,vp,xs=ve(()=>{_o();Fc=`
precision highp float;
precision highp int;
precision highp sampler2D;
`,up=new gs.DataTexture(new Float32Array(4),1,1,gs.RGBAFormat,gs.FloatType);up.needsUpdate=!0;Ja={uRippleTex:{value:up},uRippleTile:{value:new gs.Vector4(0,0,1,0)},uRippleFlow:{value:1}},Ro=`
#ifndef BEACH_RIPPLE_SAMPLE
#define BEACH_RIPPLE_SAMPLE
uniform sampler2D uRippleTex;   // h (m), dh/dx, dh/dz, water; mipmapped
uniform vec4 uRippleTile;       // corner x, z (m), size (m), weight

// The tile follows the camera, centred on it, so a round fade about its
// centre (from 0.3 to 0.45 of its edge, 11-16 m at high quality) keeps the
// simulated ripples' edge out of sight: a square fade showed the tile's
// straight edges across the water, and they swept with the camera.
float rp_tileFade(vec2 uv) {
  return 1.0 - smoothstep(0.3, 0.45, length(uv - 0.5));
}

// Weight of the simulated ripples at p for footprint dpx, dpy (0..1).
float rippleWeight(vec2 p, vec2 dpx, vec2 dpy) {
  if (uRippleTile.w <= 0.0) return 0.0;
  vec2 uv = (p - uRippleTile.xy) / uRippleTile.z;
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return 0.0;
  float fp = sqrt(length(dpx) * length(dpy));
  return uRippleTile.w * rp_tileFade(uv) * (1.0 - smoothstep(0.08, 0.35, fp));
}

vec3 rippleSample(vec2 p, vec2 dpx, vec2 dpy) {
  float w = rippleWeight(p, dpx, dpy);
  if (w <= 0.0) return vec3(0.0);
  vec2 uv = (p - uRippleTile.xy) / uRippleTile.z;
  return textureGrad(uRippleTex, uv, dpx / uRippleTile.z, dpy / uRippleTile.z).xyz * w;
}

float rippleHeightLod(vec2 p, float spacing) {
  if (uRippleTile.w <= 0.0) return 0.0;
  vec2 uv = (p - uRippleTile.xy) / uRippleTile.z;
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return 0.0;
  float texel = uRippleTile.z / float(textureSize(uRippleTex, 0).x);
  return textureLod(uRippleTex, uv, log2(max(spacing / texel, 1.0))).x * uRippleTile.w * rp_tileFade(uv);
}
#endif
`,zr=`
#ifndef BEACH_RIPPLE_FLOW
#define BEACH_RIPPLE_FLOW
uniform float uRippleFlow;   // 0: flow-advected ripple detail off
// Landward unit normal of the waterline at along-shore s (= z).
vec2 rp_shoreNormal(float s) {
  float inside;
  float dxs = (wv_shore(s + 2.0, inside).w - wv_shore(s - 2.0, inside).w) * 0.25;
  return normalize(vec2(1.0, -dxs));
}

// Swash film: velocity from the swash edge kinematics. In the uprush the
// sheet moves with its edge (d zeta / d tau over the beach slope), fastest
// as the bore arrives; in the backwash gravity drains it seaward, faster the
// further it has fallen. Turbulence: the bore tongue, roughest at its front,
// then the backwash.
vec3 rp_filmFlow(vec2 p, WvFilm fm, float g, vec2 gradG) {
  if (fm.on < 0.5) return vec3(0.0);
  vec2 n = rp_shoreNormal(p.y);
  float slope = clamp(dot(gradG, n), 0.015, 0.3);
  float drain = smoothstep(fm.tUp, fm.tUp + 0.8, fm.tau);
  float x = clamp(1.0 - fm.tau / fm.tUp, 0.0, 1.0);
  float up = min(2.0 * fm.rise * x / (fm.tUp * slope), 4.0) * step(0.0, fm.tau);
  float back = min(0.55 * sqrt(2.0 * WV_G * max(fm.R - g, 0.0)), 2.2);
  float u = mix(up, -back, drain);
  float e = max(fm.zeta - g, 0.0);
  float bore = x * x * (0.45 + 0.55 * exp(-e / 0.03));
  float turb = clamp(max(bore, 0.3 * drain * back / 2.2), 0.0, 1.0);
  return vec3(n * u, turb);
}

// Sea: depth-averaged shallow-water velocity u = eta c / h along the
// propagation direction (orbital motion; strongly shoreward under a bore),
// and turbulence from the roller and the broken crest's wake.
vec3 rp_seaFlow(WvWave w, float roller) {
  if (w.h <= 0.0) return vec3(0.0);
  float h = max(w.h, 0.15);
  float u = clamp(w.eta * sqrt(WV_G / h), -3.0, 3.0);
  float age = (w.v >= 0.0 ? w.v : w.v + 1.0) * uWaveDir.w * w.ps;
  float turb = clamp(roller + 0.5 * w.passed * exp(-age / 1.5) + 0.04 * w.surf, 0.0, 1.0);
  return vec3(w.k * u, turb);
}
#endif
`,rl=`
const float RP_FLOW_T = 0.9;
WvShort rp_blend(WvShort a, WvShort b, float wa, float wb) {
  float nrm = inversesqrt(wa * wa + wb * wb);
  WvShort r;
  r.h = (wa * a.h + wb * b.h) * nrm;
  r.slope = (wa * a.slope + wb * b.slope) * nrm;
  r.cov = (wa * a.cov + wb * b.cov) / (wa + wb);
  r.kCut = min(a.kCut, b.kCut);
  return r;
}
// In slack water the ripples are the plain field. The advected copies carry
// offsets, so they are a different pattern: cross-fade into them between
// 0.01 and 0.1 m/s, or every line where the flow crosses zero (the swell's
// mean-level crossings, travelling shoreward with each wave) shows a seam.
WvShort rp_flowRipples(vec2 p, float t, float atten, vec2 dx, vec2 dy, vec2 vel) {
  float sv = length(vel);
  if (sv < 0.01) return wv_short(p, t, atten, dx, dy);
  float wa = smoothstep(0.01, 0.1, sv);
  float ph = t / RP_FLOW_T;
  float c0 = floor(ph), c1 = floor(ph + 0.5);
  float f0 = ph - c0, f1 = ph + 0.5 - c1;
  float w0 = 1.0 - abs(2.0 * f0 - 1.0), w1 = 1.0 - w0;
  vec2 o0 = vec2(fract(c0 * 0.618), fract(c0 * 0.382)) * 9.0;
  vec2 o1 = vec2(fract(c1 * 0.618), fract(c1 * 0.382)) * 9.0 + 4.5;
  WvShort moved = rp_blend(wv_short(p - vel * (f0 * RP_FLOW_T) + o0, t, atten, dx, dy),
                           wv_short(p - vel * (f1 * RP_FLOW_T) + o1, t, atten, dx, dy), w0, w1);
  if (wa >= 1.0) return moved;
  return rp_blend(wv_short(p, t, atten, dx, dy), moved, 1.0 - wa, wa);
}
`,fp=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,pp=a=>Fc+a+`
uniform vec4 uRpTile;     // corner x, z (m), size (m), texel (m)
uniform float uRpSpacing; // the ocean grid's spacing near the camera (m)
varying vec2 vUv;
layout(location = 0) out vec4 oA;   // water margin d (m; > 0 wet), velocity x, z (m/s), turbulence
layout(location = 1) out vec4 oB;   // water surface y, foam, fresh sheen, collision

void main() {
  vec2 p = uRpTile.xy + vUv * uRpTile.z;
  float t = uWaveTime;
  WvField f = wv_field(p);
  float g = f.g;
  WvWave w = wv_wave(f, p, t);
  WvFilm fm = wv_film(p, g, t);
  float seaY = w.h > 0.0 ? w.level + w.eta : -1e3;
  float seaD = w.h > 0.0 ? seaY - g : -1.0;
  float filmE = fm.on > 0.5 ? fm.zeta - g : -1.0;
  float d = max(seaD, filmE);
  bool film = fm.on > 0.5 && g + fm.thick >= seaY;
  vec2 e = vec2(0.5, 0.0);
  vec2 gradG = vec2(wv_ground(p + e.xy) - wv_ground(p - e.xy), wv_ground(p + e.yx) - wv_ground(p - e.yx));
  float roller = wv_roller(w);
  vec3 fl = film ? rp_filmFlow(p, fm, g, gradG) : rp_seaFlow(w, roller);

  // Foam that bubbles pop out of: on the swash film the beach's lace (the
  // ocean's, as much as the bores bring: uWaveTide.w) and the foam it
  // strands; in the sea the broken crests' (wv_seaFoam: the air they entrain).
  float foam;
  float patchy = vnoise3(vec3(p * 0.12, t * 0.02 + 7.0));
  if (film) {
    foam = max(min((0.3 + 0.4 * patchy) * exp(-max(fm.tau - fm.tUp, 0.0) / 4.0) * uWaveTide.w, 1.0) * step(0.0, filmE), fm.strand);
  } else {
    float P = uWaveDir.w * w.ps;
    float age = (w.v >= 0.0 ? w.v : w.v + 1.0) * P;
    foam = wv_seaFoam(f, w, p, roller, age, 1.0, patchy * patchy / 0.29);
  }

  // Water the backwash leaves in the surface just behind its edge.
  float sheen = 0.0;
  if (fm.on > 0.5 && fm.tau > fm.tUp && filmE < 0.0 && g < fm.R)
    sheen = exp(-max(fm.tau - fm.uncover, 0.0) / 1.2);

  // Collision: the new bore running up into the previous crest's backwash,
  // at its front, while that backwash is still draining.
  float collide = 0.0;
  if (fm.on > 0.5 && fm.tau < fm.tUp)
    collide = smoothstep(fm.durPrev + 1.5, fm.durPrev - 0.5, fm.tauPrev) * (1.0 - smoothstep(0.0, 0.6 * fm.tUp, fm.tau))
            * exp(-abs(filmE) / 0.05);
  // The surface as the ocean mesh draws it (the underwater view's waterline
  // and water depth); where dry, 2 cm under the ground or the mean level,
  // whichever is lower (behind the beach the wave model's ground is a
  // placeholder metres above the real bluff).
  WvSurface sf = wv_surface(p, t, uRpSpacing, f, w, fm);
  float surfY = sf.wet > 0.5 ? sf.y : min(g, w.level) - 0.02;
  // The roller and the bore's wake are mostly under foam: stir them less.
  oA = vec4(d, fl.xy, film ? fl.z : 0.15 * fl.z);
  oB = vec4(surfY, foam, sheen, collide);
}
`,mp=Fc+Dt+`
uniform sampler2D uState;
uniform sampler2D uEnvA;
uniform sampler2D uEnvB;
uniform vec4 uRpTile;     // corner x, z (m), size (m), texel (m)
uniform vec4 uRpStep;     // dt (s), t (s), tile shift since the last step (texels, x, z)
uniform vec4 uRpGain;     // source gains: turbulence, swash front, collision, cat's-paws
uniform vec4 uRpParams;   // dispersion kappa (m^4/s^2), pop depth (m), -, restoring omega^2 (1/s^2)
uniform vec4 uRpBody;     // a wading or swimming viewer: x, z (m), radius (m), stirring gain (m/s^2)
uniform vec4 uRpSteps[4]; // footfalls this step: x, z (m), -, dip depth (m; 0 = none)
varying vec2 vUv;
layout(location = 0) out vec4 oS;

void main() {
  float dt = uRpStep.x, t = uRpStep.y, dx = uRpTile.w;
  vec2 texel = 1.0 / vec2(textureSize(uState, 0));
  vec2 p = uRpTile.xy + vUv * uRpTile.z;
  vec4 A = texture(uEnvA, vUv), B = texture(uEnvB, vUv);
  float d = A.x;
  float wet = smoothstep(-0.001, 0.004, d);
  float medium = max(wet, 0.8 * B.z);
  if (medium < 0.01) { oS = vec4(0.0); return; }

  vec2 vel = A.yz;
  // The field is not carried by the flow: per-step resampling would smear
  // the short crests away along it. The ripple normals the ocean shader
  // advects (rp_flowRipples) carry the transport; the sources here ride the
  // moving front and bore.
  vec2 uv = vUv + uRpStep.zw * texel;
  vec2 ex = vec2(texel.x, 0.0), ey = vec2(0.0, texel.y);
  vec2 S = texture(uState, uv).rg;
  if (dt <= 0.0) { oS = vec4(S, 0.0, 0.0); return; }   // carry only (tile moved)
  float h = S.r, hp = S.g;
  float a1 = texture(uState, uv + ex).r + texture(uState, uv - ex).r + texture(uState, uv + ey).r + texture(uState, uv - ey).r;
  float a2 = texture(uState, uv + ex + ey).r + texture(uState, uv - ex + ey).r + texture(uState, uv + ex - ey).r + texture(uState, uv - ex - ey).r;
  float a3 = texture(uState, uv + 2.0 * ex).r + texture(uState, uv - 2.0 * ex).r + texture(uState, uv + 2.0 * ey).r + texture(uState, uv - 2.0 * ey).r;
  float lap = (4.0 * a1 + a2 - 20.0 * h) / (6.0 * dx * dx);
  float bih = (20.0 * h - 8.0 * a1 + 2.0 * a2 + a3) / (dx * dx * dx * dx);

  // One speed, 0.37 m/s: near the phase speed of 5-10 cm capillary-gravity
  // ripples, and the shallow-water speed of a 1.4 cm film (the swash film is
  // mostly 1-7 cm). Slowing waves down in the thin edge would pile them up
  // against the dry sand; the damping below absorbs them there instead.
  const float c2 = 0.14;
  // Damping: ripples last ~1-2 s on open water; they are absorbed where the
  // film thins to dry sand (over the last centimetre of elevation, so a
  // steep face, where that band is narrow, reflects instead), in the sheen,
  // and in a sponge along the tile border.
  vec2 bd = min(vUv, 1.0 - vUv) * uRpTile.z;
  float border = 1.0 - smoothstep(0.0, 1.5, min(bd.x, bd.y));
  float gamma = 0.9 + 14.0 * wet * (1.0 - smoothstep(0.0, 0.012, d)) + 6.0 * (1.0 - wet) + 14.0 * border;

  // Sources.
  float turb = A.w, foam = B.y, collide = B.w;
  float spd = length(vel);
  // Band-limited noise (~5-10 cm), decorrelating faster where the water
  // moves fast so the sources do not paint streaks along the flow.
  float n1 = vnoise3(vec3(p * 18.0, t * (7.0 + 12.0 * spd))) - 0.5;
  // Turbulent water (bore tongue, roller, backwash) stirs the surface.
  float F = uRpGain.x * turb * n1;
  // Wavelets shed along the moving swash front (and the bore's edge).
  float front = exp(-(d * d) / (0.006 * 0.006)) * smoothstep(0.15, 1.0, spd);
  F += uRpGain.y * front * n1;
  // Collision of uprush and backwash: short crests in two families crossing
  // at +-50 degrees to the flow (noise stretched along each family's crests,
  // so the criss-cross stays irregular).
  if (collide > 0.01) {
    vec2 nd = spd > 0.05 ? vel / spd : vec2(1.0, 0.0);
    vec2 a1 = vec2(0.64 * nd.x - 0.77 * nd.y, 0.77 * nd.x + 0.64 * nd.y);
    vec2 a2 = vec2(0.64 * nd.x + 0.77 * nd.y, -0.77 * nd.x + 0.64 * nd.y);
    vec2 q1 = vec2(dot(p, a1), dot(p, vec2(-a1.y, a1.x))), q2 = vec2(dot(p, a2), dot(p, vec2(-a2.y, a2.x)));
    float cr = vnoise3(vec3(q1 * vec2(28.0, 5.0), t * 6.0)) + vnoise3(vec3(q2 * vec2(28.0, 5.0), t * 6.0 + 7.0)) - 1.0;
    F += uRpGain.z * collide * cr;
  }
  // Wind cat's-paws: occasional gust patches a few metres across running
  // downwind (toward azimuth 65 deg) and roughening the water they cross.
  float gust = smoothstep(0.62, 0.86, vnoise3(vec3((p - vec2(0.9063, -0.4226) * 2.5 * t) / 3.5, t * 0.04)));
  if (gust > 0.0) F += uRpGain.w * gust * wet * (vnoise3(vec3(p * 25.0, t * 11.0)) - 0.5);
  // The viewer's body where it cuts the surface: a ring it stirs as it moves.
  if (uRpBody.w > 0.0) {
    float rb = length(p - uRpBody.xy) - uRpBody.z;
    F += uRpBody.w * exp(-rb * rb / (0.06 * 0.06)) * n1;
  }

  // The restoring term (a ~1 Hz oscillator, negligible at ripple scales)
  // keeps the sources' local mean from lifting whole patches of water.
  // Sources act in the water only; the sheen just carries ripples in and
  // absorbs them.
  float hn = h + (h - hp) * (1.0 - gamma * dt) + dt * dt * (c2 * lap - uRpParams.x * bih - uRpParams.w * h + wet * F);

  // Bubble pops in the foam: a tiny crater whose ring spreads. One chance
  // per 30 cm cell every 0.5 s, more likely in denser foam.
  if (foam > 0.02 && uRpParams.y > 0.0) {
    ivec2 ci = ivec2(floor(p / 0.3));
    float ph = hash3i(ivec3(ci, 71));
    float slot = floor(t / 0.5 + ph);
    int si = int(mod(slot, 65536.0)) * 4;
    if (hash3i(ivec3(ci, si + 5)) < 0.45 * foam) {
      float tp = (slot + hash3i(ivec3(ci, si + 6)) - ph) * 0.5;
      if (tp <= t && tp > t - dt) {
        vec2 pp = (vec2(ci) + 0.2 + 0.6 * vec2(hash3i(ivec3(ci, si + 7)), hash3i(ivec3(ci, si + 8)))) * 0.3;
        vec2 q = p - pp;
        hn -= uRpParams.y * exp(-dot(q, q) / (0.03 * 0.03));
      }
    }
  }
  // Footfalls: the foot pushes the water aside over a heel's width, and the
  // dip it leaves rings outward (in the water only).
  for (int i = 0; i < 4; i++) {
    vec4 fs = uRpSteps[i];
    if (fs.w > 0.0) { vec2 q = p - fs.xy; hn -= wet * fs.w * exp(-dot(q, q) / (0.07 * 0.07)); }
  }
  hn = clamp(hn * smoothstep(0.01, 0.25, medium), -0.02, 0.02);
  oS = vec4(hn, h, 0.0, 0.0);
}
`,vp=Fc+`
uniform sampler2D uState;
uniform sampler2D uEnvA;
uniform vec4 uRpTile;
varying vec2 vUv;
layout(location = 0) out vec4 oO;

void main() {
  ivec2 ij = ivec2(gl_FragCoord.xy);
  ivec2 n = textureSize(uState, 0) - 1;
  float h = texelFetch(uState, ij, 0).r;
  float hx1 = texelFetch(uState, min(ij + ivec2(1, 0), n), 0).r, hx0 = texelFetch(uState, max(ij - ivec2(1, 0), ivec2(0)), 0).r;
  float hz1 = texelFetch(uState, min(ij + ivec2(0, 1), n), 0).r, hz0 = texelFetch(uState, max(ij - ivec2(0, 1), ivec2(0)), 0).r;
  float wet = smoothstep(-0.001, 0.004, texture(uEnvA, vUv).x);
  oO = vec4(h, vec2(hx1 - hx0, hz1 - hz0) / (2.0 * uRpTile.w), wet);
}
`});import*as La from"./vendor/three-0.187.0/three.module.js";function Vo(a){let e=a.gpu();Ht.uWaveTableBase.value.copy(e.uniforms.uWaveTableBase.value),Ht.uWaveTableWidth.value.copy(e.uniforms.uWaveTableWidth.value),Ht.uWaveShoreGrid.value.copy(e.shoreGrid),Ht.uWaveShoreLevels.value.copy(e.shoreLevels),Ht.uWaveSeaGrid.value.copy(e.seaGrid),Ht.uWaveReady.value=1}function il(a,e){Ht.uWaveTide.value.set(a.tide(e),a.seepLevel(e),a.sea.energy??1,a.beachFoamSupply()),Ht.uWaveFoamCarry.value.set(a.carriedFoam());let t=No();Ht.uWaveFoamWater.value.set(t.yield,t.life,t.persist,0),a.tickSea(e);let o=a.sea.clock;if(gp!==o||xp!==o.v){let s=Ht.uWaveClock.value;for(let r=0;r<o.n;r++)s[r].fromArray(o.data,4*r);Ht.uWaveClockN.value.set(o.n,Number.isFinite(o.lo)?o.lo:-1e9),gp=o,xp=o.v}}function wp(a,e=Tr()){Vo(e);let t=a.attributes.position,o=t.count,s=new Float32Array(o).fill(-1),[r,n]=Do;for(let i=0;i<o;i++){let l=t.getX(i),c=t.getY(i),h=t.getZ(i);if(h<r-15||h>n+15||c<-8||c>8)continue;let d=e.shoreAt(h)[3];Math.abs(l-d)>150||(s[i]=e.shoreTime(h))}a.setAttribute("aShoreT",new La.BufferAttribute(s,1))}var qn,nl,Ht,gp,xp,qo=ve(()=>{Lt();_t();Ns();hs();_r();br();xs();po();qn=Lc+`
#ifndef BEACH_SWASH
#define BEACH_SWASH
uniform float uWaveReady;

float sandWetness(vec3 worldPos, float shoreT) {
  float y = worldPos.y;
  float tide = uWaveTide.x;
  if (y < tide - 1.0) return 1.0;
  float inside = 0.0;
  vec4 sh = vec4(0.0);
  if (uWaveReady > 0.5 && shoreT > -0.5) sh = wv_shore(worldPos.z, inside);
  if (inside < 0.5) return y < tide - 0.1 ? 1.0 : 0.0;
  if (y > tide + 3.0) return 0.0;
  vec2 beat = wv_beat(uWaveTime - sh.x);
  float ps = wv_seaScale(uWaveTime - sh.x);
  float level = wv_shoreLevel(sh.z, beat.x, ps);
  // Where the ocean draws its sea, the sand is under it: below the sea's
  // mean level here (wv_level, with the surf beat as it arrives at this
  // height) less the edge lobes and the depth over which the ocean fades
  // its water in (a crest's trough there stays above the ground, its
  // height at most ~0.8 of the depth), the water over it draws the
  // reflection, not the sand. (Left at the swash's own wetness, every
  // finished swash uncovered a band of mirror there, seen through the
  // shallow sea: its edge, where that crest's swash had just ended, swept
  // along the beach with the peel. With the cut at the backwash low, the
  // band between that low and the mean level kept its gloss under
  // knee-deep water, a straight-edged pale patch, and toward the sun the
  // sand's glint showed through the sea, tinted lime by the water column.)
  float sea = wv_level(sh, inside, worldPos.z, y, wv_shoreAtLevel(worldPos.z, y).x, uWaveTime);
  if (y < sea - wv_seaLobe(wv_edgeLobes(worldPos.xz, uWaveTime), sea - y) - WV_EDGE_FADE) return 1.0;
  float since = uWaveTime - wv_shoreAtLevel(worldPos.z, level).x;
  float m = floor(wv_crestCount(since).x);
  float wet = 0.0, Rmax = -1e3;
  for (int k = 0; k < 4; k++) {
    WvSwash c = wv_crestSwash(sh, m - float(k));
    float tau = since - c.t;
    float R = wv_swashPeak(c);
    Rmax = max(Rmax, R);
    // Under a running swash (the previous one can outlast a short interval).
    if (k < 2 && tau < c.dur && y < wv_swashEdge(c, tau)) return 1.0;
    if (y >= R || tau < c.tUp) continue;   // never reached, or the edge is still rising below y
    float dry = max(tau - wv_swashUncover(c, y), 0.0);
    wet = max(wet, 0.45 * exp(-dry / 3.0) + 0.5 * exp(-dry / 150.0));
  }
  // The recent surges' reach and the seepage line leave the sand saturated.
  float Rsurge = wv_shoreLevel(sh.z, beat.y, ps) + WV_RUNUP_INC * sqrt(WV_HS * uWaveTide.z * sh.z * WV_L0) * ps;
  wet = max(wet, 0.42 * smoothstep(Rsurge + 0.02, Rsurge - 0.08, y));
  float Rseep = uWaveTide.y + sqrt(sh.z * uWaveTide.z) * ps * WV_SETUP;
  wet = max(wet, 0.38 * smoothstep(Rseep + 0.05, Rseep - 0.3, y));
  // Capillary fringe: damp sand just above the recent run-up.
  float Rtop = max(Rmax, Rsurge);
  wet = max(wet, 0.45 * smoothstep(Rtop + 0.4, Rtop - 0.02, y));
  // The lowest part of the face is always saturated.
  wet = max(wet, 0.9 * smoothstep(level + 0.08, level - 0.06, y));
  return wet;
}

// Elevation as the swash edges see it: run-up and backwash lines are not
// straight contours (lobes, cusps), so the wipe and uncover tests use a
// wobbled elevation (up to ~3 cm over 1-8 m along the beach).
float wv_edgeY(vec3 p) {
  return p.y + 0.035 * (vnoise3(vec3(p.xz * 0.13, 2.5)) - 0.5) + 0.02 * (vnoise3(vec3(p.xz * 0.5, 6.5)) - 0.5);
}

// Foam on the beach face at worldPos: (coverage, freshness, density, lift).
// Stranded foam on the sand; with withFilm, also the foam the draining film
// is about to strand (lift = film thickness it floats on). fw: footprint (m),
// 0 for full detail (vertex shaders).
vec4 wv_foamAt(vec3 worldPos, float shoreT, float fw, bool withFilm) {
  float y = worldPos.y;
  float ye = wv_edgeY(worldPos);
  float tide = uWaveTide.x;
  if (uWaveReady < 0.5 || shoreT < -0.5 || y < tide - 1.0 || y > tide + 2.2) return vec4(0.0);
  float inside;
  vec4 sh = wv_shore(worldPos.z, inside);
  if (inside < 0.5) return vec4(0.0);
  // Landward shore normal, for the slight creep downslope as the film drains.
  float dxs = (wv_shore(worldPos.z + 2.0, inside).w - wv_shore(worldPos.z - 2.0, inside).w) * 0.25;
  vec2 nrm = normalize(vec2(1.0, -dxs));
  float since = wv_shoreSince(sh, worldPos.z, uWaveTime);
  float m = floor(wv_crestCount(since).x);
  float reach = -1e3;     // highest elevation a more recent swash has reached
  vec4 res = vec4(0.0);
  for (int k = 0; k < WV_STRAND_CRESTS_MAX; k++) {
    float mk = m - float(k);
    WvSwash c = wv_crestSwash(sh, mk);
    float tau = since - c.t;
    if (k >= WV_STRAND_CRESTS && (uWaveFoamWater.z <= 1.0 || tau - c.tUp > WV_STRAND_LIFE_MAX * uWaveFoamWater.z)) break;   // no older foam is left
    float R = wv_swashPeak(c);
    float edge = wv_swashEdge(c, tau);
    if (k < 2 && tau < c.dur && y < edge) {
      // Under the swash film: only the foam its backwash is stranding.
      if (!withFilm || tau < c.tUp) return vec4(0.0);
      float dens = wv_strandDensity(wv_strandParams(worldPos.z, mk, c.H0), R, y, worldPos.xz, mk) * smoothstep(c.tUp, c.tUp + 1.5, tau);
      return vec4(wv_bubbleLace(worldPos.xz, dens, fw), 1.0, dens, wv_filmThick(edge - y, tau, vec2(c.tUp, c.dur)));
    }
    if (ye < R && ye >= reach) {
      float dry = tau - wv_swashUncover(c, ye);
      if (dry > 0.0) {
        vec3 sp = wv_strandParams(worldPos.z, mk, c.H0);
        float age = dry / sp.y;
        float d0 = wv_strandDensity(sp, R, y, worldPos.xz, mk);
        if (d0 > 0.002 && age < 1.0) {
          float dens = d0 * (1.0 - smoothstep(0.0, 1.0, age));
          float cv = wv_bubbleLace(worldPos.xz + nrm * min(0.004 * dry, 0.15), dens, fw);
          if (cv > res.x) res = vec4(cv, 1.0 - age, dens, 0.0);
        }
      }
    }
    reach = max(reach, tau < c.tUp ? edge : R);
  }
  return res;
}

// A shed bubble with coverage threshold theta at worldPos: born when the
// stranded lace there thins below theta (holes opening, trailing edges), so
// its birth time follows from the dissolve curve. Returns seconds since
// birth (< 0: not born, or no foam to shed from here).
float wv_shedAge(vec3 worldPos, float shoreT, float theta) {
  float y = worldPos.y;
  float ye = wv_edgeY(worldPos);
  float tide = uWaveTide.x;
  if (uWaveReady < 0.5 || shoreT < -0.5 || y < tide - 1.0 || y > tide + 2.2) return -1.0;
  float inside;
  vec4 sh = wv_shore(worldPos.z, inside);
  if (inside < 0.5) return -1.0;
  float dxs = (wv_shore(worldPos.z + 2.0, inside).w - wv_shore(worldPos.z - 2.0, inside).w) * 0.25;
  vec2 nrm = normalize(vec2(1.0, -dxs));
  float since = wv_shoreSince(sh, worldPos.z, uWaveTime);
  float m = floor(wv_crestCount(since).x);
  float reach = -1e3, best = -1.0, bestD = 0.0;
  for (int k = 0; k < WV_STRAND_CRESTS_MAX; k++) {
    float mk = m - float(k);
    WvSwash c = wv_crestSwash(sh, mk);
    float tau = since - c.t;
    if (k >= WV_STRAND_CRESTS && (uWaveFoamWater.z <= 1.0 || tau - c.tUp > WV_STRAND_LIFE_MAX * uWaveFoamWater.z)) break;   // no older foam is left
    float R = wv_swashPeak(c);
    float edge = wv_swashEdge(c, tau);
    if (k < 2 && tau < c.dur && y < edge) return -1.0;
    if (ye < R && ye >= reach) {
      float dry = tau - wv_swashUncover(c, ye);
      if (dry > 0.0) {
        vec3 sp = wv_strandParams(worldPos.z, mk, c.H0);
        float d0 = wv_strandDensity(sp, R, y, worldPos.xz, mk);
        if (d0 > 0.05 && d0 > bestD) {
          // Density at which coverage crosses theta (inverse of wv_bubbleLace),
          // then the age at which it falls to it.
          float soft = wv_laceSoft(0.0);
          float pat = wv_lacePat(worldPos.xz + nrm * min(0.004 * dry, 0.15));
          float dc = (1.0 - pat + 2.0 * soft * wv_invSmooth(theta)) / (1.0 + 2.0 * soft);
          if (dc < d0) {
            float ageC = dc <= 0.0 ? 1.0 : wv_invSmooth(1.0 - dc / d0);
            best = dry - ageC * sp.y;
            bestD = d0;
          }
        }
      }
    }
    reach = max(reach, tau < c.tUp ? edge : R);
  }
  return best;
}

#ifndef WV_VERTEX
vec2 strandedFoam(vec3 worldPos, float shoreT) {
  vec2 dpx = dFdx(worldPos.xz), dpy = dFdy(worldPos.xz);
  return wv_foamAt(worldPos, shoreT, sqrt(length(dpx) * length(dpy)), false).xy;
}
#endif

// Height (m, 0-0.03) of the stranded foam above the sand, matching the lace
// of strandedFoam (at full detail). Vertex or fragment shader.
float strandedFoamHeight(vec3 worldPos, float shoreT) {
  vec4 f = wv_foamAt(worldPos, shoreT, 0.0, false);
  return 0.03 * f.x * (0.35 + 0.65 * f.z) * (0.4 + 0.6 * f.y);
}
#endif
`,nl=`#define WV_VERTEX
`+qn,Ht={uWaveTime:he.uTime,uDataAtlas:Bt.uniform,uWaveTableBase:{value:new La.Vector4},uWaveTableWidth:{value:new La.Vector4},uWaveShoreGrid:{value:new La.Vector3(0,1,1)},uWaveShoreLevels:{value:new La.Vector3(0,1,1)},uWaveSeaGrid:{value:new La.Vector4(1,1,1,1)},uWaveTide:{value:new La.Vector4(0,0,1,1)},uWaveClock:{value:Array.from({length:is},()=>new La.Vector4(0,0,1,1))},uWaveClockN:{value:new La.Vector2(1,-1e9)},uWaveFoamCarry:{value:new Float32Array(Ya)},uWaveFoamWater:{value:new La.Vector4(rt.YIELD,rt.LIFE,1,0)},uWaveReady:{value:0},...Ja};gp=null,xp=-1});function bp({cx:a,cz:e,bounds:t,nTheta:o,nR:s,s0:r,density:n}){let[i,l,c,h]=t,d=8192,u=new Float64Array(d+1);for(let b=0;b<d;b++){let y=(b+.5)/d*ll,C=qb(Math.cos(y),Math.sin(y));u[b+1]=u[b]+n(C)}let f=u[d];for(let b=0;b<=d;b++)u[b]/=f;let p=new Float64Array(o),m=0;for(let b=0;b<o;b++){let y=b/o;for(;m<d-1&&u[m+1]<y;)m++;let C=(y-u[m])/Math.max(1e-12,u[m+1]-u[m]);p[b]=(m+C)/d*ll}let g=new Float64Array(o),x=new Float64Array(o),v=new Float64Array(o),w=new Float64Array(o);for(let b=0;b<o;b++){let y=Math.cos(p[b]),C=Math.sin(p[b]);g[b]=y,x[b]=C;let R=1/0;y>1e-9?R=Math.min(R,(c-a)/y):y<-1e-9&&(R=Math.min(R,(i-a)/y)),C>1e-9?R=Math.min(R,(h-e)/C):C<-1e-9&&(R=Math.min(R,(l-e)/C)),v[b]=R;let E=Math.log(2*R/r)/s;for(let k=0;k<40;k++)E=Math.asinh(R*E/r)/s;w[b]=E}return{cx:a,cz:e,bounds:t,nTheta:o,nR:s,s0:r,phi:p,cos:g,sin:x,rmax:v,b:w,radius:(b,y)=>r/w[b]*Math.sinh(w[b]*y),cdf:u}}function qb(a,e){let t=Math.atan2(a,-e)*180/Math.PI;return t<0?t+360:t}function yp(a,e,t,o,s,r){let{cx:n,cz:i,nTheta:l,nR:c,s0:h,b:d,cdf:u}=a,f=c+1,p=u.length-1,[m,g,x,v]=t,w=(x-m)/o,S=(v-g)/s,b=p/ll,y=1/h;for(let C=0;C<s;C++){let R=g+(C+.5)*S-i,E=R*R;for(let k=0;k<o;k++){let B=m+(k+.5)*w-n,W=Math.sqrt(B*B+E),I=Math.atan2(R,B);I<0&&(I+=ll);let U=I*b,G=U>=p?p-1:U|0,X=(u[G]+(u[G+1]-u[G])*(U-G))*l,$=X|0,V=X-$;$>=l&&($-=l);let Q=$+1===l?0:$+1,K=d[$],le=d[Q],_=Math.asinh(W*K*y)/K,H=Math.asinh(W*le*y)/le;_>c&&(_=c),H>c&&(H=c);let F=_|0;F>c-1&&(F=c-1);let N=H|0;N>c-1&&(N=c-1);let A=$*f+F,P=Q*f+N,M=e[A]+(e[A+1]-e[A])*(_-F),T=e[P]+(e[P+1]-e[P])*(H-N);r(C*o+k,M+(T-M)*V)}}}var ll,Sp=ve(()=>{ll=Math.PI*2});function dl(a){let e=a.toward*Math.PI/180,t=a.kmh/3.6;return[t*Math.sin(e),-t*Math.cos(e)]}function Ep(){let a=zt,e=Math.sqrt((a.R_TOP-a.R_GROUND)*(a.R_TOP+a.R_GROUND));return`
#define PI 3.14159265358979
#define R_GROUND ${Xe(a.R_GROUND)}
#define R_TOP ${Xe(a.R_TOP)}
#define H_TOP_RHO ${Xe(e)}
#define RAY_SCA ${cl(a.RAY_SCA)}
#define RAY_H ${Xe(a.RAY_H)}
#define MIE_SCA ${Xe(a.MIE_SCA)}
#define MIE_EXT ${Xe(a.MIE_EXT)}
#define MIE_H ${Xe(a.MIE_H)}
#define MIE_G ${Xe(a.MIE_G)}
#define OZONE_ABS ${cl(a.OZONE_ABS)}
#define OZONE_C ${Xe(a.OZONE_C)}
#define OZONE_W ${Xe(a.OZONE_W)}
#define FOG_EXT ${cl(Pc())}
#define FOG_SCA ${cl(Pc().map(t=>t*a.FOG_ALBEDO))}
#define FOG_H ${Xe(a.FOG_H)}
#define FOG_W1 ${Xe(a.FOG_W1)}
#define FOG_ZI ${Xe(a.FOG_ZI)}
#define FOG_DZ ${Xe(a.FOG_DZ)}
#define FOG_G ${Xe(a.FOG_G)}
#define FOG_AUR_G ${Xe(a.FOG_AUR_G)}
#define FOG_AUR_W ${Xe(a.FOG_AUR_W)}
#define FOG_BACK_G ${Xe(a.FOG_BACK_G)}
#define FOG_BACK_W ${Xe(a.FOG_BACK_W)}
#define FOG_LAND ${Xe(a.FOG_LAND)}
#define SPRAY_EXT ${Xe(a.SPRAY_EXT)}
#define SPRAY_H ${Xe(a.SPRAY_H)}
#define GROUND_ALBEDO ${Xe(a.GROUND_ALBEDO)}
#define SUN_E ${Xe(a.SUN_ILLUMINANCE)}
#define SUN_RADIUS ${Xe(a.SUN_ANGULAR_RADIUS)}
#define CLOUD_EXT ${Xe(Je.EXT)}
#define CLOUD_ALBEDO ${Xe(Je.ALBEDO)}
#define CI_BASE ${Xe(Je.CI_BASE)}
#define CI_TOP ${Xe(Je.CI_TOP)}
#define CI_EXT ${Xe(Je.CI_EXT)}
#define CLOUD_EVOLVE_DETAIL ${Xe(Je.EVOLVE_DETAIL)}
#define SUN_EDGE_WANDER ${Xe(hl.wander)}
#define CLOUD_OUTLINE_SLIDE ${Xe(Je.BOIL/Je.EVOLVE)}
#define CLOUD_BREATH_AMP ${Xe(Je.BREATH_AMP)}
#define CLOUD_THIN ${Xe(Je.THIN)}
#define CLOUD_RAG_VAR ${Xe(Je.RAG_VAR)}
#define NUM_BANKS ${xo.length}
#define NUM_CIRRUS ${Os.length}
`}function Pc(){return[680,550,440].map(a=>zt.FOG_EXT*(550/a)**zt.FOG_ANGSTROM)}function $b(a){let e=zt;return e.FOG_W1*Math.exp(-a/e.FOG_H)+(1-e.FOG_W1)/(1+Math.exp(Math.min((a-e.FOG_ZI)/e.FOG_DZ,60)))}function jb(a,e){let t=zt,o=Math.exp(-a/t.RAY_H),s=Math.exp(-a/t.MIE_H),r=Math.max(0,1-Math.abs(a-t.OZONE_C)/t.OZONE_W),n=$b(a)*e,i=Pc();return[0,1,2].map(l=>t.RAY_SCA[l]*o+t.MIE_EXT*s+t.OZONE_ABS[l]*r+i[l]*n)}function Dc(a,e,t=1){let o=zt,s=o.R_GROUND+a,r=(s*e)**2-a*(2*o.R_GROUND+a);if(e<0&&r>=0)return[0,0,0];let n=(o.R_TOP-s)*(o.R_TOP+s)+(s*e)**2,i=-s*e+Math.sqrt(Math.max(0,n)),l=2e3,c=[0,0,0];for(let h=0;h<l;h++){let d=h/l,u=(h+1)/l,f=i*d*d,p=i*u*u,m=.5*(f+p),g=Math.sqrt(m*m+2*s*e*m+s*s)-o.R_GROUND,x=jb(g,t);for(let v=0;v<3;v++)c[v]+=x[v]*(p-f)}return c.map(h=>Math.exp(-h))}var zt,xo,hl,Ws,Je,Os,Xe,cl,$o=ve(()=>{Lt();zt={R_GROUND:636e4,R_TOP:646e4,RAY_SCA:[5802e-9,13558e-9,331e-7],RAY_H:8e3,MIE_SCA:12e-6,MIE_EXT:13e-6,MIE_H:1200,MIE_G:.76,OZONE_ABS:[16e-7,175e-8,3e-7],OZONE_C:25e3,OZONE_W:15e3,FOG_EXT:2e-4,FOG_ANGSTROM:.4,FOG_ALBEDO:.97,FOG_H:90,FOG_W1:.35,FOG_ZI:800,FOG_DZ:150,FOG_G:.75,FOG_AUR_G:.95,FOG_AUR_W:.18,FOG_BACK_G:-.5,FOG_BACK_W:.1,MORNING_HAZE:.5,FOG_LAND:.4,HAZE_WIND:.035,SPRAY_WIND:.08,WIND_LOADING_RANGE:[.6,2.5],SPRAY_EXT:6e-4,SPRAY_H:28,SHAFT_GAIN:4,GROUND_ALBEDO:.08,SUN_ILLUMINANCE:un,SUN_ANGULAR_RADIUS:.004654},xo=[{name:"sun",cx:-8034,cz:4137,len:3500,wid:4e3,angle:146,base:830,top:1050,coverage:.82,density:1,scale:1.2,seed:4,roll:236,stretch:3,rolls:1,flat:.85,ragged:.5,boil:1,sway:60,swayPeriod:1200,phase:.75},{name:"nw",type:"cumulus",cx:-18018,cz:-12628,len:9e3,wid:4e3,angle:215,base:750,top:3800,coverage:.8,density:1,scale:1,seed:1,roll:0,stretch:1,rolls:0,flat:0,ragged:1,boil:1.5,sway:500,swayPeriod:2400,phase:0},{name:"w",type:"cumulus",cx:-29940,cz:2093,len:8e3,wid:4e3,angle:176,base:800,top:4500,coverage:.8,density:1,scale:1.1,seed:3,roll:0,stretch:1,rolls:0,flat:0,ragged:1,boil:1.5,sway:500,swayPeriod:2700,phase:0},{name:"congestus",type:"cumulus",cx:-24432,cz:-8893,len:2600,wid:2200,angle:200,base:800,top:5e3,coverage:.95,density:1,scale:1.1,seed:9,roll:0,stretch:1,rolls:1,flat:0,ragged:.15,boil:1.5,sway:200,swayPeriod:2600,phase:0},{name:"humilis",type:"cumulus",cx:-10876,cz:-5071,len:6e3,wid:2500,angle:205,base:650,top:1500,coverage:.55,density:1,scale:.45,seed:7,roll:0,stretch:1,rolls:0,flat:0,ragged:1,boil:1.5,sway:300,swayPeriod:2e3,phase:0},{name:"sw",type:"cumulus",cx:-20944,cz:26792,len:7e3,wid:4e3,angle:128,base:800,top:4e3,coverage:.8,density:1,scale:1,seed:5,roll:0,stretch:1,rolls:0,flat:0,ragged:1,boil:1.5,sway:500,swayPeriod:3e3,phase:0},{name:"south",cx:-2500,cz:9500,len:6500,wid:2800,angle:120,base:380,top:700,coverage:.7,density:.7,scale:1.4,seed:2,roll:120,stretch:2,rolls:.2,flat:.8,ragged:1,boil:1,sway:400,swayPeriod:2e3}],hl={offset:46,ragged:30,width:15,side:1,boil:3,wander:1},Ws={el0:6,el1:16,cover:.85,shaftGain:0},Je={EXT:.045,ALBEDO:.985,WIND:{kmh:2.5,toward:65},U10_DEFAULT:3,CI_COUPLING:.15,EVOLVE_WIND:.25,EVOLVE_WIND_RANGE:[.8,1.8],EVOLVE:15e-5,EVOLVE_DETAIL:3.2,BREATH_AMP:.08,BREATH_PERIOD:600,THIN:2.5,RAG_VAR:.5,BOIL:4e-5,CI_BASE:8700,CI_TOP:9400,CI_EXT:6e-4,CI_WIND:{kmh:3,toward:80},CI_SWAY:2500,CI_SWAY_PERIOD:3600},Os=[{az:160,dist:3e3,len:6e4,wid:6e3,angle:250,density:.45,hook:.15,bend:700,seg:14e3,veil:0,bars:0,look:1},{az:228,dist:25e3,len:11e3,wid:4500,angle:75,density:1,hook:.9,bend:1500,seg:9e3,veil:0,bars:0,look:1},{az:186,dist:3e4,len:1e4,wid:5e3,angle:62,density:.8,hook:.5,bend:1500,seg:9e3,veil:0,bars:0,look:1},{az:335,dist:27e3,len:14e3,wid:4e3,angle:48,density:.85,hook:.35,bend:1500,seg:9e3,veil:0,bars:0,look:1},{az:236,dist:55e3,len:22e3,wid:2e4,angle:236,density:.22,hook:0,bend:0,seg:3e4,veil:.85,bars:0,look:1},{az:72,dist:3e4,len:12e3,wid:4500,angle:30,density:.75,hook:.6,bend:1500,seg:9e3,veil:0,bars:0,look:1},{az:237,dist:67e3,len:17e3,wid:2e4,angle:236,density:1,hook:0,bend:0,seg:2e4,veil:0,bars:1,look:.4}];Xe=a=>{let e=Number(a).toPrecision(8);return e.includes(".")||e.includes("e")?e:e+".0"},cl=a=>`vec3(${Xe(a[0])}, ${Xe(a[1])}, ${Xe(a[2])})`});var Tp,ul,zc,Hc,Nc=ve(()=>{$o();Tp=xo.filter(a=>a.type!=="cumulus"),ul=Math.min(...Tp.map(a=>a.base))-60,zc=Math.max(...Tp.map(a=>a.top))+60,Hc=`
#define DOME_LOW 0.6
#define CU_WARP 300.0
#define ST_WARP 350.0
#define SE_WARP 60.0
#define LOW_MIN ${ul.toFixed(1)}
#define LOW_MAX ${zc.toFixed(1)}
uniform sampler3D uShapeTex;
uniform sampler3D uDetailTex;
uniform sampler2D uFlatTex;
uniform vec4 uBankA[NUM_BANKS];   // centre x, z (drifting), half length, half width
uniform vec4 uBankB[NUM_BANKS];   // long axis (x, z), base, top
uniform vec4 uBankC[NUM_BANKS];   // coverage, density, noise scale, seed
uniform vec4 uBankD[NUM_BANKS];   // roll axis (x, z), noise stretch along it, roll strength
uniform float uBankFlat[NUM_BANKS]; // 0 cumuliform .. 1 stratiform
uniform float uBankRagged[NUM_BANKS]; // outline noise amplitude (1 = default)
uniform float uBankCumulus[NUM_BANKS]; // 1 for a cumulus field, 0 for a stratiform bank
uniform float uBankPuff[NUM_BANKS];   // 0..1, high-sun rounding of a stratiform bank (HIGH_SUN)
uniform vec4 uBankE[NUM_BANKS];   // cell drift offset (x, z) in m, evolution phase, street phase (cycles)
uniform float uCloudBreath;       // breathing phase (radians)
// The sun edge of bank 0: a ragged boundary beside the beach's sun line,
// fixed relative to the sun so the framing holds while the cloud evolves.
uniform vec4 uSunEdgeA;           // observer x, z; unit axis across the sun line (x, z), toward the bank
uniform vec4 uSunEdgeB;           // edge offset (m), ragged amplitude (m), boil phase, thinning half-width (m)
uniform vec3 uWindOffset;         // low-level wind displacement (m)
uniform vec2 uCirrusOffset;       // cirrus wind displacement (m)
uniform vec4 uCiA[NUM_CIRRUS];    // centre x, z (drifting), half length, half width
uniform vec4 uCiB[NUM_CIRRUS];    // fibre axis (x, z), density, hook
uniform vec4 uCiC[NUM_CIRRUS];    // fibre bend (m), strand segment length (m), veil, bars (0..1)
uniform float uCiLook[NUM_CIRRUS]; // ARTISTIC: density seen by eye relative to the shadow map

// --- Low banks ---------------------------------------------------------------

// The flat-noise channels are fBm with median 0.5 and spread ~0.085; nrm()
// stretches them to zero mean and spread ~0.25 (range about -0.6..0.6).
float nrm(float x) { return (x - 0.5) * 3.0; }

// Horizontal footprint of bank i in [0,1], with a ragged two-scale outline
// that moves with the bank. Also returns the outline noises (large edgeN,
// small smallN), which double as low-frequency masks for the profile, the
// breathing and the density and erosion variation.
// grow: widen the outline by this fraction of the half sizes (the probe's
// allowance for a warp it skips).
float bankFootprint(int i, vec2 xz, float grow, out float edgeN, out float smallN) {
  vec4 A = uBankA[i], B = uBankB[i];
  vec2 d = xz - A.xy;
  vec2 q = vec2(dot(d, B.xy), dot(d, vec2(-B.y, B.x))) / A.zw;
  float r = length(q);
  if (r > 1.9) { edgeN = 0.0; smallN = 0.0; return 0.0; }
  vec2 so = vec2(0.37, 0.71) * uBankC[i].w;
  // The large-scale outline is fixed; the small-scale raggedness boils.
  float n1 = nrm(textureLod(uFlatTex, d / 9000.0 + so, 0.0).r);
  float n2 = nrm(textureLod(uFlatTex, d / 2600.0 + so.yx + uBankE[i].z * CLOUD_OUTLINE_SLIDE * vec2(1.3, -0.9), 0.0).g);
  edgeN = n1;
  smallN = n2;
  float rr = r + (n1 * 0.4 + n2 * 0.18) * uBankRagged[i] - grow;
  return smoothstep(1.0, 0.6, rr);
}

// Breathing in [1 - CLOUD_BREATH_AMP, 1 + CLOUD_BREATH_AMP]: two slow
// sinusoids whose phase follows the fixed large-scale outline noise n
// (bankFootprint's edgeN), so kilometre-sized regions of a bank swell while
// others shrink. No texture fetch.
float cloudBreath(float n) {
  return 1.0 + CLOUD_BREATH_AMP * (0.6 * sin(uCloudBreath + 5.0 * n) + 0.4 * sin(1.7 * uCloudBreath + 7.0 * n + 1.3));
}

// Patchiness, from the outline noises: thin in [0,1] marks semi-transparent
// patches (density times exp(-CLOUD_THIN * thin * weight * (1 - d0)), d0 the
// density before erosion: a dense cloud is opaque until its density falls an
// order of magnitude, and only the rims and flanks of its outline are
// thinned), ero in [0,1] the local
// erosion character (0 crisp and billowy, 1 frayed and wispy; strength
// times 1 -+ CLOUD_RAG_VAR).
vec2 cloudPatchiness(float edgeN, float smallN) {
  return vec2(smoothstep(-0.1, 0.4, smallN), sat(0.5 + 1.5 * (0.8 * edgeN - 0.6 * smallN)));
}
float raggedScale(float ero) { return 1.0 + CLOUD_RAG_VAR * (2.0 * ero - 1.0); }

// A cumulus field: towers of different heights (a cell field sets each
// tower's top), an isotropic 3D billow shape with a flat base at the
// condensation level and rounded tops, eroded by inverted Worley noise at
// two scales (lobes on lobes) with a curl-like distortion that frays the
// edges. dil > 0: the dilated probe for empty-space skipping.
float cumulusDensity(int i, vec3 p, float h, float detail, float fp, float dil, vec2 patchy) {
  vec4 B = uBankB[i], C = uBankC[i], E = uBankE[i];
  vec2 wp = p.xz + E.xy;
  float scale = 3000.0 * C.z;
  // The tower field drifts slowly with height, so towers lean and bulge
  // instead of rising as straight extruded columns.
  float cellN = textureLod(uShapeTex, vec3(wp / (scale * 3.0), 0.37 + C.w * 0.13 + (h - B.z) / 9000.0), 0.0).g;
  // uBankD.w ('rolls', unused by cumulus) is the peak amount: the field's
  // footprint itself lifts the towers into one dominant dome at its centre.
  float tower = max(sat((cellN - 0.25) / 0.35), fp * uBankD[i].w);
  // Each cloud has its own level base (+-70 m between clouds) with a lumpy,
  // ragged underside; heights are skewed so most clouds stay low and a few
  // grow into tall congestus.
  float cellB = textureLod(uShapeTex, vec3(wp / (scale * 3.0), 0.71 + C.w * 0.13), 0.0).b;
  float lump = textureLod(uFlatTex, wp / 700.0 + C.w * 0.3, 0.0).b - 0.5;
  float baseL = B.z + (cellB - 0.45) * 250.0 + lump * 150.0;
  float topL = baseL + (B.w - B.z) * (0.08 + 0.92 * tower * tower);
  float hf = (h - baseL) / (topL - baseL);
  if (hf <= -0.05 * dil || hf >= 1.05 + 0.15 * dil) return 0.0;
  // Soft, ragged base; tops fall off gently over the upper two thirds, with
  // no hard cut, so the billows set the crowns.
  float grad = dil > 0.0 ? 1.0 : smoothstep(0.0, 0.1, hf) * (1.0 - smoothstep(0.3, 1.05, hf));
  // Billows: sphere-like inverted Worley cells at two scales (~1.25 km domes
  // carrying ~500 m domes) dominate the silhouette, with a little
  // Perlin-Worley for irregularity. Isotropic, so lobes are round.
  vec3 q = vec3(wp.x, h - B.z, wp.y) + vec3(0.0, E.z * scale, 0.0);
  vec4 sBig = textureLod(uShapeTex, q / (5000.0 * C.z) + C.w * 0.31, 0.0);
  vec4 sSmall = textureLod(uShapeTex, q / (2000.0 * C.z) + C.w * 0.17 + 0.5, 0.0);
  float big = sat((sBig.g - 0.25) / 0.5);
  float small = sat((sSmall.g - 0.25) / 0.5);
  float pw = sat((sSmall.r - 0.5) / 0.3);
  float shape = (big * 0.5 + small * 0.35 + pw * 0.15) * grad;
  // Only the stronger cells hold cloud: separate clouds with sky between.
  // Towers taper with height, so their sides round into domes instead of
  // standing as straight walls.
  float cov = fp * C.x * smoothstep(0.55, 0.9, tower - 0.3 * sat(hf));
  // Thin patches have a softer edge ramp: translucent rims.
  float d = sat((shape - (1.0 - cov) + 0.06 * dil) / max(cov, 0.05) * 2.5 * (1.0 - 0.4 * patchy.x));
  if (d <= 0.0 || dil > 0.0) return d;
  float d0 = d;   // before erosion: the thinning follows the outline, not the erosion's pattern
  if (detail > 0.0) {
    vec2 curl = textureLod(uFlatTex, wp / 1700.0 + vec2(h / 1100.0, C.w * 0.21), 0.0).rg * 2.0 - 1.0;
    vec3 dp = vec3(wp.x + curl.x * 160.0, h, wp.y + curl.y * 160.0) / (1100.0 * C.z) + vec3(0.0, E.z * CLOUD_EVOLVE_DETAIL, 0.0);
    vec3 d1 = textureLod(uDetailTex, dp, 0.0).rgb;
    float w2 = textureLod(uDetailTex, dp * 2.9 + 0.31, 0.0).g;
    float billow = sat((d1.r * 0.625 + d1.g * 0.25 + d1.b * 0.125 - 0.2) / 0.55) * 0.88 + sat((w2 - 0.2) / 0.55) * 0.12;
    // Inverted Worley frays the thin edges into wisps; dense interiors are
    // left whole, so no cracks are carved into the lobes.
    float edge = 1.0 - smoothstep(0.25, 0.8, d);
    d = sat(remap(d, (1.0 - billow) * 0.45 * edge * detail * raggedScale(patchy.y), 1.0, 0.0, 1.0));
  }
  // Thin patches thin out the lower flanks' rims; the crowns and the dense
  // cores stay whole.
  return d * C.y * exp(-CLOUD_THIN * patchy.x * 0.8 * (1.0 - sat(hf)) * (1.0 - d0));
}

// Density of bank i at p (altitude h). detail = 0 skips the erosion fetch.
// detail < 0 returns a dilated probe for empty-space skipping: no vertical
// profile, a taller slab and a lowered threshold, so it covers every thin
// feature of the real field.
float bankDensity(int i, vec3 p, float h, float detail) {
  float dil = detail < 0.0 ? 1.0 : 0.0;
  vec4 B = uBankB[i], C = uBankC[i];
  float edgeN, smallN;
  // A cumulus field's outline wanders with height: its footprint is read at
  // a point pushed in or out from the field's centre by smooth 3D noise
  // (~CU_WARP m, kilometre scale), so the towers bulge and neck from base to
  // top on every side. A footprint read straight down extruded every wiggle
  // of the 2D outline into a vertical pipe up the whole tower. (One fetch:
  // a two-axis warp cost 1.5 ms a frame; a 2D lookup sliding with height is
  // cheaper still but shears the towers into slanted streaks.)
  // A stratiform bank, a few hundred metres deep, gets the same treatment
  // with the noise squeezed vertically (it must change within its depth) and
  // a smaller reach (ST_WARP); the sun bank's sun edge wanders with height
  // too (SE_WARP), its mean held, so the beach's sun is unchanged.
  vec2 xzF = p.xz;
  bool cu = uBankCumulus[i] > 0.5;
  float reach = cu ? CU_WARP : ST_WARP;
  // The coarse probe skips the warp and widens the outline by its reach.
  float grow = 0.0, warpN = 0.0;
#ifdef CLOUD_NO_WARP
  // The cloud shadow map (passes.glsl.js) reads the banks unwarped: a few
  // hundred metres of wander is invisible in a shadow cast 10 km away, the
  // 3D fetch at every one of its steps cost 8 ms a refresh, and so the
  // beach's sun (which the shadow map sets) is unchanged by the warp.
  if (false) {
#else
  if (dil > 0.0) grow = reach / min(uBankA[i].z, uBankA[i].w);
  else {
#endif
    vec2 rad = p.xz - uBankA[i].xy;
    // Stratiform banks are a few hundred metres deep: their noise is
    // squeezed vertically so it changes within that depth.
    vec3 wq = cu ? vec3(p.x, h, p.z) / 2400.0 : vec3(p.x / 2400.0, h / 300.0, p.z / 2400.0);
    warpN = (textureLod(uShapeTex, wq + uBankC[i].w * 0.19, 0.0).r - 0.65) / 0.15;
    xzF += rad * (warpN * reach / max(length(rad), 1.0));
  }
  float fp = bankFootprint(i, xzF, grow, edgeN, smallN);
  if (fp <= 0.0) return 0.0;
  float breath = cloudBreath(edgeN);
  vec2 patchy = cloudPatchiness(edgeN, smallN);
  if (uBankCumulus[i] > 0.5) return cumulusDensity(i, p, h, detail, fp * breath, dil, patchy);
  float fl = uBankFlat[i];
  // High sun (pf > 0): a flat bank's outline, the same at every height,
  // would show its sides as vertical walls; it rounds into billows instead.
  float pf = uBankPuff[i];
  // Noise frame stretched along the roll axis; cloud streets (rolls about
  // 1 km apart) with clear lanes between them. Cells flow along the streets
  // (E.xy) and evolve (E.z); the lanes are laid out in the fixed frame so the
  // clear gaps, and the shafts, stay put. For stratiform banks the noise is
  // nearly two-dimensional (no rounded lumps) and the lanes are narrow slits
  // between broad sheets. Under a high sun the noise varies more with height
  // (measured from the base, so the outline at the base holds still as the
  // sun climbs) and the outline wanders from base to top.
  vec4 D = uBankD[i], E = uBankE[i];
  float scale = 4200.0 * C.z;
  vec2 wp = p.xz + E.xy;
  vec2 sp = vec2(dot(wp, D.xy) / D.z, dot(wp, vec2(-D.y, D.x)));
  vec2 sp0 = vec2(dot(p.xz, D.xy) / D.z, dot(p.xz, vec2(-D.y, D.x)));
  vec3 np = vec3(sp.x, h * mix(3.2, 1.3, fl) + (h - B.z) * 4.0 * pf, sp.y) / scale + C.w * 0.31 + vec3(0.0, E.z, 0.0);
  vec4 s = textureLod(uShapeTex, np, 0.0);
  // Perlin-Worley (0.49..0.80) and Worley fBm (0.2..0.75), both normalised
  // to about 0..1 so that coverage is close to the filled fraction.
  float pw = sat((s.r - 0.5) / 0.3);
  float cells = sat((s.g * 0.625 + s.b * 0.25 + s.a * 0.125 - 0.2) / 0.55);
  float lane = nrm(textureLod(uFlatTex, sp0 / (9000.0 * C.z) + C.w * 0.17, 0.0).g);
  float rolls = 0.5 + 0.5 * cos(6.2831853 * (sp0.y / (1000.0 * C.z) + lane * 0.8 + E.w));
  float streets = mix(rolls, smoothstep(0.15, 0.6, rolls), fl);
  // Vertical profile: a base that wanders a little and, for stratus, sags
  // under each street and undulates with the cells (a rolled underside); a
  // lumpy top for stratocumulus, a flat one for stratus.
  float base = B.z + edgeN * 90.0 - fl * (45.0 * streets + 60.0 * (pw - 0.5));
  float top = B.w + edgeN * mix(220.0, 60.0, fl);
  float hf = (h - base) / (top - base);
  if (hf <= -0.1 * dil || hf >= 1.0 + 0.1 * dil) return 0.0;
  // The sun bank's edge (bank 0): its distance ue (m) inside the edge.
  float ue = 1e5;
  if (i == 0) {
    // Ragged, boiling edge a set distance beside the sun line. The low sun
    // crosses it on a 5 km slant, averaging the raggedness: the beach sees a
    // steady fraction of the sun while the edge's shape keeps changing.
    vec2 rel = p.xz - uSunEdgeA.xy;
    float u = dot(rel, uSunEdgeA.zw);
    float along = dot(rel, vec2(uSunEdgeA.w, -uSunEdgeA.z));   // toward the sun
    vec2 eq = vec2(along / 1800.0, u / 700.0) + uSunEdgeB.z * vec2(0.7, 1.1);
    float rag = nrm(textureLod(uFlatTex, eq, 0.0).r) + 0.5 * nrm(textureLod(uFlatTex, eq * 2.7 + 0.3, 0.0).b);
    // A straight edge along the sun's azimuth casts its shadow as the same
    // vertical plane: from the beach you look along it, from the air it is
    // a ruler-straight wall over the sea to the horizon. So the edge wanders,
    // the more the further out to sea this point's shadow lands (its ground
    // point down the key light's rays): kilometre-scale noise (it must vary
    // within the few kilometres where the bank meets the sun line, or it only
    // tilts the line), amplitude SUN_EDGE_WANDER of that distance. Zero for
    // the parts of the bank whose shadow lands at the beach or inland: the
    // observer's own sun ray (whose every point shadows the observer), and
    // the bank nearer than it, which the beach sees just above and right of
    // the sun. Those still cast the straight stretch of wall nearest the beach.
    vec2 land = p.xz - uSunDir.xz * (p.y / max(uSunDir.y, 0.05)) - uSunEdgeA.xy;
    float seaward = max(dot(land, vec2(uSunEdgeA.w, -uSunEdgeA.z)), 0.0);
    float wander = nrm(textureLod(uFlatTex, vec2(along / 1100.0, u / 900.0) + 0.61 + uSunEdgeB.z * 0.3, 0.0).g)
                 + 0.5 * nrm(textureLod(uFlatTex, vec2(along / 420.0, u / 380.0) + 0.17, 0.0).r);
    ue = u - uSunEdgeB.x + rag * uSunEdgeB.y + wander * SUN_EDGE_WANDER * seaward + (dil > 0.0 && grow > 0.0 ? SE_WARP : warpN * SE_WARP);
  }
  // A stratiform bank thins toward its outline and the sun edge, as real
  // ones do: the base stays at the condensation level and the top comes
  // down, to TAPER_MIN of the depth at the very edge. Without it the nearly
  // two-dimensional outline stood as vertical walls, and next to the sun,
  // seen almost end-on with its flat base and top, the bank read as a dark
  // box. The density rises as the depth shrinks, so the optical depth along
  // the low sun's slanted path through it (and the beach's sun) holds.
  float side = smoothstep(0.0, 0.8, fp) * smoothstep(-20.0, 600.0, ue);
  float tf = mix(0.25, 1.0, side * side * (3.0 - 2.0 * side));
  float hfT = hf / tf;
  // High sun: a domed profile instead, applied before the coverage
  // threshold, so only the denser cells reach the full thickness and the
  // sides slope into a flat base.
  // Even under a low sun the cells are partly domed (DOME_LOW): the profile
  // is applied before the coverage threshold, so a cell's thinner parts stop
  // short of the full depth and its sides slope, instead of the flat-topped
  // slab with vertical walls that the nearly 2D noise cut on its own.
  float prof = dil > 0.0 ? 1.0 : mix(smoothstep(0.0, 0.06, hfT) * smoothstep(1.0, mix(0.4, 0.62, fl), hfT),
                                     smoothstep(0.0, 0.12, hfT) * smoothstep(1.0, 0.25, hfT), max(pf, DOME_LOW));
  // Stratiform banks lean on the smooth Perlin-Worley; cumuliform ones (and
  // a stratiform bank under a high sun) on the billowy Worley cells. Clamped
  // to 1 so that zero coverage always means no cloud.
  // Under a high sun the noise varies with height, and the patchiness (thin
  // rims, the erosion's variation) bares that as stacked plates: it fades to
  // a quarter as the bank puffs up.
  patchy = mix(vec2(0.0, 0.5), patchy, 1.0 - 0.75 * pf);
  float shape = min(mix(pw * 0.55 + cells * 0.45, pw * 0.85 + cells * 0.15, fl * (1.0 - 0.6 * pf)) * mix(1.0, 0.25 + 0.95 * streets, D.w), 1.0) * prof;
  float edgeThin = 1.0;
  if (i == 0) {
    fp *= smoothstep(-uSunEdgeB.w, uSunEdgeB.w, ue);
    // The first few hundred metres inside the edge are thin and translucent:
    // the bank thins toward the sun and glows there (the silver lining).
    edgeThin = mix(0.12, 1.0, smoothstep(0.0, 450.0, ue));
    // The breathing and the patchiness stay out of the strip that sets the
    // beach's sun.
    float hold = smoothstep(300.0, 1200.0, ue);
    breath = mix(1.0, breath, hold);
    patchy = vec2(patchy.x * hold, mix(0.5, patchy.y, hold));
  }
  float cov = fp * C.x * breath;
  // Edge ramp: stratiform banks thin out gradually, so their outline is a
  // thin, sunlit rim (the silver lining) rather than a hard wall; softer
  // still in the thin patches.
  float d = sat((shape - (1.0 - cov) + 0.04 * dil) / max(cov, 0.05) * mix(2.5, 1.2, fl) * (1.0 - 0.3 * patchy.x));
  if (d <= 0.0 || dil > 0.0) return d;
  float d0 = d;   // before erosion: the thinning follows the outline, not the erosion's pattern
  if (detail > 0.0) {
    vec3 dp = vec3(p.x + E.x * 1.6, h * 1.5, p.z + E.y * 1.6) / (650.0 * C.z) + vec3(0.0, E.z * CLOUD_EVOLVE_DETAIL, 0.0);
    vec3 dn = textureLod(uDetailTex, dp, 0.0).rgb;
    float dfbm = sat((dn.r * 0.625 + dn.g * 0.25 + dn.b * 0.125 - 0.2) / 0.55);
    // Wispy, fractus-like erosion at the base; billowy at the top (and,
    // under a high sun, billowy and deeper all over). The patchiness moves
    // the wispy band up or down and varies the strength, so some edges stay
    // crisp and others fray.
    float dmod = mix(1.0 - dfbm, dfbm, sat(hf * 3.0 + pf - 1.2 * (patchy.y - 0.5)));
    d = sat(remap(d, dmod * (0.5 + 0.2 * pf) * detail * raggedScale(patchy.y), 1.0, 0.0, 1.0));
  }
  // Semi-transparent patches: the rims and thin flanks of the outline (low
  // d0, before erosion) thin out, most in the lower part of the bank; the
  // cores stay whole. Keyed to d0, not d: thinning the erosion's own low
  // spots bared its ~150 m layering as stacked plates under a high sun.
  return d * C.y * edgeThin / tf * exp(-CLOUD_THIN * patchy.x * mix(1.0, 0.75, hf) * (1.0 - d0));
}

// Ray interval [t0, t1] through the bounding cylinder of bank i (flat xz).
vec2 bankInterval(int i, vec3 ro, vec3 rd) {
  vec4 A = uBankA[i], B = uBankB[i];
  vec2 d = ro.xz - A.xy;
  vec2 axis = B.xy, perp = vec2(-B.y, B.x);
  vec2 scale = A.zw * 1.9;
  vec2 o = vec2(dot(d, axis), dot(d, perp)) / scale;
  vec2 v = vec2(dot(rd.xz, axis), dot(rd.xz, perp)) / scale;
  float a = dot(v, v), b = dot(o, v), c = dot(o, o) - 1.0;
  float disc = b * b - a * c;
  if (disc < 0.0 || a < 1e-12) return vec2(1.0, -1.0);
  float s = sqrt(disc);
  return vec2((-b - s) / a, (-b + s) / a);
}

// Interval of the ray inside the altitude shell [h0, h1] (first crossing),
// starting from a camera at altitude hc with zenith cosine mu.
vec2 shellInterval(float hc, float mu, float h0, float h1) {
  if (hc < h0) {
    if (mu <= 0.0) return vec2(1.0, -1.0);
    return vec2(distToShell(hc, mu, h0, true), distToShell(hc, mu, h1, true));
  } else if (hc <= h1) {
    float tIn = 0.0;
    float tOut = distToShell(hc, mu, h1, true);
    float tDown = distToShell(hc, mu, h0, false);
    if (tDown > 0.0) tOut = min(tOut, tDown);
    return vec2(tIn, tOut);
  } else {
    if (mu >= 0.0) return vec2(1.0, -1.0);
    float tIn = distToShell(hc, mu, h1, false);
    if (tIn < 0.0) return vec2(1.0, -1.0);
    float tOut = distToShell(hc, mu, h0, false);
    if (tOut < 0.0) tOut = distToShell(hc, mu, h1, true);
    return vec2(tIn, tOut);
  }
}

// --- Cirrus --------------------------------------------------------------------

// Fibrous cirrus (fibratus with uncinus hooks) in [0,1] at horizontal xz:
// the densest of the placed patches. foot: pixel footprint in metres, for
// the texture LOD of the fibre detail.
float cirrusLod(float foot, float scale) { return max(0.0, log2(foot * 512.0 / scale)); }
float cirrusPatch(int i, vec2 xz, float foot, bool seen) {
  vec4 A = uCiA[i], B = uCiB[i], C = uCiC[i];
  vec2 d = xz - A.xy;
  vec2 ax = B.xy, pe = vec2(-ax.y, ax.x);
  vec2 q = vec2(dot(d, ax), dot(d, pe));
  vec2 qn = q / A.zw;
  if (dot(qn, qn) > 4.0) return 0.0;
  vec2 so = vec2(float(i) * 0.137, float(i) * 0.291);
  vec2 w = xz + uCirrusOffset;
  // Ragged outline; the patch is denser at its upwind end.
  float edge = nrm(textureLod(uFlatTex, d / 16000.0 + so, 0.0).r) * 0.45
             + nrm(textureLod(uFlatTex, d / 5000.0 + so.yx, 0.0).b) * 0.2;
  float fp = smoothstep(1.0, 0.45, length(qn) + edge) * (0.75 + 0.25 * sat(0.5 - 0.5 * qn.x));
  if (fp <= 0.0) return 0.0;
  fp *= cloudBreath(edge + float(i) * 0.37);
  // Fibre coordinates in the wind frame (X along, Y across). A slow, gentle
  // warp bends the fibres (slope under ~0.2 for a 1500 m bend).
  vec2 wq = vec2(dot(w, ax), dot(w, pe));
  float warp = nrm(textureLod(uFlatTex, w / 40000.0 + so + vec2(0.4, 0.1), 0.0).g);
  float X = wq.x, Y = wq.y + warp * C.x;
  // Uncinus commas: along each lane a sawtooth s runs from a faint tail
  // (s = 0) to a dense head (s ~ 0.85) and cuts off; the tail curls away
  // across the fibres. The lane phase changes slowly across the fibres so
  // the curl never folds them; the jump at the wrap falls where the
  // intensity is zero.
  float lane = nrm(textureLod(uFlatTex, vec2(0.21, Y / 12000.0) + so, 0.0).r);
  float s = fract(X / 5200.0 + lane * 0.5);
  Y += B.w * 700.0 * (1.0 - s) * (1.0 - s);
  float head = smoothstep(0.0, 0.8, s) * (1.0 - smoothstep(0.88, 1.0, s));
  float I = mix(1.0, head * 1.35, B.w);
  // Strands: one-dimensional noise across the fibres (a line through the
  // noise texture), ridged into thin filaments at two widths...
  float a = nrm(textureLod(uFlatTex, vec2(0.13, Y / 2200.0) + so, cirrusLod(foot, 2200.0)).r);
  float b = nrm(textureLod(uFlatTex, vec2(0.71, Y / 650.0) + so, cirrusLod(foot, 650.0)).g);
  float c = nrm(textureLod(uFlatTex, vec2(0.29, Y / 210.0) + so, cirrusLod(foot, 210.0)).b);
  float fil = 0.6 * pow(sat(1.0 - abs(b) * 1.8), 2.0) + 0.4 * pow(sat(1.0 - abs(c) * 1.6), 2.0);
  // ...broken into kilometre-long segments along them.
  float seg = sat(0.5 + nrm(textureLod(uFlatTex, vec2(X / C.y, Y / 1800.0) + so.yx, cirrusLod(foot, 1800.0)).r) * 1.4);
  float fib = sat(0.45 + a * 1.2) * (0.2 + 0.8 * fil) * seg;
  // Cirrostratus: the strands melt into a smooth, faintly banded sheet.
  fib = mix(fib, 0.45 + 0.25 * a, C.z);
  // Bars: dense bars and clear gaps of irregular width (0.3-1.5 km) from a
  // coarser line through the noise.
  if (C.w > 0.0) {
    float bn = nrm(textureLod(uFlatTex, vec2(0.53, Y / 7000.0) + so, cirrusLod(foot, 7000.0)).g)
             + 0.5 * nrm(textureLod(uFlatTex, vec2(0.17, Y / 2600.0) + so, cirrusLod(foot, 2600.0)).r);
    // As seen (not in the shadow map, whose bars cast the rays overhead),
    // the bars soften and thin out toward the patch's ends: seen nearly
    // end-on along the sun line, an abrupt end is foreshortened into a few
    // pixels and the bars read as boxy slats above the set sun; tapered, they
    // fade like shafts.
    float endT = seen ? smoothstep(0.1, 0.85, abs(qn.x)) : 0.0;
    float barW = 0.4 + 0.9 * endT;
    fib = mix(fib, smoothstep(-barW, barW, bn - 0.35 * endT) * (0.75 + 0.25 * fil) * (1.0 - endT), C.w);
    // Keep a clear lane along the beach's own sun line: the beach and the
    // column over it stand in a lit beam (the bank's edge sets the beach's
    // sun, not these distant bars).
    fib *= mix(1.0, smoothstep(120.0, 380.0, abs(dot(xz - uSunEdgeA.xy, uSunEdgeA.zw))), C.w);
  }
  return sat(fib * I * 1.8 - 0.08) * fp * B.z;
}
// seen: true for what the eye sees (scaled by the artistic look factor),
// false for the shadow map.
float cirrusDensity(vec2 xz, float foot, bool seen) {
  float d = 0.0;
  for (int i = 0; i < NUM_CIRRUS; i++) d = max(d, cirrusPatch(i, xz, foot, seen) * (seen ? uCiLook[i] : 1.0));
  return d;
}

// --- Phase ---------------------------------------------------------------------

// Water droplets: a sharp forward (diffraction) lobe, a broad forward lobe
// and a weak back lobe. k < 1 flattens it for higher scattering orders.
float phaseCloud(float c, float k) {
  return 0.42 * phaseHG(c, 0.9 * k) + 0.43 * phaseHG(c, 0.55 * k) + 0.15 * phaseHG(c, -0.3 * k);
}
// Ice crystals: strong forward peak plus a broad lobe.
float phaseCirrus(float c) {
  return 0.55 * phaseHG(c, 0.86) + 0.45 * phaseHG(c, 0.3);
}
`});var Ba,Gs=ve(()=>{Nc();$o();Ba=`
#ifndef BEACH_CLOUD_SHADOW
#define BEACH_CLOUD_SHADOW
uniform sampler2D uCloudShadowMap;
uniform mat4 uCloudShadowMatrix;
float cloudShadow(vec3 worldPos) {
  vec4 c = uCloudShadowMatrix * vec4(worldPos, 1.0);
  vec4 od = texture(uCloudShadowMap, c.xy);
  float h = worldPos.y + dot(worldPos.xz, worldPos.xz) * ${(.5/zt.R_GROUND).toExponential(6)};
  float f = (h - ${ul.toFixed(1)}) * ${(3/(zc-ul)).toExponential(6)};
  float o;
  if (f <= 0.0) o = od.r;
  else if (f < 1.0) o = mix(od.r, od.g, f);
  else if (f < 2.0) o = mix(od.g, od.b, f - 1.0);
  else if (f < 3.0) o = mix(od.b, od.a, f - 2.0);
  else o = od.a * clamp((${Je.CI_TOP.toFixed(1)} - h) / ${(Je.CI_TOP-Je.CI_BASE).toFixed(1)}, 0.0, 1.0);
  vec2 e = smoothstep(vec2(0.0), vec2(0.05), c.xy) * smoothstep(vec2(1.0), vec2(0.95), c.xy);
  return exp(-o * e.x * e.y);
}
#endif
`});var Ia,Bs=ve(()=>{Ia=`
#ifndef BEACH_TERRAIN_SHADOW
#define BEACH_TERRAIN_SHADOW
uniform sampler2D uHeightMap;
uniform vec4 uHeightBounds;

float terrainHeightAt(vec2 xz) {
  vec2 uv = (xz - uHeightBounds.xy) / (uHeightBounds.zw - uHeightBounds.xy);
  return texture(uHeightMap, uv).r;
}

float terrainShadow(vec3 p, vec3 n, vec3 L) {
  if (L.y < -0.03) return 0.0;
  vec2 size = uHeightBounds.zw - uHeightBounds.xy;
  vec2 tsz = vec2(textureSize(uHeightMap, 0));
  float texel = max(size.x / tsz.x, size.y / tsz.y);
  // Start above the surface by a fraction of a texel: the bilinear heightmap
  // sits a little above the true surface on convex ground.
  vec3 o = p + n * (0.3 + 0.15 * texel);
  float t = 0.6 * texel;
  float vis = 1.0;
  const float SUN_DIAM = 0.0093;
  for (int i = 0; i < 72; i++) {
    vec3 q = o + L * t;
    vec2 uv = (q.xz - uHeightBounds.xy) / size;
    if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0 || q.y > 1100.0) break;
    float h = texture(uHeightMap, uv).r;
    // Height of the ray above the ground, over the sun's half-width at t.
    float d = q.y - h + 0.04 * texel;
    vis = min(vis, clamp(0.5 + d / (SUN_DIAM * t + 0.25 * texel), 0.0, 1.0));
    if (vis <= 0.001) break;
    t += max(0.5 * texel, 0.11 * t);
  }
  return vis * vis * (3.0 - 2.0 * vis);
}

// Fraction of the sky dome (cosine weighted) not hidden by surrounding ground,
// from horizon angles in 8 directions at 3 radii.
float terrainSkyVisibility(vec3 p) {
  float occ = 0.0;
  for (int k = 0; k < 8; k++) {
    float a = float(k) * 0.785398 + 0.3;
    vec2 dir = vec2(cos(a), sin(a));
    float hmax = 0.0;
    float r = 12.0;
    for (int s = 0; s < 4; s++) {
      float dh = terrainHeightAt(p.xz + dir * r) - p.y;
      hmax = max(hmax, dh / r);
      r *= 3.2;
    }
    // sin^2 of the horizon elevation angle.
    occ += hmax * hmax / (1.0 + hmax * hmax);
  }
  return 1.0 - occ / 8.0;
}
#endif
`});import*as fl from"./vendor/three-0.187.0/three.module.js";function Fa(a){Object.assign(a.uniforms,Rp);let e=fl.ShaderChunk.shadowmap_pars_fragment,t=e.indexOf(`#if defined( SHADOWMAP_TYPE_PCF )

		float getShadow(`),o=t>=0?t:e.search(/#if defined\( SHADOWMAP_TYPE_PCF \)\s*float getShadow\(/),s=e.indexOf("#elif defined( SHADOWMAP_TYPE_VSM )",o);if(o<0||s<0)return;let r=e.slice(0,o)+`#if defined( SHADOWMAP_TYPE_PCF )
`+Kb+`
`+e.slice(s);a.fragmentShader=a.fragmentShader.replace("#include <shadowmap_pars_fragment>",r)}function Xb(a){if(!a||!a.shadow||!a.shadow.camera)return;let e=a.shadow.camera;Rp.uPCSSParams.value.set(e.far-e.near,e.right-e.left,0,1)}function pl(a,e){(!Hr||!Hr.parent)&&(Hr=null,e.traverse(t=>{!Hr&&t.isDirectionalLight&&t.castShadow&&(Hr=t)})),Xb(Hr)}var Rp,_p,Kb,Hr,jo=ve(()=>{Rp={uPCSSParams:{value:new fl.Vector4(1,1,0,0)}},_p=Math.tan(.265*Math.PI/180),Kb=`
uniform vec4 uPCSSParams;
// How much of the shadow map a fragment takes (the ground near the camera
// takes the projected shadows of the small casters instead, grassShadow.js).
float gPCSSWeight = 1.0;

float pcssBlocked(sampler2DShadow map, vec2 uv, vec2 r, float ref, float phi, int n) {
  float lit = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= n) break;
    lit += texture(map, vec3(uv + vogelDiskSample(i, n, phi) * r, ref));
  }
  return 1.0 - lit / float(n);
}

float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
  float shadow = 1.0;
  shadowCoord.xyz /= shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
  float zs = -1.0;
#else
  float zs = 1.0;
#endif
  shadowCoord.z += zs * shadowBias;
  bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
  if (!(inFrustum && shadowCoord.z <= 1.0)) return 1.0;
  float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
  vec2 texel = 1.0 / shadowMapSize;
  if (uPCSSParams.w < 0.5) {
    // No light tracked: three's 5-tap PCF.
    shadow = 0.0;
    for (int i = 0; i < 5; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, 5, phi) * shadowRadius * texel, shadowCoord.z));
    return mix(1.0, shadow * 0.2, shadowIntensity * gPCSSWeight);
  }
  float range = uPCSSParams.x;          // metres per unit of shadow depth
  float mPerUV = uPCSSParams.y;         // metres per unit of shadow uv
  // Search disc: the penumbra of a blocker up to 24 m away.
  const float DMAX = 24.0;
  vec2 rs = vec2(max(DMAX * ${_p.toFixed(6)} / mPerUV, 1.5 * texel.x));
  // Blocker distribution: fraction of taps with a blocker more than D
  // metres sunward of the receiver, at D = 0.05, 0.6, 2.5, 8 m.
  if (gPCSSWeight <= 0.0) return 1.0;
  float b0 = pcssBlocked(shadowMap, shadowCoord.xy, rs, shadowCoord.z - zs * 0.05 / range, phi, 6);
  if (b0 <= 0.0) return 1.0;
  float b1 = pcssBlocked(shadowMap, shadowCoord.xy, rs, shadowCoord.z - zs * 0.6 / range, phi + 1.3, 6);
  float b2 = pcssBlocked(shadowMap, shadowCoord.xy, rs, shadowCoord.z - zs * 2.5 / range, phi + 2.6, 6);
  float b3 = pcssBlocked(shadowMap, shadowCoord.xy, rs, shadowCoord.z - zs * 8.0 / range, phi + 3.9, 6);
  // Mean blocker distance: the integral of the survival function.
  float d = 0.05 + (0.55 * b1 + 1.9 * b2 + 5.5 * b3 + 8.0 * b3) / b0;
  // Penumbra diameter on the receiver, never below a texel.
  float w = max(2.0 * d * ${_p.toFixed(6)} / mPerUV, 1.2 * texel.x);
  shadow = 0.0;
  for (int i = 0; i < 12; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, 12, phi) * 0.5 * w, shadowCoord.z));
  return mix(1.0, shadow / 12.0, shadowIntensity * gPCSSWeight);
}
`;Hr=null});import*as Nr from"./vendor/three-0.187.0/three.module.js";function Ua(){return{uSunDir:he.uSunDir,uCloudShadowMap:he.uCloudShadowMap,uCloudShadowMatrix:he.uCloudShadowMatrix,uHeightMap:he.uHeightMap,uHeightBounds:he.uHeightBounds}}function qa(a,e=null){let t=Nr.ShaderChunk.lights_fragment_begin,o=t.indexOf("#if ( NUM_SUN_LIGHTS > 0 )"),s=t.indexOf("#if ( NUM_RECT_AREA_LIGHTS > 0 )"),r=t.slice(o,s).replace(/getDirectionalLightInfo\( directionalLight, directLight \);/,`$&
		directLight.color *= ${a};`).replace(/getSunLightInfo\( sunLight, directLight \);/,`$&
		directLight.color *= ${a};`);return e&&(r=r.replaceAll("RE_Direct( directLight, geometryPosition, geometryNormal,",`RE_Direct( directLight, geometryPosition, ${e},`)),t.slice(0,o)+r+t.slice(s)}function $n({name:a,roughness:e=.8,side:t=Nr.FrontSide}={}){let o=new Nr.MeshStandardMaterial({color:16777215,roughness:e,metalness:0,side:t,vertexColors:!0});return o.name=a,o.onBeforeCompile=s=>{Object.assign(s.uniforms,Ua()),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSunWPos;
varying vec3 vSunWNrm;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
{
  vec4 wp = vec4(transformed, 1.0);
  vec3 wn = objectNormal;
#ifdef USE_INSTANCING
  wp = instanceMatrix * wp;
  mat3 im = mat3(instanceMatrix);
  wn = im * (wn / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2])));
#endif
  vSunWPos = (modelMatrix * wp).xyz;
  vSunWNrm = normalize(mat3(modelMatrix) * wn);
}`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSunWPos;
varying vec3 vSunWNrm;
${Va}`).replace("#include <lights_fragment_begin>",`float propSun = cloudShadow(vSunWPos);
if (propSun > 0.0) propSun *= terrainShadow(vSunWPos, normalize(vSunWNrm) * (gl_FrontFacing ? 1.0 : -1.0), uSunDir);
${qa("propSun")}`),Fa(s)},o.customProgramCacheKey=()=>`beach-sunlit-color-${t}-v2`,o}var Va,Ko=ve(()=>{Lt();Gs();Bs();jo();Va=`
#ifndef BEACH_SUN_DIR
#define BEACH_SUN_DIR
uniform vec3 uSunDir;
#endif
${Ba}
${Ia}
`});import*as Wc from"./vendor/three-0.187.0/three.module.js";var Ap,Wr,Yb,gt,sa=ve(()=>{Ap={SAND_DRY:"#C8B48E",SAND_WET:"#8A7A60",SAND_HEAVY:"#4A4440",SAND_PALE:"#D6C6A2",ROCK_GREY:"#9C948A",ROCK_WARM:"#B8A58C",ROCK_DARK:"#5A5550",LICHEN_O:"#C08A3E",LICHEN_B:"#2E2C2A",BLUFF:"#B08A5E",BLUFF_DARK:"#8A6644",BLUFF_PALE:"#C8A878",SCRUB:"#4A4E31",SAGE:"#616959",ICE_G:"#4B5D30",ICE_R:"#8A4436",SCRUB_OLIVE:"#5E5A34",SCRUB_BROWN:"#6A5236",SCRUB_GOLD:"#86704A",SCRUB_GREY:"#66684F",SCRUB_DARK:"#3A4128",GRASS_G1:"#3F5530",GRASS_G2:"#485B34",GRASS_GOLD:"#A28B5D",GRASS_TAN:"#95815D",CANYON:"#2F3E2A",DIRT:"#8E7656",ASPHALT:"#4A4A4C",LINE_Y:"#D8A830",LINE_W:"#E0E0D8",WRACK:"#3A3222",ALGAE:"#3E4A2E"},Wr=a=>new Wc.Color(Ap[a]),Yb=a=>{let e=new Wc.Color(a);return`vec3(${e.r.toFixed(5)}, ${e.g.toFixed(5)}, ${e.b.toFixed(5)})`},gt=Object.entries(Ap).map(([a,e])=>`#define C_${a} ${Yb(e)}`).join(`
`)});var Mp,Or,ml=ve(()=>{Mp={SUN:.64,SKY:.72},Or=`
#define CANOPY_SUN ${Mp.SUN.toFixed(3)}
#define CANOPY_SKY ${Mp.SKY.toFixed(3)}
`});import*as Ea from"./vendor/three-0.187.0/three.module.js";function Lp(a){let e=Math.ceil((aa[1]-aa[0])/ws),t=Math.ceil((Is[1]-Is[0])/ws),o=new Float32Array(e*t),s=new Float32Array(e*t);for(let i of a){let[l,c]=i.a,[h,d]=i.b,u=i.y0+i.R-i.ground0,f=i.y1+i.R-i.ground1,p=Math.max(u,f)*6+i.R*3+.5,m=Math.min(c,d)-p,g=Math.max(c,d)+p,x=h-l,v=d-c,w=x*x+v*v,S=Math.sqrt(w);for(let b=Math.max(0,Math.floor((m-aa[0])/ws));b<=Math.min(e-1,Math.ceil((g-aa[0])/ws));b++){let y=aa[0]+(b+.5)*ws,C=Ft.at(y),R=Ft.d(y),E=1/Math.sqrt(1+R*R),k=Math.min(l,h)-p,B=Math.max(l,h)+p,W=(k-C)*E,I=(B-C)*E;for(let U=Math.max(0,Math.floor((W-Is[0])/ws));U<=Math.min(t-1,Math.ceil((I-Is[0])/ws));U++){let G=Is[0]+(U+.5)*ws,$=C+G/E-l,V=y-c,Q=($*x+V*v)/w,K=Math.min(1,Math.max(0,Q)),le=$-x*K,_=V-v*K,H=Math.sqrt(le*le+_*_),F=u+(f-u)*K;if(F<=.02)continue;let N=Math.max(0,-Q,Q-1)*S,A=Math.exp(-((N/(1.2*i.R+.1))**2)),P=Math.max(H-.75*i.R,.02),M=Math.atan2(F,P),T=.5*Math.sin(M)**2*A;H<.75*i.R&&(T=Math.max(T,.85*A));let L=b+U*e;o[L]=1-(1-o[L])*(1-T);let q=le*Cp[0]+_*Cp[1],Y=Math.max(H-i.R,0),oe=q>0?.5*F*Math.exp(-Y/(2.2*F+.2)):.3*F*Math.exp(-Y/(.8*F+.1));s[L]=Math.max(s[L],oe*A*Math.min(1,H/(.6*i.R+.001)))}}}let r=new Uint8Array(e*t*2);for(let i=0;i<e*t;i++)r[i*2]=Math.round(Math.min(1,o[i])*255),r[i*2+1]=Math.round(Math.min(1,s[i]/kp)*255);let n=new Ea.DataTexture(r,e,t,Ea.RGFormat,Ea.UnsignedByteType);return n.minFilter=Ea.LinearFilter,n.magFilter=Ea.LinearFilter,n.generateMipmaps=!1,n.wrapS=n.wrapT=Ea.ClampToEdgeWrapping,n.colorSpace=Ea.NoColorSpace,n.needsUpdate=!0,jn.uContactMap.value=n,n}var ws,Is,kp,Cp,jn,vl,gl=ve(()=>{_t();ws=.25,Is=[0,64],kp=.6,Cp=[Math.sin(70*Math.PI/180),-Math.cos(70*Math.PI/180)],jn={uContactMap:{value:null},uContactBounds:{value:new Ea.Vector4(aa[0],Is[0],aa[1],Is[1])}},vl=`
#ifndef BEACH_CONTACT
#define BEACH_CONTACT
uniform sampler2D uContactMap;
uniform vec4 uContactBounds;
vec2 contactAt(float s, float n) {
  vec2 uv = vec2((s - uContactBounds.x) / (uContactBounds.z - uContactBounds.x),
                 (n - uContactBounds.y) / (uContactBounds.w - uContactBounds.y));
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return vec2(0.0);
  vec2 t = texture(uContactMap, uv).rg;
  return vec2(t.r, t.g * ${kp.toFixed(2)});
}
#endif
`});var xl,Oc=ve(()=>{po();xl=ds+`
#ifndef BEACH_NEAR_LENS_READ
#define BEACH_NEAR_LENS_READ
float wv_lensSurface(ivec4 region, vec4 tile, vec2 xz, float outside) {
  if (tile.w < 0.5) return outside;
  vec2 g = (xz - tile.xy) / tile.z - 0.5;
  vec2 n = vec2(region.zw - 1);
  float edge = min(min(g.x, g.y), min(n.x - g.x, n.y - g.y));   // texels to the tile's edge
  if (edge <= 0.0) return outside;
  ivec2 i = ivec2(g);
  vec2 f = g - vec2(i);
  float a = da_block(region, i).x, b = da_block(region, i + ivec2(1, 0)).x;
  float c = da_block(region, i + ivec2(0, 1)).x, d = da_block(region, i + ivec2(1, 1)).x;
  return mix(outside, mix(mix(a, b, f.x), mix(c, d, f.x), f.y), smoothstep(0.0, 8.0, edge));
}
#endif
`});function Qb(){let a=We(4242),e=[],t=(s,r,n)=>{let i=r[0]-s[0],l=r[1]-s[1],c=Math.hypot(i,l);e.push([[s[0],s[1],i/c,l/c],[c,n.stride,n.amp,n.wl],[a()*6.28,n.age,n.depth,a()<.5?0:1]])},o=[{n:27,z0:-110,z1:120,stride:.71,amp:.35,wl:11,age:.15,depth:.014},{n:33.5,z0:-90,z1:100,stride:.66,amp:.55,wl:8,age:.7,depth:.026},{n:38,z0:-70,z1:80,stride:.76,amp:.6,wl:13,age:.9,depth:.03}];for(let s of o){let r=a()<.5;for(let n=s.z0;n<s.z1;n+=40){let i=n,l=Math.min(n+40,s.z1),c=[Ft.at(i)+s.n,i],h=[Ft.at(l)+s.n,l];r&&([c,h]=[h,c]),t(c,h,s)}}for(let[s,r,n]of[[-17,6,.6],[8,-5,.4],[23,9,.85]])t([Ft.at(s)+41,s],[Ft.at(s+r)+24,s+r],{stride:.74,amp:.25,wl:9,age:n,depth:.024});return e}var wo,Fp,Gr,Gc,wl,bl,Us,yl,Sl,El,Tl=ve(()=>{_t();Qt();Io();Yi();Ns();xs();Oc();wo=a=>Number.isInteger(a)?a.toFixed(1):String(a),Fp=a=>`vec3(${a.map(wo).join(", ")})`;Gr=Qb(),Gc=a=>`vec4[${Gr.length}](${Gr.map(e=>`vec4(${e[a].map(t=>wo(+t.toFixed(4))).join(", ")})`).join(", ")})`,wl=Gn.dry,bl=Gn.wet,Us=Ga+Ro+xl+`
#ifndef BEACH_SAND
#define BEACH_SAND
precision highp sampler2DArray;
uniform sampler2DArray uSandA;   // photoscans, layers SD_DRY, SD_WET: albedo (sRGB), displacement
uniform sampler2DArray uSandB;   // the same layers: normal xy, roughness, 1
uniform vec4 uSandTex;      // x: textures loaded, y: texels per tile edge, z: 1 = lite (reflection pass)
uniform vec4 uSandPatch;    // centre x, z, hand-over radius, on
uniform float uSandUnderwater;  // water level (m) while the camera is under the water, else -1e4
uniform sampler2D uSandWaterEnv;   // the water surface tile (src/underwater): .x surface height (m)
uniform vec4 uSandWaterTile;       // its corner x, z, size (m), 1 while valid
uniform vec2 uSandWaterLevel;      // beyond it: the mean level, the tide (m); -1e4 when unset
uniform ivec4 uSandWaterLensRegion;  // the near patch's surface about the camera (nearPatch.js): its block in the data atlas
uniform vec4 uSandWaterLensTile;   // its corner x, z, texel (m), 1 while the patch is drawn
uniform sampler2DArray uPrintMap;  // the walker's footprints (sd_printTap)
uniform vec4 uPrintLevel[${Bo}];     // each level's centre x, z, 1 / size (m), 1 while drawn
uniform vec4 uPrintInfo;           // x: 1 once there are prints, y: how many uPrintRecent hold
uniform vec4 uPrintRecent[${ps}];    // the freshest prints: centre x, z, heading cos, sin
uniform vec4 uPrintRecentB[${ps}];   // their age (s), half length and width (m), halo strength
const int SD_PRINT_LEVELS = ${Bo}, SD_PRINT_RECENT = ${ps};
const float SD_PRINT_TEXEL = ${wo(yc)}, SD_PRINT_DEPTH = ${wo(Sc)}, SD_PRINT_RIM = ${wo(Ec)};

// How surely the sand at P lies under the water (0..1), by the same surface
// the underwater view uses (uw_surfaceTrue): near the camera the near
// patch's, short waves and ripples included; then the surface tile about
// the camera, handed over to the mean level over a ring 0.3-0.45 of its
// edge; beyond it, only sand
// under the tide is surely under water (the swash band above it comes and
// goes, and the swash's wetness covers it). Under the swash's thin film
// (a few centimetres) the sand keeps its glaze: the film and the glaze
// read as one sheet, and a step in the sheen there drew the bore's front
// as a hard line.
float sd_submerged(vec3 P) {
  float tide = uSandWaterLevel.y;
  float sub = smoothstep(tide + 0.05, tide - 0.15, P.y) * step(P.y, uSandWaterLevel.x);
  vec2 uv = (P.xz - uSandWaterTile.xy) / uSandWaterTile.z;
  float inTile = uSandWaterTile.w * (1.0 - smoothstep(0.3, 0.45, length(uv - 0.5)));
  if (inTile > 0.0) {
    float surf = wv_lensSurface(uSandWaterLensRegion, uSandWaterLensTile, P.xz, texture(uSandWaterEnv, uv).x);
    sub = mix(sub, smoothstep(0.03, 0.15, surf - P.y), inTile);
  }
  return sub;
}
// uWaveBeachGrid (declared by WAVE_FIELD_GLSL) is bound through sandUniforms
// from the shared WaveField; the beach table is in the data atlas.

// The ground height the swash model works on at P: waves' accurate beach-face
// table where it covers, else P.y. Far from the observer the terrain mesh is
// faceted over metres, and run-up, wipe and foam lines evaluated on its
// interpolated height would follow the facets in straight lines.
float sandSwashGround(vec3 P) {
  if (uWaveBeachGrid.y <= 0.0) return P.y;
  float ok;
  float g = wv_beachGround(P.xz, ok);
  return mix(P.y, g, ok);
}

const float SD_DRY = 0.0, SD_WET = 1.0;   // layers of uSandA / uSandB
const float SD_DRY_SIZE = ${wo(wl.size)};
const float SD_DRY_H = ${wo(wl.hScale)};
const float SD_DRY_HMEAN = ${wo(wl.hMean)};
const vec3 SD_DRY_MEAN = ${Fp(wl.meanLin)};
const float SD_WET_SIZE = ${wo(bl.size)};
const float SD_WET_H = ${wo(bl.hScale)};
const float SD_WET_HMEAN = ${wo(bl.hMean)};
const vec3 SD_WET_MEAN = ${Fp(bl.meanLin)};
// The onshore wind blows toward azimuth 65 deg; ripple crests lie across it.
const vec2 SD_WIND = vec2(0.9063, -0.4226);
const int SD_NTRAIL = ${Gr.length};
// The shading's noise, from one fbm2 call site (every inlined call site
// adds to the program link, a stall on the GPU thread; fbm2(p, 1) is
// vnoise2(p) exactly): job k is fbm2(P.xz * SD_N[k].x + SD_N[k].yz,
// int(SD_N[k].w)), except the jobs from SD_N_WRACK_LINE on, whose points
// sandSurfaceD gives. The last two follow the heavy-mineral laminae, so they
// come after the two the laminae are made of.
const int SD_N_WN = 0, SD_N_WN2 = 1, SD_N_MID = 2, SD_N_LOBES = 3, SD_N_TANGLE = 4, SD_N_KELP = 5, SD_N_MICRO = 6,
  SD_N_LEVEL = 7, SD_N_BROAD = 8, SD_N_PALE = 9, SD_N_PEPPER = 10, SD_N_LOBE_A = 11, SD_N_LOBE_B = 12, SD_N_LOBE_C = 13,
  SD_N_DAMP = 14, SD_N_FEATHER = 15, SD_N_BITS = 16, SD_N_GRAIN = 17,
  SD_N_WRACK_LINE = 18, SD_N_WRACK_BAND = 19, SD_N_LAMINAE = 20, SD_N_PIECE = 21, SD_NN = 22;
const vec4 SD_N[SD_NN] = vec4[SD_NN](
  vec4(1.0 / 3.5, 2.0, 2.0, 1.0),      // SD_N_WN, SD_N_WN2: the laminae's wander
  vec4(1.0 / 11.0, 0.0, 0.0, 1.0),
  vec4(1.0 / 2.7, 0.0, 0.0, 3.0),      // SD_N_MID: macro colour
  vec4(1.0 / 1.3, 9.0, 9.0, 3.0),      // SD_N_LOBES: ragged swash reach
  vec4(1.0 / 0.35, 3.0, 3.0, 3.0),     // SD_N_TANGLE: kelp wrack
  vec4(1.0 / 0.22, 11.0, 11.0, 3.0),   // SD_N_KELP: kelp bits
  vec4(7.0, 3.0, 3.0, 2.0),            // SD_N_MICRO: drained micro-topography
  vec4(1.7, 5.0, 5.0, 3.0),            // SD_N_LEVEL: water level in it
  vec4(1.0 / 23.0, 3.7, 3.7, 1.0),     // SD_N_BROAD: macro colour
  vec4(1.0 / 9.0, 0.0, 0.0, 1.0),      // SD_N_PALE: pale upper back beach
  vec4(90.0, 0.0, 0.0, 1.0),           // SD_N_PEPPER: dark mineral flecks
  vec4(1.0 / 12.0, 0.0, 0.0, 1.0),     // SD_N_LOBE_A, _B, _C: swash lobes
  vec4(1.0 / 5.0, 0.0, 0.0, 1.0),
  vec4(4.0, 0.0, 0.0, 1.0),
  vec4(1.0 / 6.0, 0.0, 0.0, 1.0),      // SD_N_DAMP: damp sand's reach
  vec4(3.0, 0.0, 0.0, 1.0),            // SD_N_FEATHER: laminae edges
  vec4(7.0, 0.0, 0.0, 1.0),            // SD_N_BITS: twigs and crumbs
  vec4(40.0, 0.0, 0.0, 1.0),           // SD_N_GRAIN: drained micro-topography
  vec4(0.0, 0.0, 0.0, 1.0),            // SD_N_WRACK_LINE, _BAND: kelp wrack line
  vec4(0.0, 0.0, 0.0, 1.0),
  vec4(0.0, 0.0, 0.0, 2.0),            // SD_N_LAMINAE: heavy-mineral patches
  vec4(0.0, 0.0, 0.0, 1.0));           // SD_N_PIECE: laminae pieces
const vec4 SD_TA[${Gr.length}] = ${Gc(0)};
const vec4 SD_TB[${Gr.length}] = ${Gc(1)};
const vec4 SD_TC[${Gr.length}] = ${Gc(2)};

float sd_sat(float x) { return clamp(x, 0.0, 1.0); }
// 1 while a feature of size s (m) is resolved at sampling interval w (m).
float sd_lod(float w, float s) { return 1.0 - smoothstep(0.3, 1.2, w / s); }
vec2 sd_rot(vec2 cs, vec2 d) { return vec2(cs.x * d.x - cs.y * d.y, cs.y * d.x + cs.x * d.y); }
vec2 sd_rotT(vec2 cs, vec2 d) { return vec2(cs.x * d.x + cs.y * d.y, cs.x * d.y - cs.y * d.x); }

// ---- Hex tiling (Mikkelsen 2022, "Practical Real-Time Hex-Tiling") ----
// Three randomly offset and rotated copies of the tile blended over a
// triangle grid, so no repeat is visible.
struct SdHex { vec2 q1; vec2 q2; vec2 q3; vec2 r1; vec2 r2; vec2 r3; vec3 w; };

vec2 sd_hexUV(vec2 uv, vec2 v, int seed, out vec2 cs) {
  ivec2 iv = ivec2(v);
  float a = 6.2831853 * hash3i(ivec3(iv, seed));
  cs = vec2(cos(a), sin(a));
  vec2 cen = vec2(v.x + 0.5 * v.y, 0.8660254 * v.y) / 3.4641016;
  return sd_rot(cs, uv - cen) + cen + vec2(hash3i(ivec3(iv, seed + 1)), hash3i(ivec3(iv, seed + 2)));
}

SdHex sd_hex(vec2 uv, int seed) {
  SdHex H;
  vec2 st = uv * 3.4641016;
  vec2 sk = vec2(st.x, -0.57735027 * st.x + 1.15470054 * st.y);
  vec2 bf = floor(sk);
  vec3 t = vec3(sk - bf, 0.0);
  t.z = 1.0 - t.x - t.y;
  float s = step(0.0, -t.z);
  float s2 = 2.0 * s - 1.0;
  vec3 w = vec3(-t.z * s2, s - t.y * s2, s - t.x * s2);
  H.q1 = sd_hexUV(uv, bf + vec2(s, s), seed, H.r1);
  H.q2 = sd_hexUV(uv, bf + vec2(s, 1.0 - s), seed, H.r2);
  H.q3 = sd_hexUV(uv, bf + vec2(1.0 - s, s), seed, H.r3);
  H.w = w * w * w;
  return H;
}

// Blend weights: the hex weights, favouring the higher sample (a height blend).
vec3 sd_hexW(vec3 w, vec3 h) {
  vec3 W = w * pow(h + 0.2, vec3(3.0));
  return W / max(W.x + W.y + W.z, 1e-6);
}

// Photoscan sample, already turned into scene terms:
// alb = albedo / the set's mean (a ratio near 1), h = height (m, zero mean),
// g = surface slope (dh/dx, dh/dz), rough = the map's roughness.
struct SdTex { vec3 alb; float h; vec2 g; float rough; };

vec2 sd_slope(vec4 b) {
  vec2 n = b.rg * 2.0 - 1.0;
  float nz = sqrt(max(1.0 - dot(n, n), 0.04));
  return vec2(-n.x, n.y) / nz;
}

SdTex sd_texFS(sampler2DArray tA, sampler2DArray tB, float layer, vec2 xz, float size, float hScale, float hMean, vec3 meanLin, vec2 dx, vec2 dy, int seed) {
  vec2 uv = xz / size;
  vec2 gx = dx / size, gy = dy / size;
  SdHex H = sd_hex(uv, seed);
  vec4 a1 = textureGrad(tA, vec3(H.q1, layer), sd_rot(H.r1, gx), sd_rot(H.r1, gy));
  vec4 a2 = textureGrad(tA, vec3(H.q2, layer), sd_rot(H.r2, gx), sd_rot(H.r2, gy));
  vec4 a3 = textureGrad(tA, vec3(H.q3, layer), sd_rot(H.r3, gx), sd_rot(H.r3, gy));
  vec4 b1 = textureGrad(tB, vec3(H.q1, layer), sd_rot(H.r1, gx), sd_rot(H.r1, gy));
  vec4 b2 = textureGrad(tB, vec3(H.q2, layer), sd_rot(H.r2, gx), sd_rot(H.r2, gy));
  vec4 b3 = textureGrad(tB, vec3(H.q3, layer), sd_rot(H.r3, gx), sd_rot(H.r3, gy));
  vec3 hs = vec3(a1.a, a2.a, a3.a);
  vec3 W = sd_hexW(H.w, hs);
  SdTex o;
  o.alb = (W.x * a1.rgb + W.y * a2.rgb + W.z * a3.rgb) / meanLin;
  o.h = (dot(W, hs) - hMean) * hScale;
  o.g = W.x * sd_rotT(H.r1, sd_slope(b1)) + W.y * sd_rotT(H.r2, sd_slope(b2)) + W.z * sd_rotT(H.r3, sd_slope(b3));
  o.rough = dot(W, vec3(b1.b, b2.b, b3.b));
  return o;
}

// Height only, at an explicit mip level (vertex shader, shadow march).
float sd_texH(sampler2DArray tA, float layer, vec2 xz, float size, float hScale, float hMean, float lod, int seed) {
  SdHex H = sd_hex(xz / size, seed);
  vec3 hs = vec3(textureLod(tA, vec3(H.q1, layer), lod).a, textureLod(tA, vec3(H.q2, layer), lod).a, textureLod(tA, vec3(H.q3, layer), lod).a);
  return (dot(sd_hexW(H.w, hs), hs) - hMean) * hScale;
}

// ---- Where things are ----
struct SdCtx {
  float swashTex;   // 0 dry trampled set .. 1 swash-smoothed set
  float ripple;     // wind ripples
  float prints;     // footprints survive (above the reach of the swash)
  float marks;      // run-up marks
  float rill;       // backwash rills and rhomboid marks
  float lag;        // pebble and shell density per 9 cm cell
  float scatter;    // density of loose footprints of all ages (trampled upper beach)
  float band;       // the debris band just above the reach of the swash
  float runnel;     // cross-section of the creek runnel (1 on its bed)
  float runnelMargin; // damp sand either side of it
  vec2 down;        // unit downhill direction
  vec2 gy;          // base surface slope (dy/dx, dy/dz)
  float slope;      // |gy|
};

// The creek that cuts the bluff at z ~ -165 (geo.js) drains across the sand
// in a shallow runnel that meanders and widens toward the swash. Returns
// (bed 1 .. bank top 0, damp margin 0..1).
vec2 sd_runnel(vec2 xz, float nShore, float nToe) {
  float zc = -165.0 + 3.5 * sin(nShore / 7.0 + 1.0) + 1.6 * sin(nShore / 2.9 + 0.4);
  float hw = (0.55 + 1.1 * smoothstep(32.0, 3.0, nShore)) * (0.75 + 0.5 * vnoise2(vec2(nShore / 3.0, 7.0)));
  float d = abs(xz.y - zc) / hw + 0.3 * (vnoise2(xz * 1.3) - 0.5);
  float on = smoothstep(-0.2, -1.5, nToe) * smoothstep(-3.0, 1.0, nShore);
  return vec2(1.0 - smoothstep(0.25, 1.0, d), 1.0 - smoothstep(1.0, 1.9, d)) * on;
}

SdCtx sd_ctx(vec3 P, vec3 Nb, float nToe, float nShore) {
  SdCtx c;
  vec2 rn = abs(P.z + 165.0) < 14.0 ? sd_runnel(P.xz, nShore, nToe) : vec2(0.0);
  c.runnel = rn.x;
  c.runnelMargin = rn.y;
  float yn = P.y + 0.25 * (vnoise2(P.xz / 6.0) - 0.5);
  // The face is ~1:31 up to y ~0.45, then steepens to the berm. Swashes reach
  // 0.35-0.5 m; the damp band runs to ~1.1 m; above it the sand is dry.
  c.swashTex = smoothstep(1.05, 0.75, yn);
  c.scatter = smoothstep(0.95, 1.3, yn) * (1.0 - smoothstep(-1.2, -0.4, nToe));
  c.ripple = smoothstep(1.15, 1.45, yn) * smoothstep(0.4, 0.62, fbm2(P.xz / 9.0 + 4.0, 2)) * (1.0 - smoothstep(-3.0, -0.8, nToe));
  c.prints = smoothstep(0.58, 0.72, yn) * (1.0 - smoothstep(-1.2, -0.4, nToe));
  c.marks = smoothstep(0.5, 0.62, P.y) * smoothstep(1.15, 1.0, yn);
  c.rill = smoothstep(0.45, 0.25, P.y) * smoothstep(-0.18, 0.02, P.y);
  c.band = exp(-pow((yn - 0.78) / 0.14, 2.0)) * (0.5 + 0.5 * smoothstep(0.35, 0.6, vnoise2(vec2(P.z / 9.0, 2.0))));
  c.lag = 0.02 + 0.14 * c.band + 0.015 * c.scatter + 0.06 * smoothstep(0.2, 0.0, P.y);
  c.gy = -Nb.xz / max(Nb.y, 0.2);
  c.slope = max(length(c.gy), 0.02);
  float gl = length(Nb.xz);
  c.down = gl > 1e-4 ? Nb.xz / gl : vec2(-1.0, 0.0);
  return c;
}

// ---- Procedural relief (heights in metres; w = sampling interval) ----

// Wind ripples: ~10 cm wavelength, gentle upwind (stoss) faces and steep lee
// faces, crests that wander, fork and fade.
float sd_ripples(vec2 p, float w) {
  float lod = sd_lod(w, 0.035);
  if (lod <= 0.0) return 0.0;
  float ph = 6.2831853 * (dot(p, SD_WIND) / 0.105 + 1.7 * fbm2(p / 1.3 + 3.0, 2) + 0.35 * vnoise2(p / 0.33 + 1.0));
  float prof = sin(ph) - 0.33 * sin(2.0 * ph) + 0.1 * sin(3.0 * ph);
  float amp = 0.0024 * (0.45 + 0.55 * vnoise2(p / 0.9 + 5.0));
  return amp * prof * lod;
}

// One footprint in foot coordinates (x heel to toe, m), in units of its
// depth: a bowl, deeper under heel and ball, with a rim pushed up at the toe.
// age 0 = crisp (firm damp sand), 1 = slumped (loose dry sand).
float sd_print(vec2 q, float age) {
  float a = q.x / 0.13;
  float hw = mix(0.036, 0.052, smoothstep(-0.7, 0.3, a)) * (1.0 - 0.35 * smoothstep(0.8, 1.05, a)) * (1.0 + 0.25 * age);
  // Superellipse: blunt heel and toe rather than a pointed lens.
  vec2 e = abs(vec2(a, q.y / hw));
  float r = pow(pow(e.x, 2.6) + pow(e.y, 2.2), 0.42);
  float soft = mix(0.18, 0.55, age);
  float bowl = 1.0 - smoothstep(1.0 - soft, 1.0 + 0.2 * age, r);
  float prof = 0.8 + 0.2 * smoothstep(0.3, 0.0, abs(abs(a) - 0.6));
  float rim = exp(-pow((r - 1.1 - 0.15 * age) / (0.12 + 0.15 * age), 2.0)) * (0.25 + 0.5 * smoothstep(0.2, 0.9, a));
  return -bowl * prof + 0.35 * rim;
}

// 1 along the trails' walked band, where wind ripples are erased.
float sd_trample(vec2 p) {
  float tr = 0.0;
  for (int i = 0; i < SD_NTRAIL; i++) {
    vec4 A = SD_TA[i], B = SD_TB[i], C = SD_TC[i];
    vec2 rel = p - A.xy;
    float u = dot(rel, A.zw);
    float vv = dot(rel, vec2(-A.w, A.z)) - B.z * sin(u * 6.2831853 / B.w + C.x);
    tr = max(tr, (1.0 - smoothstep(0.25, 0.8, abs(vv))) * smoothstep(-0.3, 0.5, u) * (1.0 - smoothstep(B.x - 0.5, B.x + 0.3, u)));
  }
  return tr;
}

float sd_footprints(vec2 p, float w) {
  float lod = sd_lod(w, 0.05);
  if (lod <= 0.0) return 0.0;
  float h = 0.0;
  for (int i = 0; i < SD_NTRAIL; i++) {
    vec4 A = SD_TA[i], B = SD_TB[i], C = SD_TC[i];
    vec2 rel = p - A.xy;
    float u = dot(rel, A.zw);
    if (u < -0.3 || u > B.x + 0.3) continue;
    float k2 = 6.2831853 / B.w;
    float mc = B.z * sin(u * k2 + C.x);
    float vv = dot(rel, vec2(-A.w, A.z)) - mc;
    if (abs(vv) > 0.3) continue;
    float head = atan(B.z * k2 * cos(u * k2 + C.x));
    float kf = floor(u / B.y);
    for (int j = 0; j < 2; j++) {
      float k = kf + float(j);
      float jit = hash3i(ivec3(int(k), i, 91)) - 0.5;
      float side = mod(k + C.w, 2.0) < 1.0 ? -1.0 : 1.0;
      vec2 q = vec2(u - k * B.y - 0.05 * jit, vv - side * (0.085 + 0.02 * jit));
      float ang = head + side * 0.12 + 0.1 * jit;
      vec2 fq = sd_rotT(vec2(cos(ang), sin(ang)), q);
      h += C.z * (0.8 + 0.4 * hash3i(ivec3(int(k), i, 92))) * sd_print(fq, C.y);
    }
  }
  return h * lod;
}

// Loose footprints of every age over the trampled upper beach: at most one
// per 0.6 m cell, random heading (mostly along the beach), crisp to
// wind-softened. Returns height; 'cover' says how much of p is inside one.
float sd_scatterPrints(vec2 p, float w, float density, out float cover) {
  cover = 0.0;
  float lod = sd_lod(w, 0.05);
  if (lod <= 0.0) return 0.0;
  vec2 cc = p / 0.6;
  vec2 b = floor(cc - 0.5);
  float h = 0.0;
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
    ivec2 ci = ivec2(b) + ivec2(i, j);
    if (hash3i(ivec3(ci, 51)) > density) continue;
    vec2 ctr = (vec2(ci) + 0.3 + 0.4 * vec2(hash3i(ivec3(ci, 52)), hash3i(ivec3(ci, 53)))) * 0.6;
    float ang = 1.5708 + 0.9 * (hash3i(ivec3(ci, 54)) - 0.5) + (hash3i(ivec3(ci, 56)) < 0.5 ? 0.0 : 3.14159);
    float age = hash3i(ivec3(ci, 55));
    vec2 q = sd_rotT(vec2(cos(ang), sin(ang)), p - ctr);
    float pr = sd_print(q, mix(0.25, 1.0, age));
    h += mix(0.018, 0.007, age) * (pr > 0.0 ? 0.5 * pr : pr);
    cover = max(cover, smoothstep(0.0, -0.4, pr));
  }
  return h * lod;
}

// Run-up marks: thin ridges of fine sand and foam residue along the highest
// reach of earlier swashes: overlapping seaward-convex scallops a few metres
// across, steep on the landward side, broken into pieces. 'dark' marks the
// heavy minerals left along them.
float sd_marks(vec3 P, SdCtx c, float w, out float dark) {
  dark = 0.0;
  float lod = sd_lod(w, 0.012);
  if (lod <= 0.0) return 0.0;
  float h = 0.0;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float lam = 3.0 + 2.5 * hash3i(ivec3(i, 7, 3));
    float ph = P.z / lam + fi * 1.37 + 0.4 * vnoise2(vec2(P.z / 9.0, fi));
    float scallop = 0.09 * sqrt(abs(sin(3.14159 * ph)));
    float lvl = 0.58 + 0.13 * fi + 0.1 * (vnoise2(vec2(P.z / 13.0, fi * 3.1)) - 0.5) + 0.6 * scallop;
    float dn = (P.y - lvl) / c.slope;
    float seg = smoothstep(0.45, 0.7, vnoise2(vec2(P.z / 2.5, fi * 7.7 + 1.0)));
    float ridge = dn < 0.0 ? exp(-pow(dn / 0.025, 2.0)) : exp(-pow(dn / 0.006, 2.0));
    h += 0.0018 * ridge * seg;
    dark = max(dark, ridge * seg);
  }
  dark *= lod;
  return h * lod;
}

// Lower beach face: rhomboid backwash marks (two families of low, short
// ridges about 28 deg off the fall line, irregularly spaced) and rills cut by
// the draining water, in separate patches.
float sd_backwash(vec2 p, SdCtx c, float w) {
  float lod = sd_lod(w, 0.03);
  if (lod <= 0.0) return 0.0;
  vec2 t = vec2(-c.down.y, c.down.x);
  float a = dot(p, t), d = dot(p, c.down);
  float which = smoothstep(0.4, 0.65, vnoise2(p / 3.0 + 11.0));
  float h = 0.0;
  if (which < 0.999) {
    float sc = 0.09 + 0.07 * vnoise2(p / 1.7 + 5.0);
    float rhomb = 0.0;
    for (int i = 0; i < 2; i++) {   // the two families, either side of the fall line
      float fi = float(i);
      vec2 f = c.down * 0.883 + t * (i == 0 ? 0.469 : -0.469);
      float q = dot(p, vec2(-f.y, f.x)) / sc + 1.1 * fbm2(p / 0.6 + 3.0 * fi, 2);
      float s = smoothstep(0.35, 0.7, vnoise2(vec2(dot(p, f) / 0.25, floor(q) * 1.7 + 9.0 * fi)));
      rhomb += pow(0.5 + 0.5 * cos(6.2831853 * q), 6.0) * s;
    }
    h += 0.0004 * rhomb * (1.0 - which);
  }
  if (which > 0.001) {
    float qr = a / 0.2 + 1.5 * fbm2(vec2(a / 0.8, d / 2.0) + 7.0, 2);
    float rill = pow(0.5 + 0.5 * cos(6.2831853 * qr), 4.0) * smoothstep(0.35, 0.7, vnoise2(vec2(a / 0.3, d / 0.5)));
    h -= 0.002 * rill * which;
  }
  return h * lod;
}

// Pebbles and shell bits: at most one per 9 cm cell, so one cell is enough.
// Returns height; cover (0..1) and col (linear albedo) for the shader.
float sd_pebble(vec2 p, float density, float w, out float cover, out vec3 col) {
  cover = 0.0; col = vec3(0.0);
  vec2 cc = p / 0.09;
  vec2 fc = floor(cc);
  ivec2 ci = ivec2(fc);
  if (hash3i(ivec3(ci, 31)) > density) return 0.0;
  float rr = mix(0.004, 0.017, pow(hash3i(ivec3(ci, 35)), 1.7));
  float lod = sd_lod(w, rr);
  if (lod <= 0.0) return 0.0;
  vec2 ctr = 0.28 + 0.44 * vec2(hash3i(ivec3(ci, 32)), hash3i(ivec3(ci, 33)));
  float an = 6.2831853 * hash3i(ivec3(ci, 36));
  vec2 d = sd_rotT(vec2(cos(an), sin(an)), (cc - fc - ctr) * 0.09);
  d.y /= mix(0.55, 1.0, hash3i(ivec3(ci, 37)));
  float q = length(d) / rr;
  if (q >= 1.0) return 0.0;
  float kind = hash3i(ivec3(ci, 34)), t = hash3i(ivec3(ci, 38));
  float h;
  if (kind < 0.3) {
    // Shell fragment: a thin curved plate; white, lilac or mussel blue-black.
    h = 0.0012 + 0.0022 * (1.0 - q * q);
    col = t < 0.5 ? vec3(0.62, 0.58, 0.5) : (t < 0.8 ? vec3(0.42, 0.36, 0.42) : vec3(0.05, 0.06, 0.09));
  } else {
    // Granitic pebble, partly buried: grey, pink feldspar, quartz, dark.
    h = rr * (0.75 * sqrt(1.0 - q * q) - 0.25);
    col = t < 0.35 ? vec3(0.22, 0.21, 0.2) : (t < 0.6 ? vec3(0.34, 0.2, 0.16) : (t < 0.8 ? vec3(0.55, 0.54, 0.5) : vec3(0.04, 0.04, 0.04)));
  }
  cover = (1.0 - smoothstep(0.85, 1.0, q)) * lod;
  return max(h, 0.0) * lod;
}

// ---- The walker's footprints (footprints.js) ----
// A clipmap about the camera: SD_PRINT_LEVELS layers of 1024 texels,
// SD_PRINT_TEXEL m a texel at the finest, twice that at each level up. r: the
// press's depth (x SD_PRINT_DEPTH m), g: clumps of sand thrown out of it, b:
// the rim and the clumps' height (x SD_PRINT_RIM m), a: the floor of a print
// made in wet sand. The texel at xz for sampling interval w: from the finest
// level that holds xz and resolves w, faded into the next over each level's
// outer rim and as w outgrows its texels.
vec4 sd_printTap(vec2 xz, float w) {
  if (uPrintInfo.x < 0.5) return vec4(0.0);
  float kw = log2(max(0.5 * w / SD_PRINT_TEXEL, 1.0));
  vec4 acc = vec4(0.0);
  float got = 0.0;
  for (int k = 0; k < SD_PRINT_LEVELS; k++) {
    float fk = float(k);
    vec4 L = uPrintLevel[k];
    vec2 uv = (xz - L.xy) * L.z + 0.5;
    vec2 a = abs(uv - 0.5);
    float edge = max(a.x, a.y);
    if (fk + 1.0 <= kw || L.w < 0.5 || edge > 0.495) continue;
    float f = (1.0 - smoothstep(0.42, 0.495, edge)) * min(fk + 1.0 - kw, 1.0);
    acc += (1.0 - got) * f * textureLod(uPrintMap, vec3(uv, fk), 0.0);
    got += (1.0 - got) * f;
    if (got > 0.999) break;
  }
  return acc;
}

// Height of all the procedural relief; also the run-up marks' heavy minerals
// (markDark), the pebble there (pebCover, pebCol) and the walker's prints
// (print, sd_printTap) for the shading. A foot flattens the relief it presses
// into. Every call site inlines the whole of it (a tenth of a second of
// program link each), so the fragment shader calls it from one loop.
float sd_procH(vec3 P, SdCtx c, float w, out float markDark, out float pebCover, out vec3 pebCol, out vec4 print) {
  print = sd_printTap(P.xz, w);
  float keep = 1.0 - sd_sat(print.r * 25.0);
  float h = 0.0;
  if (c.prints > 0.001) h += c.prints * sd_footprints(P.xz, w);
  float inPrint = 0.0;
  if (c.scatter > 0.001) h += c.scatter * sd_scatterPrints(P.xz, w, 0.45, inPrint);
  if (c.ripple > 0.001) h += c.ripple * (1.0 - c.prints * sd_trample(P.xz)) * (1.0 - inPrint) * sd_ripples(P.xz, w);
  markDark = 0.0;
  if (c.marks > 0.001) h += c.marks * sd_marks(P, c, w, markDark);
  if (c.rill > 0.001) h += c.rill * sd_backwash(P.xz, c, w);
  h -= 0.06 * c.runnel * c.runnel * (3.0 - 2.0 * c.runnel);
  h += sd_pebble(P.xz, c.lag, w, pebCover, pebCol);
  pebCover *= keep;
  return h * keep + print.b * SD_PRINT_RIM - print.r * SD_PRINT_DEPTH;
}

// Photoscan height at P for sampling interval w.
float sd_texHeight(vec2 xz, SdCtx c, float w) {
  if (uSandTex.x < 0.5) return 0.0;
  float lod = log2(max(w * uSandTex.y / SD_DRY_SIZE, 1.0));
  float hd = c.swashTex < 0.999 ? sd_texH(uSandA, SD_DRY, xz, SD_DRY_SIZE, SD_DRY_H, SD_DRY_HMEAN, lod, 11) : 0.0;
  float hw = c.swashTex > 0.001 ? sd_texH(uSandA, SD_WET, xz, SD_WET_SIZE, SD_WET_H, SD_WET_HMEAN, lod, 23) : 0.0;
  return mix(hd, hw, c.swashTex);
}

float sandDisplacement(vec3 P, vec3 Nb, float nToe, float nShore, float spacing) {
  SdCtx c = sd_ctx(P, Nb, nToe, nShore);
  float w = 2.0 * spacing;
  float dk, pc; vec3 pcol; vec4 pt;
  float h = sd_procH(P, c, w, dk, pc, pcol, pt) + sd_texHeight(P.xz, c, w);
  // Within the swash's reach the relief stays at or below the base surface,
  // so it never pokes through the thin swash film the ocean draws.
  return mix(h, min(h, 0.0), smoothstep(0.7, 0.55, P.y));
}

// Relief (m) the near-field patch adds above its base surface at P, for
// other modules that set things on the sand (waves' foam blobs and bubbles).
// Band-limited to 2 cm, zero outside the patch and wherever the patch is off;
// excludes the stranded-foam height (add strandedFoamHeight for that).
// nShore: landward distance from the mean waterline. Assumes open beach
// (away from the bluff toe) and the 1:31 face's slope, which is exact to a
// millimetre or so on the swash zone. Needs sandUniforms; in a vertex
// shader #define SAND_VERTEX before SAND_GLSL.
float sandReliefHeight(vec3 P, float nShore) {
  if (uSandPatch.w < 0.5) return 0.0;
  float r = length(P.xz - uSandPatch.xy);
  float fade = 1.0 - smoothstep(uSandPatch.z - 3.0, uSandPatch.z - 0.4, r);
  if (fade <= 0.0) return 0.0;
  return fade * sandDisplacement(P, normalize(vec3(-0.032, 1.0, 0.0)), -10.0, nShore, 0.01);
}

// ---- Shading (fragment shaders only) ----
#ifndef SAND_VERTEX
// Tilt normal nrm by a height field h (m) over pos, from screen derivatives
// (call in uniform control flow). Used for the sand banked against driftwood.
vec3 sandBump(vec3 pos, vec3 nrm, float h) {
  vec3 sx = dFdx(pos), sy = dFdy(pos);
  vec3 r1 = cross(sy, nrm), r2 = cross(nrm, sx);
  float det = dot(sx, r1);
  vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  vec3 nn = abs(det) * nrm - grad;
  float l = length(nn);
  return l > 1e-12 ? nn / l : nrm;
}

struct SandOut {
  vec3 albedo;
  float rough;
  vec3 N;          // shading normal (world)
  float wet;       // sandWetness-based wetness 0..1
  float water;     // standing water film on the surface (backwash), 0..1
  float mirror;    // weight of the planar mirror in the specular
  float f0;        // Fresnel reflectance at normal incidence
  float shadow;    // micro-relief sun shadow (1 = lit)
  float h;         // relief height (m), for debugging
};

// Foam stranded by the backwash on the sand (waves' wv_foamAt, which
// strandedFoam and strandedFoamHeight of SWASH_GLSL wrap): x coverage and
// y freshness at Pb, as strandedFoam gives them; close up, where
// sandSurfaceD shades foam shadows, also z its height (m) at Pb and w 5 cm
// toward the sun, as strandedFoamHeight gives them. Pb: the shaded point on
// the swash model's ground (x, sandSwashGround, z); Nb, foot as for
// sandSurfaceD. Call in uniform control flow (it takes screen derivatives).
// The three evaluations share one call site in a loop of run-time length:
// each inlined copy of wv_foamAt costs the program link about 0.1 s.
vec4 sandFoam(vec3 Pb, vec3 Nb, float shoreT, float foot) {
  float fw = sqrt(length(dFdx(Pb.xz)) * length(dFdy(Pb.xz)));
  vec2 Ld = uSunDir.xz / max(length(uSunDir.xz), 1e-6);
  vec2 gy = -Nb.xz / max(Nb.y, 0.2);
  vec3 toSun = vec3(Ld.x, dot(gy, Ld), Ld.y) * 0.05;
  int n = uSandTex.z < 0.5 && uSunDir.y > -0.02 && shoreT > -0.5 && foot < 0.005 ? 3 : 1;
  vec4 r = vec4(0.0);
  for (int j = 0; j < n; j++) {
    vec4 f = wv_foamAt(j == 2 ? Pb + toSun : Pb, shoreT, j == 0 ? fw : 0.0, false);
    // TODO: replace with wv_foamHeight(f) from swash.glsl.js
    float h = 0.03 * f.x * (0.35 + 0.65 * f.z) * (0.4 + 0.6 * f.y);   // as strandedFoamHeight
    if (j == 0) r.xy = f.xy; else if (j == 1) r.z = h; else r.w = h;
  }
  return r;
}

// Bubble relief of stranded foam (m), for the shading normal.
float sandFoamHeight(vec4 foam) { return 0.004 * foam.x * (0.5 + 0.5 * foam.y); }

// dx, dy: screen derivatives of P.xz; foot: pixel footprint (m). Taking them
// as arguments lets callers branch around this function. Nt is the normal
// the sand's relief is shaded on: Nb tilted by larger shapes the base mesh
// does not have (sand banked against driftwood); zones and the shadow march
// keep to the base surface Nb.
// foam: sandFoam(), taken outside because it needs screen derivatives;
// sandFoamHeight() gives the height to fold into Nt.
SandOut sandSurfaceD(vec3 P, vec2 dx, vec2 dy, float foot, vec3 Nb, vec3 Nt, float baseY, float nToe, float nShore, float shoreT, vec4 foam) {
  SandOut o;
  float lite = uSandTex.z;
  // The base surface as the swash model has it, and P lifted with it.
  float dyS = sandSwashGround(vec3(P.x, baseY, P.z)) - baseY;
  vec3 Pb = vec3(P.x, baseY + dyS, P.z);
  vec3 Ps = P + vec3(0.0, dyS, 0.0);
  SdCtx c = sd_ctx(Pb, Nb, nToe, nShore);

  float fb[SD_NN];
  float wn = 0.0;   // the heavy-mineral laminae's wavy across-shore coordinate (below)
  for (int k = 0; k < SD_NN; k++) {
    if (k == SD_N_LAMINAE) wn = nShore + 1.2 * (fb[SD_N_WN] - 0.5) + 0.6 * sin(P.z / 5.0 + fb[SD_N_WN2] * 4.0);
    vec2 q = k == SD_N_WRACK_LINE ? vec2(P.z / 25.0, 4.0)
           : k == SD_N_WRACK_BAND ? vec2(P.z / 9.0, 1.0)
           : k == SD_N_LAMINAE ? vec2(P.z / 7.0, wn / 3.0)
           : k == SD_N_PIECE ? vec2(P.z / 3.0 + 0.4 * wn, floor(wn * 0.9) * 3.7)
           : P.xz * SD_N[k].x + SD_N[k].yz;
    fb[k] = fbm2(q, int(SD_N[k].w));
  }

  // Macro colour: broad patches and the pale wind-sorted upper back beach.
  float broad = fb[SD_N_BROAD];
  float mid = fb[SD_N_MID];
  vec3 dry = C_SAND_DRY * (0.9 + 0.12 * broad + 0.08 * (mid - 0.5) * 2.0);
  dry = mix(dry, C_SAND_PALE, 0.35 * smoothstep(2.2, 3.0, Pb.y) * fb[SD_N_PALE]);
  vec3 wetC = C_SAND_WET * (0.88 + 0.2 * broad + 0.1 * (mid - 0.5));

  // Photoscan detail, faded to its mean once a pixel covers several cm.
  vec3 ratio = vec3(1.0);
  vec2 gT = vec2(0.0);
  float hT = 0.0, texRough = 0.83;
  float texW = uSandTex.x * (1.0 - lite) * (1.0 - smoothstep(0.05, 0.14, foot));
  if (texW > 0.0) {
    SdTex td = SdTex(vec3(1.0), 0.0, vec2(0.0), 0.83), tw = SdTex(vec3(1.0), 0.0, vec2(0.0), 0.9);
    if (c.swashTex < 0.999) td = sd_texFS(uSandA, uSandB, SD_DRY, P.xz, SD_DRY_SIZE, SD_DRY_H, SD_DRY_HMEAN, SD_DRY_MEAN, dx, dy, 11);
    if (c.swashTex > 0.001) tw = sd_texFS(uSandA, uSandB, SD_WET, P.xz, SD_WET_SIZE, SD_WET_H, SD_WET_HMEAN, SD_WET_MEAN, dx, dy, 23);
    float m = c.swashTex;
    ratio = mix(vec3(1.0), mix(td.alb, tw.alb, m), texW);
    gT = mix(td.g, tw.g, m) * texW;
    hT = mix(td.h, tw.h, m);
    texRough = mix(td.rough, tw.rough, m);
  }
  // Recolour: the photo's brightness with a little of its own tint.
  float lr = dot(ratio, vec3(0.2126, 0.7152, 0.0722));
  vec3 tint = mix(vec3(lr), ratio, 0.35);
  dry *= tint;
  wetC *= tint;

  // Salt and pepper: black biotite and hornblende flecks.
  float fineLod = sd_lod(foot, 0.03);
  float pepper = smoothstep(0.8, 0.93, fb[SD_N_PEPPER]) * fineLod;
  dry = mix(dry, C_SAND_HEAVY * 0.6, pepper * mix(0.5, 0.25, texW));
  dry *= 1.0 - 0.06 * (1.0 - fineLod) * (1.0 - texW);

  // Wetness: the swash, the saturated zone below the water line, and damp
  // sand below the last high water.
  // The swash does not stop on a contour: its tongues and the cusps make the
  // reach ragged and lobed. Away from the moving film (which the ocean draws,
  // so its edge must match), read the wetness a little higher or lower.
  // (Both reads from one sandWetness call site.)
  float lobes = 0.07 * abs(sin(P.z / 4.2 + 3.0 * fb[SD_N_LOBE_A])) + 0.035 * abs(sin(P.z / 1.6 + 2.5 * fb[SD_N_LOBE_B])) - 0.06
              + 0.035 * (fb[SD_N_LOBES] - 0.5) + 0.012 * (fb[SD_N_LOBE_C] - 0.5);
  float film = 0.0;
  for (int k = 0; k < 2; k++) {
    float wk = sandWetness(Ps - vec3(0.0, float(k) * lobes, 0.0), shoreT);
    film = k == 0 ? wk : min(wk, 0.995);
    if (film >= 0.999 || Pb.y >= 1.0 || shoreT <= -0.5) break;
  }
  float under = smoothstep(0.15, -0.05, P.y);
  float damp = smoothstep(1.15, 0.6, Pb.y + 0.2 * (fb[SD_N_DAMP] - 0.5));
  float wet = max(max(film, under), max(0.75 * damp, max(0.6 * smoothstep(0.0, 0.5, c.runnel), 0.5 * c.runnelMargin)));
  vec3 sand = mix(dry, wetC, wet);

  // Heavy-mineral laminae: thin dark wavy bands on the lower foreshore, a
  // few metres long, left by the backwash.
  float face = smoothstep(0.08, 0.3, Pb.y) * smoothstep(1.0, 0.6, Pb.y);
  float lam = abs(fract(wn * 0.9) - 0.5);
  float hmPatch = smoothstep(0.55, 0.8, fb[SD_N_LAMINAE]);
  // Pieces a few metres long with feathered edges, not continuous lines.
  float piece = smoothstep(0.35, 0.65, fb[SD_N_PIECE]);
  float feather = 0.08 + 0.12 * fb[SD_N_FEATHER];
  float streak = (1.0 - smoothstep(0.02, feather, lam)) * face * hmPatch * piece * sd_lod(foot, 0.3);
  float streakAvg = 0.08 * face * hmPatch * (1.0 - sd_lod(foot, 0.3));
  // Fine laminae inside the bands, a few mm apart, where they are resolved.
  float fineLam = (1.0 - smoothstep(0.1, 0.3, abs(fract(wn * 9.0) - 0.5))) * sd_lod(foot, 0.02);
  sand = mix(sand, C_SAND_HEAVY, max(streak * (0.3 + 0.3 * fineLam), streakAvg));

  // Procedural relief: its height and slope (forward differences) at P, and
  // close up, for the micro shadows, its height at five points 2.4-38 cm
  // toward the sun: the low sun drops ripple, footprint and lump shadows
  // several centimetres long. One sd_procH call site, in a loop of run-time
  // length (so the compiler keeps a single copy).
  float h0 = 0.0, hx = 0.0, hz = 0.0;
  vec2 gP = vec2(0.0);
  float markDark = 0.0, pebCover = 0.0;
  vec3 pebCol = vec3(0.0);
  vec4 print = vec4(0.0);
  float shadow = 1.0;
  float shW = 1.0 - smoothstep(0.004, 0.012, foot);
  int nRelief = foot < 0.06 && lite < 0.5 ? (shW > 0.0 && uSunDir.y > -0.02 ? 8 : 3) : 0;
  vec2 Ld = uSunDir.xz / max(length(uSunDir.xz), 1e-6);
  float LdY = dot(c.gy, Ld);
  float rise = uSunDir.y / max(length(uSunDir.xz), 1e-3) - LdY;
  float e = clamp(foot, 0.002, 0.03);
  for (int j = 0; j < nRelief; j++) {
    float d = 0.012 * exp2(float(j - 2));   // j >= 3: 2.4, 4.8 ... 38 cm
    vec3 Q = j == 0 ? Pb : j == 1 ? Pb + vec3(e, c.gy.x * e, 0.0) : j == 2 ? Pb + vec3(0.0, c.gy.y * e, e) : Pb + vec3(Ld.x, LdY, Ld.y) * d;
    float w = j < 3 ? foot : 0.3 * d;
    float dk, pc; vec3 pcol; vec4 pt;
    float hq = sd_procH(Q, c, w, dk, pc, pcol, pt);
    if (j == 0) { h0 = hq; markDark = dk; pebCover = pc; pebCol = pcol; print = pt; }
    else if (j == 1) hx = hq;
    else if (j == 2) hz = hq;
    else {
      hq += sd_texHeight(Q.xz, c, w);
      float above = h0 + hT + d * rise - hq;
      shadow = min(shadow, sd_sat(0.5 + above / (0.002 + 0.0093 * d)));
    }
  }
  if (nRelief > 0) gP = vec2(hx - h0, hz - h0) / e;
  sand = mix(sand, C_SAND_HEAVY * 0.6, 0.25 * markDark * c.marks);

  // The walker's footprints: in dry sand the damper sand from under the
  // surface, in the press and in the clumps thrown out of it; the floor of a print in wet
  // sand, where the water the foot squeezed out wells back in (darker, with
  // a sheen); and about a fresh step in wet sand its dilatancy halo (the
  // sheared grains' packing opens and draws the surface water into the
  // pores, so the sand pales for a second or two until the water returns).
  float pale = 0.0, printWet = 0.0;
  if (uPrintInfo.x > 0.5) {
    float ramp = 1.0;
    for (int i = 0; i < SD_PRINT_RECENT; i++) {
      if (float(i) >= uPrintInfo.y) break;
      vec4 A = uPrintRecent[i], B = uPrintRecentB[i];
      vec2 d = P.xz - A.xy;
      float halo = 1.0 - smoothstep(0.9, 1.6, length(vec2(dot(d, A.zw), dot(d, vec2(-A.w, A.z))) / B.yz));
      pale = max(pale, B.w * halo * smoothstep(0.0, 0.12, B.x) * (1.0 - smoothstep(0.7, 2.5, B.x)));
      ramp = min(ramp, mix(1.0, smoothstep(0.5, 2.2, B.x), halo));
    }
    pale *= smoothstep(0.4, 0.8, wet);
    printWet = print.a * ramp;
    float turned = max(print.g, sd_sat(print.r * 4.0)) * (1.0 - wet);   // damper sand from under the dry skin
    sand *= (1.0 + 0.45 * pale) * (1.0 - 0.22 * printWet) * (1.0 - 0.12 * turned);
    wet = max(wet * (1.0 - 0.5 * pale), printWet);
  }

  // Kelp wrack along the last high-tide line: small dark tangles, not a band.
  float wrackLine = 1.25 + 0.2 * (fb[SD_N_WRACK_LINE] - 0.5);
  float wrackBand = exp(-pow((Pb.y - wrackLine) / 0.12, 2.0)) * smoothstep(0.45, 0.7, fb[SD_N_WRACK_BAND]);
  float tangle = smoothstep(0.7, 0.82, fb[SD_N_TANGLE]);
  float wrack = wrackBand * tangle * sd_lod(foot, 0.15);
  sand = mix(sand, C_WRACK, wrack * 0.8 + wrackBand * 0.06 * (1.0 - sd_lod(foot, 0.15)));
  // Twigs and wood crumbs on the back beach near the bluff toe.
  float debrisZone = smoothstep(-14.0, -3.0, nToe);
  float bits = smoothstep(0.9, 0.95, fb[SD_N_BITS]) * sd_lod(foot, 0.08);
  sand = mix(sand, C_ROCK_DARK * 0.7, bits * debrisZone * 0.6);
  // Pebbles and shells, darker when wet.
  sand = mix(sand, pebCol * mix(1.0, 0.55, wet), pebCover);
  // Kelp bits in the debris band above the swash.
  float kelpBits = smoothstep(0.76, 0.86, fb[SD_N_KELP]) * c.band * sd_lod(foot, 0.06);
  sand = mix(sand, C_WRACK * 0.8, kelpBits * 0.85);

  // Foam stranded by the backwash: white and fresh, then yellow-grey as it
  // dissolves, with a faint shadow along its lacy edges.
  float fc = foam.x, ff = foam.y;
  sand *= 1.0 - 0.15 * fc * (1.0 - fc);
  sand = mix(sand, mix(vec3(0.55, 0.52, 0.45), vec3(0.8, 0.79, 0.76), ff), fc);

  // Water held in the surface after the backwash: a near mirror that breaks
  // up as it drains (grain tops, pebbles and ridges dry first). Under the
  // moving swash film the ocean draws the water surface itself.
  float underFilm = step(0.999, film);
  // A thin sheet of creek water runs down the runnel's bed.
  float fresh = max(smoothstep(0.5, 0.95, film) * (1.0 - underFilm), smoothstep(0.7, 0.92, c.runnel));
  float sat = smoothstep(0.3, 0.5, film) * (1.0 - underFilm);
  // The drying front is ragged: drainage varies over decimetres to metres.
  // Water stays longest in hollows and troughs; crests and grains dry first.
  // The swash-smoothed face is nearly flat, so give it the few-mm
  // micro-topography real drained sand has.
  float micro = 0.0016 * (fb[SD_N_MICRO] - 0.5) + 0.0008 * (fb[SD_N_GRAIN] - 0.5);
  float level = mix(-0.0035, 0.0045, fresh) + 0.003 * (fb[SD_N_LEVEL] - 0.5);
  float cover = smoothstep(-0.0012, 0.0012, level - (hT + h0 + micro)) * smoothstep(0.0, 0.2, fresh);
  cover = mix(cover, fresh * fresh * (3.0 - 2.0 * fresh), smoothstep(0.004, 0.03, foot));
  cover *= (1.0 - pebCover * (1.0 - fresh)) * (1.0 - fc);

  // Roughness: dry grains, damp, saturated (a soft dull sheen), water film.
  float rough = clamp(0.93 + 0.4 * (texRough - 0.83), 0.85, 1.0);
  rough = mix(rough, 0.8, 0.6 * damp * (1.0 - film));
  rough = mix(rough, 0.55, sat);
  rough = mix(rough, 0.6, under * (1.0 - film));
  rough = mix(rough, 0.04 + 0.14 * (1.0 - fresh), cover);
  rough = mix(rough, 0.55, underFilm);
  rough = mix(rough, mix(0.7, 0.35, ff), fc);
  rough = mix(mix(rough, 0.97, pale), 0.5, printWet * (1.0 - cover));

  // Shading normals: the sand's own relief; the water film follows only the
  // broader bed forms.
  // Bubble-scale relief on stranded foam (a few mm), close up only.
  float fl = sd_lod(foot, 0.004);
  if (foam.x > 0.01 && fl > 0.0) {
    float eb = 0.0015;
    vec2 q = P.xz * 260.0;
    vec3 b = vec3(0.0);   // here, eb along x, eb along z
    for (int k = 0; k < 3; k++) b += vec3(equal(ivec3(k), ivec3(0, 1, 2))) * vnoise2(q + vec2(k == 1 ? eb * 260.0 : 0.0, k == 2 ? eb * 260.0 : 0.0));
    gP += vec2(b.y - b.x, b.z - b.x) / eb * 0.0007 * foam.x * fl;
  }
  // The water also carries the waves' close-range ripples (the sheen the
  // backwash leaves shimmers as they die out in it).
  vec2 bs = Nt.xz / max(Nt.y, 0.2);
  vec3 rs = rippleSample(P.xz, dx, dy);
  vec3 Ns = normalize(vec3(bs.x - gT.x - gP.x, 1.0, bs.y - gT.y - gP.y));
  vec3 Nw = normalize(vec3(bs.x - 0.6 * gP.x - 0.15 * gT.x - rs.y, 1.0, bs.y - 0.6 * gP.y - 0.15 * gT.y - rs.z));
  o.N = normalize(mix(Ns, Nw, cover));

  // Micro shadows (the relief's, marched above), and stranded foam's: it
  // stands up to 3 cm proud, and one test 5 cm toward the sun (sandFoam's
  // heights) gives the shadow it drops beside its edges and into its holes.
  if (nRelief > 3) {
    if (film > 0.45 && shoreT > -0.5 && foot < 0.005)
      shadow = min(shadow, sd_sat(0.5 + (h0 + hT + foam.z + 0.05 * rise - foam.w) / 0.004));
    shadow = mix(1.0, shadow, shW * (1.0 - cover));
  }

  o.albedo = sand;
  o.rough = rough;
  o.wet = wet;
  o.water = cover;
  o.mirror = max(cover, 0.5 * sat);
  // Fresh foam bubbles glint in the low sun.
  o.f0 = max(mix(mix(0.04, 0.02, max(cover, sat)), 0.005, underFilm), 0.04 * fc * ff);
  // Submerged sand has water, not air, above it: no gloss and no mirror
  // (sandF0Chunk turns the Fresnel rise off too); the ocean draws the
  // water's own surface. So too seen from above: in the shallows the sand's
  // sheen toward grazing caught the low sun beside the glitter path, and
  // the water-column tint turned it lime green; where the swash model's
  // table ends, the sheen's step showed through as a straight-edged patch.
  if (P.y < uSandUnderwater) { o.f0 = 0.0; o.mirror = 0.0; }
  else {
    float dry = 1.0 - sd_submerged(P);
    o.f0 *= dry;
    o.mirror *= dry;
  }
  o.shadow = shadow;
  o.h = hT + h0;
  return o;
}

#endif

// The patch draws the sand inside its hand-over radius; the terrain skips
// those fragments. The patch keeps a margin beyond these limits (see
// sandPatch.js), so the two always overlap rather than leave a gap.
bool sandPatchOwns(vec3 P, float nToe, float headland, float rock) {
  if (uSandPatch.w < 0.5) return false;
  vec2 d = P.xz - uSandPatch.xy;
  return dot(d, d) < uSandPatch.z * uSandPatch.z && nToe < -0.35 && headland < 0.2 && rock < 0.01;
}
#endif
`,yl=a=>`
material.specularColor = vec3(${a});
material.specularColorBlended = vec3(${a});
material.specularF90 = clamp(${a} / 0.005, 0.0, 1.0);`,Sl=(a,e,t)=>`
if (${a} > 0.001) radiance = mix(radiance, mirrorRadiance(${e}, ${t}, material.roughness), ${a});`,El=`outgoingLight = min(outgoingLight, vec3(3.0e4));
#include <opaque_fragment>`});var Vs,_l=ve(()=>{po();Vs=ds+`
#ifndef BEACH_MIRROR
#define BEACH_MIRROR
uniform sampler2D uMirrorTex;      // rgb premultiplied radiance, a coverage; mipmapped
uniform ivec4 uMirrorDepth;        // mirror camera depth, in the data atlas: block x, y, then the depth map's width, height
                                   // (wetReflection.js packs four depths along x into each texel)
uniform mat4 uMirrorViewProj;
uniform mat4 uMirrorInvViewProj;
uniform vec4 uMirrorParams;        // x on, y radians per texel, z top mip, w haze distance (m)
uniform samplerCube uMirrorSky;
uniform vec3 uMirrorSkyInfo;       // x 1 = cube bound, y x-flip, z top mip

vec3 mirrorSky(vec3 d, float rough) {
  d.y = max(d.y, 0.005);
  d = normalize(d);
  if (uMirrorSkyInfo.x > 0.5) return textureLod(uMirrorSky, vec3(uMirrorSkyInfo.y * d.x, d.y, d.z), rough * uMirrorSkyInfo.z).rgb;
  return mix(vec3(0.6, 0.5, 0.4), vec3(0.07, 0.14, 0.33), pow(d.y, 0.45));
}

// Depth-march steps (define before including to change; 0 treats every
// reflected object as distant).
#ifndef MR_STEPS
#define MR_STEPS 2
#endif
vec2 mr_uv(vec4 clip) { return clip.xy / clip.w * 0.5 + 0.5; }
bool mr_out(vec2 uv) { return any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0))); }

// The mirror's depth at texel ij.
float mr_depth(ivec2 ij) { return texelFetch(uDataAtlas, uMirrorDepth.xy + ivec2(ij.x >> 2, ij.y), 0)[ij.x & 3]; }

// Inverse distance along R from P to what the mirror saw around uv (0 for
// sky). The depth texture can only be read nearest, which made the reflection
// jump in blocks a mirror texel wide; this blends the four nearest texels'
// hits bilinearly instead (inverse distance, so sky texels blend in smoothly).
float mr_hitInv(vec3 P, vec3 R, vec2 uv) {
  vec2 sz = vec2(uMirrorDepth.zw);
  vec2 f = uv * sz - 0.5, i = floor(f), w = f - i;
  float acc = 0.0;
  for (int k = 0; k < 4; k++) {
    ivec2 o = ivec2(k & 1, k >> 1);
    ivec2 ij = clamp(ivec2(i) + o, ivec2(0), ivec2(sz) - 1);
    float d = mr_depth(ij);
    if (d >= 0.999999) continue;
    vec4 hw = uMirrorInvViewProj * vec4(vec3((vec2(ij) + 0.5) / sz, d) * 2.0 - 1.0, 1.0);
    acc += (o.x == 1 ? w.x : 1.0 - w.x) * (o.y == 1 ? w.y : 1.0 - w.y) / max(dot(hw.xyz / hw.w - P, R), 0.05);
  }
  return acc;
}

vec3 mirrorRadiance(vec3 P, vec3 N, float roughness) {
  vec3 V = normalize(cameraPosition - P);
  vec3 R = reflect(-V, N);
  // A normal tilted far enough sends the ray into the sand; graze instead.
  R.y = max(R.y, 0.004);
  R = normalize(R);
  vec3 sky = mirrorSky(R, roughness);
  if (uMirrorParams.x < 0.5) return sky;

  vec4 c = uMirrorViewProj * vec4(R, 0.0);
  if (c.w <= 1e-6) return sky;
  vec2 uv = mr_uv(c);
  float t = 1e5;
  for (int i = 0; i < MR_STEPS; i++) {
    if (mr_out(uv)) break;
    float inv = mr_hitInv(P, R, uv);
    if (inv <= 1e-5) break;
    t = max(1.0 / inv, 0.05);
    vec4 c2 = uMirrorViewProj * vec4(P + R * t, 1.0);
    if (c2.w <= 1e-6) break;
    uv = mr_uv(c2);
  }
  if (mr_out(uv)) return sky;

  // Blur: the reflection lobe's width at the hit, as seen by the mirror camera.
  float a = roughness * roughness;
  float lobe = 0.9 * a + 0.0015;
  float eye = length(cameraPosition - P);
  float ang = lobe * t / (t + eye);
  float lod = clamp(log2(max(ang / uMirrorParams.y, 1.0)), 0.0, uMirrorParams.z);
  vec4 m = textureLod(uMirrorTex, uv, lod);
  // Marine haze along the reflected path, toward the horizon sky.
  float haze = (1.0 - exp(-t / uMirrorParams.w)) * m.a;
  vec3 hz = mirrorSky(vec3(R.x, 0.03, R.z), 0.6);
  return mix(m.rgb, hz * m.a, haze) + sky * (1.0 - m.a);
}
#endif
`});var Rl,Al,Bc,Br,Ir,Ic,Pp,Ml,Cl,Dp,kl,Ur=ve(()=>{Ns();Gs();Bs();Vr();xs();Go();Rl=a=>Number.isInteger(a)?a.toFixed(1):String(a),Al=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
`,Bc=`
#ifndef BEACH_WATER_COLUMN
#define BEACH_WATER_COLUMN
vec3 wv_columnSigma(float turb) { return vec3(0.45, 0.09, 0.12) + turb * vec3(0.35, 0.12, 0.16); }
vec3 wv_columnTau(float turb, float z, float cosT) { return exp(-wv_columnSigma(turb) * z * (1.0 / max(cosT, 0.25) + 1.2)); }
float wv_columnMean(vec3 tau) { return dot(tau, vec3(0.25, 0.45, 0.3)); }
#endif
`,Br=`
uniform vec4 uWaveWind[${oc}];   // kx, kz, omega, amplitude (m)
uniform vec4 uWindChop;              // x: depth limit (the chop's height at most 0.4 x depth, as 1/m) (windRipples.js)
uniform vec4 uWindSea[${Oo}];      // the wind sea (windRipples.js): kx, kz, omega, slope amplitude
uniform vec4 uWindSeaTail[${Oo+2>>1}];   // components i.. and the capillary tail: slope variance, upwind minus crosswind (two entries per vec4)
uniform vec2 uWindDir;
uniform vec4 uWindParams;   // gust depth, slick floor, -, U10 (windRipples.js)
const float WV_FADE0 = 1.0, WV_FADE1 = 2.2;   // wv_resolved's fade (rad per sample)

// The footprint of one sample: dx, dy are the steps to the next sample
// across and down (screen derivatives of the world point, or a grid's
// spacing). Its narrowest width: no direction samples a wave more finely
// than half of it.
float wv_footprintNarrow(vec2 dx, vec2 dy) {
  return abs(dx.x * dy.y - dx.y * dy.x) / max(max(length(dx), length(dy)), 1e-6);
}
// Its extent along a unit horizontal axis u and across it (x, y): at a
// grazing view, long along the line of sight and narrow across it.
vec2 wv_footprintAxes(vec2 dx, vec2 dy, vec2 u) {
  vec2 v = vec2(-u.y, u.x);
  return vec2(abs(dot(dx, u)) + abs(dot(dy, u)), abs(dot(dx, v)) + abs(dot(dy, v)));
}

// Fraction of a wave component that the sampling resolves, from its phase
// change per sample step (radians) along the two footprint axes. It fades
// between 1 and 2.2 rad, wavelengths of about 6 and 3 samples. (Bruneton,
// Neyret & Holzschuch 2010 faded from 2.5 to 1 sample per wavelength; here,
// with plane waves and no supersampling, 1.5-3 rad drew the shortest
// ripples as crisp straight lines crossing in a fabric, and their
// highlights shimmered as pixel-sized speckle.)
float wv_resolved(vec2 k, vec2 dx, vec2 dy) {
  float pd = max(abs(dot(k, dx)), abs(dot(k, dy)));
  return 1.0 - smoothstep(WV_FADE0, WV_FADE1, pd);
}

// Short wind waves riding on the swell: (eta, d/dx, d/dz, unresolved slope
// variance). dx, dy: footprint of one sample (pixel or grid cell).
vec4 wv_wind(vec2 p, float t, float atten, vec2 dx, vec2 dy) {
  vec4 r = vec4(0.0);
  for (int i = 0; i < ${oc}; i++) {
    vec4 c = uWaveWind[i];
    float vis = wv_resolved(c.xy, dx, dy);
    float ph = dot(c.xy, p) - c.z * t + float(i) * 1.71;
    float a = c.w * atten;
    r.x += a * vis * sin(ph);
    r.yz += a * vis * cos(ph) * c.xy;
    r.w += (1.0 - vis * vis) * 0.5 * a * a * dot(c.xy, c.xy);
  }
  return r;
}

// Whitewater roller: where it sits on a crest (0..1).
float wv_roller(WvWave w) {
  // Starts at the lip when the crest breaks and spreads down the face and
  // back over the crest as the bore forms. Its size follows the crest's
  // own height, not the wavelength: a roller lies about 1.5 H down the
  // front face as it forms and ~2.5 H on a settled bore (Svendsen 1984;
  // Duncan 1981), never more than the face, and ~0.4-0.8 H back over the
  // crest. (Sized by the wavelength, a 1 m wave on a 13 s swell carried a
  // roller ~20 m long, a big wave's curtain.) In phase units of L.
  float front = min((1.5 + 1.0 * w.collapse) * w.H / w.L, w.delta * (0.12 + 1.15 * w.collapse)) + 0.003;
  float back = (0.4 + 0.4 * w.collapse) * w.H / w.L + 0.003;
  return w.brk * smoothstep(-front, -0.75 * front, w.v) * (1.0 - smoothstep(0.3 * back, back, w.v));
}

// --- Foam of the broken crests (crest.js FOAM) ---
// Each is the whiteness of the air a broken crest entrains with part of the
// energy it dissipates (wv_entrainedAir, wv_foamWhite); the sea state sets
// the crests' heights and so how much.

// The foam pattern's mean coverage at density 0.05, 0.1, .. 0.8 (measured
// over the resolved pattern below: its lace and billows thresholded at
// 1 - dens, with the thin foam's opacity), and its inverse: the density
// whose pattern covers c, so the foam drawn covers what the air's whiteness
// says, near and far.
const float WV_FOAM_PAT[16] = float[16](0.0, 0.0005, 0.005, 0.021, 0.051, 0.098, 0.159, 0.220, 0.278, 0.346, 0.459, 0.636, 0.826, 0.934, 0.978, 1.0);
float wv_foamDens(float c) {
  if (c <= 0.0) return 0.0;
  c = min(c, 1.0);
  for (int i = 1; i < 16; i++)
    if (c <= WV_FOAM_PAT[i]) return 0.05 * (float(i) + (c - WV_FOAM_PAT[i - 1]) / max(WV_FOAM_PAT[i] - WV_FOAM_PAT[i - 1], 1e-6));
  return 0.8;
}
float wv_foamCover(float dens) {
  float x = clamp(dens / 0.05 - 1.0, 0.0, 15.0);
  int i = int(min(floor(x), 14.0));
  return mix(WV_FOAM_PAT[i], WV_FOAM_PAT[i + 1], x - float(i));
}

// The beach's foam density for the approved look's density d (at the
// default sea) and the supply S (uWaveTide.w, 1 at the default sea): the
// pattern thresholded at it covers less where S < 1 (d S) and overlaps more
// where S > 1 (1 - (1 - d)^S). How opaque the foam that is drawn looks stays
// the approved look's (its opacity follows d, not this; see the pattern
// below): less supply leaves fewer, smaller pieces of the same foam, not
// fainter foam.
float wv_beachFoam(float d) {
  float S = uWaveTide.w;
  return S >= 1.0 ? 1.0 - pow(max(1.0 - d, 0.0), S) : d * S;
}

// Air (m^3 per m^2) the crest that last passed here left, age s ago, from
// its plume pl (wv_entrainedAir): (the plume still rising out, as seen
// through the surf's turbid water down to its mean depth and back; the
// residual foam the air that surfaced made, a share YIELD fed as the plume
// degasses and decaying over LIFE).
vec2 wv_trailAir(vec2 pl, float age) {
  float tb = max(pl.y, 0.05), tf = WV_FOAM_LIFE, d = tf - tb;
  float eb = exp(-age / tb), ef = exp(-age / tf);
  float res = abs(d) > 0.05 ? tf * (ef - eb) / d : age / tf * ef;
  return pl.x * vec2(eb * exp(-2.0 * WV_SURF_C * pl.y * WV_FOAM_RISE), WV_FOAM_YIELD * res);
}

// Foam density of the sea's broken crests at p, age s after the last crest
// passed: the roller, the crest's trail, the residual foam on the water, and
// the feather of a crest top starting to spill. roller: wv_roller (with the
// foam's ragged phase); plume, raft: mean-1 patchiness.
// The residual foam is what the bores carry in (wv_carriedFoam: the flux
// made where the sea's crests broke seaward of p, each part decayed over
// its travel time to p), spread over the water at the bores' speed here
// (1 / |grad T|); a bore that is breaking here (fresh) adds the residual
// of its own plume as it degasses (wv_trailAir). A depth-limited bore that
// broke further out makes no more of its own: on a small sea little is made
// out on the bars, so little arrives.
float wv_seaFoam(WvField f, WvWave w, vec2 p, float roller, float age, float plume, float raft) {
  // The roller, (1.5 + collapse) H long (wv_roller).
  float rollW = wv_foamWhite(wv_rollerAir(w.H, wv_plunge(f.S, w.H, w.ps), 1.5 + w.collapse));
  vec2 tr = w.passed * wv_trailAir(wv_entrainedAir(w.Hw, w.h, wv_plunge(f.S, w.Hw, w.ps)), age);
  float inside;
  vec4 sh = wv_shore(p.y, inside);
  float carried = wv_carriedFoam(inside > 0.5 ? max(sh.x - f.T, 0.0) : 1e4) * length(f.gT);
  float rafts = (tr.y * w.fresh + carried) * raft;
  float trail = 1.0 - (1.0 - wv_foamWhite(tr.x * plume)) * (1.0 - wv_foamWhite(rafts));
  float feather = smoothstep(0.86, 1.0, w.b) * (1.0 - w.brk) * (1.0 - smoothstep(0.0, 0.03, abs(w.v + 0.01)));
  return wv_foamDens(max(max(roller, feather) * rollW, trail));
}

// Lumpy height of the aerated roller (m) at p; octaves finer than the
// sample spacing sp fade out (the vertex grid must not alias them).
float wv_rollerLift(vec2 p, float t, float roller, float H, float sp) {
  if (roller < 0.01) return 0.0;
  float d = 1.0 - smoothstep(0.08, 0.2, sp);
  float n = 0.6 * vnoise3(vec3(p * 0.9, t * 0.6)) + 0.4 * mix(0.5, vnoise3(vec3(p * 2.3, t * 0.9 + 3.0)), d);
  return roller * min(H, 1.2) * (0.06 + 0.22 * n);
}

struct WvFilm {
  float on;     // 1 on the sandy beach's swash zone
  float zeta;   // swash edge elevation (m above MSL)
  float tau;    // s since the crest carrying the film reached the waterline
  float R;      // that crest's highest reach (m above MSL)
  float Rprev;  // the other of the two latest crests' reach
  float tUp;    // rise time (s)
  float dur;    // swash duration (s)
  float thick;  // film thickness over this ground (m), 0 if dry
  float strand; // foam this crest strands here as the film drains (density)
  float rise;   // vertical rise of its swash, backwash low to peak (m)
  float uncover;   // s after its arrival when the draining edge uncovers this ground
  float tauPrev;   // the previous crest's swash: s since its arrival ...
  float durPrev;   // ... and its duration (s)
  float m;         // index of the crest whose film this is
};

WvFilm wv_film(vec2 p, float g, float t) {
  WvFilm r;
  float tide = uWaveTide.x;
  r.on = 0.0; r.thick = 0.0; r.zeta = tide - 1.0; r.tau = 0.0; r.R = 0.0; r.Rprev = 0.0; r.tUp = 1.0; r.dur = 2.0; r.strand = 0.0;
  r.rise = 0.0; r.uncover = 0.0; r.tauPrev = 1e3; r.durPrev = 1.0; r.m = 0.0;
  if (g < tide - 1.5 || g > tide + 2.2) return r;
  float inside;
  vec4 sh = wv_shore(p.y, inside);
  if (inside < 0.5 || abs(p.x - sh.w) > 60.0) return r;
  float since = wv_shoreSince(sh, p.y, t);
  float m = floor(wv_crestCount(since).x);
  // A straight beach's contours are straight, and every edge below follows
  // one. The face is not that smooth: ridges and runnels of a few
  // centimetres a few metres long (cusps, swash bars) lobe the edges the
  // same way for every crest. Edges are tested against that ground.
  float gm = g + 0.05 * (0.6 * vnoise3(vec3(p.y / 3.3, p.x / 1.6, 31.7)) + 0.4 * vnoise3(vec3(p.y / 1.1, p.x / 0.7, 35.1)) - 0.5);
  // The film here is the newest swash that covers this ground: a new bore
  // runs up over the last one's backwash only as far as its own edge, and
  // above that the older film still drains (wv_foamAt's rule). The next
  // crest, still on its way to the waterline (tau < 0), already covers the
  // ground below its front, which climbs at the uprush's starting rate to
  // the backwash low it reaches at tau = 0. Picking one crest per
  // along-shore position, or letting the arriving crest cover everything
  // below that low at once, switched the whole cross-shore band at the z
  // where the crest arrived: a ruled line across the swash. Where none
  // covers it, the highest edge (the dry sand's limits).
  // (One call site in a loop: each inlined wv_crestSwash costs link time.)
  // (c and cn are set on every path: an uninitialised struct here showed
  // as rectangles of garbage.)
  WvSwash c = WvSwash(m, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 2.0);   // replaced in the loop's first pass
  WvSwash cn = c;
  float tau = 0.0, e = -1e3, tauN = 1e3;
  bool found = false;
  // (A bound the compiler cannot see, so it keeps one copy of the body.)
  int nk = uWaveSeaGrid.w > 0.5 ? 4 : 0;
  for (int k = 0; k < nk; k++) {
    WvSwash ck = wv_crestSwash(sh, m + 1.0 - float(k));
    float tk = since - ck.t;
    float ek = wv_swashEdge(ck, tk);
    if (tk < 0.0) ek += 2.0 * (ck.R - ck.lo) / ck.tUp * tk;
    // A bore's front is ragged: tongues and bays a metre or so across (a
    // few centimetres of elevation on this gentle face), a pattern per crest.
    if (tk < ck.tUp) ek += 0.1 * (0.6 * vnoise3(vec3(p * vec2(0.55, 0.4), ck.m * 3.1)) + 0.4 * vnoise3(vec3(p * 1.6, ck.m * 3.1 + 9.0)) - 0.5) * (1.0 - smoothstep(0.0, ck.tUp, tk));
    if (found) { cn = ck; tauN = tk; break; }
    // The latest crest to arrive (k = 1) still stands at its backwash low
    // after its swash; older ones count while their swash runs. That low
    // is the level the next crest's front reaches at its arrival, so the
    // hand-over is continuous.
    bool live = k <= 1 || tk < ck.dur;
    if (live && gm < ek) { c = ck; tau = tk; e = ek; cn = ck; found = true; }
    else if (live && k >= 1 && ek > e) { c = ck; tau = tk; e = ek; cn = ck; }
  }
  tau = max(tau, 0.0);
  r.R = wv_swashPeak(c);
  r.Rprev = wv_swashPeak(cn);
  r.tauPrev = tauN; r.durPrev = cn.dur;
  r.tau = tau; r.tUp = c.tUp; r.dur = c.dur; r.m = c.m;
  r.rise = c.R - c.lo;
  r.uncover = g < r.R ? wv_swashUncover(c, g) : c.tUp;
  vec2 tm = vec2(c.tUp, c.dur);
  // Foam gathering on the draining film where this crest will strand it
  // (strandedFoam in swash.glsl.js takes over once the sand is uncovered).
  if (tau > c.tUp && g < r.R)
    r.strand = wv_strandDensity(wv_strandParams(p.y, c.m, c.H0), r.R, g, p, c.m) * smoothstep(c.tUp, c.tUp + 1.5, tau);
  r.zeta = e;
  r.on = 1.0;
  r.thick = wv_filmThick(e - gm, tau, tm);
  return r;
}

// The water surface the ocean's vertex grid draws at p, for grid spacing sp
// (m): swell, wind waves and the roller's lift, or the swash film. Shared by
// the ocean's vertex shaders and the ripple environment pass, whose copy
// places the waterline when the camera is at or under the surface.
struct WvSurface {
  float y;       // surface height (m above MSL); below the ground where dry
  float g;       // ground
  vec2 grad;     // slope of the swell and wind waves
  float roller;  // whitewater roller (0..1)
  float film;    // 1 on the swash film
  float wet;     // 1 where there is water (sea or film) above the ground
};

// f, w, fm: the wave state at p (wv_field, wv_wave, wv_film).
WvSurface wv_surface(vec2 p, float t, float sp, WvField f, WvWave w, WvFilm fm) {
  // Fade geometric swell where the grid cannot resolve it (normals keep it).
  float fade = clamp(w.L / (5.0 * sp) - 1.0, 0.0, 1.0);
  float atten = smoothstep(0.2, 2.5, w.h) * min(1.0, uWindChop.x * w.h) * (1.0 - 0.8 * w.surf);
  WvSurface s;
  s.y = w.level; s.g = f.g; s.grad = vec2(0.0); s.roller = 0.0; s.film = 0.0;
  if (w.h > 0.0) {
    vec4 wind = wv_wind(p, t, atten, vec2(1.5 * sp, 0.0), vec2(0.0, 1.5 * sp));
    float roller = wv_roller(w);
    s.y += w.eta * fade + wind.x;
    s.y += wv_rollerLift(p, t, roller, w.H, sp) * fade;
    s.grad = w.grad * fade + wind.yz;
    s.roller = roller;
  }
  s.wet = w.h > 0.0 && s.y > f.g ? 1.0 : 0.0;
  if (fm.on > 0.5) {
    // Keep the swash band just above the sand so the fragment shader's
    // per-pixel test, not the triangle, decides where the film ends.
    if (fm.thick > 0.0) { s.y = max(s.y, f.g + fm.thick + 0.015); s.film = 1.0; s.wet = 1.0; }
    else if (f.g < max(fm.R, fm.Rprev) + 0.3) s.y = max(s.y, f.g + 0.012);
  }
  return s;
}

// The ground's slope at p, over 1.5 m (the swash film's tilt).
vec2 wv_groundGrad(vec2 p) {
  vec2 e = vec2(0.75, 0.0);
  return vec2(wv_ground(p + e.xy) - wv_ground(p - e.xy), wv_ground(p + e.yx) - wv_ground(p - e.yx)) / 1.5;
}

// Film or sea on top (0 sea, 1 film): the two are shaded differently, so the
// switch is blended over a few centimetres of height with a ragged edge (as a
// hard switch it drew a ruled line along each incoming bore's front).
float wv_filmShare(vec2 p, float t, float seaY, float filmY, float lobeN) {
  return smoothstep(-0.015, 0.015, filmY - seaY + 0.16 * (lobeN - 0.5) + 0.02 * (vnoise3(vec3(p * 1.7, t * 0.5)) - 0.5));
}

// The short wind sea (windRipples.js) at p: its height and resolved slope,
// and the slope covariance the pixel cannot resolve (xx, zz, xz, world).
struct WvShort { float h; vec2 slope; vec3 cov; float kCut; };

// Gusts (x) and slicks (y) as factors on the short waves' slopes: gusts
// roughen the sea in broad patches elongated along the wind and drifting
// with it; slicks smooth it in broad, soft-edged bands over about a quarter
// of it and leave the rest the clean surface Cox & Munk measured.
vec2 wv_windPatches(vec2 p, float t) {
  vec2 wd = uWindDir, wn = vec2(-wd.y, wd.x);
  vec2 q = vec2(dot(p, wd), dot(p, wn));   // along, across the wind (m)
  float gust = 1.0 + uWindParams.x * (vnoise3(vec3((q - vec2(2.5 * t, 0.0)) / vec2(60.0, 25.0), 4.0)) - 0.5);
  float slick = mix(uWindParams.y, 1.0, smoothstep(0.2, 0.4, vnoise3(vec3((q - vec2(0.4 * t, 0.0)) / vec2(90.0, 30.0), 9.0))));
  return vec2(gust, slick);
}

// Slope factor on a component of wavenumber k from the patches g. Ripples
// shorter than a few centimetres grow and die within seconds (viscous decay
// 1 / (2 nu k^2): 1.3 s at 1 cm, 32 s at 5 cm, 2 min at 10 cm), so a passing
// gust raises only them; a slick damps the 1-30 cm waves and leaves the
// longer ones.
float wv_patchFactor(float k, vec2 g) {
  return mix(1.0, g.x, smoothstep(63.0, 209.0, k)) * mix(1.0, g.y, smoothstep(10.0, 30.0, k));
}

// Filtered by the footprint dx, dy into normals and roughness (Bruneton,
// Neyret & Holzschuch 2010): each component fades out of the slope as the
// pixel stops resolving it, and its slope variance moves into the
// covariance along its direction. The components run long to short; once
// even the footprint's narrowest width cannot resolve one, it and the rest
// of the spectrum come from a table (upwind and crosswind) and the loop
// ends. atten: 0..1 from the water depth, breaking and the swell (the
// caller). kCut: the wavenumber where the resolved band stops.
WvShort wv_short(vec2 p, float t, float atten, vec2 dx, vec2 dy) {
  vec2 g = wv_windPatches(p, t);
  WvShort r;
  r.h = 0.0; r.slope = vec2(0.0); r.cov = vec3(0.0);
  float hmin = 0.5 * wv_footprintNarrow(dx, dy);
  float kMax = WV_FADE1 / max(hmin, 1e-6);
  int n = uWindSeaTail[0].x > 0.0 ? ${Oo} : 0;   // (a bound the compiler cannot see: one copy of the body)
  int i = 0;
  for (; i < n; i++) {
    vec4 c = uWindSea[i];
    float kk = length(c.xy);
    if (kk > kMax) break;
    vec2 kd = c.xy / kk;
    float s = c.w * atten * wv_patchFactor(kk, g);
    float vis = wv_resolved(c.xy, dx, dy);
    if (vis > 0.0) {
      float ph = dot(c.xy, p) - c.z * t + float(i) * 2.39996;
      r.slope += vis * s * cos(ph) * kd;
      r.h += vis * s / kk * sin(ph);
    }
    r.cov += (1.0 - vis * vis) * 0.5 * s * s * vec3(kd * kd, kd.x * kd.y);
  }
  vec4 tv = uWindSeaTail[i >> 1];
  vec2 tl = (i & 1) == 0 ? tv.xy : tv.zw;
  r.kCut = i < n ? length(uWindSea[i].xy) : 436.0;
  float m = atten * wv_patchFactor(r.kCut, g);
  vec2 wd = uWindDir;
  float an = wd.x * wd.x - wd.y * wd.y;
  r.cov += m * m * 0.5 * vec3(tl.x + tl.y * an, tl.x - tl.y * an, 2.0 * tl.y * wd.x * wd.y);
  return r;
}
`,Ir=`
#ifndef BEACH_NEAR_PATCH
#define BEACH_NEAR_PATCH
uniform vec4 uNearPatch;   // camera x, z (m), the detail's weight (0..1), 1 while the patch is drawn
const float WV_NEAR_R0 = 4.5, WV_NEAR_R1 = 6.5, WV_NEAR_RD = 7.0, WV_NEAR_R = 7.3;   // m
const float WV_NEAR_PUSH = 0.006;   // m
float wv_nearR(vec2 p) { return length(p - uNearPatch.xy); }
// How far the grid is moved away from the patch (m).
float wv_nearPush(vec2 p) { return uNearPatch.w * WV_NEAR_PUSH * (1.0 - smoothstep(WV_NEAR_RD, WV_NEAR_R, wv_nearR(p))); }
// The weight of the patch's own detail: full inside R0, none from R1.
float wv_nearFade(vec2 p) { return uNearPatch.z * (1.0 - smoothstep(WV_NEAR_R0, WV_NEAR_R1, wv_nearR(p))); }
#endif
`,Ic=`
// wf: the film's share (wv_filmShare); gradF: the ground's slope where
// wf > 0; dx, dy: the footprint of one sample; eye: the camera's x, z.
WvShort wv_nearShort(vec2 p, float t, WvWave w, WvFilm fm, float g, float wf, vec2 gradF, float roller, vec2 dx, vec2 dy, vec2 eye) {
  float ripF = 0.0, ripS = 0.0;
  if (wf > 0.0) {
    float upr = 1.0 - smoothstep(0.0, fm.tUp, fm.tau);
    ripF = 0.08 + 0.3 * upr;
  }
  // The swell modulates the short waves: steeper and rougher on its crests
  // and forward faces, smoother in the troughs. Centimetre to decimetre
  // ripples do not feel the bottom until it is a few centimetres down, so
  // they reach the water's edge. The forward face (w.v < 0) is 1.1, the back
  // 0.9, eased over a tenth of a wavelength at the crest and the trough: as
  // a step it put a seam in the near patch's height along both lines.
  float face = 1.0 - 0.1 * (2.0 * smoothstep(-0.309, 0.309, sin(6.2832 * w.v)) - 1.0);
  if (wf < 1.0) ripS = (1.0 - 0.5 * w.surf) * smoothstep(0.02, 0.25, w.h) * mix(0.65, 1.35, w.top) * face;
  float ripAtten = mix(ripS, ripF, wf);
  // Near the camera the ripples ride on the water's flow (swash edge
  // kinematics, orbital and bore velocity) and roughen where it is fast or
  // turbulent. The procedural ripples are a sum of plane waves: boosted
  // much, they read as a regular grid, so they roughen only a little with
  // the flow.
  float nearF = uRippleFlow * (1.0 - smoothstep(35.0, 80.0, length(p - eye)));
  vec3 flow = vec3(0.0);
  if (nearF > 0.0) {
    if (wf > 0.0) flow += wf * rp_filmFlow(p, fm, g, gradF);
    if (wf < 1.0) flow += (1.0 - wf) * rp_seaFlow(w, roller);
    flow *= nearF;
  }
  ripAtten *= (1.0 + min(0.25 * length(flow.xy) + 0.6 * flow.z, 0.8));
  return rp_flowRipples(p, t, ripAtten, dx, dy, flow.xy);
}
`,Pp=`
uniform float uNearGridSp;   // the ocean grid's spacing near the camera (m)
float wv_nearSurface(vec2 p, float t, float sp, WvField f, WvWave w, WvFilm fm, vec2 eye, out WvSurface s) {
  s = wv_surface(p, t, uNearGridSp, f, w, fm);
  float y = s.y;
  if (s.film > 0.5) y += rippleHeightLod(p, uNearGridSp);
  float k = wv_nearFade(p);
  if (k <= 0.0) return y;
  WvSurface sf = wv_surface(p, t, sp, f, w, fm);
  float d = sf.y + rippleHeightLod(p, sp) - y;
  if (sf.wet > 0.5) {
    // The film's share as OCEAN_FRAG finds it, at this spacing.
    float atten = smoothstep(0.2, 2.5, w.h) * min(1.0, uWindChop.x * w.h) * (1.0 - 0.8 * w.surf);
    float roller = wv_roller(w);
    float lobeN = wv_edgeLobes(p, t);
    vec2 dx = vec2(sp, 0.0), dy = vec2(0.0, sp);
    float seaY = w.h > 0.0 ? w.level + w.eta + wv_wind(p, t, atten, dx, dy).x + wv_rollerLift(p, t, roller, w.H, sp) - wv_seaLobe(lobeN, w.h) : -1e3;
    float filmY = fm.thick > 0.0 ? f.g + fm.thick : -1e3;
    float wf = wv_filmShare(p, t, seaY, filmY, lobeN);
    d += wv_nearShort(p, t, w, fm, f.g, wf, wf > 0.0 ? wv_groundGrad(p) : vec2(0.0), roller, dx, dy, eye).h;
  }
  return y + k * d;
}
`,Ml=Al+Ga+Br+Ro+Ir+`
uniform vec2 uOrigin;
attribute float aSpacing;
varying vec3 vWorld;
#ifdef OCEAN_UNDER
varying vec4 vUnder;   // slope x, z of the swell and wind waves, roller, water depth (m)
#endif

void main() {
  vec2 p = position.xz + uOrigin;
  float t = uWaveTime;
  WvField f = wv_field(p);
  WvWave w = wv_wave(f, p, t);
  WvSurface s = wv_surface(p, t, aSpacing, f, w, wv_film(p, f.g, t));
  float y = s.y;
  if (s.film > 0.5) y += rippleHeightLod(p, aSpacing);
  vWorld = vec3(p.x, y, p.y);
#ifdef OCEAN_UNDER
  vUnder = vec4(s.grad, s.roller, s.wet > 0.5 ? y - s.g : -1.0);
  if (uNearPatch.w > 0.5) vWorld.y += wv_nearPush(p);
#else
  if (uNearPatch.w > 0.5) vWorld.y -= wv_nearPush(p);
#endif
  gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
}
`,Cl=Al+Ga+Br+Ro+zr+rl+Ir+Ic+Pp+`
uniform vec2 uNearOrigin;
attribute float aSpacing;
varying vec3 vWorld;
#ifdef OCEAN_UNDER
varying vec4 vUnder;
#endif

void main() {
  vec2 p = position.xz + uNearOrigin;
  float t = uWaveTime;
  WvField f = wv_field(p);
  WvWave w = wv_wave(f, p, t);
  WvSurface s;
  float y = wv_nearSurface(p, t, aSpacing, f, w, wv_film(p, f.g, t), cameraPosition.xz, s);
  vWorld = vec3(p.x, y, p.y);
#ifdef OCEAN_UNDER
  vUnder = vec4(s.grad, s.roller, s.wet > 0.5 ? y - s.g : -1.0);
#endif
  gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
}
`,Dp=Al+Ga+Br+Ro+zr+rl+Ir+Ic+Pp+`
uniform vec4 uNearLensTile;   // corner x, z (m), texel (m), -
uniform vec2 uNearOrigin;
uniform vec2 uNearWarp;       // the patch's spacing at its centre (m) and its warp's scale A (m)
void main() {
  vec2 p = uNearLensTile.xy + gl_FragCoord.xy * uNearLensTile.z;
  float t = uWaveTime;
  vec2 o = (p - uNearOrigin) / uNearWarp.y;
  float sp = uNearWarp.x * sqrt(1.0 + max(o.x * o.x, o.y * o.y));
  WvField f = wv_field(p);
  WvWave w = wv_wave(f, p, t);
  WvSurface s;
  gl_FragColor = vec4(wv_nearSurface(p, t, sp, f, w, wv_film(p, f.g, t), uNearPatch.xy, s), 0.0, 0.0, 1.0);
}
`,kl=Al+Bc+Ga+Ba+Ia+Vs+Br+Ro+zr+Ir+`
uniform float uHasHeightMap;   // 1 once the terrain has built shared.uHeightMap
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform samplerCube uSkyCube;
uniform float uHasSky;
uniform float uSkyFlip;
uniform float uWaveDebug;               // 1: crest bands and breaking state; 2: swash film; 3: foam coverage; 4: whitecaps
uniform vec4 uWhitecap;     // the wind's whitecaps (windRipples.js): coverage W, cell (m), slot (s), drift (m/s)
varying vec3 vWorld;

vec3 wv_sky(vec3 d) {
  d.y = max(d.y, 0.002);
  d = normalize(d);
  if (uHasSky > 0.5) return textureLod(uSkyCube, vec3(uSkyFlip * d.x, d.y, d.z), 0.0).rgb;
  float up = d.y;
  vec3 c = mix(vec3(0.62, 0.5, 0.38), vec3(0.07, 0.14, 0.33), pow(up, 0.45));
  float sd = max(dot(d, normalize(uSunDir)), 0.0);
  return c + vec3(2.2, 1.15, 0.4) * pow(sd, 8.0) * exp(-3.0 * up);
}

// One point of the open sky for the sea's diffuse light (Esky), kept off the
// key light's disc. The disc's light is already the direct term, and a point
// sample that lands on it (the Moon crossing 45 degrees due east, say) would
// light the whole sea as if all the sky were as bright as the disc. Within 4
// degrees of the key light the sample steps 7 degrees to the side.
vec3 wv_skyOpen(vec3 d) {
  vec3 L = normalize(uSunDir);
  d = normalize(d);
  if (dot(d, L) > 0.9976) d = normalize(d + 0.12 * normalize(cross(L, vec3(0.31, 0.2, 0.93))));
  return wv_sky(d);
}

// The sky a rough surface reflects around R (R.y >= 0), blurred over the
// spread of reflected directions. cov: the pixel's unresolved slope
// covariance (xx, zz, xz, world). A facet tilted by s along the reflection's
// azimuth turns it by 2 s in elevation, but tilted across it, by only 2 s
// sin(e) in azimuth at elevation e (Bruneton, Neyret & Holzschuch 2010,
// section 5): over a low sea the blur is a vertical streak, twelve times
// taller than wide at 20 m from a standing eye. Five taps along the
// elevation, Gaussian-weighted over +-1.5 sigma, each blurred by the cube's
// mip level to the larger of the azimuth spread and half the tap spacing.
// (A level of l spreads a texel by 2^(l-1) under the bilinear tent.)
vec3 wv_skyRough(vec3 R, vec3 cov) {
  if (uHasSky < 0.5) return wv_sky(R);
  vec2 u = R.xz / max(length(R.xz), 1e-4);
  float sAlong = sqrt(max(u.x * u.x * cov.x + u.y * u.y * cov.y + 2.0 * u.x * u.y * cov.z, 0.0));
  float sAcross = sqrt(max(u.y * u.y * cov.x + u.x * u.x * cov.y - 2.0 * u.x * u.y * cov.z, 0.0));
  float sigE = 2.0 * sAlong, sigA = 2.0 * sAcross * max(R.y, 0.02);
  float texel = 1.5708 / float(textureSize(uSkyCube, 0).x);
  // Lifted off the horizon as the rough sea's masking does (the facets the
  // eye sees lean toward it).
  vec3 d = normalize(vec3(R.x, max(R.y, 0.002) + 0.5 * sAlong, R.z));
  if (sigE < 2.0 * texel) return textureLod(uSkyCube, vec3(uSkyFlip * d.x, d.y, d.z), max(log2(2.0 * max(sigE, sigA) / texel), 0.0)).rgb;
  float lod = max(log2(2.0 * max(sigA, 0.375 * sigE) / texel), 0.0);
  vec3 up = normalize(vec3(0.0, 1.0, 0.0) - d.y * d);
  vec3 c = vec3(0.0);
  for (int j = -2; j <= 2; j++) {
    float o = 0.75 * float(j);
    vec3 e = normalize(d + o * sigE * up);
    e.y = max(e.y, 0.002);
    c += exp(-0.5 * o * o) * textureLod(uSkyCube, vec3(uSkyFlip * e.x, e.y, e.z), lod).rgb;
  }
  return c / 3.1626;
}

${rl}
${Ic}

// The wind's whitecaps (windRipples.js WHITECAP): foam whiteness 0..1 at p,
// which the foam pattern draws as coverage. The sea is cut into cells along
// and across the wind (uWhitecap.y m), drifting with the surface. In each
// cell's slots of uWhitecap.z s (staggered per cell) a whitecap breaks with
// a probability set so that the mean coverage is uWhitecap.x = W(U10): an
// ellipse of semi-axes ${wt.AXES.join(" and ")} of the cell (along, across the wind) at
// a random place, whose foam grows over the first ${wt.GROW} of the slot and
// shrinks linearly to nothing by its end (a ragged edge that keeps its area
// on average), fading from a white stage A to the patchy foam of stage B
// (whiteness 1 - ${wt.FADE} age). Beyond the footprint fw (m) it is the mean.
float wv_whitecap(vec2 p, float t, float fw) {
  if (uWhitecap.x <= 0.0) return 0.0;
  vec2 wd = uWindDir, wn = vec2(-wd.y, wd.x);
  vec2 q = vec2(dot(p, wd) - uWhitecap.w * t, dot(p, wn)) / uWhitecap.y;
  ivec2 ic = ivec2(floor(q));
  vec2 fr = fract(q);
  float s = t / uWhitecap.z + hash3i(ivec3(ic, 601));
  float slot = floor(s), age = s - slot;
  float c = 0.0;
  if (hash3i(ivec3(ic.x * 7 + int(slot) * 131, ic.y, 607)) < uWhitecap.x / ${Rl(wt.MEAN_AREA)}) {
    // Centre: anywhere the ragged ellipse stays inside its cell.
    vec2 ax = vec2(${wt.AXES.map(Rl).join(", ")});
    vec2 o = 0.5 + (vec2(hash3i(ivec3(ic, int(slot) + 613)), hash3i(ivec3(ic, int(slot) + 617))) - 0.5) * (0.98 - 2.2 * ax);
    vec2 d = (fr - o) / ax;
    float r2 = dot(d, d) + 0.35 * (vnoise3(vec3(q * 4.0, slot)) - 0.5);
    float size = min(age / ${Rl(wt.GROW)}, 1.0) * (1.0 - age);
    float e = 0.04 + fw / uWhitecap.y;
    c = (1.0 - smoothstep(size - e, size + e, r2)) * (1.0 - ${Rl(wt.FADE)} * age);
  }
  return mix(c, uWhitecap.x, smoothstep(0.1, 0.3, fw / uWhitecap.y));
}

// Billowy foam height in [0,1] and its gradient (per metre).
float wv_foamH1(vec2 q, float t, float hi) {
  float a = vnoise3(vec3(q * 1.9, t * 0.45));
  float b = vnoise3(vec3(q * 4.7 + 7.0, t * 0.7));
  float c = vnoise3(vec3(q * 11.0 + 3.0, t));
  return 0.55 * a * a * (3.0 - 2.0 * a) + 0.3 * b + 0.15 * c * hi;
}
vec3 wv_foamHeight(vec2 q, float t, float aa) {
  float hi = 1.0 - aa;
  float e = 0.05;
  float h = wv_foamH1(q, t, hi);
  return vec3(h, (wv_foamH1(q + vec2(e, 0.0), t, hi) - h) / e, (wv_foamH1(q + vec2(0.0, e), t, hi) - h) / e) * vec3(1.0, 0.12, 0.12);
}
// The foam pattern, thresholded at 1 - density: lace on the billows (height
// h) at the warped point wq, the billows alone where the foam is solid.
float wv_foamPat(vec2 wq, float h, float breakup, float solid) {
  float lace = wv_lace(wq, 7) * (0.35 + 0.8 * h) * (0.4 + 0.8 * breakup);
  lace = max(lace, 0.8 * wv_lace(wq * 2.3 + 13.0, 11) * h * breakup);
  return mix(lace, h, solid);
}
// The narrowest a foam edge is drawn (m): bubbles a few millimetres across,
// the edge a few of them.
const float WV_FOAM_EDGE = 0.05;
// The width of the swash film's meniscus at its contact line (m).
const float WV_MENISCUS = 0.01;

// Glitter: a pixel sees a countable number of the unresolved ripples'
// facets aimed between the sun and the eye, so the sun's lobe arrives as
// points, densest at the glitter path's heart and sparse at its edges,
// converging to the smooth lobe where a pixel holds many (Zirr & Kaplanyan
// 2016; Deliot & Belcour 2023). Returns the pixel's count over its mean
// (mean 1). aimed: the expected count per square metre.
// The counts live in cells fixed to the sea and aligned with the sun's
// azimuth (the glitter path runs along it, so a grazing footprint there is
// long along one axis and narrow across the other). Along each axis the
// cell size follows the footprint in octaves; the pixel's facets are shared
// among the four nearest cells by their bilinear weights, and each cell draws
// its own share's count, so the sum is one binomial draw over the footprint
// (b(N1, p) + b(N2, p) = b(N1 + N2, p)) and the levels blend without
// ghosting or swimming. A cell draws as Deliot & Belcour's gated binomial:
// lit with probability 1 - (1 - p)^n, then one more than a Gaussian with the
// moments of b(n - 1, p). The counts are drawn again about twelve times a
// second (a 1.7 cm ripple's period is 0.07 s).
const float WV_SUN_SR = 6.8e-5;   // the sun's solid angle (sr)
// A facet: a patch of the capillaries flat enough to mirror the sun's disc,
// a few millimetres (their crests curve faster than that).
const float WV_FACET = 0.004;     // m
float wv_glitterCell(vec2 q, vec2 lv, float t, float n, float pr) {
  vec2 sz = exp2(lv);
  ivec2 c = ivec2(floor(q / sz));
  int l = (int(lv.x) + 64) * 131 + int(lv.y);
  int roll = int(floor(t * 12.0 + 7.0 * hash3i(ivec3(c, l))));
  float u1 = hash3i(ivec3(c, roll * 8192 + l));
  if (u1 >= 1.0 - pow(1.0 - pr, n)) return 0.0;
  float u2 = hash3i(ivec3(c, roll * 8192 + 4096 + l)), u3 = hash3i(ivec3(c, roll * 8192 + 6144 + l));
  float m = max(n - 1.0, 0.0) * pr;
  return 1.0 + max(m + (u2 + u3 - 1.0) * 2.449 * sqrt(m * (1.0 - pr)), 0.0);
}
float wv_glitter(vec2 p, float t, vec2 dx, vec2 dy, vec3 L, float aimed) {
  vec2 gu = L.xz / max(length(L.xz), 1e-4), gv = vec2(-gu.y, gu.x);
  vec2 q = vec2(dot(p, gu), dot(p, gv));
  vec2 e = wv_footprintAxes(dx, dy, gu);
  vec2 lv = log2(max(e, 1e-3));
  vec2 l0 = floor(lv), f = lv - l0;
  // The pixel's facets and the chance that one is aimed. Where fewer than a
  // tenth of a glint is expected, the facets are pooled so a glint is at
  // most ten times the mean: a brighter one, a pixel wide, would only clip
  // in the tone map and dim the glitter it belongs to (the mean is kept).
  float area = abs(dx.x * dy.y - dx.y * dy.x);
  float nF = area / (WV_FACET * WV_FACET);
  float pr = clamp(aimed * WV_FACET * WV_FACET, 1e-7, 1.0);
  float pool = max(1.0, 0.1 / max(nF * pr, 1e-9));
  pr = min(pr * pool, 1.0);
  nF = nF * (aimed * WV_FACET * WV_FACET) * pool / pr;   // (pr capped at 1: more facets instead)
  float c = wv_glitterCell(q, l0, t, nF * (1.0 - f.x) * (1.0 - f.y), pr)
          + wv_glitterCell(q, l0 + vec2(1.0, 0.0), t, nF * f.x * (1.0 - f.y), pr)
          + wv_glitterCell(q, l0 + vec2(0.0, 1.0), t, nF * (1.0 - f.x) * f.y, pr)
          + wv_glitterCell(q, l0 + 1.0, t, nF * f.x * f.y, pr);
  return c / max(nF * pr, 1e-9);
}

float wv_hg(float c, float g) {
  float d = 1.0 + g * g - 2.0 * g * c;
  return (1.0 - g * g) / (4.0 * WV_PI * d * sqrt(d));
}

void main() {
  vec2 p = vWorld.xz;
  float t = uWaveTime;
  vec2 dpx = dFdx(p), dpy = dFdy(p);
  float fp = max(max(length(dpx), length(dpy)), 1e-3);
#if defined(OCEAN_NEAR)
  if (wv_nearR(p) > WV_NEAR_RD) discard;
#elif !defined(OCEAN_MIRROR)
  if (uNearPatch.w > 0.5 && wv_nearR(p) < WV_NEAR_R1) discard;   // the near patch draws it
#endif
#ifdef OCEAN_MIRROR
  vec3 geoN = cross(dFdx(vWorld), dFdy(vWorld));   // the triangle's normal (either sign)
#endif
  WvField f = wv_field(p);
  WvWave w = wv_wave(f, p, t);

  // --- Surface: sea (swell + wind waves + roller) or the swash film ---
  float atten = smoothstep(0.2, 2.5, w.h) * min(1.0, uWindChop.x * w.h) * (1.0 - 0.8 * w.surf);
  vec4 ww = wv_wind(p, t, atten, dpx, dpy);
  float P = uWaveDir.w * w.ps;   // the crests' period here
  float swellVis = wv_resolved(f.gT * (6.2832 / P) / max(w.delta * 2.0, 0.05), dpx, dpy);
  float roller = wv_roller(w);
  float lift = wv_rollerLift(p, t, roller, w.H, fp);
  // Along the shore the sea's edge and the bore's front are not ruled lines:
  // the edge lobes (wv_seaLobe) pull the edge back and break up where the
  // bore overtakes the swash film. (The crests reach this beach parallel to
  // it, so without them both are straight lines tens of metres long.)
  float lobeN = wv_edgeLobes(p, t);
  float seaY = w.h > 0.0 ? w.level + w.eta + ww.x + lift - wv_seaLobe(lobeN, w.h) : -1e3;
  WvFilm fm = wv_film(p, f.g, t);
  float filmY = fm.thick > 0.0 ? f.g + fm.thick : -1e3;
  float wf = wv_filmShare(p, t, seaY, filmY, lobeN);
  bool film = wf > 0.5;
  float top = max(seaY, filmY);
  float depth = top - f.g;
  if (depth <= 0.0) discard;

  vec2 gradF = vec2(0.0), gradS = vec2(0.0);
  float varS = 0.0;
  if (wf > 0.0) gradF = wv_groundGrad(p);
  if (wf < 1.0) {
    // The chop's slope where the pixel resolves it, its variance where not
    // (wv_wind); short-crested, so no distance hides it.
    gradS = w.grad * swellVis + ww.yz;
    varS = ww.w + (1.0 - swellVis) * 0.5 * pow(w.H * WV_PI / max(w.L * w.delta * 2.0, 1.0), 2.0);
    if (lift > 0.0) {
      float d = 0.12;
      gradS += vec2(wv_rollerLift(p + vec2(d, 0.0), t, roller, w.H, fp) - lift,
                    wv_rollerLift(p + vec2(0.0, d), t, roller, w.H, fp) - lift) / d * (1.0 - smoothstep(0.05, 0.3, fp));
    }
  }
  vec2 grad = mix(gradS, gradF, wf);
  float var = (1.0 - wf) * varS;
  // The short wind sea, and the ripple sim's waves on top of it: the
  // swash's, the bores' and the cat's-paws', not the wind sea's centimetre
  // band.
  WvShort rip = wv_nearShort(p, t, w, fm, f.g, wf, gradF, roller, dpx, dpy, cameraPosition.xz);
  vec3 sim = rippleSample(p, dpx, dpy);
  // The slope covariance the pixel cannot resolve (xx, zz, xz): the short
  // wind sea's along its components, the rest (chop, swell) isotropic.
  vec3 slopeCov = rip.cov + vec3(0.5 * var, 0.5 * var, 0.0);
  float varUnres = rip.cov.x + rip.cov.y + ww.w;   // what the glitter's facets carry

  // --- Foam ---
  // The whitewater's front is not the crest's ruled line: it runs ahead in
  // tongues and lags in bays a metre or two along the beach, ragged at the
  // decimetre scale, as broken water does. Its phase on the crest shifts
  // with that (for the foam only; the surface keeps the wave's).
  WvWave wF = w;
  wF.v = fract(w.v + 0.06 * (lobeN - 0.5) + 0.02 * (vnoise3(vec3(p * 0.9, t * 0.3)) - 0.5) + 0.5) - 0.5;
  float rollerF = wv_roller(wF);
  float age = (wF.v >= 0.0 ? wF.v : wF.v + 1.0) * P;      // s since the last crest passed
  // Dense foam breaks into tongues and holes rather than one sheet.
  float holes = smoothstep(0.2, 0.7, vnoise3(vec3(p * 0.45, t * 0.12 + 11.0)));
  // Foam moves with the water: orbital excursion plus a slow longshore drift
  // to the north; the swash film's foam drifts less.
  float drift = clamp(w.eta * w.L / (6.2832 * max(w.h, 0.3)), -2.5, 2.5);
  // (Switched, not blended: a pattern blended between two drifts smears.)
  vec2 pf = film ? p + vec2(0.0, 0.1 * t) : p - w.k * drift + vec2(0.0, 0.2 * t);
  float densF = 0.0, densF0 = 0.0, densS = 0.0;
  float patchy = vnoise3(vec3(pf * 0.12, t * 0.02 + 7.0));
  if (wf > 0.0) {
    // The beach's foam: the swash's edge, its uprushing sheet and the lace
    // it leaves as it drains. Their pattern and brightness are the
    // approved look at the default sea; how much of it there is follows
    // the foam the bores bring to the waterline (wv_beachFoam).
    float e = fm.zeta - f.g;
    float rising = 1.0 - smoothstep(fm.tUp * 0.6, fm.tUp + 1.2, fm.tau);
    float edge = (1.0 - smoothstep(0.0, 0.035 + 0.04 * fm.rise, e)) * rising * mix(0.45, 1.0, holes);
    float sheet = 0.85 * mix(0.35, 1.0, holes) * (1.0 - smoothstep(0.4 * fm.tUp, fm.tUp + 1.5, fm.tau));
    float lace = (0.3 + 0.4 * patchy) * exp(-max(fm.tau - fm.tUp, 0.0) / 4.0);
    densF0 = max(max(edge, sheet), lace);
    densF = wv_beachFoam(densF0);
  }
  if (wf < 1.0) {
    // The water's foam: the air the broken crests entrain (wv_seaFoam).
    // Patchiness, mean 1: the plume of a bore sheds unevenly along the
    // shore (tongues and holes); residual foam gathers in drifting patches
    // and lines (surfactant, convergence), patchy^2 over its mean, 0.29.
    float plume = mix(0.3, 1.0, holes) * mix(0.5, 1.0, lobeN) / 0.53;
    densS = wv_seaFoam(f, wF, p, rollerF * mix(0.6, 1.0, holes), age, plume, patchy * patchy / 0.29) * smoothstep(0.0, 0.06, w.h);
  }
  float dens = mix(densS, densF, wf);
  // The wind's whitecaps offshore (in the surf the swell's breakers own the
  // foam: the wind sea there is depth-limited and its breaking is lost in theirs).
  float wcap = wf < 1.0 ? (1.0 - wf) * smoothstep(3.0, 8.0, w.h) * wv_whitecap(p, t, sqrt(length(dpx) * length(dpy))) : 0.0;
  dens = max(dens, wv_foamDens(wcap));
  // The foam is filtered over the pixel's footprint anisotropically. At a
  // grazing view the footprint is metres long along the line of sight and
  // centimetres across it (wv_footprintAxes, along the line of sight). The
  // pattern's threshold is softened by how much the pattern changes over the
  // footprint, along each axis by its own extent, so an edge is as wide as
  // the pixel across the line of sight (WV_FOAM_EDGE at least) however long
  // the pixel is along it. Where the
  // footprint is three or more times longer than wide, three taps spread
  // over the long axis are averaged, each taking a third of it; each tap is
  // blended to the pattern's mean by the geometric mean of its share. (Both
  // were the whole footprint's, with a fixed softness of 0.08: the lace was
  // blurred across the line of sight too, decimetres wide whatever the
  // pixel's width, and drew as soft streaks; farther out it was replaced by
  // its mean where only the long axis was unresolved.)
  vec2 fpU = p - cameraPosition.xz;   // the horizontal line of sight
  fpU /= max(length(fpU), 1e-6);
  vec2 fpAx = wv_footprintAxes(dpx, dpy, fpU);
  float nTap = fpAx.x > 3.0 * fpAx.y ? 3.0 : 1.0;
  float fpTap = sqrt(fpAx.x * fpAx.y / nTap);
  float foamAA = smoothstep(0.06, 0.35, fpTap);
  if (foamAA >= 1.0) nTap = 1.0;   // every tap at its mean
  bool sea = dens > 0.005, strand = wf > 0.0 && fm.strand > 0.002;
  vec3 foamH = vec3(0.5, 0.0, 0.0);
  float pat = 0.0;     // the pattern at the centre, then at the side taps
  vec2 patSide = vec2(0.0);
  if (sea) {
    // Billowy foam height (lumps lit by the low sun) and warped lace. The
    // warp and the breakup are metres across: the taps share the centre's.
    foamH = wv_foamHeight(pf, t, foamAA);
    vec2 wq = pf * 0.8 + 0.9 * vec2(vnoise3(vec3(pf * 0.5, 1.0)), vnoise3(vec3(pf * 0.5, 5.0)));
    float breakup = smoothstep(0.2, 0.7, vnoise3(vec3(pf * 0.6, 9.0)));
    float solid = smoothstep(0.35, 0.85, dens);
    pat = wv_foamPat(wq, foamH.x, breakup, solid) * 0.75 + dens * 0.3;
    if (nTap > 1.0) {
      float o = fpAx.x / 3.0;
      patSide = vec2(wv_foamPat(wq - 0.8 * o * fpU, wv_foamH1(pf - o * fpU, t, 1.0 - foamAA), breakup, solid),
                     wv_foamPat(wq + 0.8 * o * fpU, wv_foamH1(pf + o * fpU, t, 1.0 - foamAA), breakup, solid)) * 0.75 + dens * 0.3;
    }
  }
  // The pattern's gradient (per metre), from its screen derivatives (taken
  // out of the branch: where a neighbour has no foam the coverage is ~0).
  vec2 dv = vec2(dFdx(pat), dFdy(pat));
  float det = dpx.x * dpy.y - dpx.y * dpy.x;
  det = abs(det) > 1e-12 ? det : 1e-12;
  vec2 gp = vec2(dpy.y * dv.x - dpx.y * dv.y, dpx.x * dv.y - dpy.x * dv.x) / det;
  float cov = 0.0;
  if (sea || strand) {
    // Half the pattern's change over a tap's footprint (at least WV_FOAM_EDGE
    // on each axis: the edge of the foam itself).
    float soft = 0.5 * (abs(dot(gp, fpU)) * max(fpAx.x / nTap, WV_FOAM_EDGE) + abs(gp.x * fpU.y - gp.y * fpU.x) * max(fpAx.y, WV_FOAM_EDGE));
    soft = clamp(soft, 0.01, 0.3);
    float thr = 1.04 - dens;
    // Inside its edge the foam is as opaque as it is thick: where the pattern
    // barely clears the threshold it is a single layer of bubbles and lets
    // half the water through, opaque 0.2 above it. (Crisp edges alone drew a
    // faint patch as a flat solid blob: the two lace octaves together fill
    // each other's holes, and the soft threshold had shown their difference.)
    // (Faint foam fades in by its density; the beach's by its approved
    // look's, so a smaller supply draws fewer pieces, not translucent ones.)
    float fadeIn = smoothstep(0.0, 0.2, mix(dens, max(densF0, dens), wf));
    // Far away the pattern is unresolved: its mean coverage (the water's
    // measured, WV_FOAM_PAT; the beach's as it was approved).
    float covMean = mix(wv_foamCover(dens), 0.75 * dens * dens, wf);
    vec3 pats = vec3(pat, patSide);
    for (int i = 0; i < 3; i++) {
      if (float(i) >= nTap) break;
      float o = float(i == 2) - float(i == 1);   // centre, behind, ahead
      float c = 0.0;
      if (sea) c = mix(smoothstep(thr - soft, thr + soft, pats[i]) * mix(0.5, 1.0, smoothstep(0.0, 0.2, pats[i] - thr)) * fadeIn, covMean, foamAA);
      // Foam the backwash is stranding: same static lace as on the sand.
      if (strand) c = max(c, wf * wv_bubbleLace(p + o * fpAx.x / 3.0 * fpU, fm.strand, fpTap));
      cov += c;
    }
    cov /= nTap;
  }
  // Foam roughens the surface; bores leave turbulent chop between the lines.
  slopeCov.xy += 0.5 * (cov * 0.08 + (1.0 - wf) * (0.03 * w.surf + 0.03 * wv_roller(w)));

  // At a grazing view a pixel spans metres along the line of sight, and a
  // resolved slope that leans away from the eye more steeply than the view
  // angle hides its own back face behind the next crest: shaded as one
  // facet per pixel it turns the normal away from the viewer and reads as a
  // dark dash a pixel tall (ripples over a far crest's lip, swell behind
  // it). Slope leaning away along the view is kept to half the view angle;
  // the rest is masked, and its energy joins the unresolved roughness, where
  // the Smith term below accounts for masking statistically.
#ifdef OCEAN_NEAR
  vec3 pos = vWorld;   // (the patch carries the short waves the eye sees at grazing)
#else
  vec3 pos = vec3(p.x, top, p.y);
#endif
  vec3 V = normalize(cameraPosition - pos);
  vec2 slope = grad + rip.slope + sim.yz;
  float hv = max(length(V.xz), 1e-6);
  vec2 vh = V.xz / hv;
  float cut = max(dot(slope, vh) - 0.5 * max(V.y, 0.0) / hv, 0.0);
  slope -= cut * vh;
  float masked = 0.5 * cut * cut;
  slopeCov += masked * vec3(vh * vh, vh.x * vh.y);
  varUnres += masked;
  // Resolved slopes that still turn within the pixel near the fade limit
  // shimmer as a pixel-sized highlight: their spread across the pixel joins
  // the lobe (geometric specular antialiasing, as in the Afterlight demo),
  // capped so crest lines and the water's edge do not turn rough.
  vec2 sdx = dFdx(slope), sdy = dFdy(slope);
  slopeCov.xy += 0.5 * min(0.11 * (dot(sdx, sdx) + dot(sdy, sdy)), 0.004);
  var = slopeCov.x + slopeCov.y;   // the total mean-square slope
  vec3 N = normalize(vec3(-slope.x, 1.0, -slope.y));
  // Guard for the last fraction of a degree: a facet the eye sees is never
  // quite edge-on (the masking above has turned the steeper ones away).
  N = normalize(N + V * max(0.0, 0.015 - dot(N, V)));

  // --- Lighting ---
  vec3 L = normalize(uSunDir);
  // Headland and bluff shadows on the water (terrain heightfield march).
  float tsh = uHasHeightMap > 0.5 ? terrainShadow(pos, vec3(0.0, 1.0, 0.0), L) : 1.0;
  vec3 sun = uSunColor * cloudShadow(pos) * tsh * smoothstep(-0.01, 0.02, L.y);
  float NdV = max(dot(N, V), 1e-4);
  // GGX roughness from the mean-square slope: an isotropic Beckmann lobe
  // with total mean-square slope var has alpha^2 = var (alpha^2 is twice the
  // slope variance per axis). 0.0005 keeps the sun a disc.
  float a2 = 0.0005 + var;
  float NdVe = max(NdV, 0.7 * sqrt(var));
  float F = 0.02 + 0.98 * pow(1.0 - NdVe, 5.0);
  vec3 R = reflect(-V, N);
  // Off a steep or overhanging face (a plunging crest's front, its lip)
  // the reflected ray can point down: it meets the water in front of it,
  // which shows its own light, not the sky: skyUp fades the sky out as the
  // reflected ray sinks below the horizon by the spread of the reflected
  // directions (~sqrt(2 var)). (Turned up into the sky with abs(), those
  // rays read the sky cube just over the horizon, where the haze and the
  // land are, and drew dark brown, sand-coloured patches on breaking faces.)
  float skyUp = smoothstep(-max(sqrt(2.0 * var), 0.02), 0.0, R.y);
  R.y = max(R.y, 0.0);
  // Rough sea at grazing view: the reflected rays of the facets the eye
  // sees clear the waves around with probability G1v (Smith, GGX, for the
  // same slopes); the rest meet the next wave and see the water's own light
  // (below), not black.
  float G1v = 2.0 * NdV / (NdV + sqrt(a2 + (1.0 - a2) * NdV * NdV));
  // Near the camera, while the sand module's planar mirror pass runs, the
  // reflection includes the beach, bluff, headland and breaking waves; far
  // out, or without the pass, sky only.
  vec3 skyR = wv_skyRough(R, slopeCov);
  float mirrorW = (1.0 - smoothstep(250.0, 450.0, length(pos.xz - cameraPosition.xz))) * step(0.5, uMirrorParams.x);
  if (mirrorW > 0.0) skyR = mix(skyR, mirrorRadiance(pos, N, clamp(sqrt(sqrt(a2)), 0.03, 1.0)), mirrorW);

  vec3 Hv = normalize(L + V);
  float NdH = max(dot(N, Hv), 0.0);
  float NdL = max(dot(N, L), 0.0);
  // The sun's lobe is anisotropic, along the covariance's principal axes:
  // GGX with alpha^2 twice each axis's slope variance, and its height-
  // correlated Smith visibility (Heitz 2014).
  float cm = 0.5 * (slopeCov.x + slopeCov.y), cd = sqrt(0.25 * (slopeCov.x - slopeCov.y) * (slopeCov.x - slopeCov.y) + slopeCov.z * slopeCov.z);
  float th = 0.5 * atan(2.0 * slopeCov.z, slopeCov.x - slopeCov.y + 1e-9);
  vec3 Ta = vec3(cos(th), 0.0, sin(th));
  Ta = normalize(Ta - N * dot(N, Ta));
  vec3 Ba = cross(N, Ta);
  float at = sqrt(0.0005 + 2.0 * (cm + cd)), ab = sqrt(0.0005 + 2.0 * max(cm - cd, 0.0));
  float hx = dot(Hv, Ta) / at, hy = dot(Hv, Ba) / ab;
  float dd = hx * hx + hy * hy + NdH * NdH;
  float D = 1.0 / (WV_PI * at * ab * dd * dd);
  float vis = 0.5 / (NdL * length(vec3(at * dot(V, Ta), ab * dot(V, Ba), NdV)) + NdV * length(vec3(at * dot(L, Ta), ab * dot(L, Ba), NdL)) + 1e-5);
  float Fh = 0.02 + 0.98 * pow(1.0 - max(dot(V, Hv), 0.0), 5.0);
  vec3 spec = sun * (D * vis * Fh * NdL);
  // Glitter: the unresolved ripples' facets that send the sun to the eye,
  // counted per pixel (wv_glitter). The expected count per square metre is
  // the facets there times the share aimed within the sun's disc.
  float aimed = D * NdH * WV_SUN_SR / (4.0 * max(dot(V, Hv), 0.05)) / (WV_FACET * WV_FACET);
  spec *= mix(1.0, wv_glitter(p, t, dpx, dpy, L, aimed), clamp(varUnres / (varUnres + 0.002), 0.0, 1.0) * mix(1.0, 0.3, wf));
  // The film's landward edge: the meniscus where it thins to nothing curves
  // through every tilt, so like a glass rod it catches the low sun along
  // its length (a thin bright wavy line when backlit, not a step in tone),
  // wherever the half vector lies near the plane across the edge. The
  // meniscus is the film's last WV_MENISCUS (a few capillary lengths, 2.7 mm
  // for water) before the contact line: drawn at least a pixel and a half
  // wide, with its light spread over the drawn width. (It was the film's
  // thinnest 4 mm of thickness: over sand a few degrees steeper than the
  // film's surface that is 5-20 cm, a band ~20 px tall at the waterline view.
  // Its thickness filter width was a derivative taken inside the branch,
  // undefined where a pixel quad straddled it, and a second thin contour
  // drew as a dashed line.)
  // (Added after the film's edge fade below, as light: premultiplied.)
  vec3 rim = vec3(0.0);
  vec2 dth = vec2(dFdx(fm.thick), dFdy(fm.thick));
  vec2 gth = vec2(dpy.y * dth.x - dpx.y * dth.y, dpx.x * dth.y - dpy.x * dth.x) / det;
  if (wf > 0.0 && fm.thick > 0.0 && fm.thick < 0.008) {
    float sl = max(length(gth), 1e-4);                // the film's thickening per metre from the edge
    float dEdge = fm.thick / sl;                      // m from the contact line
    float pxE = max(abs(dth.x) + abs(dth.y), 1e-7) / sl;   // the pixel's extent across the edge (m)
    float wd = max(WV_MENISCUS, 1.5 * pxE);
    float band = (1.0 - smoothstep(wd - 0.5 * pxE, wd + 0.5 * pxE, dEdge)) * WV_MENISCUS / wd;
    vec2 ln = rp_shoreNormal(p.y);
    float wob = 0.6 * (vnoise3(vec3(p * 0.7, 3.0)) - 0.5) + 0.3 * (vnoise3(vec3(p * 3.0, t * 0.5)) - 0.5);
    vec2 tg = vec2(-ln.y, ln.x);
    tg = tg * cos(wob) + ln * sin(wob);
    float across = abs(dot(Hv, vec3(tg.x, 0.0, tg.y)));
    float lit = 1.0 - smoothstep(0.1, 0.75, across);
    float breakup = smoothstep(0.2, 0.65, vnoise3(vec3(p * 0.35, t * 0.3 + 5.0)));
    rim = min(sun * Fh * 120.0 * band * lit * mix(0.45, 1.0, breakup) * wf * (1.0 - cov), vec3(2000.0));
  }
  // Clamped so the glint stays inside half-float range (no Inf/NaN).
  spec = min(spec, vec3(20000.0));

  vec3 Esky = WV_PI * (0.5 * wv_skyOpen(vec3(0.0, 1.0, 0.0)) + 0.25 * wv_skyOpen(vec3(0.7, 0.7, 0.0)) + 0.25 * wv_skyOpen(vec3(-0.7, 0.7, 0.0)));

  // Water body: deep blue-green offshore, turbid teal-green in the surf.
  // The turbidity, like the damped chop and the rough water between the
  // lines, is what many bores leave (the surf zone's dissipation, w.surf),
  // not one crest's broken flag: keyed to the crest, a section that broke
  // late showed as a clear band behind it, ruled along the rays.
  float turb = clamp(smoothstep(7.0, 1.0, w.h) * 0.75 + 0.5 * w.surf + 0.6 * wf, 0.0, 1.0);
  vec3 Rrs = mix(vec3(0.0006, 0.0034, 0.0048), vec3(0.0070, 0.0165, 0.0135), turb);
  vec3 Ed = sun * max(L.y, 0.0) + Esky;
  // (Light surf-zone turbidity: sand over 2-6 m shows through as teal.)
  float cosT = sqrt(max(1.0 - (1.0 - NdV * NdV) / 1.77, 0.0));
  vec3 tau = wv_columnTau(turb, depth, cosT);
  float tauM = wv_columnMean(tau);
  vec3 body = Ed * Rrs * (1.0 - tau) * 3.0;

  // Sun shining through thin backlit crests.
  float backlit = clamp(0.25 - dot(N, L) * 2.0, 0.0, 1.0);
  float thick = 0.2 + 2.2 * w.H * (1.0 - w.top);
  vec3 trans = exp(-vec3(0.55, 0.085, 0.12) * (1.0 + turb) * thick * 1.6);
  float crestAmt = w.H * smoothstep(0.35, 0.95, w.top) * (w.v < 0.0 ? 1.0 : 0.35) * (1.0 - wf);
  vec3 glow = sun * trans * wv_hg(dot(-V, L), 0.55) * backlit * crestAmt * 0.35 * vec3(0.8, 1.0, 0.62);

  vec3 water = spec + F * mix(body, skyR, skyUp * G1v) + (1.0 - F) * (body + glow);
  float alphaW = 1.0 - (1.0 - F) * tauM;
  float edgeA = smoothstep(0.0, WV_EDGE_FADE, depth);
  water *= edgeA;
  alphaW *= edgeA;

  // Foam: a bright volume scatterer, lit by the sun (with some light through
  // the aerated water) and the sky.
  vec3 Nf = normalize(N + vec3(-foamH.y, 0.0, -foamH.z) * 0.5 * (1.0 - foamAA));
  float foamNL = max(dot(Nf, L), 0.0) * 0.8 + 0.3;
  float ao = 0.65 + 0.35 * foamH.x;
  // Matte, and translucent: with the sun behind it whitewater glows from
  // forward-scattered light, thin lace more than dense roller.
  float foamTrans = wv_hg(dot(-V, L), 0.6) * (1.0 - 0.45 * dens) * (0.6 + 0.4 * foamH.x);
  vec3 foam = vec3(0.92, 0.9, 0.86) * ((sun * foamNL + Esky * (0.75 + 0.25 * Nf.y)) * ao / WV_PI + sun * foamTrans) + glow * 0.5;
  cov *= edgeA;
  vec3 col = water * (1.0 - cov) + foam * cov + rim;
  float alpha = alphaW * (1.0 - cov) + cov;
#ifdef OCEAN_MIRROR
  // The mirror camera sits below the water plane, so of the sea it sees only
  // the faces of crests that lean toward it, and those far out as slivers at
  // a grazing angle, dark (shaded at the grazing limit) and a pixel tall. The
  // ocean looked them up for its reflection toward the horizon and showed
  // them as dark dashes. Slivers are left out: the mirror's sky fill, what
  // the far sea itself reflects, takes their place.
  float sliver = smoothstep(0.03, 0.12, abs(dot(geoN, V)) / max(length(geoN), 1e-12));
  if (sliver <= 0.0) discard;   // nor in the mirror's depth
  col *= sliver;
  alpha *= sliver;
#endif
  if (uWaveDebug > 2.5) {
    // Foam debug: coverage as grey (3), the wind's whitecaps alone (4).
    col = vec3(uWaveDebug > 3.5 ? wcap : cov);
    alpha = 1.0;
  } else if (uWaveDebug > 1.5) {
    // Swash debug: film red (brighter = thicker), its foam green, sea blue.
    col = film ? vec3(0.2 + 20.0 * fm.thick, cov * 3.0, 0.0) * 4.0 : vec3(0.0, cov * 3.0, 2.0);
    alpha = 1.0;
  } else if (uWaveDebug > 0.5) {
    // Crest m = red band (front face just ahead of it), broken crests yellow.
    float band = 1.0 - smoothstep(0.0, 0.04 + 0.5 * fp / max(w.L, 1.0), abs(w.v));
    vec3 dbg = mix(vec3(0.02, 0.05, 0.1) * (0.5 + 0.5 * cos(6.2832 * w.w)), mix(vec3(1.0, 0.1, 0.05), vec3(1.0, 0.9, 0.1), w.brk), band);
    col = mix(dbg * 2.0, col, 0.15);
    alpha = 1.0;
  }
  gl_FragColor = vec4(col, alpha);
}
`});import*as Nt from"./vendor/three-0.187.0/three.module.js";function Jb(a,e){let t=(a-1)/2,o=e*t,s=5;for(let i=0;i<50;i++)s=Math.asinh(Zb*s/o);let r=o/s,n=new Float32Array(a);for(let i=0;i<a;i++)n[i]=r*Math.sinh(s*(i/t-1));return n}function ey(a,e){let t=Jb(a,e),o=new Float32Array(a*a*3),s=new Float32Array(a*a),r=c=>c<a-1?t[c+1]-t[c]:t[c]-t[c-1];for(let c=0;c<a;c++)for(let h=0;h<a;h++){let d=c*a+h;o[d*3]=t[h],o[d*3+2]=t[c],s[d]=Math.max(r(h),r(c))}let n=new Uint32Array((a-1)*(a-1)*6),i=0;for(let c=0;c<a-1;c++)for(let h=0;h<a-1;h++){let d=c*a+h,u=d+1,f=d+a,p=f+1;n[i++]=d,n[i++]=f,n[i++]=u,n[i++]=u,n[i++]=f,n[i++]=p}let l=new Nt.BufferGeometry;return l.setAttribute("position",new Nt.BufferAttribute(o,3)),l.setAttribute("aSpacing",new Nt.BufferAttribute(s,1)),l.setIndex(new Nt.BufferAttribute(n,1)),l}function Fl(a,{quality:e="high",mirror:t=!1}={}){let[o,s]=Ll[e]||Ll.high,r=a.gpu();Vo(a);let n={...Ht,...r.uniforms,uWaveGrid:{value:r.grid},uWaveGridN:{value:r.gridN},uWaveFarGrid:{value:r.farGrid},uWaveFarN:{value:r.farN},uWaveDir:{value:r.dir},uWaveBeachGrid:{value:r.beachGrid},...Wi(Je.WIND.toward),...Xu(Je.WIND.toward),uOrigin:{value:new Nt.Vector2},uNearPatch:{value:new Nt.Vector4},uNearGridSp:{value:s},uWaveDebug:{value:0},uSunDir:he.uSunDir,uSunColor:he.uSunColor,uSkyCube:{value:null},uHasSky:{value:0},uSkyFlip:{value:1},uCloudShadowMap:he.uCloudShadowMap,uCloudShadowMatrix:he.uCloudShadowMatrix,uHeightMap:he.uHeightMap,uHeightBounds:he.uHeightBounds,uHasHeightMap:{value:0},...qs,...Ja},i=new Nt.ShaderMaterial({name:"ocean",uniforms:n,vertexShader:Ml,fragmentShader:kl,defines:t?{OCEAN_MIRROR:""}:{},transparent:!0,premultipliedAlpha:!0,blending:Nt.CustomBlending,blendSrc:Nt.OneFactor,blendDst:Nt.OneMinusSrcAlphaFactor,blendSrcAlpha:Nt.OneFactor,blendDstAlpha:Nt.ZeroFactor,depthWrite:!0}),l=new Nt.Mesh(ey(o,s),i);l.name="ocean",l.frustumCulled=!1;let c=s*2;return l.onBeforeRender=(h,d,u)=>{il(a,he.uTime.value),n.uOrigin.value.set(Math.round(u.position.x/c)*c,Math.round(u.position.z/c)*c);let f=he.uSkyCube.value;n.uSkyCube.value=f,n.uHasSky.value=f?1:0,n.uSkyFlip.value=f&&f.isRenderTargetTexture?1:-1,n.uHasHeightMap.value=he.uHeightMap.value?1:0},l}var Ll,Zb,zp,Pl=ve(()=>{Lt();Ur();Go();$o();Go();qo();Vr();xs();Ll={low:[640,.5],medium:[1024,.4],high:[1536,.3]},Zb=25e3,zp=a=>(Ll[a]||Ll.high)[1]});import*as De from"./vendor/three-0.187.0/three.module.js";function ay(a,e=2){let t=a.mesh.geometry,{nTheta:o,nR:s}=a.grid,r=s+1,n=[];for(let p=0;p<o;p+=e)n.push(p);let i=[];for(let p=0;p<=s;p+=e)i.push(p);i[i.length-1]!==s&&i.push(s);let l=new De.BufferGeometry;for(let p of Object.keys(t.attributes))l.setAttribute(p,t.attributes[p]);let c=n.length,h=i.length,d=new Uint32Array(c*(h-1)*6),u=0;for(let p=0;p<c;p++){let m=n[p]*r,g=n[(p+1)%c]*r;for(let x=0;x<h-1;x++){let v=m+i[x],w=m+i[x+1],S=g+i[x],b=g+i[x+1];d[u++]=v,d[u++]=S,d[u++]=w,d[u++]=w,d[u++]=S,d[u++]=b}}l.setIndex(new De.BufferAttribute(d,1)),l.boundingSphere=t.boundingSphere;let f=new De.Mesh(l,a.mesh.material);return f.name="terrain-reflection",f.frustumCulled=!1,f.receiveShadow=!0,f}function Hp(a,{scene:e,terrain:t=null,waveField:o=null,quality:s="high",planeY:r=.3,clipY:n=0,scale:i}={}){let l=i??(s==="low"?.33:.5),c=new De.WebGLRenderTarget(4,4,{type:De.HalfFloatType,generateMipmaps:!0,minFilter:De.LinearMipmapLinearFilter,magFilter:De.LinearFilter,depthTexture:new De.DepthTexture(4,4,De.UnsignedIntType)});c.texture.name="wet-reflection";let h=new De.PerspectiveCamera;h.layers.set(Uc);let d=[];if(t&&d.push(ay(t,s==="low"?4:2)),o){let y=Fl(o,{quality:"low",mirror:!0});y.name="ocean-reflection",d.push(y)}for(let y of d)y.layers.set(Uc),e.add(y);let u=new De.Vector2,f=[new De.Plane(new De.Vector3(0,1,0),-n)],p=new De.Vector3,m=new De.Vector3,g=new De.Color,x=!0,v=new De.Mesh(new De.BufferGeometry().setAttribute("position",new De.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3)),new De.ShaderMaterial({name:"mirror-depth-pack",glslVersion:De.GLSL3,uniforms:{uDepth:{value:c.depthTexture},uSize:{value:new De.Vector2},uBlock:{value:new De.Vector4}},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D uDepth;
uniform ivec2 uSize;
uniform ivec4 uBlock;
out vec4 oD;
void main() {
  ivec2 b = ivec2(gl_FragCoord.xy) - uBlock.xy;
  vec4 d;
  for (int k = 0; k < 4; k++) d[k] = texelFetch(uDepth, ivec2(min(4 * b.x + k, uSize.x - 1), b.y), 0).r;
  oD = d;
}`,depthTest:!1,depthWrite:!1,blending:De.NoBlending,toneMapped:!1}));v.frustumCulled=!1;let w=new De.OrthographicCamera(-1,1,1,-1,0,1),S=qs,b={target:c,camera:h,proxies:d,planeY:r,clipY:n,lastMs:0,include(...y){for(let C of y)C.traverse(R=>R.layers.enable(Uc))},set enabled(y){x=y,y||(S.uMirrorParams.value.x=0)},get enabled(){return x},update(y,C,R,E=!0){if(!x||!E||R.position.y<b.planeY+.05){S.uMirrorParams.value.x=0;return}let k=performance.now();y.getDrawingBufferSize(u);let B=Math.max(16,Math.round(u.x*l)),W=Math.max(16,Math.round(u.y*l));(c.width!==B||c.height!==W)&&c.setSize(B,W),R.updateMatrixWorld(),h.position.copy(R.position),h.position.y=2*b.planeY-R.position.y,p.set(0,0,-1).transformDirection(R.matrixWorld),p.y=-p.y,m.set(0,1,0).transformDirection(R.matrixWorld),m.y=-m.y,h.up.copy(m),h.lookAt(h.position.x+p.x,h.position.y+p.y,h.position.z+p.z),h.fov=Math.min(150,2*Math.atan(Math.tan(R.fov*Math.PI/360)*1.15)*180/Math.PI),h.aspect=R.aspect,h.near=R.near,h.far=R.far,h.updateProjectionMatrix(),h.updateMatrixWorld(),f[0].constant=-b.clipY,S.uMirrorParams.value.x=0,S.uMirrorTex.value=Vc;let I=pt.uSandPatch.value.w;pt.uSandPatch.value.w=0,pt.uSandTex.value.z=1;let U=y.getRenderTarget(),G=y.shadowMap.autoUpdate,X=y.getClearAlpha(),$=y.clippingPlanes;y.clippingPlanes=f,y.getClearColor(g),y.shadowMap.autoUpdate=!1,y.setRenderTarget(c),y.setClearColor(0,0),y.clear(),y.render(C,h),y.setRenderTarget(U),y.clippingPlanes=$,y.setClearColor(g,X),y.shadowMap.autoUpdate=G,pt.uSandPatch.value.w=I,pt.uSandTex.value.z=0,S.uMirrorTex.value=c.texture,v.material.uniforms.uSize.value.set(B,W);let V=Bt.block("mirror-depth",Math.ceil(B/4),W);v.material.uniforms.uBlock.value.copy(V),Bt.draw(y,v,w,V),S.uMirrorDepth.value.set(V.x,V.y,B,W),S.uMirrorViewProj.value.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),S.uMirrorInvViewProj.value.copy(S.uMirrorViewProj.value).invert();let Q=2*Math.tan(h.fov*Math.PI/360)/W;S.uMirrorParams.value.set(1,Q,Math.floor(Math.log2(Math.max(B,W)))-1,S.uMirrorParams.value.w),b.lastMs=performance.now()-k},dispose(){c.dispose(),v.geometry.dispose(),v.material.dispose();for(let y of d)y.removeFromParent()}};return b}var Uc,Vc,ty,qs,Vr=ve(()=>{Lt();Pl();Io();po();_l();Uc=5,Vc=new De.DataTexture(new Uint8Array([0,0,0,0]),1,1);Vc.needsUpdate=!0;ty={get x(){return he.uSkyCube.value?1:0},get y(){let a=he.uSkyCube.value;return a&&a.isRenderTargetTexture?1:-1},get z(){let a=he.uSkyCube.value,e=a&&(a.image&&a.image.width||a.source&&a.source.data&&a.source.data[0]&&a.source.data[0].width);return e?Math.log2(e):6}},qs={uMirrorTex:{value:Vc},uMirrorDepth:{value:new De.Vector4},uDataAtlas:Bt.uniform,uMirrorViewProj:{value:new De.Matrix4},uMirrorInvViewProj:{value:new De.Matrix4},uMirrorParams:{value:new De.Vector4(0,.003,6,2500)},uMirrorSky:he.uSkyCube,uMirrorSkyInfo:{value:ty}}});var Kn,qc=ve(()=>{Kn=`
#ifndef TX_NOISE
#define TX_NOISE
const float TX_TAU = 6.28318530718;

uvec3 txPcg3(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}
vec3 txHash3(ivec2 c, int seed) { return vec3(txPcg3(uvec3(ivec3(c, seed) + 32768))) * (1.0 / 4294967296.0); }
vec2 txHash2(ivec2 c, int seed) { return txHash3(c, seed).xy; }
float txHash1(ivec2 c, int seed) { return txHash3(c, seed).x; }
// GLSL ES leaves % undefined for negative operands: offset into the positives first.
ivec2 txWrap(ivec2 c, ivec2 period) { return (c + period * 4096) % period; }
vec2 txShift(int seed) { return txHash2(ivec2(seed, 7), 991) * 64.0; }

vec2 txWrapDist(vec2 a, vec2 b) { vec2 d = b - a; return d - floor(d + 0.5); }
float txSmin(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
float txSat(float x) { return clamp(x, 0.0, 1.0); }
float txRemap(float x, float a, float b) { return clamp((x - a) / (b - a), 0.0, 1.0); }

// ---- Gradient (Perlin) noise -------------------------------------------
vec2 txGrad(ivec2 c, int seed) { float a = TX_TAU * txHash1(c, seed); return vec2(cos(a), sin(a)); }
float txPerlinP(vec2 p, ivec2 period, int seed) {
  vec2 i = floor(p), f = p - i;
  ivec2 c = ivec2(i);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float n00 = dot(txGrad(txWrap(c, period), seed), f);
  float n10 = dot(txGrad(txWrap(c + ivec2(1, 0), period), seed), f - vec2(1.0, 0.0));
  float n01 = dot(txGrad(txWrap(c + ivec2(0, 1), period), seed), f - vec2(0.0, 1.0));
  float n11 = dot(txGrad(txWrap(c + ivec2(1, 1), period), seed), f - vec2(1.0, 1.0));
  return 1.4142 * mix(mix(n00, n10, u.x), mix(n01, n11, u.x), u.y);
}
float txPerlin(vec2 uv, vec2 cells, int seed) {
  return txPerlinP(uv * cells + txShift(seed), ivec2(cells + 0.5), seed);
}

float txFbm(vec2 uv, vec2 cells, int oct, float gain, int seed) {
  float s = 0.0, a = 1.0, n = 0.0;
  for (int i = 0; i < 10; i++) {
    if (i >= oct) break;
    s += a * txPerlin(uv, cells, seed + i * 131);
    n += a; a *= gain; cells *= 2.0;
  }
  return s / n * 1.6;
}
float txRidged(vec2 uv, vec2 cells, int oct, float gain, int seed) {
  float s = 0.0, a = 1.0, n = 0.0, w = 1.0;
  for (int i = 0; i < 10; i++) {
    if (i >= oct) break;
    float r = 1.0 - abs(txPerlin(uv, cells, seed + i * 131));
    r *= r;
    s += a * r * w; n += a;
    w = clamp(r * 1.8, 0.0, 1.0);
    a *= gain; cells *= 2.0;
  }
  return s / n;
}
float txBillow(vec2 uv, vec2 cells, int oct, float gain, int seed) {
  float s = 0.0, a = 1.0, n = 0.0;
  for (int i = 0; i < 10; i++) {
    if (i >= oct) break;
    s += a * abs(txPerlin(uv, cells, seed + i * 131));
    n += a; a *= gain; cells *= 2.0;
  }
  return s / n * 1.6;
}

// ---- Domain warping (Quilez) ----------------------------------------------
vec2 txWarp(vec2 uv, vec2 cells, float amount, int oct, int seed) {
  return uv + amount * vec2(txFbm(uv, cells, oct, 0.5, seed), txFbm(uv, cells, oct, 0.5, seed + 17));
}
vec2 txWarp2(vec2 uv, vec2 cells, float amount, int oct, int seed) {
  vec2 q = txWarp(uv, cells, amount, oct, seed) - uv;
  return txWarp(uv + q, cells, amount, oct, seed + 53) - q;
}

// ---- Periodic rotating simplex noise with gradient (psrdnoise, 2-D) -----
// p in lattice units; period.x a whole number, period.y an even whole number.
float txSimplexP(vec2 x, vec2 period, float alpha, int seed, out vec2 gradient) {
  vec2 uv = vec2(x.x + x.y * 0.5, x.y);
  vec2 i0 = floor(uv), f0 = fract(uv);
  float cmp = step(f0.y, f0.x);
  vec2 o1 = vec2(cmp, 1.0 - cmp);
  vec2 v0 = vec2(i0.x - i0.y * 0.5, i0.y);
  vec2 v1 = vec2(v0.x + o1.x - o1.y * 0.5, v0.y + o1.y);
  vec2 v2 = vec2(v0.x + 0.5, v0.y + 1.0);
  vec2 x0 = x - v0, x1 = x - v1, x2 = x - v2;
  vec3 xw = mod(vec3(v0.x, v1.x, v2.x), period.x);
  vec3 yw = mod(vec3(v0.y, v1.y, v2.y), period.y);
  vec3 iu = floor(xw + 0.5 * yw + 0.5);
  vec3 iv = floor(yw + 0.5);
  vec3 psi = TX_TAU * vec3(txHash1(ivec2(iu.x, iv.x), seed), txHash1(ivec2(iu.y, iv.y), seed), txHash1(ivec2(iu.z, iv.z), seed)) + alpha;
  vec2 g0 = vec2(cos(psi.x), sin(psi.x)), g1 = vec2(cos(psi.y), sin(psi.y)), g2 = vec2(cos(psi.z), sin(psi.z));
  vec3 w = max(0.8 - vec3(dot(x0, x0), dot(x1, x1), dot(x2, x2)), 0.0);
  vec3 w2 = w * w, w4 = w2 * w2;
  vec3 gdotx = vec3(dot(g0, x0), dot(g1, x1), dot(g2, x2));
  float n = dot(w4, gdotx);
  vec3 dw = -8.0 * w2 * w * gdotx;
  gradient = 10.9 * (w4.x * g0 + dw.x * x0 + w4.y * g1 + dw.y * x1 + w4.z * g2 + dw.z * x2);
  return 10.9 * n;
}
float txSimplex(vec2 uv, vec2 cells, float alpha, int seed, out vec2 grad) {
  float n = txSimplexP(uv * cells + txShift(seed), floor(cells + 0.5), alpha, seed, grad);
  grad *= cells;
  return n;
}
// Curl of a simplex fBm stream function: a divergence-free flow field
// (d psi/dv, -d psi/du), in stream-function units per tile.
vec2 txCurl(vec2 uv, vec2 cells, int oct, int seed) {
  vec2 c = vec2(0.0); float a = 1.0;
  for (int i = 0; i < 6; i++) {
    if (i >= oct) break;
    vec2 g; txSimplex(uv, cells, 0.0, seed + i * 71, g);
    c += a * vec2(g.y, -g.x) / cells.x;
    a *= 0.5; cells *= 2.0;
  }
  return c;
}

// ---- Worley / Voronoi -----------------------------------------------------
struct TxCell {
  float f1;        // distance to the nearest feature point (cell units)
  float f2;        // distance to the second nearest
  float edge;      // distance to the cell border (cell units): to the F1-F2 bisector
                   // in txVoronoi (exact near most borders, cheap), to the nearest
                   // border in txVoronoiEdge (exact, ~2x the shader cost)
  vec2 toF1;       // vector from the sample to the nearest feature (cell units)
  float id;        // hash of the nearest cell in [0,1)
  vec2 centre;     // the nearest feature point in uv (may lie outside 0..1)
  ivec2 cell;      // wrapped lattice index of the nearest cell
};
TxCell txVoronoi(vec2 uv, vec2 cells, float jitter, int seed) {
  vec2 p = uv * cells;
  ivec2 period = ivec2(cells + 0.5);
  vec2 ip = floor(p), fp = p - ip;
  ivec2 c = ivec2(ip);
  float d1 = 1e9, d2 = 1e9;
  vec2 mr = vec2(0.0), mr2 = vec2(0.0); ivec2 mo = ivec2(0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec2 o = ivec2(x, y);
    vec2 r = vec2(o) + 0.5 + jitter * (txHash2(txWrap(c + o, period), seed) - 0.5) - fp;
    float d = dot(r, r);
    if (d < d1) { d2 = d1; mr2 = mr; d1 = d; mr = r; mo = o; } else if (d < d2) { d2 = d; mr2 = r; }
  }
  TxCell o;
  o.f1 = sqrt(d1); o.f2 = sqrt(d2); o.toF1 = mr;
  o.edge = dot(0.5 * (mr + mr2), normalize(mr2 - mr + 1e-7));
  o.cell = txWrap(c + mo, period);
  o.id = txHash1(o.cell, seed + 977);
  o.centre = (p + mr) / cells;
  return o;
}
// As txVoronoi, with the exact distance to the nearest cell border (Quilez's
// two-pass method). Use it for cracks and joints; it doubles the cost.
TxCell txVoronoiEdge(vec2 uv, vec2 cells, float jitter, int seed) {
  TxCell o = txVoronoi(uv, cells, jitter, seed);
  vec2 p = uv * cells;
  ivec2 period = ivec2(cells + 0.5);
  vec2 ip = floor(p), fp = p - ip;
  ivec2 c = ivec2(ip);
  ivec2 mo = ivec2(floor(p + o.toF1)) - c;
  float e = 1e9;
  for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) {
    ivec2 q = mo + ivec2(x, y);
    vec2 r = vec2(q) + 0.5 + jitter * (txHash2(txWrap(c + q, period), seed) - 0.5) - fp;
    vec2 dr = r - o.toF1;
    if (dot(dr, dr) > 1e-5) e = min(e, dot(0.5 * (o.toF1 + r), normalize(dr)));
  }
  o.edge = e;
  return o;
}
#endif
`});var Xn,Np,Wp,Op,Gp,Bp,Dl,Ip,Up,Vp,qp,$p,jp=ve(()=>{Xn=`
uniform vec2 uRes;          // texels per tile (w, h)
uniform vec2 uSize;         // metres per tile (u, v)
uniform float uHeightScale; // metres for h = 0..1
ivec2 txWrapTexel(ivec2 c, ivec2 r) { return (c + r * 64) % r; }
// Bilinear fetch with wrap from an unfiltered (float) texture, uv in tile units.
vec4 txBilinear(highp sampler2D t, vec2 uv) {
  ivec2 r = textureSize(t, 0);
  vec2 p = uv * vec2(r) - 0.5;
  vec2 i = floor(p), f = p - i;
  ivec2 c = ivec2(i);
  vec4 a = texelFetch(t, txWrapTexel(c, r), 0), b = texelFetch(t, txWrapTexel(c + ivec2(1, 0), r), 0);
  vec4 d = texelFetch(t, txWrapTexel(c + ivec2(0, 1), r), 0), e = texelFetch(t, txWrapTexel(c + ivec2(1, 1), r), 0);
  return mix(mix(a, b, f.x), mix(d, e, f.x), f.y);
}
`,Np=`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Wp=(a,e)=>`
${Xn}
${e}
${a}
uniform float uRelief;
layout(location = 0) out highp vec4 txOut;
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  txOut = vec4(txErosionInit(uv) * uRelief, 0.0, 0.0, 0.0);
}`,Op=(a,e,t)=>`
${Xn}
${t?`uniform highp sampler2D uErosion;
uniform float uRelief;
vec4 txEroded(vec2 uv) { vec4 s = txBilinear(uErosion, uv); s.x /= uRelief; return s; }`:""}
${e}
#define TX_STAGE_HEIGHT
${a}
layout(location = 0) out highp vec4 txOut;
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  txOut = txHeight(uv);
}`,Gp=`
${Xn}
uniform highp sampler2D uHeightTex;
uniform float uAoRadius;    // metres
uniform float uCurvRadius;  // metres
float Hn(ivec2 c) { return texelFetch(uHeightTex, txWrapTexel(c, ivec2(uRes)), 0).r * uHeightScale; }
float Hb(vec2 texelPos) { return txBilinear(uHeightTex, texelPos / uRes).r * uHeightScale; }
layout(location = 0) out highp vec4 txOut;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec2 P = gl_FragCoord.xy;
  vec2 texel = uSize / uRes;
  float h = Hn(c);
  float tl = Hn(c + ivec2(-1, 1)), t = Hn(c + ivec2(0, 1)), tr = Hn(c + ivec2(1, 1));
  float l = Hn(c + ivec2(-1, 0)), r = Hn(c + ivec2(1, 0));
  float bl = Hn(c + ivec2(-1, -1)), b = Hn(c + ivec2(0, -1)), br = Hn(c + ivec2(1, -1));
  float dx = ((tr + 2.0 * r + br) - (tl + 2.0 * l + bl)) / (8.0 * texel.x);
  float dy = ((tl + 2.0 * t + tr) - (bl + 2.0 * b + br)) / (8.0 * texel.y);
  vec3 n = normalize(vec3(-dx, -dy, 1.0));
  // Horizon-based AO: the mean over 8 directions of the sine of the highest
  // horizon within uAoRadius (cosine-weighted visibility, roughly).
  float occ = 0.0, ring = 0.0;
  for (int d = 0; d < 8; d++) {
    float a = (float(d) + 0.5) * 0.785398;
    vec2 dir = vec2(cos(a), sin(a));
    float ms = 0.0;
    for (int s = 1; s <= 6; s++) {
      float k = float(s) / 6.0;
      float rm = uAoRadius * k * k + 0.7 * min(texel.x, texel.y);
      float dh = Hb(P + dir * rm / texel) - h;
      ms = max(ms, dh / sqrt(dh * dh + rm * rm));
    }
    occ += ms;
    ring += Hb(P + dir * uCurvRadius / texel);
  }
  float ao = clamp(1.0 - occ / 8.0, 0.0, 1.0);
  float convex = (h - ring / 8.0) / uCurvRadius;
  txOut = vec4(n.xy, ao, convex);
}`,Bp=(a,e)=>`
${Xn}
uniform highp sampler2D uHeightTex;
uniform highp sampler2D uAnalysisTex;
uniform float uAoStrength;
struct TxGeo {
  float h;       // height 0..1 (x uHeightScale = metres)
  vec3 aux;      // the height pass's extra channels
  vec3 n;        // tangent-space normal from the height (Sobel)
  float ao;      // horizon AO of the height field at the set's aoRadius
  float convex;  // (h - ring mean) / curvRadius: > 0 on ridges and edges, < 0 in hollows
};
struct TxOut {
  vec3 albedo; float rough; float ao; vec3 n; float height;
  float f0;        // specular reflectance at normal incidence (0.02 water .. 0.08)
  float sparkle;   // glint facet density 0..1 (mica, quartz facets, salt crystals)
  float coat;      // clearcoat amount: water film on wet variants, wax cuticle
  float coatRough; // clearcoat roughness
  vec2 aniso;      // anisotropy direction (tangent space, unit; along the fibres)
  float anisoStrength;
  float sheen;     // fibre sheen amount
};
vec4 txHeightAt(vec2 uv) { return txBilinear(uHeightTex, uv); }
// Ring-mean height minus the centre at radius rm metres (metres; > 0 in hollows).
float txCavity(vec2 uv, float rm) {
  float s = 0.0, h = txHeightAt(uv).x;
  for (int d = 0; d < 8; d++) {
    float a = float(d) * 0.785398;
    s += txHeightAt(uv + vec2(cos(a), sin(a)) * rm / uSize).x;
  }
  return (s / 8.0 - h) * uHeightScale;
}
${e}
#define TX_STAGE_SURFACE
${a}
layout(location = 0) out highp vec4 txA;
layout(location = 1) out highp vec4 txB;
layout(location = 2) out highp vec4 txC;
#ifdef TX_ANISO
layout(location = 3) out highp vec4 txD;
#endif
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec2 uv = gl_FragCoord.xy / uRes;
  vec4 hh = texelFetch(uHeightTex, c, 0);
  vec4 an = texelFetch(uAnalysisTex, c, 0);
  TxGeo g;
  g.h = hh.x; g.aux = hh.yzw;
  g.n = vec3(an.xy, sqrt(max(0.0, 1.0 - dot(an.xy, an.xy))));
  g.ao = an.z; g.convex = an.w;
  TxOut o;
  o.albedo = vec3(0.5); o.rough = 0.8; o.ao = 1.0; o.n = g.n; o.height = g.h;
  o.f0 = 0.04; o.sparkle = 0.0; o.coat = 0.0; o.coatRough = 0.08;
  o.aniso = vec2(1.0, 0.0); o.anisoStrength = 0.0; o.sheen = 0.0;
  txSurface(uv, g, o);
  txA = vec4(clamp(o.albedo, 0.0, 1.0), clamp(o.ao * mix(1.0, g.ao, uAoStrength), 0.0, 1.0));
  txB = vec4(clamp(o.n.xy * 0.5 + 0.5, 0.0, 1.0), clamp(o.rough, 0.0, 1.0), clamp(o.height, 0.0, 1.0));
  txC = clamp(vec4(o.coat, o.coatRough, o.sparkle, o.f0 / 0.08), 0.0, 1.0);
#ifdef TX_ANISO
  vec2 ad = normalize(o.aniso + vec2(1e-6, 0.0));
  txD = clamp(vec4(ad * 0.5 + 0.5, o.anisoStrength, o.sheen), 0.0, 1.0);
#endif
}`,Dl=`
${Xn}
uniform highp sampler2D uState;
uniform highp sampler2D uFlux;
uniform vec2 uTilt;
uniform float uDt, uRain, uCapacity, uDissolve, uDeposit, uEvap, uTalus, uThermal;
ivec2 R() { return textureSize(uState, 0); }
vec4 S(ivec2 c) { return texelFetch(uState, txWrapTexel(c, R()), 0); }
vec4 F(ivec2 c) { return texelFetch(uFlux, txWrapTexel(c, R()), 0); }
// Velocity from the flux field (texels per unit time) given water depth d.
vec2 txVel(ivec2 c, float d) {
  vec4 f = F(c);
  float u = (F(c + ivec2(-1, 0)).y - f.x + f.y - F(c + ivec2(1, 0)).x) * 0.5;
  float v = (F(c + ivec2(0, -1)).w - f.z + f.w - F(c + ivec2(0, 1)).z) * 0.5;
  return vec2(u, v) / max(d, 0.02);
}
layout(location = 0) out highp vec4 txOut;
`,Ip=`
${Dl}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec4 s = S(c);
  float d = s.y + uRain * uDt;
  float H0 = s.x + d;
  vec4 Hn = vec4(S(c + ivec2(-1, 0)).x + S(c + ivec2(-1, 0)).y, S(c + ivec2(1, 0)).x + S(c + ivec2(1, 0)).y,
                 S(c + ivec2(0, -1)).x + S(c + ivec2(0, -1)).y, S(c + ivec2(0, 1)).x + S(c + ivec2(0, 1)).y);
  vec4 tilt = vec4(-uTilt.x, uTilt.x, -uTilt.y, uTilt.y);
  vec4 f = max(vec4(0.0), F(c) + uDt * 9.81 * (H0 - Hn + tilt));
  float sum = dot(f, vec4(1.0));
  float k = sum > 0.0 ? min(1.0, d / (sum * uDt)) : 0.0;
  txOut = f * k;
}`,Up=`
${Dl}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec4 s = S(c), f = F(c);
  float d1 = s.y + uRain * uDt;
  float inflow = F(c + ivec2(-1, 0)).y + F(c + ivec2(1, 0)).x + F(c + ivec2(0, -1)).w + F(c + ivec2(0, 1)).z;
  float d2 = max(0.0, d1 + uDt * (inflow - dot(f, vec4(1.0))));
  float dm = 0.5 * (d1 + d2);
  vec2 vel = txVel(c, dm);
  // Local slope of the terrain (plus the tilt).
  vec2 gb = 0.5 * vec2(S(c + ivec2(1, 0)).x - S(c + ivec2(-1, 0)).x, S(c + ivec2(0, 1)).x - S(c + ivec2(0, -1)).x) - uTilt;
  float sinA = length(gb) / sqrt(1.0 + dot(gb, gb));
  float cap = uCapacity * max(sinA, 0.03) * length(vel) * min(dm, 1.0);
  float b = s.x, sed = s.z;
  if (cap > sed) { float e = uDissolve * (cap - sed) * uDt * 10.0; b -= e; sed += e; }
  else { float e = uDeposit * (sed - cap) * uDt * 10.0; b += e; sed -= e; }
  d2 *= 1.0 - uEvap * uDt;
  float flow = mix(s.w, length(vel) * dm, 0.02);
  txOut = vec4(b, d2, sed, flow);
}`,Vp=`
${Dl}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec4 s = S(c);
  vec2 vel = txVel(c, s.y);
  vec2 from = (vec2(c) + 0.5 - vel * uDt) / vec2(R());
  s.z = txBilinear(uState, from).z;
  txOut = s;
}`,qp=`
${Dl}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec4 s = S(c);
  float db = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    if (x == 0 && y == 0) continue;
    ivec2 o = ivec2(x, y);
    float dist = length(vec2(o));
    // Height difference including the tilt plane (uTilt points downhill).
    float dh = S(c + o).x - s.x - dot(uTilt, vec2(o));
    float ex = abs(dh) - uTalus * dist;
    if (ex > 0.0) db += sign(dh) * ex / dist;
  }
  s.x += uThermal * db;
  txOut = s;
}`,$p=`
uniform highp sampler2D uTex;
layout(location = 0) out highp vec4 txOut;
void main() { txOut = textureLod(uTex, vec2(0.5), 16.0); }
`});import*as He from"./vendor/three-0.187.0/three.module.js";function sy(a,e,t,o){let s=new He.WebGLRenderTarget(a,e,{count:o,type:He.UnsignedByteType,format:He.RGBAFormat,depthBuffer:!1,minFilter:He.LinearMipmapLinearFilter,magFilter:He.LinearFilter,generateMipmaps:!0,wrapS:He.RepeatWrapping,wrapT:He.RepeatWrapping,anisotropy:t});return s.textures.forEach((r,n)=>{r.colorSpace=n===0?He.SRGBColorSpace:He.NoColorSpace}),s}async function Kp(a,e,{quality:t="high",progressive:o=!1,onSet:s=null,between:r=null}={}){let n=performance.now(),i=t==="low",l=a.capabilities.getMaxAnisotropy(),c=()=>new Promise(k=>typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>k()):setTimeout(k,0)),h=new bo(Gp,{uHeightTex:{value:null},uAoRadius:{value:.01},uCurvRadius:{value:.005}}),d=()=>({uState:{value:null},uFlux:{value:null},uTilt:{value:new He.Vector2},uDt:{value:0},uRain:{value:0},uCapacity:{value:0},uDissolve:{value:0},uDeposit:{value:0},uEvap:{value:0},uTalus:{value:0},uThermal:{value:0}}),u={flux:new bo(Ip,d()),water:new bo(Up,d()),advect:new bo(Vp,d()),thermal:new bo(qp,d())},f=new bo($p,{uTex:{value:null}}),p=[h,f,...Object.values(u)],m=0,g=async(k,B)=>{let W=performance.now(),I=new He.Scene;for(let U of k)I.add(U.mesh);B?a.compile(I,jc):await a.compileAsync(I,jc),m+=performance.now()-W},x=e.map(k=>{let B=k.glsl,W=k.erosion?Object.assign({},ny,k.erosion):null,I=new bo(Op($c(k.defines)+`
`+B,Kn,!!W),W?{uErosion:{value:null},uRelief:{value:1}}:{}),U=W?new bo(Wp($c(k.defines)+`
`+B,Kn),{uRelief:{value:1}}):null,G=[{name:k.name,description:k.description,defines:{}},...k.variants||[]],X=G.map($=>new bo(Bp($c(Object.assign({},k.defines,$.defines,k.anisotropy?{TX_ANISO:1}:{}))+`
`+B,Kn),{uHeightTex:{value:null},uAnalysisTex:{value:null},uAoStrength:{value:k.aoStrength??1}}));return{def:k,erosion:W,height:I,erosionInit:U,variants:G,surfaces:X,own:[I,...X,...U?[U]:[]]}}),v=[...p,...x.flatMap(k=>k.own)];if(o)await g(p,!0);else if(r)for(let k of v)await r(),await g([k],!1);else await g(v,!1);let w=new Map,S=(k,B,W)=>{let I=`${k}x${B}:${W}`;return w.has(I)||w.set(I,oy(k,B)),w.get(I)},b=new He.WebGLRenderTarget(8,1,{type:He.FloatType,depthBuffer:!1}),y=new Float32Array(32),C=new Map;for(let{def:k,erosion:B,height:W,erosionInit:I,variants:U,surfaces:G,own:X}of x){o&&await c();let $=i?k.res.map(Y=>Math.max(64,Y>>1)):k.res,[V,Q]=$,K=m;o&&await g(X,!0);let le=m-K,_=a.getRenderTarget(),H=a.autoClear;a.autoClear=!1;let F=(Y,oe=V,ee=Q)=>{Y.u.uRes.value.set(oe,ee),Y.u.uSize.value.set(k.size[0],k.size[1]),Y.u.uHeightScale.value=k.heightScale},N=performance.now(),A=0,P=S(V,Q,"h"),M=S(V,Q,"a");if(B){let Y=performance.now(),oe=B,ee=Math.max(32,Math.round(V*oe.scale)),D=Math.max(32,Math.round(Q*oe.scale)),Z=[S(ee,D,"s0"),S(ee,D,"s1")],O=[S(ee,D,"f0"),S(ee,D,"f1")];for(let j of O)a.setRenderTarget(j),a.setClearColor(0,0),a.clear();F(I,ee,D),I.u.uRelief.value=oe.relief,I.run(a,Z[0]);for(let j of Object.values(u)){let te=j.u;te.uRes.value.set(ee,D),te.uDt.value=oe.dt,te.uRain.value=oe.rain,te.uCapacity.value=oe.capacity,te.uDissolve.value=oe.dissolve,te.uDeposit.value=oe.deposit,te.uEvap.value=oe.evap,te.uTalus.value=oe.talus,te.uThermal.value=oe.thermal,te.uTilt.value.set(oe.tilt[0],oe.tilt[1])}let ae=0,re=0,se=(j,te)=>{j.u.uState.value=Z[ae].texture,j.u.uFlux.value=O[re].texture,te?(j.run(a,Z[1-ae]),ae=1-ae):(j.run(a,O[1-re]),re=1-re)};for(let j=0;j<oe.iterations;j++)se(u.flux,!1),se(u.water,!0),se(u.advect,!0),se(u.thermal,!0);W.u.uErosion.value=Z[ae].texture,W.u.uRelief.value=oe.relief,A=performance.now()-Y}F(W),W.run(a,P),F(h),h.u.uHeightTex.value=P.texture,h.u.uAoRadius.value=k.aoRadius??.01,h.u.uCurvRadius.value=k.curvRadius??(k.aoRadius??.01)*.5,h.run(a,M);let T=k.anisotropy?4:3,L=U.map((Y,oe)=>{let ee=sy(V,Q,l,T),D=G[oe];return F(D),D.u.uHeightTex.value=P.texture,D.u.uAnalysisTex.value=M.texture,D.run(a,ee),{name:Y.name,description:Y.description,parent:oe?k.name:null,size:k.size.slice(),res:[V,Q],heightScale:k.heightScale,tileable:k.tileable!==!1,A:ee.textures[0],B:ee.textures[1],C:ee.textures[2],D:ee.textures[3]||null,renderTarget:ee,glint:Object.assign({},ry,k.glint),specularColor:k.specularColor||[1,1,1],mean:new He.Color,meanRough:0,meanAo:1,bakeMs:0,compileMs:0,erosionMs:A,bytes:V*Q*4*T*4/3}});L.forEach((Y,oe)=>{for(let ee=0;ee<2;ee++)f.u.uTex.value=ee?Y.B:Y.A,b.viewport.set(oe*2+ee,0,1,1),f.run(a,b)}),a.readRenderTargetPixels(b,0,0,L.length*2,1,y);let q=performance.now()-N;L.forEach((Y,oe)=>{Y.mean.setRGB(y[oe*8],y[oe*8+1],y[oe*8+2]),Y.meanAo=y[oe*8+3],Y.meanRough=y[oe*8+6],Y.bakeMs=q/L.length,Y.compileMs=le/L.length,C.set(Y.name,Y)}),a.setRenderTarget(_),a.autoClear=H;for(let Y of X)Y.dispose();if(s)for(let Y of L)s(Y)}b.dispose();for(let k of w.values())k.dispose();for(let k of p)k.dispose();let R=performance.now()-n,E=0;for(let k of C.values())E+=k.bytes;return{sets:C,stats:{quality:t,progressive:o,compileMs:m,bakeMs:R-m,totalMs:R,bytes:E}}}var zl,jc,bo,oy,ry,$c,ny,Xp=ve(()=>{qc();jp();zl=null,jc=new He.OrthographicCamera(-1,1,1,-1,0,1),bo=class{constructor(e,t={},o={}){zl||(zl=new He.BufferGeometry,zl.setAttribute("position",new He.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))),this.material=new He.ShaderMaterial({glslVersion:He.GLSL3,vertexShader:Np,fragmentShader:e,defines:o,uniforms:Object.assign({uRes:{value:new He.Vector2},uSize:{value:new He.Vector2},uHeightScale:{value:1}},t),depthTest:!1,depthWrite:!1,blending:He.NoBlending,toneMapped:!1}),this.mesh=new He.Mesh(zl,this.material),this.mesh.frustumCulled=!1}get u(){return this.material.uniforms}run(e,t){e.setRenderTarget(t),e.render(this.mesh,jc)}dispose(){this.material.dispose()}},oy=(a,e)=>new He.WebGLRenderTarget(a,e,{type:He.FloatType,format:He.RGBAFormat,depthBuffer:!1,minFilter:He.NearestFilter,magFilter:He.NearestFilter,generateMipmaps:!1,wrapS:He.RepeatWrapping,wrapT:He.RepeatWrapping});ry={facets:.6,spread:.35,tolerance:.03,coverage:.3,f0:.05},$c=(a={})=>Object.entries(a).map(([e,t])=>`#define ${e} ${t}`).join(`
`),ny={iterations:80,relief:24,dt:.05,rain:.02,capacity:1,dissolve:.3,deposit:.3,evap:.05,talus:.6,thermal:.1,tilt:[0,0],scale:1}});var Qp={};ia(Qp,{glslColor:()=>Te});import*as Yp from"./vendor/three-0.187.0/three.module.js";function Te(a){let e=new Yp.Color(a);return`vec3(${e.r.toFixed(5)}, ${e.g.toFixed(5)}, ${e.b.toFixed(5)})`}var $a=ve(()=>{});var Zp={};ia(Zp,{default:()=>ly});var iy,ly,Jp=ve(()=>{sa();$a();iy=`
${gt}
#define C_BINDER ${Te("#454546")}
#define C_SEAL ${Te("#1A1919")}
#define C_CHIP ${Te("#7C7A76")}
#define C_CHIP_DARK ${Te("#4A4846")}
#define C_CHIP_WARM ${Te("#80766A")}

// Wheel path: 1 in the longitudinal band where traffic polishes the stones.
float wheelPath(vec2 uv) {
  float v = uv.y + 0.03 * txFbm(uv, vec2(3.0, 1.0), 3, 0.5, 4);
  float d = abs(fract(v - 0.35 + 0.5) - 0.5);           // tile units from the band centre
  return (1.0 - smoothstep(0.08, 0.17, d)) * (0.75 + 0.25 * txFbm(uv, vec2(6.0, 6.0), 2, 0.5, 5));
}

// A crack line (distance m to it) wandering about a straight path.
float crackLine(float along, float across, float centre, float wander, int seed) {
  float w = wander * txFbm(vec2(along, 0.37 + float(seed) * 0.11), vec2(5.0, 1.0), 4, 0.5, seed);
  return abs(fract(across - centre - w + 0.5) - 0.5) * 2.0;   // 2 m tile
}

// Long runs along a crack line: 1 where the crack is present.
float run(float along, float k, float lo, int seed) {
  return smoothstep(lo, lo + 0.25, txFbm(vec2(along, k), vec2(2.0, 1.0), 3, 0.5, seed));
}

// Crack network: crack (1 in an open crack) and sealant coverage. Long
// longitudinal and transverse cracks, and block cracking on the borders of a
// low-jitter Voronoi grid (so its borders run mostly along and across the
// road). Sealant follows one longitudinal crack and some block borders; the
// bands taper where a run ends. The rest stay open.
void cracks(vec2 uv, out float crack, out float seal) {
  float dl1 = crackLine(uv.x, uv.y, 0.12, 0.012, 31), r1 = run(uv.x, 0.1, -0.25, 41);
  float dl2 = crackLine(uv.x, uv.y, 0.62, 0.015, 32), r2 = run(uv.x, 0.6, -0.2, 42);
  float dt1 = crackLine(uv.y, uv.x, 0.21, 0.02, 33), q1 = run(uv.y, 0.2, -0.1, 43);
  float dt2 = crackLine(uv.y, uv.x, 0.58, 0.02, 34), q2 = run(uv.y, 0.5, -0.4, 44);
  float dt3 = crackLine(uv.y, uv.x, 0.86, 0.02, 35), q3 = run(uv.y, 0.8, 0.0, 45);
  // Block cracking on some Voronoi borders between them.
  vec2 wq = txWarp(uv, vec2(8.0, 8.0), 0.008, 3, 7);
  TxCell blk = txVoronoiEdge(wq, vec2(6.0, 6.0), 0.5, 11);
  float dB = blk.edge * (2.0 / 6.0);                      // 0.33 m cells
  float rB = smoothstep(-0.05, 0.2, txFbm(uv, vec2(3.0, 3.0), 3, 0.5, 46));
  // Widths vary along each crack.
  float wv = txSat(0.5 + txFbm(uv, vec2(24.0, 24.0), 2, 0.5, 16));
  float wl = 0.0012 + 0.0016 * wv, wt = 0.0009 + 0.0012 * wv, wb = 0.0006 + 0.0008 * wv;
  float c = 0.0;
  c = max(c, r1 * (1.0 - smoothstep(wl * 0.5, wl, dl1)));
  c = max(c, r2 * (1.0 - smoothstep(wl * 0.5, wl, dl2)));
  c = max(c, q1 * (1.0 - smoothstep(wt * 0.5, wt, dt1)));
  c = max(c, q2 * (1.0 - smoothstep(wt * 0.5, wt, dt2)));
  c = max(c, q3 * (1.0 - smoothstep(wt * 0.5, wt, dt3)));
  c = max(c, rB * (1.0 - smoothstep(wb * 0.5, wb, dB)));
  crack = c;
  float rag = 0.004 * txFbm(uv, vec2(60.0, 60.0), 3, 0.5, 18);
  float band = 0.022 + 0.006 * txFbm(uv, vec2(5.0, 5.0), 2, 0.5, 19) + rag;
  float sB = rB * smoothstep(0.05, 0.3, txFbm(uv, vec2(4.0, 4.0), 3, 0.5, 47));
  float b1 = band * smoothstep(0.2, 0.9, r1), b3 = band * 0.8 * smoothstep(0.2, 0.9, sB);
  float s1 = (1.0 - smoothstep(b1 - 0.003, b1, dl1)) * step(0.004, b1);
  float s3 = (1.0 - smoothstep(b3 - 0.003, b3, dB)) * step(0.004, b3);
  seal = max(s1, s3);
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  // Stones: rounded, partly embedded, ~9 mm apart with binder between;
  // a finer stone population fills some gaps.
  TxCell c = txVoronoi(uv, vec2(220.0, 220.0), 0.9, 21);
  float r = 0.32 + 0.12 * fract(c.id * 13.1);
  float d = c.f1 / r;
  float dome = sqrt(txSat(1.0 - d * d)) * step(0.1, c.id);
  float lump = 1.0 + 0.25 * txFbm(uv, vec2(700.0, 700.0), 1, 0.5, 25);
  float stoneH = dome * 0.0016 * (0.7 + 0.3 * fract(c.id * 31.7)) * lump;
  float id = c.id;
  TxCell c2 = txVoronoi(uv, vec2(480.0, 480.0), 0.9, 24);
  float d2 = c2.f1 / 0.38;
  float h2 = sqrt(txSat(1.0 - d2 * d2)) * step(0.45, c2.id) * 0.0008;
  if (h2 > stoneH) { stoneH = h2; id = c2.id; }
  // Binder: rises around the stones off the wheel path, worn low in it.
  float wp = wheelPath(uv);
  float binder = 0.00045 * (1.0 - 0.6 * wp) + 0.00012 * txFbm(uv, vec2(300.0, 300.0), 2, 0.5, 22);
  float h = max(stoneH, binder);
  float crack, seal;
  cracks(uv, crack, seal);
  h -= crack * 0.0025;
  // Sealant: a flat film 1-2 mm proud of the binder.
  float sealH = 0.0016 + 0.0003 * txFbm(uv, vec2(30.0, 30.0), 2, 0.5, 26);
  h = mix(h, max(h, sealH), seal);
  float isStone = step(binder, stoneH) * (1.0 - step(0.5, seal));
  return vec4(0.5 + h / uHeightScale, crack, seal, isStone * (1.0 + 0.5 * id));
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float crack = g.aux.x, seal = g.aux.y;
  float isStone = step(0.5, g.aux.z), id = fract(g.aux.z * 2.0);
  float wp = wheelPath(uv);
  float v = fract(id * 47.3);
  vec3 chip = id < 0.65 ? C_CHIP : (id < 0.88 ? C_CHIP_DARK : C_CHIP_WARM);
  chip *= 0.8 + 0.35 * v;
  // Stones keep a dull binder film except their tops in the wheel path.
  float top = smoothstep(0.0, 0.6, g.convex * 4.0 + 0.2);
  float bare = isStone * mix(0.45, 0.95, wp * top);
  vec3 binder = C_BINDER * (0.85 + 0.3 * txSat(0.5 + txFbm(uv, vec2(60.0, 60.0), 3, 0.5, 31)));
  vec3 c = mix(binder, chip, bare);
  float oil = smoothstep(0.1, 0.6, txFbm(uv, vec2(2.0, 2.0), 4, 0.5, 32)) * (0.7 + 0.3 * txFbm(uv, vec2(24.0, 24.0), 2, 0.5, 33));
  c *= 1.0 - 0.25 * txSat(oil) * (0.5 + 0.5 * wp);
  c = mix(c, C_SEAL * 0.6, crack);
  c = mix(c, C_SEAL * (0.9 + 0.2 * txFbm(uv, vec2(40.0, 40.0), 2, 0.5, 34)), seal);
  o.albedo = c;
  float rough = mix(0.85, 0.42, isStone * wp * top);
  rough = mix(rough, 0.7, txSat(oil) * 0.5);
  o.rough = mix(rough, 0.45, seal);
  o.ao = 1.0 - 0.5 * crack;
  // Specular: binder and sealant are plain dielectrics (F0 0.04); quartz and
  // feldspar faces on the stones glint, most where the wheel path has
  // polished them bare; the dull binder film and sealant cover them.
  o.f0 = 0.04;
  float glassy = id < 0.65 ? 0.7 : (id < 0.88 ? 0.25 : 0.45);
  o.sparkle = isStone * glassy * mix(0.25, 1.0, wp * top) * (1.0 - seal) * (1.0 - crack);
}
#endif
`,ly={name:"asphalt",description:"Aged chip-seal asphalt: embedded rounded stones, near-black binder, polished wheel path, longitudinal/transverse cracks, flat sealant overbands",size:[2,2],res:[1024,1024],heightScale:.006,aoRadius:.006,curvRadius:.003,aoStrength:.8,glsl:iy,glint:{facets:.15,spread:.3,tolerance:.03,coverage:.2,f0:.045}}});var em={};ia(em,{BLUFF_CREST_V:()=>Yn,BLUFF_UV_GLSL:()=>Hl,default:()=>hy});var Yn,Hl,cy,hy,Kc=ve(()=>{sa();$a();Yn=.97,Hl=`
#ifndef TX_BLUFF_UV
#define TX_BLUFF_UV
// Bluff texture coordinates from distance along the bluff (m) and depth below
// the crest (m). Tile 4 m; topsoil band once at the crest, sediment repeats.
vec2 bluffUV(float alongM, float depthM) {
  float d = max(depthM, 0.0);
  const float zone = (${Yn.toFixed(2)} - 0.5) * 4.0;   // 1.88 m
  float v = d < zone ? ${Yn.toFixed(2)} - d / 4.0 : 0.5 - mod(d - zone, 2.0) / 4.0;
  return vec2(alongM / 4.0, v);
}
#endif
`,cy=`
${gt}
#define C_TOPSOIL ${Te("#4C3D30")}
#define C_TOPSOIL_D ${Te("#33291F")}
#define C_BHOR ${Te("#9C6A44")}
#define C_IRON ${Te("#B8763E")}
#define C_SILT ${Te("#C9B08A")}
#define C_MATRIX ${Te("#A48C6C")}
#define C_ROOT ${Te("#A88E6C")}
const float V_CREST = ${Yn.toFixed(2)};
const float NB = 6.0;            // beds per 2 m sediment period
const float CELLM = 4.0 / 48.0;  // cobble cell (m)

// Sediment coordinate: one period per 2 m of depth (w = 2v), so v + 1 -> w + 2.
float sedW(vec2 uv) { return uv.y * 2.0; }

// Bed coordinate: floor() is the bed, fract() the position within it.
// A monotone periodic warp of w varies bed thickness; noise makes the
// contacts gently wavy along the bluff.
float bedCoord(vec2 uv, float w) {
  float ww = w + 0.03 * sin(TX_TAU * w * 2.0 + 1.3) + 0.01 * sin(TX_TAU * w * 5.0 + 0.4);
  return ww * NB + 0.3 * txFbm(vec2(uv.x, w), vec2(3.0, 2.0), 3, 0.5, 5) + 0.06 * txFbm(vec2(uv.x, w), vec2(12.0, 4.0), 2, 0.5, 6);
}
int bedIndex(float L) { return int(mod(floor(L), NB)); }

// Lamina phase within a bed: flat laminae, or (in cross-bedded beds)
// laminae that dip and undulate along the bluff like trough cross-sets.
float lamPhase(vec2 uv, float f, vec3 hb) {
  float n = 8.0 + 14.0 * hb.z;
  float dip = hb.x > 0.55 ? 2.5 * sin(TX_TAU * uv.x * 3.0 + hb.z * 6.0) + 1.2 * sin(TX_TAU * uv.x * 7.0 + hb.y * 6.0) : 0.0;
  return f * n + dip * smoothstep(0.0, 0.3, f);
}

// Cobble-lens probability at (u, w): bed 1 is the lens, pinching out along
// the bluff; the coarse beds hold scattered pebbles.
float gravelAt(vec2 uv, float w) {
  float L = bedCoord(uv, w);
  int b = bedIndex(L);
  float f = fract(L);
  vec3 hb = txHash3(ivec2(b, 0), 7);
  float lens = smoothstep(-0.3, 0.05, txFbm(vec2(uv.x, w), vec2(3.0, 2.0), 3, 0.5, 9)) * smoothstep(0.0, 0.1, f) * smoothstep(1.0, 0.8, f);
  if (b == 1) return 0.95 * lens;
  return hb.x < 0.35 ? 0.025 : 0.006;
}

// Rills: vertical runnels, one per column cell (if any), meandering and
// fading in and out down the face. Returns depth (m).
float rills(vec2 uv, float w, float cellsU, float density, float wMin, float wMax, float dMax, int seed) {
  int c = int(floor(uv.x * cellsU));
  float depth = 0.0;
  for (int i = -1; i <= 1; i++) {
    int cc = c + i;
    ivec2 wc = txWrap(ivec2(cc, 0), ivec2(int(cellsU + 0.5), 1));
    vec3 h = txHash3(wc, seed);
    if (h.x > density) continue;
    float cu = (float(wc.x) + 0.5) / cellsU;
    float uc = (float(cc) + 0.5 + 0.5 * (h.y - 0.5)) / cellsU;
    float mean = (0.5 * txPerlin(vec2(cu, w), vec2(cellsU, 2.0), seed + 1) + 0.12 * txPerlin(vec2(cu, w), vec2(cellsU, 5.0), seed + 2)) / cellsU;
    float act = smoothstep(-0.3, 0.3, txPerlin(vec2(cu, w), vec2(cellsU, 2.0), seed + 3) + 0.4 * (h.z - 0.5));
    float d = (uv.x - uc - mean) * uSize.x;
    float wr = mix(wMin, wMax, h.z) * (0.6 + 0.4 * act);
    float x = d / wr;
    depth = max(depth, dMax * act * (0.5 + 0.5 * h.z) * pow(txSat(1.0 - x * x), 2.0));
  }
  return depth;
}

// Depth below the crest (m) and topsoil weight (1 in the band, fading out
// above the crest into the filler).
float crestDepth(vec2 uv) { return (V_CREST - uv.y) * uSize.y; }
float topsoilBase(vec2 uv) {
  return 0.45 + 0.1 * txFbm(uv, vec2(3.0, 1.0), 3, 0.5, 31) + 0.18 * pow(txSat(txFbm(uv, vec2(7.0, 1.0), 2, 0.5, 32)), 2.0);
}
float topsoilAmt(vec2 uv) {
  float dc = crestDepth(uv);
  float zb = topsoilBase(uv);
  float a = smoothstep(zb + 0.04, zb - 0.04, dc);
  return a * smoothstep(1.0, V_CREST + 0.005, uv.y);
}

// Cobbles: rounded, flattened ovals in a Voronoi lattice of ~8 cm cells.
float cobbles(vec2 uv, float w, inout float mask, inout float pid) {
  TxCell pc = txVoronoi(vec2(uv.x, w), vec2(48.0, 24.0), 0.8, 41);
  float p = gravelAt(vec2(pc.centre.x, pc.centre.y * 0.5), pc.centre.y);
  if (pc.id >= p) return 0.0;
  float hh = fract(pc.id * 131.7);
  float r = 0.018 + 0.032 * hh * hh + 0.01 * fract(pc.id * 57.3);
  float e = 0.15 + 0.25 * fract(pc.id * 17.9);
  vec2 dm = pc.toF1 * CELLM;
  float d = length(dm / vec2(r * (1.0 + e), r * (1.0 - e * 0.7)));
  if (d >= 1.0) return 0.0;
  float contact = smoothstep(0.0, 0.01, pc.edge * CELLM);
  mask = max(mask, smoothstep(1.0, 0.85, d) * contact);
  pid = pc.id;
  return r * 0.6 * sqrt(1.0 - d * d) * contact;
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  float w = sedW(uv);
  float L = bedCoord(uv, w);
  int b = bedIndex(L);
  float f = fract(L);
  vec3 hb = txHash3(ivec2(b, 0), 7);
  // Differential erosion: cemented beds stand out as low ledges, soft ones recess.
  float res = hb.y - 0.5;
  float hBed = res * 0.035 * smoothstep(0.0, 0.1, f) * smoothstep(1.0, 0.88, f);
  float lp = lamPhase(uv, f, hb);
  float lamRelief = txHash1(ivec2(int(mod(floor(lp), 64.0)), b), 14) - 0.5;
  float hLam = lamRelief * 0.003 * smoothstep(0.0, 0.25, fract(lp)) * smoothstep(1.0, 0.75, fract(lp));
  float grit = txFbm(uv, vec2(96.0, 96.0), 3, 0.55, 11) * 0.0025;
  float face = txFbm(uv, vec2(2.0, 2.0), 4, 0.5, 12) * 0.035;
  float cm = 0.0, pid = 0.0;
  float hCob = cobbles(uv, w, cm, pid);
  float top = topsoilAmt(uv);
  float dc = crestDepth(uv);
  // Rills start below the topsoil (roots hold it) and cut down the face.
  float rillOn = 1.0 - smoothstep(-0.05, 0.15, topsoilBase(uv) + 0.15 - dc) * step(0.5, uv.y) * smoothstep(1.0, V_CREST + 0.005, uv.y);
  float rill = rills(uv, w, 10.0, 0.7, 0.12, 0.3, 0.06, 21) + rills(uv, w, 28.0, 0.45, 0.03, 0.07, 0.012, 23);
  rill *= rillOn;
  // Topsoil: proud, cohesive, broken into blocky peds.
  TxCell ped = txVoronoi(txWarp(uv, vec2(8.0, 8.0), 0.01, 2, 35), vec2(32.0, 32.0), 1.0, 33);
  float hTop = 0.025 - 0.007 * smoothstep(0.008, 0.0, ped.edge / 32.0 * uSize.x) + txFbm(uv, vec2(32.0, 32.0), 3, 0.55, 34) * 0.008;
  float hSed = hBed + hLam + grit + face + hCob - rill;
  float h = mix(hSed, hTop + face * 0.6, top);
  return vec4(0.5 + h / uHeightScale, cm, rill / 0.06, top);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float cm = g.aux.x, rill = txSat(g.aux.y), top = g.aux.z;
  float w = sedW(uv);
  float L = bedCoord(uv, w);
  int b = bedIndex(L);
  float f = fract(L);
  vec3 hb = txHash3(ivec2(b, 0), 7), hb2 = txHash3(ivec2(b, 1), 7);
  // Bed tone.
  vec3 c = mix(C_BLUFF, C_BLUFF_PALE, hb.z * 0.8);
  if (hb2.x < 0.3) c = mix(c, C_IRON, 0.65);
  else if (hb2.x > 0.8) c = mix(c, C_SILT, 0.7);
  else if (hb2.y < 0.2) c = mix(c, C_BLUFF_DARK, 0.6);
  if (b == 1) c = mix(c, C_MATRIX, 0.6);
  // Laminae and cross-bedded sets.
  float lp = lamPhase(uv, f, hb);
  float lt = txHash1(ivec2(int(mod(floor(lp), 64.0)), b), 13);
  c *= 0.92 + 0.14 * lt;
  // Clay partings along the bed contacts.
  c = mix(c, C_BLUFF_DARK * 0.75, (1.0 - smoothstep(0.0, 0.03, f)) * 0.6);
  // Grain speckle and wash streaks down the face.
  c *= 0.9 + 0.2 * txSat(0.5 + txFbm(uv, vec2(160.0, 160.0), 2, 0.6, 51));
  c *= 1.0 + 0.08 * txFbm(vec2(uv.x, w), vec2(48.0, 2.0), 3, 0.5, 52);
  // Specular: matte sediment; quartz and mica grains in the sandy beds glint
  // faintly, fresh granitic and quartz cobble faces more; clay partings and
  // topsoil not at all.
  float clayLine = 1.0 - smoothstep(0.0, 0.03, f);
  float sandy = (hb2.x > 0.8 || hb2.y < 0.2) ? 0.35 : 1.0;
  float spark = 0.22 * sandy * (1.0 - clayLine);
  // Cobbles.
  if (cm > 0.0) {
    float cm2 = 0.0, pid = 0.0;
    cobbles(uv, w, cm2, pid);
    float k = fract(pid * 7.31);
    vec3 pc = k < 0.35 ? ${Te("#A79E94")} : k < 0.6 ? ${Te("#55514C")} : k < 0.72 ? ${Te("#7E4A38")} : k < 0.93 ? ${Te("#9C8668")} : ${Te("#CFC8BC")};
    // Iron staining from the matrix.
    pc = mix(pc, C_IRON * 0.8, 0.25 * fract(pid * 23.1));
    pc *= 0.85 + 0.3 * fract(pid * 91.3) + 0.15 * txFbm(uv, vec2(256.0, 256.0), 2, 0.5, 53);
    c = mix(c, pc, cm);
    spark = mix(spark, k < 0.35 ? 0.6 : k >= 0.93 ? 0.5 : 0.15, cm);
  }
  // Rill floors: fine, moister wash, a little darker and smoother.
  c *= 1.0 - 0.15 * smoothstep(0.2, 0.9, rill);
  // Topsoil band: dark loam with a reddish-brown B horizon beneath and roots.
  float dc = crestDepth(uv), zb = topsoilBase(uv);
  float bh = smoothstep(zb + 0.14, zb + 0.02, dc) * step(0.5, uv.y) * smoothstep(1.0, V_CREST + 0.005, uv.y);
  c = mix(c, C_BHOR, bh * 0.55);
  vec3 ts = mix(C_TOPSOIL, C_TOPSOIL_D, smoothstep(zb * 0.6, 0.0, dc));
  ts *= 0.88 + 0.24 * txSat(0.5 + txFbm(uv, vec2(40.0, 40.0), 3, 0.5, 54));
  float root = smoothstep(0.93, 0.985, 1.0 - abs(txPerlin(uv + vec2(0.004 * txPerlin(uv, vec2(8.0, 40.0), 56), 0.0), vec2(150.0, 6.0), 55)));
  float rootZone = top * smoothstep(zb + 0.25, zb * 0.3, dc);
  ts = mix(ts, C_ROOT, root * 0.7);
  c = mix(c, ts, top);
  c = mix(c, C_ROOT * 0.9, root * rootZone * (1.0 - top) * 0.6);
  c = mix(c, vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), 0.12);
  o.f0 = mix(0.037, 0.045, cm);
  o.sparkle = spark * (1.0 - top) * (1.0 - 0.5 * rill);
  o.albedo = c;
  o.rough = mix(mix(0.92, 0.72, cm), 0.95, top) - 0.05 * rill;
  o.ao = 1.0 - 0.15 * rill;
}
#endif
`,hy={name:"bluff",description:"Bluff sediment: bedded orange-tan terrace sands, cobble lens, rills; topsoil band once at the crest (bluffUV)",size:[4,4],res:[1024,1024],heightScale:.16,aoRadius:.06,curvRadius:.02,glsl:cy}});var tm={};ia(tm,{WOOD_GLSL:()=>Qn});var Qn,Nl=ve(()=>{Qn=`
// Long splits along the grain. Cells of 1/cellsU along u by linesPerCell grain
// lines; each cell may hold one check centred on a grain line. Returns depth
// (m) and raises mask (1 inside the opening).
float txChecks(vec2 uv, float psi, float nLines, float cellsU, float linesPerCell, float density,
               float maxW, float maxD, int seed, inout float mask) {
  float spacing = uSize.y / nLines;
  float texel = uSize.y / uRes.y;
  float rows = nLines / linesPerCell;
  vec2 a = vec2(uv.x * cellsU, psi / linesPerCell);
  ivec2 c = ivec2(floor(a));
  float depth = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -2; i <= 2; i++) {
    ivec2 cc = c + ivec2(i, j);
    ivec2 wc = txWrap(cc, ivec2(int(cellsU + 0.5), int(rows + 0.5)));
    vec3 h = txHash3(wc, seed);
    if (h.x > density) continue;
    vec3 h2 = txHash3(wc, seed + 1);
    float uc = (float(cc.x) + h.y) / cellsU;
    float halfL = (0.45 + 1.1 * h.z) / cellsU;
    float s = uv.x - uc;
    float du = s / halfL;
    if (abs(du) >= 1.0) continue;
    float pc = (float(cc.y) + 0.15 + 0.7 * h2.x) * linesPerCell;
    float w = maxW * (0.25 + 0.75 * h2.y) * pow(1.0 - du * du, 0.6);
    float we = max(w, 1.6 * texel);
    float off = (psi - pc + 0.25 * sin(s * 31.0 + h2.z * 6.28) + 0.15 * sin(s * 97.0 + h2.z * 17.0)) * spacing;
    float x = abs(off) / (0.5 * we);
    float d = maxD * (0.3 + 0.7 * w / maxW) * (w / we);
    // V-shaped opening with weathered, rounded shoulders.
    depth = max(depth, d * txSat(1.0 - x) + 0.25 * d * pow(txSat(1.0 - x / 3.0), 2.0));
    mask = max(mask, smoothstep(1.1, 0.5, x) * (w / we));
  }
  return depth;
}
`});var am={};ia(am,{default:()=>uy});var dy,uy,om=ve(()=>{sa();Nl();$a();dy=`
${gt}
#define C_SILVER ${Te("#CDCBC5")}
#define C_SILVER_WARM ${Te("#CAC6BD")}
#define C_SALT ${Te("#E6E5E1")}
#define C_GROOVE ${Te("#97928B")}
#define C_CHECK ${Te("#3A332C")}
#define C_HOLE ${Te("#241F1A")}
#define C_LINING ${Te("#CFC8B8")}
#define C_DAMP ${Te("#857868")}
${Qn}
const float N_LINES = 150.0;

float grainPsi(vec2 uv) {
  return uv.y * N_LINES
    + txFbm(uv, vec2(1.0, 1.0), 3, 0.5, 3) * 3.0
    + txFbm(uv, vec2(2.0, 12.0), 3, 0.5, 4) * 1.8
    + txFbm(uv, vec2(6.0, 8.0), 3, 0.5, 5) * 0.35;
}

// Borer holes and exposed shipworm tunnels: depth (m), mask.
float holes(vec2 uv, inout float mask, inout float lining) {
  vec2 cells = vec2(32.0, 16.0);
  vec2 cellM = uSize / cells;
  float cl = txRemap(txFbm(uv, vec2(3.0, 2.0), 3, 0.5, 52), -0.05, 0.5);
  TxCell hc = txVoronoi(uv, cells, 0.85, 51);
  float depth = 0.0;
  if (hc.id < 0.03 + 0.22 * cl) {
    float r = 0.0011 + 0.0022 * fract(hc.id * 37.1);
    vec2 dm = hc.toF1 * cellM * vec2(0.75, 1.0);
    float d = length(dm) / r;
    depth = 0.008 * smoothstep(1.0, 0.65, d);
    mask = max(mask, smoothstep(1.05, 0.8, d));
  }
  // Shipworm tunnels: meandering grooves, mostly along the grain.
  vec2 gc = vec2(4.0, 8.0);
  vec2 a = uv * gc;
  ivec2 c = ivec2(floor(a));
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    ivec2 cc = c + ivec2(i, j);
    vec3 h = txHash3(txWrap(cc, ivec2(gc)), 57);
    if (h.x > 0.14) continue;
    vec3 h2 = txHash3(txWrap(cc, ivec2(gc)), 58);
    vec2 cen = (vec2(cc) + h.yz) / gc;
    float halfL = (0.04 + 0.08 * h2.x) / uSize.x;
    float s = clamp(uv.x - cen.x, -halfL, halfL);
    float vline = cen.y + (0.005 * sin(s * uSize.x * 28.0 + h2.y * 6.28) + 0.0015 * sin(s * uSize.x * 71.0 + h2.z * 9.0)) / uSize.y;
    vec2 dm = vec2((uv.x - cen.x - s) * uSize.x, (uv.y - vline) * uSize.y);
    float r = 0.0022 + 0.0014 * h2.z;
    float d = length(dm) / r;
    if (d < 1.6) {
      depth = max(depth, 0.0035 * sqrt(txSat(1.0 - d * d)));
      mask = max(mask, smoothstep(1.0, 0.7, d) * 0.85);
      lining = max(lining, smoothstep(0.55, 0.85, d) * smoothstep(1.25, 0.95, d));
    }
  }
  return depth;
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  float psi = grainPsi(uv);
  float line = floor(psi), ph = psi - line;
  vec3 lh = txHash3(ivec2(int(mod(line, N_LINES)), 0), 11);
  // Sand-blasting cuts the soft earlywood of each growth line into a groove
  // and leaves the latewood as a flat-topped ridge. Groove width and depth
  // vary per line and fade in and out along it.
  float ew = 0.3 + 0.45 * lh.x;
  float groove = pow(txSat(1.0 - abs(ph - 0.4) / (0.5 * ew)), 0.7);
  float along = txPerlin(vec2(uv.x, (line + 0.5) / N_LINES), vec2(5.0, N_LINES), 13);
  float gd = (0.35 + 0.65 * lh.y) * txSat(0.55 + 0.9 * along);
  float weather = txRemap(txFbm(uv, vec2(3.0, 2.0), 4, 0.5, 21), -0.45, 0.45);
  float grain = -groove * gd * (0.0006 + 0.002 * weather);
  float ridge = 1.0 - groove;
  // Fibres along the grain and a gentle undulation of the surface.
  float fib = txFbm(vec2(uv.x, psi / N_LINES), vec2(6.0, 450.0), 3, 0.55, 31) * 0.00025;
  float und = txFbm(uv, vec2(3.0, 2.0), 4, 0.5, 41) * 0.0016;
  float ck = 0.0, hole = 0.0, lining = 0.0;
  float d = txChecks(uv, psi, N_LINES, 3.0, 10.0, 0.42, 0.0055, 0.0075, 61, ck);
  d = max(d, txChecks(uv, psi, N_LINES, 11.0, 3.0, 0.3, 0.0012, 0.002, 71, ck));
  d = max(d, holes(uv, hole, lining));
  float h = grain + fib + und - d;
  return vec4(0.5 + h / uHeightScale, ck, hole, ridge);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float ck = g.aux.x, hole = g.aux.y, ridge = g.aux.z;
  float hm = (g.h - 0.5) * uHeightScale;
  float psi = grainPsi(uv);
  float streak = txFbm(vec2(uv.x, psi / N_LINES), vec2(2.0, 24.0), 4, 0.5, 81);
  float patchy = txFbm(uv, vec2(2.0, 1.0), 4, 0.5, 82);
  vec3 c = mix(C_SILVER, C_SILVER_WARM, txSat(0.45 + patchy * 1.3));
  // Weathering streaks along the grain and patches that bleached less.
  c *= (1.0 + 0.16 * streak) * (1.0 - 0.15 * smoothstep(0.05, 0.45, patchy));
  // Earlywood grooves keep grime and stay darker; latewood ridges bleach.
  float exposed = txSat(0.5 + g.convex * 2.5);
  c = mix(C_GROOVE * (0.9 + 0.2 * patchy), c, 0.35 + 0.65 * exposed);
  c *= mix(0.94, 1.04, ridge);
  // Salt-whitened high points.
  float salt = smoothstep(0.0012, 0.0028, hm + 0.0006 * txFbm(uv, vec2(16.0, 16.0), 3, 0.5, 83));
  c = mix(c, C_SALT, salt * 0.55);
  // Sand lodged in hollows and the bottoms of checks.
  float cav = txCavity(uv, 0.004);
  float grains = txSat(0.5 + 0.9 * txFbm(uv, vec2(160.0, 80.0), 2, 0.6, 84));
  float sandAmt = txSat(smoothstep(0.0004, 0.0016, cav) * (0.5 + 0.8 * txFbm(uv, vec2(6.0, 3.0), 3, 0.5, 85)));
  vec3 sand = C_SAND_DRY * (0.75 + 0.45 * grains);
  // Check and hole interiors.
  c = mix(c, C_CHECK, ck * 0.85);
  c = mix(c, sand * 0.8, sandAmt * (0.3 + 0.5 * ck) * (1.0 - hole));
  float lining = smoothstep(0.25, 0.6, hole) * (1.0 - smoothstep(0.8, 0.95, hole));
  c = mix(c, C_HOLE, smoothstep(0.75, 1.0, hole));
  c = mix(c, C_LINING, lining * 0.5);
  float rough = mix(0.9, 0.7, exposed) - 0.06 * ridge;
  rough = mix(rough, 0.95, max(ck, sandAmt * 0.6));
  o.ao = 1.0 - 0.55 * ck - 0.6 * smoothstep(0.6, 1.0, hole);
#ifdef DAMP
  // Damp: water darkens the porous wood, sand sticks, a faint green film.
  vec3 d = mix(C_DAMP, c * vec3(0.92, 0.88, 0.82), 0.45) * 0.55;
  float film = smoothstep(0.1, 0.6, txFbm(uv, vec2(3.0, 2.0), 4, 0.5, 91)) * (1.0 - exposed * 0.6);
  d = mix(d, C_ALGAE * 0.7, film * 0.35);
  float wetSand = txSat(sandAmt * 1.4 + 0.25 * smoothstep(0.2, 0.7, txFbm(uv, vec2(4.0, 2.0), 3, 0.5, 92)));
  d = mix(d, C_SAND_WET * (0.75 + 0.4 * grains), wetSand * 0.6 * (1.0 - hole));
  c = d;
  rough = mix(0.5, 0.68, exposed) + 0.15 * wetSand;
#endif
  // Specular. Sand-scoured latewood crests are polished: a sheen along the
  // fibres (anisotropy, direction = the grain streamlines, tangent to the
  // level sets of psi). Salt crystals on the high points glint.
  vec2 e = vec2(1.0 / uRes.x, 0.0);
  vec2 gpsi = vec2(grainPsi(uv + e.xy) - grainPsi(uv - e.xy), grainPsi(uv + e.yx * uRes.x / uRes.y) - grainPsi(uv - e.yx * uRes.x / uRes.y)) / uSize;
  o.aniso = normalize(vec2(gpsi.y, -gpsi.x) * sign(gpsi.y + 1e-6));
  o.anisoStrength = (0.25 + 0.45 * exposed * ridge) * (1.0 - ck);
  o.f0 = 0.04;
  // Salt crystals crust the exposed latewood crests in patches (wind-dried
  // spray); sand grains lodged in hollows glint too; polished crests a little.
  float crust = smoothstep(-0.1, 0.35, txFbm(uv, vec2(6.0, 3.0), 4, 0.5, 86));
  float saltSpark = crust * smoothstep(0.35, 0.8, exposed) * (0.4 + 0.6 * ridge);
  o.sparkle = txSat(0.9 * saltSpark + 0.6 * sandAmt + 0.12 * ridge * exposed) * (1.0 - hole) * (1.0 - ck);
  // Fibre sheen: strongest on the sand-polished crests, none in checks and holes.
  o.sheen = (0.3 + 0.4 * exposed * ridge) * (1.0 - ck) * (1.0 - hole);
#ifdef DAMP
  // Damp, not wet: a thin discontinuous water film in the hollows and on wet sand.
  o.coat = txSat(0.25 + 0.6 * (1.0 - exposed)) * 0.6;
  o.coatRough = 0.18;
  o.sparkle = wetSand * 0.35;
  o.sheen *= 0.4;
  o.anisoStrength *= 0.5;
#endif
  o.albedo = c;
  o.rough = rough;
}
#endif
`,uy={name:"driftwood",description:"Bleached driftwood, side grain: latewood ridges, checks, borer holes, sand in crevices, salt-whitened highs",size:[1.6,.8],res:[1536,768],heightScale:.012,aoRadius:.008,curvRadius:.0025,anisotropy:!0,glint:{facets:.5,spread:.4,tolerance:.035,coverage:.25,f0:.045},glsl:dy,variants:[{name:"driftwood-damp",description:"Driftwood, damp underside: same relief, darker, wet sand, faint algae film",defines:{DAMP:1}}]}});var sm={};ia(sm,{default:()=>py});var fy,py,rm=ve(()=>{sa();$a();fy=`
${gt}
#define C_GREY ${Te("#B9B5AD")}
#define C_SAP ${Te("#C2B8A4")}
#define C_HEART ${Te("#A08268")}
#define C_CHECK ${Te("#2E2822")}
#define C_ROT ${Te("#6A584A")}
#define C_ROT_PALE ${Te("#C4B9A3")}
#define C_ZONE ${Te("#1C1714")}
const vec2 PITH = vec2(0.525, 0.482);
const float EDGE = 0.4;   // bark radius, metres

// Ring coordinate: whole numbers are ring boundaries. Rings are wider near
// the pith, eccentric (compression side narrower) and wavy.
float ringCoord(vec2 uv, out float r, out float th) {
  vec2 d = (uv - PITH) * uSize;
  r = length(d); th = atan(d.y, d.x);
  float rr = r * (1.0 + 0.08 * cos(th - 0.6)) + 0.005 * txFbm(uv, vec2(3.0), 4, 0.5, 7) + 0.0012 * txFbm(uv, vec2(14.0), 3, 0.5, 8);
  float R = 330.0 * pow(max(rr, 0.0), 1.15);
  return R + 1.4 * txFbm(vec2(rr * 5.0, 0.37), vec2(8.0, 1.0), 3, 0.5, 9);
}

// Radial checks: depth (m); mask = 1 in the opening.
float checks(float r, float th, inout float mask) {
  float texel = uSize.x / uRes.x;
  float depth = 0.0;
  const float NS = 30.0;
  float a = th / TX_TAU * NS;
  float s0 = floor(a);
  for (int i = -1; i <= 1; i++) {
    float s = s0 + float(i);
    int si = int(mod(s, NS));
    vec3 h = txHash3(ivec2(si, 3), 101);
    bool major = si == 4 || si == 14;
    if (!major && h.x > 0.5) continue;
    float tk = (s + 0.2 + 0.6 * h.y) / NS * TX_TAU;
    float rin = major ? 0.02 + 0.03 * h.z : 0.14 + 0.22 * h.z;
    if (r < rin) continue;
    float t = min((r - rin) / (EDGE - rin), 1.6);
    float dth = th - tk; dth = atan(sin(dth), cos(dth));
    float off = r * sin(dth) + 0.0025 * t * sin(r * 70.0 + h.y * 20.0) + 0.0008 * sin(r * 300.0 + h.z * 9.0);
    float wmax = major ? 0.009 + 0.004 * h.y : 0.0012 + 0.0022 * h.y;
    float w = wmax * pow(t, 0.9);
    float we = max(w, 1.5 * texel);
    float x = abs(off) / (0.5 * we);
    float dmax = major ? 0.012 : 0.004 + 0.004 * h.x;
    depth = max(depth, dmax * (0.3 + 0.7 * t) * (w / we) * txSat(1.0 - x) + 0.15 * dmax * t * pow(txSat(1.0 - x / 3.0), 2.0));
    mask = max(mask, smoothstep(1.1, 0.5, x) * (w / we));
  }
  // Star check at the pith: short splits, widest at the centre.
  for (int k = 0; k < 4; k++) {
    vec3 h = txHash3(ivec2(k, 9), 103);
    float rmax = 0.04 + 0.07 * h.x;
    if (r > rmax) continue;
    float dth = th - (float(k) * 1.5708 + h.y); dth = atan(sin(dth), cos(dth));
    float w = 0.003 * (1.0 - r / rmax) * (0.5 + 0.5 * h.z);
    float we = max(w, 1.5 * texel);
    float x = abs(r * sin(dth)) / (0.5 * we);
    if (abs(dth) < 1.5) {
      depth = max(depth, 0.007 * (w / we) * txSat(1.0 - x));
      mask = max(mask, smoothstep(1.1, 0.5, x) * (w / we));
    }
  }
  return depth;
}

// Decay: heart rot around the pith and scattered pockets (0..1), and the
// field whose level set draws the black zone lines.
float decay(vec2 uv, float r, out float field) {
  field = txFbm(uv, vec2(4.0), 5, 0.5, 31) + 0.25 * txFbm(uv, vec2(16.0), 3, 0.5, 32);
  float heart = smoothstep(0.09, 0.03, r) * smoothstep(-0.25, 0.1, field + 0.1);
  float pockets = smoothstep(0.46, 0.58, field) * smoothstep(0.05, 0.12, r);
  return txSat(max(heart, pockets));
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  float r, th;
  float R = ringCoord(uv, r, th);
  float ph = fract(R);
  float late = smoothstep(0.62, 0.78, ph) * (1.0 - smoothstep(0.9, 1.0, ph));
  float lh = txHash1(ivec2(int(floor(R)), 1), 11);
  float grain = (late * (0.5 + 0.5 * lh) - 0.4) * 0.0009;
  float fib = txFbm(uv, vec2(160.0), 2, 0.5, 21) * 0.00012;
  float und = txFbm(uv, vec2(2.0), 4, 0.5, 41) * 0.0018 - 0.003 * smoothstep(EDGE - 0.04, EDGE + 0.04, r);
  float field;
  float rot = decay(uv, r, field);
  float rotH = -rot * (0.004 + 0.002 * txFbm(uv, vec2(40.0), 3, 0.6, 33)) + rot * txFbm(uv, vec2(64.0, 64.0), 2, 0.5, 34) * 0.0008;
  float ck = 0.0;
  float d = checks(r, th, ck);
  float h = grain * (1.0 - 0.7 * rot) + fib + und + rotH - d;
  return vec4(0.5 + h / uHeightScale, ck, rot, late);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float ck = g.aux.x, rot = g.aux.y, late = g.aux.z;
  float r, th;
  float R = ringCoord(uv, r, th);
  float field;
  decay(uv, r, field);
  // Weathered grey outside, sapwood paler band, browner heartwood inside.
  float heart = smoothstep(0.3, 0.16, r);
  vec3 c = mix(C_GREY, C_SAP, 0.35 * smoothstep(0.38, 0.3, r));
  c = mix(c, C_HEART, heart * 0.55);
  c *= 1.0 + 0.12 * txFbm(uv, vec2(3.0), 4, 0.5, 51);
  // Latewood bands darker, varying ring to ring.
  float lh = txHash1(ivec2(int(floor(R)), 1), 11);
  c *= mix(1.06, 0.6 + 0.15 * lh, late);
  // Exposed high points bleach.
  c = mix(c, c * 1.15 + 0.03, txSat(g.convex * 3.0) * 0.5);
  // Decay: dark brown, fibrous, with pale white-rot flecks and zone lines.
  float flecks = smoothstep(0.35, 0.6, txFbm(uv, vec2(48.0), 3, 0.5, 52));
  vec3 rc = mix(C_ROT, C_ROT_PALE, flecks * 0.45) * (0.85 + 0.3 * txFbm(uv, vec2(90.0), 2, 0.5, 53));
  c = mix(c, rc, rot * 0.85);
  float zone = 1.0 - smoothstep(0.0, 0.012, abs(field - 0.44));
  zone = max(zone, (1.0 - smoothstep(0.0, 0.01, abs(field - 0.05))) * smoothstep(0.14, 0.06, r));
  c = mix(c, C_ZONE, zone * 0.8 * smoothstep(0.05, 0.12, r + 0.05));
  // Checks: dark, partly filled with sand.
  float cav = txCavity(uv, 0.004);
  float sandAmt = txSat(smoothstep(0.0006, 0.003, cav) * (0.4 + 0.8 * txFbm(uv, vec2(6.0), 3, 0.5, 54)));
  c = mix(c, C_CHECK, ck * 0.9);
  c = mix(c, C_SAND_DRY * (0.7 + 0.5 * txSat(0.5 + txFbm(uv, vec2(220.0), 2, 0.6, 55))), sandAmt * (0.25 + 0.6 * ck));
  o.albedo = c;
  o.rough = mix(0.86, 0.78, late * (1.0 - rot));
  o.rough = mix(o.rough, 0.95, max(rot, max(ck, sandAmt * 0.7)));
  o.ao = 1.0 - 0.6 * ck - 0.25 * rot;
  // Specular: end grain is open pores, isotropic and dull; rot is matte with
  // a lower F0; sand grains in the cracks glint a little.
  o.f0 = mix(0.04, 0.032, rot);
  o.sparkle = sandAmt * (0.25 + 0.5 * ck) * (1.0 - rot);
}
#endif
`,py={name:"driftwood-end",description:"Driftwood end grain disc (not tileable): eccentric growth rings, radial and star checks, decay pockets with zone lines, sand in cracks",size:[.8,.8],res:[1024,1024],heightScale:.016,aoRadius:.008,curvRadius:.003,tileable:!1,glint:{coverage:.2},glsl:fy}});var nm={};ia(nm,{default:()=>vy});var my,vy,im=ve(()=>{sa();$a();my=`
${gt}
#define C_PLAG ${Te("#C8C6BE")}
#define C_QTZ ${Te("#6E6F70")}
#define C_KFS ${Te("#C6BBB0")}
#define C_MAFIC ${Te("#1F1E1D")}
#define C_GRIME ${Te("#77716A")}
#define C_CRUST ${Te("#A9AC9A")}
#define C_BARNACLE ${Te("#D6D2C6")}
#define C_VERRUCARIA ${Te("#1B1B19")}

// Joint network: a few warped, straight-ish fractures.
// Returns the joint's strength (0 where a crack dies out along its length).
float joints(vec2 uv, out float edge) {
  vec2 w = txWarp(uv, vec2(3.0), 0.02, 3, 7);
  TxCell j = txVoronoiEdge(w, vec2(2.0), 0.95, 3);
  edge = j.edge / 2.0 * uSize.x;   // metres to the nearest joint
  return smoothstep(-0.15, 0.25, txFbm(uv, vec2(4.0), 3, 0.5, 8));
}

float txErosionInit(vec2 uv) {
  vec2 w = txWarp(uv, vec2(2.0), 0.06, 3, 5);
  float base = txFbm(w, vec2(2.0), 6, 0.5, 1) * 0.5 + 0.5;
  float ridge = txRidged(w, vec2(3.0), 4, 0.5, 2);
  float e; float js = joints(uv, e);
  float groove = (1.0 - smoothstep(0.0, 0.04, e)) * js;
  return 0.6 * base + 0.3 * ridge - 0.2 * groove;
}

// Crystal mosaic: class 0 plagioclase, 1 quartz, 2 K-feldspar, 3 mafic.
// Returns the class; shade is a per-crystal value in [0,1); edge in metres.
float crystal(vec2 uv, out float shade, out float edge) {
  vec2 w = txWarp(uv, vec2(16.0), 0.004, 2, 11);
  TxCell g = txVoronoi(w, vec2(170.0), 1.0, 12);
  shade = fract(g.id * 13.7);
  edge = g.edge / 170.0 * uSize.x;
  float id = g.id;
  float cls = id < 0.5 ? 0.0 : id < 0.8 ? 1.0 : 2.0;
  // Biotite and hornblende: smaller flakes and prisms, loosely clustered.
  float clot = txFbm(uv, vec2(20.0), 3, 0.5, 14);
  TxCell m = txVoronoi(txWarp(uv, vec2(32.0), 0.002, 2, 13), vec2(360.0), 1.0, 17);
  float mr = 0.32 + 0.25 * fract(m.id * 3.9);
  if (m.id < 0.2 + 0.25 * smoothstep(-0.2, 0.4, clot) && m.f1 < mr) { cls = 3.0; shade = fract(m.id * 5.7); edge = min(edge, (mr - m.f1) / 360.0 * uSize.x); }
  // Larger K-feldspar phenocrysts, 1-3 cm.
  TxCell p = txVoronoi(txWarp(uv, vec2(8.0), 0.006, 2, 15), vec2(36.0), 0.9, 16);
  float r = 0.004 + 0.009 * fract(p.id * 5.3);
  vec2 dm = p.toF1 / 36.0 * uSize;
  // Rectangular-ish (tabular) crystals, randomly oriented.
  float a = p.id * 31.4;
  vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * dm;
  float box = max(abs(q.x) / 1.6, abs(q.y)) / r;
  if (p.id < 0.2 && box < 1.0) { cls = 2.0; shade = 0.5 + 0.5 * fract(p.id * 9.1); edge = min(edge, (1.0 - box) * r); }
  return cls;
}

// Shallow salt-weathering pits: depth (m).
float pits(vec2 uv) {
  float zone = smoothstep(0.0, 0.5, txFbm(uv, vec2(3.0), 3, 0.5, 21));
  TxCell c = txVoronoi(uv, vec2(14.0), 0.9, 22);
  float r = 0.012 + 0.02 * fract(c.id * 3.7);
  float d = length(c.toF1 / 14.0 * uSize) / r;
  return c.id < 0.6 * zone ? 0.006 * (1.0 - d * d) * step(d, 1.0) : 0.0;
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  vec4 er = txEroded(uv);
  float macro = er.x * 0.035;
  float shade, cedge;
  float cls = crystal(uv, shade, cedge);
  // Grain relief: quartz proud, biotite pitted, grain boundaries etched.
  float grain = (cls == 1.0 ? 0.00035 : cls == 3.0 ? -0.0004 : 0.0) + 0.00012 * shade;
  grain -= 0.00025 * (1.0 - smoothstep(0.0, 0.0006, cedge));
  float je; float js = joints(uv, je);
  float crack = (1.0 - smoothstep(0.0, 0.0015, je)) * js;
  float h = macro + grain - pits(uv) - 0.004 * crack;
  return vec4(0.5 + (h - 0.0175) / uHeightScale, cls + 0.9 * shade, er.w, crack);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float cls = floor(g.aux.x), shade = fract(g.aux.x) / 0.9;
  float flow = txSat(g.aux.y * FLOW_GAIN);
  float crack = g.aux.z;
  vec3 c = cls == 0.0 ? C_PLAG : cls == 1.0 ? C_QTZ : cls == 2.0 ? C_KFS : C_MAFIC;
  c *= 0.85 + 0.3 * shade;
  float rough = cls == 1.0 ? 0.45 : cls == 3.0 ? 0.6 : 0.72;
  // Weathering dulls the crystals toward buff grime; strongest in hollows.
  float weather = txSat(0.45 + 0.8 * txFbm(uv, vec2(3.0), 5, 0.5, 31) - 3.0 * g.convex);
  c = mix(c, C_ROCK_WARM * (0.75 + 0.25 * shade), 0.15 * weather);
  c = mix(c, C_GRIME, 0.22 * weather);
  c *= 0.92;
  // Iron staining along the flow paths.
  c *= mix(vec3(1.0), vec3(0.85, 0.72, 0.58), 0.6 * flow);
  // Joints: dark, dirt-filled.
  c = mix(c, C_ROCK_DARK * 0.4, crack * 0.8);
  rough = mix(rough, 0.85, 0.5 * weather);
  o.ao = 1.0 - 0.5 * crack;
  float hm = (g.h - 0.5) * uHeightScale;
  float exposed = txSat(0.5 + 6.0 * g.convex) * smoothstep(-0.01, 0.01, hm);
#ifndef WET
  // Orange Xanthoria rosettes with lobed margins, on exposed highs.
  // Colonies cluster where birds perch: a low-frequency density field.
  float colony = smoothstep(-0.15, 0.3, txFbm(uv, vec2(2.0), 3, 0.5, 40)) * (0.35 + 0.65 * exposed);
  TxCell L = txVoronoi(uv, vec2(16.0), 0.95, 41);
  float lr = 0.006 + 0.03 * pow(fract(L.id * 7.7), 2.0);
  vec2 ld = L.toF1 / 16.0 * uSize;
  float lobe = 1.0 + 0.35 * txFbm(uv, vec2(96.0), 3, 0.55, 42);
  float inLich = 1.0 - smoothstep(0.9, 1.0, length(ld) / (lr * lobe));
  float orange = inLich * step(L.id, 1.1 * colony);
  // Older colonies die back in the centre.
  orange *= 1.0 - 0.7 * smoothstep(0.45, 0.25, length(ld) / lr) * step(0.75, fract(L.id * 11.3));
  vec3 lc = C_LICHEN_O * (0.85 + 0.3 * txFbm(uv, vec2(256.0), 2, 0.5, 43));
  // Darker apothecia dots toward the centre.
  float apo = step(0.55, txFbm(uv, vec2(320.0), 1, 0.5, 44)) * smoothstep(0.7, 0.2, length(ld) / lr);
  lc = mix(lc, lc * vec3(0.75, 0.55, 0.35), apo);
  c = mix(c, lc, orange);
  // Black crusts and pale grey-green crustose dots.
  float black = smoothstep(0.32, 0.45, txFbm(uv, vec2(6.0), 5, 0.6, 45)) * (0.3 + 0.7 * exposed);
  c = mix(c, C_LICHEN_B, black * 0.8 * (1.0 - orange));
  TxCell D = txVoronoi(uv, vec2(40.0), 0.9, 46);
  float dot1 = (1.0 - smoothstep(0.7, 1.0, D.f1 / (0.2 + 0.3 * fract(D.id * 5.0)))) * step(D.id, 0.3);
  c = mix(c, C_CRUST * (0.9 + 0.2 * shade), dot1 * 0.8 * (1.0 - orange));
  rough = mix(rough, 0.88, max(orange, max(black, dot1)));
  // Specular: biotite cleavage flakes are the mirrors; a few fresh quartz
  // faces and feldspar cleavages flash too, plagioclase barely. Grime and
  // lichen kill the glints, so they cluster on fresh, exposed crystals
  // instead of glittering uniformly.
  float lich = max(orange, max(black * 0.8, dot1));
  float fresh = mix(0.45, 1.0, (1.0 - smoothstep(0.2, 0.8, weather)) * (0.5 + 0.5 * exposed));
  o.f0 = mix(cls == 3.0 ? 0.05 : 0.045, 0.03, max(lich, 0.5 * weather));
  o.sparkle = (cls == 3.0 ? 1.0 : cls == 1.0 ? 0.35 : cls == 2.0 ? 0.15 : 0.08) * fresh * (1.0 - lich) * (1.0 - crack);
#else
  // Intertidal: wet rock, algae film in hollows and along flow paths, black
  // Verrucaria patches, barnacle clusters.
  float porous = 0.4;
  float hollow = txSat(0.5 - 10.0 * g.convex);
  // A soft green-brown film that collects in hollows and along runnels.
  float film = txSat(0.35 * hollow + 0.9 * flow + 0.45 * txFbm(uv, vec2(3.0), 5, 0.5, 51) + 0.15);
  film = smoothstep(0.25, 0.85, film);
  float fil = 0.75 + 0.5 * txFbm(uv, vec2(12.0, 96.0), 3, 0.5, 52);
  vec3 algaeC = mix(C_ALGAE, C_ALGAE * vec3(0.8, 1.05, 0.7), txSat(0.5 + txFbm(uv, vec2(6.0), 3, 0.5, 56)));
  c = mix(c, algaeC * fil, film * 0.8);
  // Verrucaria: thin tar-black crust, fuzzy-edged, on the drier exposed rock.
  float verr = smoothstep(0.2, 0.55, txFbm(uv, vec2(4.0), 6, 0.6, 53) + 0.3 * exposed) * (1.0 - film);
  c = mix(c, C_VERRUCARIA, verr * 0.75);
  // Barnacle clusters on exposed highs: white cones, dark opercula.
  float cluster = smoothstep(-0.2, 0.2, txFbm(uv, vec2(5.0), 4, 0.5, 54)) * smoothstep(0.05, 0.5, exposed) * (1.0 - film);
  TxCell B = txVoronoi(uv, vec2(80.0), 0.8, 55);
  float br = 0.3 + 0.18 * fract(B.id * 3.3);
  float bd = B.f1 / br;
  float barn = step(B.id, cluster) * (1.0 - smoothstep(0.85, 1.0, bd));
  vec3 bc = mix(C_BARNACLE * (0.85 + 0.2 * fract(B.id * 7.0)), C_ROCK_DARK * 0.35, smoothstep(0.42, 0.28, bd));
  c = mix(c, bc, barn);
  o.ao *= 1.0 - 0.35 * barn * smoothstep(0.42, 0.28, bd);
  float algae = film;
  // Wet darkening (as txWet in sample.glsl.js; not part of the bake toolkit).
  float wet = 1.0 - barn * 0.7;
  c *= mix(1.0, mix(0.85, 0.35, porous), wet);
  rough = mix(rough, mix(0.08, 0.35, porous), wet * 0.85);
  rough = mix(rough, 0.32, algae);
  rough = mix(rough, 0.7, barn);   // chalky shells
  // Water film as clearcoat: pooled and glassy in hollows and runnels, thin
  // and broken (rougher, partial) over exposed highs, almost gone on the
  // barnacle shells, which drain and dry first. Under water the mineral
  // interface reflects less (F0 ~0.02); a few glints survive where the film
  // is thin over fresh crystals.
  float pool = txSat(max(hollow, flow) * 1.2);
  o.coat = mix(0.65, 1.0, pool) * mix(1.0, 0.15, barn) * (1.0 - 0.25 * verr);
  o.coatRough = mix(mix(0.13, 0.03, pool), 0.06, algae * (1.0 - pool));
  o.f0 = 0.02;
  o.sparkle = 0.25 * (cls == 3.0 ? 1.0 : cls == 1.0 ? 0.3 : 0.05) * (1.0 - pool) * (1.0 - film) * (1.0 - barn);
#endif
  o.albedo = c;
  o.rough = rough;
}
#endif
`,vy={name:"granite",description:"Granodiorite: crystal speckle, joints, eroded rills and rounding, salt pits, orange and black lichen",size:[1,1],res:[1024,1024],heightScale:.05,aoRadius:.02,curvRadius:.01,defines:{FLOW_GAIN:"1.0"},erosion:{scale:.5,iterations:60,dt:.08,relief:24,capacity:2},glint:{facets:.8,spread:.3,tolerance:.03,coverage:.3,f0:.05},glsl:my,variants:[{name:"granite-wet",description:"Intertidal granodiorite: wet, algae film, black Verrucaria, barnacles",defines:{WET:1}}]}});var lm={};ia(lm,{default:()=>xy});var gy,xy,cm=ve(()=>{sa();$a();gy=`
${gt}
#define C_STRAW ${Te("#D6C79C")}
#define C_WEATHERED ${Te("#9C8E72")}
const float N_BLADES = 8.0;

// Blade frame at uv: x across the blade in -1..1 (|x| > 1 outside), tip
// fade, blade index and its hash.
struct Blade { float x; float inside; float idx; vec3 h; float v; };
Blade blade(vec2 uv) {
  Blade b;
  b.idx = floor(uv.x * N_BLADES);
  b.h = txHash3(ivec2(int(b.idx), 3), 17);
  float lx = fract(uv.x * N_BLADES) - 0.5;                 // column units
  float v = uv.y;
  float vEnd = b.h.y < 0.3 ? 0.72 + 0.2 * b.h.z : 0.995;   // some tips broken off
  b.v = v / vEnd;
  float w0 = 0.26 + 0.1 * b.h.x;
  float taper = b.h.y < 0.3 ? 1.0 - 0.35 * b.v : pow(max(0.0, 1.0 - pow(b.v, 2.2)), 0.7);
  float w = w0 * taper * smoothstep(-0.02, 0.03, v);
  float bend = (b.h.z - 0.5) * 0.24;
  float xc = bend * v * v;
  b.x = (lx - xc) / max(w, 1e-4);
  float px = 1.0 / (uRes.x / N_BLADES);                     // one texel in column units
  b.inside = txSat((1.0 - abs(b.x)) * w / px + 0.5) * step(b.v, 1.0) * step(0.0, v);
  if (b.h.y < 0.3) b.inside *= txSat((1.0 - b.v) * vEnd * uRes.y * 0.5 + 0.5);
  return b;
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  Blade b = blade(uv);
  float ax = min(abs(b.x), 1.0);
  // Channelled blade: margins curl up, a groove along the midrib, fine veins.
  float h = 0.5 + 0.25 * ax * ax - 0.06 * (1.0 - smoothstep(0.0, 0.12, ax));
  h -= 0.03 * pow(abs(cos(ax * 3.14159 * 4.5)), 6.0);
  return vec4(mix(0.5, h, b.inside), b.inside, 0.0, 0.0);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  Blade b = blade(uv);
  float id = b.idx;
  float v = clamp(b.v, 0.0, 1.0);
  float ax = min(abs(b.x), 1.0);
  vec3 base, mid, tip;
  // Physical albedo: dry blades ~0.25-0.4 luminance, green bases ~0.1.
  if (id < 4.0) { base = C_GRASS_TAN * 0.85; mid = C_GRASS_GOLD * 0.85; tip = C_STRAW * 0.65; }
  else if (id < 6.0) { base = C_GRASS_G1 * 0.42; mid = C_GRASS_G2 * 0.55; tip = C_GRASS_GOLD * 0.8; }
  else { base = C_WEATHERED * 0.95; mid = C_GRASS_TAN * 0.8; tip = C_WEATHERED; }
  vec3 c = v < 0.45 ? mix(base, mid, v / 0.45) : mix(mid, tip, (v - 0.45) / 0.55);
  c *= 0.9 + 0.2 * b.h.x;
  // Streaks along the blade, pale midrib, darker veins, a few fungal specks.
  c *= 1.0 + 0.12 * txFbm(vec2(b.x * 0.05 + id * 0.13, uv.y), vec2(8.0, 6.0), 2, 0.5, 21);
  c = mix(c, c * 1.25, 1.0 - smoothstep(0.0, 0.1, ax));
  c *= 1.0 - 0.12 * pow(abs(cos(ax * 3.14159 * 4.5)), 6.0);
  TxCell sc = txVoronoi(uv, vec2(64.0, 160.0), 0.9, 23);
  float speck = step(sc.id, 0.1) * smoothstep(0.38, 0.22, sc.f1) * step(5.5, id);
  c = mix(c, c * 0.45, speck * 0.8);
  // Edges darker and drier.
  c *= 1.0 - 0.15 * smoothstep(0.7, 1.0, ax);
  o.albedo = c;
  o.rough = id >= 4.0 && id < 6.0 ? mix(0.5, 0.65, v) : 0.68;
  o.ao = b.inside;   // alpha (aoStrength 0)
  // Waxy cuticle: specular stretched across the blade by its parallel veins
  // (anisotropy along v, the blade's length) and a cuticle sheen, stronger on
  // the living green bases.
  float green = (id >= 4.0 && id < 6.0) ? 1.0 - v : 0.0;
  o.f0 = 0.04;
  o.aniso = vec2(0.0, 1.0);
  o.anisoStrength = 0.5 + 0.2 * green;
  o.sheen = 0.3 + 0.3 * green;
}
#endif
`,xy={name:"grass-blade",description:"Dry grass blade atlas: 8 blades (base v=0, tip v=1), veins, midrib; A.a = alpha",size:[.08,.5],res:[256,1024],heightScale:8e-4,aoRadius:5e-4,curvRadius:3e-4,aoStrength:0,tileable:!1,glsl:gy,anisotropy:!0}});var hm={};ia(hm,{default:()=>by});var wy,by,dm=ve(()=>{sa();$a();wy=`
${gt}
#define C_LEAF_BASE ${Te("#8E9A4C")}
#define C_GLAUCOUS ${Te("#8A9C70")}
#define C_LEAF_LIGHT ${Te("#9AB04C")}
#define C_DEAD ${Te("#8C6E44")}
#define C_DEAD_D ${Te("#5A4630")}
#define C_LITTER ${Te("#3A3024")}
const float CELLS = 12.0;     // shoot tips per metre per layer
const int LAYERS = 4;
const float LAYER_DZ = 0.007; // m between layers (a narrow band keeps displacement usable)

// Top-most leaf at uv: (height m or -1, along-leaf 0..1, leaf hash, layer
// 0..1; dead leaves get layer -0.5). Also returns |across| / half-width.
vec4 iceLeaves(vec2 uv, out float across) {
  float best = -1.0, bx = 0.0, bh = 0.0, bl = -1.0;
  across = 1.0;
  for (int L = 0; L < LAYERS; L++) {
    vec2 a = uv * CELLS + txHash2(ivec2(L, 3), 5) * CELLS;
    ivec2 c = ivec2(floor(a));
    for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) {
      ivec2 cc = c + ivec2(i, j);
      ivec2 wc = txWrap(cc, ivec2(int(CELLS)));
      vec3 h = txHash3(wc, 10 + L * 7);
      vec3 h2 = txHash3(wc, 11 + L * 7);
      vec2 node = vec2(cc) + 0.1 + 0.8 * h.xy;
      vec2 rel = (a - node) / CELLS * uSize.x;
      if (dot(rel, rel) > 0.01) continue;
      bool dead = L == 0 && h2.z < 0.55;
      // Shoots trail in runs: orientation follows a slowly varying field, with spread.
      vec2 nodeUv = (node - txHash2(ivec2(L, 3), 5) * CELLS) / CELLS;
      float ang = txFbm(nodeUv, vec2(3.0, 3.0), 2, 0.5, 70 + L) * 5.0 + (h.z - 0.5) * 2.4;
      // A shoot tip seen from above: an older pair and a younger, shorter,
      // more upright pair at right angles (decussate), splayed a little.
      for (int k = 0; k < 4; k++) {
        if (dead && k > 1) break;
        float young = k > 1 ? 1.0 : 0.0;
        float th = ang + float(k & 1) * (3.14159 + (h2.x - 0.5) * 0.9) + young * (1.5708 + (h2.z - 0.5) * 0.6);
        vec2 dir = vec2(cos(th), sin(th));
        // Projected (foreshortened) length: the leaves angle up 30-60 degrees.
        float Lk = (0.055 + 0.03 * fract(h2.y * 7.0 + float(k) * 0.37)) * (1.0 - 0.3 * young) * (dead ? 1.3 : 1.0);
        float W = (0.017 + 0.006 * fract(h2.y * 13.0 + float(k) * 0.61)) * (1.0 - 0.1 * young);
        if (dead) { W *= 0.8; }
        float s = dot(rel, dir);
        if (s <= 0.0 || s >= Lk) continue;
        float x = s / Lk;
        // Bend sideways along the leaf (curved fingers).
        float t = dot(rel, vec2(-dir.y, dir.x)) - (fract(h2.x * 5.0 + float(k) * 0.5) - 0.5) * 0.45 * Lk * x * x;
        float wd = 0.5 * W * pow(sin(3.14159 * min(x * 0.8 + 0.2, 1.0)), 0.3);
        float q = abs(t) / wd;
        if (q >= 1.0) continue;
        // Sharp keel with plump, slightly convex faces (about as thick as
        // wide); tips curve up. The leaf's own elevation eases off toward its
        // edges so overlaps step down gently instead of in cliffs.
        float thick = W * (dead ? 0.2 : 0.55) * (1.0 - pow(q, 1.6)) * (1.0 - pow(x, 5.0));
        float lift = float(L) * LAYER_DZ + 0.003 * h2.z + x * x * Lk * (dead ? 0.03 : 0.25 + 0.15 * young) + 0.004 * young;
        float z = lift * (0.6 + 0.4 * smoothstep(1.0, 0.45, q)) + thick;
        if (z > best) { best = z; bx = x; bh = fract(h.x * 17.0 + float(k) * 0.29); bl = dead ? -0.5 : float(L) / float(LAYERS - 1); across = q; }
      }
    }
  }
  return vec4(best, bx, bh, bl);
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  float q;
  vec4 lf = iceLeaves(uv, q);
  float ground = 0.003 * txFbm(uv, vec2(32.0, 32.0), 3, 0.5, 41);
  float h = lf.x < 0.0 ? ground : max(lf.x, ground);
  // aux: along-leaf position, leaf hash, layer (-1 litter, -0.5 dead leaf).
  return vec4(h / uHeightScale, lf.x < 0.0 ? 0.0 : lf.y, lf.z, lf.x < 0.0 ? -1.0 : lf.w);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float x = g.aux.x, lh = g.aux.y, layer = g.aux.z;
  // Sun-stressed patches flush red-bronze.
  float stress = smoothstep(0.2, 0.6, txFbm(uv, vec2(3.0, 3.0), 4, 0.5, 61));
  vec3 c;
  if (layer < -0.75) {
    c = C_LITTER * (0.6 + 0.5 * txSat(0.5 + txFbm(uv, vec2(64.0, 64.0), 2, 0.5, 62)));
    o.rough = 0.95;
  } else if (layer < 0.0) {
    c = mix(C_DEAD, C_DEAD_D, lh) * 0.8 * (0.85 + 0.3 * txSat(0.5 + txFbm(uv, vec2(200.0, 200.0), 2, 0.5, 63)));
    o.rough = 0.85;
  } else {
    // Fresh succulent leaves are dark (albedo luminance ~0.1); under a low
    // sun their brightness comes from the waxy cuticle (clearcoat), not albedo.
    vec3 body = mix(C_ICE_G * 0.62, C_LEAF_LIGHT * 0.3, 0.3 + 0.5 * lh);
    body = mix(body, C_GLAUCOUS * 0.4, 0.25 * fract(lh * 7.3));
    c = mix(C_LEAF_BASE * 0.42, body, smoothstep(0.0, 0.3, x));
    // Red tips, and the whole leaf reddening where stressed.
    float tip = smoothstep(0.78 - 0.25 * stress, 1.0, x) * (0.45 + 0.55 * fract(lh * 3.7));
    c = mix(c, mix(C_ICE_G * 0.6, C_ICE_R * 0.8, 0.6), stress * (0.3 + 0.4 * fract(lh * 11.1)));
    c = mix(c, C_ICE_R * 0.8, tip);
    c *= 0.9 + 0.2 * fract(lh * 29.0);
    // Lower layers sit in the canopy's shade: darker and yellower.
    c = mix(c * vec3(0.8, 0.85, 0.65), c, layer);
    o.rough = 0.5;
    o.coat = 0.45 + 0.2 * layer + 0.05 * fract(lh * 5.3);
    o.coatRough = 0.3 + 0.08 * fract(lh * 13.7);
    o.f0 = 0.04;
  }
  o.albedo = c;
  o.ao = layer < -0.75 ? 0.45 : mix(0.55, 1.0, txSat(layer));
}
#endif
`,by={name:"iceplant",description:"Ice plant mat (Carpobrotus): overlapping triangular finger leaves, red tips and stressed patches, dead leaves and litter beneath",size:[1,1],res:[1024,1024],heightScale:.05,aoRadius:.025,curvRadius:.004,glsl:wy}});var fm={};ia(fm,{default:()=>yy});var um,yy,pm=ve(()=>{$a();sa();um=`
${gt}
#define C_KELP ${Te("#4E3F1E")}
#define C_KELP_DARK ${Te("#2C2414")}
#define C_KELP_EDGE ${Te("#7A6A30")}
#define C_KELP_BLEACH ${Te("#8E8256")}
#define C_SCUFF ${Te("#8A7A58")}

float edgeDist(vec2 uv) { return min(uv.y, 1.0 - uv.y); }   // 0 at the blade edges

// Sand grains stuck to the surface: mask and grain id.
float stuckSand(vec2 uv, vec2 cells, float amount, out float id) {
  TxCell c = txVoronoi(uv, cells, 0.9, 61);
  id = c.id;
  float patchy = txSat(0.5 + txFbm(uv, vec2(4.0, 2.0), 3, 0.5, 62));
  return step(c.id, amount * patchy) * smoothstep(0.42, 0.25, c.f1);
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  float sid;
#ifdef STIPE
  float stri = txFbm(uv, vec2(3.0, 40.0), 3, 0.5, 11) * 0.00012;
  float und = txFbm(uv, vec2(4.0, 2.0), 3, 0.5, 12) * 0.0004;
  float sand = stuckSand(uv, vec2(600.0, 60.0), 0.025, sid);
  return vec4(0.5 + (stri + und + sand * 0.0005) / uHeightScale, sand, sid, 0.0);
#else
  float e = edgeDist(uv);
  float edgeF = 1.0 - smoothstep(0.0, 0.3, e);
  // Margins: soft, irregular ruffles that die out toward the middle.
  float ruffle = txFbm(uv, vec2(14.0, 2.0), 3, 0.5, 13) * edgeF * edgeF * 0.0035;
  // Bullate surface: low, irregular blisters (Voronoi domes, smoothed by a
  // warp) and fine longitudinal striation.
  TxCell bc = txVoronoi(txWarp(uv, vec2(8.0, 2.0), 0.02, 2, 16), vec2(36.0, 9.0), 0.9, 17);
  float blister = smoothstep(0.85, 0.1, bc.f1) * (0.5 + 0.5 * fract(bc.id * 7.3)) * 0.0006;
  float rib = txFbm(uv, vec2(3.0, 60.0), 3, 0.5, 14) * 0.00012;
  float bump = txFbm(uv, vec2(16.0, 4.0), 3, 0.5, 15) * 0.0003;
  float sand = stuckSand(uv, vec2(500.0, 125.0), 0.02, sid);
  return vec4(0.5 + (ruffle + blister + rib + bump + sand * 0.0005) / uHeightScale, sand, sid, edgeF);
#endif
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float sand = g.aux.x, sid = g.aux.y;
  float tone = txFbm(uv, vec2(3.0, 2.0), 4, 0.5, 21);
  vec3 sandC = C_SAND_DRY * (0.7 + 0.5 * fract(sid * 37.0));
#ifdef STIPE
  vec3 c = mix(C_KELP_DARK, C_KELP, txSat(0.5 + tone));
  c *= 1.0 + 0.12 * txFbm(uv, vec2(4.0, 30.0), 2, 0.5, 22);
  float scuff = smoothstep(0.45, 0.75, txFbm(uv, vec2(4.0, 8.0), 3, 0.5, 23));
  c = mix(c, C_SCUFF, scuff * 0.3);
  float rough = mix(0.3, 0.5, scuff);
  c *= 1.3;            // dark brown, luminance ~0.05
  float dry = scuff * 0.5;
#else
  float edgeF = g.aux.z;
  vec3 c = mix(C_KELP_DARK, C_KELP, txSat(0.55 + 1.2 * tone));
  // Thinner, paler margins; streaks along the blade.
  c = mix(c, C_KELP_EDGE, edgeF * 0.6);
  c *= 1.0 + 0.15 * txFbm(uv, vec2(3.0, 20.0), 3, 0.5, 24);
  // Drying patches bleach to a pale straw colour and lose their gloss.
  float dry = smoothstep(0.4, 0.7, txFbm(uv, vec2(3.0, 1.0), 4, 0.5, 25) + 0.2 * edgeF);
  c = mix(c, C_KELP_BLEACH, dry * 0.55);
  float rough = mix(0.32, 0.62, dry);
#endif
  c = mix(c, sandC, sand);
  o.albedo = c;
  o.rough = mix(rough, 0.85, sand);
  // Wet kelp: a mucilage water film (clearcoat) over a striated surface whose
  // highlight stretches across the fibres (anisotropy along u, the blade's
  // length), plus a soft sheen; drying patches and stuck sand lose the film.
  o.f0 = 0.04;
  o.coat = mix(0.95, 0.25, dry) * (1.0 - sand);
  o.coatRough = mix(0.06, 0.2, dry);
  o.aniso = vec2(1.0, 0.0);
  o.anisoStrength = mix(0.6, 0.3, dry) * (1.0 - sand);
  o.sheen = mix(0.35, 0.1, dry) * (1.0 - sand);
  o.sparkle = sand * 0.6;
}
#endif
`,yy=[{name:"kelp",description:"Bull kelp blade strip: u along the blade, v across it (edges at v = 0/1); olive-brown, soft ruffled pale margins, bullate surface, drying patches",size:[1,.25],res:[1024,256],heightScale:.01,aoRadius:.006,curvRadius:.003,aoStrength:.6,glsl:um,anisotropy:!0,glint:{facets:.05,spread:.35,tolerance:.03,coverage:.2,f0:.045}},{name:"kelp-stipe",description:"Bull kelp stipe strip: u along the stipe, v around it (0.1 m); glossy dark brown, striations, scuffs, sand",size:[1,.1],res:[1024,128],heightScale:.002,aoRadius:.002,curvRadius:.001,aoStrength:.5,defines:{STIPE:1},glsl:um,anisotropy:!0,glint:{facets:.05,spread:.35,tolerance:.03,coverage:.2,f0:.045}}]});var mm={};ia(mm,{default:()=>Ey});var Sy,Ey,vm=ve(()=>{sa();Nl();$a();Sy=`
${gt}
#define C_SILVER ${Te("#BAB7B1")}
#define C_BROWN ${Te("#9C8873")}
#define C_CHECK ${Te("#2F2923")}
#define C_LICHEN_G ${Te("#B2B8A2")}
#define C_LICHEN_Y ${Te("#C9A23A")}
${Qn}
const float RING_W = 0.0032;   // growth ring width, metres
const float N_CHECK_LINES = 100.0;

// Ring coordinate on the sawn face (whole numbers are ring boundaries).
float rings(vec2 uv) {
  float y = uSize.y / TX_TAU * sin(TX_TAU * (uv.y - 0.25)) + 0.006 * txFbm(uv, vec2(3.0, 4.0), 3, 0.5, 3);
  float d = 0.045 + 0.022 * sin(TX_TAU * (uv.x + 0.13)) + 0.012 * txFbm(uv, vec2(2.0, 1.0), 3, 0.5, 4);
  float r = sqrt(y * y + d * d);
  return r / RING_W + 1.2 * txFbm(vec2(r * 8.0, 0.4), vec2(12.0, 1.0), 3, 0.5, 5);
}

float checkPsi(vec2 uv) {
  return uv.y * N_CHECK_LINES + txFbm(uv, vec2(2.0, 2.0), 3, 0.5, 6) * 2.0;
}

// Crustose lichen colonies: lobed patches of varied size with an areolate
// (finely cracked) crust and a paler growing rim. Returns coverage; kind
// 0 = grey-green, 1 = yellow-orange; areole = crack lines inside the crust.
float lichen(vec2 uv, out float kind, out float rim, out float areole) {
  float cov = 0.0; kind = 0.0; rim = 0.0; areole = 0.0;
  vec2 cells = vec2(10.0, 5.0);
  vec2 cellM = uSize / cells;
  TxCell c = txVoronoi(uv, cells, 0.9, 61);
  float cl = txRemap(txFbm(uv, vec2(2.0, 1.0), 3, 0.5, 62), -0.2, 0.4);
  if (c.id < 0.25 + 0.45 * cl) {
    float sz = fract(c.id * 53.3);
    float r = 0.006 + 0.026 * sz * sz;
      vec2 rel = c.toF1 * cellM;
    float lobes = 0.35 * txFbm(uv, vec2(24.0, 12.0), 2, 0.5, 63) + 0.15 * txFbm(uv, vec2(80.0, 40.0), 2, 0.5, 68);
    float d = length(rel) / r + lobes;
    cov = smoothstep(1.0, 0.88, d);
    rim = smoothstep(0.65, 0.92, d) * cov;
    kind = step(0.78, fract(c.id * 91.7));
    TxCell a = txVoronoi(uv, vec2(260.0, 130.0), 0.9, 65);
    areole = (1.0 - smoothstep(0.04, 0.14, a.edge)) * cov * (1.0 - rim);
  }
  // Scattered small satellite colonies.
  TxCell s2 = txVoronoi(uv, vec2(40.0, 20.0), 0.9, 66);
  if (s2.id < 0.06 + 0.12 * cl) {
    float d = length(s2.toF1 * uSize / vec2(40.0, 20.0)) / (0.002 + 0.003 * fract(s2.id * 17.0)) + 0.3 * txFbm(uv, vec2(80.0, 40.0), 2, 0.5, 67);
    float c2 = smoothstep(1.0, 0.85, d);
    if (c2 > cov) { kind = step(0.7, fract(s2.id * 33.1)); rim = 0.0; }
    cov = max(cov, c2);
  }
  return cov;
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  float R = rings(uv);
  float ph = fract(R);
  float late = smoothstep(0.6, 0.76, ph) * (1.0 - smoothstep(0.88, 1.0, ph));
  float lh = txHash1(ivec2(int(floor(R)), 2), 11);
  // Weathering has eroded the earlywood; the latewood stands proud.
  float weather = txRemap(txFbm(uv, vec2(2.0, 2.0), 3, 0.5, 21), -0.4, 0.4);
  float grain = (late * (0.5 + 0.5 * lh) - 0.45) * (0.0004 + 0.0008 * weather);
  float fib = txFbm(uv, vec2(8.0, 220.0), 3, 0.55, 31) * 0.00012;
  // Faint saw marks across the face.
  float saw = sin(TX_TAU * (uv.x * 260.0 + 0.6 * txFbm(uv, vec2(2.0, 2.0), 2, 0.5, 32))) * 0.00004 * (1.0 - weather);
  float und = txFbm(uv, vec2(2.0, 2.0), 3, 0.5, 41) * 0.0006;
  float ck = 0.0;
  float psi = checkPsi(uv);
  float d = txChecks(uv, psi, N_CHECK_LINES, 2.0, 10.0, 0.4, 0.0045, 0.006, 71, ck);
  d = max(d, txChecks(uv, psi, N_CHECK_LINES, 7.0, 4.0, 0.3, 0.001, 0.0015, 72, ck));
  float kind, rim, areole;
  float lc = lichen(uv, kind, rim, areole);
  float h = grain + fib + saw + und - d;
  h = mix(h, max(h, 0.0) + 0.0003 + 0.00012 * txFbm(uv, vec2(120.0, 60.0), 2, 0.5, 64) - 0.00015 * areole, lc);
  return vec4(0.5 + h / uHeightScale, ck, lc, late);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float ck = g.aux.x, lc = g.aux.y, late = g.aux.z;
  float tone = txFbm(uv, vec2(2.0, 2.0), 4, 0.5, 51);
  float streak = txFbm(vec2(uv.x, checkPsi(uv) / N_CHECK_LINES), vec2(3.0, 30.0), 3, 0.5, 52);
  // Silvered surface; brown survives in the eroded earlywood and patches.
  float exposed = txSat(0.5 + g.convex * 3.0);
  vec3 c = mix(C_BROWN, C_SILVER, txSat(0.65 + 0.35 * exposed + 0.6 * tone));
  c *= (1.0 + 0.12 * streak) * mix(1.03, 0.8, late);
  // Water-stain darkening in places, as on posts in the fog belt.
  c *= 1.0 - 0.18 * smoothstep(0.1, 0.5, txFbm(uv, vec2(1.0, 2.0), 3, 0.5, 53));
  c = mix(c, C_CHECK, ck * 0.85);
  float kind, rim, areole;
  lichen(uv, kind, rim, areole);
  vec3 lic = kind > 0.5 ? C_LICHEN_Y : C_LICHEN_G;
  lic *= (0.8 + 0.3 * txSat(0.5 + txFbm(uv, vec2(60.0, 30.0), 2, 0.5, 54))) * (1.0 + 0.12 * rim) * (1.0 - 0.35 * areole);
  c = mix(c, lic, lc);
  o.albedo = c;
  o.rough = mix(0.86, 0.76, late * exposed);
  o.rough = mix(o.rough, 0.95, max(ck, lc));
  o.ao = 1.0 - 0.55 * ck;
  // Specular: a weak sheen along the sawn grain (u), strongest on the
  // weathered-proud latewood; lichen crust is matte, low F0 and isotropic.
  o.aniso = vec2(1.0, 0.0);
  o.anisoStrength = (0.12 + 0.25 * late * exposed) * (1.0 - ck) * (1.0 - lc);
  o.sheen = 0.12 * late * (1.0 - lc);
  o.f0 = mix(0.04, 0.03, lc);
  o.sparkle = 0.0;
}
#endif
`,Ey={name:"post",description:"Weathered sawn post: flat-sawn cathedral grain, silvering, checks, crustose lichen, faint saw marks",size:[1,.5],res:[1024,512],heightScale:.008,aoRadius:.006,curvRadius:.002,anisotropy:!0,glsl:Sy}});var gm={};ia(gm,{default:()=>_y});var Ty,_y,xm=ve(()=>{sa();$a();Ty=`
${gt}
#define C_RED ${Te("#8E5A43")}
#define C_RED_LIGHT ${Te("#9E6849")}
#define C_SILVER ${Te("#B6AFA6")}
#define C_FURROW ${Te("#3E2A20")}

// Braided ridges: furrows run along grain lines psi = const that wander
// toward and away from each other; each furrow fades in and out along its
// length, and where it fades the two ridges beside it merge. Returns the
// furrow depth factor (0 on ridge crowns, 1 at a furrow's bottom).
const float N_FURROWS = 18.0;
float furrowField(vec2 uv, out float psi) {
  psi = uv.y * N_FURROWS + txFbm(uv, vec2(2.0, 6.0), 4, 0.5, 11) * 1.4 + txFbm(uv, vec2(1.0, 2.0), 3, 0.5, 12) * 1.5;
  float k = floor(psi + 0.5);
  float d = abs(psi - k);
  vec3 h = txHash3(ivec2(int(mod(k, N_FURROWS)), 0), 13);
  float presence = smoothstep(-0.45, -0.05, txPerlin(vec2(uv.x, (k + 0.5) / N_FURROWS), vec2(2.0, N_FURROWS), 14) + 0.2 * h.x);
  float wf = 0.18 + 0.2 * h.y;
  return presence * pow(txSat(1.0 - d / wf), 1.3);
}

// Per-ridge wear along the ridge (ridges lie between furrows, index
// floor(psi)): x = abraded (crown worn smooth and flat), y = broken (crown
// chipped away in steps), z = fraying (strands lifting).
vec3 ridgeWearAt(vec2 uv, float k) {
  vec3 h = txHash3(ivec2(int(mod(k, N_FURROWS)), 1), 15);
  vec2 q = vec2(uv.x, (k + 0.5) / N_FURROWS);
  float abr = smoothstep(-0.1, 0.35, txPerlin(q, vec2(3.0, N_FURROWS), 16) + 0.3 * (h.x - 0.5));
  float brk = smoothstep(0.1, 0.4, txPerlin(q, vec2(9.0, N_FURROWS), 17)) * step(0.45, h.y);
  float fray = smoothstep(0.0, 0.4, txPerlin(q, vec2(4.0, N_FURROWS), 18)) * (1.0 - abr) * step(0.35, h.z);
  return vec3(abr, brk, fray);
}
// Blended across neighbouring ridges, so merged ridges show no step.
vec3 ridgeWear(vec2 uv, float psi) {
  float t = psi - 0.5, k = floor(t);
  return mix(ridgeWearAt(uv, k), ridgeWearAt(uv, k + 1.0), smoothstep(0.0, 1.0, t - k));
}

// Strands of fibre: thin raised strings along u, with lifted loose ends.
float strands(vec2 uv, float fray, out float lift) {
  const float N = 260.0;
  float v = uv.y * N + txFbm(uv, vec2(3.0, 6.0), 3, 0.5, 41) * 6.0 + txFbm(uv, vec2(8.0, 30.0), 2, 0.5, 42) * 1.2;
  float line = floor(v), ph = v - line;
  vec3 h = txHash3(ivec2(int(mod(line, N)), 0), 43);
  float s = smoothstep(0.5, 0.0, abs(ph - 0.5) / (0.25 + 0.3 * h.x));
  // Each strand comes and goes along its length; some lift free of the bark.
  float along = txPerlin(vec2(uv.x, (line + 0.5) / N), vec2(6.0, N), 44);
  lift = smoothstep(0.35, 0.7, along) * step(0.7 - 0.45 * fray, h.y);
  return s * (0.4 + 0.6 * h.z) * smoothstep(-0.3, 0.3, along);
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  float psi;
  float f = furrowField(uv, psi);
  float ridge = 1.0 - f;
  // Deep furrows between broad, slightly crowned ridges.
  float crown = 1.0 - pow(abs(fract(psi) - 0.5) * 2.0, 2.0);
  vec3 wear = ridgeWear(uv, psi);
  float h = 0.016 * (1.0 - f) + 0.003 * crown * (1.0 - 0.7 * wear.x);
  // Abraded crowns are planed flat; broken ones chipped down in steps.
  h = mix(h, min(h, 0.016), wear.x * 0.8);
  h -= 0.004 * wear.y * crown;
  // Long, thin secondary fissures on the ridges (Voronoi borders of cells
  // stretched ~20:1 along the grain).
  vec2 w = txWarp(uv, vec2(2.0, 8.0), 0.012, 3, 25);
  TxCell c2 = txVoronoiEdge(w, vec2(4.0, 40.0), 0.95, 21);
  float e2 = c2.edge * uSize.y / 40.0;
  h -= 0.004 * exp(-e2 / 0.0012) * ridge;
  // Fibrous surface: fine stretched noise and raised strands.
  float lift;
  float st = strands(uv, wear.z, lift);
  h += (0.0022 * st * ridge + 0.0025 * lift * st) * (1.0 - 0.75 * wear.x);
  h += txFbm(uv, vec2(6.0, 220.0), 3, 0.6, 31) * 0.0011 * (0.4 + 0.6 * ridge) * (1.0 - 0.6 * wear.x);
  h += txFbm(uv, vec2(2.0, 3.0), 3, 0.5, 32) * 0.003;
  return vec4(0.12 + h / uHeightScale, ridge, st, lift);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float ridge = g.aux.x, st = g.aux.y, lift = g.aux.z;
  float tone = txFbm(uv, vec2(3.0, 4.0), 4, 0.5, 51);
  vec3 red = mix(C_RED, C_RED_LIGHT, txSat(0.5 + tone * 1.4));
  red *= 0.85 + 0.3 * txSat(0.5 + txFbm(uv, vec2(8.0, 160.0), 2, 0.5, 52));
  // Weathering: exposed ridges and the tops of strands silver over.
  float psi;
  furrowField(uv, psi);
  vec3 wear = ridgeWear(uv, psi);
  // Weathering: the exposed ridges are silver-grey like the driftwood;
  // abraded crowns are paler and smoother, broken ones show fresher red.
  float exposed = txSat(smoothstep(0.35, 0.8, ridge) * (0.75 + 0.5 * txSat(0.5 + g.convex * 2.0)) + 0.2 * tone);
  exposed *= 1.0 - 0.35 * wear.y;
  vec3 silver = C_SILVER * (0.82 + 0.25 * st + 0.12 * wear.x) * (1.0 + 0.12 * txFbm(uv, vec2(3.0, 24.0), 3, 0.5, 55));
  vec3 c = mix(red, silver, exposed * 0.95);
  // Furrows: dark, with soil and sand packed in.
  float furrow = 1.0 - smoothstep(0.15, 0.6, ridge);
  // Furrow walls keep the fresh red-brown; the bottoms are dark.
  float wall = smoothstep(0.1, 0.45, furrow) * (1.0 - smoothstep(0.75, 1.0, furrow));
  c = mix(c, red * 1.05, wall * 0.7);
  c = mix(c, C_FURROW, smoothstep(0.6, 1.0, furrow) * 0.7);
  float soilN = txFbm(uv, vec2(5.0, 10.0), 3, 0.5, 53);
  float soil = smoothstep(0.45, 0.95, furrow) * smoothstep(-0.25, 0.2, soilN);
  float grains = txSat(0.5 + 0.9 * txFbm(uv, vec2(240.0, 120.0), 2, 0.6, 54));
  c = mix(c, mix(C_DIRT * 0.65, C_SAND_DRY * 0.9, smoothstep(-0.1, 0.3, soilN)) * (0.7 + 0.5 * grains), soil * 0.8);
  // Fraying strands: grey on top, a little red where they lift free.
  c = mix(c, mix(silver * 1.08, C_RED_LIGHT, 0.35), lift * st * 0.5);
  o.albedo = c;
  o.rough = mix(0.84, 0.94, max(furrow, soil)) - 0.08 * lift * st;
  o.ao = 1.0 - 0.35 * furrow;
  // Specular: fibrous, so anisotropic along the fibres (tangent to the
  // furrow streamlines psi = const); lifted strands carry a sheen; sand in
  // the furrows glints a little.
  vec2 e = vec2(1.0 / uRes.x, 0.0), e2 = vec2(0.0, 1.0 / uRes.y);
  float p1, p2, p3, p4;
  furrowField(uv + e, p1); furrowField(uv - e, p2); furrowField(uv + e2, p3); furrowField(uv - e2, p4);
  vec2 gp = vec2(p1 - p2, p3 - p4) / uSize;
  o.aniso = normalize(vec2(gp.y, -gp.x) * sign(gp.y + 1e-6));
  o.anisoStrength = (0.2 + 0.4 * ridge) * (1.0 - soil);
  o.sheen = txSat(0.6 * lift * st + 0.1 * st * ridge);
  o.f0 = 0.04;
  o.sparkle = soil * smoothstep(-0.1, 0.3, soilN) * 0.4;
}
#endif
`,_y={name:"redwood-root",description:"Redwood root wad / bark remnant: braided fibrous ridges weathered silver-grey, red-brown on furrow walls, abraded, broken and fraying crowns, sand in furrows",size:[1,.5],res:[1024,512],heightScale:.025,aoRadius:.012,curvRadius:.004,anisotropy:!0,glint:{coverage:.25},glsl:Ty}});var bm={};ia(bm,{default:()=>Ry});var wm,Ry,ym=ve(()=>{sa();$a();wm=`
${gt}
#define C_QUARTZ ${Te("#D2C29E")}
#define C_QUARTZ_IRON ${Te("#C09A6A")}
#define C_FELD_PINK ${Te("#DCC0A8")}
#define C_FELD_WHITE ${Te("#E2DCCC")}
#define C_LITHIC ${Te("#8E877C")}
#define C_MAGNETITE ${Te("#2A2826")}
#define C_GARNET ${Te("#8A3A34")}

struct Grain { float h; float id; };
// One grain population: rounded domes centred on the Voronoi feature points,
// pinched apart where cells touch. h is 0 in the gaps.
Grain grainLayer(vec2 uv, vec2 cells, int seed) {
  TxCell c = txVoronoi(uv, cells, 0.9, seed);
  float sz = 0.7 + 0.6 * fract(c.id * 17.31);
  float d = c.f1 / (0.62 * sz);
  float dome = sqrt(txSat(1.0 - d * d)) * smoothstep(0.0, 0.1, c.edge);
  Grain g;
  g.h = dome * sz * (0.75 + 0.5 * fract(c.id * 91.7));
  g.id = c.id;
  return g;
}

Grain sandGrains(vec2 uv) {
#ifdef RIPPLE
  return grainLayer(uv, vec2(420.0), 11);
#else
  Grain a = grainLayer(uv, vec2(170.0), 11);
  Grain b = grainLayer(uv, vec2(390.0), 12);
  b.h *= 0.5;
  b.id = fract(b.id + 0.37);
  if (a.h >= b.h) return a;
  return b;
#endif
}

#ifdef RIPPLE
const float N_RIPPLE = 11.0;
// Ripple phase: crests are lines of constant phase, gently meandering, with
// pairs of dislocations (opposite winding) that insert a short extra crest
// between two Y-junctions. Each pair's branch cut is the segment between its
// two defects (a one-cycle jump, invisible); the pair fades out inside a
// window well clear of that segment, so the phase stays periodic.
float ripplePhase(vec2 uv) {
  float ph = uv.y * N_RIPPLE + txFbm(uv, vec2(1.0, 2.0), 3, 0.5, 21) * 0.9
           + txFbm(uv, vec2(4.0, 6.0), 2, 0.5, 22) * 0.12;
  vec2 gc = vec2(2.0, 3.0);
  ivec2 c = ivec2(floor(uv * gc));
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    ivec2 cc = c + ivec2(i, j);
    vec3 h = txHash3(txWrap(cc, ivec2(gc)), 31);
    if (h.x > 0.75) continue;
    vec3 h2 = txHash3(txWrap(cc, ivec2(gc)), 32);
    vec2 p = uv - (vec2(cc) + 0.35 + 0.3 * h.yz) / gc;
    float ang = (h2.x - 0.5) * 0.5;
    vec2 dir = vec2(cos(ang), sin(ang));
    float sep = 0.14 + 0.14 * h2.y;
    vec2 pa = p + 0.5 * sep * dir, pb = p - 0.5 * sep * dir;
    float ta = atan(dir.x * pa.y - dir.y * pa.x, -dot(dir, pa));
    float tb = atan(dir.x * pb.y - dir.y * pb.x, -dot(dir, pb));
    float w = 1.0 - smoothstep(0.16, 0.3, length(p * vec2(1.0, 1.6)));
    ph += (h.x < 0.37 ? 1.0 : -1.0) * w * (ta - tb) / TX_TAU;
  }
  return ph;
}
// Peaked crest, broad trough; returns 1 at the crest, 0 in the trough.
float rippleProfile(float ph) {
  float t = fract(ph);
  float x = t < 0.58 ? (0.58 - t) / 0.58 : (t - 0.58) / 0.42;
  return pow(1.0 - x, 1.7);
}
#endif

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  Grain g = sandGrains(uv);
#ifdef RIPPLE
  float ph = ripplePhase(uv);
  float amp = 0.75 + 0.35 * txFbm(uv, vec2(3.0, 2.0), 3, 0.5, 23);
  float r = rippleProfile(ph) * amp;
  float hm = 0.0085 * r + 0.0007 * g.h;
  return vec4(0.2 + hm / uHeightScale, g.id, r, 0.0);
#else
  float hm = 0.0011 * g.h;
  return vec4(0.15 + hm / uHeightScale, g.id, g.h, 0.0);
#endif
}
#endif

#ifdef TX_STAGE_SURFACE
// Mineral by grain id, with its roughness, F0 and glint (sparkle) density:
// clear quartz faces and feldspar cleavage planes glint, magnetite is
// near-metallic (high F0, kept <= 0.08), garnet n ~1.75, lithics dull.
struct Min { vec3 c; float rough; float f0; float sparkle; };
Min mineral(float id, float heavy) {
  float v = fract(id * 53.7);
  Min m; m.rough = 0.6; m.f0 = 0.045; m.sparkle = 0.0;
  if (id < heavy) {
    if (id < heavy * 0.85) { m.c = C_MAGNETITE; m.rough = 0.35; m.f0 = 0.075; m.sparkle = 0.7; }
    else { m.c = C_GARNET; m.rough = 0.3; m.f0 = 0.07; m.sparkle = 0.6; }
  }
  else if (id < 0.47) { m.c = C_QUARTZ; m.rough = 0.4; m.sparkle = 0.9; }
  else if (id < 0.58) { m.c = C_QUARTZ_IRON; m.rough = 0.5; m.sparkle = 0.4; }
  else if (id < 0.72) { m.c = C_FELD_PINK; m.rough = 0.55; m.sparkle = 0.75; }
  else if (id < 0.84) { m.c = C_FELD_WHITE; m.rough = 0.55; m.sparkle = 0.75; }
  else { m.c = C_LITHIC * (0.7 + 0.5 * v); m.rough = 0.75; m.f0 = 0.04; m.sparkle = 0.15; }
  m.c *= 0.82 + 0.3 * v;
  return m;
}
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float id = g.aux.x;
#ifdef RIPPLE
  // Heavy minerals settle in the troughs, in streaky laminae.
  float trough = 1.0 - g.aux.y;
  float streak = txSat(0.5 + txFbm(uv, vec2(4.0, 8.0), 3, 0.5, 41));
  float heavy = 0.04 + 0.5 * smoothstep(0.55, 0.95, trough) * streak;
  float grainH = 1.0;
#else
  float heavy = 0.065;
  float grainH = g.aux.y;
#endif
  Min m = mineral(id, heavy);
  vec3 c = m.c;
  // Gaps between grains: darker (finer grains and shadowed pores), no glints.
  float gap = 1.0 - smoothstep(0.0, 0.25, grainH);
  c = mix(c, c * 0.55, gap * 0.6);
#ifdef RIPPLE
  // At this scale a texel spans a grain or two: soften the speckle.
  c = mix(c, C_SAND_DRY * 0.82, 0.3);
#endif
  // Dry coarse granitic sand: mean luminance ~0.4 (linear).
  o.albedo = c * vec3(0.92, 0.9, 0.82);
  o.rough = mix(m.rough, 0.92, gap * 0.7);
  o.f0 = m.f0;
  o.sparkle = m.sparkle * (1.0 - gap);
}
#endif
`,Ry=[{name:"sand",description:"Coarse granitic sand grains 0.5-2 mm: quartz, feldspar, lithics, magnetite and garnet flecks",size:[.25,.25],res:[1024,1024],heightScale:.0015,aoRadius:.0012,curvRadius:4e-4,aoStrength:.8,glsl:wm,glint:{facets:.12,spread:.35,tolerance:.03,coverage:.3,f0:.045}},{name:"sand-ripple",description:"Coarse sand on wave ripples (~9 cm), bifurcating crests, heavy minerals in the troughs; v across the crests",size:[1,1],res:[1024,1024],heightScale:.012,aoRadius:.012,curvRadius:.004,aoStrength:.7,defines:{RIPPLE:1},glsl:wm,glint:{facets:.35,spread:.35,tolerance:.03,coverage:.3,f0:.045}}]});var Ay,Xc=ve(()=>{Ay=hd({"./asphalt.js":()=>Promise.resolve().then(()=>(Jp(),Zp)),"./bluff.js":()=>Promise.resolve().then(()=>(Kc(),em)),"./driftwood.js":()=>Promise.resolve().then(()=>(om(),am)),"./driftwoodEnd.js":()=>Promise.resolve().then(()=>(rm(),sm)),"./granite.js":()=>Promise.resolve().then(()=>(im(),nm)),"./grass.js":()=>Promise.resolve().then(()=>(cm(),lm)),"./iceplant.js":()=>Promise.resolve().then(()=>(dm(),hm)),"./index.js":()=>Yc().then(()=>Sm),"./kelp.js":()=>Promise.resolve().then(()=>(pm(),fm)),"./post.js":()=>Promise.resolve().then(()=>(vm(),mm)),"./redwoodRoot.js":()=>Promise.resolve().then(()=>(xm(),gm)),"./sand.js":()=>Promise.resolve().then(()=>(ym(),bm)),"./util.js":()=>Promise.resolve().then(()=>($a(),Qp)),"./wood.glsl.js":()=>Promise.resolve().then(()=>(Nl(),tm))})});var Sm={};ia(Sm,{SET_DEFS:()=>qr,SET_LOAD_ERRORS:()=>Em});var Qc,My,Em,qr,Yc=ve(async()=>{Xc();Qc=["driftwood","driftwoodEnd","redwoodRoot","post","granite","bluff","iceplant","sand","asphalt","kelp","grass"],My=await Promise.allSettled(Qc.map(a=>Ay(`./${a}.js`))),Em=[],qr=My.flatMap((a,e)=>a.status==="fulfilled"?[a.value.default].flat():(Em.push({file:`${Qc[e]}.js`,error:String(a.reason)}),console.error(`texture set module ${Qc[e]}.js failed to load; its sets are skipped:`,a.reason),[]))});function Wl(a,e){return e?a.replace(/\bsampler2D (\w+)/g,"sampler2DArray $1, float $1Layer").replace(/\btexture(|Grad|Lod)\(@(\w+), /g,"txTex$1($2, $2Layer, ").replace(/@(\w+)/g,"$1, $1Layer"):a.replace(/@(\w+)/g,"$1")}var Cy,Tm,ky,_m,Rm,Ly,Zc,$s,Jc=ve(()=>{Cy=`
#ifndef TX_SAMPLE_CORE
#define TX_SAMPLE_CORE
struct TxSample {
  vec3 albedo; float ao; vec3 n; float rough; float height;
  float f0; float sparkle; float coat; float coatRough; vec2 anisoDir; float aniso; float sheen;
};
TxSample txDecode(vec4 a, vec4 b) {
  TxSample s;
  s.albedo = a.rgb; s.ao = a.a;
  vec2 nxy = b.rg * 2.0 - 1.0;
  s.n = vec3(nxy, sqrt(max(0.0, 1.0 - dot(nxy, nxy))));
  s.rough = b.b; s.height = b.a;
  s.f0 = 0.04; s.sparkle = 0.0; s.coat = 0.0; s.coatRough = 0.1;
  s.anisoDir = vec2(1.0, 0.0); s.aniso = 0.0; s.sheen = 0.0;
  return s;
}
void txAddC(inout TxSample s, vec4 c) { s.coat = c.r; s.coatRough = c.g; s.sparkle = c.b; s.f0 = 0.08 * c.a; }
void txAddD(inout TxSample s, vec4 d) {
  vec2 v = d.rg * 2.0 - 1.0;
  float l = length(v);
  s.anisoDir = l > 1e-3 ? v / l : vec2(1.0, 0.0);
  s.aniso = d.b; s.sheen = d.a;
}

float txSeedHash(float s) { return fract(sin(s * 12.9898 + 4.1414) * 43758.5453); }
float txSeedFromMatrix(mat4 m) { return fract(dot(m[3].xyz, vec3(0.1031, 0.1030, 0.0973)) * 17.0 + dot(m[0].xyz, vec3(3.3, 1.7, 2.9))); }

struct TxXform { mat2 rot; vec2 off; };
TxXform txInstanceXform(float seed, int mode) {
  TxXform x;
  float h0 = txSeedHash(seed), h1 = txSeedHash(seed + 17.31), h2 = txSeedHash(seed + 41.7);
  x.off = vec2(h0, h1);
  float a = 0.0;
  if (mode == 1) a = h2 < 0.5 ? 0.0 : 3.14159265;
  else if (mode == 2) a = floor(h2 * 4.0) * 1.5707963;
  else if (mode == 3) a = h2 * 6.2831853;
  float c = cos(a), s = sin(a);
  x.rot = mat2(c, s, -s, c);
  return x;
}
// The dominant triplanar projection: its uv and its right-handed tangent
// frame (T, B, axis), for effects that need one coherent parameterisation
// (glints).
vec2 txTriplanarDominant(vec3 p, vec3 N, float tile, out mat3 frame) {
  vec3 a = abs(N), q = p / tile;
  if (a.x >= a.y && a.x >= a.z) { float sg = N.x < 0.0 ? -1.0 : 1.0; frame = mat3(vec3(0.0, 0.0, -sg), vec3(0.0, 1.0, 0.0), vec3(sg, 0.0, 0.0)); return vec2(-sg * q.z, q.y); }
  if (a.y >= a.z) { float sg = N.y < 0.0 ? -1.0 : 1.0; frame = mat3(vec3(1.0, 0.0, 0.0), vec3(0.0, 0.0, -sg), vec3(0.0, sg, 0.0)); return vec2(q.x, -sg * q.z); }
  float sg = N.z < 0.0 ? -1.0 : 1.0; frame = mat3(vec3(sg, 0.0, 0.0), vec3(0.0, 1.0, 0.0), vec3(0.0, 0.0, sg)); return vec2(sg * q.x, q.y);
}

// ---- Glints ------------------------------------------------------------
// A population of small mirror-like facets (mica flakes, quartz faces, salt
// crystals, wet grains) with Beckmann-distributed slopes of spread
// glint.y. A facet sends the sun to the eye when its slope lies within
// glint.z (sun disc + facet flatness) of the slope that maps L to V.
// The surface is divided into cells about one pixel footprint in size (2^l
// texels, l from the uv derivatives, blended between two levels); each cell
// holds sparkle x glint.x x cellArea facets, and the number aligned with the
// half vector is drawn from its binomial law (Poisson / normal approximation)
// with a hash of the cell and of the half vector's slope cell (bilinearly
// blended so glints fade rather than pop as the sun or eye moves). The count
// divided by its expectation is the glint NDF over the expected one: up close
// single facets flash; as the footprint covers more facets the estimate's
// variance falls as 1/N and it converges to the smooth Beckmann lobe, so there
// is no shimmer at distance. The sparkle density comes from C's mip at the
// cell level, i.e. averaged over the cell.
uvec4 txPcg4(uvec4 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.w; v.y += v.z * v.x; v.z += v.x * v.y; v.w += v.y * v.z;
  v ^= v >> 16u;
  v.x += v.y * v.w; v.y += v.z * v.x; v.z += v.x * v.y; v.w += v.y * v.z;
  return v;
}
float txGlintCount(float N, float p, vec2 u) {
  float m = N * p;
  if (m < 8.0) {
    float P = exp(-m), F = P, k = 0.0;
    for (int i = 0; i < 24; i++) { if (u.x <= F) break; k += 1.0; P *= m / k; F += P; }
    return k;
  }
  float g = sqrt(-2.0 * log(max(u.x, 1e-7))) * cos(6.2831853 * u.y);
  return max(0.0, m + sqrt(m * (1.0 - p)) * g);
}

vec2 txApply(TxXform x, vec2 uv) { return x.rot * uv + x.off; }
vec3 txUnrotate(TxXform x, vec3 n) { return vec3(transpose(x.rot) * n.xy, n.z); }

// Wet surfaces (after Lagarde 2013): porous materials darken as water fills
// the pores, and a water film lowers roughness.
void txWet(inout vec3 albedo, inout float rough, float wet, float porosity) {
  albedo *= mix(1.0, mix(0.85, 0.35, porosity), wet);
  rough = mix(rough, mix(0.08, 0.35, porosity), wet * 0.85);
}

// One map read, from a sampler2D or from a layer of a sampler2DArray.
vec4 txTex(sampler2D T, vec2 uv) { return texture(T, uv); }
vec4 txTexGrad(sampler2D T, vec2 uv, vec2 dx, vec2 dy) { return textureGrad(T, uv, dx, dy); }
vec4 txTexLod(sampler2D T, vec2 uv, float lod) { return textureLod(T, uv, lod); }
vec4 txTex(sampler2DArray T, float layer, vec2 uv) { return texture(T, vec3(uv, layer)); }
vec4 txTexGrad(sampler2DArray T, float layer, vec2 uv, vec2 dx, vec2 dy) { return textureGrad(T, vec3(uv, layer), dx, dy); }
vec4 txTexLod(sampler2DArray T, float layer, vec2 uv, float lod) { return textureLod(T, vec3(uv, layer), lod); }
`,Tm=`
TxSample txSample(sampler2D A, sampler2D B, vec2 uv) { return txDecode(texture(@A, uv), texture(@B, uv)); }

TxSample txSampleGrad(sampler2D A, sampler2D B, vec2 uv, vec2 dx, vec2 dy) {
  return txDecode(textureGrad(@A, uv, dx, dy), textureGrad(@B, uv, dx, dy));
}
vec4 txTriplanarTex(sampler2D T, vec3 p, vec3 N, float tile, float sharpness) {
  vec3 w = pow(abs(N), vec3(sharpness));
  w /= max(dot(w, vec3(1.0)), 1e-5);
  vec3 sg = vec3(N.x < 0.0 ? -1.0 : 1.0, N.y < 0.0 ? -1.0 : 1.0, N.z < 0.0 ? -1.0 : 1.0);
  vec3 q = p / tile;
  return texture(@T, vec2(-sg.x * q.z, q.y)) * w.x + texture(@T, vec2(q.x, -sg.y * q.z)) * w.y + texture(@T, vec2(sg.z * q.x, q.y)) * w.z;
}
// glint = (facets per texel at sparkle 1, slope spread, slope tolerance, unused).
float txGlintD(sampler2D C, vec2 uv, vec2 dx, vec2 dy, vec2 res, vec3 Hts, vec4 glint) {
  if (Hts.z <= 0.05) return 0.0;
  vec2 px = dx * res, py = dy * res;
  float area = max(abs(px.x * py.y - px.y * py.x), 1e-10);
  float l = clamp(0.5 * log2(area), -4.0, 10.0);
#ifdef TX_GLINT_NAIVE
  l = 0.0;   // test control: fixed texel-sized cells, no footprint filtering
#endif
  float l0 = floor(l), t = l - l0;
  vec2 slope = -Hts.xy / Hts.z;
  float a2 = glint.y * glint.y, rc = glint.z, disc = 3.14159265 * rc * rc;
  float p = min(exp(-dot(slope, slope) / a2) / (3.14159265 * a2) * disc, 1.0);
  vec2 q = slope / rc - 0.5;
  vec2 qi = floor(q), qf = q - qi;
  qf = qf * qf * (3.0 - 2.0 * qf);
  float D = 0.0;
  for (int i = 0; i < 2; i++) {
    float li = l0 + float(i);
    float sz = exp2(li);
    ivec2 cells = ivec2(max(floor(res / sz + 0.5), 1.0));
    ivec2 c = (ivec2(floor(uv * vec2(cells))) + cells * 8192) % cells;   // % is undefined for negatives
    float dens = textureLod(@C, uv, max(li, 0.0)).b;
    float N = dens * glint.x * sz * sz;
    if (N < 1e-5) continue;
    float cnt = 0.0;
    for (int k = 0; k < 4; k++) {
      vec2 o = vec2(float(k & 1), float(k >> 1));
      ivec2 sq = ivec2(qi + o) + 32768;
      uvec4 h = txPcg4(uvec4(uvec2(c), uint(sq.x) ^ (uint(int(li) + 16) << 20), uint(sq.y)));
      vec2 u = vec2(h.xy) * (1.0 / 4294967296.0);
      vec2 w = mix(1.0 - qf, qf, o);
      cnt += w.x * w.y * txGlintCount(N, p, u);
    }
    // count / (facets x disc) estimates the slope density; x sparkle density.
    D += (i == 0 ? 1.0 - t : t) * dens * cnt / (N * disc);
  }
  float z2 = Hts.z * Hts.z;
  return D / (z2 * z2);
}
// Radiance factor of the glints for one light: multiply by the light colour
// (three's directLight.color, shadow already applied). tbn: orthonormal
// frame (T, B, N) in the space of L and V; coverage: share of the surface the
// glint facets cover at sparkle 1; f0g: their F0. Clamped against fireflies.
vec3 txGlint(sampler2D C, vec2 uv, vec2 dx, vec2 dy, vec2 res, mat3 tbn, vec3 L, vec3 V, vec4 glint, float coverage, float f0g) {
  vec3 N = tbn[2];
  float NL = dot(N, L), NV = dot(N, V);
  if (NL <= 0.0 || NV <= 0.0) return vec3(0.0);
  vec3 H = normalize(L + V);
  vec3 Hts = vec3(dot(H, tbn[0]), dot(H, tbn[1]), dot(H, N));
  float D = txGlintD(@C, uv, dx, dy, res, Hts, glint);
  float F = f0g + (1.0 - f0g) * pow(1.0 - max(dot(V, H), 0.0), 5.0);
  return vec3(min(coverage * F * D / (4.0 * max(NV, 0.2)), 40.0));
}
TxSample txSampleInstanced(sampler2D A, sampler2D B, vec2 uv, float seed, int mode) {
  TxXform x = txInstanceXform(seed, mode);
  TxSample s = txSample(@A, @B, txApply(x, uv));
  s.n = txUnrotate(x, s.n);
  return s;
}
// Triplanar with per-axis tangent frames chosen right-handed about the face
// normal, so bumps light the same way on every side; normals blend by adding
// each projection's tangent offset to the geometric normal (UDN).
TxSample txTriplanar(sampler2D A, sampler2D B, vec3 p, vec3 N, float tile, float sharpness) {
  vec3 w = pow(abs(N), vec3(sharpness));
  w /= max(dot(w, vec3(1.0)), 1e-5);
  vec3 sg = vec3(N.x < 0.0 ? -1.0 : 1.0, N.y < 0.0 ? -1.0 : 1.0, N.z < 0.0 ? -1.0 : 1.0);
  vec3 q = p / tile;
  TxSample sx = txSample(@A, @B, vec2(-sg.x * q.z, q.y));
  TxSample sy = txSample(@A, @B, vec2(q.x, -sg.y * q.z));
  TxSample sz = txSample(@A, @B, vec2(sg.z * q.x, q.y));
  TxSample o;
  o.albedo = sx.albedo * w.x + sy.albedo * w.y + sz.albedo * w.z;
  o.ao = sx.ao * w.x + sy.ao * w.y + sz.ao * w.z;
  o.rough = sx.rough * w.x + sy.rough * w.y + sz.rough * w.z;
  o.height = sx.height * w.x + sy.height * w.y + sz.height * w.z;
  vec3 tx = vec3(0.0, 0.0, -sg.x) * sx.n.x + vec3(0.0, 1.0, 0.0) * sx.n.y;
  vec3 ty = vec3(1.0, 0.0, 0.0) * sy.n.x + vec3(0.0, 0.0, -sg.y) * sy.n.y;
  vec3 tz = vec3(sg.z, 0.0, 0.0) * sz.n.x + vec3(0.0, 1.0, 0.0) * sz.n.y;
  o.n = normalize(N + tx * w.x + ty * w.y + tz * w.z);
  return o;
}
float txDisplace(sampler2D B, vec2 uv, float heightScale) {
  return (textureLod(@B, uv, 0.0).a - 0.5) * heightScale;
}
`,ky=`
#ifndef TX_SAMPLE_FRAG
#define TX_SAMPLE_FRAG

vec3 txDetail(vec3 macroTint, vec3 detailAlbedo, vec3 detailMean, float amount) {
  return macroTint * mix(vec3(1.0), detailAlbedo / max(detailMean, vec3(1e-3)), amount);
}

mat3 txCotangentFrame(vec3 N, vec3 p, vec2 uv) {
  vec3 dp1 = dFdx(p), dp2 = dFdy(p);
  vec2 duv1 = dFdx(uv), duv2 = dFdy(uv);
  vec3 dp2perp = cross(dp2, N), dp1perp = cross(N, dp1);
  vec3 T = dp2perp * duv1.x + dp1perp * duv2.x;
  vec3 Bt = dp2perp * duv1.y + dp1perp * duv2.y;
  float m = max(dot(T, T), dot(Bt, Bt));
  float inv = m > 0.0 ? inversesqrt(m) : 0.0;
  return mat3(T * inv, Bt * inv, N);
}
vec3 txPerturb(mat3 tbn, vec3 nTS, float strength) {
  return normalize(tbn * vec3(nTS.xy * strength, nTS.z));
}
`,_m=`
vec2 txParallax(sampler2D B, vec2 uv, vec3 viewTS, float depthUv, int steps) {
  vec2 dx = dFdx(uv), dy = dFdy(uv);
  float n = float(steps);
  vec2 delta = -viewTS.xy / max(viewTS.z, 0.15) * depthUv / n;
  float layer = 1.0 / n, cur = 0.0;
  vec2 p = uv;
  float depth = 1.0 - textureGrad(@B, p, dx, dy).a;
  float prevDepth = depth;
  for (int i = 0; i < 64; i++) {
    if (i >= steps || cur >= depth) break;
    p += delta; cur += layer;
    prevDepth = depth;
    depth = 1.0 - textureGrad(@B, p, dx, dy).a;
  }
  // Linear refinement between the last two layers.
  float after = depth - cur, before = prevDepth - (cur - layer);
  float t = after / min(after - before, -1e-5);
  return p - delta * clamp(t, 0.0, 1.0);
}
`;Rm=Cy+Wl(Tm,!1)+Wl(Tm,!0)+`#endif
`,Ly=ky+Wl(_m,!1)+Wl(_m,!0)+`#endif
`,Zc=Rm,$s=Rm+Ly});import*as eo from"./vendor/three-0.187.0/three.module.js";function Py(a,e){if(!a)throw new Error(`${e}: no texture set (got ${a}); call it after bakeTextureSets() has resolved, with a name from TEXTURE_SET_NAMES`);for(let t of Fy)if(a[t]==null)throw new Error(`${e}: texture set '${a.name??"?"}' has no '${t}'`);if(a.size.length!==2||a.res.length!==2)throw new Error(`${e}: texture set '${a.name}' needs size and res as [u, v]`)}function eh(a,e,t={}){Py(e,"applyTextureSet");let o={mapping:"uv",uvMetres:null,vertexPars:"",repeat:[1,1],seed:null,rotation:0,tile:e.size[0],sharpness:4,displacement:0,pom:0,pomScale:1,normalScale:1,aoIntensity:1,aoDirect:.3,glints:1,grey:null,glintOnly:!1,glintNaive:!1},s={};for(let f of Object.keys(o))s[f]=t[f]??o[f];if(!Array.isArray(s.repeat)||s.repeat.length!==2)throw new Error(`applyTextureSet('${e.name}'): repeat must be [u, v], got ${JSON.stringify(t.repeat)}`);let r=s.mapping==="triplanar",n=!!a.isMeshPhysicalMaterial,i=n&&!!e.D&&!r;a.roughness=1,n&&(a.clearcoat=1,i&&(a.anisotropy=1)),a.defines=Object.assign(a.defines||{},{TX_ROT:s.rotation|0,...r?{TX_TRIPLANAR:""}:{},...s.displacement?{TX_DISPLACE:""}:{},...s.pom&&!r?{TX_POM:s.pom|0}:{},...e.D?{TX_HAS_D:""}:{},...s.glints>0?{TX_GLINTS:""}:{},...s.grey!=null?{TX_GREY:Number(s.grey).toFixed(4)}:{},...s.glintOnly?{TX_GLINT_ONLY:""}:{},...s.glintNaive?{TX_GLINT_NAIVE:""}:{},...s.seed==="attribute"?{TX_SEED_ATTR:""}:s.seed==="matrix"?{TX_SEED_MATRIX:""}:{}});let l=e.glint,c={txMapA:{value:e.A},txMapB:{value:e.B},txMapC:{value:e.C},txMapD:{value:e.D||e.C},txTile:{value:new eo.Vector2(e.size[0],e.size[1])},txRes:{value:new eo.Vector2(e.res[0],e.res[1])},txRepeat:{value:new eo.Vector2(s.repeat[0],s.repeat[1])},txTriTile:{value:s.tile},txSharp:{value:s.sharpness},txDisp:{value:s.displacement*e.heightScale},txPomDepth:{value:s.pomScale*e.heightScale/e.size[0]},txNormalScale:{value:s.normalScale},txAo:{value:s.aoIntensity},txAoDirect:{value:s.aoDirect},txSpecColor:{value:new eo.Color().fromArray(e.specularColor)},txGlintP:{value:new eo.Vector4(l.facets,l.spread,l.tolerance,0)},txGlintK:{value:new eo.Vector3(l.coverage,l.f0,s.glints)}},h=s.uvMetres?`(${s.uvMetres}) / txTile`:"uv * txRepeat";a.userData.txBase||(a.userData.txBase={onBeforeCompile:a.onBeforeCompile,key:a.customProgramCacheKey});let d=a.userData.txBase.onBeforeCompile,u=a.userData.txBase.key;return a.onBeforeCompile=(f,p)=>{d&&d.call(a,f,p),Object.assign(f.uniforms,c),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
${s.vertexPars}
uniform sampler2D txMapA, txMapB;
uniform vec2 txTile, txRepeat;
uniform float txDisp, txTriTile, txSharp;
varying vec2 vTxUv;
varying float vTxSeed;
varying vec3 vTxPos, vTxNrm;
#ifdef TX_SEED_ATTR
attribute float aTexSeed;
#endif
${Zc}`).replace("#include <begin_vertex>",`#include <begin_vertex>
{
  vTxUv = ${h};
#if defined(TX_SEED_ATTR)
  vTxSeed = aTexSeed;
#elif defined(TX_SEED_MATRIX) && defined(USE_INSTANCING)
  vTxSeed = txSeedFromMatrix(instanceMatrix);
#else
  vTxSeed = 0.0;
#endif
  mat4 txM = modelMatrix;
#ifdef USE_INSTANCING
  txM = txM * instanceMatrix;
#endif
  vTxPos = (txM * vec4(transformed, 1.0)).xyz;
  vTxNrm = normalize(mat3(txM) * objectNormal);
#ifdef TX_DISPLACE
#ifdef TX_TRIPLANAR
  float txH = txTriplanar(txMapA, txMapB, vTxPos, vTxNrm, txTriTile, txSharp).height;
#else
  float txH = textureLod(txMapB, txApply(txInstanceXform(vTxSeed, TX_ROT), vTxUv), 0.0).a;
#endif
  transformed += normalize(objectNormal) * (txH - 0.5) * txDisp;
#endif
}`);let m=f.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D txMapA, txMapB, txMapC, txMapD;
uniform vec2 txRes;
uniform float txTriTile, txSharp, txPomDepth, txNormalScale, txAo, txAoDirect;
uniform vec3 txSpecColor, txGlintK;
uniform vec4 txGlintP;
varying vec2 vTxUv;
varying float vTxSeed;
varying vec3 vTxPos, vTxNrm;
${$s}`).replace("#include <map_fragment>",`
TxSample txs;
vec2 txuv = vec2(0.0);
vec3 txGlintAcc = vec3(0.0);
mat3 txGF = mat3(1.0);     // glint / anisotropy frame (view space), set with the normal
vec2 txGuv = vec2(0.0), txGdx = vec2(0.0), txGdy = vec2(0.0);
{
#ifdef TX_TRIPLANAR
  vec3 txNw = normalize(vTxNrm);
  txs = txTriplanar(txMapA, txMapB, vTxPos, txNw, txTriTile, txSharp);
  txAddC(txs, txTriplanarTex(txMapC, vTxPos, txNw, txTriTile, txSharp));
#else
  txuv = txApply(txInstanceXform(vTxSeed, TX_ROT), vTxUv);
#ifdef TX_POM
  vec3 txN0 = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
  mat3 txF = txCotangentFrame(txN0, -vViewPosition, txuv);
  vec3 txV = normalize(vViewPosition);
  vec3 txVts = vec3(dot(txV, normalize(txF[0])), dot(txV, normalize(txF[1])), dot(txV, txN0));
  txuv = txParallax(txMapB, txuv, txVts, txPomDepth, TX_POM);
#endif
  txs = txSample(txMapA, txMapB, txuv);
  txAddC(txs, texture(txMapC, txuv));
#ifdef TX_HAS_D
  txAddD(txs, texture(txMapD, txuv));
#endif
#endif
  diffuseColor.rgb *= txs.albedo;
#ifdef TX_GREY
  diffuseColor.rgb = vec3(TX_GREY);
#endif
}
#include <map_fragment>`).replace("#include <roughnessmap_fragment>",`float roughnessFactor = roughness * txs.rough;
#ifndef USE_CLEARCOAT
roughnessFactor = mix(roughnessFactor, max(txs.coatRough, 0.06), txs.coat * 0.85);
#endif`).replace("#include <normal_fragment_maps>",`
#ifdef TX_TRIPLANAR
  {
    vec3 txNw = normalize(mix(normalize(vTxNrm), txs.n, txNormalScale));
    normal = normalize((viewMatrix * vec4(txNw, 0.0)).xyz) * (gl_FrontFacing ? 1.0 : -1.0);
    mat3 fw;
    txGuv = txTriplanarDominant(vTxPos, normalize(vTxNrm), txTriTile, fw);
    vec3 T = mat3(viewMatrix) * fw[0];
    T = normalize(T - normal * dot(normal, T));
    txGF = mat3(T, cross(normal, T), normal);
  }
#else
  {
    mat3 tbn0 = txCotangentFrame(normal, -vViewPosition, txuv);
    normal = txPerturb(tbn0, txs.n, txNormalScale);
    vec3 T = normalize(tbn0[0] - normal * dot(normal, tbn0[0]));
    vec3 B = cross(normal, T);
    if (dot(B, tbn0[1]) < 0.0) B = -B;   // keep +v along the texture's +y
    txGF = mat3(T, B, normal);
    txGuv = txuv;
  }
#endif
  txGdx = dFdx(txGuv); txGdy = dFdy(txGuv);`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
{
  vec3 txF0 = vec3(txs.f0) * txSpecColor;
  material.specularColor = txF0;
  material.specularColorBlended = mix(txF0, diffuseColor.rgb, metalnessFactor);
  material.specularF90 = 1.0;
#ifdef USE_CLEARCOAT
  material.clearcoat = clamp(txs.coat, 0.0, 1.0);
  material.clearcoatRoughness = clamp(txs.coatRough, 0.03, 1.0);
#endif
#ifdef USE_SHEEN
  material.sheenColor *= txs.sheen;
#endif
#ifdef USE_ANISOTROPY
  {
    vec2 av = txs.anisoDir;
    material.anisotropy = clamp(txs.aniso * length(anisotropyVector), 0.0, 1.0);
    material.alphaT = mix(pow2(material.roughness), 1.0, pow2(material.anisotropy));
    material.anisotropyT = txGF[0] * av.x + txGF[1] * av.y;
    material.anisotropyB = txGF[1] * av.x - txGF[0] * av.y;
  }
#endif
}`).replace("#include <aomap_fragment>",`
{
  float txA = mix(1.0, txs.ao, txAo);
  reflectedLight.indirectDiffuse *= txA;
  reflectedLight.indirectSpecular *= txA;
  reflectedLight.directDiffuse *= mix(1.0, txA, txAoDirect);
#ifdef TX_GLINT_ONLY
  reflectedLight.directDiffuse = reflectedLight.indirectDiffuse = reflectedLight.indirectSpecular = vec3(0.0);
  reflectedLight.directSpecular = txGlintAcc;
#endif
}
#include <aomap_fragment>`);m=m.replace("#include <lights_fragment_begin>",eo.ShaderChunk.lights_fragment_begin),m=m.replace(/(getDirectionalLightInfo\( directionalLight, directLight \);[\s\S]*?RE_Direct\([^;]*\);)/,`$1
		#ifdef TX_GLINTS
		txGlintAcc += directLight.color * txGlintK.z * txGlint(txMapC, txGuv, txGdx, txGdy, txRes, txGF, directLight.direction, geometryViewDir, txGlintP, txGlintK.x, txGlintK.y);
		#endif`),m=m.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directSpecular += txGlintAcc;`),f.fragmentShader=m},a.customProgramCacheKey=()=>`${u?u.call(a):""}|tx-${s.mapping}-${s.uvMetres||"uv"}`,a.needsUpdate=!0,a.userData.txUniforms=c,a}var Fy,Am=ve(()=>{Jc();Fy=["A","B","C","size","res","heightScale","glint","specularColor"]});import*as Mm from"./vendor/three-0.187.0/three.module.js";async function Gl(a,{quality:e="high",names:t=null,progressive:o=!1,between:s=null}={}){let r=i=>!t||t.includes(i.name)||(i.variants||[]).some(l=>t.includes(l.name)),n=qr.filter(i=>r(i)&&!Ol.has(i.name)&&!th.has(i.name));if(n.length){for(let i of n)th.add(i.name);try{let{stats:i}=await Kp(a,n,{quality:e,progressive:o,between:s,onSet:l=>Ol.set(l.name,l)});Dy=i}finally{for(let i of n)th.delete(i.name)}}return Ol}var Ol,th,Dy,CR,Bl,$r=ve(async()=>{Xp();await Yc();qc();Jc();Am();Kc();Ol=new Map,th=new Set,Dy=null,CR=qr.flatMap(a=>[a.name,...(a.variants||[]).map(e=>e.name)]);Bl=a=>Ol.get(a)||null});import*as Ut from"./vendor/three-0.187.0/three.module.js";function Cm(a,e){let t=new Ut.DataArrayTexture(new Uint8Array(a.flatMap(o=>Hy[o.map])),1,1,a.length);return t.colorSpace=e?Ut.SRGBColorSpace:Ut.NoColorSpace,t.wrapS=t.wrapT=Ut.RepeatWrapping,t.needsUpdate=!0,t}function Vl(a){return`uniform float uTxOn;
`+[...new Set(a.map(t=>{if(!Il[t])throw new Error(`worldTexGLSL: '${t}' is not a world texture array set`);return Il[t].group}))].map(t=>`uniform sampler2DArray ${t.srgb}, ${t.linear};
`).join("")+a.map(t=>{let o=Il[t],s=o.group;return`#define ${t}A ${s.srgb}, ${o.A}.0
`+["B","C","D"].map(r=>`#define ${t}${r} ${s.linear}, ${o[r]}.0
`).join("")+`uniform vec2 ${t}Size, ${t}Res;
uniform float ${t}HScale;
uniform vec3 ${t}Mean, ${t}GlintK;
uniform vec4 ${t}GlintP;`}).join(`
`)}function Lm(a){sh?a():oh.push(a)}function Ny(a,e,t){let o=t.get(e[0].name),[s,r]=o.res,n=o[e[0].map],i=new Ut.DataArrayTexture(null,s,r,e.length);i.colorSpace=n.colorSpace,i.wrapS=n.wrapS,i.wrapT=n.wrapT,i.magFilter=n.magFilter,i.minFilter=n.minFilter,i.anisotropy=n.anisotropy,i.generateMipmaps=!0,i.mipmapsAutoUpdate=!1,i.source.dataReady=!1,i.needsUpdate=!0,a.initTexture(i);let l=Math.floor(Math.log2(Math.max(s,r)))+1,c=new Ut.Box2,h=new Ut.Vector3;return e.forEach(({name:d,map:u},f)=>{let p=t.get(d),m=p[u];if(p.res[0]!==s||p.res[1]!==r||m.colorSpace!==i.colorSpace)throw new Error(`world texture arrays: ${d}.${u} (${p.res.join("x")}, ${m.colorSpace}) does not match its array (${s}x${r}, ${i.colorSpace})`);for(let g=0;g<l;g++)c.min.set(0,0),c.max.set(Math.max(1,s>>g),Math.max(1,r>>g)),a.copyTextureToTexture(m,i,c,h.set(0,0,f),g,g)}),i}function km(a){let e=Object.keys(bs).map(Bl);if(e.some(n=>!n))return!1;let t=new Map(e.map(n=>[n.name,n])),o=a.getRenderTarget(),s=a.getActiveCubeFace(),r=a.getActiveMipmapLevel();for(let n of Ul){for(let[i,l]of[[n.srgb,n.srgbLayers],[n.linear,n.linearLayers]]){let c=It[i].value;It[i].value=Ny(a,l,t),c.dispose()}for(let{name:i}of n.srgbLayers){let l=t.get(i);l.renderTarget.dispose(),l.A=l.B=l.C=l.D=null}}for(a.setRenderTarget(o,s,r),Object.entries(bs).forEach(([n,i])=>{let l=t.get(n);It[`${i}Size`].value.set(l.size[0],l.size[1]),It[`${i}HScale`].value=l.heightScale,It[`${i}Mean`].value.copy(l.mean),l.res&&It[`${i}Res`].value.set(l.res[0],l.res[1]),l.glint&&(It[`${i}GlintP`].value.set(l.glint.facets,l.glint.spread,l.glint.tolerance,0),It[`${i}GlintK`].value.set(l.glint.coverage,l.glint.f0,1))}),It.uTxOn.value=1,sh=!0;oh.length;)oh.shift()();return!0}function ql(a){sh||ah||km(a)||++Wy<Oy||(ah=!0,Gl(a,{names:Object.keys(bs)}).then(()=>{ah=!1,km(a)}).catch(e=>{console.error("world texture bake failed",e)}))}var bs,zy,Hy,Ul,Il,It,oh,sh,Wy,ah,Oy,jr=ve(async()=>{await $r();bs={driftwood:"txWood","driftwood-damp":"txWoodDamp","driftwood-end":"txWoodEnd","redwood-root":"txRoot",post:"txPost",granite:"txGranite","granite-wet":"txGraniteWet",bluff:"txBluff",iceplant:"txIce"},zy=Object.keys(bs).filter(a=>a!=="post"),Hy={A:[255,255,255,255],B:[128,128,255,128],C:[0,26,0,128],D:[255,128,0,0]},Ul=[],Il={};for(let a of zy){let e=qr.find(n=>n.name===a||(n.variants||[]).some(i=>i.name===a));if(!e)throw new Error(`world texture set '${a}' has no definition`);let t=`${e.res[0]}x${e.res[1]}`,o=Ul.find(n=>n.key===t);o||Ul.push(o={key:t,srgb:`txArr${t}Srgb`,linear:`txArr${t}Lin`,srgbLayers:[],linearLayers:[]});let s=(n,i)=>n.push({name:a,map:i})-1,r={group:o,A:s(o.srgbLayers,"A"),B:s(o.linearLayers,"B"),C:s(o.linearLayers,"C")};r.D=e.anisotropy?s(o.linearLayers,"D"):r.C,Il[bs[a]]=r}It={uTxOn:{value:0}};for(let a of Ul)It[a.srgb]={value:Cm(a.srgbLayers,!0)},It[a.linear]={value:Cm(a.linearLayers,!1)};for(let a of Object.values(bs))It[`${a}Res`]={value:new Ut.Vector2(1,1)},It[`${a}GlintP`]={value:new Ut.Vector4(1,.1,.1,0)},It[`${a}GlintK`]={value:new Ut.Vector3(0,.04,1)},It[`${a}Size`]={value:new Ut.Vector2(1,1)},It[`${a}HScale`]={value:0},It[`${a}Mean`]={value:new Ut.Color(.5,.5,.5)};oh=[],sh=!1;Wy=0,ah=!1,Oy=120});import*as ye from"./vendor/three-0.187.0/three.module.js";function Hm(){let a={type:ye.HalfFloatType,format:ye.RGBAFormat,colorSpace:ye.NoColorSpace,minFilter:ye.NearestFilter,magFilter:ye.NearestFilter,generateMipmaps:!1,depthBuffer:!1},e=new ye.WebGLRenderTarget(1,1,{...a,samples:4}),t=new ye.WebGLRenderTarget(1,1,a),o=new ye.WebGLRenderTarget(1,1,a),s={uGrassShadowPass:{value:new ye.Vector4},uGrassEye:{value:new ye.Vector3}},r=new ye.ShaderMaterial({name:"grass-shadow-blur",uniforms:{tSrc:{value:null},uStep:{value:new ye.Vector2},uMpp:{value:1},uPacked:{value:1}},vertexShader:`varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:Iy,depthTest:!1,depthWrite:!1}),n=new oa(r),i=new ye.ShaderMaterial({name:"grass-shadow-pack",glslVersion:ye.GLSL3,uniforms:{tSrc:{value:o.texture},uSize:{value:new ye.Vector2},uBlock:{value:new ye.Vector4}},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D tSrc;
uniform ivec2 uSize;
uniform ivec4 uBlock;
out vec4 oP;
void main() {
  ivec2 b = ivec2(gl_FragCoord.xy) - uBlock.xy;
  vec4 a = texelFetch(tSrc, ivec2(2 * b.x, b.y), 0), c = texelFetch(tSrc, ivec2(min(2 * b.x + 1, uSize.x - 1), b.y), 0);
  oP = vec4(a.r, a.a, c.r, c.a);
}`,depthTest:!1,depthWrite:!1,blending:ye.NoBlending,toneMapped:!1}),l=new ye.Mesh(new ye.BufferGeometry().setAttribute("position",new ye.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3)),i);l.frustumCulled=!1;let c=new ye.OrthographicCamera(-1,1,1,-1,0,1),h=new ye.Scene;h.matrixWorldAutoUpdate=!1;let d=new Map,u=new ye.Vector2,f=new ye.Color,p=new Set;function m(y,C,R="grass-shadow"){return new ye.ShaderMaterial({name:R,uniforms:{...y,uGrassShadowPass:s.uGrassShadowPass,uTime:he.uTime,uSunDir:he.uSunDir,uHeightMap:he.uHeightMap,uHeightBounds:he.uHeightBounds},defines:{GRASS_SHADOW:""},vertexShader:C,fragmentShader:Pm,side:ye.DoubleSide,depthTest:!1,depthWrite:!1,blending:ye.CustomBlending,blendEquation:ye.AddEquation,blendSrc:ye.ZeroFactor,blendDst:ye.OneMinusSrcColorFactor,blendEquationAlpha:ye.MinEquation,blendSrcAlpha:ye.OneFactor,blendDstAlpha:ye.OneFactor})}function g(y,C,R,E,k){r.uniforms.tSrc.value=C.texture,r.uniforms.uStep.value.copy(E),r.uniforms.uPacked.value=k,y.setRenderTarget(R),n.render(y)}let x=new Map,v=(()=>{let y=he.uHeightMap.value,C=he.uHeightBounds.value;if(!y)return()=>0;let{data:R,width:E,height:k}=y.image,B=(W,I)=>ye.DataUtils.fromHalfFloat(R[Math.min(k-1,Math.max(0,I))*E+Math.min(E-1,Math.max(0,W))]);return(W,I)=>{let U=(W-C.x)/(C.z-C.x)*E-.5,G=(I-C.y)/(C.w-C.y)*k-.5,X=Math.floor(U),$=Math.floor(G),V=U-X,Q=G-$;return(B(X,$)*(1-V)+B(X+1,$)*V)*(1-Q)+(B(X,$+1)*(1-V)+B(X+1,$+1)*V)*Q}}),w=new ye.Sphere;function S(y,{range:C=Gy,maxAlong:R=40}={}){let E=v();y.updateMatrixWorld(!0);let k=y.geometry;if(y.isInstancedMesh){let I=new Float32Array(y.count),U=new ye.Matrix4,G=new ye.Vector3;for(let X=0;X<y.count;X++)y.getMatrixAt(X,U),G.setFromMatrixPosition(U).applyMatrix4(y.matrixWorld),I[X]=Fe(G.x,G.z)-E(G.x,G.z);k.setAttribute("aContactAnchor",new ye.InstancedBufferAttribute(I,1))}else{let I=k.attributes.position,U=new Float32Array(I.count),G=new ye.Vector3;for(let X=0;X<I.count;X++)G.fromBufferAttribute(I,X).applyMatrix4(y.matrixWorld),U[X]=Fe(G.x,G.z)-E(G.x,G.z);k.setAttribute("aContactAnchor",new ye.BufferAttribute(U,1))}let B=new ye.ShaderMaterial({name:"contact-shadow",uniforms:{uContact:{value:new ye.Vector4(C?C[0]:0,C?C[1]:0,R,0)},uGrassEye:s.uGrassEye,uSunDir:he.uSunDir,uHeightMap:he.uHeightMap,uHeightBounds:he.uHeightBounds},vertexShader:By,fragmentShader:Pm,side:ye.DoubleSide,depthTest:!1,depthWrite:!1,blending:ye.CustomBlending,blendEquation:ye.AddEquation,blendSrc:ye.ZeroFactor,blendDst:ye.OneMinusSrcColorFactor,blendEquationAlpha:ye.MinEquation,blendSrcAlpha:ye.OneFactor,blendDstAlpha:ye.OneFactor}),W;y.isInstancedMesh?(W=new ye.InstancedMesh(k,B,y.count),W.instanceMatrix=y.instanceMatrix):W=new ye.Mesh(k,B),W.matrixAutoUpdate=!1,W.matrixWorld.copy(y.matrixWorld),W.frustumCulled=!1,W.name=`${y.name}-shadow`,h.add(W),C||(y.castShadow=!1),k.boundingSphere||k.computeBoundingSphere(),x.set(y,{proxy:W,range:C})}let b=new ye.Vector2;return{target:o,makeMaterial:m,addContact:S,range:nh,render(y,C,R){y.getDrawingBufferSize(u);let E=Math.max(1,Math.ceil(u.x/2)),k=Math.max(1,Math.ceil(u.y/2));if(e.width!==E||e.height!==k)for(let $ of[e,t,o])$.setSize(E,k);let B=2*Math.tan(C.fov*Math.PI/360)/k;s.uGrassShadowPass.value.x=B,s.uGrassEye.value.copy(C.position);for(let[$,V]of x){let Q=$.visible&&(!$.parent||$.parent.visible);Q&&V.range&&(w.copy($.isInstancedMesh&&$.boundingSphere?$.boundingSphere:$.geometry.boundingSphere).applyMatrix4($.matrixWorld),Q=w.distanceToPoint(C.position)<V.range[1]),V.proxy.visible=Q,$.isInstancedMesh&&(V.proxy.count=$.count)}r.uniforms.uMpp.value=B;let W=Math.max(.02,he.uSunDir.value.y)/Math.max(.05,Math.hypot(he.uSunDir.value.x,he.uSunDir.value.z));to.uGrassShadowFar.value.x=1-.14*Math.min(1.5,Math.max(.25,.09/W));let I=new Set;for(let $ of R){let V=d.get($);V||(V=new ye.InstancedMesh($.geometry,$.material.userData.shadow,$.count),V.instanceMatrix=$.instanceMatrix,V.matrixAutoUpdate=!1,V.boundingSphere=$.boundingSphere.clone(),V.boundingSphere.radius+=$l,d.set($,V),h.add(V)),V.count=$.count,I.add($)}for(let $ of p)I.has($)||(h.remove(d.get($)),d.delete($));p=I;let U=y.getRenderTarget(),G=y.getClearAlpha();y.getClearColor(f),y.setRenderTarget(e),y.setClearColor(16777215,1),y.clear(!0,!1,!1),y.render(h,C),g(y,e,t,b.set(1/E,0),1),g(y,t,o,b.set(0,1/k),0);let X=Bt.block("grass-shadow",Math.ceil(E/2),k);i.uniforms.uSize.value.set(E,k),i.uniforms.uBlock.value.copy(X),Bt.draw(y,l,c,X),y.setRenderTarget(U),y.setClearColor(f,G),to.uGrassShadow.value.set(X.x,X.y,E,k),to.uGrassShadowView.value.set(1/u.x,1/u.y,1,4)},enable(y){to.uGrassShadowView.value.z=y?1:0}}}var nh,Jn,$l,Zn,rh,Fm,jl,Gy,to,ys,Dm,zm,By,Pm,Iy,Kr=ve(()=>{go();Lt();Bs();_t();po();nh=[26,38],Jn=2e3,$l=16,Zn=256,rh=6,Fm=[40,52],jl=`gPCSSWeight = smoothstep(${Fm[0].toFixed(1)}, ${Fm[1].toFixed(1)}, vViewPosition.z);`,Gy=[44,56],to={uGrassShadow:{value:new ye.Vector4(0,0,1,1)},uDataAtlas:Bt.uniform,uGrassShadowView:{value:new ye.Vector4(1,1,0,4)},uGrassShadowFar:{value:new ye.Vector4(1,nh[0]-4,nh[1],0)}},ys=ds+`
#ifndef BEACH_GRASS_SHADOW_READ
#define BEACH_GRASS_SHADOW_READ
uniform ivec4 uGrassShadow;
uniform vec4 uGrassShadowView;
uniform vec4 uGrassShadowFar;
// Sun transmittance through the grass shadows at this pixel, for a surface
// at view depth 'depth' (m) under a grass canopy of the given amount (0..1).
// Bilinear over the half-resolution target, each texel counted only where
// its nearest shadow lies on this surface; easing to the canopy's mean
// shading where the casters end.
// The blurred target's red and alpha at texel ij, clamped to its edge.
vec2 grassShadowTexel(ivec2 ij) {
  ij = clamp(ij, ivec2(0), uGrassShadow.zw - 1);
  vec4 t = texelFetch(uDataAtlas, uGrassShadow.xy + ivec2(ij.x >> 1, ij.y), 0);
  return (ij.x & 1) == 0 ? t.xy : t.zw;
}
float grassShadowAt(float depth, float canopy) {
  if (uGrassShadowView.z < 0.5) return 1.0;
  vec2 size = vec2(uGrassShadow.zw);
  vec2 p = gl_FragCoord.xy * uGrassShadowView.xy * size - 0.5;
  vec2 f = fract(p), b = floor(p) + 0.5;
  // (Loose enough for the blur, which spreads a shadow's depth a few pixels
  // over ground whose depth changes fast at a grazing view.)
  float tolF = 0.2 + 0.02 * depth, tolB = 0.4 + 0.04 * depth;
  float sum = 0.0;
  for (int k = 0; k < int(uGrassShadowView.w); k++) {
    vec2 o = vec2(float(k & 1), float(k >> 1));
    vec2 s = grassShadowTexel(ivec2(floor(b + o)));   // (red, alpha)
    float w = mix(1.0 - f.x, f.x, o.x) * mix(1.0 - f.y, f.y, o.y);
    float sd = s.y * ${Jn.toFixed(1)};
    float off = s.y < 0.999 ? max(smoothstep(tolF, 2.0 * tolF, sd - depth), smoothstep(tolB, 2.0 * tolB, depth - sd)) : 1.0;
    sum += w * mix(s.x, 1.0, off);
  }
  // Beyond the blades' casting range, a grass canopy takes their mean shade.
  float far = mix(1.0, uGrassShadowFar.x, canopy * smoothstep(uGrassShadowFar.y, uGrassShadowFar.z, depth));
  return max(sum, 0.15) * far;
}
#endif
`,Dm=Ia,zm=`
{
  // Where the sun ray through the vertex meets the ground: first the plane
  // through the clump's root with its slope, then two Newton steps on the
  // terrain heightmap (held to the root's exact height), so shadows bend
  // over hollows and rises instead of running into them.
  vec3 L = normalize(uSunDir);
  vec3 g0 = origin + vec3(0.0, 0.02, 0.0);
  vec3 P = vGrassWPos;
  float above = (P.y - g0.y) - aInst.x * (P.x - g0.x) - aInst.y * (P.z - g0.z);
  float rate = L.y - aInst.x * L.x - aInst.y * L.z;
  float along = clamp(above / max(rate, 0.01), 0.0, ${$l.toFixed(1)});
  float dh = g0.y - terrainHeightAt(g0.xz);
  for (int i = 0; i < 2; i++) {
    vec2 q = P.xz - L.xz * along;
    float f = P.y - L.y * along - terrainHeightAt(q) - dh;
    vec2 e = vec2(0.5, 0.0);
    vec2 grad = vec2(terrainHeightAt(q + e.xy) - terrainHeightAt(q - e.xy), terrainHeightAt(q + e.yx) - terrainHeightAt(q - e.yx));
    float df = -L.y + dot(grad, L.xz);
    along = clamp(along - f / min(df, -0.01), 0.0, ${$l.toFixed(1)});
  }
  vec3 Pg = P - L * along;
  Pg.y = max(Pg.y, terrainHeightAt(Pg.xz) + dh);
  // At least ~1.8 target pixels wide at its base, the opacity cut to match,
  // and tapering with the blade (to nothing at its tip): a thin shadow fades
  // rather than breaking up and crawling.
  vec4 vp = viewMatrix * vec4(Pg, 1.0);
  float depth = -vp.z;
  float sx = widen * length(im[0]);
  float realHalf = aBlade.w * sx;
  float wantHalf = max(realHalf, 0.9 * depth * uGrassShadowPass.x);
  if (aSide.z >= 0.0) Pg += normalize(im * vec3(aSide.x, 0.0, aSide.y) + vec3(1e-6, 0.0, 0.0)) * (wantHalf - realHalf) * aSide.z / max(aBlade.w, 1e-6);
  // Solids (aBlade.w 0: scrub mounds) cast whole. Long grazing shadows (the
  // ground nearly along the ray) fade out.
  float coverage = aBlade.w > 0.0 ? realHalf / wantHalf : 1.0;
  vShadowOp = coverage * fade * lodW * (1.0 - smoothstep(uGrassCast.x, uGrassCast.y, dist)) * (1.0 - smoothstep(11.0, ${$l.toFixed(1)}, along));
  vShadowDepth = depth;
  vShadowAlong = along;
  gl_Position = projectionMatrix * viewMatrix * vec4(Pg, 1.0);
}
`,By=`
uniform vec3 uSunDir;
uniform vec3 uGrassEye;
uniform vec4 uContact;           // fade start, end (m from the camera; 0: never), longest shadow (m)
attribute float aContactAnchor;  // exact ground height minus the heightmap's, where it stands
varying float vShadowOp;
varying float vShadowDepth;
varying float vShadowAlong;
${Ia}
void main() {
  vec4 lp = vec4(position, 1.0);
#ifdef USE_INSTANCING
  lp = instanceMatrix * lp;
#endif
  vec3 P = (modelMatrix * lp).xyz;
  vec3 L = normalize(uSunDir);
  float dh = aContactAnchor;
  // Height of the ray above the ground, stepped out (the gap closes at
  // about L.y per metre on level ground), then secant steps to the crossing.
  float t = 0.0, f = P.y - terrainHeightAt(P.xz) - dh;
  float tPrev = 0.0, fPrev = f;
  bool hit = f <= 0.0;
  for (int i = 0; i < 28; i++) {
    if (hit || t >= uContact.z) break;
    tPrev = t; fPrev = f;
    t = min(uContact.z, t + max(0.12, f / max(L.y, 0.02) * 0.6));
    vec3 Q = P - L * t;
    f = Q.y - terrainHeightAt(Q.xz) - dh;
    hit = f <= 0.0;
  }
  if (hit && t > 0.0) {
    float a = tPrev, b = t, fa = fPrev, fb = f;
    for (int k = 0; k < 4; k++) {
      float m = a + (b - a) * fa / max(fa - fb, 1e-5);
      vec3 Q = P - L * m;
      float fm = Q.y - terrainHeightAt(Q.xz) - dh;
      if (fm > 0.0) { a = m; fa = fm; } else { b = m; fb = fm; }
    }
    t = a + (b - a) * fa / max(fa - fb, 1e-5);
  }
  vec3 Pg = P - L * t;
  vec4 vp = viewMatrix * vec4(Pg, 1.0);
  float dist = length(P - uGrassEye);
  vShadowOp = (hit ? 1.0 : 0.0) * step(0.0, L.y)
    * (uContact.y > 0.0 ? 1.0 - smoothstep(uContact.x, uContact.y, dist) : 1.0)
    * (1.0 - smoothstep(0.85 * uContact.z, uContact.z, t));
  vShadowDepth = -vp.z;
  vShadowAlong = t;
  gl_Position = projectionMatrix * vp;
}
`,Pm=`
varying float vShadowOp;
varying float vShadowDepth;
varying float vShadowAlong;
void main() {
  // A faded-out shadow leaves no depth either.
  if (vShadowOp < 0.004) discard;
  float op = min(vShadowOp, 1.0);
  gl_FragColor = vec4(op, op * vShadowAlong / ${Zn.toFixed(1)}, 1.0, clamp(vShadowDepth / ${Jn.toFixed(1)}, 0.0, 0.998));
}
`,Iy=`
precision highp float;
uniform sampler2D tSrc;
uniform vec2 uStep;          // one texel along the blur direction, in uv
uniform float uMpp;          // metres per texel per metre of depth
uniform float uPacked;       // 1: green holds prod(1 - op * d / ALONG_ENC)
varying vec2 vUv;
// Whether a texel holds a shadow, and its depth (m). Out of the multisampled
// pass, blue is the uncovered fraction and alpha the resolved mix of the
// nearest depth with the clear value, so a stroke's edge texels are undone.
bool shadowDepth(vec4 s, out float depth) {
  if (uPacked > 0.5) {
    float cov = 1.0 - s.b;
    depth = cov > 0.02 ? (s.a - (1.0 - cov)) / cov * ${Jn.toFixed(1)} : 0.0;
    return cov > 0.02;
  }
  depth = s.a * ${Jn.toFixed(1)};
  return s.a < 0.999;
}
float along(vec4 s) {
  // (A faint shadow's ratio is ill-conditioned: ease it to a typical 3 m.)
  float d = 1.0 - s.r;
  float a = uPacked > 0.5 ? (1.0 - s.g) / max(d, 1e-3) * ${Zn.toFixed(1)} : s.g * ${Zn.toFixed(1)};
  return mix(3.0, clamp(a, 0.0, ${Zn.toFixed(1)}), smoothstep(0.02, 0.1, d));
}
void main() {
  vec4 c = texture(tSrc, vUv);
  float cDepth;
  bool cIn = shadowDepth(c, cDepth);
  float dark = 0.0, wSum = 0.0, sAlong = 0.0, sDepth = 0.0;
  for (int i = -${rh}; i <= ${rh}; i++) {
    vec4 s = texture(tSrc, vUv + uStep * float(i));
    float d = 1.0 - s.r, depth;
    if (!shadowDepth(s, depth) || d <= 0.0) continue;
    // Not across a depth step (blade against hill), but along the ground,
    // whose depth changes fast from pixel to pixel at a grazing view.
    if (cIn && abs(depth - cDepth) > 0.5 + 0.12 * cDepth) continue;
    // The penumbra of the sun's disc, 0.93 cm wide per metre of d (a
    // Gaussian of a quarter of that, plus a touch), in texels.
    float a = along(s);
    float sigma = clamp((0.0023 * a + 0.002) / (depth * uMpp), 0.35, ${(rh/2).toFixed(1)});
    float x = float(i);
    float g = exp(-x * x / (2.0 * sigma * sigma)) / max(1.0, 2.5066 * sigma);
    dark += d * g;
    sAlong += d * g * a; sDepth += d * g * depth; wSum += d * g;
  }
  // Distance down the ray and depth: the means of what spread here.
  gl_FragColor = wSum > 1e-4 ? vec4(1.0 - min(dark, 0.95), sAlong / wSum / ${Zn.toFixed(1)}, 0.0, min(sDepth / wSum / ${Jn.toFixed(1)}, 0.998)) : vec4(1.0);
}
`});function Uy(a,e){let t=Ge(a*.9+5.3,e*.9+5.3),o=Ge(a*.9+1.7,e*.9+1.7);return ta(a+.8*(t-.5),e+.8*(o-.5),3)}function $y(a,e,t){if(t.headland>.2||t.rock>.05||t.canyon>.55)return[0,0];let o=t.n-t.crestN,s=qy(e,o);if(s<=0)return[1,0];let r=s*Vy(a,e);return[1-r,r]}function jy(a,e,t,o,s){let r=1/Math.sqrt(1+o*o+s*s);if(r<.74)return null;let n=Math.abs(t.roadDist),i=1-Ta(5,6.5,n)*(1-Ta(16,24,n))*Ta(.95,.8,r);if(i<.05)return null;let l=ei(s*1.5),c=ei((-s*.7+o*.5)*1.5),h=ei(.08+.6*(ta(a/380,e/380,3)-.5)*2+.18*c-.3*l-.5*t.canyon),d=ta(a/41,e/41,3),u=Ta(.45,.8,h),f=Ge(a/60,e/60),p=.98+.12*(Ge(a/9,e/9)-.5),m=k=>{let B=Ao.GRASS_G1[k]+(Ao.GRASS_G2[k]-Ao.GRASS_G1[k])*d,W=Ao.GRASS_GOLD[k]+(Ao.GRASS_TAN[k]-Ao.GRASS_GOLD[k])*f;return(B+(W-B)*u)*p},g=1-Ta(60,260,t.y),x=.55*ta(a/45+5,e/45+5,4)+.5*t.canyon+.22*l-.18*c+.12*g+.25*(ta(a/11+3,e/11+3,2)-.5)*g+ih*Ta(8,30,t.roadDist),v=Ta(.5,.6,x);i*=1-.75*v;let w=m("r"),S=m("g"),b=m("b");w+=(Ao.SCRUB.r*.9-w)*v*.6,S+=(Ao.SCRUB.g*.9-S)*v*.6,b+=(Ao.SCRUB.b*.9-b)*v*.6;let y=t.n-t.crestN,C=t.roadDist<-6?Ta(2,6,y):0,R=ei(1.6*t.canyon+.7*C+.2*l-.25*c+.35*(ta(a/25+9,e/25,2)-.5)),E=1-Ta(1,18,y);return{weight:i,dryness:h,moisture:R,exposure:E,scrub:v,r:w,g:S,b}}var Ao,ih,ei,Ta,Vy,qy,Nm,Kl,lh=ve(()=>{Qt();_t();sa();Ao={};for(let a of["GRASS_G1","GRASS_G2","GRASS_GOLD","GRASS_TAN","SCRUB"])Ao[a]=Wr(a);ih=.3,ei=a=>a<0?0:a>1?1:a,Ta=(a,e,t)=>{let o=ei((t-a)/(e-a));return o*o*(3-2*o)};Vy=(a,e)=>Ta(.38,.52,Uy(a/5+2,e/5+2)),qy=(a,e)=>1-Ta(1,6+4*Ge(a/12,2),e);Nm=["y","nCrest","road","cover","ice","weight","dryness","moisture","exposure","scrub","r","g","b","straw","hx","hz"],Kl=class{constructor(e,t,o,s){this.x0=e,this.z0=t,this.n=s,this.res=o/s;let r=s+1,n=r*r;for(let l of Nm)this[l]=new Float32Array(n);let i={};for(let l=0;l<r;l++)for(let c=0;c<r;c++){let h=e+c*this.res,d=t+l*this.res,u=l*r+c;Pt(h,d,i),this.y[u]=i.y,this.nCrest[u]=i.n-i.crestN,this.road[u]=i.roadDist,[this.cover[u],this.ice[u]]=$y(h,d,i),this.straw[u]=ta(h/14+4,d/14,2)}for(let l=0;l<r;l++)for(let c=0;c<r;c++){let h=l*r+c,d=Math.max(0,c-1),u=Math.min(s,c+1),f=Math.max(0,l-1),p=Math.min(s,l+1),m=(this.y[l*r+u]-this.y[l*r+d])/((u-d)*this.res),g=(this.y[p*r+c]-this.y[f*r+c])/((p-f)*this.res);this.hx[h]=m,this.hz[h]=g;let x=e+c*this.res,v=t+l*this.res;Pt(x,v,i);let w=jy(x,v,i,m,g);w&&(this.weight[h]=w.weight,this.dryness[h]=w.dryness,this.moisture[h]=w.moisture,this.exposure[h]=w.exposure,this.scrub[h]=w.scrub,this.r[h]=w.r,this.g[h]=w.g,this.b[h]=w.b)}}sample(e,t,o){let s=this.n+1,r=Math.min(this.n-1e-6,Math.max(0,(e-this.x0)/this.res)),n=Math.min(this.n-1e-6,Math.max(0,(t-this.z0)/this.res)),i=r|0,l=n|0,c=r-i,h=n-l,d=l*s+i,u=(1-c)*(1-h),f=c*(1-h),p=(1-c)*h,m=c*h;for(let g of Nm){let x=this[g];o[g]=x[d]*u+x[d+1]*f+x[d+s]*p+x[d+s+1]*m}return o}}});import*as Om from"./vendor/three-0.187.0/three.module.js";function Gm(){let a=new Om.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});return a.name="terrain",a.userData.debug={value:0},a.onBeforeCompile=e=>{Object.assign(e.uniforms,Ht,Ua(),jn,pt,qs,It,to,{uTime:he.uTime,uTerrainDebug:a.userData.debug}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${Ky}`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${Xy}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${Yy}`).replace("#include <color_fragment>",`#include <color_fragment>
terrainSurface();
diffuseColor.rgb = gAlbedo;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gRough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(gNrmW, 0.0)).xyz);").replace("#include <lights_fragment_begin>",`${jl}
${qa("gSunVis","gDirN")}`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
${a.userData.debug.value?Qy:""}`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
${yl("gF0")}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
${Sl("gMirrorW","vWPos","gNrmW")}`).replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= gSkyVis;
reflectedLight.indirectSpecular *= mix(gSkyVis, 1.0, gMirrorW);`).replace("#include <opaque_fragment>",El),Fa(e)},a.customProgramCacheKey=()=>`beach-terrain-v7${a.userData.debug.value?"-debug":""}`,a}var Wm,Ky,Xy,Yy,Qy,Bm=ve(async()=>{Lt();_o();qo();Ko();sa();_t();ml();gl();jo();Tl();Io();_l();Vr();await $r();await jr();Kr();lh();Wm={tone:.82,shade:.8},Ky=`
attribute vec4 aGeo0;
attribute vec4 aGeo1;
attribute float aShoreT;
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vGeo0;
varying vec4 vGeo1;
varying float vShoreT;
`,Xy=`
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vWNrm = normalize(mat3(modelMatrix) * objectNormal);
vGeo0 = aGeo0;
vGeo1 = aGeo1;
vShoreT = aShoreT;
`,Yy=`
${gt}
uniform int uTerrainDebug;
${Or}
${vl}
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vGeo0;
varying vec4 vGeo1;
varying float vShoreT;
${Dt}
${Va}
${ys}
${$s}
${Hl}
${Vl(["txGranite","txGraniteWet","txBluff","txIce"])}
${qn}
${Us}
${Vs}

float tSat(float x) { return clamp(x, 0.0, 1.0); }
// 1 while a feature of size 'scale' (m) spans several pixels, 0 once it is
// smaller than a pixel: fades detail out instead of letting it alias.
float tLod(float foot, float scale) { return 1.0 - smoothstep(0.3, 1.2, foot / scale); }
// Antialiased band lo..hi of a coordinate x with screen derivative w.
float tBand(float x, float lo, float hi, float w) {
  return tSat((x - lo) / w + 0.5) * tSat((hi - x) / w + 0.5);
}

// Bump the normal by a scalar height field h (m) using screen derivatives.
vec3 tBump(vec3 pos, vec3 nrm, float h) {
  vec3 sx = dFdx(pos), sy = dFdy(pos);
  vec3 r1 = cross(sy, nrm), r2 = cross(nrm, sx);
  float det = dot(sx, r1);
  vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  vec3 nn = abs(det) * nrm - grad;
  float l = length(nn);
  return l > 1e-12 ? nn / l : nrm;
}


// Domain-warped fractal noise: rounded, organic patches with no trace of the
// value-noise lattice (which shows as soft squares when magnified).
float tWarped(vec2 p) {
  p += 0.8 * (vec2(vnoise2(p * 0.9 + 5.3), vnoise2(p * 0.9 + 1.7)) - 0.5);
  return fbm2(p, 3);
}

// Value noise on rotated axes: hides the lattice cheaply for low-contrast tones.
float tRotNoise(vec2 p) { return vnoise2(mat2(0.8, -0.6, 0.6, 0.8) * p); }

// Ice-plant mat mask (bluff edge band) from tWarped(xz / 5 + 2); grass.js
// mirrors this exactly.
float tIcePatch(float warped) { return smoothstep(0.38, 0.52, warped); }

// The zones' fractal noise. The driver inlines every call site in full
// before it optimises, and the program link (a stall on the GPU thread)
// grows faster than the code, so these come from one fbm call site each, in
// a loop over a table:
//   fb[k]  = fbm2(P.xz / T_FB[k].x + T_FB[k].yz, int(T_FB[k].w))
//   fb3[k] = fbm3(P * T_FB3[k].xyz + T_FB3[k].w, T_FB3_OCT[k])
const int FB_ROCK = 0, FB_FACE = 1, FB_DRY = 2, FB_GRASS = 3, FB_SCRUB = 4, FB_SCRUB_FINE = 5,
  FB_SAGE = 6, FB_CUT = 7, FB_CUT_ICE = 8, FB_DIRT = 9, FB_ASPHALT = 10,
  FB_MND_TONE = 11, FB_MND_BROWN = 12, FB_MND_DRY = 13, FB_MND_CROWN = 14, FB_MND_GROUP = 15, FB_MND_GROUP2 = 16, T_NFB = 17;
const vec4 T_FB[T_NFB] = vec4[T_NFB](
  vec4(28.0, 0.0, 0.0, 3.0),     // FB_ROCK: rock patches on steep ground
  vec4(3.0, 7.0, 7.0, 3.0),      // FB_FACE: ice plant on the bluff face
  vec4(380.0, 0.0, 0.0, 3.0),    // FB_DRY: dry and green hillsides
  vec4(41.0, 0.0, 0.0, 3.0),     // FB_GRASS: grass tone
  vec4(45.0, 5.0, 5.0, 4.0),     // FB_SCRUB: coyote brush
  vec4(11.0, 3.0, 3.0, 2.0),     // FB_SCRUB_FINE
  vec4(18.0, 13.0, 13.0, 3.0),   // FB_SAGE
  vec4(6.0, 0.0, 0.0, 3.0),      // FB_CUT: road cut regolith and rock
  vec4(4.0, 0.0, 0.0, 3.0),      // FB_CUT_ICE: ice plant on the cut and fill
  vec4(0.8, 0.0, 0.0, 3.0),      // FB_DIRT: shoulder gravel
  vec4(0.6, 0.0, 0.0, 3.0),      // FB_ASPHALT
  // The scrub mounds' aggregate (single octaves):
  vec4(3.1, 7.0, 7.0, 1.0),      // FB_MND_TONE: per-mound tone
  vec4(8.0, 3.0, 3.0, 1.0),      // FB_MND_BROWN: brown patches
  vec4(23.0, 9.0, 9.0, 1.0),     // FB_MND_DRY: dry gold patches
  vec4(1.4, 5.0, 5.0, 1.0),      // FB_MND_CROWN: crowns, with tRotNoise(xz / 2.2)
  vec4(9.0, 13.0, 13.0, 1.0),    // FB_MND_GROUP: groups of mounds
  vec4(4.3, 2.0, 2.0, 1.0));     // FB_MND_GROUP2
// Bluff (always) and granodiorite (only where there is rock).
const int FB3_TONE = 0, FB3_COBBLE = 1, FB3_BIG = 2, FB3_MED = 3, FB3_LICHEN_O = 4, FB3_LICHEN_B = 5, T_NFB3 = 6;
const vec4 T_FB3[T_NFB3] = vec4[T_NFB3](
  vec4(0.2, 0.5, 0.2, 0.0), vec4(6.0, 6.0, 6.0, 0.0),
  vec4(0.045, 0.045, 0.045, 0.0), vec4(0.33, 0.33, 0.33, 0.0), vec4(0.8, 0.8, 0.8, 2.0), vec4(0.7, 0.7, 0.7, 7.0));
const int T_FB3_OCT[T_NFB3] = int[T_NFB3](3, 2, 3, 4, 3, 3);

// Worley cell in an anisotropic, rotated frame: x = distance to the nearest
// feature, yz = offset to it, w = its random id.
vec4 tCell(vec2 p) {
  vec2 i = floor(p), f = p - i;
  vec4 best = vec4(8.0, 0.0, 0.0, 0.0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec2 c = ivec2(i) + ivec2(x, y);
    vec2 o = vec2(hash2i(c), hash3i(ivec3(c, 7)));
    vec2 r = vec2(x, y) + o - f;
    float d = dot(r, r);
    if (d < best.x) best = vec4(d, r, hash3i(ivec3(c, 13)));
  }
  best.x = sqrt(best.x);
  return best;
}

// Ice plant (Carpobrotus) up close: a jumble of fleshy finger leaves 5-9 cm
// long, green with reddened tips, in two overlapping layers at different
// angles, warped so they wander. Returns (leaf body 0..1, tip redness, leaf height m, gap shade).
vec4 tIceLeaves(vec2 xz) {
  vec4 outv = vec4(0.0, 0.0, 0.0, 1.0);
  float gap = 1.0;
  for (int l = 0; l < 2; l++) {
    float fl = float(l);
    // Fixed direction per layer (a rotation that varied with position would
    // spin the far-from-origin coordinates into noise); a few-centimetre
    // warp makes the leaves wander.
    float ang = 0.7 + 2.0 * fl;
    float ca = cos(ang), sa = sin(ang);
    vec2 q = mat2(ca, -sa, sa, ca) * xz + 0.05 * (vec2(vnoise2(xz * 9.0 + fl * 7.0), vnoise2(xz * 9.0 + 3.3)) - 0.5);
    vec4 c = tCell(q * vec2(1.0 / 0.075, 1.0 / 0.024) + fl * 31.0);
    float body = 1.0 - smoothstep(0.22, 0.52, c.x);
    gap = min(gap, smoothstep(0.35, 0.75, c.x));
    if (body > outv.x) outv = vec4(body, smoothstep(-0.1, 0.45, -c.y) * step(0.45, c.w), 0.0006 * body, 0.0);
  }
  outv.w = gap;
  return outv;
}

// Wind-shorn fescue and seedling sod up close: fine tufts streaked downwind,
// with dark gaps between them, each octave faded by its own scale. Returns
// (tone multiplier averaging 1, height m).
vec2 tSod(vec2 xz, float foot) {
  vec2 q = mat2(0.94, 0.34, -0.34, 0.94) * xz;
  float la = tLod(foot, 0.06), lb = tLod(foot, 0.025);
  float a = mix(0.5, vnoise2(q * vec2(55.0, 14.0)), la);
  float b = lb > 0.0 ? mix(0.5, vnoise2(q * vec2(120.0, 30.0) + 3.0), lb) : 0.5;
  float tuft = 0.6 * a + 0.4 * b;
  // Tone averages 1, so the sod fades into the plain grass colour.
  // Very little relief: at a 5 degree sun even a millimetre of bump on
  // centimetre tufts tilts the normal enough to glitter.
  return vec2(1.0 + 0.5 * (tuft - 0.5), 0.0003 * a);
}

// The ground's normal from the heightmap, smooth (C1) across texels: the
// gradient of its cubic B-spline over the 4x4 texels around xz. Where the
// polar mesh is coarse (long thin triangles far from its centre) its vertex
// normals show facet lines under a raking sun; this does not.
vec3 terrainSmoothNormal(vec2 xz) {
  ivec2 ts = textureSize(uHeightMap, 0);
  vec2 cell = (uHeightBounds.zw - uHeightBounds.xy) / vec2(ts);
  vec2 p = (xz - uHeightBounds.xy) / cell - 0.5;
  vec2 fl = floor(p), f = p - fl;
  vec2 g = 1.0 - f;
  vec4 wx = vec4(g.x * g.x * g.x, 3.0 * f.x * f.x * f.x - 6.0 * f.x * f.x + 4.0, -3.0 * f.x * f.x * f.x + 3.0 * f.x * f.x + 3.0 * f.x + 1.0, f.x * f.x * f.x) / 6.0;
  vec4 wz = vec4(g.y * g.y * g.y, 3.0 * f.y * f.y * f.y - 6.0 * f.y * f.y + 4.0, -3.0 * f.y * f.y * f.y + 3.0 * f.y * f.y + 3.0 * f.y + 1.0, f.y * f.y * f.y) / 6.0;
  vec4 dx = vec4(-g.x * g.x, 3.0 * f.x * f.x - 4.0 * f.x, -3.0 * f.x * f.x + 2.0 * f.x + 1.0, f.x * f.x) * 0.5;
  vec4 dz = vec4(-g.y * g.y, 3.0 * f.y * f.y - 4.0 * f.y, -3.0 * f.y * f.y + 2.0 * f.y + 1.0, f.y * f.y) * 0.5;
  vec2 grad = vec2(0.0);
  ivec2 i0 = ivec2(fl) - 1;
  for (int k = 0; k < 16; k++) {
    int a = k & 3, b = k >> 2;
    float h = texelFetch(uHeightMap, clamp(i0 + ivec2(a, b), ivec2(0), ts - 1), 0).r;
    grad += vec2(dx[a] * wz[b], wx[a] * dz[b]) * h;
  }
  grad /= cell;
  return normalize(vec3(-grad.x, 1.0, -grad.y));
}

vec3 gAlbedo; float gRough; vec3 gNrmW; float gSunVis; float gSkyVis; vec3 gDirN;
float gMirrorW; float gF0;   // weight of the planar mirror in the specular; Fresnel F0

void terrainSurface() {
  vec3 P = vWPos;
  vec3 Ng = normalize(vWNrm);
  // Past ~120 m from the mesh's centre its rings are further apart than the
  // heightmap's texels (radial spacing ~2% of the radius): take the smooth
  // heightmap normal there.
  float wSmooth = smoothstep(2.5, 6.0, 0.02 * length(P.xz - vec2(${Ke.x.toFixed(2)}, ${Ke.z.toFixed(2)})));
  if (wSmooth > 0.0) Ng = normalize(mix(Ng, terrainSmoothNormal(P.xz), wSmooth));
  float foot = max(length(fwidth(P)), 1e-4);
  float nToe = vGeo0.x, nCrest = vGeo0.y, roadD = vGeo0.z, nShore = vGeo0.w;
  float headland = vGeo1.x, rockW = vGeo1.y, canyon = vGeo1.z, bluffH = vGeo1.w;
  float up = Ng.y;
  // World-space normal offset from the baked texture sets (added after the
  // procedural bump), and their ambient occlusion.
  vec3 txOff = vec3(0.0); float txAO = 1.0;
  // The displaced near-field sand patch (sandPatch.js) draws the sand here.
  if (sandPatchOwns(P, nToe, headland, rockW)) discard;
  vec2 sdDx = dFdx(P.xz), sdDy = dFdy(P.xz);
  gMirrorW = 0.0; gF0 = 0.04;
  float fb[T_NFB];
  for (int k = 0; k < T_NFB; k++) fb[k] = fbm2(P.xz / T_FB[k].x + T_FB[k].yz, int(T_FB[k].w));

  // ---- zone weights ----
  // Headland ground above the splash zone is land, whatever the shore
  // coordinates say.
  float wHead = smoothstep(0.3, 0.6, headland) * smoothstep(0.5, 2.0, P.y);
  float wBeach = (1.0 - smoothstep(-0.25, 0.35, nToe)) * (1.0 - wHead);
  float wFace = (1.0 - wBeach) * (1.0 - smoothstep(-0.4, 0.5, nCrest)) * (1.0 - wHead);
  float wLand = 1.0 - wBeach - wFace;
  float ad = abs(roadD);
  float wRoad = wLand * (1.0 - smoothstep(3.95, 4.15, ad));
  float wShoulder = wLand * smoothstep(3.9, 4.2, ad) * (1.0 - smoothstep(5.0, 6.2 + 1.5 * vnoise2(P.xz / 3.0), ad));

  // Rock: headlands and stacks on steep ground, steep hill outcrops, and the
  // tall southern bluff, which is granitic rather than terrace deposits.
  float steep = smoothstep(0.82, 0.62, up);
  float rockPatch = smoothstep(0.45, 0.65, fb[FB_ROCK]);
  float wRock = max(rockW, headland * max(steep, max(smoothstep(0.93, 0.78, up) * rockPatch, 1.0 - smoothstep(5.0, 14.0, P.y + 6.0 * rockPatch))));
  wRock = max(wRock, wLand * smoothstep(0.72, 0.5, up) * (0.4 + 0.6 * rockPatch) * (1.0 - wRoad));
  wRock = max(wRock, wFace * smoothstep(11.0, 22.0, bluffH));
  wRock = tSat(wRock) * (1.0 - wRoad);
  float fb3[T_NFB3];   // the rock's only where there is rock
  for (int k = 0; k < (wRock > 0.003 ? T_NFB3 : FB3_BIG); k++) fb3[k] = fbm3(P * T_FB3[k].xyz + T_FB3[k].w, T_FB3_OCT[k]);

  vec3 alb; float rough; float h = 0.0;

  // ---- sand ----
  // Shared with the near-field patch (src/world/sand/sand.glsl.js). Sand
  // banked against driftwood (contact.js) tilts the normal it is shaded on.
  vec2 contact = wBeach > 0.0 ? contactAt(P.z, nShore) : vec2(0.0);
  vec4 foam = sandFoam(vec3(P.x, sandSwashGround(P), P.z), Ng, vShoreT, foot);   // foam left by the backwash (waves)
  vec3 sandNt = tBump(P, Ng, contact.y + sandFoamHeight(foam));
  vec3 sand = C_SAND_DRY; float sandRough = 0.93; vec3 sandN = sandNt; float sandShadow = 1.0;
  if (wBeach > 0.001) {
    SandOut so = sandSurfaceD(P, sdDx, sdDy, foot, Ng, sandNt, P.y, nToe, nShore, vShoreT, foam);
    sand = so.albedo; sandRough = so.rough; sandN = so.N; sandShadow = so.shadow;
    gMirrorW = so.mirror * wBeach; gF0 = mix(0.04, so.f0, wBeach);
  }

  // ---- bluff face ----
  // Weathered granitic regolith under terrace deposits: pale grey-buff
  // grus low down, orange-tan deposits with a cobble layer above, and a dark
  // topsoil band under the crest. Rills run down the face.
  vec3 bluff; float bluffRough = 0.95; float bluffH0;
  {
    float tFace = tSat(nToe / max(nToe - nCrest, 0.5));
    float f = tFace * tFace * (3.0 - 2.0 * tFace);
    vec3 q = vec3(P.x * 1.1, P.y * 0.09, P.z * 1.1);
    float rill = vnoise3(q) * 0.6 + vnoise3(q * 2.7 + 3.1) * 0.4;
    float wav = 0.08 * (vnoise2(P.xz / 6.0) - 0.5);
    float tone = fb3[FB3_TONE];
    vec3 grus = mix(C_ROCK_WARM, C_BLUFF_PALE, 0.5 + 0.5 * tone);
    vec3 deposit = mix(C_BLUFF_DARK, C_BLUFF, 0.35 + 0.65 * smoothstep(0.3, 0.7, tone));
    bluff = mix(grus, deposit, smoothstep(0.3, 0.5, f + wav));
    // Cobble lag layer near the base of the deposits.
    float cob = smoothstep(0.84, 0.9, fb3[FB3_COBBLE]) * exp(-pow((f + wav - 0.45) / 0.07, 2.0));
    bluff = mix(bluff, mix(C_ROCK_GREY, C_ROCK_DARK, vnoise3(P * 3.0)) * 0.85, 0.6 * cob * tLod(foot, 0.1));
    // Thin bedding in the deposits.
    float strata = sin(P.y * 7.0 + 2.0 * vnoise3(P * 0.3)) * 0.5 + 0.5;
    bluff *= 1.0 - 0.08 * strata * smoothstep(0.4, 0.6, f) * tLod(foot, 0.2);
    // Dark topsoil and roots under the crest.
    float soil = smoothstep(0.8, 0.9, f + wav);
    bluff = mix(bluff, C_DIRT * 0.5, soil * 0.8);
    bluff *= 0.72 + 0.42 * rill;
    // Damp, darker foot where sand banks against it.
    bluff *= mix(0.85, 1.0, smoothstep(0.0, 0.12, f));
    // Ice plant draping over the crest and patches on gentler parts of the face.
    float drape = smoothstep(0.75, 0.97, f + 0.15 * vnoise2(P.xz / 2.0)) * smoothstep(0.35, 0.55, vnoise2(P.xz / 4.0 + 1.3));
    float facePatch = smoothstep(0.66, 0.8, fb[FB_FACE]) * smoothstep(0.55, 0.85, up);
    float ice = max(drape, facePatch);
    vec3 iceC = mix(C_ICE_G, C_ICE_R, 0.7 * smoothstep(0.55, 0.85, vnoise2(P.xz / 6.0 + 9.0)));
    bluff = mix(bluff, iceC * (0.8 + 0.3 * tRotNoise(P.xz * 3.0)), ice);
    bluffRough = mix(0.95, 0.7, ice);
    bluffH0 = 0.06 * rill * tLod(foot, 0.3) + 0.03 * cob + 0.04 * ice * vnoise2(P.xz * 4.0) * tLod(foot, 0.2);
    // Baked bluff set: sediment beds, cobbles, rills and the topsoil band
    // at the crest, mapped by distance along the face and depth below the
    // crest. The procedural colour stays the macro tone.
    float txL = tLod(foot, 0.25) * uTxOn;
    if (txL > 0.0 && wFace > 0.0) {
      float depth = bluffH * (1.0 - f);
      vec2 g = vec2(P.z, -depth) / 4.0;
      vec2 uv = bluffUV(P.z, depth);
      TxSample t = txSampleGrad(txBluffA, txBluffB, uv, dFdx(g), dFdy(g));
      float k = txL * (1.0 - ice);
      bluff = mix(bluff, txDetail(bluff, t.albedo, txBluffMean, 0.9), k);
      bluffRough = mix(bluffRough, t.rough, k);
      // Tangent frame: u along the shore (+z), v up the face.
      vec3 T = normalize(vec3(0.0, 0.0, 1.0) - Ng * Ng.z);
      vec3 Bv = normalize(cross(T, Ng)); Bv *= sign(Bv.y + 1e-4);
      txOff += (T * t.n.x + Bv * t.n.y) * k * wFace;
      txAO = mix(txAO, t.ao, k * wFace);
    }
  }

  // ---- land: terrace, bluff top, hills ----
  vec3 land; float landRough = 0.95; float landH = 0.0;
  // How much of the land is a grass or scrub canopy (rather than soil,
  // gravel, asphalt or a low ice-plant mat), for the canopy lighting below.
  float landCanopy = 1.0;
  float scrubShade = 1.0;   // the scrub mounds' gaps: sky and sun
  {
    vec2 xz = P.xz;
    // Aspect: north-facing slopes hold moisture (greener, more scrub);
    // south and west faces dry out first.
    vec2 g2 = Ng.xz / max(up, 0.2);
    float northness = tSat(-g2.y * 1.5);
    float sunny = tSat((g2.y * 0.7 - g2.x * 0.5) * 1.5);
    float dryness = tSat(0.08 + 0.6 * (fb[FB_DRY] - 0.5) * 2.0 + 0.18 * sunny - 0.3 * northness - 0.5 * canyon);
    float gv = fb[FB_GRASS];
    vec3 grass = mix(C_GRASS_G1, C_GRASS_G2, gv);
    grass = mix(grass, mix(C_GRASS_GOLD, C_GRASS_TAN, vnoise2(xz / 60.0)), smoothstep(0.45, 0.8, dryness));
    // Fine mottling of tufts and bare soil, faded with distance.
    grass *= 0.86 + 0.12 * (tRotNoise(xz / 9.0) - 0.5) + 0.24 * tRotNoise(xz / 1.7) * tLod(foot, 2.0);
    // Within a few tens of metres: the sod's own tufts and gaps.
    if (foot < 0.072) {
      vec2 sod = tSod(xz, foot);
      grass *= sod.x;
      landH += sod.y;
    }

    // Coastal scrub: coyote brush and sagebrush in drainages, on north faces,
    // the lower slopes and most of the hillsides inland of the road; open
    // grass on the ridges and sunny faces. (grassSite.js is the twin; the
    // instanced mounds stand where this paints scrub.)
    float lowSlope = 1.0 - smoothstep(60.0, 260.0, P.y);
    float sp = 0.55 * fb[FB_SCRUB] + 0.5 * canyon + 0.22 * northness - 0.18 * sunny + 0.12 * lowSlope + 0.25 * (fb[FB_SCRUB_FINE] - 0.5) * lowSlope
      + ${ih.toFixed(2)} * smoothstep(8.0, 30.0, roadD);
    float bush = tRotNoise(xz / 2.2 + 1.0);
    float scrub = smoothstep(0.5, 0.6, sp + 0.1 * (bush - 0.5) * tLod(foot, 2.0));
    vec3 scrubC = C_SCRUB * (0.75 + 0.45 * bush * tLod(foot, 1.5) + 0.12 * (1.0 - tLod(foot, 1.5)));
    // Inland of the road the scrub is the instanced mounds (grass.js), out to
    // ~470 m; here is what they average to, under them and beyond, so the
    // hills carry them all the way out: a tone per ~3 m (olive, grey-green,
    // brown) and dry gold over ~20 m patches, lit mound crowns and dark gaps
    // (bush, ~2 m), the gaps shut to the sky and the low sun, each scale
    // giving way to its mean where it is finer than a pixel.
    float mounds = scrub * smoothstep(6.0, 10.0, roadD);
    float lodM = tLod(foot, 1.5), lodH = tLod(foot, 4.0);
    vec3 aggC = mix(C_SCRUB_OLIVE, C_SCRUB_GREY, smoothstep(0.3, 0.7, mix(0.5, fb[FB_MND_TONE], lodH)));
    aggC = mix(aggC, C_SCRUB_BROWN, smoothstep(0.55, 0.85, fb[FB_MND_BROWN]) * 0.6);
    aggC = mix(aggC, C_SCRUB_GOLD, smoothstep(0.5, 0.85, fb[FB_MND_DRY]) * (0.25 + 0.5 * dryness));
    float crown = mix(0.5, smoothstep(0.25, 0.75, 0.6 * bush + 0.4 * fb[FB_MND_CROWN]), lodM);
    // The mounds stand in groups ~10 m across with darker lanes between:
    // what still shows of their texture from the far hills.
    float lodG = tLod(foot, 10.0);
    float grp = mix(0.5, smoothstep(0.3, 0.72, fb[FB_MND_GROUP] * 0.7 + fb[FB_MND_GROUP2] * 0.3), lodG);
    crown = mix(crown, crown * mix(0.6, 1.2, grp), 1.0 - 0.5 * lodM);
    aggC = mix(aggC, vec3(dot(aggC, vec3(0.3, 0.55, 0.15))), 0.15) * ${Wm.tone.toFixed(3)} * mix(0.55, 1.25, crown);
    scrubC = mix(scrubC, aggC, mounds);
    landCanopy *= 1.0 - 0.8 * mounds;
    scrubShade = mix(1.0, mix(0.55, 1.0, crown) * ${Wm.shade.toFixed(3)}, mounds);
    // Grey-green sage patches on the lower slopes and terrace.
    float sage = smoothstep(0.62, 0.7, fb[FB_SAGE]) * (1.0 - scrub);
    vec3 veg = mix(grass, C_SAGE * (0.85 + 0.3 * bush), sage * 0.8);
    veg = mix(veg, scrubC, scrub);
    landH += (0.6 * scrub + 0.12 * sage + 0.5 * mounds) * (bush - 0.3) * tLod(foot, 1.5) + 1.2 * mounds * (grp - 0.5) * tLod(foot, 6.0);

    // Canyon floors: oak, bay and redwood, dark and green.
    float cany = smoothstep(0.35, 0.85, canyon);
    float trees = smoothstep(0.4, 0.6, vnoise2(xz / 7.0) + 0.3 * cany);
    veg = mix(veg, C_CANYON * (0.7 + 0.45 * vnoise2(xz / 3.0)), cany * (0.55 + 0.45 * trees));
    landH += cany * 0.6 * (vnoise2(xz / 4.0) - 0.4) * tLod(foot, 1.5);

    // Bluff-top band: ice plant mats at the edge, then low scrub and bare
    // trampled soil to the road shoulder.
    float edge = 1.0 - smoothstep(1.0, 6.0 + 4.0 * vnoise2(vec2(P.z / 12.0, 2.0)), nCrest);
    float bareLod = tLod(foot, 0.15);
    bool bareOn = bareLod > 0.0 && nCrest < 16.0;
    // The band's domain-warped masks, from one tWarped call site: the
    // ice-plant mats (k = 0) and the path and scuffs (1, 2), where they show.
    vec3 warped = vec3(0.0);
    for (int k = 0; k < 3; k++) {
      if (k == 0 ? edge <= 0.0 : !bareOn) continue;
      float v = tWarped(k == 0 ? xz / 5.0 + 2.0 : k == 1 ? xz / 9.0 + 4.0 : xz / 1.2 + 6.0);
      warped += vec3(equal(ivec3(k), ivec3(0, 1, 2))) * v;
    }
    float iceAmt = 0.0;
    vec3 iceTxN = vec3(0.0); float iceTxAO = 1.0, iceTxK = 0.0;
    vec3 iceC = mix(C_ICE_G, C_ICE_R, 0.45 * smoothstep(0.6, 0.9, tRotNoise(xz / 7.0 + 9.0)));
    if (edge > 0.0) {
      iceAmt = edge * tIcePatch(warped.x);
      float nearIce = tLod(foot, 0.04);
      float iceH = 0.0;
      if (iceAmt > 0.01 && nearIce > 0.0) {
        vec4 lv = tIceLeaves(xz);
        vec3 leafC = mix(iceC, C_ICE_R * 1.1, lv.y * 0.6);
        leafC *= 0.75 + 0.45 * lv.x;
        vec3 closeC = mix(leafC * 0.6, leafC * 1.1, max(lv.x, 1.0 - lv.w));
        iceC = mix(iceC, closeC, nearIce);
        iceH = lv.z * tLod(foot, 0.12);
      }
      // Baked ice-plant set near the camera: leaf clusters with their own
      // relief and occlusion, rotated per patch to hide the tiling.
      float txI = tLod(foot, 0.02) * uTxOn * iceAmt;
      if (txI > 0.0) {
        float patchId = floor(tRotNoise(xz / 7.0) * 8.0);
        TxXform xf = txInstanceXform(patchId + 3.0, 3);
        TxSample t = txSample(txIceA, txIceB, txApply(xf, xz / 1.0));
        vec3 nT = txUnrotate(xf, t.n);
        iceC = mix(iceC, txDetail(iceC, t.albedo, txIceMean, 0.85), txI / max(iceAmt, 1e-3));
        iceTxN = vec3(nT.x, 0.0, nT.y); iceTxAO = t.ao; iceTxK = txI * wLand;
      }
      veg = mix(veg, iceC, iceAmt);
      landCanopy *= 1.0 - 0.5 * iceAmt;
      landRough = mix(0.95, 0.6, iceAmt);
      landH = mix(landH, iceH, iceAmt);
    }
    // Bare soil only in a narrow path along the bluff top and small scuffs.
    if (bareOn) {
      float path = (1.0 - smoothstep(0.012, 0.03, abs(warped.y - 0.5))) * (1.0 - smoothstep(4.0, 16.0, nCrest));
      float scuff = smoothstep(0.82, 0.88, warped.z) * (1.0 - iceAmt);
      float bare = max(path, scuff * 0.6) * bareLod;
      veg = mix(veg, C_DIRT * (0.75 + 0.3 * tRotNoise(xz * 4.0)), bare);
      iceTxK *= 1.0 - bare;
      landCanopy *= 1.0 - bare;
      landH -= 0.01 * bare;
    }
    txOff += iceTxN * iceTxK;
    txAO = mix(txAO, iceTxAO, iceTxK);
    // Road cut (uphill, landward side): bare weathered regolith and rock with
    // a little ice plant. Fill (seaward side): mostly ice plant.
    float roadSlope = smoothstep(5.0, 6.5, ad) * (1.0 - smoothstep(16.0, 24.0, ad)) * smoothstep(0.95, 0.8, up);
    float cut = roadSlope * step(0.0, roadD);
    float fill = roadSlope * (1.0 - step(0.0, roadD));
    vec3 cutC = mix(C_BLUFF, C_ROCK_WARM, smoothstep(0.4, 0.6, fb[FB_CUT])) * (0.8 + 0.3 * vnoise2(xz * 1.5));
    float cutIce = smoothstep(0.55, 0.7, fb[FB_CUT_ICE]);
    veg = mix(veg, mix(cutC, iceC, cutIce), cut);
    landCanopy *= 1.0 - cut * (1.0 - 0.5 * cutIce);
    veg = mix(veg, iceC, fill * smoothstep(0.3, 0.45, fb[FB_CUT_ICE]));

    // Gravel and dirt shoulder.
    vec3 dirt = C_DIRT * (0.8 + 0.35 * fb[FB_DIRT] * tLod(foot, 0.3) + 0.1 * vnoise2(xz / 5.0));
    land = mix(veg, dirt, wShoulder / max(wLand, 1e-3));
    landCanopy *= 1.0 - wShoulder / max(wLand, 1e-3);

    // Asphalt with patches and the paint: double yellow centre, white edges.
    float ww = max(fwidth(roadD), 1e-4);
    vec3 asphalt = C_ASPHALT * (0.75 + 0.35 * fb[FB_ASPHALT] * tLod(foot, 0.2) + 0.2 * (vnoise2(xz / 11.0) - 0.5));
    // Tyre-polished lanes are a little darker and smoother.
    float wheel = tBand(ad, 0.9, 1.6, ww) + tBand(ad, 2.4, 3.1, ww);
    asphalt *= 1.0 - 0.1 * wheel;
    float paintW = 0.8 + 0.2 * vnoise2(xz * 2.0);
    float yellow = (tBand(roadD, 0.06, 0.17, ww) + tBand(roadD, -0.17, -0.06, ww)) * paintW;
    float white = tBand(ad, 3.55, 3.67, ww) * paintW;
    // Lines narrower than a pixel average into the asphalt instead of shimmering.
    float lw = smoothstep(0.08, 0.02, ww);
    yellow *= mix(0.5, 1.0, lw); white *= mix(0.5, 1.0, lw);
    asphalt = mix(asphalt, C_LINE_Y * 0.85, yellow);
    asphalt = mix(asphalt, C_LINE_W * 0.85, white);
    float roadMix = wRoad / max(wLand, 1e-3);
    land = mix(land, asphalt, roadMix);
    landRough = mix(landRough, mix(0.82, 0.65, max(yellow, white)), roadMix);
    landH *= 1.0 - roadMix;
    landCanopy *= 1.0 - roadMix;
    landH += roadMix * 0.003 * vnoise2(xz * 20.0) * tLod(foot, 0.02);
  }

  // ---- granodiorite ----
  vec3 rock; float rockRough; float rockH = 0.0;
  if (wRock > 0.003) {
    float big = fb3[FB3_BIG];
    float med = fb3[FB3_MED];
    float fine = vnoise3(P * 2.3);
    rock = mix(C_ROCK_GREY, C_ROCK_WARM, smoothstep(0.35, 0.68, big));
    rock *= 0.6 + 0.4 * med + 0.12 * (fine - 0.5) * tLod(foot, 0.4);
    // Joints: dark cracks in two families.
    float j1 = abs(vnoise3(P * vec3(0.11, 0.05, 0.11) + 4.0) - 0.5);
    float j2 = abs(vnoise3(P * vec3(0.05, 0.13, 0.07) + 9.0) - 0.5);
    float crack = (1.0 - smoothstep(0.0, 0.035, j1)) + (1.0 - smoothstep(0.0, 0.03, j2));
    crack = tSat(crack) * tLod(foot, 0.6);
    rock = mix(rock, C_ROCK_DARK * 0.45, crack * 0.65 + 0.15 * (1.0 - tLod(foot, 0.6)));
    // Lichens: orange on the upper, sunnier surfaces; black in the splash zone.
    float lichO = smoothstep(0.66, 0.78, fb3[FB3_LICHEN_O]) * smoothstep(3.0, 8.0, P.y) * smoothstep(0.2, 0.7, up + 0.3);
    rock = mix(rock, C_LICHEN_O, lichO * 0.75 * tLod(foot, 0.5) + lichO * 0.4 * (1.0 - tLod(foot, 0.5)));
    float splash = smoothstep(7.0, 2.5, P.y + 2.0 * vnoise2(P.xz / 9.0));
    float lichB = smoothstep(0.42, 0.6, fb3[FB3_LICHEN_B]) * splash;
    rock = mix(rock, C_LICHEN_B, lichB * 0.7);
    // Wet dark rock and algae at the bottom.
    float wetR = smoothstep(2.2, 0.6, P.y + 0.8 * vnoise2(P.xz / 4.0));
    rock = mix(rock, C_ROCK_DARK * 0.55, wetR * 0.8);
    rock = mix(rock, C_ALGAE * 0.6, smoothstep(0.7, -0.2, P.y) * 0.7);
    rockRough = mix(0.88, 0.4, wetR);
    // Scrub and grass ledges on headland tops and on flatter rock.
    float ledge = smoothstep(0.82, 0.93, up) * smoothstep(0.4, 0.6, vnoise2(P.xz / 9.0)) * smoothstep(6.0, 15.0, P.y);
    rock = mix(rock, mix(C_SCRUB, C_GRASS_GOLD, vnoise2(P.xz / 21.0)) * 0.9, ledge);
    rockH = 0.5 * med * tLod(foot, 1.0) + 0.06 * fine * tLod(foot, 0.3) - 0.15 * crack;
    // Baked granodiorite, triplanar at two scales (2.5 m and 0.92 m) to break
    // the repeat, wet and algae-covered in the intertidal band. Fades out
    // where its detail is sub-pixel.
    float txR = tLod(foot, 0.3) * uTxOn;
    if (txR > 0.0) {
      TxSample a = txTriplanar(txGraniteA, txGraniteB, P, Ng, 2.5, 4.0);
      TxSample b = txTriplanar(txGraniteA, txGraniteB, P + 7.3, Ng, 0.92, 4.0);
      float wetB = smoothstep(2.6, 0.8, P.y + 0.8 * vnoise2(P.xz / 4.0));
      float film = 0.0, filmRough = 1.0;
      if (wetB > 0.01) {
        TxSample w = txTriplanar(txGraniteWetA, txGraniteWetB, P, Ng, 2.5, 4.0);
        a.albedo = mix(a.albedo, w.albedo, wetB); a.rough = mix(a.rough, w.rough, wetB);
        // A glassy water film pooled in the hollows of the intertidal rock:
        // the set's clearcoat amount and roughness, kept to the low points.
        // (Standard material: the film pulls roughness toward its own.)
        vec4 wc = txTriplanarTex(txGraniteWetC, P, Ng, 2.5, 4.0);
        float hollow = 1.0 - smoothstep(0.38, 0.6, w.height);
        film = wc.r * wetB * mix(0.35, 1.0, hollow);
        filmRough = max(wc.g, 0.04);
      }
      vec3 det = a.albedo * (b.albedo / max(txGraniteMean, vec3(1e-3)));
      rock = mix(rock, txDetail(rock, det, txGraniteMean, 0.8), txR);
      rockRough = mix(rockRough, a.rough, txR);
      rockRough = mix(rockRough, filmRough, film * 0.9 * txR);
      txOff += ((a.n - Ng) + 0.5 * (b.n - Ng)) * txR * wRock;
      txAO = mix(txAO, a.ao * mix(1.0, b.ao, 0.5), txR * wRock);
    }
  } else {
    rock = vec3(0.0); rockRough = 0.9;
  }

  alb = sand * wBeach + bluff * wFace + land * wLand;
  rough = sandRough * wBeach + bluffRough * wFace + landRough * wLand;
  h = bluffH0 * wFace + landH * wLand;
  alb = mix(alb, rock, wRock);
  rough = mix(rough, rockRough, wRock);
  h = mix(h, rockH, wRock);

  // Driftwood contact (sampled in the sand block): sand banked against the
  // logs, shaded as relief, and the sky they hide (applied below).
  h += contact.y * wBeach;

  gAlbedo = alb;
  gRough = rough;
  gNrmW = normalize(mix(tBump(P, Ng, h), sandN, wBeach * (1.0 - wRock)) + txOff);
  gMirrorW *= 1.0 - wRock;

  // ---- light visibility ----
  // Sky visibility from the heightfield, plus the bluff hiding the sky from
  // the back beach at its toe.
  float sky = terrainSkyVisibility(P);
  float toeOcc = wBeach * bluffH / (bluffH + 2.0 * max(-nToe, 0.0) + 1.0);
  sky *= 1.0 - 0.45 * toeOcc;
  sky *= 1.0 - contact.x * wBeach;
  // Crevices in rock and under scrub.
  sky *= 1.0 - 0.35 * wRock * tSat(0.5 - rockH * 2.0);
  sky *= txAO;
  gSkyVis = tSat(sky) * mix(1.0, scrubShade, wLand * (1.0 - wRock));

  float sun = cloudShadow(P);
  // The heightmap march shadows slopes facing away from the sun softly; a
  // hard cutoff on the normal broke into spikes on the long far triangles.
  if (sun > 0.0) sun *= terrainShadow(P, Ng, uSunDir);
  sun *= mix(1.0, scrubShade, wLand * (1.0 - wRock));
  // The projected shadows (grassShadow.js): the plants, and near the camera
  // the small things on the ground in place of the shadow map.
  sun *= grassShadowAt(vViewPosition.z, wLand * landCanopy * (1.0 - wRock));

  // Canopy lighting. Seen from near the ground, a meadow is a layer of
  // near-vertical blades: at a low sun their sunward sides take almost the
  // full beam (a flat surface takes only sin(elevation) of it), and they see
  // less of the sky than open ground. So sunlit grass glows and shadows on it
  // read strongly. From above, the canopy looks like ordinary ground again.
  // grass.js lights its blades the same way, so the two match where blades fade.
  vec3 V = normalize(cameraPosition - P);
  float canopy = wLand * landCanopy * (1.0 - wRock) * (1.0 - smoothstep(0.25, 0.75, dot(V, Ng)));
  vec3 bladeN = normalize(vec3(uSunDir.x, 0.0, uSunDir.z) + vec3(0.0, 1e-4, 0.0));
  gDirN = normalize((viewMatrix * vec4(normalize(mix(gNrmW, bladeN, canopy)), 0.0)).xyz);
  gSunVis = sun * mix(1.0, CANOPY_SUN, canopy) * mix(1.0, sandShadow, wBeach);
  gSkyVis *= mix(1.0, CANOPY_SKY, canopy);
}
`,Qy=`
if (uTerrainDebug == 1) gl_FragColor = vec4(vec3(gSunVis), 1.0);
if (uTerrainDebug == 2) gl_FragColor = vec4(vec3(gSkyVis), 1.0);
if (uTerrainDebug == 3) gl_FragColor = vec4(gAlbedo, 1.0);
if (uTerrainDebug == 4) gl_FragColor = vec4(gNrmW * 0.5 + 0.5, 1.0);
if (uTerrainDebug == 5) gl_FragColor = vec4(reflectedLight.directDiffuse / max(diffuseColor.rgb, vec3(0.02)), 1.0);
if (uTerrainDebug == 6) gl_FragColor = vec4(reflectedLight.indirectDiffuse / max(diffuseColor.rgb, vec3(0.02)), 1.0);
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
if (uTerrainDebug == 7) gl_FragColor = vec4(vec3(getShadow(directionalShadowMap[0], directionalLightShadows[0].shadowMapSize, directionalLightShadows[0].shadowIntensity, directionalLightShadows[0].shadowBias, directionalLightShadows[0].shadowRadius, vDirectionalShadowCoord[0])), 1.0);
#endif
`});import*as js from"./vendor/three-0.187.0/three.module.js";function Xr(a,e){let t=a.attributes.position.count,o=new Float32Array(t*3);for(let s=0;s<t;s++)o[s*3]=e.r,o[s*3+1]=e.g,o[s*3+2]=e.b;return a.setAttribute("color",new js.BufferAttribute(o,3)),a}function ch(a){let e=0,t=0;for(let c of a)e+=c.attributes.position.count,t+=c.index?c.index.count:c.attributes.position.count;let o=new Float32Array(e*3),s=new Float32Array(e*3),r=new Uint32Array(t),n=0,i=0;for(let c of a){let h=c.attributes.position,d=c.attributes.color;for(let u=0;u<h.count;u++)o[(n+u)*3]=h.getX(u),o[(n+u)*3+1]=h.getY(u),o[(n+u)*3+2]=h.getZ(u),s[(n+u)*3]=d.getX(u),s[(n+u)*3+1]=d.getY(u),s[(n+u)*3+2]=d.getZ(u);if(c.index)for(let u=0;u<c.index.count;u++)r[i++]=n+c.index.getX(u);else for(let u=0;u<h.count;u++)r[i++]=n+u;n+=h.count}let l=new js.BufferGeometry;return l.setAttribute("position",new js.BufferAttribute(o,3)),l.setAttribute("color",new js.BufferAttribute(s,3)),l.setIndex(new js.BufferAttribute(r,1)),l}var hh=ve(()=>{});import*as Mt from"./vendor/three-0.187.0/three.module.js";function dh(a,e,t,o,s,r,n,i,l){let c=new Mt.IcosahedronGeometry(1,2),h=c.attributes.position;for(let d=0;d<h.count;d++){let u=h.getX(d),f=h.getY(d),p=h.getZ(d),m=.8+.4*Ge(u*2.3+i,p*2.3+f*1.7);h.setXYZ(d,e+u*s*m,t+f*r*m,o+p*n*m)}return Xr(c,l)}function Xl(a,e,t,o,s,r,n,i,l){let c=Math.hypot(o-a,s-e,r-t),h=new Mt.CylinderGeometry(i,n,c,7,1,!0);h.translate(0,c/2,0);let d=new Mt.Vector3(o-a,s-e,r-t).normalize();return h.applyQuaternion(new Mt.Quaternion().setFromUnitVectors(new Mt.Vector3(0,1,0),d)),h.translate(a,e,t),Xr(h,l)}function Zy(a){let e=We(a*17+3),t=new Mt.Color("#4A3C30"),o=[],s=.25+.2*e(),r=2+Math.floor(e()*2),n=[];for(let c=0;c<r;c++){let h=e()*Um,d=4+2.5*e(),u=Math.cos(h)*1.5+s*d+1.5,f=Math.sin(h)*2.5;o.push(Xl(0,-.5,0,u*.5,d*.6,f*.5,.45,.3,t)),o.push(Xl(u*.5,d*.6,f*.5,u,d,f,.3,.15,t)),n.push([u,d,f])}let i=9+Math.floor(e()*5);for(let c=0;c<i;c++){let[h,d,u]=n[c%n.length],f=e(),p=h+(f-.35)*7,m=u+(e()-.5)*7,g=d+.5+2.2*e()-.08*Math.abs(m-u)*2+.25*(p-h),x=.75+.35*e(),v=new Mt.Color("#2F3E2A").multiplyScalar(x);o.push(dh(e,p,g,m,2.2+1.6*e(),.9+.7*e(),2+1.5*e(),a+c,v))}let l=ch(o);return l.computeVertexNormals(),l}function Jy(a){let e=We(a*29+11),t=[],o=new Mt.Color("#3E3228");if(a%2===0){let r=22+12*e();t.push(Xl(0,-1,0,0,r,0,.9,.2,o));for(let n=0;n<7;n++){let i=r*(.3+.1*n),l=(1-i/r)*4.5+.8;t.push(dh(e,e()-.5,i,e()-.5,l,r*.09,l,a+n,new Mt.Color("#26331F").multiplyScalar(.8+.3*e())))}}else{t.push(Xl(0,-1,0,.5,4,0,.6,.35,o));for(let r=0;r<6;r++)t.push(dh(e,(e()-.5)*7,6+3*e(),(e()-.5)*7,3+2*e(),2.2+e(),3+2*e(),a+r,new Mt.Color("#34422A").multiplyScalar(.75+.35*e())))}let s=ch(t);return s.computeVertexNormals(),s}function Im(a,e,t,o,s){let r=[],n=new Mt.Matrix4,i=new Mt.Quaternion,l=new Mt.Vector3,c=new Mt.Vector3,h=a.map(()=>[]);return t.forEach((d,u)=>h[u%a.length].push(d)),a.forEach((d,u)=>{let f=h[u];if(!f.length)return;let p=new Mt.InstancedMesh(d,e,f.length);f.forEach((m,g)=>{i.setFromAxisAngle(new Mt.Vector3(0,1,0),m.yaw??s()*Um),l.setScalar(m.scale),c.set(m.x,m.y,m.z),n.compose(c,i,l),p.setMatrixAt(g,n)}),p.name=o,p.castShadow=!0,p.receiveShadow=!0,p.computeBoundingSphere(),r.push(p)}),r}function Vm({seed:a=3}={}){let e=We(a),t=new Mt.Group;t.name="trees";let o={},s=[],r=[[-1180,60,9],[-1020,90,7],[-870,40,5],[-1300,120,6],[-200,50,4],[-120,70,3]];for(let[l,c,h]of r)for(let d=0;d<h;d++){let u=l+(e()-.5)*70,f=c+(e()-.5)*40,p=100;for(let m=0;m<4;m++)Pt(p,u,o),p+=f-o.roadDist;Pt(p,u,o),!(o.headland>.3||Math.abs(o.roadDist)<9)&&s.push({x:p,y:o.y,z:u,scale:.8+.5*e(),yaw:(e()-.5)*.5})}let n=$n({name:"cypress",roughness:.9});t.add(...Im([0,1,2].map(Zy),n,s,"cypress",e));let i=[];for(let l=0;l<6e4&&i.length<900;l++){let c=60+e()*2600,h=-2200+e()*3600;if(Pt(c,h,o),o.canyon<.6||o.roadDist<25||o.y<15||o.y>520||o.headland>.2||e()>(o.canyon-.55)*2.5)continue;let d=o.y,u=0;for(let[f,p]of[[70,0],[-70,0],[0,70],[0,-70]])u+=Pt(c+f,h+p,{}).y;u/4-d<6||i.push({x:c,y:d,z:h,scale:.7+.6*e()})}return t.add(...Im([0,1,2,3].map(Jy),n,i,"canyon-trees",e)),t.userData.counts={cypress:s.length,canyon:i.length},t}var Um,qm=ve(()=>{Qt();_t();hh();Ko();Um=Math.PI*2});import*as At from"./vendor/three-0.187.0/three.module.js";function e3(){let a=$n({name:"post",roughness:.9});return a.color.set("#8E877C"),Lm(()=>{eh(a,Bl("post"),{uvMetres:"vec2(uv.y * 1.1, uv.x * 0.16)",seed:"matrix",rotation:1}),a.color.set(16777215)}),a}function t3(a){let e=We(a*13+1),t=new At.BoxGeometry(.15,1.1,.15,1,10,1).translate(0,.45,0),o=t.attributes.position,s=1,r=[(e()-.5)*.12,(e()-.5)*.12];for(let n=0;n<o.count;n++){let i=o.getX(n),l=o.getY(n),c=o.getZ(n),h=(l+.1)*.04;i+=.006*Math.sin(l*5+1.3),c+=.006*Math.cos(l*4),[i,c]=[i*Math.cos(h)-c*Math.sin(h),i*Math.sin(h)+c*Math.cos(h)],l>s-1e-4&&(l+=r[0]*i/.075*.25+r[1]*c/.075*.25+.008*Math.sin(i*70+c*40)),o.setXYZ(n,i,l,c)}return Xr(t,new At.Color(1,1,1)),t.computeVertexNormals(),t}function a3(a,e,t){let o=100;for(let s=0;s<5;s++)Pt(o,a,t),o+=e-t.roadDist;return o}function $m({seed:a=5}={}){let e=We(a),t={},o=new At.Group;o.name="roadside";let s=[];for(let d=380;d<1010;d+=2.6)s.push([d,-5.4]);for(let d=-48;d<44;d+=2.2)s.push([d,-10.5]);let r=new At.InstancedMesh(t3(a),e3(),s.length),n=new At.Matrix4,i=new At.Quaternion,l=new At.Vector3(1,1,1),c=new At.Vector3,h=[];if(s.forEach(([d,u],f)=>{let p=a3(d,u,t),m=Fe(p,d);i.setFromAxisAngle(new At.Vector3(0,1,0),(e()-.5)*.3),l.set(1,.85+.3*e(),1),c.set(p,m,d),n.compose(c,i,l),r.setMatrixAt(f,n),d>590&&u===-5.4&&h.push(new At.Vector3(p+.12,m+.72,d))}),r.name="road-posts",r.castShadow=r.receiveShadow=!0,r.computeBoundingSphere(),o.add(r),h.length>1){let d=[],u=[],f=[[0,.17],[.05,.11],[0,.05],[.05,-.01],[0,-.07]];for(let v of h)for(let[w,S]of f)d.push(v.x-w,v.y+S,v.z);let p=f.length;for(let v=0;v<h.length-1;v++)for(let w=0;w<p-1;w++){let S=v*p+w,b=S+1,y=S+p,C=y+1;u.push(S,b,y,b,C,y)}let m=new At.BufferGeometry;m.setAttribute("position",new At.Float32BufferAttribute(d,3)),m.setIndex(u),Xr(m,new At.Color("#A4A6A2")),m.computeVertexNormals();let g=$n({name:"guardrail",roughness:.45,side:At.DoubleSide}),x=new At.Mesh(m,g);x.name="guardrail",x.castShadow=x.receiveShadow=!0,o.add(x)}return o}var jm=ve(async()=>{Qt();_t();hh();Ko();await $r();await jr()});import*as Ot from"./vendor/three-0.187.0/three.module.js";function r3(a){let e=We(a),t=new Xo;for(let o=0;o<6;o++){let[s,r,n]=oo(e,.12);t.strip({rx:s,rz:r,len:.14+.14*e(),a0:.2+.5*e(),bend:.4*e(),az:n+(e()-.5),w:.012,segs:2,part:ma.CARPET,rand:e()})}return t.geometry()}function Xm(a,{stalks:e,segs:t,heads:o,widthMul:s}){let r=We(a),n=new Xo;for(let i=0;i<e;i++){let[l,c]=oo(r,.14),h=r()<.28,d=.4+.4*r(),u=r()*ao,f=r(),p=h?.8+.6*r():.05+.3*r(),m=n.strip({rx:l,rz:c,len:d,a0:p,bend:.15+.45*r(),az:u,w:.0013*s,segs:t,part:ma.STRAW,rand:f,profile:"stem"});if(o&&r()<.6){let g=r()<.55,x=g?3+Math.floor(r()*3):2+Math.floor(r()*3);for(let v=0;v<x;v++){let w=g?r()*ao:u+(r()-.5)*1.2;n.strip({rx:l,rz:c,y0:Math.max(.02,m[1]-.02*v),len:g?.02+.012*r():.03+.02*r(),a0:g?2.3+.5*r():1.6+.6*r(),bend:.2,az:w,w:g?.0028:.002,segs:2,profile:"spindle",part:ma.HEAD,rand:r(),t0:.95,t1:1});let S=6,b=n.pos,y=b.length;for(let C=y-S*3;C<y;C+=3)b[C]+=m[0]-l,b[C+2]+=m[2]-c}}}for(let i=0;i<Math.ceil(e/2);i++){let[l,c,h]=oo(r,.12);n.strip({rx:l,rz:c,len:.1+.12*r(),a0:.6+.5*r(),bend:.6,az:h,w:.002*s,segs:Math.max(1,t-2),part:ma.STRAW,rand:r(),fold:s>1?0:.8})}return n.geometry()}function Ym(a,{leaves:e,skirt:t,panicles:o,segs:s,widthMul:r}){let n=We(a),i=new Xo;for(let l=0;l<e;l++){let[c,h,d]=oo(n,.2);i.strip({rx:c,rz:h,len:.55+.45*n(),a0:.15+.45*n(),bend:.8+.9*n(),az:d+(n()-.5)*.8,w:(.005+.002*n())*r,segs:s,part:ma.REED,rand:n(),fold:r>1?0:.9})}for(let l=0;l<t;l++){let[c,h,d]=oo(n,.24);i.strip({rx:c,rz:h,len:.4+.3*n(),a0:1+.45*n(),bend:.4,az:d,w:.005*r,segs:Math.max(1,s-1),part:ma.REED_DEAD,rand:n(),fold:r>1?0:.6})}for(let l=0;l<o;l++){let[c,h]=oo(n,.12);i.strip({rx:c,rz:h,len:.95+.4*n(),a0:.05+.2*n(),bend:.15+.3*n(),az:n()*ao,w:.0018*r,segs:s,part:ma.PANICLE,rand:n(),profile:"panicle"})}return i.geometry()}function n3(a){let e=We(a),t=new Xo;for(let o=0;o<14;o++){let[s,r,n]=oo(e,.07);t.strip({rx:s,rz:r,len:.18+.15*e(),a0:.2+.5*e(),bend:.6+.5*e(),az:n,w:.0016,segs:3,part:ma.NEEDLE,rand:e(),fold:1.2})}for(let o=0;o<4;o++){let[s,r]=oo(e,.05),n=e()*ao,i=t.strip({rx:s,rz:r,len:.32+.16*e(),a0:.1+.25*e(),bend:.3+.3*e(),az:n,w:.0011,segs:3,part:ma.NEEDLE,rand:e(),profile:"stem"});for(let l=0;l<4;l++){t.strip({rx:s,rz:r,y0:i[1],len:.08+.05*e(),a0:.9+.8*e(),bend:.8,az:n+(e()-.5)*2,w:8e-4,segs:2,part:ma.AWN,rand:e(),profile:"stem",t0:.9,t1:1});let c=t.pos,h=c.length;for(let d=h-18;d<h;d+=3)c[d]+=i[0]-s,c[d+2]+=i[2]-r}}return t.geometry()}function i3(a){let e=We(a),t=new Xo;for(let o=0;o<22;o++){let[s,r,n]=oo(e,.08);t.strip({rx:s,rz:r,len:.08+.12*e(),a0:.1+.6*e(),bend:.3+.5*e(),az:n,w:.0013,segs:2,part:ma.FESCUE,rand:e()})}return t.geometry()}function l3(a){let e=We(a),t=new Xo;for(let o=0;o<16;o++){let[s,r,n]=oo(e,.13);t.strip({rx:s,rz:r,len:.05+.04*e(),a0:.9+.5*e(),bend:-.5-.4*e(),az:n+(e()-.5)*1.5,w:.0045,segs:2,part:ma.ICE,rand:e(),profile:"stem",fold:1.6})}return t.geometry()}function Qm(a,{seg:e,rings:t,cards:o=0}){let s=We(a),r=Array.from({length:7},()=>{let C=s()*ao,R=.15+s()*1.1;return[Math.cos(C)*Math.cos(R),Math.sin(R),Math.sin(C)*Math.cos(R),.1+.14*s()]}),n=(C,R,E)=>{let k=1+.2*(Ha(C*3.5+5,R*3.5,E*3.5)-.5)+.1*(Ha(C*8+9,R*8,E*8)-.5);for(let[B,W,I,U]of r)k+=U*Math.exp(-((C-B)**2+(R-W)**2+(E-I)**2)*5);return k},i=[],l=[],c=[],h=[],d=[],u=[],f=(C,R,E,k,B=0,W=0,I=0)=>{i.push(C,R,E),l.push(k,ma.SCRUB,s(),0),c.push(0,0),h.push(0,0,-1),d.push(B,W,I)},p=.78;for(let C=0;C<e;C++){let R=C/e*ao;f(Math.cos(R)*1.04,-.12,Math.sin(R)*1.04,0)}for(let C=0;C<t;C++){let R=C/t*Math.PI*.5;for(let E=0;E<e;E++){let k=(E+.5*C)/e*ao,B=Math.cos(R)*Math.cos(k),W=Math.sin(R),I=Math.cos(R)*Math.sin(k),U=n(B,W,I);f(B*U,W*U*p,I*U,Math.max(0,W*U*p))}}{let C=n(0,1,0);f(0,C*p,0,C*p)}let m=t+1;for(let C=0;C<m-1;C++)for(let R=0;R<e;R++){let E=C*e+R,k=C*e+(R+1)%e,B=E+e,W=k+e;u.push(E,B,k,k,B,W)}let g=m*e,x=(m-1)*e;for(let C=0;C<e;C++)u.push(x+C,g,x+(C+1)%e);let v=i.length/3,w=[];for(let C=0;C<o;C++){let R=s()*ao,E=Math.sqrt(s())*.97+.03,k=Math.sqrt(1-E*E),B=k*Math.cos(R),W=k*Math.sin(R),I=n(B,E,W)*(.93+.05*s()),U=B*I,G=E*I*p,X=W*I,$=new Ot.Vector3(B,E/p,W).normalize(),V=new Ot.Vector3(-W,0,B).normalize();V.lengthSq()<.5&&V.set(1,0,0);let Q=new Ot.Vector3().crossVectors($,V),K=s()*ao,_=V.clone().multiplyScalar(Math.cos(K)).addScaledVector(Q,Math.sin(K)).clone().multiplyScalar(.4+.6*s()).addScaledVector($,.25+.6*s()).add(new Ot.Vector3(s()-.5,s()-.5,s()-.5).multiplyScalar(.5)).normalize(),H=new Ot.Vector3().crossVectors(_,$);H.lengthSq()<1e-4&&H.copy(V),H.normalize().applyAxisAngle(_,(s()-.5)*1.2);let F=.28+.16*s(),N=F,A=i.length/3,P=Math.max(0,G);for(let[M,T]of[[0,0],[1,0],[0,1],[1,1]]){let L=new Ot.Vector3(U,G,X).addScaledVector(_,(T-.15)*F).addScaledVector(H,(M-.5)*N);f(L.x,L.y,L.z,P+T*F*_.y,M,T,1),w.push($)}u.push(A,A+1,A+2,A+1,A+3,A+2)}let S=0;for(let C=0;C<l.length;C+=4)S=Math.max(S,l[C]);for(let C=0;C<l.length;C+=4)l[C]=Math.min(1,l[C]/S);let b=new Ot.BufferGeometry;b.setAttribute("position",new Ot.Float32BufferAttribute(i,3)),b.setAttribute("aBlade",new Ot.Float32BufferAttribute(l,4)),b.setAttribute("aRoot",new Ot.Float32BufferAttribute(c,2)),b.setAttribute("aSide",new Ot.Float32BufferAttribute(h,3)),b.setAttribute("aCard",new Ot.Float32BufferAttribute(d,3)),b.setIndex(u),b.computeVertexNormals();let y=b.attributes.normal.array;return w.forEach((C,R)=>{let E=(v+R)*3;y[E]=C.x,y[E+1]=C.y,y[E+2]=C.z}),b}function c3(a){let e=We(a),t=new Xo;for(let s=0;s<46;s++){let[r,n,i]=oo(e,.3);t.strip({rx:r,rz:n,len:.9+.6*e(),a0:.25+.5*e(),bend:1.2+.9*e(),az:i+(e()-.5)*.6,w:.006,segs:4,part:ma.REED,rand:e(),fold:.7})}let o=6+Math.floor(e()*4);for(let s=0;s<o;s++){let[r,n]=oo(e,.15),i=e()*ao,l=t.strip({rx:r,rz:n,len:1.9+.8*e(),a0:.03+.12*e(),bend:.08+.1*e(),az:i,w:.004,segs:4,part:ma.HEAD,rand:e(),profile:"stem"}),c=e();for(let h=0;h<5;h++){let d=t.pos.length;t.strip({rx:r,rz:n,y0:l[1]-.1,len:.38+.15*c,a0:.04+.1*e(),bend:.06,az:i+h*ao/5,w:.022,segs:3,part:ma.PLUME,rand:c,profile:"spindle"});for(let u=d;u<t.pos.length;u+=3)t.pos[u]+=l[0]-r,t.pos[u+2]+=l[2]-n}}return t.geometry()}function Zm(a,e="high"){let t=e!=="low";return{tuft:r3(a+9),strawNear:Xm(a+2,{stalks:5,segs:t?4:3,heads:!0,widthMul:1}),strawFar:Xm(a+3,{stalks:4,segs:2,heads:!1,widthMul:2.2}),reedNear:Ym(a+4,{leaves:t?26:20,skirt:10,panicles:5,segs:t?4:3,widthMul:1}),reedFar:Ym(a+5,{leaves:12,skirt:4,panicles:2,segs:2,widthMul:1.8}),needle:n3(a+6),fescue:i3(a+7),ice:l3(a+8),scrubNear:Qm(a+10,{seg:t?14:10,rings:t?6:4,cards:t?340:200}),scrubFar:Qm(a+10,{seg:9,rings:3}),pampas:c3(a+11)}}var ao,ma,uh,o3,s3,Ss,Km,fh,Xo,oo,ph=ve(()=>{Qt();ao=Math.PI*2,ma={CARPET:0,STRAW:1,HEAD:2,REED:3,REED_DEAD:4,PANICLE:5,NEEDLE:6,AWN:7,FESCUE:8,ICE:9,SCRUB:10,PLUME:11},uh=[["#86A84E","#9AB45C"],["#A8946C","#948263"],["#B0A07A","#9C8C6A"],["#506048","#5E6A55"],["#8E8068","#7A6E5A"],["#9C8870","#8C7870"],["#52573F","#5E5E45"],["#A68474","#8E7268"],["#425235","#4E5A3A"],["#45572C","#506232"],["#000000","#000000"],["#CFC3AA","#C2B196"]],o3=[.4,1,1.1,.55,.35,1.2,.9,1.4,.5,.05,.05,.8],s3=[1,.45,.6,.8,.35,.5,.7,.6,.9,.5,.15,.55],Ss=uh.length,Km=a=>{let e=new Ot.Color(a);return`vec3(${e.r.toFixed(5)}, ${e.g.toFixed(5)}, ${e.b.toFixed(5)})`},fh=`
const vec3 PART_A[${Ss}] = vec3[${Ss}](${uh.map(a=>Km(a[0])).join(", ")});
const vec3 PART_B[${Ss}] = vec3[${Ss}](${uh.map(a=>Km(a[1])).join(", ")});
const float PART_STIFF[${Ss}] = float[${Ss}](${o3.map(a=>a.toFixed(2)).join(", ")});
const float PART_TRANS[${Ss}] = float[${Ss}](${s3.map(a=>a.toFixed(2)).join(", ")});
`,Xo=class{constructor(){this.pos=[],this.blade=[],this.root=[],this.side=[],this.idx=[]}strip(e){let{rx:t,rz:o,len:s,a0:r,bend:n,az:i,w:l,segs:c,part:h,rand:d}=e,u=e.profile||"leaf",f=e.t0??0,p=e.t1??1,m=Math.cos(i),g=Math.sin(i),x=-g,v=m,w=t,S=e.y0??0,b=o,y=this.pos.length/3,C=[];for(let k=0;k<=c;k++){let B=k/c,W=r+n*(B+.5/c);C.push([w,S,b,B,W]);let I=s/c;w+=Math.sin(W)*m*I,b+=Math.sin(W)*g*I,S=Math.max(.01,S+Math.cos(W)*I)}let R=e.fold||0,E=R?3:2;for(let[k,B,W,I,U]of C){let G;I>=1?G=0:u==="stem"?G=l:u==="spindle"?G=l*Math.sin(Math.PI*I):u==="panicle"?G=I<.62?l:l*(1+3.2*Math.sin(Math.PI*Math.min(1,(I-.62)/.38))*(1.15-I)):G=l*Math.pow(1-I,.65)+4e-4;let X=f+(p-f)*I;if(this.pos.push(k-x*G,B,W-v*G),this.side.push(-x,-v,G),R){let $=Math.sin(U)*m,V=Math.cos(U),Q=Math.sin(U)*g,K=-v*V,le=v*$-x*Q,_=x*V,H=G*R;this.pos.push(k+K*H,B+le*H,W+_*H),this.side.push(x,v,-1)}this.pos.push(k+x*G,B,W+v*G),this.side.push(x,v,G);for(let $=0;$<E;$++)this.blade.push(X,h,d,l),this.root.push(t,o)}for(let k=0;k<c;k++){let B=y+k*E;for(let W=0;W<E-1;W++){let I=B+W,U=I+1,G=I+E,X=G+1;this.idx.push(I,U,G,U,X,G)}}return C[C.length-1]}geometry(){let e=new Ot.BufferGeometry;return e.setAttribute("position",new Ot.Float32BufferAttribute(this.pos,3)),e.setAttribute("aBlade",new Ot.Float32BufferAttribute(this.blade,4)),e.setAttribute("aRoot",new Ot.Float32BufferAttribute(this.root,2)),e.setAttribute("aSide",new Ot.Float32BufferAttribute(this.side,3)),e.setIndex(this.idx),e.computeVertexNormals(),e}},oo=(a,e)=>{let t=a()*ao,o=e*Math.sqrt(a());return[Math.cos(t)*o,Math.sin(t)*o,t]}});import*as at from"./vendor/three-0.187.0/three.module.js";function ev(a){return{...a,...vh,uTime:he.uTime,uGrassEye:mh,uGrassEyeVel:av}}function bh(a,{density:e,lod:t,widen:o=1.5,shadows:s=null,cast:r=[26,38],bush:n=!1}){let i=new at.MeshStandardMaterial({color:16777215,roughness:n?.9:.75,metalness:0,side:n?at.FrontSide:at.DoubleSide});i.name=a,n&&(i.defines={GRASS_BUSH:""},i.side=at.DoubleSide);let l={uGrassDensity:{value:new at.Vector4(e.d0,e.floor,e.reach[0],e.reach[1])},uGrassLod:{value:new at.Vector4(t?t.band[0]:0,t?t.band[1]:1,t?t.mode==="far"?2:1:0,o)},uGrassCast:{value:new at.Vector2(r[0],r[1])}};return i.userData.lod=l.uGrassLod,s&&(i.userData.shadow=s.makeMaterial(ev(l),u3)),i.onBeforeCompile=c=>{Object.assign(c.uniforms,Ua(),ev(l),to,{uSunColor:he.uSunColor,uScrubPaint:d3}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
${sv}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${rv}`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
${f3}`).replace("#include <color_fragment>",`#include <color_fragment>
${n?p3:m3}`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(roughness, 1.0, gGrassFar);").replace("#include <normal_fragment_maps>",n?`#include <normal_fragment_maps>
// Lit with the dome's normal, so the shrub shades as a volume (the leaf
// cards too, whichever way they face), the dome bumped by its leaf clusters.
normal = normalize((viewMatrix * vec4(gBushLeaf, 0.0)).xyz);
if (vCard.z < 0.5 && gl_FrontFacing) {
  vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition);
  vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx);
  float det = dot(dpx, r1);
  vec3 grad = sign(det) * (dFdx(gBushH) * r1 + dFdy(gBushH) * r2);
  vec3 nb = abs(det) * normal - grad;
  normal = dot(nb, nb) > 1e-20 ? normalize(nb) : normal;
}
gGrassDirN = normal;
gGrassCanopy = 0.0;`:`#include <normal_fragment_maps>
// Sky light: a normal bent about 60% of the way to the zenith, so thin faces
// do not flip between bright and black and the sward reads soft. Sun: each
// blade is lit as a thin cylinder along its own direction, which is how a
// canopy takes a low sun (see canopy.js and the terrain's matching canopy
// term). Looking steeply down the canopy reads as ground again, as the
// terrain does.
{
  vec3 upV = (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz;
  vec3 skyN = normalize(normal + 1.6 * upV);
  vec3 Lv = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
  vec3 Tv = normalize((viewMatrix * vec4(vGrassTan, 0.0)).xyz);
  vec3 cyl = Lv - Tv * dot(Tv, Lv);
  cyl = dot(cyl, cyl) > 1e-6 ? normalize(cyl) : skyN;
  vec3 V = normalize(cameraPosition - vGrassWPos);
  gGrassCanopy = 1.0 - smoothstep(0.25, 0.75, V.y);
  gGrassDirN = normalize(mix(skyN, cyl, gGrassCanopy));
  gGrassSun *= mix(1.0, CANOPY_SUN, gGrassCanopy);
  normal = skyN;
}`).replace("#include <lights_fragment_begin>",qa("gGrassSun","gGrassDirN")).replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectDiffuse *= mix(1.0, CANOPY_SKY, gGrassCanopy)${n?" * gBushAO":""};`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{
  // Light through the leaves: forward scattering toward the low sun and
  // diffuse transmission from behind.
  vec3 V = normalize(cameraPosition - vGrassWPos);
  float fwd = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 6.0);
  float trans = (0.3 + 1.5 * fwd) * smoothstep(0.1, 0.8, vGrassBlade.x) * PART_TRANS[int(vGrassBlade.y + 0.5)] * (1.0 - gGrassFar) * (1.0 - gGrassBlend);
  // Low sward: little light gets through a dense mat.
  if (int(vGrassBlade.y + 0.5) == 0 || int(vGrassBlade.y + 0.5) == 8) trans *= 0.4;
#ifdef GRASS_BUSH
  // Shrubs: the low sun through the thin leafy edges, seen against it.
  trans = (0.15 + 2.2 * pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 4.0)) * gBushRim * gBushRim;
#endif
  totalEmissiveRadiance += uSunColor * gGrassAlb * vec3(0.7, 1.0, 0.55) * trans * 0.5 * gGrassSun / PI;
}`),Fa(c)},i.customProgramCacheKey=()=>n?"beach-grass-bush-v5":"beach-grass-v12",i}function iv(a){let e=performance.now()/1e3,t=Math.min(.25,e-Jm);if(t>1e-4){let o=h3.subVectors(a,mh.value);o.length()>5?o.set(0,0,0):o.divideScalar(t),av.value.lerp(o,1-Math.exp(-t/.25)).clampLength(0,8)}Jm=e,mh.value.copy(a)}function lv(){let a=new at.WebGLRenderTarget(tv,tv,{type:at.UnsignedByteType,format:at.RGBAFormat,colorSpace:at.NoColorSpace,minFilter:at.LinearFilter,magFilter:at.LinearFilter,generateMipmaps:!1,depthBuffer:!1}),e=new at.ShaderMaterial({name:"grass-sun-bake",uniforms:{uBounds:{value:new at.Vector4},uSun:{value:new at.Vector3},uHeightMap:he.uHeightMap,uHeightBounds:he.uHeightBounds},vertexShader:`varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:v3,depthTest:!1,depthWrite:!1}),t=new oa(e),o=new at.Vector3(0,-2,0),s=new at.Vector2(1e9,1e9);return{update(r,n){let i=he.uSunDir.value,l=Math.max(Math.abs(n.x-s.x),Math.abs(n.z-s.y))>ti/4;if(!l&&o.y>-1.5&&i.angleTo(o)<.005)return;l&&s.set(Math.round(n.x/64)*64,Math.round(n.z/64)*64),o.copy(i);let c=e.uniforms.uBounds.value.set(s.x-ti/2,s.y-ti/2,s.x+ti/2,s.y+ti/2);e.uniforms.uSun.value.copy(i);let h=r.getRenderTarget();r.setRenderTarget(a),t.render(r),r.setRenderTarget(h),vh.uGrassSunMap.value=a.texture,vh.uGrassSunBounds.value.copy(c)},invalidate(){o.set(0,-2,0)}}}var gh,mh,av,h3,Jm,ov,xh,vh,d3,wh,sv,rv,u3,f3,nv,p3,m3,tv,ti,v3,yh=ve(()=>{go();Lt();_o();_t();sa();Ko();ml();jo();Bs();ph();Kr();gh={value:new at.Vector3(Ke.x,0,Ke.z)},mh=gh,av={value:new at.Vector3},h3=new at.Vector3,Jm=0,ov=new at.DataTexture(new Uint8Array([255,255,255,255]),1,1);ov.needsUpdate=!0;xh={uGrassSunMap:{value:ov},uGrassSunBounds:{value:new at.Vector4(-1,-1,1,1)}},vh=xh,d3={value:Wr("SCRUB").clone().multiplyScalar(.95)},wh=`
#ifndef BEACH_GRASS_GUST
#define BEACH_GRASS_GUST
const vec3 GRASS_WIND = vec3(0.9397, 0.0, -0.3420);
float grassGust(vec2 xz, float time) {
  vec2 gp = (xz - GRASS_WIND.xz * time * 4.5) / 14.0;
  return vnoise2(gp) * 0.65 + vnoise2(gp * 2.3 + 7.1) * 0.35;
}
#endif
`,sv=`
attribute vec4 aBlade;    // t, part, random, base half width
attribute vec2 aRoot;
attribute vec4 aInst;     // dh/dx, dh/dz, wind exposure, random
attribute vec4 aInstCol;  // terrain grass colour (linear), rank (distance thinning)
attribute vec3 aSide;     // side direction (x, z), half width here (-1: midrib)
uniform float uTime;
uniform vec3 uGrassEye;         // the viewing camera
uniform vec3 uGrassEyeVel;      // its velocity (m/s, smoothed)
uniform vec4 uGrassDensity;     // fall-off distance d0, floor, reach start, reach end
uniform vec4 uGrassLod;         // band start, band end, mode (0 none, 1 near, 2 far), widest widening
#ifdef GRASS_SHADOW
uniform vec3 uSunDir;
uniform vec4 uGrassShadowPass;  // metres per target pixel per metre of depth
uniform vec2 uGrassCast;        // casting fade start, end (m from the camera)
varying float vShadowOp;
varying float vShadowDepth;
varying float vShadowAlong;
#else
uniform sampler2D uGrassSunMap;
uniform vec4 uGrassSunBounds;
#endif
varying vec3 vGrassWPos;
varying vec3 vGrassTan;
varying vec4 vGrassBlade;
varying vec4 vGrassCol;
varying vec2 vGrassFade;        // fade, dry/green patch
varying vec2 vGrassLod;         // near level's share of the hand-over, 1 on the far level
#ifdef GRASS_BUSH
attribute vec3 aCard;
varying vec3 vGrassNrm;
varying vec3 vCard;
#endif
${Dt}
${wh}
${fh}
`,rv=`
{
  mat3 im = mat3(instanceMatrix);
  vec3 origin = instanceMatrix[3].xyz;
  float dist = length(origin - uGrassEye);
  // Density fraction here: rho / rho0 = 1 / (1 + (d/d0)^2), never below the
  // floor, to nothing over the reach band. The clump stands while it exceeds
  // the clump's rank, shrinking away just before.
  float q = dist / uGrassDensity.x;
  float frac = max(uGrassDensity.y, 1.0 / (1.0 + q * q)) * (1.0 - smoothstep(uGrassDensity.z, uGrassDensity.w, dist));
  float rank = aInstCol.a;
  float fade = smoothstep(rank, rank + 0.06, frac);
  // The detail-level hand-over is not a shrink but a dither (see
  // GRASS_LOD_DITHER): over the band both levels draw, complementary.
  float lodW = 1.0;
  if (uGrassLod.z > 1.5) lodW = smoothstep(uGrassLod.x, uGrassLod.y, dist);
  else if (uGrassLod.z > 0.5) lodW = 1.0 - smoothstep(uGrassLod.x, uGrassLod.y, dist);
  // Thinned-out clumps spread wider, so the cover holds.
  float widen = clamp(inversesqrt(max(frac, 0.01)), 1.0, uGrassLod.w);
#ifdef GRASS_BUSH
  // A shrub the camera stands on sinks away, keeping the view clear, and
  // springs back up as the camera leaves it, with a damped bounce (as if
  // rolled over). Keep this: it is liked, even if not realistic.
  {
    vec2 toBush = origin.xz - uGrassEye.xz;
    float x = length(toBush) / max(length(im[0]), 0.3);
    float recede = clamp(dot(uGrassEyeVel.xz, -toBush) / max(length(toBush), 1e-3) / 1.2, 0.0, 1.0);
    float u = clamp((x - 1.25) / 2.2, 0.0, 1.0);
    float bounce = sin(u * 9.42) * (1.0 - u) * (1.0 - u) * 0.3 * recede;
    fade *= smoothstep(1.0, 1.7, x) * (1.0 + bounce);
  }
#endif
  int part = int(aBlade.y + 0.5);
  vec3 local = transformed;
  local.xz *= widen;
  local.xz = aRoot * widen + (local.xz - aRoot * widen) * mix(0.6, 1.0, fade);
  local.y *= fade;
  // Shrubs: each a shape of its own, its surface heaved in sub-clumps. The
  // far dome stands out to where the near one's leaf sprays reach.
  if (part == 10) {
    if (uGrassLod.z > 1.5) local *= vec3(1.1, 1.08, 1.1);
    vec3 wp = origin + im * local;
    float heave = (vnoise3(wp * 1.1 + 3.0) - 0.5) * 0.7 + (vnoise3(wp * 2.6 + 11.0) - 0.5) * 0.3;
    local += normal * heave * 0.55 * min(length(im[0]), 1.6) / max(length(im[0]), 0.3) * smoothstep(0.05, 0.3, aBlade.x);
  }
  // Blade roots follow the ground plane under the clump.
  vec3 wRoot = im * vec3(aRoot.x * widen, 0.0, aRoot.y * widen);
  float dyRoot = dot(aInst.xy, wRoot.xz);
  vec3 wDir = GRASS_WIND;
  float gust = grassGust(origin.xz, uTime);
  float hW = local.y * length(im[1]);
  float t = aBlade.x;
  float stiff = PART_STIFF[part];
  float flutter = sin(uTime * (5.0 + 3.0 * aBlade.z) + aBlade.z * 40.0 + origin.x * 0.7) * 0.06;
  float bend = ((0.1 + 0.45 * gust * gust) + flutter) * stiff;
  // Wind-pruned plants at the bluff edge lean permanently downwind.
  float lean = 0.5 * aInst.z;
  vec3 side = vec3(-wDir.z, 0.0, wDir.x);
  vec3 off = (wDir * (bend * t * t + lean * t) + side * flutter * 0.5 * t * t) * hW;
  off.y = -0.5 * dot(off.xz, off.xz) / max(hW, 0.02) + dyRoot;
  // Shrubs sit in the slope: the base follows the ground plane under the
  // shrub (the crown half as much), the skirt tucked well under it, so no
  // side hovers over the downhill ground.
  if (part == 10) {
    vec3 wl = im * local;
    off.y += dot(aInst.xy, wl.xz) * (1.0 - 0.5 * clamp(t, 0.0, 1.0)) - (t < 0.001 ? 0.3 + 0.5 * length(aInst.xy) * length(im[0]) : 0.0);
  }
  transformed = local + inverse(im) * off;
  vGrassWPos = origin + im * local + off;
  // Blade direction from its root, for the cylinder lighting.
  vec3 rootW = origin + wRoot + vec3(0.0, dyRoot, 0.0);
  vec3 tb = vGrassWPos - rootW;
  vGrassTan = dot(tb, tb) > 1e-6 ? normalize(tb) : vec3(0.0, 1.0, 0.0);
  vGrassBlade = aBlade;
  vGrassBlade.w = aInst.w;
#ifdef GRASS_BUSH
  vGrassNrm = normalize(im * (normal / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2]))));
  vCard = aCard;
#endif
  vGrassCol = aInstCol;
#ifndef GRASS_SHADOW
  vec2 suv = (origin.xz - uGrassSunBounds.xy) / (uGrassSunBounds.zw - uGrassSunBounds.xy);
  vGrassCol.a = all(greaterThan(suv, vec2(0.0))) && all(lessThan(suv, vec2(1.0))) ? textureLod(uGrassSunMap, suv, 0.0).r : 1.0;
#endif
  vGrassFade = vec2(fade, vnoise2(origin.xz / 23.0 + 3.1));
  vGrassLod = vec2(uGrassLod.z > 1.5 ? 1.0 - lodW : lodW, uGrassLod.z > 1.5 ? 1.0 : 0.0);
#ifdef GRASS_SHADOW
${zm}
#endif
}
`,u3=`
${sv}
${Dm}
void main() {
  vec3 transformed = vec3(position);
${rv}
}
`,f3=`
uniform vec3 uSunColor;
varying vec3 vGrassWPos;
varying vec3 vGrassTan;
varying vec4 vGrassBlade;
varying vec4 vGrassCol;
varying vec2 vGrassFade;
varying vec2 vGrassLod;
#ifdef GRASS_BUSH
varying vec3 vGrassNrm;
varying vec3 vCard;
#endif
${Va}
${ys}
${fh}
${Or}
#ifdef GRASS_BUSH
${Dt}
uniform vec3 uScrubPaint;
vec3 gBushLeaf;
float gBushAO;
float gBushH;     // leaf-cluster height (m, for the bump)
vec3 gBushTilt;   // a leaf's own tilt (world)
float gBushRim;   // 1 at the silhouette
#endif
float gGrassSun;
float gGrassFar;
float gGrassBlend;
vec3 gGrassAlb;
vec3 gGrassDirN;
float gGrassCanopy;
`,nv=`
if (vGrassLod.x < 0.999 || vGrassLod.y > 0.5) {
  const float BAYER[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
  ivec2 bp = ivec2(gl_FragCoord.xy) & 3;
  float thr = fract((BAYER[bp.y * 4 + bp.x] + 0.5) / 16.0 + vGrassBlade.w * 7.31);
  if ((vGrassLod.y > 0.5) == (thr < vGrassLod.x)) discard;
}
`,p3=`
{
${nv}
  float t = vGrassBlade.x;
  vec3 P = vGrassWPos;
  vec3 c = vGrassCol.rgb;
  float lit = 1.0;
  float dist = length(cameraPosition - P);
  gBushH = 0.5;
  gBushRim = 0.0;
  gBushTilt = vec3(0.0);
  if (vCard.z > 0.5) {
    // A leafy spray (coyote brush, sagebrush): a twig with a few side
    // shoots and many small narrow leaves at loose angles, each its own
    // shade with a darker midrib, lighter toward its tip and with its own
    // tilt. Where the leaves shrink below a pixel they widen and then give
    // way to the spray's mass, so it fills in instead of sparkling.
    vec2 uv = vCard.xy;
    float fw = length(fwidth(uv));
    const float NC = 10.0;
    float sub = fw * NC;
    int seed = int(vGrassBlade.w * 9973.0);
    float halfW = 0.46 * (1.0 - 0.55 * uv.y);
    float env = step(abs(uv.x - 0.5), halfW) * step(0.02, uv.y) * step(uv.y, 0.98);
    float a = 0.0, leafH = 0.5, across = 1.0, alongT = 0.0;
    if (sub < 0.75) {
      vec2 g = uv * NC, gi = floor(g);
      float grow = 1.0 + 1.6 * smoothstep(0.2, 0.75, sub);
      float best = 9.0;
      for (int k = 0; k < 9; k++) {
        ivec2 cell = ivec2(gi) + ivec2(k % 3 - 1, k / 3 - 1);
        float h1 = hash3i(ivec3(cell, seed)), h2 = hash3i(ivec3(cell, seed + 17)), h3 = hash3i(ivec3(cell, seed + 31));
        vec2 ctr = vec2(cell) + 0.2 + 0.6 * vec2(h1, h2);
        vec2 cu = ctr / NC;
        if (abs(cu.x - 0.5) > halfW * (1.0 - 0.55 * cu.y + 0.55 * uv.y) || cu.y < 0.03) continue;
        float ang = (h3 - 0.5) * 1.5 + sign(cu.x - 0.5) * 0.55;
        vec2 dir = vec2(sin(ang), cos(ang));
        vec2 d = g - ctr;
        float al = dot(d, dir), ac = dot(d, vec2(dir.y, -dir.x));
        float L = 0.6 + 0.35 * h2, W = 0.15 * grow;
        float e = length(vec2(al / L, ac / W));
        if (e < best) { best = e; leafH = h1; across = ac / W; alongT = al / L; }
      }
      float aa = max(sub * 1.5, 0.08);
      a = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, best);
    } else {
      // Below a pixel: the spray's mass, half covering, in soft clusters.
      a = step(0.42, vnoise2(uv * 5.0 + float(seed & 255)));
    }
    // Twigs: the stem up the middle and two side shoots, while they are
    // wider than about half a pixel.
    float stem = abs(uv.x - 0.5 - 0.03 * sin(uv.y * 7.0 + float(seed & 63)));
    vec2 b1 = uv - vec2(0.5, 0.25), b2 = uv - vec2(0.5, 0.42);
    float s1 = length(b1 - vec2(-0.22, 0.4) * clamp(dot(b1, vec2(-0.22, 0.4)) / 0.2084, 0.0, 1.0));
    float s2 = length(b2 - vec2(0.22, 0.38) * clamp(dot(b2, vec2(0.22, 0.38)) / 0.1928, 0.0, 1.0));
    float tw = min(stem * step(uv.y, 0.9), min(s1, s2));
    float twW = 0.0035 * (1.0 - 0.5 * uv.y);
    float twig = twW > 0.35 * fw && twW < 4.0 * fw ? 1.0 - step(twW, tw) : 0.0;
    if (max(a * env, twig * step(0.02, uv.y)) < 0.5) discard;
    if (a * env >= 0.5) {
      c *= (0.7 + 0.55 * leafH) * mix(0.85, 1.12, vnoise3(P * 3.2 + 5.0));
      c *= 1.0 - 0.28 * (1.0 - smoothstep(0.0, 0.3, abs(across)));
      c *= 0.88 + 0.22 * clamp(alongT * 0.5 + 0.5, 0.0, 1.0);
      // Each leaf tilts its own way.
      gBushTilt = (vec3(leafH, fract(leafH * 7.3), fract(leafH * 13.1)) - 0.5) * 0.9;
    } else {
      c = vec3(0.07, 0.05, 0.035);
    }
    // Deeper in the shrub (toward the card's root) is darker.
    c *= mix(0.5, 1.0, smoothstep(0.0, 0.55, uv.y));
  } else {
    // Leaf clusters at ~6 px (8 cm and up, by octaves), sub-clumps of 20 cm.
    float foot = max(length(fwidth(P)), 1e-4);
    float lev = log2(max(foot * 6.0 / 0.08, 1.0));
    float l0 = floor(lev);
    float s0 = 0.08 * exp2(l0);
    float cl = mix(vnoise3(P / s0), vnoise3(P / (2.0 * s0) + 17.0), fract(lev));
    float subLod = 1.0 - smoothstep(0.06, 0.2, foot);
    float sub = mix(0.5, vnoise3(P * 5.0 + 3.0), subLod);
    float h = 0.6 * sub + 0.4 * cl;
    vec3 Nw = normalize(vGrassNrm);
    vec3 V = normalize(cameraPosition - P);
    float rim = 1.0 - abs(dot(Nw, V));
    // Broken outline: the gaps toward the silhouette and the skirt cut out.
    float cut = 0.42 * rim * rim * rim + 0.3 * (1.0 - smoothstep(0.0, 0.18, t));
    float aaH = fwidth(h);
    if (gl_FrontFacing && smoothstep(cut - aaH, cut + aaH, h) < 0.5) discard;
    // Within each mound: olive, grey-green, dry gold, brown dead patches.
    float gg = smoothstep(0.45, 0.75, vnoise3(P * 0.9 + 21.0));
    float dry = smoothstep(0.55, 0.85, vnoise3(P * 1.3 + 7.0));
    float dead = smoothstep(0.62, 0.88, vnoise3(P * 0.8 + 33.0));
    c = mix(c, c * vec3(0.92, 1.04, 1.08) * 1.08, gg * 0.55);
    c = mix(c, c * vec3(1.38, 1.16, 0.74), dry * 0.55);
    c = mix(c, vec3(0.105, 0.075, 0.05), dead * 0.5);
    // A few twigs through the gaps.
    float tw = abs(vnoise3(P * vec3(5.0, 1.6, 5.0) + 41.0) - 0.5);
    float twig = (1.0 - smoothstep(0.012, 0.03, tw)) * smoothstep(0.45, 0.3, sub) * subLod;
    c = mix(c, vec3(0.09, 0.07, 0.055), twig * 0.7);
    // Lit leafy tops, dark gaps between the sub-clumps.
    float ao = smoothstep(0.22, 0.62, h);
    c *= mix(0.42, 1.12, ao);
    lit = mix(0.35, 1.0, ao);
    // On the near level, under the leaf sprays, this is the shade inside the
    // shrub: dark and even, no spots.
    if (vGrassLod.y < 0.5) {
      c = vGrassCol.rgb * 0.42 * mix(0.85, 1.15, cl);
      lit = 0.4;
    }
    // Far off, toward the terrain's painted scrub.
    float far = smoothstep(220.0, 440.0, dist);
    c = mix(c, mix(vGrassCol.rgb, uScrubPaint, 0.5) * 0.85, far * 0.6);
    lit = mix(lit, 0.8, far * 0.6);
    gBushH = (0.6 * sub * 0.3 + 0.4 * cl * s0 * 3.0) * (1.0 - far);
    gBushRim = rim;
  }
  if (!gl_FrontFacing && vCard.z < 0.5) { c *= 0.45; lit = 0.25; }
  c *= mix(0.6, 1.0, smoothstep(0.0, 0.5, t));
  diffuseColor.rgb = c;
  gGrassAlb = c;
  gGrassFar = 0.0;
  gGrassBlend = 0.0;
  gBushAO = lit * mix(0.45, 1.0, smoothstep(0.0, 0.6, t));
  // Foliage scatters: the mound's own normal half bent to the sky, so it
  // does not take a stone's hard terminator.
  gBushLeaf = normalize(mix(normalize(vGrassNrm), vec3(0.0, 1.0, 0.0), vCard.z > 0.5 ? 0.0 : 0.45) + gBushTilt);
  gGrassSun = cloudShadow(P) * vGrassCol.a * lit * grassShadowAt(vViewPosition.z, 0.0);
}
`,m3=`
{
${nv}
  float t = vGrassBlade.x, br = vGrassBlade.z, ir = vGrassBlade.w;
  int part = int(vGrassBlade.y + 0.5);
  vec3 terrainC = vGrassCol.rgb;
  vec3 c;
  if (part == 0) {
    // New-season seedlings: the terrain's green, a little more sap green,
    // the tips catching yellow-green.
    c = terrainC * vec3(0.95, 1.03, 0.95) * (0.85 + 0.25 * br);
    c = mix(c, c * vec3(1.55, 1.45, 0.6), smoothstep(0.35, 1.0, t) * 0.75);
  } else {
    c = mix(PART_A[part], PART_B[part], fract(br * 3.7 + ir));
    c *= 0.82 + 0.3 * fract(br * 13.1 + ir * 7.0);
    // Leaf tips of the living species bleach and dry.
    if (part == 3 || part == 6 || part == 8) c = mix(c, PART_A[1] * 0.9, smoothstep(0.75, 1.0, t) * 0.5);
    // Ice plant: fleshy leaves reddening toward the tips, more on some plants.
    if (part == 9) c = mix(c, vec3(0.32, 0.075, 0.045), smoothstep(0.6, 1.0, t) * smoothstep(0.55, 0.95, fract(ir * 5.1)) * 0.8);
  }
  // Living leaves in dry and green patches some 20 m across.
  if (part == 0 || part == 3 || part == 6 || part == 8) {
    float patchV = vGrassFade.y;
    c = mix(c, PART_A[1] * 0.85, smoothstep(0.55, 0.85, patchV) * 0.3);
    c *= mix(vec3(1.0), vec3(0.88, 1.06, 0.82), smoothstep(0.45, 0.15, patchV) * 0.6);
  }
  // Far off, the blades and the ground between them average out: over a
  // wide band every contrast (dark roots, canopy shade, light through the
  // leaves, tint) eases into the terrain's painted grass, which they meet
  // where they thin out.
  gGrassBlend = smoothstep(30.0, 220.0, length(cameraPosition - vGrassWPos));
  // Dense bases: thatch and shade inside the clump.
  // (Low layers sit in their own thatch; keep their bases closer to the ground tone.)
  c *= mix(mix(part == 0 ? 0.35 : part == 8 ? 0.5 : 0.3, 1.0, gGrassBlend), 1.0, smoothstep(0.0, 0.7, t));
  // Toward the fade distance the plants take on the terrain's own colour.
  c = mix(terrainC, c, smoothstep(0.0, 0.6, vGrassFade.x));
  // Stems, seed heads and awns are a few millimetres wide: once a pixel
  // covers several centimetres they alias into bright specks, so they fold
  // into the terrain's colour (which already carries the dry patches) and
  // lose their sheen, leaving the hillside a soft texture.
  float foot = length(fwidth(vGrassWPos));
  bool thinPart = part == 1 || part == 2 || part == 5 || part == 7;
  gGrassFar = thinPart ? smoothstep(0.012, 0.05, foot) : smoothstep(0.03, 0.12, foot);
  // Leafy clumps keep a hint of their darker mass, until they blend in.
  c = mix(c, thinPart ? terrainC : terrainC * mix(0.85, 1.0, gGrassBlend), gGrassFar * (thinPart ? 1.0 : 0.85));
  c = mix(c, terrainC, gGrassBlend);
  diffuseColor.rgb = c;
  gGrassAlb = c;
  // The sun reaches the lower blades through the canopy above them (near
  // by; far off the terrain's canopy lighting carries it), and the shadows
  // of the tussocks and stalks around.
  float canopyShade = mix(part == 0 ? 0.5 : 0.65, 1.0, smoothstep(0.0, 0.75, t));
  gGrassSun = cloudShadow(vGrassWPos) * vGrassCol.a * mix(canopyShade, 1.0, max(gGrassFar, gGrassBlend)) * grassShadowAt(vViewPosition.z, 1.0);
}
`;tv=512,ti=1024,v3=`
precision highp float;
precision highp int;
precision highp sampler2D;
${Ia}
uniform vec4 uBounds;
uniform vec3 uSun;
varying vec2 vUv;
void main() {
  vec2 xz = mix(uBounds.xy, uBounds.zw, vUv);
  float v = terrainShadow(vec3(xz.x, terrainHeightAt(xz), xz.y), vec3(0.0, 1.0, 0.0), uSun);
  gl_FragColor = vec4(v, v, v, 1.0);
}
`});import*as _a from"./vendor/three-0.187.0/three.module.js";function fv({groundAt:a}){let e=($t+1)*($t+1),t=new Uint32Array($t*$t*6);for(let u=0,f=0;u<$t;u++)for(let p=0;p<$t;p++){let m=u*($t+1)+p,g=m+1,x=m+$t+1,v=x+1;t[f++]=m,t[f++]=x,t[f++]=g,t[f++]=g,t[f++]=x,t[f++]=v}let o=new _a.BufferAttribute(t,1),s=new _a.InstancedBufferAttribute(Float32Array.from({length:Sh},(u,f)=>f/(Sh-1)),1),r=new _a.MeshStandardMaterial({color:16777215,roughness:.85,metalness:0,transparent:!0,depthWrite:!0});r.name="grass-shell",r.onBeforeCompile=u=>{Object.assign(u.uniforms,Ua(),xh,to,{uTime:he.uTime,uGrassEye:gh,uSunColor:he.uSunColor}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
${w3}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${b3}`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
${y3}`).replace("#include <color_fragment>",`#include <color_fragment>
${S3}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
// As the terrain's canopy: a sky normal bent up, and toward a low sun each
// blade takes the beam side-on.
{
  vec3 upV = (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz;
  vec3 skyN = normalize(normal + 1.6 * upV);
  vec3 bladeN = normalize((viewMatrix * vec4(normalize(vec3(uSunDir.x, 0.0, uSunDir.z) + vec3(0.0, 1e-4, 0.0)), 0.0)).xyz);
  vec3 V = normalize(cameraPosition - vShellW);
  gShellCanopy = 1.0 - smoothstep(0.25, 0.75, V.y);
  gShellDirN = normalize(mix(skyN, bladeN, gShellCanopy));
  gShellSun *= mix(1.0, CANOPY_SUN, gShellCanopy);
  normal = skyN;
}`).replace("#include <lights_fragment_begin>",qa("gShellSun","gShellDirN")).replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectDiffuse *= mix(1.0, CANOPY_SKY, gShellCanopy) * mix(0.6, 1.0, vShell.z);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{
  // A little light through the blades toward the low sun.
  vec3 V = normalize(cameraPosition - vShellW);
  float fwd = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 6.0);
  totalEmissiveRadiance += uSunColor * gShellAlb * vec3(0.7, 1.0, 0.55) * (0.15 + 0.6 * fwd) * vShell.z * 0.2 * gShellSun / PI;
}`),Fa(u)},r.customProgramCacheKey=()=>"beach-grass-shell-v1";let n=new _a.Mesh(new _a.InstancedBufferGeometry,r);n.name="grass-shell",n.frustumCulled=!1,n.receiveShadow=!0,n.visible=!1,n.renderOrder=1;let i=null,l=null,c={};function h(u,f){i={cx:u,cz:f,row:0,pos:new Float32Array(e*3),nrm:new Float32Array(e*3),shell:new Float32Array(e*4),col:new Float32Array(e*3)}}function d(u){let f=i,p=f.cx-Th,m=f.cz-Th;for(;f.row<=$t;f.row++){if(performance.now()>u)return!1;let w=m+f.row*Ks;for(let S=0;S<=$t;S++){let b=p+S*Ks,y=f.row*($t+1)+S;f.pos[y*3]=b,f.pos[y*3+1]=Fe(b,w),f.pos[y*3+2]=w,a(b,w,c);let C=dv(5.6,6.6,Math.abs(c.road))*dv(.4,1.2,c.nCrest),R=uv(C*c.cover*Math.min(1,c.weight/.6)*(1-.5*c.scrub));f.shell[y*4]=R,f.shell[y*4+1]=(1-.45*c.exposure)*(.85+.35*c.moisture),f.col[y*3]=c.r,f.col[y*3+1]=c.g,f.col[y*3+2]=c.b}}let g=f.pos;for(let w=0;w<=$t;w++)for(let S=0;S<=$t;S++){let b=w*($t+1)+S,y=w*($t+1)+Math.max(0,S-1),C=w*($t+1)+Math.min($t,S+1),R=Math.max(0,w-1)*($t+1)+S,E=Math.min($t,w+1)*($t+1)+S,k=(g[C*3+1]-g[y*3+1])/(g[C*3]-g[y*3]),B=(g[E*3+1]-g[R*3+1])/(g[E*3+2]-g[R*3+2]),W=1/Math.hypot(k,1,B);f.nrm[b*3]=-k*W,f.nrm[b*3+1]=W,f.nrm[b*3+2]=-B*W}let x=new _a.InstancedBufferGeometry;x.setIndex(o),x.setAttribute("position",new _a.BufferAttribute(f.pos,3)),x.setAttribute("normal",new _a.BufferAttribute(f.nrm,3)),x.setAttribute("aShell",new _a.BufferAttribute(f.shell,4)),x.setAttribute("aShellCol",new _a.BufferAttribute(f.col,3)),x.setAttribute("aLayer",s),x.instanceCount=Sh;let v=n.geometry;return n.geometry=x,v.deleteAttribute("aLayer"),v.setIndex(null),v.dispose(),n.visible=!0,l=[f.cx,f.cz],i=null,!0}return{mesh:n,update(u,f=x3){let p=u.position;if(p.y-Fe(p.x,p.z)>Eh[1]){n.visible=!1;return}n.visible=!!l,(!l||Math.max(Math.abs(p.x-l[0]),Math.abs(p.z-l[1]))>cv)&&(!i||Math.max(Math.abs(p.x-i.cx),Math.abs(p.z-i.cz))>cv)&&h(Math.round(p.x/Ks)*Ks,Math.round(p.z/Ks)*Ks),i&&d(l?performance.now()+f:1/0)},pending:()=>i?1:0}}var Sh,g3,Eh,Th,Ks,$t,cv,x3,hv,uv,dv,w3,b3,y3,S3,pv=ve(()=>{Lt();_t();_o();Ko();ml();jo();yh();Kr();Sh=12,g3=.15,Eh=[26,38],Th=54,Ks=.5,$t=Math.round(2*Th/Ks),cv=12,x3=3,hv=.017,uv=a=>a<0?0:a>1?1:a,dv=(a,e,t)=>{let o=uv((t-a)/(e-a));return o*o*(3-2*o)},w3=`
attribute vec4 aShell;      // cover, height scale, patch noise, 0
attribute vec3 aShellCol;   // terrain grass colour (linear)
attribute float aLayer;     // 0 (root) .. 1 (tip)
uniform float uTime;
uniform vec3 uGrassEye;
uniform sampler2D uGrassSunMap;
uniform vec4 uGrassSunBounds;
varying vec3 vShellW;
varying vec2 vShellP;       // blade-field lookup, drifted downwind
varying vec4 vShell;        // cover * fade, height (m), layer, sun over the heightfield
varying vec3 vShellCol;
${Dt}
${wh}
`,b3=`
{
  float h = aLayer;
  float H = ${g3.toFixed(3)} * aShell.y * aShell.x;
  float dist = length(position - uGrassEye);
  float fade = 1.0 - smoothstep(${Eh[0].toFixed(1)}, ${Eh[1].toFixed(1)}, dist);
  float gust = grassGust(position.xz, uTime);
  float sway = ((0.1 + 0.45 * gust * gust) * 0.5 + 0.03 * sin(uTime * 6.0 + position.x * 0.9 + position.z * 0.4)) * H * h * h;
  vShellP = position.xz - GRASS_WIND.xz * sway;
  transformed = position + vec3(0.0, 0.012 + H * h * fade, 0.0);
  vShellW = transformed;
  vec2 suv = (position.xz - uGrassSunBounds.xy) / (uGrassSunBounds.zw - uGrassSunBounds.xy);
  float sunV = all(greaterThan(suv, vec2(0.0))) && all(lessThan(suv, vec2(1.0))) ? textureLod(uGrassSunMap, suv, 0.0).r : 1.0;
  vShell = vec4(aShell.x * fade, H, h, sunV);
  vShellCol = aShellCol;
}
`,y3=`
uniform vec3 uSunColor;
varying vec3 vShellW;
varying vec2 vShellP;
varying vec4 vShell;
varying vec3 vShellCol;
${Dt}
${Va}
${ys}
${Or}
float gShellSun;
vec3 gShellDirN;
float gShellCanopy;
vec3 gShellAlb;
`,S3=`
{
  float cover = vShell.x, h = vShell.z;
  if (cover <= 0.003) discard;
  // The blade field: one blade per cell, of random length (clumped by a
  // low noise), tapering to its tip.
  vec2 cp = mat2(0.866, 0.5, -0.5, 0.866) * vShellP / ${hv.toFixed(4)};
  vec2 ci = floor(cp), f = cp - ci;
  ivec2 ii = ivec2(ci);
  float rb = hash2i(ii);
  vec2 ctr = vec2(0.22 + 0.56 * hash3i(ivec3(ii, 7)), 0.22 + 0.56 * hash3i(ivec3(ii, 11)));
  float clump = vnoise2(vShellP * 3.1) * 0.6 + vnoise2(vShellP * 0.8 + 3.0) * 0.4;
  float len = (0.35 + 0.65 * rb) * mix(0.55, 1.15, clump);
  float rad = 0.55 * max(0.0, 1.0 - h / len);
  float foot = length(fwidth(vShellP)) / ${hv.toFixed(4)};
  float r = length(f - ctr);
  float aa = 0.5 * foot + 0.03;
  float mask = 1.0 - smoothstep(rad - aa, rad + aa, r);
  // Where blades are finer than a pixel, their mean coverage at this height.
  float mean = 0.85 * pow(max(0.0, 1.0 - h / mix(0.55, 1.15, clump)), 2.0);
  float a = mix(mask, mean, smoothstep(0.35, 1.2, foot));
  // The thatch at the root closes the ground.
  if (h < 0.01) a = 0.9;
  a *= cover;
  if (a < 0.01) discard;
  // Dark root to a yellow-green tip, a little per blade, dry and green patches.
  vec3 c = vShellCol * vec3(0.95, 1.03, 0.95) * (0.85 + 0.25 * fract(rb * 7.31));
  c = mix(c, c * vec3(1.5, 1.42, 0.62), smoothstep(0.3, 1.0, h) * 0.7);
  c *= mix(0.6, 1.0, smoothstep(0.0, 0.75, h));
  diffuseColor = vec4(c, a);
  gShellAlb = c;
  // The sun through the canopy above, clouds, the hills, and the projected
  // shadows of the tussocks and shrubs around.
  gShellSun = cloudShadow(vShellW) * vShell.w * mix(0.6, 1.0, h) * grassShadowAt(vViewPosition.z, 1.0);
}
`});import*as bt from"./vendor/three-0.187.0/three.module.js";function vv({quality:a="high",seed:e=9}={}){let t=performance.now(),o=a==="low",s=Object.entries(T3).map(([M,T],L)=>({id:M,k:L,...T,rho0:T.rho0*(o?.45:1),reach:o?T.reach.map(q=>q*.75):T.reach})),r=Zm(e,a),n=["position","normal","aBlade","aRoot","aSide","aCard"],i=Hm(),l={};for(let M of s){let T={density:{d0:M.d0,floor:M.floor,reach:M.reach},widen:M.widen,shadows:M.casts?i:null,cast:M.cast,bush:!!M.bush};M.lod&&M.lod.geos.forEach((L,q)=>{l[`${M.id}:${L}`]=bh(`grass-${L}`,{...T,lod:{band:M.lod.band,mode:q?"far":"near"}})});for(let L of M.geos||[])l[`${M.id}:${L}`]=bh(`grass-${L}`,{...T,lod:M.fadeIn?{band:M.fadeIn,mode:"far"}:null})}let c=(M,T)=>l[`${M.id}:${T}`],h=new bt.Group;h.name="grass";let d=lv(),u=new Map,f=(M,T,L)=>{let q=`${M}:${T},${L}`,Y=u.get(q);return Y||u.set(q,Y={grid:new Kl(T*M,L*M,M,R3),users:0,size:M,tx:T,tz:L}),Y},p=fv({groundAt:(M,T,L)=>f(32,Math.floor(M/32),Math.floor(T/32)).grid.sample(M,T,L)});h.add(p.mesh);let m=s.map(()=>new Map),g={tiles:0,meshes:0,buildMs:0,built:0},x=[],v=null,w=new bt.Vector3(1e9,0,0),S=new bt.Vector3,b=new bt.Vector3,y=new bt.Frustum,C=new bt.Matrix4,R=new bt.Sphere,E=!0;function k(M){for(let T of M.meshes){h.remove(T);for(let L of n)T.geometry.getAttribute(L)&&T.geometry.deleteAttribute(L);T.geometry.setIndex(null),T.geometry.dispose()}g.meshes-=M.meshes.length,M.meshes=[]}function B(M,T,L){k(L);let q=L.hasGrid&&u.get(`${M.tile}:${T}`);q&&--q.users<=0&&u.delete(`${M.tile}:${T}`),m[M.k].delete(T),g.tiles--}function W(M,T,L){let q=M.tile,Y=M.rho0*q*q;return{sp:M,tile:T,level:L,size:q,nMax:Y,n:Math.ceil(Y*L),i:0,r:We(ua(T.tx,T.tz,M.k*7919+e)*4294967296),grid:null,out:{},s:{}}}function I(M,T){let{sp:L,tile:q,size:Y,r:oe,out:ee,s:D}=M;if(!M.grid){let re=f(Y,q.tx,q.tz);if(q.hasGrid||(re.users++,q.hasGrid=!0),M.grid=re.grid,performance.now()>T)return!1}let Z=q.tx*Y,O=q.tz*Y,ae=L.cover==="ice";for(;M.i<M.n;M.i++){if((M.i&127)===0&&performance.now()>T)return!1;let re=Z+oe()*Y,se=O+oe()*Y,j=(M.i+.5)/M.nMax,te=oe()*E3,we=oe(),ne=oe();if(M.grid.sample(re,se,D),Math.abs(D.road)<6||D.nCrest<(ae?.3:.4)||ne>(ae?D.ice:L.gate?L.gate(D):D.cover*D.weight))continue;let xe=L.pick(D,oe,re,se);if(!xe)continue;let pe=ee[xe.geo]||=[],[Se,Ne,et]=xe.col||[D.r,D.g,D.b];pe.push(re,Fe(re,se)-.02,se,te,xe.sx,xe.sy,D.hx,D.hz,D.exposure,we,Se,Ne,et,j)}return K(M),!0}let U=new bt.Matrix4,G=new bt.Quaternion,X=new bt.Vector3,$=new bt.Vector3,V=new bt.Vector3(0,1,0),Q=14;function K(M){let{sp:T,tile:L,out:q}=M;k(L),L.level=M.level;let Y=0;for(let[oe,ee]of Object.entries(q)){let D=ee.length/Q;Y+=D;let Z=new Float32Array(D*16),O=new Float32Array(D*4),ae=new Float32Array(D*4),re=1/0,se=-1/0;for(let xe=0;xe<D;xe++){let pe=xe*Q;G.setFromAxisAngle(V,ee[pe+3]),X.set(ee[pe+4],ee[pe+5],ee[pe+4]),$.set(ee[pe],ee[pe+1],ee[pe+2]),U.compose($,G,X).toArray(Z,xe*16),O.set([ee[pe+6],ee[pe+7],ee[pe+8],ee[pe+9]],xe*4),ae.set([ee[pe+10],ee[pe+11],ee[pe+12],ee[pe+13]],xe*4),re=Math.min(re,ee[pe+1]),se=Math.max(se,ee[pe+1])}let j=new bt.InstancedBufferAttribute(Z,16),te=new bt.InstancedBufferAttribute(O,4),we=new bt.InstancedBufferAttribute(ae,4),ne=T.lod&&oe===T.id?T.lod.geos:[oe];for(let xe of ne){let pe=r[xe],Se=new bt.BufferGeometry;for(let ot of n)pe.getAttribute(ot)&&Se.setAttribute(ot,pe.getAttribute(ot));Se.setIndex(pe.index),Se.setAttribute("aInst",te),Se.setAttribute("aInstCol",we);let Ne=new bt.InstancedMesh(Se,c(T,xe),D);Ne.instanceMatrix=j;let et=T.tile/2;Ne.boundingSphere=new bt.Sphere(new bt.Vector3(L.tx*T.tile+et,(re+se)/2,L.tz*T.tile+et),et*Math.SQRT2+(se-re)/2+2.5),Ne.receiveShadow=!0,Ne.name=`grass-${xe}`,Ne.userData.lod=T.lod?T.lod.geos.indexOf(xe):-1,Ne.userData.casts=!!T.casts,Ne.userData.tile=L,Ne.userData.sp=T,h.add(Ne),L.meshes.push(Ne)}}g.meshes+=L.meshes.length,g.built++,L.count=Y,le(T,L)}function le(M,T){if(!M.lod)return;let[L,q]=H(M,T);for(let Y of T.meshes)Y.visible=Y.userData.lod===0?L<M.lod.band[1]+2:q>M.lod.band[0]-2}let _=0;function H(M,T){let L=T.tx*M.tile,q=T.tz*M.tile,Y=L+M.tile,oe=q+M.tile,ee=Math.max(L-w.x,0,w.x-Y),D=Math.max(q-w.z,0,w.z-oe),Z=Math.max(Math.abs(w.x-L),Math.abs(w.x-Y)),O=Math.max(Math.abs(w.z-q),Math.abs(w.z-oe));return[Math.hypot(ee,D,_),Math.hypot(Z,O,_)]}function F(M){w.copy(M.position),_=Math.max(0,w.y-Fe(w.x,w.z)-3),M.getWorldDirection(S),C.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),y.setFromProjectionMatrix(C),x=[];for(let T of s){let L=T.tile,q=T.reach[1],Y=Math.floor((w.x-q)/L),oe=Math.floor((w.x+q)/L),ee=Math.floor((w.z-q)/L),D=Math.floor((w.z+q)/L),Z=m[T.k],O=new Set;for(let ae=ee;ae<=D;ae++)for(let re=Y;re<=oe;re++){let se=`${re},${ae}`,j=Z.get(se)||{tx:re,tz:ae,level:0,meshes:[]},[te]=H(T,j);if(te>q)continue;R.center.set(re*L+L/2,Fe(re*L+L/2,ae*L+L/2),ae*L+L/2),R.radius=L*.75+40;let we=y.intersectsSphere(R);if(T.inView&&!we&&te>L&&!Z.has(se))continue;O.add(se);let ne=M3(T,Math.max(0,te-8)),xe=_3.find(pe=>pe>=ne-1e-6)??1;Z.has(se)||(Z.set(se,j),g.tiles++),le(T,j),j.level<xe&&x.push({sp:T,tile:j,level:xe,prio:te+(we?0:1e3)})}for(let[ae,re]of Z)O.has(ae)||H(T,re)[0]>q+L*.5&&B(T,ae,re)}for(let[T,L]of u){if(L.users>0)continue;let q=(L.tx+.5)*L.size,Y=(L.tz+.5)*L.size;Math.hypot(q-w.x,Y-w.z)>150&&u.delete(T)}x.sort((T,L)=>T.prio-L.prio),v&&!m[v.sp.k].has(`${v.tile.tx},${v.tile.tz}`)&&(v=null),v&&(x=x.filter(T=>T.tile!==v.tile))}function N(M,T){iv(T.position),d.update(M,T.position),(E||T.position.distanceTo(w)>2||T.getWorldDirection(b).dot(S)<.995)&&F(T);let L=performance.now();for(;v||x.length;){if(!v){let Y=x.shift();if(Y.tile.level>=Y.level)continue;v=W(Y.sp,Y.tile,Y.level),v.inView=Y.prio<1e3}let q=E&&v.inView?1/0:L+A3;if(!I(v,q))break;v=null}p.update(T),g.buildMs+=performance.now()-L,E=!1}let A=[];function P(M,T){if(A.length=0,h.userData.castShadows!==!1)for(let L of h.children)!L.visible||!L.userData.casts||!L.count||H(L.userData.sp,L.userData.tile)[0]<(L.userData.sp.cast||i.range)[1]&&A.push(L);i.render(M,T,A)}return h.userData.update=N,h.userData.renderShadows=P,h.userData.addContact=(M,T)=>i.addContact(M,T),h.userData.shadowsOff=()=>i.enable(!1),h.userData.shadowTarget=i.target,h.userData.pending=()=>x.length+(v?1:0)+p.pending(),h.userData.invalidate=()=>d.invalidate(),h.userData.stats=g,h.userData.counts=()=>{let M={};for(let T of h.children)T.visible&&T.isInstancedMesh&&(M[T.name]=(M[T.name]||0)+T.count);return M},g.setupMs=performance.now()-t,h}var E3,mv,ai,T3,_3,R3,A3,M3,gv=ve(()=>{Qt();_t();sa();ph();lh();yh();Kr();pv();E3=Math.PI*2,mv=a=>a<0?0:a>1?1:a,ai=["SCRUB_OLIVE","SCRUB_BROWN","SCRUB_GOLD","SCRUB_GREY","SCRUB_DARK"].map(Wr),T3={sod:{tile:32,rho0:2.5,d0:18,floor:.3,reach:[35,50],widen:1.5,geos:["fescue"],pick:(a,e)=>e()>.35+.65*a.exposure?null:{geo:"fescue",sx:1.1+.5*e(),sy:(1-.45*a.exposure)*(.7+.4*e())}},ice:{tile:32,rho0:18,d0:15,floor:.3,reach:[22,32],widen:1.4,geos:["ice"],cover:"ice",pick:(a,e)=>({geo:"ice",sx:.9+.5*e(),sy:(1-.3*a.exposure)*(.8+.4*e())})},tuft:{tile:128,rho0:.6,d0:60,floor:.25,reach:[420,520],fadeIn:[26,44],widen:2,geos:["tuft"],inView:!0,pick:(a,e)=>({geo:"tuft",sx:1+.4*e(),sy:1.1*(1-.4*a.exposure)*(.8+.5*a.moisture)})},straw:{tile:64,rho0:3,d0:40,floor:.2,reach:[200,260],widen:3,casts:!0,lod:{geos:["strawNear","strawFar"],band:[35,60]},pick:(a,e)=>{let t=Ta(.2,.5,a.dryness+.45*(a.straw-.5));return e()>t*(1-.6*a.moisture)?null:{geo:"straw",sx:1,sy:(1-.5*a.exposure)*(1+.25*a.moisture)*(.8+.4*e())}}},reed:{tile:64,rho0:1.2,d0:120,floor:.35,reach:[270,340],widen:1.5,casts:!0,lod:{geos:["reedNear","reedFar"],band:[25,45]},pick:(a,e)=>{if(e()>mv(-.08+1.15*a.moisture)*(1-.35*a.exposure))return null;let t=1.3*(.75+.5*e())*(1-.35*a.exposure)*(1+.25*a.moisture);return{geo:"reed",sx:t*(.9+.3*e()),sy:t}}},native:{tile:64,rho0:1.8,d0:45,floor:.3,reach:[140,180],widen:1.5,casts:!0,geos:["needle","fescue"],pick:(a,e)=>{let t=.15+.85*a.exposure,o=.35*mv(1-1.5*a.moisture)*(1-a.exposure),s=e()*1.2;return s<t?{geo:"fescue",sx:1.2*(.9+.4*e()),sy:1.2*(1-.4*a.exposure)*(.8+.4*e())}:s<t+o?{geo:"needle",sx:1.6*(.9+.3*e()),sy:1.5*(.8+.4*e())}:null}},scrub:{tile:64,rho0:.55,d0:160,floor:.38,reach:[380,470],widen:1.35,inView:!0,casts:!0,cast:[32,46],bush:!0,lod:{geos:["scrubNear","scrubFar"],band:[16,32]},gate:a=>a.cover*a.scrub*Ta(6,10,a.road),pick:(a,e)=>{let t=e()<.04+.3*a.moisture,o=e(),s=t?ai[4].clone():ai[0].clone().lerp(ai[1],o).lerp(ai[2],Math.max(0,a.dryness-.3)*e()).lerp(ai[3],.35*e());s.multiplyScalar(.85+.3*e());let r=t?1+.6*e():.55+1*e()**1.5;return{geo:"scrub",sx:r,sy:(t?1.1:.62+.15/r)*r*(.8+.4*e())*(1-.3*a.exposure),col:[s.r,s.g,s.b]}}},pampas:{tile:64,rho0:.06,d0:200,floor:.5,reach:[260,320],widen:1,casts:!0,geos:["pampas"],gate:a=>a.cover,pick:(a,e,t,o)=>{let s=Math.abs(a.road);return s<6.3||s>10||Ge(t/45,o/45+7)<.55?null:{geo:"pampas",sx:.9+.3*e(),sy:.9+.25*e()}}}},_3=[.2,.35,.55,.8,1],R3=16,A3=4,M3=(a,e)=>{let t=e/a.d0;return Math.max(a.floor,1/(1+t*t))*(1-Ta(a.reach[0],a.reach[1],e))}});import*as Ct from"./vendor/three-0.187.0/three.module.js";function C3(a){let e=Math.min(1,Math.max(0,(a-218)/16)),t=Math.min(1,Math.max(0,(a-322)/16)),o=r=>r*r*(3-2*r);return 1-.72*(o(e)*(1-o(t)))}function wv({quality:a="high"}={}){let e=xv[a]||xv.high,t=performance.now(),o=bp({cx:Ke.x,cz:Ke.z,bounds:_h,nTheta:e.nTheta,nR:e.nR,s0:e.s0,density:C3}),{nTheta:s,nR:r}=o,n=r+1,i=s*n,l=new Float32Array(i*3),c=new Float32Array(i),h=new Float32Array(i*4),d=new Float32Array(i*4),u={};for(let _=0;_<s;_++){let H=o.cos[_],F=o.sin[_];for(let N=0;N<=r;N++){let A=o.radius(_,N),P=o.cx+H*A,M=o.cz+F*A;Pt(P,M,u);let T=_*n+N;l[T*3]=P,l[T*3+1]=u.y,l[T*3+2]=M,c[T]=u.y,h[T*4]=u.n-u.toeN,h[T*4+1]=u.n-u.crestN,h[T*4+2]=u.roadDist,h[T*4+3]=u.n,d[T*4]=u.headland,d[T*4+1]=u.rock,d[T*4+2]=u.canyon,d[T*4+3]=u.bluffH}}let f=performance.now(),p=new Float32Array(i*3);for(let _=0;_<s;_++){let H=(_+1)%s*n,F=(_-1+s)%s*n,N=_*n;for(let A=1;A<=r;A++){let P=N+A,M=N+Math.min(r,A+1),T=N+A-1,L=l[M*3]-l[T*3],q=l[M*3+1]-l[T*3+1],Y=l[M*3+2]-l[T*3+2],oe=H+A,ee=F+A,D=l[oe*3]-l[ee*3],Z=l[oe*3+1]-l[ee*3+1],O=l[oe*3+2]-l[ee*3+2],ae=Z*Y-O*q,re=O*L-D*Y,se=D*q-Z*L;re<0&&(ae=-ae,re=-re,se=-se);let j=Math.hypot(ae,re,se)||1;p[P*3]=ae/j,p[P*3+1]=re/j,p[P*3+2]=se/j}}{let H=o.cx,F=o.cz,N=(Fe(H+.25,F)-Fe(H-.25,F))/(2*.25),A=(Fe(H,F+.25)-Fe(H,F-.25))/(2*.25),P=Math.hypot(N,1,A);for(let M=0;M<s;M++){let T=M*n;p[T*3]=-N/P,p[T*3+1]=1/P,p[T*3+2]=-A/P}}let m=new Uint32Array(s*r*6),g=0;for(let _=0;_<s;_++){let H=_*n,F=(_+1)%s*n;for(let N=0;N<r;N++){let A=H+N,P=H+N+1,M=F+N,T=F+N+1;m[g++]=A,m[g++]=M,m[g++]=P,m[g++]=P,m[g++]=M,m[g++]=T}}let x=new Ct.BufferGeometry;x.setAttribute("position",new Ct.BufferAttribute(l,3)),x.setAttribute("normal",new Ct.BufferAttribute(p,3)),x.setAttribute("aGeo0",new Ct.BufferAttribute(h,4)),x.setAttribute("aGeo1",new Ct.BufferAttribute(d,4)),x.setIndex(new Ct.BufferAttribute(m,1)),x.computeBoundingSphere();let v=performance.now();wp(x);let w=performance.now(),[S,b,y,C]=_h,R=e.mapW,E=e.mapH,k=new Uint16Array(R*E);yp(o,c,_h,R,E,(_,H)=>{k[_]=L3(H)});let B=new Ct.DataTexture(k,R,E,Ct.RedFormat,Ct.HalfFloatType);B.minFilter=Ct.LinearFilter,B.magFilter=Ct.LinearFilter,B.wrapS=B.wrapT=Ct.ClampToEdgeWrapping,B.generateMipmaps=!1,B.colorSpace=Ct.NoColorSpace,B.needsUpdate=!0;let W=new Ct.Vector4(S,b,y,C);he.uHeightMap.value=B,he.uHeightBounds.value.copy(W);let I=performance.now(),U=new Ct.Mesh(x,Gm());U.name="terrain",U.receiveShadow=!0,U.castShadow=!1,U.frustumCulled=!1,U.onBeforeRender=(_,H)=>{pl(_,H),ql(_)};let G=performance.now(),X=Vm(),$=$m(),V=performance.now(),Q=vv({quality:a}),K=performance.now();U.add(X,$,Q),X.traverse(_=>{_.isMesh&&Q.userData.addContact(_,{range:null,maxAlong:320})}),$.traverse(_=>{_.isMesh&&_.castShadow&&Q.userData.addContact(_)});let le={vertices:i,triangles:m.length/3,sampleMs:f-t,meshMs:v-f,shoreMs:w-v,heightMapMs:I-w,propsMs:V-G,grassMs:K-V,totalMs:I-t+(K-G),trees:X.userData.counts,grass:Q.userData.stats};return{mesh:U,heightMap:B,bounds:W,grid:o,stats:le,grass:Q}}function L3(a){bv[0]=a;let e=k3[0],t=e>>>16&32768,o=(e>>>23&255)-112;return o<=0?t:o>30?t|31744:t|(o<<10)+((e&8388607)+4096>>>13)}var _h,xv,bv,k3,yv=ve(async()=>{Lt();_t();qo();Sp();await Bm();qm();await jm();gv();jo();await jr();_h=[-3500,-7e3,6e3,13e3],xv={high:{nTheta:2048,nR:511,s0:.4,mapW:2048,mapH:4096},low:{nTheta:1024,nR:255,s0:.6,mapW:1024,mapH:2048}};bv=new Float32Array(1),k3=new Uint32Array(bv.buffer)});import*as yt from"./vendor/three-0.187.0/three.module.js";function Yl(a,e,t,o,s,r,n){let i=[],l=s/r;for(let c=0;c<=r;c++)i.push([e,t,o]),o+=(a()-.5)*.6+n,e+=Math.cos(o)*l,t+=Math.sin(o)*l;return i}function P3(a,e,t,o,s,r){let n=t.length-1,i=8,l=a.pos.length/3;for(let h=0;h<=n;h++){let d=h/n,u=.008+.012*Math.pow(d,1.3),[f,p,m]=t[h],g=-Math.sin(m),x=Math.cos(m),v=o.stipe.clone().lerp(o.stipeTop,d),w=u*.85+.001+r(f,p)*.6;for(let S=0;S<=i;S++){let b=S/i*Xs,y=Math.cos(b)*u,C=Math.sin(b)*u*.85,R=C<-u*.3&&e()<s?v.clone().lerp(Sv,.6):v;a.v(f+g*y,w+C,p+x*y,R,0)}}let c=i+1;for(let h=0;h<n;h++)for(let d=0;d<i;d++){let u=l+h*c+d,f=u+1,p=u+c,m=p+1;a.idx.push(u,f,p,f,m,p)}}function D3(a,e,t,o,s,r,n){let i=new yt.SphereGeometry(r,12,8);i.scale(1.5,.85,1),i.rotateY(-s),i.translate(e,t+r*.6,o);let l=i.attributes.position,c=a.pos.length/3;for(let h=0;h<l.count;h++)a.v(l.getX(h),l.getY(h),l.getZ(h),n.bulb,.3);for(let h=0;h<i.index.count;h++)a.idx.push(c+i.index.getX(h))}function Rh(a,e,t,o,s,r,n,i,l,c,h){let d=t.length-1,u=a.pos.length/3,f=e()*Xs,p=30+25*e(),m=e()*Xs,g=3+4*e();for(let x=0;x<=d;x++){let v=x/d,[w,S,b]=t[x],y=-Math.sin(b),C=Math.cos(b),R=o(v)/2,E=i*Math.max(0,Math.sin(v*g+m))**2,k=i*.6*Math.sin(v*g*.7+m),B=.003+r+n(w,S)+E,W=v*p,I=l*Math.sin(W+f),U=l*Math.sin(W*1.13+f+1.7),G=e()<h?s.clone().lerp(Sv,.5):s;a.v(w-y*R,B+Math.max(0,I)-k*R*4,S-C*R,G,c),a.v(w,B+l*.15,S,G,c),a.v(w+y*R,B+Math.max(0,U)+k*R*4,S+C*R,G,c)}for(let x=0;x<d;x++){let v=u+x*3;a.idx.push(v,v+3,v+1,v+1,v+3,v+4,v+1,v+4,v+2,v+2,v+4,v+5)}}function z3(a,e){let t=We(a*37+11),o=new Ah,s=0,r=[],n=(h,d)=>{let u=0;for(let[f,p,m,g]of r)u=Math.max(u,g*Math.exp(-(((h-f)**2+(d-p)**2)/(m*m))));return u},i=1+Math.floor(t()*2.6),l=[];for(let h=0;h<i;h++){let d=(t()-.5)*.8,u=(t()-.5)*.8;r.push([d+(t()-.5)*.3,u+(t()-.5)*.3,.35+.35*t(),.1+.18*t()]),l.push([d,u])}for(let[h,d]of l){let u=2.5+3.5*t(),f=Yl(t,h,d,t()*Xs,u,40,(t()-.5)*.3).reverse().map(([g,x,v])=>[g,x,v+Math.PI]);P3(o,t,f,e,.35,n);let p=f[f.length-1][2],m=14+Math.floor(t()*12);for(let g=0;g<m;g++){let x=1+2*t(),v=.1+.1*t(),w=p+(t()-.5)*3,S=Yl(t,h+Math.cos(w)*.05,d+Math.sin(w)*.05,w,x,22,(t()-.5)*.35);s+=.004,Rh(o,t,S,b=>v*(.3+.7*Math.sin(Math.PI*Math.min(1,.15+b*.95))),e.blade[g%3],s,n,.02+.06*t(),.008+.016*t(),1,.25)}D3(o,h,n(h,d)+s,d,p,.04+.025*t(),e)}for(let h=0;h<3;h++){let d=Yl(t,t()-.5,t()-.5,t()*Xs,1+1.5*t(),18,(t()-.5)*.3);s+=.003,Rh(o,t,d,()=>.016,e.boa,s,n,.03,.003,.4,.3)}let c=4+Math.floor(t()*5);for(let h=0;h<c;h++){let d=Yl(t,(t()-.5)*1.5,(t()-.5)*1.5,t()*Xs,.5+.8*t(),10,(t()-.5)*.4);s+=.002,Rh(o,t,d,()=>.006,e.eel,s,n,.01,.002,1,.2)}return o.geometry()}function H3(a){let e=new yt.MeshPhysicalMaterial({color:16777215,vertexColors:!0,side:yt.DoubleSide,metalness:0,roughness:a?.5:.75,clearcoat:a?.6:.15,clearcoatRoughness:a?.16:.4});e.name=a?"kelp-fresh":"kelp-dry";let t=a?1:.25;return e.onBeforeCompile=o=>{Object.assign(o.uniforms,Ua(),{uSunColor:he.uSunColor}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute float aThin;
varying float vThin;
varying vec3 vKelpWPos;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
{
  vec4 wp = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  wp = instanceMatrix * wp;
#endif
  vKelpWPos = (modelMatrix * wp).xyz;
  vThin = aThin;
}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunColor;
varying float vThin;
varying vec3 vKelpWPos;
${Va}
float gKelpSun;`).replace("#include <color_fragment>",`#include <color_fragment>
gKelpSun = cloudShadow(vKelpWPos) * terrainShadow(vKelpWPos, vec3(0.0, 1.0, 0.0), uSunDir);`).replace("#include <lights_fragment_begin>",qa("gKelpSun")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{
  // Thin blades glow amber when the low sun shines through them.
  vec3 V = normalize(cameraPosition - vKelpWPos);
  float fwd = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 4.0);
  totalEmissiveRadiance += uSunColor * diffuseColor.rgb * vec3(1.0, 0.85, 0.45) * vThin * (0.12 + 0.5 * fwd) * ${t.toFixed(2)} * 0.5 * gKelpSun / PI;
}`),Fa(o)},e.customProgramCacheKey=()=>`beach-kelp-${a?"f":"d"}-v4`,e}function N3(a){let e=Po(a);return{x:e.x,nx:e.nx,nz:e.nz}}function Ev({seed:a=1}={}){let e=new yt.Group;e.name="kelp-wrack";let t=We(a*211+3),o=[];for(let h=0;h<26;h++){let d=h===0?Ke.z-7:t()<.5?Ke.z+(t()-.5)*420:aa[0]+40+t()*(aa[1]-aa[0]-80);o.push({z:d,count:2+Math.floor(t()*4)})}let s={fresh:[],dry:[]};for(let h of o)for(let d=0;d<h.count;d++){let u=t()<.55,f=h.z+(t()-.5)*5,p=N3(f),m=u?1.45+.3*t():1.75+.35*t(),g=4;for(let x=0;x<80&&!(Fe(p.x+p.nx*g,f+p.nz*g)>m);x++)g+=.5;g+=(t()-.5)*1.5,s[u?"fresh":"dry"].push({x:p.x+p.nx*g,z:f+p.nz*g,yaw:t()*Xs,sc:.8+.4*t()})}let r=new yt.Matrix4,n=new yt.Quaternion,i=new yt.Vector3,l=new yt.Vector3,c=new yt.Vector3(0,1,0);for(let[h,d]of Object.entries(s)){let u=h==="fresh",f=H3(u),p=[0,1,2,3].map(m=>z3(a*10+m+(u?0:50),F3[h]));p.forEach((m,g)=>{let x=d.filter((w,S)=>S%p.length===g);if(!x.length)return;let v=new yt.InstancedMesh(m,f,x.length);x.forEach((w,S)=>{let b=Fe(w.x,w.z),y=Fe(w.x+.5,w.z)-Fe(w.x-.5,w.z),C=Fe(w.x,w.z+.5)-Fe(w.x,w.z-.5);n.setFromUnitVectors(c,new yt.Vector3(-y,1,-C).normalize()),n.multiply(new yt.Quaternion().setFromAxisAngle(c,w.yaw)),i.set(w.sc,1,w.sc),l.set(w.x,b,w.z),v.setMatrixAt(S,r.compose(l,n,i))}),v.name=`kelp-${h}`,v.castShadow=!0,v.receiveShadow=!0,v.computeBoundingSphere(),e.add(v)})}return e}var Xs,ca,F3,Sv,Ah,Tv=ve(()=>{Lt();Qt();_t();Ko();jo();Xs=Math.PI*2,ca=a=>new yt.Color(a),F3={fresh:{stipe:ca("#3E3018"),stipeTop:ca("#56421E"),bulb:ca("#634C24"),blade:[ca("#5A4620"),ca("#6A5224"),ca("#4E3E1C")],boa:ca("#33281A"),eel:ca("#4E5228")},dry:{stipe:ca("#33281A"),stipeTop:ca("#3E3020"),bulb:ca("#4A3A22"),blade:[ca("#2E2416"),ca("#3A2C18"),ca("#2A2014")],boa:ca("#241C12"),eel:ca("#4A4630")}},Sv=ca("#B8A27A"),Ah=class{constructor(){this.pos=[],this.col=[],this.thin=[],this.idx=[]}v(e,t,o,s,r){return this.pos.push(e,t,o),this.col.push(s.r,s.g,s.b),this.thin.push(r),this.pos.length/3-1}geometry(){let e=new yt.BufferGeometry;return e.setAttribute("position",new yt.Float32BufferAttribute(this.pos,3)),e.setAttribute("color",new yt.Float32BufferAttribute(this.col,3)),e.setAttribute("aThin",new yt.Float32BufferAttribute(this.thin,1)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}}});import*as Be from"./vendor/three-0.187.0/three.module.js";function Cv(a){let e=Math.abs(a.y)<.9?new Be.Vector3(0,1,0):new Be.Vector3(1,0,0),t=new Be.Vector3().crossVectors(a,e).normalize(),o=new Be.Vector3().crossVectors(t,a).normalize();return[t,o]}function Mh(a,e){let{nu:t,nt:o,length:s,seed:r}=e,n=e.kind??Qs.WOOD,i=a.count,l=new Be.Vector3,c=new Be.Vector3,h=null,d=null,u=[],f=e.unitWrap?1:Math.max(1,Math.round(Zs*e.radius(.5,0)/W3[n]));for(let g=0;g<=t;g++){let x=g/t;e.centre(x,l),e.tangent(x,c),h?(h.addScaledVector(c,-h.dot(c)).normalize(),d.crossVectors(h,c).normalize()):[h,d]=Cv(c),u.push([h.clone(),d.clone()]);let v=x*s,w=e.plate?-1:e.tipOnly?(s-v)*4:Math.min(v,s-v);for(let S=0;S<=o;S++){let b=S/o*Zs,y=e.radius(x,b);Ys.copy(l).addScaledVector(h,Math.cos(b)*y).addScaledVector(d,Math.sin(b)*y),a.vert(Ys,v,b*e.radius(x,0),r,w,[S/o*f,0,0,n])}}let p=o+1;for(let g=0;g<t;g++)for(let x=0;x<o;x++){let v=i+g*p+x,w=v+1,S=v+p,b=S+1;a.idx.push(v,S,w,w,S,b)}let m=(g,x)=>{e.centre(g,l),e.tangent(g,c);let v=Math.round(g*t),w=i+v*p,[S,b]=u[v],y=e.radius(g,0),C=n===Qs.ROOT?n:Qs.END;_v.copy(l).addScaledVector(c,(x?1:-1)*-.25*y);let R=a.vert(_v,g*s,0,r,0,[0,0,0,C]),E=a.count;for(let k=0;k<=o;k++){let B=(w+k)*3;Ys.set(a.pos[B],a.pos[B+1],a.pos[B+2]);let W=Ys.x-l.x,I=Ys.y-l.y,U=Ys.z-l.z,G=(W*S.x+I*S.y+U*S.z)/(2*y),X=(W*b.x+I*b.y+U*b.z)/(2*y);a.vert(Ys,g*s,0,r,0,[0,G,X,C])}for(let k=0;k<o;k++)x?a.idx.push(R,E+k+1,E+k):a.idx.push(R,E+k,E+k+1)};e.capStart&&m(0,!1),e.capEnd&&m(1,!0)}function kv(a,{p0:e,dir:t,L:o,R:s,seed:r,taper:n,bow:i,rootWad:l,unitWrap:c=!1}){let h=We(r*7919+13),[d,u]=Cv(t),f=i*o,p=h()*Zs,m=[],g=Math.floor(o/1.8*h());for(let R=0;R<g;R++)m.push([.1+.8*h(),h()*Zs,.18+.25*h()]);let x=h()*100,v=l?1.2:.25*h(),w=(R,E)=>{let k=1-(1-n)*Math.pow(R,1.3);k*=1+v*Math.exp(-(R*o)/(1.6*s+.3)),k*=1+.1*Math.cos(2*E+3*Ge(R*o*.3+x,1))+.08*(Ge(R*o*.8+x,E*1.6)-.5)+.06*(Ge(R*o*3+x,E*3)-.5);for(let[B,W,I]of m){let U=(R-B)*o/s,G=Math.atan2(Math.sin(E-W),Math.cos(E-W));k+=I*Math.exp(-(U*U)*2.5-G*G*6)}return R>.97&&(k*=1-.25*Ge(E*3+x,5)),s*k},S=(R,E)=>E.copy(e).addScaledVector(t,R*o).addScaledVector(d,f*Math.sin(Math.PI*R)*Math.cos(p)).addScaledVector(u,f*Math.sin(Math.PI*R)*Math.sin(p)),b=(R,E)=>{let k=new Be.Vector3,B=new Be.Vector3;return S(Math.max(0,R-.01),k),S(Math.min(1,R+.01),B),E.subVectors(B,k).normalize()},y=Math.min(48,Math.max(10,Math.round(o/.3))),C=s>.35?18:14;Mh(a,{nu:y,nt:C,length:o,seed:r,centre:S,tangent:b,radius:w,capStart:!l,capEnd:!0,unitWrap:c}),l&&O3(a,{p0:e,dir:t,R:s,seed:r,r:h,e1:d,e2:u})}function O3(a,{p0:e,dir:t,R:o,seed:s,r,e1:n,e2:i}){let l=o*(2.6+.8*r())+.3,c=o*2,h=r()*50;Mh(a,{nu:6,nt:30,length:c,seed:s+.11,plate:!0,kind:Qs.ROOT,centre:(p,m)=>m.copy(e).addScaledVector(t,(p-.7)*c),tangent:(p,m)=>m.copy(t),radius:(p,m)=>l*(.6+.5*Ge(m*2.2+h,p*2)+.25*Ge(m*6+h,p*4+2)+.1*Ge(m*15+h,p*6))*(.45+.55*Math.sin(Math.PI*Math.min(1,.25+p*1.1)*.62+.3)),capStart:!0,capEnd:!1});let d=26+Math.floor(r()*12),u=1.3*o+.5,f=(p,m,g,x,v,w,S)=>{let b=r()*Zs,y=[];for(let R=0;R<=8;R++){let E=R/8;y.push(p.clone().addScaledVector(m,g*E).addScaledVector(t,-g*v*E*E*.5).addScaledVector(n,.12*g*Math.sin(E*5+b)*E).addScaledVector(i,.12*g*Math.cos(E*4+b)*E))}let C=new Be.CatmullRomCurve3(y);if(Mh(a,{nu:9,nt:S?5:7,length:g,seed:w,centre:(R,E)=>E.copy(C.getPoint(R)),tangent:(R,E)=>E.copy(C.getTangent(R)),radius:R=>x*Math.pow(1-.9*R,1.4)+.01,capStart:!1,capEnd:!0,tipOnly:!0,kind:Qs.ROOT}),!S){let R=1+Math.floor(r()*3);for(let E=0;E<R;E++){let k=.35+.5*r(),B=C.getPoint(k),W=C.getTangent(k),U=new Be.Vector3().crossVectors(W,t).normalize().multiplyScalar(r()<.5?1:-1).addScaledVector(W,.8).normalize();f(B,U,g*(.3+.3*r()),x*(.35+.2*r())*(1-.8*k),v*.5,w+.5+E,1)}}};for(let p=0;p<d;p++){let m=p/d*Zs+r()*.4,g=new Be.Vector3().addScaledVector(n,Math.cos(m)).addScaledVector(i,Math.sin(m)).addScaledVector(t,(r()-.6)*.5).normalize(),x=e.clone().addScaledVector(g,l*(.3+.5*r())).addScaledVector(t,-.45*c);f(x,g,u*(.4+.6*r()),o*(.18+.22*r()),.2+.6*r(),s+p*.37,0)}}function Lv(a){let e=Po(a);return{x:e.x,z:a,nx:e.nx,nz:e.nz,tx:-e.nz,tz:e.nx}}function G3(a){let e=Math.exp(-((a/140)**2)),t=Math.exp(-(((a+165)/35)**2)),o=Math.exp(-(((a-520)/70)**2)),s=Math.exp(-(((a+820)/90)**2));return .06+.22*e+.45*t+.12*o+.1*s}function Fv(a,e,t,o){let s=(h,d,u)=>{let f=u[0]-d[0],p=u[1]-d[1],m=Math.max(0,Math.min(1,((h[0]-d[0])*f+(h[1]-d[1])*p)/(f*f+p*p||1)));return Math.hypot(h[0]-d[0]-f*m,h[1]-d[1]-p*m)},r=(h,d,u)=>(d[0]-h[0])*(u[1]-h[1])-(d[1]-h[1])*(u[0]-h[0]),n=r(a,e,t),i=r(a,e,o),l=r(t,o,a),c=r(t,o,e);return n*i<0&&l*c<0?0:Math.min(s(a,t,o),s(e,t,o),s(t,a,e),s(o,a,e))}function B3(a=1){let e=We(a),t=[],o={},s=aa[0]+25;for(;s<aa[1]-15;){s+=-Math.log(1-e())/G3(s);let r=Lv(s);Pt(r.x+r.nx*10,s,o);let n=o.toeN;if(n<6)continue;let i=3+12*Math.pow(e(),2),l=Math.min(1.2,Math.max(.3,.22+i*.05+(e()-.3)*.3)),c=l/2,h=i>6&&l>.6&&e()<.3,d=n-1-c-Math.min(n*.45,12)*Math.pow(e(),1.7),u=(e()-.5)*.7;e()<.18&&(u=(e()<.5?1:-1)*(.9+.6*e()));let f=Math.cos(u),p=Math.sin(u),m=r.tx*f+r.nx*p,g=r.tz*f+r.nz*p,x=r.x+r.nx*d,v=s+r.nz*d,w=[x-m*i/2,v-g*i/2],S=[x+m*i/2,v+g*i/2],b=Pt(w[0],w[1],{}),y=Pt(S[0],S[1],{});if(b.n>b.toeN-.3-c||y.n>y.toeN-.3-c||b.n<8||y.n<8)continue;let C=null,R=!1;for(let E of t){let k=Fv(w,S,E.a,E.b);if(k<c+E.R+.1)if(!C&&k===0&&e()<.65&&!E.support)C=E;else{R=!0;break}}R||t.push({a:w,b:S,L:i,R:c,rootWad:h,support:C,seed:t.length+1,taper:.55+.3*e(),bow:.01+.03*e()})}return t}function Rv(a,e){let{a:t,b:o,L:s,R:r}=e,n=[t,o].map(([f,p])=>Fe(f,p)),i=n[0]+r*.55,l=n[1]+r*.55*(1-.3),c=0;for(let f=1;f<8;f++){let p=f/8,m=Fe(t[0]+(o[0]-t[0])*p,t[1]+(o[1]-t[1])*p)+r*.5*(1-.3*p);c=Math.max(c,m-(i+(l-i)*p))}if(i+=c,l+=c,e.support){let f=e.support,p=Av(t,o,f.a,f.b),m=f.y0+(f.y1-f.y0)*Av(f.a,f.b,t,o)+f.R*.85+r;if(p<.5){let g=(m-l)/Math.max(.15,1-p);i=l+g}else{let g=(m-i)/Math.max(.15,p);l=i+g}}e.y0=i,e.y1=l,e.ground0=n[0],e.ground1=n[1];let h=new Be.Vector3(t[0],i,t[1]),d=new Be.Vector3(o[0]-t[0],l-i,o[1]-t[1]),u=d.length();d.divideScalar(u),kv(a,{p0:h,dir:d,L:u,R:r,seed:e.seed,taper:e.taper,bow:e.bow,rootWad:e.rootWad})}function Av(a,e,t,o){let s=e[0]-a[0],r=e[1]-a[1],n=o[0]-t[0],i=o[1]-t[1],l=s*i-r*n;return Math.abs(l)<1e-9?.5:Math.max(0,Math.min(1,((t[0]-a[0])*i-(t[1]-a[1])*n)/l))}function U3(){return qa("gWoodSun").replace(/(getDirectionalLightInfo\( directionalLight, directLight \);[\s\S]*?RE_Direct\([^;]*\);)/,`$1
		if (gWoodRough >= 0.0 && gWoodKind < 0.5) gWoodGlint += directLight.color * txGlint(txWoodC, gWoodUV, gWoodDx, gWoodDy, txWoodRes, gWoodTBN, directLight.direction, geometryViewDir, txWoodGlintP, txWoodGlintK.x, txWoodGlintK.y);`)}function Mv({instanced:a,grounded:e=!1}){let t=new Be.MeshPhysicalMaterial({color:16777215,roughness:.85,metalness:0,clearcoat:1,clearcoatRoughness:.2,anisotropy:1,sheen:1,sheenRoughness:.45,sheenColor:new Be.Color(.8,.8,.76)});return t.name=a?"driftwood-instanced":"driftwood",t.onBeforeCompile=o=>{Object.assign(o.uniforms,Ua(),It),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aLog;
attribute vec4 aTex;
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vLog;
varying vec4 vTex;
varying float vGround;
#ifdef WOOD_GROUNDED
attribute float aGround;
#endif`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
{
  vec4 wp = vec4(transformed, 1.0);
  vec3 wn = objectNormal;
#ifdef USE_INSTANCING
  wp = instanceMatrix * wp;
  // Inverse transpose of a rotation with per-axis scale.
  mat3 im = mat3(instanceMatrix);
  wn = im * (wn / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2])));
#endif
  vWPos = (modelMatrix * wp).xyz;
  vWNrm = normalize(mat3(modelMatrix) * wn);
  vLog = aLog;
  vTex = aTex;
#ifdef WOOD_GROUNDED
  vGround = aGround;
#else
  vGround = 10.0;
#endif
#ifdef USE_INSTANCING
  // Instances share one unit geometry: scale the grain coordinates to metres
  // and offset them by the instance origin.
  vLog.x *= length(instanceMatrix[0].xyz);
  vLog.y *= length(instanceMatrix[1].xyz);
  vLog.w *= length(instanceMatrix[0].xyz);
  vLog.z += dot(instanceMatrix[3].xyz, vec3(0.37, 0.11, 0.53));
  // Unit geometry wraps one tile around: make it whole tiles at this size.
  vTex.x *= max(1.0, floor(6.2832 * length(instanceMatrix[1].xyz) / 0.8 + 0.5));
#endif
}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
${I3}`).replace("#include <normal_fragment_begin>",`#define vUv gWoodUV
#include <normal_fragment_begin>
#undef vUv`).replace("#include <color_fragment>",`#include <color_fragment>
float woodH;
{
  float along = vLog.x, around = vLog.y, seed = vLog.z, endD = vLog.w;
  vec2 q = vec2(along, around) + seed * 17.0;
  // Weathered grain: streaks along the axis at several scales, and
  // patches where the surface has eroded to a rougher, darker texture.
  float g = vnoise2(q * vec2(0.5, 7.0)) * 0.5 + vnoise2(q * vec2(1.7, 22.0)) * 0.3 + vnoise2(q * vec2(5.0, 60.0)) * 0.2;
  float weather = smoothstep(0.35, 0.75, vnoise2(q * vec2(0.25, 1.2) + 9.0));
  // Checks: deep dark splits along the grain, and finer cracks.
  float ck = abs(vnoise2(q * vec2(0.2, 2.6) + 5.0) - 0.5);
  float check = 1.0 - smoothstep(0.0, 0.03 + 0.02 * weather, ck);
  float fck = abs(vnoise2(q * vec2(0.9, 11.0) + 2.0) - 0.5);
  float fineCheck = (1.0 - smoothstep(0.0, 0.05, fck)) * 0.6;
  float hs = fract(sin(seed * 12.9898) * 43758.5453);
  vec3 c = mix(C_SILVER, C_SILVER_WARM, hs);
  // A few logs are fresher, browner.
  c = mix(c, C_WOOD_BROWN, smoothstep(0.8, 0.95, hs) * 0.85);
  c *= 0.55 + 0.45 * g - 0.12 * weather;
  c = mix(c, C_WOOD_DARK * 0.35, max(check * 0.85, fineCheck * 0.5));
  // Darker end grain and broken ends, and undersides stained by damp sand.
  if (endD < 0.0) {
    // Root plate: tangled roots packed with sand and soil.
    float soil = smoothstep(0.35, 0.65, vnoise2(q * vec2(3.0, 3.0)));
    c = mix(c * 0.8, C_SAND_STAIN * 0.45, 0.35 + 0.4 * soil);
  } else {
    c = mix(c, C_WOOD_DARK * 0.7, (1.0 - smoothstep(0.05, 0.6, endD)) * 0.7);
  }
  float under = smoothstep(0.15, -0.75, vWNrm.y);
  c = mix(c, C_SAND_STAIN * 0.5, under * 0.55);
  // Damp sand caked on where the log sits in the beach.
  c = mix(c, C_SAND_STAIN * 0.6, (1.0 - smoothstep(0.0, 0.12, vGround)) * 0.6);
  float fw = clamp(0.004 / max(fwidth(along) + fwidth(around), 1e-4), 0.0, 1.0);
  woodH = 0.006 * g + 0.004 * weather * g - (0.007 * check + 0.002 * fineCheck) * fw;
  gWoodAO = 1.0; gWoodRough = -1.0;
  if (uTxOn > 0.5) {
    // Baked sets: weathered driftwood (damp on the underside, same relief),
    // end grain on the caps, redwood root fibre on root wads.
    int kind = int(vTex.w + 0.5);
    TxSample t;
    gWoodKind = float(kind);
    if (kind == 1) {
      float zoom = 0.7 + 0.3 * fract(seed * 7.13);
      gWoodUV = vTex.yz * zoom + 0.5;
      t = txSample(txWoodEndA, txWoodEndB, gWoodUV);
      txAddC(t, txTex(txWoodEndC, gWoodUV));
    } else if (kind == 2) {
      gWoodUV = txApply(txInstanceXform(seed, 1), vec2(along / txRootSize.x, vTex.x));
      t = txSample(txRootA, txRootB, gWoodUV);
      txAddC(t, txTex(txRootC, gWoodUV));
      txAddD(t, txTex(txRootD, gWoodUV));
    } else {
      gWoodUV = txApply(txInstanceXform(seed, 1), vec2(along / txWoodSize.x, vTex.x));
      t = txSample(txWoodA, txWoodB, gWoodUV);
      txAddC(t, txTex(txWoodC, gWoodUV));
      txAddD(t, txTex(txWoodD, gWoodUV));
      TxSample dmp = txSample(txWoodDampA, txWoodDampB, gWoodUV);
      txAddC(dmp, txTex(txWoodDampC, gWoodUV));
      t.albedo = mix(t.albedo, dmp.albedo, under);
      t.rough = mix(t.rough, dmp.rough, under);
      // Damp undersides carry a thin water film.
      t.coat = mix(t.coat, max(dmp.coat, 0.6), under);
      t.coatRough = mix(t.coatRough, min(dmp.coatRough, 0.15), under);
      t.f0 = mix(t.f0, dmp.f0, under);
    }
    gWoodTx = t;
    // Per-log hue and the stains, as multipliers on the baked albedo.
    vec3 tint = mix(vec3(1.0), C_SILVER_WARM / C_SILVER, hs);
    tint = mix(tint, C_WOOD_BROWN / C_SILVER, smoothstep(0.8, 0.95, hs) * 0.6);
    vec3 tc = t.albedo * tint;
    if (kind == 0) tc *= mix(1.0, 0.75, (1.0 - smoothstep(0.05, 0.6, endD)) * 0.6);
    if (endD < 0.0) tc = mix(tc * 0.85, C_SAND_STAIN * 0.45, 0.3);
    tc = mix(tc, C_SAND_STAIN * 0.6, (1.0 - smoothstep(0.0, 0.12, vGround)) * 0.6);
    c = tc;
    gWoodAO = t.ao;
    gWoodRough = t.rough;
    gWoodN = t.n;
  }
  diffuseColor.rgb = c;
  gWoodSun = cloudShadow(vWPos);
  if (gWoodSun > 0.0) gWoodSun *= terrainShadow(vWPos, normalize(vWNrm), uSunDir);
}`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gWoodRough >= 0.0 ? gWoodRough : 0.82 + 0.12 * smoothstep(-0.01, 0.008, woodH);").replace("#include <normal_fragment_maps>",`
// Derivatives in uniform control flow, for the glints.
gWoodDx = dFdx(gWoodUV); gWoodDy = dFdy(gWoodUV);
if (gWoodRough >= 0.0) {
  mat3 tbn0 = txCotangentFrame(normal, -vViewPosition, gWoodUV);
  normal = txPerturb(tbn0, gWoodN, 1.0);
  // Degenerate uv derivatives (cap centres, silhouettes) give no tangent:
  // fall back to any perpendicular, so nothing downstream turns NaN.
  vec3 T = tbn0[0] - normal * dot(normal, tbn0[0]);
  if (dot(T, T) < 1e-12) T = cross(normal, abs(normal.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0));
  T = normalize(T);
  vec3 Bt = cross(normal, T);
  if (dot(Bt, tbn0[1]) < 0.0) Bt = -Bt;
  gWoodTBN = mat3(T, Bt, normal);
} else {
  // Bump from the grain height through screen derivatives (view space).
  vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
  vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
  float det = dot(sx, r1);
  vec3 grad = sign(det) * (dFdx(woodH) * r1 + dFdy(woodH) * r2);
  vec3 nn = abs(det) * normal - grad;
  if (dot(nn, nn) > 1e-20) normal = normalize(nn);
}`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
if (gWoodRough >= 0.0) {
  material.specularColor = vec3(gWoodTx.f0);
  material.specularColorBlended = vec3(gWoodTx.f0);
}
#ifdef USE_CLEARCOAT
  material.clearcoat = gWoodRough >= 0.0 ? clamp(gWoodTx.coat, 0.0, 1.0) : 0.0;
  material.clearcoatRoughness = clamp(gWoodTx.coatRough, 0.03, 1.0);
#endif
#ifdef USE_SHEEN
  // Weathered fibres give bleached wood a silvery grazing sheen: the set's
  // sheen channel (raised latewood crests, none in checks).
  float woodSheen = gWoodKind == 1.0 ? 0.2 : gWoodTx.sheen;
  material.sheenColor *= gWoodRough >= 0.0 ? woodSheen : 0.0;
#endif
#ifdef USE_ANISOTROPY
{
  vec2 av = gWoodTx.anisoDir;
  material.anisotropy = gWoodRough >= 0.0 && gWoodKind != 1.0 ? clamp(gWoodTx.aniso, 0.0, 1.0) : 0.0;
  material.alphaT = mix(pow2(material.roughness), 1.0, pow2(material.anisotropy));
  material.anisotropyT = gWoodTBN[0] * av.x + gWoodTBN[1] * av.y;
  material.anisotropyB = gWoodTBN[1] * av.x - gWoodTBN[0] * av.y;
}
#endif`).replace("#include <lights_fragment_begin>",U3()).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directSpecular += gWoodGlint;`).replace("#include <aomap_fragment>",`
{
  // Undersides and the gaps between piled logs see little sky (vertical
  // faces see the full sky and ground through the IBL).
  float occ = mix(1.0, 0.45, smoothstep(-0.2, -0.9, vWNrm.y));
  // Close to the sand the log sees mostly sand: a dark contact band.
  occ *= mix(0.3, 1.0, smoothstep(0.0, 0.35, vGround));
  occ *= gWoodAO;
  reflectedLight.indirectDiffuse *= occ;
  reflectedLight.indirectSpecular *= occ;
}`),Fa(o)},t.defines={},e&&(t.defines.WOOD_GROUNDED=""),t.customProgramCacheKey=()=>`beach-driftwood-${a?"i":"s"}${e?"c":""}-v4`,t}function V3(a){let e=new Ql;return kv(e,{p0:new Be.Vector3(0,0,0),dir:new Be.Vector3(1,0,0),L:1,R:1,seed:1e3+a,taper:.5,bow:.04,rootWad:!1,unitWrap:!0}),e.geometry()}function Pv({seed:a=1}={}){let e=new Be.Group;e.name="driftwood";let t=B3(a),o=new Ql;for(let m of t)m.support||Rv(o,m);for(let m of t)m.support&&Rv(o,m);let s=o.geometry();{let m=s.attributes.position,g=new Float32Array(m.count);for(let x=0;x<m.count;x++)g[x]=m.getY(x)-Fe(m.getX(x),m.getZ(x));s.setAttribute("aGround",new Be.BufferAttribute(g,1))}Lp(t);let r=new Be.Mesh(s,Mv({instanced:!1,grounded:!0}));r.name="driftwood-logs",r.castShadow=r.receiveShadow=!0,r.onBeforeRender=(m,g)=>{pl(m,g),ql(m)},e.add(r);let n=We(a*101+5),i=[0,1,2,3].map(V3),l=Mv({instanced:!0}),c=160,h=new Be.Matrix4,d=new Be.Quaternion,u=new Be.Vector3,f=new Be.Vector3,p=new Be.Euler;for(let m of i){let g=new Be.InstancedMesh(m,l,c);for(let x=0;x<c;x++){let v,w;if(n()<.6&&t.length){let U=t[Math.floor(n()*t.length)],G=n();v=U.a[0]+(U.b[0]-U.a[0])*G+(n()-.5)*5,w=U.a[1]+(U.b[1]-U.a[1])*G+(n()-.5)*5}else{w=aa[0]+30+n()*(aa[1]-aa[0]-60),n()<.5&&(w=Ke.z+(n()-.5)*300);let U=Lv(w),G=Pt(U.x+U.nx*10,w,{}),X=G.toeN-.5-Math.min(G.toeN*.6,16)*n();v=U.x+U.nx*X,w=w+U.nz*X}let S=Pt(v,w,{});if(S.n>S.toeN-.3||S.n<6){h.makeScale(0,0,0),g.setMatrixAt(x,h);continue}let b=.4+2.6*Math.pow(n(),1.5),y=.02+.07*Math.pow(n(),1.5)+b*.01,C=n()*Zs,R=v-Math.cos(C)*b/2,E=w+Math.sin(C)*b/2,k=v+Math.cos(C)*b/2,B=w-Math.sin(C)*b/2;if(t.some(U=>Fv([R,E],[k,B],U.a,U.b)<U.R*1.6+y)){h.makeScale(0,0,0),g.setMatrixAt(x,h);continue}let W=Fe(R,E),I=Fe(k,B);p.set(0,C,Math.atan2(I-W,b),"YZX"),d.setFromEuler(p),u.set(b,y,y),f.set(R,W+y*.4,E),h.compose(f,d,u),g.setMatrixAt(x,h)}g.name="driftwood-sticks",g.castShadow=g.receiveShadow=!0,g.computeBoundingSphere(),e.add(g)}return e.add(Ev({seed:a})),e.userData.logs=t.map(({a:m,b:g,L:x,R:v,rootWad:w,y0:S,y1:b})=>({a:m,b:g,L:x,R:v,rootWad:w,y0:S,y1:b})),e}var Zs,oi,Qs,W3,Ql,Ys,_v,I3,Dv=ve(async()=>{Qt();_o();_t();Ko();Tv();gl();jo();await $r();await jr();Zs=Math.PI*2,oi=a=>{let e=new Be.Color(a);return`vec3(${e.r.toFixed(5)}, ${e.g.toFixed(5)}, ${e.b.toFixed(5)})`},Qs={WOOD:0,END:1,ROOT:2},W3={[Qs.WOOD]:.8,[Qs.ROOT]:.5},Ql=class{constructor(){this.pos=[],this.log=[],this.tex=[],this.idx=[]}get count(){return this.pos.length/3}vert(e,t,o,s,r,n=[0,0,0,0]){return this.pos.push(e.x,e.y,e.z),this.log.push(t,o,s,r),this.tex.push(n[0],n[1],n[2],n[3]),this.count-1}geometry(){let e=new Be.BufferGeometry;return e.setAttribute("position",new Be.Float32BufferAttribute(this.pos,3)),e.setAttribute("aLog",new Be.Float32BufferAttribute(this.log,4)),e.setAttribute("aTex",new Be.Float32BufferAttribute(this.tex,4)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}},Ys=new Be.Vector3,_v=new Be.Vector3;I3=`
#define C_SILVER ${oi("#A8A29A")}
#define C_SILVER_WARM ${oi("#B4A994")}
#define C_WOOD_DARK ${oi("#6E665C")}
#define C_WOOD_BROWN ${oi("#7A6650")}
#define C_SAND_STAIN ${oi("#A89676")}
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vLog;
varying vec4 vTex;
varying float vGround;
${Dt}
${Va}
${$s}
${Vl(["txWood","txWoodDamp","txWoodEnd","txRoot"])}
float gWoodSun;
float gWoodAO;
float gWoodRough;
vec2 gWoodUV;
vec3 gWoodN;
// Specular layer from the sets' C and D textures: F0, sparkle (glints),
// clearcoat film, anisotropy along the grain, sheen.
TxSample gWoodTx;
mat3 gWoodTBN = mat3(1.0);
vec2 gWoodDx, gWoodDy;
vec3 gWoodGlint = vec3(0.0);
float gWoodKind;
`});import*as kt from"./vendor/three-0.187.0/three.module.js";function X3(a,e){let t=Math.round(2*e/a)+1,o=new Float32Array(t*t*3);for(let i=0;i<t;i++)for(let l=0;l<t;l++){let c=(i*t+l)*3;o[c]=(l-(t-1)/2)*a,o[c+2]=(i-(t-1)/2)*a}let s=new Uint32Array((t-1)*(t-1)*6),r=0;for(let i=0;i<t-1;i++)for(let l=0;l<t-1;l++){let c=i*t+l,h=c+1,d=c+t,u=d+1;s[r++]=c,s[r++]=d,s[r++]=h,s[r++]=h,s[r++]=d,s[r++]=u}let n=new kt.BufferGeometry;return n.setAttribute("position",new kt.BufferAttribute(o,3)),n.setIndex(new kt.BufferAttribute(s,1)),n}function Y3(a,e){let t=Math.round(2*e/a),o=[];for(let r=0;r<t;r++)for(let n=0;n<t;n++){let i=(n-t/2+.5)*a,l=(r-t/2+.5)*a;Math.hypot(i,l)<=e+a&&o.push(i,0,l)}let s=new kt.BufferGeometry;return s.setAttribute("position",new kt.Float32BufferAttribute(o,3)),s}function Ov(a,{quality:e="high",shed:t=!0}={}){let o=zv[e]||zv.high;Vo(a);let s=a.gpu(),r={...Ht,...s.uniforms,uWaveGrid:{value:s.grid},uWaveGridN:{value:s.gridN},uWaveFarGrid:{value:s.farGrid},uWaveFarN:{value:s.farN},uWaveDir:{value:s.dir},uWaveBeachGrid:{value:s.beachGrid},uSunDir:he.uSunDir,uSunColor:he.uSunColor,uSkyCube:{value:null},uHasSky:{value:0},uSkyFlip:{value:1},uCloudShadowMap:he.uCloudShadowMap,uCloudShadowMatrix:he.uCloudShadowMatrix,uHeightMap:he.uHeightMap,uHeightBounds:he.uHeightBounds,uHasHeightMap:{value:0}},n=new kt.Group;n.name="foam-3d";let i=[],[l,c,h,d]=o.blob,u=(g,x,v)=>{let w={...r,uGrid:{value:new kt.Vector4(0,0,g,x)},uRing:{value:v}},S=new kt.Mesh(X3(g,x),new kt.ShaderMaterial({name:"foam-blobs",uniforms:w,vertexShader:q3,fragmentShader:$3}));S.frustumCulled=!1,n.add(S),i.push({u:w,spacing:g,key:"uGrid"})};l&&u(l,c,new kt.Vector3(0,c-.15,d)),u(h,d,new kt.Vector3(l?c-.45:0,d-.1,d));let f=null;if(t&&o.shed[0]){f={...r,...pt,uShed:{value:new kt.Vector4(0,0,o.shed[0],o.shed[1])},uProjScale:{value:500}};let g=new kt.Points(Y3(o.shed[0],o.shed[1]),new kt.ShaderMaterial({name:"foam-shed-bubbles",uniforms:f,vertexShader:j3,fragmentShader:K3}));g.frustumCulled=!1,n.add(g),i.push({u:f,spacing:o.shed[0],key:"uShed"})}let p=new kt.Vector2,m=(g,x,v)=>{for(let S of i){let b=S.u[S.key].value;b.x=Math.round(v.position.x/S.spacing)*S.spacing,b.y=Math.round(v.position.z/S.spacing)*S.spacing}if(f){let S=g.getRenderTarget();f.uProjScale.value=.5*(S?S.height:g.getDrawingBufferSize(p).y)*v.projectionMatrix.elements[5]}let w=he.uSkyCube.value;r.uSkyCube.value=w,r.uHasSky.value=w?1:0,r.uSkyFlip.value=w&&w.isRenderTargetTexture?1:-1,r.uHasHeightMap.value=he.uHeightMap.value?1:0};return n.children[0].onBeforeRender=m,n.update=()=>{},n}var zv,Hv,Nv,Wv,q3,$3,j3,K3,Gv=ve(()=>{Lt();Ns();qo();Gs();Bs();Tl();Io();sa();zv={low:{blob:[0,0,.07,9],shed:[0,0]},medium:{blob:[.025,4,.06,10],shed:[.03,3]},high:{blob:[.02,4,.05,11],shed:[.025,3.5]}},Hv=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
`,Nv=Hv+Ga+nl+Ba+Ia+`
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uHasHeightMap;

float fb_shoreT(vec2 p) {
  float inside;
  vec4 sh = wv_shore(p.y, inside);
  return inside > 0.5 && abs(p.x - sh.w) < 60.0 ? sh.x : -1.0;
}

vec3 fb_sun(vec3 p) {
  float tsh = uHasHeightMap > 0.5 ? terrainShadow(p, vec3(0.0, 1.0, 0.0), normalize(uSunDir)) : 1.0;
  return uSunColor * cloudShadow(p) * tsh;
}
`,Wv=Hv+`
uniform vec3 uSunDir;
uniform samplerCube uSkyCube;
uniform float uHasSky;
uniform float uSkyFlip;

vec3 fb_sky(vec3 d) {
  d.y = max(d.y, 0.01);
  d = normalize(d);
  if (uHasSky > 0.5) return texture(uSkyCube, vec3(uSkyFlip * d.x, d.y, d.z)).rgb;
  return mix(vec3(0.62, 0.5, 0.38), vec3(0.07, 0.14, 0.33), pow(d.y, 0.45));
}

float fb_hg(float c, float g) {
  float d = 1.0 + g * g - 2.0 * g * c;
  return (1.0 - g * g) / (12.566 * d * sqrt(d));
}

// Foam / bubble film shading: white multiple scattering (greying and
// yellowing with age), sharp sun glints, thin-film tint on fresh foam,
// light through thin edges. thin: 0 thick foam .. 1 a single film.
vec3 fb_shade(vec3 P, vec3 N, vec3 sun, float fresh, float thin, float tintPhase) {
  vec3 V = normalize(cameraPosition - P);
  vec3 L = normalize(uSunDir);
  float NdV = max(dot(N, V), 1e-3);
  float NdL = dot(N, L);
  vec3 irid = 0.5 + 0.5 * cos(6.2832 * tintPhase * (1.2 + 0.8 * NdV) + vec3(0.0, 2.1, 4.2));
  vec3 tint = mix(vec3(1.0), irid, 0.3 * fresh);
  float F = 0.04 + 0.96 * pow(1.0 - NdV, 5.0);
  vec3 refl = fb_sky(reflect(-V, N)) * F * tint;
  vec3 Hv = normalize(L + V);
  float a2 = 0.003;
  float NdH = max(dot(N, Hv), 0.0);
  float dd = NdH * NdH * (a2 - 1.0) + 1.0;
  float Fh = 0.04 + 0.96 * pow(1.0 - max(dot(V, Hv), 0.0), 5.0);
  vec3 spec = min(sun * (a2 / (3.14159 * dd * dd)) * Fh * max(NdL, 0.0) / (4.0 * NdV + 0.2), vec3(20000.0)) * tint;
  vec3 Esky = 3.14159 * fb_sky(vec3(0.0, 1.0, 0.0));
  vec3 alb = mix(vec3(0.52, 0.49, 0.42), vec3(0.84, 0.84, 0.82), fresh) * (1.0 - 0.35 * thin);
  vec3 diff = alb / 3.14159 * (sun * (max(NdL, 0.0) * 0.7 + 0.25) + Esky * (0.6 + 0.4 * N.y));
  vec3 rim = sun * fb_hg(dot(-V, L), 0.6) * (0.25 + 0.75 * thin) * (1.0 - 0.5 * NdV) * 0.5 * tint;
  return diff + refl + rim + spec;
}
`,q3=Nv+`
uniform vec4 uGrid;         // origin x, z, spacing, half-size
uniform vec3 uRing;         // this level covers horizontal distances [x, y]; foam fades out by 3D distance z
varying vec3 vWorld;
varying vec4 vFoam;         // coverage, freshness, density, height
varying vec3 vSun;

void main() {
  vec2 p = uGrid.xy + position.xz;
  float g = wv_ground(p);
  vec3 P = vec3(p.x, g - 0.004, p.y);
  vFoam = vec4(0.0);
  vSun = vec3(0.0);
  // Round footprints (the grids are squares): levels meet on a circle with
  // a small overlap, and the foam fades out by distance from the eye, so
  // there is none at all from high viewpoints.
  float dh = length(p - cameraPosition.xz);
  float fade = 1.0 - smoothstep(uRing.z - 2.5, uRing.z, distance(vec3(p.x, g, p.y), cameraPosition));
  vec4 clip = projectionMatrix * viewMatrix * vec4(p.x, g, p.y, 1.0);
  bool visible = clip.w > 0.0 && all(lessThan(abs(clip.xy), vec2(clip.w * 1.2)));
  if (dh >= uRing.x && dh <= uRing.y && fade > 0.0 && visible) {
    // A slightly soft lace edge (2 cm) keeps mound sides gentler than the grid.
    vec4 f = wv_foamAt(vec3(p.x, g, p.y), fb_shoreT(p), 0.02, true);
    if (f.x > 0.0) {
      // Rounded mound: steep soft rim, domed top (0-3 cm), on the film while
      // it drains; just over the sand (and over the sand's own foam
      // displacement) so the base never z-fights.
      float h = 0.03 * (1.0 - (1.0 - f.x) * (1.0 - f.x)) * (0.35 + 0.65 * f.z) * (0.4 + 0.6 * f.y)
              * smoothstep(0.08, 0.45, f.x) * fade;   // rim feathers to zero thickness
      // Lumpy mounds: thicker and thinner clumps across the lace.
      h *= 0.45 + 1.1 * vnoise3(vec3(p * 14.0, 3.0));
      P.y = g + f.w + h + 0.001 - 0.005 * (1.0 - smoothstep(0.0, 0.15, f.x));
      vFoam = vec4(f.x * smoothstep(0.0, 0.3, fade), f.yz, h);
      vSun = fb_sun(P);
    }
  }
  vWorld = P;
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.0);
}
`,$3=Wv+`
varying vec3 vWorld;
varying vec4 vFoam;
varying vec3 vSun;

float fb_hash(vec2 c, float s) { return fract(sin(dot(c, vec2(127.1, 311.7)) + s * 74.7) * 43758.5453); }

// Bubble caps of cell size sz: (dx, dz, height) of the nearest cap.
vec3 fb_caps(vec2 p, float sz, float seed) {
  vec2 q = p / sz, i = floor(q), f = q - i;
  float best = 9.0;
  vec2 bd = vec2(0.0);
  float br = 0.5;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 c = i + vec2(x, y);
    vec2 o = vec2(fb_hash(c, seed), fb_hash(c, seed + 1.0));
    float r = 0.45 + 0.4 * fb_hash(c, seed + 2.0);
    vec2 d = c + o - q;
    float e = dot(d, d) / (r * r);
    if (e < best) { best = e; bd = d / r; br = r; }
  }
  return vec3(-bd, sqrt(max(1.0 - best, 0.0)));
}

void main() {
  if (vFoam.x < 0.02) discard;
  vec3 dpx = dFdx(vWorld), dpy = dFdy(vWorld);
  vec3 N = normalize(cross(dpy, dpx));
  if (N.y < 0.0) N = -N;
  float fw = max(length(dpx), length(dpy));
  // Bubble-scale caps, three sizes, faded where the pixel cannot hold them.
  vec3 b0 = fb_caps(vWorld.xz + 0.71, 0.012, 1.0);
  vec3 b1 = fb_caps(vWorld.xz, 0.005, 3.0), b2 = fb_caps(vWorld.xz + 0.37, 0.0018, 9.0);
  float d0 = 1.0 - smoothstep(0.004, 0.01, fw);
  float d1 = 1.0 - smoothstep(0.0015, 0.004, fw), d2 = 1.0 - smoothstep(0.0006, 0.0015, fw);
  N = normalize(N + vec3(b0.x, 0.0, b0.y) * 0.9 * d0 + vec3(b1.x, 0.0, b1.y) * 1.2 * d1 + vec3(b2.x, 0.0, b2.y) * 0.8 * d2);
  float thin = 1.0 - smoothstep(0.002, 0.012, vFoam.w);
  vec3 col = fb_shade(vWorld, N, vSun, vFoam.y, thin, 1.3 + 2.0 * fb_hash(floor(vWorld.xz / 0.005), 5.0));
  // Recesses between caps and the low rim against the sand are darker.
  col *= (0.8 + 0.2 * mix(1.0, b0.z, d0)) * (0.8 + 0.2 * mix(1.0, b1.z, d1)) * (0.6 + 0.4 * smoothstep(0.0, 0.008, vFoam.w));
  gl_FragColor = vec4(col, 1.0);
}
`,j3=Nv+`
#define SAND_VERTEX
#ifndef C_SAND_DRY
${gt}
#endif
`+Us+`
uniform vec4 uShed;         // origin x, z, spacing, radius
uniform float uProjScale;
varying vec3 vCenter;
varying float vRadius;
varying float vSeed;
varying vec3 vSun;

void main() {
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = 0.0;
  vec2 cell = uShed.xy + position.xz;
  ivec2 ci = ivec2(floor(cell / uShed.z + 0.5));
  float h1 = hash3i(ivec3(ci, 31)), h2 = hash3i(ivec3(ci, 37)), h3 = hash3i(ivec3(ci, 41));
  float h4 = hash3i(ivec3(ci, 43)), h5 = hash3i(ivec3(ci, 47));
  if (h5 > 0.55) return;                          // not every cell sheds
  vec2 p = cell + (vec2(h1, h2) - 0.5) * uShed.z * 0.9;
  if (length(p - cameraPosition.xz) > uShed.w) return;
  float g = wv_ground(p);
  vec4 clip = projectionMatrix * viewMatrix * vec4(p.x, g, p.y, 1.0);
  if (clip.w <= 0.0 || any(greaterThan(abs(clip.xy), vec2(clip.w * 1.1)))) return;
  // Born as the receding foam leaves this point (coverage falling through a
  // low threshold, where the mound has thinned to nothing).
  float age = wv_shedAge(vec3(p.x, g, p.y), fb_shoreT(p), 0.06 + 0.24 * h3);
  float life = 1.0 + 5.0 * h4;
  if (age < 0.0 || age > life) return;
  // Most bubbles hold their size (draining slightly) and pop at the end of
  // life; one in five settles into the wet sand instead.
  float x = age / life;
  bool sinker = h1 > 0.8;
  float R = h2 > 0.88 ? 0.005 + 0.005 * h3 : 0.002 + 0.0035 * h3;   // 4-11 mm, some to 2 cm across
  float s = sinker ? 1.0 - 0.5 * x : 1.0 - 0.12 * x;
  float sink = sinker ? 1.4 * x : 0.15 * x;
  R *= s;
  // Sit on the near sand patch's relief (dips in the swash zone).
  float inside;
  float nShore = p.x - wv_shore(p.y, inside).w;
  float relief = sandReliefHeight(vec3(p.x, g, p.y), nShore);
  vec3 c = vec3(p.x, g + relief + 0.0015 + R * (0.75 - sink), p.y);
  vec4 cc = projectionMatrix * viewMatrix * vec4(c, 1.0);
  float px = 2.0 * R * uProjScale / cc.w;
  if (px < 1.0) return;
  gl_Position = cc;
  gl_PointSize = min(px, 96.0);
  vCenter = c;
  vRadius = R;
  vSeed = h3 * 31.0 + h4;
  vSun = fb_sun(c);
}
`,K3=Wv+`
varying vec3 vCenter;
varying float vRadius;
varying float vSeed;
varying vec3 vSun;

void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  q.y = -q.y;
  float r2 = dot(q, q);
  if (r2 >= 1.0) discard;
  vec3 nv = vec3(q, sqrt(1.0 - r2));
  vec3 N = normalize(transpose(mat3(viewMatrix)) * nv);
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 P = vCenter + (right * q.x + up * q.y) * vRadius;
  vec3 col = fb_shade(P, N, vSun, 1.0, 0.8, 1.3 + fract(vSeed));
  col *= 0.6 + 0.4 * smoothstep(-0.7, 0.3, N.y);   // contact shade at the base
  gl_FragColor = vec4(col, 1.0);
}
`});var so,Ra,Ch,Bv,Iv,Uv,Vv,qv,$v,jv=ve(()=>{Ns();_o();Gs();Bs();hs();so={JET:[.35,.55],RISE:[.45,.35],THICK:[.12,.22],ABSORB:"vec3(0.55, 0.085, 0.12)",SCATTER:8,OPAQUE:20,EXTINCT:2.5,BODY:2.5,GLOW:3},Ra=a=>Number.isInteger(a)?a.toFixed(1):String(a),Ch=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
`,Bv=Ga+Ba+Ia+`
attribute vec4 iA0, iA1, iA2, iB0, iB1, iB2;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uHasHeightMap;
uniform float uProjScale;    // pixels per metre at clip w = 1

const float BR_G = ${Ra(9.81)};

struct BrLip {
  vec2 pc;      // the crest now (x, z)
  float yc;     // its top (m)
  vec2 k;       // propagation direction
  float c;      // phase speed (m/s)
  float H;      // crest height at the break (m); 0 where this crest does not break
  float P;      // plunging 1 .. spilling 0
  float phi;    // s since the break started here
  float Te;     // s the crest throws its lip for
  vec2 v;       // release velocity beyond the crest's: forward, up (m/s)
  float ti;     // flight time of a released particle to the water ahead (s)
  float a, m;   // position along the crest (m), crest index: noise keys
  float level, Hw, delta, sharp, mean, L;   // the wave here now (wv_wave)
};

// Water surface xi m ahead of the crest (the front face, wv_wave's shape).
float br_face(BrLip l, float xi) {
  return l.level + l.Hw * (wv_shape(fract(1.0 - xi / l.L), l.delta, l.sharp).x - l.mean);
}

// A particle released tau s ago: (metres ahead of the crest, metres above its top).
vec2 br_fly(BrLip l, float tau) { return vec2(l.v.x * tau, (l.v.y - 0.5 * BR_G * tau) * tau); }

// Seconds since the break at a point of the segment (no lip before 0).
float br_since(float a) { return uWaveTime - mix(iA0.z, iB0.z, a); }

BrLip br_lip(float a) {
  vec4 e0 = mix(iA0, iB0, a), e1 = mix(iA1, iB1, a), e2 = mix(iA2, iB2, a);
  BrLip l;
  float t = uWaveTime;
  WvField f = wv_field(e0.xy);
  WvWave w = wv_wave(f, e0.xy, t);
  l.k = w.k; l.L = max(w.L, 1.0); l.level = w.level; l.Hw = w.H; l.delta = w.delta; l.sharp = w.sharp;
  l.mean = inversesqrt(WV_PI * (w.sharp + 0.25));
  // Onto the crest along the ray (the rows' crest points are interpolated).
  l.pc = e0.xy + w.k * (w.v * w.L);
  l.yc = w.level + w.H * (1.0 - l.mean);
  l.c = e1.z; l.P = e1.w; l.m = e2.x;
  l.a = dot(l.pc, vec2(-w.k.y, w.k.x));
  l.H = w.h > 0.02 ? e0.w * smoothstep(0.0, 1.0, e2.y) : 0.0;
  l.phi = t - e0.z;
  // The throw varies along the crest (+-20 % over ~7 m).
  float n = vnoise3(vec3(l.a / 7.0, l.m, 5.3));
  // Thrown for the crest's first CURL crest heights of travel.
  l.Te = mix(${Ra(Ee.CURL[0])}, ${Ra(Ee.CURL[1])}, l.P) * l.H / max(l.c, 0.5) * (0.8 + 0.4 * n);
  l.v = vec2(mix(${Ra(so.JET[0])}, ${Ra(so.JET[1])}, l.P) * l.c * (0.8 + 0.4 * n),
             mix(${Ra(so.RISE[0])}, ${Ra(so.RISE[1])}, l.P) * sqrt(BR_G * l.H));
  // Flight time to the water ahead: bisection on (lip height - surface).
  float vy = l.v.y;
  float lo = 0.0, hi = (vy + sqrt(vy * vy + 2.6 * BR_G * l.Hw + 1e-4)) / BR_G;
  for (int i = 0; i < 9; i++) {
    float tm = 0.5 * (lo + hi);
    vec2 q = br_fly(l, tm);
    if (l.yc + q.y > br_face(l, q.x)) lo = tm; else hi = tm;
  }
  l.ti = hi;
  return l;
}

// Direct sun at p: cloud and terrain shadow.
vec3 br_sun(vec3 p) {
  float tsh = uHasHeightMap > 0.5 ? terrainShadow(p, vec3(0.0, 1.0, 0.0), normalize(uSunDir)) : 1.0;
  return uSunColor * cloudShadow(p) * tsh * smoothstep(-0.01, 0.02, normalize(uSunDir).y);
}
`,Iv=Ch+`
uniform vec3 uSunDir;
uniform samplerCube uSkyCube;
uniform float uHasSky;
uniform float uSkyFlip;

vec3 br_sky(vec3 d) {
  d.y = max(d.y, 0.01);
  d = normalize(d);
  if (uHasSky > 0.5) return texture(uSkyCube, vec3(uSkyFlip * d.x, d.y, d.z)).rgb;
  return mix(vec3(0.62, 0.5, 0.38), vec3(0.07, 0.14, 0.33), pow(d.y, 0.45));
}

float br_hg(float c, float g) {
  float d = 1.0 + g * g - 2.0 * g * c;
  return (1.0 - g * g) / (12.566 * d * sqrt(d));
}
`,Uv=Ch+Bv+`
attribute vec2 aSheet;   // along the segment (0..1), particle (0 newest, at the crest .. 1 oldest, at the tip)
varying vec3 vWorld;
varying vec3 vNormal;
varying vec4 vLip;       // along-crest coordinate (m), release time since the break (s), flight fraction (1 + age / foam life once absorbed), thickness (m; once absorbed, metres ahead of the impact line)
varying vec4 vLight;     // direct sun (rgb), plunging
varying vec2 vMisc;      // opacity, lip height H (m)
varying float vFoam;     // foam whiteness (its patterns cover about that): in flight, a spilling lip's whitewater; once absorbed, on the water

void main() {
  // Before the break, and once the last particle's foam is gone (Te +
  // flight < 7.5 sqrt(H / g), and the foam at most a plunging plume's rise,
  // FOAM_T H), the sheet has collapsed onto the crest. When that holds at
  // both ends of the segment, skip the wave lookups and drop the whole
  // segment (every vertex of it takes this branch).
  const float FOAM_T = ${Ra(.5*rt.PLUME[1]/rt.RISE)};
  float lifeA = 7.5 * sqrt(max(iA0.w, 1e-3) / BR_G) + FOAM_T * iA0.w + 0.1, lifeB = 7.5 * sqrt(max(iB0.w, 1e-3) / BR_G) + FOAM_T * iB0.w + 0.1;
  float sA = br_since(0.0), sB = br_since(1.0);
  if ((sA < 0.0 && sB < 0.0) || (sA > lifeA && sB > lifeB)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vMisc = vec2(0.0); vFoam = 0.0; vWorld = vec3(0.0); vNormal = vec3(0.0, 1.0, 0.0); vLip = vec4(0.0); vLight = vec4(0.0);
    return;
  }
  BrLip l = br_lip(aSheet.x);
  // Particles released over [0, Te] after the break fly for ti, then their
  // foam rides on the water ahead of the crest for Tf, while the air the
  // impact entrains rises out (the impact line and the bore's leading foam;
  // the ocean's trail of the same plume takes over). Where there are none,
  // the rows collapse to one point.
  vec2 plume = wv_entrainedAir(l.H, max(l.c * l.c / BR_G, 0.05), l.P);
  float Tf = plume.y;
  float tNew = max(l.phi - l.Te, 0.0);
  float tOld = max(min(l.phi, l.ti + Tf), tNew);
  float tau = mix(tNew, tOld, aSheet.y);
  vec3 k3 = vec3(l.k.x, 0.0, l.k.y);
  vec3 along = vec3(-l.k.y, 0.0, l.k.x);
  vec3 P;
  float fl, th;
  // In flight: a spilling lip is the roller forming (1.5 H long), as white
  // as its air.
  vFoam = wv_foamWhite(wv_rollerAir(l.H, l.P, 1.5));
  if (tau <= l.ti) {
    vec2 q = br_fly(l, tau);
    P = vec3(l.pc.x, l.yc + q.y, l.pc.y) + k3 * q.x;
    vNormal = normalize(cross(along, k3 * l.v.x + vec3(0.0, l.v.y - BR_G * tau, 0.0)));
    fl = tau / max(l.ti, 1e-3);
  } else {
    // Absorbed: the splash pushes its foam a little further ahead, just
    // over the water (and over the roller's lumps as it fades).
    float u = (tau - l.ti) / Tf;
    float xi = l.v.x * (l.ti + 0.35 * (tau - l.ti));
    P = vec3(l.pc.x, br_face(l, xi) + l.H * (0.04 + 0.08 * (1.0 - u)), l.pc.y) + k3 * xi;
    vNormal = vec3(0.0, 1.0, 0.0);
    fl = 1.0 + u;
    th = xi - l.v.x * l.ti;   // (for the foam: metres ahead of the impact line)
    // As white as its air, fading out as the ocean's trail takes over.
    vFoam = wv_foamWhite(plume.x * exp(-u)) * (1.0 - u);
  }
  // The jet thins as it stretches; a spilling lip is a thin feather.
  if (fl <= 1.0) th = l.H * mix(${Ra(so.THICK[0])}, ${Ra(so.THICK[1])}, l.P) * (1.0 - 0.65 * fl);
  vLip = vec4(l.a, l.phi - tau, fl, th);
  vWorld = P;
  vLight = vec4(br_sun(P), l.P);
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.0);
  // Fade out where the lip is under a couple of pixels tall, and at the
  // crest, where the sheet leaves the wave's own surface.
  float px = l.H * uProjScale / max(gl_Position.w, 1e-3);
  vMisc = vec2(smoothstep(0.8, 2.5, px) * (tNew > 0.0 ? 1.0 : smoothstep(0.0, 0.12, fl)) * step(0.005, tOld - tNew), l.H);
}
`,Vv=Iv+Dt+`
varying vec3 vWorld;
varying vec3 vNormal;
varying vec4 vLip;
varying vec4 vLight;
varying vec2 vMisc;
varying float vFoam;

void main() {
  if (vMisc.x < 0.003) discard;
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 N = normalize(vNormal);
  float outer = dot(N, V) >= 0.0 ? 1.0 : -1.0;   // the lip's top / front, or the tube side
  N *= outer;
  vec3 L = normalize(uSunDir);
  vec3 sun = vLight.rgb;
  float P = vLight.w, fl = vLip.z;
  vec3 Esky = 3.14159 * (0.5 * br_sky(vec3(0.0, 1.0, 0.0)) + 0.5 * br_sky(vec3(-V.x, 0.3, -V.z)));
  if (fl > 1.0) {
    // The absorbed lip's foam on the water: dense at the impact line,
    // thinning ahead of it, its leading edge torn into lobes and tongues
    // along the crest (a metre or two, ragged at the decimetre scale).
    float u = fl - 1.0;
    vec2 q = vec2(vLip.x, vLip.w);   // along the crest, ahead of the impact line (m)
    float lobe = 0.6 * vnoise3(vec3(q.x / 1.6, q.y / 1.6, 13.0)) + 0.4 * vnoise3(vec3(q / 0.35, 17.0));
    float pat = 0.5 * vnoise3(vec3(q * 2.4, 19.0)) + 0.3 * vnoise3(vec3(q * 6.0, 23.0)) + 0.2 * vnoise3(vec3(q * 15.0, 29.0));
    float dens = vFoam * smoothstep(0.0, 0.3, 1.0 - u - 0.9 * lobe + 0.35);
    float cov = smoothstep(1.0 - dens - 0.1, 1.0 - dens + 0.1, pat) * smoothstep(0.0, 0.1, dens);
    if (cov < 0.01) discard;
    vec3 foamA = vec3(0.92, 0.9, 0.86) * ((sun * (max(L.y, 0.0) * 0.8 + 0.3) + Esky) / 3.14159 + sun * br_hg(dot(-V, L), 0.6) * 0.8);
    float a = vMisc.x * cov;
    gl_FragColor = vec4(foamA * a, a);
    return;
  }
  // The jet is uneven: thicker and thinner streaks along its flight.
  float th = vLip.w * (0.45 + 1.1 * vnoise3(vec3(vLip.x * 1.3, vLip.y * 5.0, 2.0)));
  float NdV = max(dot(N, V), 1e-3);

  // Foam: the paper's lifetime / along-line texture. Streaks along the
  // flight (keyed on release time and the along-crest coordinate), the tip
  // tearing into fingers; a spilling lip is whitewater nearly throughout.
  vec2 q = vec2(vLip.x * 3.0, vLip.y * 3.5);
  float n = 0.6 * vnoise3(vec3(q, 1.0)) + 0.4 * vnoise3(vec3(q * vec2(2.7, 1.3), 4.0));
  float dens = (1.0 - smoothstep(0.1, 0.7, P)) * vFoam + smoothstep(0.6, 1.0, fl) * (0.5 + 0.5 * P);
  dens = clamp(dens + 0.3 * smoothstep(0.0, 0.6, vLip.y) * (1.0 - P), 0.0, 1.0);
  float soft = 0.08 + 0.4 * smoothstep(0.0, 0.05, fwidth(vLip.x));
  float foam = smoothstep(1.0 - dens - soft, 1.0 - dens + soft, n) * smoothstep(0.0, 0.15, dens);
  // Tip fingers: the leading edge tears into strands.
  float rag = smoothstep(0.82, 1.0, fl) * smoothstep(0.45, 0.75, vnoise3(vec3(vLip.x * 3.5, vLip.y * 3.0, 9.0)));
  float keep = 1.0 - rag;

  // Thin water: Fresnel reflection of the sky, the sun's glint, and the sun
  // through the sheet and the crest behind it. Its colour follows the path
  // in the water and the sun's colour: a thin lip passes a low sun's amber
  // and gold, the long path through the crest toward the tip turns green.
  // The tube side, under the lip and facing the wave, sees little sky.
  float F = 0.02 + 0.98 * pow(1.0 - NdV, 5.0);
  vec3 R = reflect(-V, N);
  R.y = abs(R.y);
  vec3 skyR = br_sky(R) * (outer > 0.0 ? 1.0 : 0.15);
  vec3 Hv = normalize(L + V);
  float NdL = dot(N, L);
  float a2 = 0.006;
  float NdH = max(dot(N, Hv), 0.0);
  float dd = NdH * NdH * (a2 - 1.0) + 1.0;
  vec3 spec = min(sun * (a2 / (3.14159 * dd * dd)) * F * max(NdL, 0.0) / (4.0 * NdV + 0.2), vec3(20000.0));
  float turb = 0.8;
  vec3 sigA = ${so.ABSORB} * (1.0 + turb);
  float behind = smoothstep(-0.05, 0.25, -NdL);          // sun on the other side of the sheet
  // Path of the sun's ray in the water: through the sheet, and for a low sun
  // behind the wave through the crest it comes over.
  // The low sun reaches the middle of the falling curtain through the crest
  // behind it, so the curtain is dark and green-tinted; it reaches the lip's
  // top edge and its thinning tip almost directly, so those glow amber.
  float path = th / max(abs(NdL), 0.2) + behind * ${Ra(so.BODY)} * vMisc.y * smoothstep(0.05, 0.45, fl) * (1.0 - smoothstep(0.7, 1.0, fl));
  vec3 trans = exp(-(sigA + ${Ra(so.EXTINCT)}) * path);
  float scat = 1.0 - exp(-${Ra(so.SCATTER)} * th / NdV);
  // Sand and bubbles scatter all colours alike: part of the light keeps the sun's colour.
  // Ripples on the jet focus the light it passes into streaks along the flight.
  float streak = 0.5 + vnoise3(vec3(vLip.x * 2.2, vLip.y * 6.0, 7.0));
  vec3 glow = sun * mix(trans, vec3(dot(trans, vec3(0.3, 0.5, 0.2))), 0.3) * br_hg(dot(-V, L), 0.75) * scat * mix(0.35, 1.0, behind) * streak * ${Ra(so.GLOW)};
  vec3 Rrs = vec3(0.0070, 0.0165, 0.0135);
  vec3 tauV = exp(-(sigA + ${Ra(so.OPAQUE)}) * th / NdV);
  float tauM = dot(tauV, vec3(0.25, 0.45, 0.3));
  vec3 body = (sun * max(L.y, 0.0) + Esky) * Rrs * (1.0 - tauM) * 3.0;
  // Rim: the thin edge of a backlit lip lights up along its silhouette.
  vec3 rim = sun * trans * br_hg(dot(-V, L), 0.85) * pow(1.0 - NdV, 3.0) * behind * 1.5;
  if (outer < 0.0) { spec *= 0.3; body *= 0.4; }
  vec3 water = spec + F * skyR + (1.0 - F) * (body + glow) + rim;
  float alphaW = 1.0 - (1.0 - F) * tauM;

  // Foam: white volume scattering, glowing with the sun behind it.
  float foamNL = max(NdL, 0.0) * 0.8 + 0.3;
  vec3 foamC = vec3(0.92, 0.9, 0.86) * ((sun * foamNL + Esky * (0.75 + 0.25 * N.y)) / 3.14159 + sun * br_hg(dot(-V, L), 0.6) * 0.8) + glow * 0.5;
  vec3 col = mix(water, foamC, foam);
  float alpha = mix(alphaW, 1.0, foam);
  float a = vMisc.x * keep;
  gl_FragColor = vec4(col * a, alpha * a);
}
`,qv=Ch+Bv+`
attribute vec4 aDrop;    // along the segment (0..1), which particle of the lip (0..1), two seeds
varying vec4 vDrop;      // direct sun (rgb), opacity
varying vec3 vDir;       // view direction (eye to drop)

void main() {
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = 0.0;
  vDrop = vec4(0.0);
  vDir = vec3(0.0, 0.0, 1.0);
  // Spray flies from the first impact (> 0.5 sqrt(H / g) after the break)
  // until the last drop is down.
  float H = max(mix(iA0.w, iB0.w, aDrop.x), 1e-3), since = br_since(aDrop.x);
  if (since < 0.5 * sqrt(H / BR_G) || since > 7.5 * sqrt(H / BR_G) + 1.6 * sqrt(H / 0.3)) return;
  BrLip l = br_lip(aDrop.x);
  if (l.H < 0.02) return;
  // The lip particle released at aDrop.y Te hits the water ti later; a drop
  // of spray leaves the impact then.
  float age = l.phi - (aDrop.y * l.Te + l.ti);
  float s1 = aDrop.z, s2 = aDrop.w, s3 = fract(s1 * 7.31 + s2 * 3.7);
  float life = (0.45 + 0.9 * s2) * sqrt(l.H / 0.3) * mix(0.6, 1.0, l.P);
  if (age < 0.0 || age > life) return;
  vec3 k3 = vec3(l.k.x, 0.0, l.k.y), along = vec3(-l.k.y, 0.0, l.k.x);
  float U = sqrt(BR_G * l.H);
  // Impact point: v.x ti ahead of the crest as it was then.
  float xi = br_fly(l, l.ti).x;
  vec3 hit = vec3(l.pc.x, br_face(l, xi), l.pc.y) + k3 * (xi - l.c * age);
  // Splash-up: forward with the jet, up, spread along the crest; drag
  // slows the drop (exponential, 0.6 s).
  vec3 v0 = k3 * l.c * (0.5 + 0.7 * s1) + along * (s3 - 0.5) * U * 0.8 + vec3(0.0, U * (0.4 + 1.3 * s2) * mix(0.45, 1.0, l.P), 0.0);
  float dr = 0.6 * (1.0 - exp(-age / 0.6));
  vec3 p = hit + v0 * dr - vec3(0.0, 0.5 * BR_G * age * age, 0.0);
  if (p.y < l.level - 0.05 * l.H) return;
  // Drops (a few mm to cm), spreading as they fly, fading as they fall.
  float x = age / life;
  float R = l.H * mix(0.015, 0.06, s3 * s3) * (1.0 + x);
  vec4 cp = projectionMatrix * viewMatrix * vec4(p, 1.0);
  float px = 2.0 * R * uProjScale / cp.w;
  if (cp.w <= 0.0 || px < 0.15) return;
  gl_Position = cp;
  gl_PointSize = clamp(px, 1.5, 6.0);
  // Sub-pixel drops keep their energy spread over the minimum size.
  float cover = min(1.0, px * px / 2.25) * min(1.0, 36.0 / (px * px));
  vDrop = vec4(br_sun(p), (1.0 - x) * cover * smoothstep(0.0, 0.05, age) * mix(0.5, 0.85, l.P));
  vDir = normalize(p - cameraPosition);
}
`,$v=Iv+`
varying vec4 vDrop;
varying vec3 vDir;

void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 >= 1.0 || vDrop.a < 0.002) discard;
  vec3 L = normalize(uSunDir);
  // A drop forward-scatters strongly (backlit spray shines) and is lit by
  // the sky and the sun from the side.
  vec3 Esky = 3.14159 * br_sky(vec3(0.0, 1.0, 0.0));
  float fwd = br_hg(dot(vDir, L), 0.7);
  vec3 col = vec3(0.95, 0.95, 0.93) * ((vDrop.rgb * 0.6 + Esky * 0.8) / 3.14159 + vDrop.rgb * fwd * 1.5);
  float a = vDrop.a * (1.0 - r2 * r2);
  gl_FragColor = vec4(col * a, a);
}
`});import*as qe from"./vendor/three-0.187.0/three.module.js";function Z3(a){let e=Math.sqrt(a/Ee.G);return 1.2*Ee.CURL[1]*a/1.5+2.5*e+Math.max(.5*rt.PLUME[1]*a/rt.RISE,1.35*Math.sqrt(a/.3))}function Yv(a,{quality:e="high"}={}){let t=Kv[e]||Kv.high;Vo(a);let o=a.gpu(),s={...Ht,...o.uniforms,uWaveGrid:{value:o.grid},uWaveGridN:{value:o.gridN},uWaveFarGrid:{value:o.farGrid},uWaveFarN:{value:o.farN},uWaveDir:{value:o.dir},uWaveBeachGrid:{value:o.beachGrid},uSunDir:he.uSunDir,uSunColor:he.uSunColor,uSkyCube:{value:null},uHasSky:{value:0},uSkyFlip:{value:1},uCloudShadowMap:he.uCloudShadowMap,uCloudShadowMatrix:he.uCloudShadowMatrix,uHeightMap:he.uHeightMap,uHeightBounds:he.uHeightBounds,uHasHeightMap:{value:0},uProjScale:{value:500}},r=["iA0","iA1","iA2","iB0","iB1","iB2"],n=r.map(()=>new qe.InstancedBufferAttribute(new Float32Array(t.seg*4),4).setUsage(qe.DynamicDrawUsage)),i=new qe.InstancedBufferGeometry;{let F=t.along+1,N=t.rows+1,A=new Float32Array(F*N*2);for(let M=0;M<N;M++)for(let T=0;T<F;T++)A[(M*F+T)*2]=T/t.along,A[(M*F+T)*2+1]=M/t.rows;let P=[];for(let M=0;M<t.rows;M++)for(let T=0;T<t.along;T++){let L=M*F+T,q=L+1,Y=L+F,oe=Y+1;P.push(L,Y,q,q,Y,oe)}i.setAttribute("position",new qe.BufferAttribute(new Float32Array(F*N*3),3)),i.setAttribute("aSheet",new qe.BufferAttribute(A,2)),i.setIndex(P)}let l=new qe.InstancedBufferGeometry;{let F=new Float32Array(t.drops*4),N=2654435769,A=()=>(N^=N<<13,N^=N>>>17,N^=N<<5,(N>>>0)/4294967296);for(let P=0;P<t.drops;P++)F[P*4]=A(),F[P*4+1]=A(),F[P*4+2]=A(),F[P*4+3]=A();l.setAttribute("position",new qe.BufferAttribute(new Float32Array(t.drops*3),3)),l.setAttribute("aDrop",new qe.BufferAttribute(F,4))}r.forEach((F,N)=>{i.setAttribute(F,n[N]),l.setAttribute(F,n[N])}),i.instanceCount=l.instanceCount=0;let c={uniforms:s,transparent:!0,premultipliedAlpha:!0,depthWrite:!1},h=new qe.ShaderMaterial({name:"breaker-lips",vertexShader:Uv,fragmentShader:Vv,side:qe.DoubleSide,...c}),d=new qe.ShaderMaterial({name:"breaker-spray",vertexShader:qv,fragmentShader:$v,...c});h.blending=d.blending=qe.CustomBlending;for(let F of[h,d])F.blendSrc=qe.OneFactor,F.blendDst=qe.OneMinusSrcAlphaFactor,F.blendSrcAlpha=qe.OneFactor,F.blendDstAlpha=qe.OneMinusSrcAlphaFactor;let u=new qe.Mesh(i,h),f=new qe.Points(l,d);u.name="breaker-lips",f.name="breaker-spray",u.renderOrder=2,f.renderOrder=3;for(let F of[u,f])F.frustumCulled=!1;let p=new qe.Group;p.name="breakers",p.add(u,f),p.visible=!1;let m=new qe.Vector2;u.onBeforeRender=(F,N,A)=>{let P=F.getRenderTarget();s.uProjScale.value=.5*(P?P.height:F.getDrawingBufferSize(m).y)*A.projectionMatrix.elements[5];let M=he.uSkyCube.value;s.uSkyCube.value=M,s.uHasSky.value=M?1:0,s.uSkyFlip.value=M&&M.isRenderTargetTexture?1:-1,s.uHasHeightMap.value=he.uHeightMap.value?1:0};let g=a,x=g.sea,v=g.profiles,w=v.rows,S=w.map(()=>new Map),b="",y=0,C=0,R=1.5;function E(F,N){return g.crestInfo(w[F].s,N).breaks.map(A=>({m:N,tB:A.tBreak,x:A.brk.x,z:A.brk.z,H:A.Hb,P:A.P,end:A.tBreak+Z3(A.Hb)}))}function k(){let F=performance.now()+R;for(let N=0;N<w.length;N++){let A=(C+N)%w.length;for(let[P,M]of S[A])if(M.gen!==y){if(performance.now()>F){C=A;return}M.ev=E(A,P),M.gen=y}}}let B={},W=w.map(F=>v.pk[F.o*Rt+3]),I=w.map(F=>v.pk[(F.o+F.n-1)*Rt+3]);function U(F,N){let A=S[F].get(N);if(A)return A.ev;let P=E(F,N);return S[F].set(N,{ev:P,gen:y}),P}let G=n.map(F=>F.array),X=new qe.Frustum,$=new qe.Matrix4,V=new qe.Sphere(new qe.Vector3,v.ds+7),Q=0,K=[],le=[];function _(F,N,A,P,M){let T=F*4,L=N*3;G[L][T]=P.x,G[L][T+1]=P.z,G[L][T+2]=A.tB,G[L][T+3]=A.H,G[L+1][T]=P.kx,G[L+1][T+1]=P.kz,G[L+1][T+2]=P.c,G[L+1][T+3]=A.P,G[L+2][T]=A.m,G[L+2][T+1]=M,G[L+2][T+2]=0,G[L+2][T+3]=0}function H(F,N){let A=-F.kz,P=F.kx;return P*N<0&&(A=-A,P=-P),{x:F.x+A*v.ds,z:F.z+P*v.ds,kx:F.kx,kz:F.kz,c:F.c}}return p.enabled=!0,p.update=(F,N)=>{if(!p.enabled){Q=0,p.visible=!1;return}let A=`${g.epoch}|${g.tideMode}|${g.tideOffset}|${g.sea.energy}|${g.sea.clock.v}`;A!==b&&(b=A,y++),k();let P=N.position.x,M=N.position.z;N.updateMatrixWorld(),X.setFromProjectionMatrix($.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse)),V.center.y=g.tide(F),K.length=0;for(let T=0;T<w.length;T++){let L=w[T];if(Math.abs(L.s-M)>kh||Math.abs(L.xs-P)>kh+250){S[T].size&&S[T].clear();continue}let q=Math.floor(cs(x,F-8-W[T])),Y=Math.floor(cs(x,F+Xv-I[T]))+1;for(let ee of S[T].keys())ee<q&&S[T].delete(ee);let oe=[];for(let ee=q;ee<=Y;ee++)for(let D of U(T,ee)){if(F<D.tB-Xv||F>D.end)continue;let Z=Math.hypot(D.x-P,D.z-M);if(Z>Math.min(kh,150*Math.sqrt(D.H/.1)))continue;let O=g.crestOnRay(L.s,ee,F,{});O&&(V.center.x=O.x,V.center.z=O.z,X.intersectsSphere(V)&&oe.push({e:D,pc:O,d:Z,left:!1}))}K.push({ri:T,here:oe})}le.length=0;for(let T=0;T<K.length;T++){let L=K[T],q=K[T+1]&&K[T+1].ri===L.ri+1?K[T+1]:null;for(let Y of L.here){let oe=null,ee=Q3;if(q)for(let D of q.here){if(D.e.m!==Y.e.m)continue;let Z=Math.hypot(D.e.x-Y.e.x,D.e.z-Y.e.z);Z<ee&&(ee=Z,oe=D)}oe&&(oe.left=!0),(F>=Y.e.tB||oe&&F>=oe.e.tB)&&le.push({a:Y,b:oe,d:Math.min(Y.d,oe?oe.d:Y.d)})}}for(let T of K)for(let L of T.here)!L.left&&F>=L.e.tB&&le.push({a:null,b:L,d:L.d});le.sort((T,L)=>T.d-L.d),Q=Math.min(le.length,t.seg);for(let T=0;T<Q;T++){let{a:L,b:q}=le[T];L&&q?(_(T,0,L.e,L.pc,1),_(T,1,q.e,q.pc,1)):L?(_(T,0,L.e,L.pc,1),_(T,1,L.e,H(L.pc,1),0)):(_(T,0,q.e,H(q.pc,-1),0),_(T,1,q.e,q.pc,1))}for(let T of n)T.clearUpdateRanges(),T.addUpdateRange(0,Q*4),T.needsUpdate=!0;i.instanceCount=l.instanceCount=Q,p.visible=Q>0},p.programs=F=>[[new qe.Mesh(i,h),F,null],[new qe.Points(l,d),F,null]],Object.defineProperty(p,"count",{get:()=>Q}),p}var Kv,Xv,Q3,kh,Qv=ve(()=>{Lt();hs();qo();_r();jv();Kv={low:{seg:48,along:3,rows:10,drops:12},medium:{seg:72,along:4,rows:14,drops:24},high:{seg:96,along:5,rows:18,drops:96}},Xv=1.5,Q3=20,kh=650});import*as Oe from"./vendor/three-0.187.0/three.module.js";function t1(a,e,{quality:t="high"}={}){let{n:o,dx:s,env:r}=Zv[t]||Zv.high,n=o*s,l={type:a.extensions.has("OES_texture_float_linear")?Oe.FloatType:Oe.HalfFloatType,format:Oe.RGFormat,minFilter:Oe.LinearFilter,magFilter:Oe.LinearFilter,wrapS:Oe.ClampToEdgeWrapping,wrapT:Oe.ClampToEdgeWrapping,depthBuffer:!1,generateMipmaps:!1},c=[new Oe.WebGLRenderTarget(o,o,l),new Oe.WebGLRenderTarget(o,o,l)],h=new Oe.WebGLRenderTarget(r,r,{count:2,type:Oe.HalfFloatType,minFilter:Oe.LinearFilter,magFilter:Oe.LinearFilter,depthBuffer:!1}),d=new Oe.WebGLRenderTarget(o,o,{type:Oe.HalfFloatType,minFilter:Oe.LinearMipmapLinearFilter,magFilter:Oe.LinearFilter,generateMipmaps:!0,depthBuffer:!1});d.texture.name="ripples";let u=e.gpu(),f=new Oe.Vector4(0,0,n,s),p={value:0},m=(_,H)=>new Oe.ShaderMaterial({glslVersion:Oe.GLSL3,vertexShader:fp,fragmentShader:_,uniforms:H,depthTest:!1,depthWrite:!1,toneMapped:!1});Vo(e);let g=m(pp(Ga+Br+zr),{...Ht,uWaveTime:p,uRpTile:{value:f},uRpSpacing:{value:zp(t)},...Wi(Je.WIND.toward),...u.uniforms,uWaveGrid:{value:u.grid},uWaveGridN:{value:u.gridN},uWaveFarGrid:{value:u.farGrid},uWaveFarN:{value:u.farN},uWaveDir:{value:u.dir},uWaveBeachGrid:{value:u.beachGrid}});g.name="ripples-env";let x={uState:{value:null},uEnvA:{value:h.textures[0]},uEnvB:{value:h.textures[1]},uRpTile:{value:f},uRpStep:{value:new Oe.Vector4},uRpGain:{value:e1.clone()},uRpParams:{value:eS.clone()},uRpBody:{value:new Oe.Vector4},uRpSteps:{value:[0,1,2,3].map(()=>new Oe.Vector4)}},v=m(mp,x);v.name="ripples-step";let w={uState:{value:null},uEnvA:{value:h.textures[0]},uRpTile:{value:f}},S=m(vp,w);S.name="ripples-out";let b=new Oe.Mesh(new Oe.PlaneGeometry(2,2),g);b.frustumCulled=!1;let y=new Oe.Scene;y.add(b);let C=new Oe.OrthographicCamera(-1,1,1,-1,0,1),R=(_,H)=>{b.material=_,a.setRenderTarget(H),a.render(y,C)},E=new Oe.Color,[k,B]=Do,W=0,I=0,U=0,G=!0,X=0,$=0,V=!0,Q=[],K=(_,H)=>{if(H<k-20||H>B+20)return!1;let F=e.shoreAt(H)[3];return _<F+22&&_+n>F-150},le={target:d,env:h.textures[1],envMargin:h.textures[0],tile:f,body:x.uRpBody.value,gain:x.uRpGain.value,params:x.uRpParams.value,lastMs:0,active:!1,steps:0,step(_,H,F=.012){Q.length>=4&&Q.shift(),Q.push([_,H,F])},get enabled(){return V},set enabled(_){V=_,_||(Ja.uRippleTile.value.w=0,G=!0)},update(_,H,F){let N=performance.now(),A=Ja.uRippleTile.value,P=H.position,M=P.x,T=P.z,L=Math.round(M/s)-o/2,q=Math.round(T/s)-o/2,Y=P.y,oe=Za();if(x.uRpGain.value.w=e1.w*(oe/fo)*Math.min(Math.max((oe-1)/1.2,0),1),le.active=V&&Y<30&&(K(L*s,T)||Y<e.tide(F)+3),!le.active){A.w=0,G=!0,X=F,le.steps=0,Q.length=0,le.lastMs=performance.now()-N;return}let ee=L-I,D=q-U;I=L,U=q,f.set(I*s,U*s,n,s);let Z=F-X;X=F;let O,ae,re=_.getRenderTarget();if(G||Z<0||Z>.5||Math.abs(ee)>=o/2||Math.abs(D)>=o/2){_.getClearColor(E);let te=_.getClearAlpha();_.setClearColor(0,0);for(let we of c)_.setRenderTarget(we),_.clear(!0,!1,!1);_.setClearColor(E,te),G=!1,$=0,ee=D=0,O=Jv,ae=F-(Jv-1)*Yr}else $+=Z,O=Math.min(Math.floor($/Yr),Lh),$=O===Lh?0:$-O*Yr,ae=F-(O-1)*Yr;let se=O>Lh;p.value=se?ae:F,R(g,h);let j=x.uRpSteps.value;for(let te=0;te<O;te++){let we=ae+te*Yr;se&&te>0&&te%J3===0&&(p.value=we,R(g,h));for(let ne=0;ne<4;ne++){let xe=Q[ne];xe?j[ne].set(xe[0],xe[1],0,xe[2]):j[ne].set(0,0,0,0)}Q.length=0,x.uState.value=c[W].texture,x.uRpStep.value.set(Yr,we,te===0?ee:0,te===0?D:0),W^=1,R(v,c[W])}O===0&&(ee||D)&&(x.uState.value=c[W].texture,x.uRpStep.value.set(0,F,ee,D),W^=1,R(v,c[W])),w.uState.value=c[W].texture,R(S,d),_.setRenderTarget(re),Ja.uRippleTex.value=d.texture,A.set(I*s,U*s,n,1-Oe.MathUtils.smoothstep(Y,12,30)),le.steps=O,le.lastMs=performance.now()-N},dispose(){for(let _ of[...c,h,d])_.dispose();for(let _ of[g,v,S])_.dispose();b.geometry.dispose(),Ja.uRippleTile.value.w=0}};return le}var Zv,Yr,Lh,Jv,J3,e1,eS,a1=ve(()=>{_t();Ns();Ur();Pl();Go();$o();qo();xs();Zv={high:{n:1024,dx:.035,env:192},medium:{n:768,dx:.045,env:160},low:{n:512,dx:.06,env:128}},Yr=1/60,Lh=3,Jv=60,J3=10,e1=new Oe.Vector4(6,12,6,1.4),eS=new Oe.Vector4(12e-7,.0012,0,40)});import*as ut from"./vendor/three-0.187.0/three.module.js";function iS(a,e){let t=(a-1)/2,o=e*t,s=5;for(let i=0;i<50;i++)s=Math.asinh(tS*s/o);let r=o/s,n=new Float32Array(a);for(let i=0;i<a;i++)n[i]=r*Math.sinh(s*(i/t-1));return{v:n,A:r}}function lS(a,e){let{v:t,A:o}=iS(a,e),s=new Float32Array(a*a*3),r=new Float32Array(a*a);for(let l=0;l<a;l++)for(let c=0;c<a;c++){let h=l*a+c;s[h*3]=t[c],s[h*3+2]=t[l];let d=Math.max(Math.abs(t[c]),Math.abs(t[l]))/o;r[h]=e*Math.sqrt(1+d*d)}let n=[];for(let l=0;l<a-1;l++)for(let c=0;c<a-1;c++){let h=Math.max(t[c],Math.min(0,t[c+1])),d=Math.max(t[l],Math.min(0,t[l+1]));if(Math.hypot(h,d)>aS)continue;let u=l*a+c,f=u+1,p=u+a,m=p+1;n.push(u,p,f,f,p,m)}let i=new ut.BufferGeometry;return i.setAttribute("position",new ut.BufferAttribute(s,3)),i.setAttribute("aSpacing",new ut.BufferAttribute(r,1)),i.setIndex(new ut.BufferAttribute(new Uint32Array(n),1)),{geometry:i,A:o}}function r1(a,e,{quality:t="high"}={}){let[o,s]=o1[t]||o1.high,{geometry:r,A:n}=lS(o,s),i=e.material.uniforms,l={uNearOrigin:{value:new ut.Vector2},uNearWarp:{value:new ut.Vector2(s,n)},uNearLensTile:{value:new ut.Vector4(0,0,Zr,0)}},c=new ut.ShaderMaterial({name:"ocean-near",uniforms:{...i,...l},vertexShader:Cl,fragmentShader:kl,defines:{OCEAN_NEAR:""},transparent:e.material.transparent,premultipliedAlpha:!0,blending:e.material.blending,blendSrc:e.material.blendSrc,blendDst:e.material.blendDst,blendSrcAlpha:e.material.blendSrcAlpha,blendDstAlpha:e.material.blendDstAlpha,depthWrite:!0}),h=new ut.Mesh(r,c);h.name="ocean-near",h.frustumCulled=!1,h.visible=!1,h.renderOrder=e.renderOrder-1,h.onBeforeRender=(...S)=>e.onBeforeRender(...S);let d=new ut.WebGLRenderTarget(Qr,Qr,{type:ut.FloatType,format:ut.RGBAFormat,minFilter:ut.NearestFilter,magFilter:ut.NearestFilter,depthBuffer:!1,generateMipmaps:!1});d.texture.name="ocean-near-lens";let u=Bt.block("near-lens",Qr,Qr),f=new ut.ShaderMaterial({name:"ocean-near-lens",uniforms:{...i,...l},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:Dp,depthTest:!1,depthWrite:!1,toneMapped:!1}),p=new ut.BufferGeometry;p.setAttribute("position",new ut.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));let m=new ut.Mesh(p,f);m.frustumCulled=!1;let g=new ut.OrthographicCamera(-1,1,1,-1,0,1),x=i.uNearPatch.value,v=2*s,w={mesh:h,geometry:r,uniforms:l,lensRegion:u,lensTile:l.uNearLensTile.value,enabled:!0,get active(){return x.w>.5},get weight(){return x.z},update(S,b){let y=S.position,C=y.y-b,R=w.enabled?s1(rS,nS,C)*(1-s1(sS,oS,C)):0;if(x.set(y.x,y.z,R,R>0?1:0),h.visible=R>0,l.uNearLensTile.value.w=0,R<=0)return;l.uNearOrigin.value.set(Math.round(y.x/v)*v,Math.round(y.z/v)*v),l.uNearLensTile.value.set((Math.round(y.x/Zr)-Qr/2)*Zr,(Math.round(y.z/Zr)-Qr/2)*Zr,Zr,1);let E=a.getRenderTarget();a.setRenderTarget(d),a.render(m,g),a.setRenderTarget(E),Bt.copy(a,d.texture,u)},programs:()=>[[m,g,null]],dispose(){d.dispose(),r.dispose(),p.dispose(),c.dispose(),f.dispose()}};return w}var o1,tS,aS,Qr,Zr,oS,sS,rS,nS,s1,n1=ve(()=>{Ur();po();o1={high:[257,.025],medium:[193,.035],low:[129,.05]},tS=7.5,aS=7.2,Qr=128,Zr=.0125,oS=1.2,sS=.6,rS=-6,nS=-4,s1=(a,e,t)=>{let o=Math.min(Math.max((t-a)/(e-a),0),1);return o*o*(3-2*o)}});var ro,Jr,Fh,i1,cS,l1,c1,Mo,h1,d1,u1,Ph,f1,p1,m1,v1,g1,x1,w1=ve(()=>{xs();Gs();_o();Ur();Oc();ro=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
`,Jr=xl+`
uniform vec3 uUwC;        // beam attenuation c (1/m)
uniform vec3 uUwB;        // scattering b (1/m)
uniform vec3 uUwKd;       // diffuse attenuation Kd of the downwelling light (1/m)
uniform vec3 uUwSun;      // the sun's beam just under the surface (irradiance across the beam)
uniform vec3 uUwSunDir;   // the refracted beam's direction (downward)
uniform float uUwLevel;   // mean water level (m) where the surface tile has no data: the tide with the shore's setup and surf beat
uniform float uUwTide;    // the tide alone (m): ground above it, outside the tile, may be dry
uniform sampler2D uUwEnv; // ripple environment: water surface y in .x
uniform vec4 uUwEnvTile;  // its corner x, z (m), edge (m), 1 = valid
uniform samplerCube uSkyCube;
uniform float uUwSkyLod;  // the sky cube's mip with a few texels per face
uniform float uUwNear;    // the camera's near plane (m)
uniform ivec4 uUwLensRegion; // the near patch's surface y (m) in .x over a square about the camera (nearPatch.js): its block in the data atlas
uniform vec4 uUwLensTile;    // its corner x, z (m), texel (m), 1 = valid

// Water surface height at xz: the ripple tile's copy of the ocean mesh
// near the camera, the level elsewhere.
float uw_surfaceAt(vec2 xz) {
  vec2 uv = (xz - uUwEnvTile.xy) / uUwEnvTile.z;
  if (uUwEnvTile.w < 0.5 || any(lessThan(uv, vec2(0.002))) || any(greaterThan(uv, vec2(0.998)))) return uUwLevel;
  // Handed over to the level over a ring about the tile's centre (the
  // camera), 0.3-0.45 of its edge: no straight edges to sweep across the
  // water as the tile follows the camera.
  return mix(uUwLevel, texture(uUwEnv, uv).x, 1.0 - smoothstep(0.3, 0.45, length(uv - 0.5)));
}

// The water surface as drawn: within 0.7 m of the camera the near patch's
// own height, short waves and ripples included (its lens tile, the function
// its vertices take), handed over to the grid's copy by the tile's edge at
// 0.8 m; the grid's copy elsewhere, and while no patch is drawn. Every
// underwater reader of the surface takes it from here.
float uw_surfaceTrue(vec2 xz) {
  return wv_lensSurface(uUwLensRegion, uUwLensTile, xz, uw_surfaceAt(xz));
}

// Gain on the water at the waterline (a photographer's split filter): the
// water there is a few stops darker than the sky over it, so it is lifted
// by up to uUwGradMax, fading out over the first 0.6 m of the camera's depth.
// From the surface this frame's tile holds, so it never lags the camera.
uniform float uUwGradMax;
float uw_grad(vec3 cam) {
  float depth = uw_surfaceTrue(cam.xz) - cam.y;
  return 1.0 + (uUwGradMax - 1.0) * (1.0 - smoothstep(0.0, 0.6, depth));
}

// Diffuse irradiance on a level surface just under the water: the sky
// (its cube's upper face, averaged) through the surface.
vec3 uw_skyE() {
  return 0.93 * 3.14159 * textureLod(uSkyCube, vec3(0.0, 1.0, 0.0), uUwSkyLod).rgb;
}

float uw_hg(float c, float g) {
  float d = 1.0 + g * g - 2.0 * g * c;
  return (1.0 - g * g) / (12.566 * d * sqrt(d));
}

// Light scattered toward the eye along a ray that starts z metres under the
// surface and runs d metres along rd: single scattering of the sun's beam
// and of the diffuse light, both dimming with depth along the way (closed
// form for a depth that changes linearly along the ray). Esky: uw_skyE().
vec3 uw_inscatter(vec3 rd, float z, float d, vec3 Esky) {
  vec3 Ks = uUwKd / max(-uUwSunDir.y, 0.2);
  vec3 k1 = max(uUwC - Ks * rd.y, vec3(0.03));
  vec3 k2 = max(uUwC - uUwKd * rd.y, vec3(0.03));
  float mu = dot(rd, -uUwSunDir);
  float ps = 0.5 * uw_hg(mu, 0.9) + 0.4 * uw_hg(mu, 0.5) + 0.1 / 12.566;
  // Diffuse light comes from above: forward-scattered toward an eye that
  // looks up, back-scattered toward one that looks down.
  float up = 0.5 + 0.5 * rd.y;
  float pd = (0.03 + 0.6 * up * up * up) / 3.14159;
  // Light scattered many times: mostly still travelling down, and greened
  // by the absorption along the few metres it wandered.
  vec3 ms = (uUwSun * -uUwSunDir.y + Esky) * exp(-2.5 * (uUwC - uUwB)) * ((0.12 + 0.3 * up) / 3.14159);
  vec3 sun = uUwSun * exp(-Ks * z) * ps * (1.0 - exp(-k1 * d)) / k1;
  vec3 dif = (Esky * pd + ms) * exp(-uUwKd * z) * (1.0 - exp(-k2 * d)) / k2;
  return uUwB * (sun + dif);
}
`,Fh=`
uniform sampler2D uUwCurv;   // surface curvature over the caustic tile: d2h/dx2, d2h/dxdz, d2h/dz2
uniform vec4 uUwCurvTile;    // its corner x, z (m), edge (m), texel (m)
uniform vec4 uUwFocusA;      // d(beam offset per metre of depth)/d(surface slope), 2x2 column-major
uniform vec2 uUwFocusO;      // from a point under water back up the beam: xz per metre of depth
uniform sampler2D uUwFocusMean;  // mean of uw_focusRaw per depth bin: at the seabed's blur (r), the shafts' (g)

const float UW_SHAFT_LOD = 4.5;

// The map from the surface to depth z, at tile uv: the beam through the
// curved surface focuses under convex water and spreads under concave, and
// the irradiance there is 1 / det of the map (relative to flat water). lod:
// the curvature map's mip. Past the first focus the map folds and 1 / det
// counts one of its preimages only, so its mean drifts above 1; the users
// below divide the mean out.
float uw_focusDet(vec2 uv, float z, float lod) {
  vec3 h = textureLod(uUwCurv, uv, lod).xyz;
  mat2 J = mat2(1.0) + z * mat2(uUwFocusA.xy, uUwFocusA.zw) * mat2(h.x, h.y, h.y, h.z);
  return determinant(J);
}
// How far (m) a caustic line spreads at depth z: the sun's disc (0.4 degrees
// across in water), small-angle forward scattering by the suspended sand,
// and a floor: even a few centimetres of surf water carry enough sand, and
// the swash enough bubbles, that its caustics are never hairlines.
float uw_causticWidth(float z) { return 0.012 + 0.007 * z + 0.012 * z; }
// 1 / |det| averaged over w metres where det changes by g per metre: the
// fold's 1 / x profile through a box of half-height u in det (L is its
// integral, floored at 0.06 so the fold itself stays finite). Two boxes,
// w and w / 3 wide, make a peaked kernel: a soft band, not a flat tube.
float uw_L(float x) { return x < 0.06 ? x / 0.06 : 1.0 + log(x / 0.06); }
float uw_box(float a, float u) {
  return a < u ? (uw_L(u + a) + uw_L(u - a)) / (2.0 * u) : (uw_L(a + u) - uw_L(a - u)) / (2.0 * u);
}
float uw_focusSoft(float det, float g, float w) {
  float a = abs(det), u = max(0.5 * g * w, 1e-4);
  return min(0.5 * (uw_box(a, u) + uw_box(a, u / 3.0)), 9.0);
}
float uw_focusBin(float z) { return clamp(log2(max(z, 0.03) / 0.03) / 0.321928, 0.0, 31.0); }   // 1.25x per bin
float uw_focusLod(float blur) { return log2(max(blur / uUwCurvTile.w, 1.0)); }
vec2 uw_focusUv(vec2 xz, float z) { return (xz + uUwFocusO * z - uUwCurvTile.xy) / uUwCurvTile.z; }
// Fades the focus out toward the tile's edges, over a round footprint (a
// disc inscribed in the tile, faded across its outer 45 %): a square fade
// leaves the tile's straight edges and corners visible through the water.
float uw_focusEdge(vec2 uv) { return 1.0 - smoothstep(0.27, 0.49, length(uv - 0.5)); }
vec2 uw_focusMean(float z) { return texture(uUwFocusMean, vec2((uw_focusBin(z) + 0.5) / 32.0, 0.5)).rg; }

// The shafts' soft focus at xz, z metres under the surface, mean 1.
float uw_focusShaft(vec2 xz, float z) {
  vec2 uv = uw_focusUv(xz, z);
  float w = uw_focusEdge(uv);
  if (w <= 0.0) return 1.0;
  float I = uw_focusSoft(uw_focusDet(uv, z, UW_SHAFT_LOD), 0.0, 0.0);
  return mix(1.0, I / max(uw_focusMean(z).g, 0.2), w);
}
`,i1=`
uniform sampler2D uUwPatch;   // d2h/dx2, d2h/dxdz, d2h/dz2, h over uUwPatchSize, tiled
uniform float uUwPatchSize;
uniform float uUwWindDir;
uniform float uUwCausticGain;  // the layers' curvature for the caustics
uniform float uUwSlopeGain;    // and their slope for the surface seen from below

const vec3 UW_LAYER_ANG = vec3(0.0, 2.2, 4.1);
const vec3 UW_LAYER_SCALE = vec3(1.0, 0.61, 1.7);
const vec3 UW_LAYER_SPEED = vec3(0.31, 0.24, 0.42);
const vec3 UW_LAYER_GAIN = vec3(1.0, 1.0, 0.7);

float uw_gust(vec2 p, float t) { return 0.55 + 0.9 * vnoise3(vec3(p * 0.045 + vec2(0.0, 0.5 * t), 4.0)); }

// Layer i at p: h(p) = s * patch(R (p - v t) / s). Its patch uv, rotation R.
vec2 uw_layerUv(int i, vec2 p, float t, out mat2 R) {
  float ang = UW_LAYER_ANG[i];
  float c = cos(ang), sn = sin(ang);
  R = mat2(c, sn, -sn, c);
  float va = uUwWindDir + ang * 0.3;
  vec2 v = UW_LAYER_SPEED[i] * vec2(sin(va), -cos(va));
  return R * (p - v * t) / (UW_LAYER_SCALE[i] * uUwPatchSize);
}

// Curvature (d2h/dx2, d2h/dxdz, d2h/dz2) of the layers: R^T H R / s each.
vec3 uw_wavesHessian(vec2 p, float t) {
  vec3 acc = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    mat2 R;
    vec3 h = texture(uUwPatch, uw_layerUv(i, p, t, R)).xyz;
    mat2 H = transpose(R) * mat2(h.x, h.y, h.y, h.z) * R;
    acc += UW_LAYER_GAIN[i] / UW_LAYER_SCALE[i] * vec3(H[0][0], H[0][1], H[1][1]);
  }
  return acc * uUwCausticGain * uw_gust(p, t);
}

// Slope of the layers, filtered to footprint fp (m).
vec2 uw_wavesSlope(vec2 p, float t, float fp) {
  vec2 acc = vec2(0.0);
  float texel = uUwPatchSize / float(textureSize(uUwPatch, 0).x);
  for (int i = 0; i < 3; i++) {
    mat2 R;
    vec2 uv = uw_layerUv(i, p, t, R);
    float tw = texel * UW_LAYER_SCALE[i];
    float lod = log2(max(fp / tw, 1.0));
    float d = exp2(lod) / float(textureSize(uUwPatch, 0).x);
    vec2 g = vec2(textureLod(uUwPatch, uv + vec2(d, 0.0), lod).w - textureLod(uUwPatch, uv - vec2(d, 0.0), lod).w,
                  textureLod(uUwPatch, uv + vec2(0.0, d), lod).w - textureLod(uUwPatch, uv - vec2(0.0, d), lod).w)
           / (2.0 * d * uUwPatchSize);
    acc += UW_LAYER_GAIN[i] * (transpose(R) * g);
  }
  return acc * uUwSlopeGain * uw_gust(p, t);
}
`,cS=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,l1=ro+Dt+`
uniform float uUwPatchSize;   // m
uniform float uUwWindDir;     // radians, direction the ripples run (x = sin, z = -cos)
varying vec2 vUv;

void main() {
  vec2 p = vUv * uUwPatchSize;
  float kq = 6.28319 / uUwPatchSize;
  vec4 acc = vec4(0.0);
  for (int i = 0; i < 96; i++) {
    float k = 1.5 * kq * pow(90.0 / (1.5 * kq), (float(i) + hash3i(ivec3(i, 11, 0))) / 96.0);
    float th = uUwWindDir + (hash3i(ivec3(i, 12, 0)) - 0.5) * 4.4;
    vec2 kv = round(k * vec2(sin(th), -cos(th)) / kq) * kq;
    float kk = length(kv);
    if (kk < 0.5 * kq) continue;
    float a = 0.05 * pow(kk / 10.0, -0.75) / kk;
    float s = a * sin(dot(kv, p) + 6.28319 * hash3i(ivec3(i, 13, 0)));
    acc += vec4(-s * vec3(kv.x * kv.x, kv.x * kv.y, kv.y * kv.y), s);
  }
  gl_FragColor = acc;
}
`,c1=ro+Dt+Ro+i1+`
uniform float uWaveTime;
uniform vec4 uUwCurvTile;
varying vec2 vUv;

void main() {
  vec2 p = uUwCurvTile.xy + vUv * uUwCurvTile.z;
  vec3 h = uw_wavesHessian(p, uWaveTime);
  // The ripple sim, by central differences of its slopes.
  float w = rippleWeight(p, vec2(0.0), vec2(0.0));
  if (w > 0.0) {
    vec2 uv = (p - uRippleTile.xy) / uRippleTile.z;
    float e = 1.0 / float(textureSize(uRippleTex, 0).x);
    vec2 sx = textureLod(uRippleTex, uv + vec2(e, 0.0), 0.0).yz - textureLod(uRippleTex, uv - vec2(e, 0.0), 0.0).yz;
    vec2 sz = textureLod(uRippleTex, uv + vec2(0.0, e), 0.0).yz - textureLod(uRippleTex, uv - vec2(0.0, e), 0.0).yz;
    h += w * vec3(sx.x, 0.5 * (sx.y + sz.x), sz.y) / (2.0 * e * uRippleTile.z);
  }
  gl_FragColor = vec4(h, 1.0);
}
`,Mo=cS,h1=ro+Fh+`
void main() {
  float z = 0.03 * exp2(floor(gl_FragCoord.x) * 0.321928);
  float w = uw_causticWidth(z);
  float lod = uw_focusLod(w);
  // The seabed's (r) as the caustic pass shades it, its blur from the slope
  // of det between neighbouring texels; the shafts' (g).
  float du = exp2(floor(lod)) / float(textureSize(uUwCurv, 0).x);
  float dm = du * uUwCurvTile.z;
  vec2 acc = vec2(0.0);
  // 1 / |det| is heavy-tailed (sparse bright lines): 144 samples
  // averaged to well under its mean (the caustics came out ~1.5x too bright
  // on average); 1024 settle it.
  for (int j = 0; j < 32; j++) for (int i = 0; i < 32; i++) {
    vec2 uv = 0.1 + 0.8 * (vec2(float(i), float(j)) + vec2(0.31, 0.67)) / 32.0;
    float d0 = uw_focusDet(uv, z, lod);
    vec2 g = vec2(uw_focusDet(uv + vec2(du, 0.0), z, lod), uw_focusDet(uv + vec2(0.0, du), z, lod)) - d0;
    acc += vec2(uw_focusSoft(d0, length(g) / dm, w), uw_focusSoft(uw_focusDet(uv, z, UW_SHAFT_LOD), 0.0, 0.0));
  }
  gl_FragColor = vec4(acc / 1024.0, 0.0, 1.0);
}
`,d1=ro+Ba+Jr+Fh+`
uniform sampler2D tDepth;   // a copy of the scene's depth so far
uniform mat4 uProjInv;
uniform mat4 uCamWorld;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec2 uRes;
uniform float uFarOk;       // 1: also beyond the surface tile (camera under water)
uniform sampler2D uUwEnvMargin;   // ripple environment: water margin d (m, > 0 wet) in .x
uniform vec3 uCamPos;

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float dz = texture(tDepth, uv).r;
  if (dz >= 1.0) discard;
  vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, dz * 2.0 - 1.0, 1.0);
  vec3 vp = v.xyz / v.w;
  vec3 X = (uCamWorld * vec4(vp, 1.0)).xyz;
  vec2 tu = (X.xz - uUwEnvTile.xy) / uUwEnvTile.z;
  bool inTile = uUwEnvTile.w > 0.5 && all(greaterThan(tu, vec2(0.0))) && all(lessThan(tu, vec2(1.0)));
  if (!inTile && uFarOk < 0.5) discard;
  // Only under water: below the surface the tile holds, where the wave
  // model has water (its margin; dry ground stores the surface 2 cm under
  // the model's ground, which behind the beach is a placeholder far above
  // the bluff), fading in over the first centimetre, and out 15-30 m from
  // the camera, where caustics are sub-pixel shimmer.
  float z = uw_surfaceTrue(X.xz) - X.y;
  vec4 envA = inTile ? texture(uUwEnvMargin, tu) : vec4(1.0, 0.0, 0.0, 0.0);   // margin, velocity, turbulence
  float foam = inTile ? texture(uUwEnv, tu).y : 0.0;
  float wet = smoothstep(0.0, 0.01, envA.x);
  float near = 1.0 - smoothstep(15.0, 30.0, length(X - uCamPos));
  // Above the water the caustics end with the tile: fade them out over a
  // round footprint inside it, or the tile's square edge shows through the
  // water as a line that steps whenever the tile recentres.
  float edge = uFarOk > 0.5 ? 1.0 : 1.0 - smoothstep(0.3, 0.49, length(tu - 0.5));
  // Focusing needs depth: a surface curved over centimetres focuses the sun
  // some tens of centimetres down, so a film of swash, the run-up's last
  // centimetres or a puddle shows the plain lit sand, and the pattern grows
  // in over the first 25 cm. Foam and turbulent water (the swash sheet, the
  // bore) are smooth or broken, not rippled: they focus little either.
  float depthC = smoothstep(0.03, 0.25, z);
  float calm = (1.0 - smoothstep(0.1, 0.6, foam)) * (1.0 - 0.7 * smoothstep(0.1, 0.6, envA.w));
  float mask = depthC * calm * wet * near * edge;
  if (mask <= 0.0) discard;
  // Footprint of the pixel on the ground. The sun's disc and the turbid
  // water spread each caustic line over uw_causticWidth(z): the curvature
  // map is read blurred over that width (waves shorter than it make no
  // lines there), and the fold's 1 / det is floored where det changes by
  // less than its own value across it.
  // det, its slope and the blur are found exactly as UW_FOCUS_MEAN_FRAG
  // finds them (from neighbouring texels at the same mip, not from the
  // pixel's derivatives), so dividing by that mean leaves the caustics'
  // average at 1: they redistribute the sun, not add to it. (With the
  // pixel's own blur and slope the mean came out near 2, a brighter patch.)
  float fp = length(fwidth(X));
  float cw = uw_causticWidth(z);
  float lod = uw_focusLod(cw);
  vec2 fuv = uw_focusUv(X.xz, z);
  float det = uw_focusDet(fuv, z, lod);
  float du = exp2(floor(lod)) / float(textureSize(uUwCurv, 0).x);
  vec2 gd = vec2(uw_focusDet(fuv + vec2(du, 0.0), z, lod), uw_focusDet(fuv + vec2(0.0, du), z, lod)) - det;
  float g = length(gd) / (du * uUwCurvTile.z);
  float I = mix(1.0, uw_focusSoft(det, g, cw) / max(uw_focusMean(z).r, 0.2), uw_focusEdge(fuv));
  // Caustics fade to their mean where a pixel spans more than a line's
  // width or two (the pattern's lines are 1-3 cm): smaller, they shimmer.
  float fade = 1.0 - smoothstep(0.6 * cw + 0.01, 2.5 * cw + 0.03, fp);
  // Only the sun's share of the light focuses.
  vec3 Esky = uw_skyE();
  float es = dot(uSunColor, vec3(0.2126, 0.7152, 0.0722)) * max(uSunDir.y, 0.0);
  float share = es / (es + dot(Esky, vec3(0.2126, 0.7152, 0.0722)) + 1e-4) * cloudShadow(X);
  gl_FragColor = vec4(vec3(1.0 + mask * share * fade * (I - 1.0)), 1.0);
}
`,u1=ro+Bc+Jr+`
uniform sampler2D tDepth;   // a copy of the scene's depth so far
uniform mat4 uProjInv;
uniform mat4 uCamWorld;
uniform vec3 uCamPos;
uniform vec2 uRes;

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float dz = texture(tDepth, uv).r;
  if (dz >= 1.0) discard;
  vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, dz * 2.0 - 1.0, 1.0);
  vec3 X = (uCamWorld * vec4(v.xyz / v.w, 1.0)).xyz;
  float z = uw_surfaceTrue(X.xz) - X.y;
  // Outside the surface tile only ground under the tide is surely under
  // water (the swash band above it comes and goes).
  vec2 tu = (X.xz - uUwEnvTile.xy) / uUwEnvTile.z;
  float inTile = uUwEnvTile.w * (1.0 - smoothstep(0.3, 0.45, length(tu - 0.5)));
  z *= mix(smoothstep(uUwTide + 0.05, uUwTide - 0.15, X.y), 1.0, inTile);
  if (z <= 0.0) discard;
  vec3 V = normalize(uCamPos - X);
  float cosT = sqrt(max(1.0 - (1.0 - V.y * V.y) / 1.77, 0.0));
  vec3 tau = wv_columnTau(smoothstep(7.0, 1.0, z) * 0.75, z, cosT);
  vec3 f = tau / max(wv_columnMean(tau), 1e-4);
  gl_FragColor = vec4(mix(vec3(1.0), min(f, vec3(3.0)), smoothstep(0.0, 0.02, z)), 1.0);
}
`,Ph=ro+Dt+Ba+Ro+Jr+i1+Ir+`
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uSkyFlip;
uniform float uWaveTime;
uniform sampler2D uUwHorizon;   // per azimuth from the camera: tan of the land's elevation, its distance (m)
varying vec3 vWorld;
varying vec4 vUnder;   // slope x, z of the swell and wind waves, roller, water depth (m)

// The land above the water in direction d (from the air side), if it rises
// above d there: its radiance in .rgb and coverage in .a.
vec4 uw_land(vec3 d, vec3 Esky, float fp) {
  float u = fract(atan(d.x, -d.z) / 6.28319);
  vec2 hz = texture(uUwHorizon, vec2(u, 0.5)).xy;
  float tanE = d.y / max(length(d.xz), 1e-4);
  float a = 1.0 - smoothstep(-0.004, 0.004, tanE - hz.x);
  if (a <= 0.0) return vec4(0.0);
  // Slopes facing the camera, lit by the low sun and the sky, hazed with
  // distance toward the sky at the horizon.
  vec3 n = normalize(vec3(-d.x, 0.7, -d.z));
  vec3 lit = vec3(0.1, 0.1, 0.08) / 3.14159 * (uSunColor * max(dot(n, normalize(uSunDir)), 0.0) + Esky / 0.93 * 0.6);
  return vec4(lit, a * exp(-hz.y / 9000.0));
}

void main() {
  if (vUnder.w <= 0.0) discard;
  vec2 p = vWorld.xz;
  float t = uWaveTime;
#ifdef OCEAN_NEAR
  if (wv_nearR(p) > WV_NEAR_RD) discard;
#else
  if (uNearPatch.w > 0.5 && wv_nearR(p) < WV_NEAR_R1) discard;   // the near patch draws it
#endif
  // Only a ray that starts under the water sees the surface from below.
  // This pixel's ray starts at the near plane; where that point is above
  // the surface (the one the composite tests, uw_surfaceTrue), a back face
  // here is the far side of a wave, or, with the eye in a trough just above
  // the water, the far field, whose swell the grid flattens to the mean
  // level above the eye: left out, so the composite need not paint over it.
  // (A whole-camera test, the eye more than 25 cm above the water, kept them
  // within that margin, and the composite covered them with the sky
  // mirrored flat.)
  vec3 I = normalize(vWorld - cameraPosition);
  vec3 fwd = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
  vec3 Pn = cameraPosition + I * (uUwNear / max(dot(I, fwd), 1e-3));
  vec2 dpx = dFdx(p), dpy = dFdy(p);
  float fp = max(length(dpx), length(dpy));
  if (Pn.y > uw_surfaceTrue(Pn.xz)) discard;
  // Slope: swell and wind waves from the vertices, the short waves (those
  // the footprint resolves; the rest roughen the sun's image) and the
  // ripple sim per pixel.
  vec2 slope = vUnder.xy + uw_wavesSlope(p, t, fp);
  float var = 0.0015 + 0.006 * smoothstep(0.005, 0.08, fp);
  slope += rippleSample(p, dpx, dpy).yz;
  vec3 N = normalize(vec3(-slope.x, 1.0, -slope.y));
  vec3 Esky = uw_skyE();

  // The water below, as the surface reflects it: the seabed through the
  // water, and the water's own light.
  vec3 R = reflect(I, N);
  R.y = min(R.y, -0.02);
  R = normalize(R);
  float tb = vUnder.w / -R.y;
  vec3 Ed = uUwSun * -uUwSunDir.y + Esky;
  vec3 bed = vec3(0.2, 0.18, 0.14) / 3.14159 * Ed * exp(-uUwKd * vUnder.w * 1.2);
  vec3 below = bed * exp(-uUwC * tb) + uw_inscatter(R, 0.05, tb, Esky);

  // Out through the surface: Fresnel on the air side (reciprocity), zero
  // past the critical angle.
  vec3 T = refract(I, -N, 1.333);
  vec3 col = below;
  if (dot(T, T) > 0.0) {
    float ct = max(dot(T, N), 0.0);
    float F = 0.02 + 0.98 * pow(1.0 - ct, 5.0);
    vec3 d = T;
    d.y = max(d.y, 0.002);
    d = normalize(d);
    vec3 sky = textureLod(uSkyCube, vec3(uSkyFlip * d.x, d.y, d.z), 0.0).rgb;
    vec4 land = uw_land(d, Esky, fp);
    sky = mix(sky, land.rgb, land.a);
    // The sun: its half-degree disc, spread by the slopes the pixel cannot
    // resolve, behind the clouds' shadow.
    vec3 L = normalize(uSunDir);
    float w2 = 2.2e-5 + 4.0 * var;
    float c2 = max(2.0 * (1.0 - dot(d, L)), 0.0);
    vec3 sun = uSunColor * cloudShadow(vWorld) * exp(-c2 / w2) / (3.14159 * w2);
    col = mix((sky + min(sun, vec3(30000.0))) * 1.777, below, F);
  }

  // Whitewater seen from below: aerated water glowing with the light it
  // lets through.
  float roller = vUnder.z;
  if (roller > 0.01) {
    float n = vnoise3(vec3(p * 1.3, t * 0.5)) * 0.6 + vnoise3(vec3(p * 3.7, t * 0.8)) * 0.4;
    float cov = smoothstep(0.3, 0.7, roller * (0.6 + 0.8 * n));
    vec3 Eair = uSunColor * max(uSunDir.y, 0.0) + Esky / 0.93;
    col = mix(col, Eair * 0.3 / 3.14159, cov);
  }
  // Alpha 2 marks the surface seen from below for the water composite.
  gl_FragColor = vec4(col, 2.0);
}
`,f1=ro+Jr+Fh+`
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform mat4 uProjInv;
uniform mat4 uCamWorld;
uniform vec3 uCamPos;
uniform float uNear;
uniform float uFar;
uniform float uSubmerged;   // 1: every pixel is under water
uniform float uShafts;      // shaft gain (0 = none)
uniform float uSkyFlip;
varying vec2 vUv;

float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }

void main() {
  vec2 ndc = vUv * 2.0 - 1.0;
  vec4 vp = uProjInv * vec4(ndc, -1.0, 1.0);
  vec3 vdir = normalize(vp.xyz / vp.w);
  vec3 rd = normalize(mat3(uCamWorld) * vdir);
  float tNear = uNear / -vdir.z;
  vec3 Pn = uCamPos + rd * tNear;
  // How far under the surface the ray starts, in pixels: the surface as
  // drawn, short waves and ripples included (the near patch's), so the
  // meniscus follows it across the lens.
  float under = uw_surfaceTrue(Pn.xz) - Pn.y;
  float px = under / max(fwidth(under), 1e-7);

  float dz = texture(tDepth, vUv).r;
  float tHit = dz < 1.0 ? ((uNear * uFar) / ((uFar - uNear) * dz - uFar)) / vdir.z : 1e4;
  float d = max(tHit - tNear, 0.0);
  vec4 C4 = texture(tColor, vUv);
  vec3 C = C4.rgb;
  float zb = 0.0;
  if (dz < 1.0) {
    // The seabed was lit as if in air: dim it by the water above it.
    vec3 X = uCamPos + rd * tHit;
    zb = uw_surfaceTrue(X.xz) - X.y;
    C *= mix(vec3(1.0), 0.85 * exp(-uUwKd * zb * 1.2), smoothstep(0.02, 0.1, zb));
  }
  vec3 Esky = uw_skyE();
  // In the air: the water drawn from above, whose surface is the one
  // tested here, already shows.
  if (uSubmerged < 0.5 && px < -2.5) discard;
  float z0 = max(uw_surfaceTrue(uCamPos.xz) - uCamPos.y, 0.0);
  vec3 col = C * exp(-uUwC * d) + uw_inscatter(rd, z0, d, Esky);

  // Shafts: the beam's in-scattering again, focused by the surface along
  // the first metres of the ray (the mean is already in uw_inscatter).
  float ps = uw_hg(dot(rd, -uUwSunDir), 0.9);
  if (uShafts > 0.0 && ps > 0.02) {
    vec3 Ks = uUwKd / max(-uUwSunDir.y, 0.2);
    float len = min(d, 10.0);
    const int N = 18;
    float ds = len / float(N);
    float j = ign(gl_FragCoord.xy);
    vec3 acc = vec3(0.0);
    for (int i = 0; i < N; i++) {
      float s = (float(i) + j) * ds;
      vec3 P = uCamPos + rd * (tNear + s);
      float z = max(uUwLevel - P.y, 0.0);
      float f = max(uw_focusShaft(P.xz, z) - 1.0, -0.6);
      acc += f * exp(-Ks * z - uUwC * s);
    }
    vec3 col0 = col;
    col += uShafts * uUwB * uUwSun * 0.8 * ps * smoothstep(0.02, 0.06, ps) * acc * ds;
    // Looking straight up the beam every sample of the ray maps to nearly
    // the same point of the surface, so a spot the waves spread left a black
    // hole beside the sun: the shafts darken the water by at most a third.
    col = max(col, 0.67 * col0);
  }

  col *= uw_grad(uCamPos);

  // The meniscus: the water climbing the lens leaves a dark band along the
  // line, lit by a thin bright rim of sky caught in its curve on the air
  // side.
  float a = 1.0;
  if (uSubmerged < 0.5) {
    float band = 1.0 - smoothstep(0.0, 3.0, abs(px - 0.5));
    float rim = exp(-(px + 1.8) * (px + 1.8) / 0.8);
    vec3 skyH = textureLod(uSkyCube, normalize(vec3(uSkyFlip * rd.x, 0.05, rd.z)), 2.0).rgb;
    col = col * (1.0 - 0.75 * band) + 0.6 * rim * skyH;
    if (px < 0.0) { a = max(band * 0.75, rim); col = 0.6 * rim * skyH; }
  }
  gl_FragColor = vec4(col, a);
}
`,p1=ro+Jr+`
attribute vec4 aSeed;        // position in the box (0..1), size and brightness
uniform float uTime;
uniform float uBox;          // edge of the box that wraps around the camera (m)
uniform vec2 uSway;          // orbital sway direction (x, z) times its amplitude (m)
uniform float uSwayW;        // its angular frequency (1/s)
varying vec3 vCol;
varying float vDist;

void main() {
  vec3 p = aSeed.xyz * uBox;
  p.y -= 0.015 * uTime * (0.5 + aSeed.w);
  p.xz += uSway * sin(uSwayW * uTime + p.x * 0.05);
  p += 0.04 * sin(vec3(1.3, 0.9, 1.1) * uTime + aSeed.zxy * 37.0);
  p -= uBox * floor((p - cameraPosition) / uBox + 0.5);
  float surf = uw_surfaceTrue(p.xz);
  vec4 mv = viewMatrix * vec4(p, 1.0);
  vDist = -mv.z;
  vec3 rd = normalize(p - cameraPosition);
  float z = max(surf - p.y, 0.0);
  vec3 Esky = uw_skyE();
  vec3 Ks = uUwKd / max(-uUwSunDir.y, 0.2);
  float ps = 0.8 * uw_hg(dot(rd, -uUwSunDir), 0.8) + 0.2 / 12.566;
  vCol = (uUwSun * exp(-Ks * z) * ps + Esky * exp(-uUwKd * z) * 0.12) * exp(-uUwC * vDist) * (0.3 + aSeed.w);
  vCol *= uw_grad(cameraPosition);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(1.0 + 9.0 * aSeed.w / max(vDist, 0.3), 1.0, 6.0);
  if (p.y > surf || vDist < 0.35) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,m1=ro+`
uniform sampler2D tDepth;
uniform vec2 uRes;
uniform float uNear;
uniform float uFar;
varying vec3 vCol;
varying float vDist;

void main() {
  float dz = texture(tDepth, gl_FragCoord.xy / uRes).r;
  float zScene = dz < 1.0 ? -(uNear * uFar) / ((uFar - uNear) * dz - uFar) : 1e4;
  if (vDist > zScene) discard;
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r = dot(q, q);
  if (r > 1.0) discard;
  gl_FragColor = vec4(vCol * (1.0 - r) * 2.0, 0.0);
}
`,v1=ro+Dt+`
#define UW_DROPS 18
uniform sampler2D tDiffuse;
uniform float uAge;      // s since the lens left the water
uniform float uSeed;
uniform vec2 uAspect;    // (width / height, 1)
uniform vec4 uDrops[UW_DROPS];   // centre (x in 0..aspect, y in 0..1), radius, opacity
uniform vec4 uTrails[UW_DROPS];  // where its trail starts (x, y), width, opacity
varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  vec2 q = uv * uAspect;
  // The draining sheet: a wavy refraction whose lower edge falls off the lens.
  float edge = 1.15 - 1.6 * uAge;
  float sheet = smoothstep(edge - 0.05, edge + 0.08, uv.y) * (1.0 - smoothstep(0.6, 1.2, uAge));
  vec2 off = sheet * 0.012 * vec2(vnoise3(vec3(q * 7.0, uAge * 3.0 + uSeed)) - 0.5, vnoise3(vec3(q * 7.0 + 9.0, uAge * 3.0)) - 0.5);
  float shade = 1.0 - 0.15 * sheet;
  for (int i = 0; i < UW_DROPS; i++) {
    vec4 d = uDrops[i];
    if (d.w <= 0.0) continue;
    // Its trail: a thin wet smear from where it started running.
    vec4 tr = uTrails[i];
    if (tr.w > 0.0) {
      vec2 a = tr.xy, b = d.xy, ab = b - a;
      float h = clamp(dot(q - a, ab) / max(dot(ab, ab), 1e-8), 0.0, 1.0);
      vec2 dv = (q - a - ab * h) / tr.z;
      float w = exp(-dot(dv, dv)) * tr.w * h;
      off += dv * tr.z * 0.15 * w / uAspect;
      shade *= 1.0 - 0.06 * w;
    }
    vec2 dq = (q - d.xy) / d.z;
    float d2 = dot(dq, dq);
    if (d2 < 1.0) {
      // A small ball lens: the view behind it flipped and squeezed, a dark
      // rim where it bends light away, a glint of sky near its top.
      float hh = sqrt(1.0 - d2);
      off += (-dq * d.z * 1.6 * hh - (q - d.xy) * 0.6) * d.w / uAspect;
      float rim = smoothstep(0.55, 1.0, d2);
      shade *= mix(1.0, (0.92 + 0.2 * hh) * (1.0 - 0.45 * rim), d.w);
      vec2 gq = dq - vec2(-0.3, 0.45);
      shade += d.w * 0.5 * exp(-dot(gq, gq) / 0.02);
    }
  }
  vec3 col = texture(tDiffuse, uv + off).rgb;
  gl_FragColor = vec4(col * shade, 1.0);
}
`,g1=ro+`
uniform sampler2D uHeightMap;
uniform vec4 uHeightBounds;   // x0, z0, x1, z1
uniform vec3 uCamPos;
uniform float uUwLevel;   // the water level: the land is seen from the surface, and only what stands above it
void main() {
  float az = (floor(gl_FragCoord.x) + 0.5) / 128.0 * 6.28319;
  vec2 dir = vec2(sin(az), -cos(az));
  float best = -1.0, dist = 1e4;
  float t = 10.0;
  for (int i = 0; i < 64; i++) {
    vec2 p = uCamPos.xz + dir * t;
    vec2 uv = (p - uHeightBounds.xy) / (uHeightBounds.zw - uHeightBounds.xy);
    if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) break;
    float h = textureLod(uHeightMap, uv, 0.0).r - t * t / 1.27e7;
    // (Seabed shallower than a submerged camera is not land: as land it put a
    // dark fringe at the window's rim beside the sun.)
    float e = (h - uUwLevel) / t;
    if (h > uUwLevel + 0.05 && e > best) { best = e; dist = t; }
    t *= 1.12;
  }
  gl_FragColor = vec4(best, dist, 0.0, 1.0);
}
`,x1=ro+Jr+`
uniform vec3 uCamPos;
uniform float uReach;   // m around the camera to sample
void main() {
  float c = uw_surfaceTrue(uCamPos.xz);
  float lo = c, hi = c;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.785398;
    float s = uw_surfaceTrue(uCamPos.xz + uReach * vec2(cos(a), sin(a)));
    lo = min(lo, s); hi = max(hi, s);
  }
  gl_FragColor = vec4(c, lo, hi, uUwEnvTile.w);
}
`});import*as ue from"./vendor/three-0.187.0/three.module.js";function Es(a){let e=new ue.Mesh(y1,a);return e.frustumCulled=!1,e}function Nh(a,e,t,o){let s=Math.hypot(e,1,t),r=-e/s,n=1/s,i=-t/s,l=-a.x,c=-a.y,h=-a.z,d=1/en,u=r*l+n*c+i*h,f=1-d*d*(1-u*u),p=d*u+Math.sqrt(Math.max(f,0)),m=d*l-p*r,g=d*c-p*n,x=d*h-p*i;return o[0]=m/-g,o[1]=x/-g,o}function S1({renderer:a,scene:e,camera:t,ocean:o,near:s,ripples:r,waveField:n,sceneTarget:i,land:l,quality:c="high"}){let h=b1[c]||b1.high,d={uUwC:{value:Dh.c.clone()},uUwB:{value:Dh.b.clone()},uUwKd:{value:Dh.kd.clone()},uUwSun:{value:new ue.Vector3},uUwSunDir:{value:new ue.Vector3(0,-1,0)},uUwLevel:{value:0},uUwGradMax:{value:uS},uUwTide:{value:0},uUwEnv:{value:r.env},uUwEnvTile:{value:new ue.Vector4(0,0,1,0)},uUwLensRegion:{value:s.lensRegion},uUwLensTile:{value:s.lensTile},uDataAtlas:Bt.uniform,uSkyCube:he.uSkyCube,uSkyFlip:{value:1},uUwSkyLod:{value:6},uUwCurvTile:{value:new ue.Vector4(0,0,Zl,Zl/h.curv)},uUwFocusA:{value:new ue.Vector4(1,0,0,1)},uUwFocusO:{value:new ue.Vector2}},u=new ue.WebGLRenderTarget(512,512,{type:ue.HalfFloatType,minFilter:ue.LinearMipmapLinearFilter,magFilter:ue.LinearFilter,wrapS:ue.RepeatWrapping,wrapT:ue.RepeatWrapping,generateMipmaps:!0,depthBuffer:!1});u.texture.name="underwater-wave-patch",d.uUwPatch={value:u.texture},d.uUwPatchSize={value:4},d.uUwWindDir={value:Je.WIND.toward*Math.PI/180};let f=1,p=.25;d.uUwCausticGain={value:f},d.uUwSlopeGain={value:p},d.uUwNear={value:.3};let m=new ue.ShaderMaterial({name:"underwater-wave-patch",vertexShader:Mo,fragmentShader:l1,uniforms:d,depthTest:!1,depthWrite:!1,toneMapped:!1}),g=Es(m),x=!1,v=new ue.WebGLRenderTarget(h.curv,h.curv,{type:ue.HalfFloatType,minFilter:ue.LinearMipmapLinearFilter,magFilter:ue.LinearFilter,generateMipmaps:!0,depthBuffer:!1});v.texture.name="underwater-curvature",d.uUwCurv={value:v.texture};let w=o.material.uniforms,S=new ue.ShaderMaterial({name:"underwater-curvature",vertexShader:Mo,fragmentShader:c1,uniforms:{...d,...Ja,uWaveTime:w.uWaveTime},depthTest:!1,depthWrite:!1,toneMapped:!1}),b=Es(S),y=new ue.WebGLRenderTarget(32,1,{type:ue.FloatType,depthBuffer:!1});d.uUwFocusMean={value:y.texture};let C=new ue.ShaderMaterial({name:"underwater-focus-mean",vertexShader:Mo,fragmentShader:h1,uniforms:d,depthTest:!1,depthWrite:!1,toneMapped:!1}),R=Es(C),E=new ue.WebGLRenderTarget(128,1,{type:ue.FloatType,depthBuffer:!1});d.uUwHorizon={value:E.texture};let k=new ue.ShaderMaterial({name:"underwater-horizon",vertexShader:Mo,fragmentShader:g1,uniforms:{uHeightMap:he.uHeightMap,uHeightBounds:he.uHeightBounds,uCamPos:{value:new ue.Vector3},uUwLevel:d.uUwLevel},depthTest:!1,depthWrite:!1,toneMapped:!1}),B=Es(k),W=new ue.Vector3(1e9,0,0),I=new ue.WebGLRenderTarget(1,1,{type:ue.FloatType,depthBuffer:!1}),U=new ue.ShaderMaterial({name:"underwater-probe",vertexShader:Mo,fragmentShader:x1,uniforms:{...d,uCamPos:{value:new ue.Vector3},uReach:{value:.45}},depthTest:!1,depthWrite:!1,toneMapped:!1}),G=Es(U),X=new Float32Array(4),$={pending:!1,valid:!1,c:0,lo:0,hi:0,at:new ue.Vector3(1e9,0,0)},V=new ue.ShaderMaterial({name:"ocean-under",vertexShader:Ml,fragmentShader:Ph,uniforms:{...w,...d},defines:{OCEAN_UNDER:""},side:ue.BackSide}),Q=new ue.Mesh(o.geometry,V);Q.name="ocean-under",Q.frustumCulled=!1,Q.visible=!1,Q.onBeforeRender=(...ie)=>o.onBeforeRender(...ie),e.add(Q);let K=new ue.ShaderMaterial({name:"ocean-near-under",vertexShader:Cl,fragmentShader:Ph,uniforms:{...w,...s.uniforms,...d},defines:{OCEAN_UNDER:"",OCEAN_NEAR:""},side:ue.BackSide}),le=new ue.Mesh(s.geometry,K);le.name="ocean-near-under",le.frustumCulled=!1,le.visible=!1,le.onBeforeRender=(...ie)=>o.onBeforeRender(...ie),e.add(le);let _=new ue.WebGLRenderTarget(1,1,{depthTexture:new ue.DepthTexture(1,1,ue.FloatType)});_.depthTexture.format=ue.DepthFormat;let H=new ue.Vector2(1,1),F={...d,tDepth:{value:_.depthTexture},uProjInv:{value:new ue.Matrix4},uCamWorld:{value:new ue.Matrix4},uSunDir:he.uSunDir,uSunColor:he.uSunColor,uCloudShadowMap:he.uCloudShadowMap,uCloudShadowMatrix:he.uCloudShadowMatrix,uRes:{value:H},uFarOk:{value:0},uUwEnvMargin:{value:r.envMargin},uCamPos:{value:new ue.Vector3}},N=new ue.ShaderMaterial({name:"underwater-caustics",vertexShader:Mo,fragmentShader:d1,uniforms:F,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:ue.CustomBlending,blendEquation:ue.AddEquation,blendSrc:ue.DstColorFactor,blendDst:ue.ZeroFactor,blendSrcAlpha:ue.ZeroFactor,blendDstAlpha:ue.OneFactor}),A=Es(N);A.name="underwater-caustics",A.renderOrder=-1e6,A.visible=!1;let P=!1,M=ie=>{let me=ie.getRenderTarget();me!==i||P||(ie.copyTextureToTexture(i.depthTexture,_.depthTexture),ie.setRenderTarget(me),P=!0)};A.onBeforeRender=M,e.add(A);let T=new ue.ShaderMaterial({name:"underwater-column-tint",vertexShader:Mo,fragmentShader:u1,uniforms:{...d,tDepth:F.tDepth,uProjInv:F.uProjInv,uCamWorld:F.uCamWorld,uCamPos:F.uCamPos,uRes:F.uRes},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:ue.CustomBlending,blendEquation:ue.AddEquation,blendSrc:ue.DstColorFactor,blendDst:ue.ZeroFactor,blendSrcAlpha:ue.ZeroFactor,blendDstAlpha:ue.OneFactor}),L=Es(T);L.name="underwater-column-tint",L.renderOrder=-2e6,L.onBeforeRender=M,e.add(L);let q=new ue.ShaderMaterial({name:"underwater-composite",vertexShader:Mo,fragmentShader:f1,uniforms:{...d,tColor:{value:null},tDepth:{value:null},uProjInv:F.uProjInv,uCamWorld:F.uCamWorld,uCamPos:{value:new ue.Vector3},uNear:{value:.3},uFar:{value:1e3},uSubmerged:{value:0},uShafts:{value:1.4}},depthTest:!1,depthWrite:!1,toneMapped:!1,blending:ue.CustomBlending,blendEquation:ue.AddEquation,blendSrc:ue.OneFactor,blendDst:ue.OneMinusSrcAlphaFactor,blendSrcAlpha:ue.OneFactor,blendDstAlpha:ue.OneMinusSrcAlphaFactor}),Y=Es(q),oe=new ue.BufferGeometry;{let ie=h.particles,me=new Float32Array(ie*4),Re=625341585,ke=()=>(Re^=Re<<13,Re^=Re>>>17,Re^=Re<<5,(Re>>>0)/4294967296);for(let Me=0;Me<ie*4;Me++)me[Me]=ke();for(let Me=0;Me<ie;Me++)me[Me*4+3]=Math.pow(me[Me*4+3],3);oe.setAttribute("aSeed",new ue.BufferAttribute(me,4)),oe.setAttribute("position",new ue.BufferAttribute(new Float32Array(ie*3),3))}let ee=new ue.ShaderMaterial({name:"underwater-particles",vertexShader:p1,fragmentShader:m1,uniforms:{...d,tDepth:q.uniforms.tDepth,uRes:{value:new ue.Vector2(1,1)},uNear:q.uniforms.uNear,uFar:q.uniforms.uFar,uTime:{value:0},uBox:{value:7},uSway:{value:new ue.Vector2},uSwayW:{value:.6}},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:ue.CustomBlending,blendEquation:ue.AddEquation,blendSrc:ue.OneFactor,blendDst:ue.OneFactor}),D=new ue.Points(oe,ee);D.frustumCulled=!1;let Z=new ue.Scene;Z.add(D);let O=new ue.ShaderMaterial({name:"underwater-lens",vertexShader:Mo,fragmentShader:v1,uniforms:{tDiffuse:{value:null},uAge:{value:0},uSeed:{value:1},uAspect:{value:new ue.Vector2(1,1)},uDrops:{value:Array.from({length:Hh},()=>new ue.Vector4)},uTrails:{value:Array.from({length:Hh},()=>new ue.Vector4)}},depthTest:!1,depthWrite:!1,toneMapped:!1});class ae extends Zt{constructor(){super(),this.enabled=!1,this.quad=new oa(O)}render(me,Re,ke){O.uniforms.tDiffuse.value=ke.texture,O.uniforms.uAspect.value.set(ke.width/ke.height,1),me.setRenderTarget(this.renderToScreen?null:Re),this.quad.render(me)}dispose(){this.quad.dispose()}}let re=new ae,se=Array.from({length:Hh},()=>({x:0,y:0,r:0,a:0,vx:0,vy:0,hold:0,grow:0,tx:0,ty:0,ta:0})),j=1,te=()=>(j=j*16807%2147483647,j/2147483647),we=new ue.Quaternion,ne=new ue.Quaternion,xe=new ue.Vector3,pe=new ue.Vector3,Se=new ue.Vector3,Ne={x:0,y:0},et=ie=>{j=1+Math.floor(Math.random()*1e6);for(let me of se)me.x=te()*ie,me.y=te(),me.r=.012+.035*te()*te(),me.a=1,me.vx=me.vy=0,me.hold=.2+1*te(),me.grow=.006*te(),me.tx=me.x,me.ty=me.y,me.ta=0},ot=(ie,me,Re)=>{xe.set(0,-1,0).applyQuaternion(ne.copy(t.quaternion).invert());let ke=Math.hypot(xe.x,xe.y)||1,Me=xe.x/ke,je=xe.y/ke;ne.copy(we).invert().multiply(t.quaternion);let Pe=2*Math.acos(Math.min(1,Math.abs(ne.w))),Qe=Pe>1e-6?1/Math.sin(Pe/2):0,Ze=t.fov*Math.PI/180,St=ie>0?ne.y*Qe*Pe/ie/Ze:0,Vt=ie>0?ne.x*Qe*Pe/ie/Ze:0;pe.copy(t.position).sub(Se).applyQuaternion(ne.copy(t.quaternion).invert());let co=ie>0?pe.x/ie:0,yo=1-Math.exp(-ie/.4);Ne.x+=(.15*St-.02*co-Ne.x)*yo,Ne.y+=(-.15*Vt-Ne.y)*yo;for(let Le of se){if(Le.a<=0)continue;Le.r+=Le.grow*ie,Le.hold-=ie;let ze=Le.hold<=0&&Le.r>.017,xt=ze?.08+3*(Le.r-.017):0;ze&&Le.ta<=0&&(Le.tx=Le.x,Le.ty=Le.y),Le.vx+=(Me*xt-Le.vx)*Math.min(1,ie*6),Le.vy+=(je*xt-Le.vy)*Math.min(1,ie*6),Le.x+=(Le.vx+Ne.x)*ie,Le.y+=(Le.vy+Ne.y)*ie,ze&&(Le.ta=Math.min(1,Le.ta+ie*2),Le.r-=.004*xt*ie*10,te()<ie*.8&&(Le.hold=.3+te(),Le.grow=.002*te())),Le.ta=Math.max(0,Le.ta-ie*(ze?0:.35));let ra=.0022*(1+2*Math.min(Re,1));Le.r-=ra*ie,Le.r<.006&&(Le.a=Math.max(0,Le.a-ie*2)),(Le.y<-.1||Le.x<-.1||Le.x>me+.1||Le.y>1.1)&&(Le.a=0)}let So=O.uniforms;se.forEach((Le,ze)=>{So.uDrops.value[ze].set(Le.x,Le.y,Math.max(Le.r,.004),Le.a),So.uTrails.value[ze].set(Le.tx,Le.ty,Math.max(Le.r*.35,.003),Le.ta*Le.a)})},mt=new ue.Vector3,lt=new ue.Vector3,J=[0,0],fe=[0,0],ge=[],be=0,_e=!1,z=zh,ce=null,de={state:"air",enabled:!0,caustics:!0,get shafts(){return q.uniforms.uShafts.value},set shafts(ie){q.uniforms.uShafts.value=ie},particles:!0,lensPass:re,surfaceAtCamera:null,get cameraUnder(){return _e},get lensAge(){return z},uniforms:d,materials:{surface:V,caustics:N,composite:q,particles:ee,curvature:S},setSize(ie,me){_.setSize(ie,me),a.initRenderTarget(_),H.set(ie,me),ee.uniforms.uRes.value.set(ie,me)},beforeRipples(ie){let me=t.position;if(ie>0){let Me=Math.hypot(me.x-mt.x,me.z-mt.z)/ie;be+=(Math.min(Me,5)-be)*Math.min(1,ie*4)}mt.copy(me);let Re=de.surfaceAtCamera,ke=de.enabled&&Re!=null&&me.y-1.6<Re&&me.y+.15>Re;r.body.set(me.x,me.z,.22,ke?1.5+6*be:0)},update(ie,me){let Re=Za(),ke=Math.sqrt(Re/fo)*Math.min(Math.max((Re-1)/1.2,0),1);d.uUwCausticGain.value=f*ke,d.uUwSlopeGain.value=p*ke;let Me=t.position,je=r.active,Pe=r.tile;d.uUwEnvTile.value.set(Pe.x,Pe.y,Pe.z,je?1:0);let Qe=Ms+(fS-Ms)*s.weight;t.near!==Qe&&(t.near=Qe,t.updateProjectionMatrix()),d.uUwNear.value=t.near;let Ze=n.tide(ie),St=$.valid&&$.at.distanceTo(Me)<.3,Vt;if(!de.enabled)Vt="air";else if(!je)Vt=Me.y>Ze+3?"air":"mixed";else if(!$.valid||$.at.distanceTo(Me)>3)Vt=Me.y>Ze+3?"air":"mixed";else{let Et=dS+.5*$.at.distanceTo(Me);Vt=Me.y>$.hi+Et?"air":Me.y<$.lo-Et?"under":"mixed"}de.state=Vt,de.surfaceAtCamera=je?$.valid?$.c:null:Ze,d.uUwLevel.value=n.levelAt(Me.z,ie),d.uUwTide.value=Ze;let co=St||!je,yo=co&&Me.y<de.surfaceAtCamera,So=Me.distanceTo(lt)>1;lt.copy(Me);let Le=t.aspect||1;So?z=zh:_e&&!yo&&co&&(z=0,O.uniforms.uSeed.value=1+Math.floor(Math.random()*1e3),et(Le)),(co||So)&&(_e=yo),z+=me,re.enabled=de.enabled&&z<zh&&!_e,O.uniforms.uAge.value=z,re.enabled&&ot(me,Le,be),we.copy(t.quaternion),Se.copy(Me);let ze=he.uSunDir.value,xt=Math.max(ze.y,0),ra=Math.sqrt(1-xt*xt)/en,ha=Math.sqrt(1-ra*ra),Yo=0;if(xt>1e-4){let Et=(xt-en*ha)/(xt+en*ha),Yt=(en*xt-ha)/(en*xt+ha);Yo=1-.5*(Et*Et+Yt*Yt)}let _s=he.uSunColor.value,Rs=Yo*xt/ha;d.uUwSun.value.set(_s.r*Rs,_s.g*Rs,_s.b*Rs);let ar=Math.hypot(ze.x,ze.z)||1;d.uUwSunDir.value.set(-ze.x/ar*ra,-ha,-ze.z/ar*ra);let ga=.001;Nh(ze,0,0,J),d.uUwFocusO.value.set(-J[0],-J[1]);let st=d.uUwFocusA.value;Nh(ze,ga,0,fe),st.x=(fe[0]-J[0])/ga,st.y=(fe[1]-J[1])/ga,Nh(ze,0,ga,fe),st.z=(fe[0]-J[0])/ga,st.w=(fe[1]-J[1])/ga;let ft=he.uSkyCube.value,Tt=ft&&(ft.image&&ft.image.width||ft.width);d.uUwSkyLod.value=Tt?Math.max(Math.log2(Tt)-2,0):0,d.uSkyFlip.value=ft&&ft.isRenderTargetTexture?1:-1,pt.uSandUnderwater.value=de.enabled&&_e&&Vt!=="air"?de.surfaceAtCamera??Ze:-1e4,pt.uSandWaterEnv.value=r.env,pt.uSandWaterTile.value.copy(d.uUwEnvTile.value),pt.uSandWaterLensRegion.value.copy(s.lensRegion),pt.uSandWaterLensTile.value.copy(s.lensTile),de.enabled?pt.uSandWaterLevel.value.set(d.uUwLevel.value,Ze):pt.uSandWaterLevel.value.set(-1e4,-1e4),de.enabled||(pt.uSandWaterTile.value.w=pt.uSandWaterLensTile.value.w=0);let Xt=de.enabled&&de.caustics&&(je&&Ja.uRippleTile.value.w>0&&Me.y-Ze<30||Vt!=="air");if(A.visible=Xt,L.visible=de.enabled&&Vt==="air",P=!1,F.uFarOk.value=Vt==="air"?0:1,Q.visible=Vt!=="air",le.visible=Q.visible&&s.active,Xt||Vt!=="air"){let Et=Zl/h.curv,Yt=Me.x,Qo=Me.z;d.uUwCurvTile.value.set((Math.round(Yt/Et)-h.curv/2)*Et,(Math.round(Qo/Et)-h.curv/2)*Et,Zl,Et);let ho=a.getRenderTarget();x||(a.setRenderTarget(u),a.render(g,ja),x=!0),a.setRenderTarget(v),a.render(b,ja),a.setRenderTarget(y),a.render(R,ja),Vt!=="air"&&he.uHeightMap.value&&W.distanceTo(Me)>2&&(k.uniforms.uCamPos.value.copy(Me),W.copy(Me),a.setRenderTarget(E),a.render(B,ja)),a.setRenderTarget(ho)}if(je&&de.enabled&&Me.y<Ze+3&&!$.pending){U.uniforms.uCamPos.value.copy(Me);let Et=a.getRenderTarget();a.setRenderTarget(I),a.render(G,ja),a.setRenderTarget(Et),$.pending=!0;let Yt=Me.clone();a.readRenderTargetPixelsAsync(I,0,0,1,1,X).then(()=>{$.valid=X[3]>.5,$.c=X[0],$.lo=X[1],$.hi=X[2],$.at.copy(Yt)}).catch(()=>{}).finally(()=>{$.pending=!1})}else je||($.valid=!1);let Wt=ee.uniforms;Wt.uTime.value=ie;let xa=n.dirDeg*Math.PI/180;Wt.uSway.value.set(Math.sin(xa)*.25,-Math.cos(xa)*.25)},beginFrame(){if(de.state==="under"){ge.length=0;for(let ie of l)ie.visible&&(ie.visible=!1,ge.push(ie));ce=t.far,t.far=hS,t.updateProjectionMatrix()}},endFrame(){for(let ie of ge)ie.visible=!0;ge.length=0,ce!=null&&(t.far=ce,t.updateProjectionMatrix(),ce=null)},composite(ie,me,Re){if(de.state==="air")return;let ke=q.uniforms;t.updateMatrixWorld(),ke.tColor.value=me.texture,ke.tDepth.value=me.depthTexture,ke.uCamPos.value.setFromMatrixPosition(t.matrixWorld),ke.uNear.value=t.near,ke.uFar.value=t.far,ke.uSubmerged.value=de.state==="under"?1:0;let Me=ie.getRenderTarget(),je=ie.autoClear;ie.autoClear=!1,ie.setRenderTarget(Re),ie.render(Y,ja),de.particles&&ie.render(Z,t),ie.setRenderTarget(Me),ie.autoClear=je},invalidate(){x=!1,W.set(1e9,0,0)},setCamera(){t.updateMatrixWorld(),F.uProjInv.value.copy(t.projectionMatrixInverse),F.uCamWorld.value.copy(t.matrixWorld),F.uCamPos.value.setFromMatrixPosition(t.matrixWorld)},programs(){return[[Q,t,e],[le,t,e],[A,t,e],[L,t,e],[g,ja,null],[b,ja,null],[R,ja,null],[B,ja,null],[G,ja,null],[Y,ja,null],[D,t,Z],[re.quad._mesh,ja,null]]},dispose(){for(let ie of[u,v,y,E,I,_])ie.dispose();for(let ie of[T,m,S,C,k,U,V,K,N,q,ee,O])ie.dispose();oe.dispose(),e.remove(Q,le,A,L)}};return de}var en,Dh,b1,Zl,hS,dS,zh,Hh,uS,fS,y1,ja,E1=ve(()=>{go();Lt();Ur();xs();Go();$o();Io();po();w1();en=1.333,Dh={c:new ue.Vector3(.95,.64,.74),b:new ue.Vector3(.42,.42,.4),kd:new ue.Vector3(.6,.2,.28)},b1={high:{curv:1024,particles:5e3},medium:{curv:768,particles:3500},low:{curv:512,particles:2e3}},Zl=28,hS=60,dS=.3,zh=7,Hh=18,uS=6,fS=.1,y1=new ue.BufferGeometry;y1.setAttribute("position",new ue.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));ja=new ue.OrthographicCamera(-1,1,1,-1,0,1)});var Js,Wh=ve(()=>{$o();Js=`
${Ep()}

float sat(float x) { return clamp(x, 0.0, 1.0); }
float remap(float v, float a, float b, float c, float d) { return c + (v - a) / (b - a) * (d - c); }
float safeSqrt(float x) { return sqrt(max(x, 0.0)); }

// Lights (atmosphere.js setSun). The key light (the sun by day, the Moon at
// night) shines from uSunDir with illuminance uKeyE above the air (RGB, times
// the pre-exposure). While the Moon is the key, the sun still lights the
// upper air: uTwi.xyz is the true sun and uTwi.w its illuminance (0 when the
// sun is the key or too deep for twilight). uPre: the pre-exposure.
uniform vec3 uSunDir;
uniform vec3 uKeyE;
uniform vec4 uTwi;
uniform float uPre;
uniform float uHazeScale;   // the marine haze through the day (MORNING_HAZE) and with the wind (HAZE_WIND)
uniform float uSprayScale;  // the surf spray with the wind (params.js SPRAY_WIND)

// Altitude above the sphere of a scene point (metres).
float altitudeOf(vec3 p) {
  float q = dot(p.xz, p.xz) + p.y * p.y + 2.0 * R_GROUND * p.y;   // |p-c|^2 - R^2
  return q / (sqrt(dot(p.xz, p.xz) + (p.y + R_GROUND) * (p.y + R_GROUND)) + R_GROUND);
}
vec3 upAt(vec3 p) { return normalize(vec3(p.x, p.y + R_GROUND, p.z)); }

// Distance along a ray from altitude h with zenith cosine mu to the sphere
// of altitude hs. far = true: the far (outgoing) root. Returns -1 if none.
float distToShell(float h, float mu, float hs, bool far) {
  float r = R_GROUND + h, rs = R_GROUND + hs;
  float disc = (rs - r) * (rs + r) + (r * mu) * (r * mu);
  if (disc < 0.0) return -1.0;
  float s = sqrt(disc);
  return far ? -r * mu + s : -r * mu - s;
}
float distToTop(float h, float mu) {
  float r = R_GROUND + h;
  float disc = (R_TOP - r) * (R_TOP + r) + (r * mu) * (r * mu);
  return max(0.0, -r * mu + safeSqrt(disc));
}
bool hitsGround(float h, float mu) {
  float r = R_GROUND + h;
  return mu < 0.0 && (r * mu) * (r * mu) - h * (2.0 * R_GROUND + h) >= 0.0;
}
float distToGround(float h, float mu) {
  float r = R_GROUND + h;
  return -r * mu - safeSqrt((r * mu) * (r * mu) - h * (2.0 * R_GROUND + h));
}

// --- Media -----------------------------------------------------------------

// sF: marine haze scattering (its phase is phaseFog).
struct Medium { vec3 sR; float sM; vec3 sF; vec3 ext; };

float ozoneDensity(float h) { return max(0.0, 1.0 - abs(h - OZONE_C) / OZONE_W); }

// Marine boundary-layer haze relative to FOG_EXT, horizontally uniform
// reference (the near-shore sea): sea-spray surface layer plus the
// well-mixed layer under the inversion (params.js ATMO.FOG_*).
float hazeSurface(float h) { return FOG_W1 * exp(-h / FOG_H); }
float hazeMixed(float h) { return (1.0 - FOG_W1) / (1.0 + exp(min((h - FOG_ZI) / FOG_DZ, 60.0))); }
float hazeRef(float h) { return hazeSurface(h) + hazeMixed(h); }
// Vertical column of the mixed layer above h (metres of sea-level-equivalent
// haze); the surface layer's is hazeSurface(h) * FOG_H.
float hazeMixedColumn(float h) {
  float x = (FOG_ZI - h) / FOG_DZ;
  return (1.0 - FOG_W1) * FOG_DZ * (x > 30.0 ? x : log(1.0 + exp(max(x, -60.0))));
}

// Spherically symmetric part (used by the LUTs), with the reference haze.
Medium airMedium(float h) {
  Medium m;
  float dr = exp(-h / RAY_H), dm = exp(-h / MIE_H), df = hazeRef(h);
  m.sR = RAY_SCA * dr;
  m.sM = MIE_SCA * dm;
  m.sF = FOG_SCA * df;
  m.ext = m.sR + vec3(MIE_EXT * dm) + OZONE_ABS * ozoneDensity(h) + FOG_EXT * df;
  return m;
}

// --- Transmittance LUT (Bruneton 2017 parametrisation) ----------------------

uniform sampler2D uTransLUT;   // 256 x 128
uniform sampler2D uMsLUT;      // 32 x 32
// 128 rows put a dozen within the marine layer's first kilometre.
const vec2 TRANS_SIZE = vec2(256.0, 128.0);
const vec2 MS_SIZE = vec2(32.0, 32.0);

vec2 transmittanceUV(float h, float mu) {
  float r = R_GROUND + h;
  float rho = safeSqrt(h * (2.0 * R_GROUND + h));
  float d = distToTop(h, mu);
  float dmin = R_TOP - r, dmax = rho + H_TOP_RHO;
  float xmu = (d - dmin) / (dmax - dmin);
  float xr = rho / H_TOP_RHO;
  vec2 uv = vec2(xmu, xr);
  return uv * (1.0 - 1.0 / TRANS_SIZE) + 0.5 / TRANS_SIZE;
}

// Transmittance to the top of the atmosphere (ignores the ground).
vec3 transmittanceToTop(float h, float mu) {
  return texture(uTransLUT, transmittanceUV(clamp(h, 0.0, R_TOP - R_GROUND - 1.0), mu)).rgb;
}

// Sunlight transmittance at altitude h for a sun at zenith cosine mus,
// with a soft terminator across the solar disc.
vec3 sunTransmittance(float h, float mus) {
  float r = R_GROUND + h;
  float sinHorizon = R_GROUND / r;
  float cosHorizon = -safeSqrt(1.0 - sinHorizon * sinHorizon);
  float vis = smoothstep(-SUN_RADIUS, SUN_RADIUS, mus - cosHorizon);
  return transmittanceToTop(h, max(mus, cosHorizon + 1e-4)) * vis;
}

// Altitude axis on sqrt(h), so the marine layer gets rows of its own.
vec3 msLookup(float h, float mus) {
  vec2 uv = vec2(mus * 0.5 + 0.5, sqrt(sat(h / (R_TOP - R_GROUND))));
  uv = uv * (1.0 - 1.0 / MS_SIZE) + 0.5 / MS_SIZE;
  return texture(uMsLUT, uv).rgb;
}

// --- Phase functions ---------------------------------------------------------

float phaseRayleigh(float c) { return 3.0 / (16.0 * PI) * (1.0 + c * c); }
float phaseHG(float c, float g) {
  float g2 = g * g;
  return (1.0 - g2) / (4.0 * PI * pow(max(1.0 + g2 - 2.0 * g * c, 1e-5), 1.5));
}
float phaseCS(float c, float g) {   // Cornette-Shanks
  float g2 = g * g;
  return 3.0 / (8.0 * PI) * (1.0 - g2) * (1.0 + c * c) / ((2.0 + g2) * pow(max(1.0 + g2 - 2.0 * g * c, 1e-5), 1.5));
}
// Marine haze: broad forward lobe, the coarse mode's aureole peak and a weak
// backscatter lobe.
float phaseFog(float c) {
  return (1.0 - FOG_AUR_W - FOG_BACK_W) * phaseHG(c, FOG_G) + FOG_AUR_W * phaseHG(c, FOG_AUR_G) + FOG_BACK_W * phaseHG(c, FOG_BACK_G);
}

// Clear-sky radiance (air and the reference marine haze: no local haze
// variation, clouds or shadows) seen from altitude h along rd, for a light
// from sunDir with illuminance E above the air: single scattering plus the
// multiple-scattering LUT, with n quadratic steps (at most 32).
vec3 clearSkyRadiance(float h, vec3 rd, vec3 sunDir, vec3 E, int n) {
  float r0 = R_GROUND + h;
  float mu = rd.y;
  bool gnd = hitsGround(h, mu);
  float tMax = gnd ? distToGround(h, mu) : distToTop(h, mu);
  float c = dot(rd, sunDir);
  float pR = phaseRayleigh(c), pM = phaseCS(c, MIE_G), pF = phaseFog(c);
  vec3 T = vec3(1.0), L = vec3(0.0);
  for (int i = 0; i < 32; i++) {
    if (i >= n) break;
    float u0 = float(i) / float(n), u1 = float(i + 1) / float(n);
    float t0 = tMax * u0 * u0, t1 = tMax * u1 * u1, t = 0.5 * (t0 + t1), dt = t1 - t0;
    vec3 p = vec3(0.0, h, 0.0) + rd * t;
    float ph = max(altitudeOf(p), 0.0);
    float mus = dot(upAt(p), sunDir);
    Medium m = airMedium(ph);
    vec3 sca = m.sR + vec3(m.sM) + m.sF;
    vec3 S = E * (sunTransmittance(ph, mus) * (m.sR * pR + m.sM * pM + m.sF * pF) + msLookup(ph, mus) * sca);
    vec3 st = exp(-m.ext * dt);
    L += T * (S - S * st) / m.ext;
    T *= st;
  }
  if (gnd) {
    vec3 p = vec3(0.0, h, 0.0) + rd * tMax;
    float mus = dot(upAt(p), sunDir);
    L += T * E * sunTransmittance(0.0, mus) * max(mus, 0.0) * GROUND_ALBEDO / PI;
  }
  return L;
}

// Clear sky lit by the key light and, at twilight (NIGHT variants only), by
// the sun below it.
vec3 clearSkyAll(float h, vec3 rd, int n) {
  vec3 L = clearSkyRadiance(h, rd, uSunDir, uKeyE, n);
#ifdef NIGHT
  if (uTwi.w > 0.0) L += clearSkyRadiance(h, rd, uTwi.xyz, vec3(uTwi.w), n);
#endif
  return L;
}

// Interleaved gradient noise (Jimenez 2014): cheap, well distributed jitter.
float ign(vec2 px) { return fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))); }
`});import*as io from"./vendor/three-0.187.0/three.module.js";function mS(){return Jl||(Jl=new io.BufferGeometry,Jl.setAttribute("position",new io.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))),Jl}var pS,Jl,no,e0=ve(()=>{pS=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Jl=null;no=class{constructor(e,t,{defines:o={},blending:s=io.NoBlending}={}){this.material=new io.ShaderMaterial({vertexShader:pS,fragmentShader:e,uniforms:t,defines:o,depthTest:!1,depthWrite:!1,blending:s,toneMapped:!1}),this.mesh=new io.Mesh(mS(),this.material),this.mesh.frustumCulled=!1,this.camera=new io.OrthographicCamera(-1,1,1,-1,0,1)}get uniforms(){return this.material.uniforms}render(e,t,o=0){let s=e.getRenderTarget(),r=e.getActiveCubeFace(),n=e.getActiveMipmapLevel(),i=e.autoClear;e.autoClear=!1,e.setRenderTarget(t,o),e.render(this.mesh,this.camera),e.setRenderTarget(s,r,n),e.autoClear=i}dispose(){this.material.dispose()}}});import*as lo from"./vendor/three-0.187.0/three.module.js";function T1(a,e){return new lo.WebGLRenderTarget(a,e,{type:lo.FloatType,format:lo.RGBAFormat,depthBuffer:!1,minFilter:lo.LinearFilter,magFilter:lo.LinearFilter,wrapS:lo.ClampToEdgeWrapping,wrapT:lo.ClampToEdgeWrapping,generateMipmaps:!1})}function _1(a){let e=T1(256,128),t=T1(32,32),o=new no(vS,{});o.render(a,e);let s=new no(gS,{uTransLUT:{value:e.texture}});return s.render(a,t),o.dispose(),s.dispose(),{trans:e,ms:t}}var vS,gS,R1=ve(()=>{Wh();e0();vS=`
${Js}
varying vec2 vUv;
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5) / (TRANS_SIZE - 1.0);
  float xmu = uv.x, xr = uv.y;
  float rho = H_TOP_RHO * xr;
  float h = rho * rho / (sqrt(rho * rho + R_GROUND * R_GROUND) + R_GROUND);
  float r = R_GROUND + h;
  float dmin = R_TOP - r, dmax = rho + H_TOP_RHO;
  float d = dmin + xmu * (dmax - dmin);
  float mu = d == 0.0 ? 1.0 : (H_TOP_RHO * H_TOP_RHO - rho * rho - d * d) / (2.0 * r * d);
  mu = clamp(mu, -1.0, 1.0);
  float tMax = distToTop(h, mu);
  vec3 od = vec3(0.0);
  const int N = 96;
  for (int i = 0; i < N; i++) {
    // Quadratic spacing keeps the dense low layers well sampled.
    float u0 = float(i) / float(N), u1 = float(i + 1) / float(N);
    float t0 = tMax * u0 * u0, t1 = tMax * u1 * u1, t = 0.5 * (t0 + t1);
    float hh = safeSqrt(t * t + 2.0 * r * mu * t + r * r) - R_GROUND;
    od += airMedium(max(hh, 0.0)).ext * (t1 - t0);
  }
  gl_FragColor = vec4(exp(-od), 1.0);
}`,gS=`
${Js}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5) / (MS_SIZE - 1.0);
  float mus = uv.x * 2.0 - 1.0;
  float h = max(uv.y * uv.y * (R_TOP - R_GROUND), 1.0);
  vec3 sunDir = vec3(0.0, mus, safeSqrt(1.0 - mus * mus));
  float r = R_GROUND + h;
  vec3 L2 = vec3(0.0), fms = vec3(0.0);
  const int SQ = 8;
  const int N = 32;
  for (int i = 0; i < SQ; i++) for (int j = 0; j < SQ; j++) {
    float phi = 2.0 * PI * (float(i) + 0.5) / float(SQ);
    float cosT = 1.0 - 2.0 * (float(j) + 0.5) / float(SQ);
    float sinT = safeSqrt(1.0 - cosT * cosT);
    vec3 rd = vec3(cos(phi) * sinT, cosT, sin(phi) * sinT);
    float mu = rd.y;
    bool gnd = hitsGround(h, mu);
    float tMax = gnd ? distToGround(h, mu) : distToTop(h, mu);
    vec3 T = vec3(1.0), L = vec3(0.0), F = vec3(0.0);
    for (int k = 0; k < N; k++) {
      float u0 = float(k) / float(N), u1 = float(k + 1) / float(N);
      float t0 = tMax * u0 * u0, t1 = tMax * u1 * u1, t = 0.5 * (t0 + t1), dt = t1 - t0;
      vec3 p = vec3(0.0, r, 0.0) + rd * t;
      float pr = length(p);
      float ph = pr - R_GROUND;
      vec3 up = p / pr;
      float mus2 = dot(up, sunDir);
      Medium m = airMedium(max(ph, 0.0));
      vec3 sca = m.sR + vec3(m.sM) + m.sF;
      vec3 ext = max(m.ext, vec3(1e-12));
      vec3 Ts = sunTransmittance(max(ph, 0.0), mus2);
      vec3 stepT = exp(-ext * dt);
      vec3 S = sca * Ts / (4.0 * PI);
      L += T * (S - S * stepT) / ext;
      F += T * (sca - sca * stepT) / ext;
      T *= stepT;
    }
    if (gnd) {
      vec3 p = vec3(0.0, r, 0.0) + rd * tMax;
      vec3 up = normalize(p);
      float mus2 = dot(up, sunDir);
      L += T * sunTransmittance(0.0, mus2) * max(mus2, 0.0) * GROUND_ALBEDO / PI;
    }
    L2 += L; fms += F / (4.0 * PI);
  }
  float inv = 1.0 / float(SQ * SQ);
  // Average over the sphere: the 4 pi solid angle times the 1/(4 pi) phase.
  L2 *= inv * 4.0 * PI / (4.0 * PI);
  fms *= inv * 4.0 * PI;
  gl_FragColor = vec4(L2 / (1.0 - fms), 1.0);
}`});import*as Jt from"./vendor/three-0.187.0/three.module.js";function A1(a,e,t){let o=new Jt.WebGL3DRenderTarget(e,e,e,{format:Jt.RGBAFormat,type:Jt.UnsignedByteType,depthBuffer:!1}),s=o.texture;s.wrapS=s.wrapT=s.wrapR=Jt.RepeatWrapping,s.minFilter=s.magFilter=Jt.LinearFilter,s.generateMipmaps=!1;let r=new no(t,{uLayer:{value:0},uSize:{value:e}});for(let n=0;n<e;n++)r.uniforms.uLayer.value=n,r.render(a,o,n);return r.dispose(),o}function M1(a){let e=A1(a,128,xS),t=A1(a,32,wS),o=new Jt.WebGLRenderTarget(512,512,{format:Jt.RGBAFormat,type:Jt.UnsignedByteType,depthBuffer:!1,wrapS:Jt.RepeatWrapping,wrapT:Jt.RepeatWrapping,minFilter:Jt.LinearMipmapLinearFilter,magFilter:Jt.LinearFilter,generateMipmaps:!0}),s=new no(bS,{uSize:{value:512}});return s.render(a,o),s.dispose(),{shape:e,detail:t,flat:o}}var Oh,xS,wS,bS,C1=ve(()=>{e0();Oh=`
uvec3 pcg3d(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}
vec3 hash33(ivec3 c, int seed) { return vec3(pcg3d(uvec3(c + 4096) + uvec3(seed * 7919))) * (1.0 / 4294967296.0); }
ivec3 wrap3(ivec3 c, int period) { return ((c % period) + period) % period; }

// Worley noise in [0,1] (1 at feature points), period cells per unit cube.
float worley(vec3 p, int period, int seed) {
  vec3 q = p * float(period);
  ivec3 ci = ivec3(floor(q));
  vec3 f = fract(q);
  float d = 1e9;
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec3 o = ivec3(x, y, z);
    vec3 fp = vec3(o) + hash33(wrap3(ci + o, period), seed) - f;
    d = min(d, dot(fp, fp));
  }
  return 1.0 - clamp(sqrt(d), 0.0, 1.0);
}
float worleyFbm(vec3 p, int period, int seed) {
  return worley(p, period, seed) * 0.625 + worley(p, period * 2, seed + 1) * 0.25 + worley(p, period * 4, seed + 2) * 0.125;
}

// Tileable gradient noise in [-1,1].
float gnoise3(vec3 p, int period, int seed) {
  vec3 q = p * float(period);
  ivec3 i = ivec3(floor(q));
  vec3 f = fract(q);
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float n[8];
  for (int k = 0; k < 8; k++) {
    ivec3 o = ivec3(k & 1, (k >> 1) & 1, (k >> 2) & 1);
    vec3 g = normalize(hash33(wrap3(i + o, period), seed) * 2.0 - 1.0 + 1e-4);
    n[k] = dot(g, f - vec3(o));
  }
  return mix(mix(mix(n[0], n[1], u.x), mix(n[2], n[3], u.x), u.y),
             mix(mix(n[4], n[5], u.x), mix(n[6], n[7], u.x), u.y), u.z) * 1.6;
}
float perlinFbm(vec3 p, int period, int seed, int oct) {
  float s = 0.0, a = 0.5, norm = 0.0;
  for (int i = 0; i < 6; i++) {
    if (i >= oct) break;
    s += a * gnoise3(p, period, seed + i);
    norm += a; a *= 0.5; period *= 2;
  }
  return s / norm;
}
`,xS=`
${Oh}
uniform float uLayer, uSize;
void main() {
  vec3 p = vec3(gl_FragCoord.xy, uLayer + 0.5) / uSize;
  float perlin = perlinFbm(p, 4, 11, 4) * 0.5 + 0.5;
  float w0 = worleyFbm(p, 4, 21);
  // Perlin-Worley (Schneider 2015): perlin remapped from [w-1, 1] to [0, 1],
  // billowy cells with smooth interiors.
  float pw = clamp((perlin - (w0 - 1.0)) / (2.0 - w0), 0.0, 1.0);
  gl_FragColor = vec4(pw, w0, worleyFbm(p, 8, 31), worleyFbm(p, 16, 41));
}`,wS=`
${Oh}
uniform float uLayer, uSize;
void main() {
  vec3 p = vec3(gl_FragCoord.xy, uLayer + 0.5) / uSize;
  gl_FragColor = vec4(worleyFbm(p, 3, 51), worleyFbm(p, 6, 61), worleyFbm(p, 12, 71), 1.0);
}`,bS=`
${Oh}
uniform float uSize;
float fbm2(vec2 p, int period, int seed) {
  // A thin slab of 3D gradient noise: tileable in x and y.
  return perlinFbm(vec3(p, 0.37), period, seed, 5) * 0.5 + 0.5;
}
void main() {
  vec2 p = gl_FragCoord.xy / uSize;
  gl_FragColor = vec4(fbm2(p, 4, 81), fbm2(p, 8, 91), fbm2(p, 16, 101), fbm2(p, 32, 111));
}`});import*as Gt from"./vendor/three-0.187.0/three.module.js";function Bh(){return a0?zt.SUN_ILLUMINANCE/398107*Gh(Math.min(a0.phaseAngle,150)):0}function _S(a,e){let o=(280.46061837+360.98564736629*(a.getTime()/864e5+24405875e-1-2451545)+e.lon)%360*tn,s=Math.sin(o),r=Math.cos(o),n=Math.sin(e.lat*tn),i=Math.cos(e.lat*tn);Ih.value.set(-s,r,0,i*r,i*s,n,n*r,n*s,-i)}function o0(a,e=la){let t=wd(a,e.lat,e.lon);a0=t,F1=a,_S(a,e),he.uMoonDir.value.fromArray(t.dir).normalize(),he.uMoonSunDir.value.fromArray(t.sunDir).normalize();let[o,s,r]=t.frame;he.uMoonFrame.value.set(o[0],s[0],r[0],o[1],s[1],r[1],o[2],s[2],r[2]);let n=t.phaseAngle*tn,i=Gh(Math.min(t.phaseAngle,150))/TS(Math.min(n,150*tn)),l=yS*(SS/t.distanceKm)**2*ES(Math.PI-n);return he.uMoonPhase.value.set(t.illumination,n,t.angularRadius,l/i),he.uMoonRadiance.value=zt.SUN_ILLUMINANCE*k1*i/t0,he.uMoonMean.value=zt.SUN_ILLUMINANCE*k1*Gh(Math.min(t.phaseAngle,150)),t}async function z1(a,e=new URL("./assets/textures/moon/moon_albedo_1k.jpg",import.meta.url).href){let t=await fetch(e);if(!t.ok)throw new Error(`moon texture ${e}: HTTP ${t.status}`);let o=await createImageBitmap(await t.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),s=new OffscreenCanvas(o.width,o.height),r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(o,0,0);let n=r.getImageData(0,0,o.width,o.height).data;o.close?.();let i=new Gt.DataTexture(n,s.width,s.height,Gt.RGBAFormat,Gt.UnsignedByteType);return i.colorSpace=Gt.SRGBColorSpace,i.wrapS=Gt.RepeatWrapping,i.wrapT=Gt.ClampToEdgeWrapping,i.magFilter=Gt.LinearFilter,i.minFilter=Gt.LinearMipmapLinearFilter,i.generateMipmaps=!0,i.needsUpdate=!0,a.value=i,i}function H1(){let a=Math.round(255*(t0<=.0031308?t0*12.92:1.055*t0**.4166666666666667-.055)),e=new Gt.DataTexture(new Uint8Array([a,a,a,255]),1,1,Gt.RGBAFormat,Gt.UnsignedByteType);return e.colorSpace=Gt.SRGBColorSpace,e.needsUpdate=!0,e}var tn,k1,t0,yS,SS,ES,TS,Gh,L1,a0,F1,P1,D1,Ih,N1,s0=ve(()=>{Lt();nr();$o();tn=Math.PI/180,k1=1/398107/(Math.PI*(.259*tn)**2),t0=.3969,yS=.367,SS=6371,ES=a=>(Math.sin(a)+(Math.PI-a)*Math.cos(a))/Math.PI,TS=a=>a<1e-4?1:1-Math.sin(a/2)*Math.tan(a/2)*Math.log(1/Math.tan(a/4)),Gh=a=>10**(-.4*(.026*a+4e-9*a**4)),L1=[1.124,.986,.769],a0=null,F1=null,P1=()=>a0,D1=()=>F1;Ih={value:new Gt.Matrix3};N1=`
uniform vec3 uMoonDir;       // toward the Moon (refracted)
uniform vec3 uMoonSunDir;    // from the Moon toward the sun
uniform vec4 uMoonPhase;     // illuminated fraction, phase angle (rad), angular radius (rad), earthshine / sunlight
uniform mat3 uMoonFrame;     // columns: selenographic X (0 N 0 E), Y (0 N 90 E), Z (north pole) in scene axes
uniform float uMoonRadiance; // radiance of albedo-map value 1 lit head-on at this phase
uniform float uMoonMean;     // mean radiance over the whole disc
uniform sampler2D uMoonTex;
// Reflectance of lunar soil relative to its green, in the scene's RGB
// (reddish: B-V 0.92 against the sun's 0.65), luminance 1.
const vec3 MOON_TINT = vec3(1.124, 0.986, 0.769);

vec3 moonRadiance(vec3 rd, float pixelAngle) {
  float rho = uMoonPhase.z;
  float c = dot(rd, uMoonDir);
  vec3 v = rd - uMoonDir * c;        // offset on the sky, |v| = sin(angle)
  float r = length(v);
  float px = pixelAngle / rho;       // one pixel in Moon radii
  if (c <= 0.0 || r > rho * (1.0 + px)) return vec3(0.0);
  float x = r / rho;
#ifdef SKY_CUBE
  // Texels about as large as the disc: its mean radiance, spread so the
  // flux is kept.
  float R = max(1.0, px);
  return MOON_TINT * uMoonMean / (R * R) * sat((R - x) / px + 0.5);
#else
  float cover = sat((1.0 - x) / px + 0.5);
  float xs = min(x, 0.9995);
  float mu = sqrt(1.0 - xs * xs);
  // Surface normal of the visible hemisphere (orthographic: the parallax
  // across the disc is under 0.3 deg).
  vec3 n = (r > 0.0 ? v * (xs / r) : vec3(0.0)) - uMoonDir * mu;
  float mu0 = dot(n, uMoonSunDir);
  vec3 sel = n * uMoonFrame;          // = transpose(uMoonFrame) * n
  float lat = asin(clamp(sel.z, -1.0, 1.0));
  vec2 uv = vec2(atan(sel.y, sel.x) / (2.0 * PI) + 0.5, 0.5 - lat / PI);
  // Mip level from the footprint: 1024 texels per 2 pi of arc, foreshortened
  // toward the limb and squeezed in longitude toward the poles.
  float lod = log2(px * 1024.0 / (2.0 * PI)) + 0.5 * log2(1.0 / max(mu, 0.02)) + 0.5 * log2(1.0 / max(cos(lat), 0.02));
  float a = textureLod(uMoonTex, uv, max(lod, 0.0)).r;
  float lit = mu0 > 0.0 ? 2.0 * mu0 / (mu0 + mu) : 0.0;
  return MOON_TINT * uMoonRadiance * a * (lit + uMoonPhase.w) * cover;
#endif
}
`});var W1,O1=ve(()=>{W1=`
uniform mat3 uEqFrame;
#define STAR_CELLS 90.0
#define STAR_E0 (SUN_E * 1.95e-11)
// Radiance of 1 cd/m^2 in scene units (SUN_E 20 = 128 klux).
#define CDM2 (1.0 / 6400.0)

vec3 starHash(vec3 c) {
  uvec3 v = uvec3(ivec3(c) + 4096);
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return vec3(v) * (1.0 / 4294967296.0);
}

// Cube face of a direction and its coordinates on the face in [-1, 1].
void cubeFace(vec3 v, out float face, out vec2 uv, out vec3 n, out vec3 tu, out vec3 tv) {
  vec3 a = abs(v);
  if (a.x >= a.y && a.x >= a.z) { face = v.x > 0.0 ? 0.0 : 1.0; n = vec3(sign(v.x), 0.0, 0.0); tu = vec3(0.0, 1.0, 0.0); tv = vec3(0.0, 0.0, 1.0); }
  else if (a.y >= a.z) { face = v.y > 0.0 ? 2.0 : 3.0; n = vec3(0.0, sign(v.y), 0.0); tu = vec3(0.0, 0.0, 1.0); tv = vec3(1.0, 0.0, 0.0); }
  else { face = v.z > 0.0 ? 4.0 : 5.0; n = vec3(0.0, 0.0, sign(v.z)); tu = vec3(1.0, 0.0, 0.0); tv = vec3(0.0, 1.0, 0.0); }
  float m = dot(v, n);
  uv = vec2(dot(v, tu), dot(v, tv)) / m;
}

vec3 starColor(float u) {
  // B-V from -0.2 (blue-white) to 1.6 (orange), most near 0.4-0.9.
  float bv = mix(-0.2, 1.6, u * u * (3.0 - 2.0 * u) * 0.85 + 0.05 * u);
  vec3 c = vec3(1.0 + 0.25 * bv, 1.0 + 0.02 * bv, 1.25 - 0.45 * bv);
  return c / dot(c, vec3(0.2126, 0.7152, 0.0722));
}

vec3 starField(vec3 eq, float pixelAngle) {
  float face; vec2 uv; vec3 n, tu, tv;
  cubeFace(eq, face, uv, n, tu, tv);
  vec2 g = (uv * 0.5 + 0.5) * STAR_CELLS;
  vec2 cell = floor(g);
  vec3 h = starHash(vec3(cell, face));
  vec3 h2 = starHash(vec3(cell + 97.0, face + 13.0));
  // Occupancy 0.84: ~41000 stars over the 48600 cells.
  if (h.x > 0.84) return vec3(0.0);
  vec2 sp = (cell + 0.25 + 0.5 * vec2(h.y, h.z)) / STAR_CELLS * 2.0 - 1.0;
  vec3 sd = normalize(n + tu * sp.x + tv * sp.y);
  float d = length(eq - sd);                         // chord ~ angle
  // N(<m) = 10^(0.48 m + 0.75) up to the field's 41000: m from a uniform u.
  float m = (log(max(h2.x, 1e-6) * 41000.0) / log(10.0) - 0.75) / 0.48;
  float E = STAR_E0 * pow(10.0, -0.4 * m);
  float s = max(0.6 * pixelAngle, 2.0e-5);
  return starColor(h2.y) * E / (2.0 * PI * s * s) * exp(-0.5 * d * d / (s * s));
}

vec3 milkyWay(vec3 eq) {
  const vec3 NGP = vec3(-0.8676661, -0.1980764, 0.4559838);   // galactic north pole
  const vec3 GC = vec3(-0.0548755, -0.8734371, -0.4838350);   // galactic centre
  float sb = dot(eq, NGP);
  float band = exp(-sb * sb / (0.17 * 0.17));
  vec3 e1 = GC, e2 = cross(NGP, GC);
  float l = atan(dot(eq, e2), dot(eq, e1));               // galactic longitude
  float toward = 0.35 + 0.65 * (0.5 + 0.5 * cos(l));      // brighter toward the centre
  float mott = textureLod(uFlatTex, vec2(l / (2.0 * PI), sb * 1.5) * vec2(3.0, 1.0) + 0.37, 0.0).g;
  float dust = smoothstep(0.03, 0.0, abs(sb + 0.02 * sin(l * 3.0))) * 0.45;   // the dark rift
  return vec3(0.95, 0.97, 1.05) * 4.0e-4 * CDM2 * band * toward * (0.4 + 1.2 * mott) * (1.0 - dust);
}

vec3 airglow(vec3 rd) {
  // van Rhijn: 1 / sqrt(1 - (R / (R + 90 km))^2 sin^2 z), about 5.6 at the horizon.
  float k = R_GROUND / (R_GROUND + 90000.0);
  float s2 = 1.0 - rd.y * rd.y;
  float vr = 1.0 / sqrt(max(1.0 - k * k * s2, 0.03));
  return vec3(0.85, 1.12, 0.78) * 1.7e-4 * CDM2 * vr;
}

// Night-sky radiance along rd (scene units, above the air). stars: 0 for the
// sky cube (unresolved there), 1 for the view.
vec3 nightSky(vec3 rd, float pixelAngle, float stars) {
  vec3 eq = rd * uEqFrame;
  vec3 L = milkyWay(eq) + airglow(rd);
  if (stars > 0.0) L += starField(eq, pixelAngle);
  return L;
}
`});var G1,B1,I1,U1=ve(()=>{Wh();s0();Nc();Gs();O1();G1=`
#define NIGHT
${Js}
vec3 irradianceUp(float h) {
  vec3 E = vec3(0.0);
  const int N = 12;
  for (int i = 0; i < N; i++) for (int j = 0; j < N; j++) {
    // Cosine-weighted hemisphere (Malley): E = pi * mean(L).
    float r = sqrt((float(i) + 0.5) / float(N));
    float phi = 2.0 * PI * (float(j) + 0.5) / float(N);
    vec3 d = vec3(r * cos(phi), safeSqrt(1.0 - r * r), r * sin(phi));
    E += clearSkyAll(h, d, 32);
  }
  return E * PI / float(N * N);
}
void main() {
  int ix = int(gl_FragCoord.x);
  vec3 E;
  if (ix == 0) E = irradianceUp(2.0);
  else if (ix == 1) E = irradianceUp(700.0);
  else if (ix == 2) E = irradianceUp(9000.0);
  else E = irradianceUp(2.0) + uKeyE * sunTransmittance(0.0, uSunDir.y) * max(uSunDir.y, 0.0);
  gl_FragColor = vec4(E, 1.0);
}`,B1=`
${Js}
#define CLOUD_NO_WARP
${Hc}
uniform vec3 uMapOrigin, uMapU, uMapV;
uniform vec4 uMapRange;   // umin, umax, vmin, vmax (m)
uniform vec2 uMapSize;
void main() {
  vec2 uv = gl_FragCoord.xy / uMapSize;
  vec3 O = uMapOrigin + uMapU * mix(uMapRange.x, uMapRange.y, uv.x) + uMapV * mix(uMapRange.z, uMapRange.w, uv.y);
  float hO = altitudeOf(O);
  float r = R_GROUND + hO;
  float mu = dot(uSunDir, upAt(O));
  // s of the ray's lowest point; the ascending branch starts here.
  float sLow = -r * mu;
  float s0 = distToShell(hO, mu, LOW_MIN, true);
  float s1 = distToShell(hO, mu, LOW_MAX, true);
  if (s0 == -1.0) s0 = sLow;
  // Penumbra: the sun's disc is 0.53 deg across, so a cloud edge at
  // distance s from the shadowed point throws a soft edge 0.0093 s wide
  // (~90 m at the sun bank's 10 km, wider for clouds further up the ray).
  // Five rays from O toward points across the disc (sideways, the direction
  // the bank's sun edge runs), 0, +-0.4 and +-0.8 of its radius, are
  // averaged as transmittance: a cone, not parallel rays.
  vec3 T3 = vec3(0.0);   // mean transmittance of the low layer from the levels 0, 1/3, 2/3
  if (s1 != -1.0) {
    const int N = SHADOW_STEPS;
    float ds = (s1 - s0) / float(N);
    for (int q = -2; q <= 2; q++) {
      float spread = float(q) * 0.4 * SUN_RADIUS;
      float total = 0.0, at1 = 0.0, at2 = 0.0;
      for (int k = 0; k < N; k++) {
        float s = s0 + (float(k) + 0.5) * ds;
        vec3 p = O + uSunDir * s + uMapU * (spread * s);
        float h = altitudeOf(p);
        float d = 0.0;
        for (int i = 0; i < NUM_BANKS; i++) if (uBankCumulus[i] < 0.5) d += bankDensity(i, p, h, 1.0);
        total += d * ds * CLOUD_EXT;
        if (k == N / 3 - 1) at1 = total;
        if (k == (2 * N) / 3 - 1) at2 = total;
      }
      T3 += exp(-vec3(total, total - at1, total - at2)) / 5.0;
    }
  } else {
    T3 = vec3(1.0);
  }
  vec3 low = -log(max(T3, vec3(1e-6)));
  float ci = 0.0;
  float c0 = distToShell(hO, mu, CI_BASE, true), c1 = distToShell(hO, mu, CI_TOP, true);
  if (c0 != -1.0 && c1 != -1.0) {
    float texel = (uMapRange.y - uMapRange.x) / uMapSize.x;
    for (int k = 0; k < 4; k++) {
      float s = mix(c0, c1, (float(k) + 0.5) / 4.0);
      ci += cirrusDensity((O + uSunDir * s).xz, texel * 4.0, false);
    }
    ci *= CI_EXT * (c1 - c0) / 4.0;
  }
  gl_FragColor = vec4(ci + low, ci);
}`,I1=`
${Js}
${Hc}
${Ba}
${N1}
${W1}
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform sampler2D uAmbientTex;
uniform sampler2D uHeightMap;
uniform vec4 uHeightBounds;
uniform float uHasHeightMap;
uniform mat4 uProjInv, uCamWorld;
uniform vec3 uCamPos;
uniform float uNear, uFar, uPixelAngle;
uniform float uShaftGain;   // artistic gain on shaft contrast away from the sun (0 = physical)
uniform float uKeyIsSun;    // 1 while the sun is the key light (draws its disc)
uniform float uExposure;    // the display's tone-mapping exposure (for the Moon's disc cap)
varying vec2 vUv;

#define NEAR_DIST 40000.0
#define SHAFT_TOP 4000.0
#define SUN_DISC_MAX 40000.0
// ARTISTIC: the Moon's disc is scaled so its mean, as displayed (after the
// air in front and the exposure, before tone mapping), stays under this. At
// night it outshines the sky around it ~10^5 times (the low sun at dusk
// ~10^3), and the bloom turned it into a blown disc several degrees wide;
// the eye sees a crisp bright disc with its maria. Linear, so the maria keep
// their contrast; the haze's aureole round it is untouched.
#define MOON_DISPLAY_MAX 2.5

// --- Marine haze ---------------------------------------------------------------

// Rough coastline x(z) for when no heightmap is bound (matches geo.js coastX).
float coastApprox(float z) {
  if (z < -3200.0) return mix(1900.0, 380.0, smoothstep(-7000.0, -3200.0, z));
  if (z < -1150.0) return mix(380.0, -185.0, smoothstep(-3200.0, -1150.0, z));
  if (z < 0.0) return mix(-185.0, 0.0, smoothstep(-1150.0, 0.0, z));
  if (z < 900.0) return mix(0.0, -240.0, smoothstep(0.0, 900.0, z));
  return mix(-240.0, -1500.0, smoothstep(900.0, 14000.0, z));
}
float landFactor(vec2 xz) {
  if (uHasHeightMap > 0.5) {
    vec2 uv = (xz - uHeightBounds.xy) / (uHeightBounds.zw - uHeightBounds.xy);
    if (uv.x > 0.0 && uv.y > 0.0 && uv.x < 1.0 && uv.y < 1.0)
      return smoothstep(-1.0, 30.0, textureLod(uHeightMap, uv, 0.0).r);
  }
  return smoothstep(-150.0, 500.0, xz.x - coastApprox(xz.y));
}
// Surf-zone weight in [0,1]: the shallow water just seaward of the waterline
// (seabed 0 to -9 m in the heightmap, else the first ~200 m offshore of the
// approximate coastline), fading out over the beach.
float surfZone(vec2 xz) {
  if (uHasHeightMap > 0.5) {
    vec2 uv = (xz - uHeightBounds.xy) / (uHeightBounds.zw - uHeightBounds.xy);
    if (uv.x > 0.0 && uv.y > 0.0 && uv.x < 1.0 && uv.y < 1.0) {
      float hg = textureLod(uHeightMap, uv, 0.0).r;
      return smoothstep(-10.0, -5.0, hg) * (1.0 - smoothstep(0.5, 3.0, hg));
    }
  }
  float off = coastApprox(xz.y) - xz.x;
  return smoothstep(260.0, 120.0, off) * smoothstep(-40.0, 0.0, off);
}
// Marine haze and sea spray at p (altitude h): relative density (1 =
// FOG_EXT). wisps: 0 skips the noise (far field). The reference haze
// (hazeRef, f = 1) is already in airMedium and the LUTs, so the departures
// from it come out too: dDens of the density and dColumn of the relative
// vertical column above p (metres), for the sun path.
float fogDensity(vec3 p, float h, float wisps, out float dDens, out float dColumn) {
  // Marine air carried onshore thins over a few kilometres inland, not at
  // the waterline: a smooth ramp from the approximate coastline. (The
  // heightmap's sharp land mask here made every view ray's haze switch at
  // the coast's bearing from the beach: a vertical line down the sky.)
  float land = smoothstep(-300.0, 2500.0, p.x - coastApprox(p.z));
  float offshore = smoothstep(0.0, 9000.0, -p.x);
  float f = mix(1.0, FOG_LAND, land) * (1.0 + 0.6 * offshore) * uHazeScale;
  float e1 = hazeSurface(h), e2 = hazeMixed(h);
  float w = 1.0;
  if (wisps > 0.0) {
    vec3 q = vec3(p.x + uWindOffset.x * 0.8, h * 6.0, p.z + uWindOffset.z * 0.8) / 2400.0;
    // Faint wisps with mean ~1, so the average haze matches uSunColor's.
    float n = sat((textureLod(uShapeTex, q, 0.0).r - 0.5) / 0.3);
    float n2 = textureLod(uFlatTex, (p.xz + uWindOffset.xz) / 7000.0, 0.0).g;
    w = mix(1.0, (0.55 + 0.9 * n) * (0.6 + 0.8 * n2), wisps);
  }
  // Spray: patchy along the shore, drifting with the onshore wind.
  float spray = 0.0;
  if (h < 8.0 * SPRAY_H) {
    float sz = surfZone(p.xz);
    if (sz > 0.0) {
      float patchy = 0.55 + 0.9 * textureLod(uFlatTex, (p.xz + uWindOffset.xz * 2.0) / 900.0 + 0.4, 0.0).b;
      spray = sz * patchy * exp(-h / SPRAY_H) * (SPRAY_EXT / FOG_EXT.g) * uSprayScale;   // FOG_EXT.g: 550 nm
    }
  }
  float fd = f * (e1 * w + e2) + spray;
  dDens = fd - (e1 + e2);
  // The spray band is narrow, so its column along the sun path is about
  // half that of an infinite layer.
  dColumn = (f - 1.0) * (e1 * FOG_H + hazeMixedColumn(h)) + 0.5 * spray * SPRAY_H;
  return fd;
}

// --- Ground below the horizon (the sky cube's lower half, and any pixel
// beyond the scene geometry) -------------------------------------------------

vec3 ambientAt(int texel) { return texelFetch(uAmbientTex, ivec2(texel, 0), 0).rgb; }

#define LAND_ALBEDO 0.16
#define SEA_SLOPE 0.14        // rms wave slope spreading the sun glitter

// The sea mirrors the sky with grazing-angle Fresnel (20-60% near the
// horizon) and spreads the sun into a glitter path; land is a dull Lambertian
// surface. This is the light that bounces off the western sea onto the
// beach and the bluff faces.
vec3 groundRadiance(vec3 p, vec3 rd) {
  vec3 up = upAt(p);
  float mu = max(-dot(rd, up), 0.01);
  vec3 E = ambientAt(3);                      // sky + sun on the sea surface
  float mus = dot(up, uSunDir);
  vec3 sunE = uKeyE * sunTransmittance(0.0, mus) * cloudShadow(p);
  // Sea
  vec3 r = reflect(rd, up);
  float F = 0.02 + 0.98 * pow(1.0 - mu, 5.0);
  vec3 Lsky = clearSkyAll(0.0, r, 12);
  vec3 hv = normalize(uSunDir - rd);
  float ch = max(dot(hv, up), 1e-3), ch2 = ch * ch;
  float D = exp(-(1.0 - ch2) / (ch2 * SEA_SLOPE * SEA_SLOPE)) / (PI * SEA_SLOPE * SEA_SLOPE * ch2 * ch2);
  float Fh = 0.02 + 0.98 * pow(1.0 - max(dot(hv, uSunDir), 0.0), 5.0);
  vec3 Lglint = sunE * Fh * D / (4.0 * mu) * step(0.0, mus);
  vec3 Lsea = F * Lsky + Lglint + (1.0 - F) * 0.012 * E / PI;
  vec3 Lland = LAND_ALBEDO * (E - uKeyE * sunTransmittance(0.0, mus) * max(mus, 0.0) + sunE * max(mus, 0.0)) / PI;
  return mix(Lsea, Lland, landFactor(p.xz));
}

// --- Clouds ----------------------------------------------------------------------


// March bank i along the ray. Returns radiance (cloud only, no air), the
// transmittance and the transmittance-weighted depth.
// Adaptive steps: coarse (3x) through empty air; on the first density, back
// up one coarse step and continue fine until several empty fine steps. The
// fine step grows with distance (about 24 m at 8 km), so a
// dense edge is never resolved by a single jittered step.
void marchBank(int i, vec3 ro, vec3 rd, float hc, float mu, float tEnd, float jit,
               out vec3 Lc, out float Tc, out float Dc) {
  Lc = vec3(0.0); Tc = 1.0; Dc = 1e30;
  vec4 B = uBankB[i];
  float cu = uBankCumulus[i];
  vec2 sh = shellInterval(hc, mu, B.z - mix(50.0, 160.0, cu), B.w + 140.0);
  vec2 cy = bankInterval(i, ro, rd);
  float t0 = max(max(sh.x, cy.x), 0.0), t1 = min(min(sh.y, cy.y), tEnd);
  if (!(t1 > t0)) return;
  float dtFine = clamp(t0 * 0.003, 12.0, 90.0);
  dtFine = max(dtFine, (t1 - t0) / float(CLOUD_STEPS * 2));
  float dtCoarse = dtFine * 3.0;
  float cosT = dot(rd, uSunDir);
  float detail = smoothstep(45000.0, 20000.0, t0);
  vec3 Eup = ambientAt(1);
  vec3 Lground = ambientAt(3) * GROUND_ALBEDO / PI;
  float wsum = 0.0, dsum = 0.0;
  float t = t0 + jit * dtCoarse;
  float tSafe = t0;   // the fine march has verified the ray empty up to here
  bool fine = false;
  int empty = 0;
  for (int k = 0; k < CLOUD_STEPS; k++) {
    if (t > t1) break;
    vec3 p = ro + rd * t;
    float h = altitudeOf(p);
    // Coarse steps test a dilated probe of the density, so thin features
    // (wisps, grazed tops) are never stepped over; they would come and go
    // with the jitter, pixel by pixel.
    float dens = bankDensity(i, p, h, fine ? detail : -1.0);
    if (!fine) {
      if (dens >= 0.003) { fine = true; empty = 0; t = max(tSafe, t - dtCoarse + jit * dtFine); }
      else t += dtCoarse;
      continue;
    }
    if (dens < 0.003) {
      t += dtFine;
      if (++empty > 4) { fine = false; tSafe = t; }
      continue;
    }
    empty = 0;
    float dt = dtFine;
    float sigT = dens * CLOUD_EXT;
    // Light march toward the sun with doubling steps (about 2 km).
    // Cumulus: five steps from 30 m (~0.9 km), dense near the surface so
    // lobes shade as rounded volumes; their hollows darken mostly through
    // the occluded ambient below.
    float od = 0.0, seg = cu > 0.5 ? 30.0 : 35.0, lt = 0.0;
    int nl = cu > 0.5 ? min(5, LIGHT_STEPS) : LIGHT_STEPS;
    for (int m = 0; m < LIGHT_STEPS; m++) {
      if (m >= nl) break;
      vec3 lp = p + uSunDir * (lt + 0.5 * seg);
      od += bankDensity(i, lp, altitudeOf(lp), 0.0) * seg;
      lt += seg; seg *= 2.0;
    }
    float tau = od * CLOUD_EXT;
    vec3 sunE = uKeyE * sunTransmittance(h, dot(upAt(p), uSunDir));
    // Multiple scattering octaves (Wrenninge 2013).
    float ph = 0.0, a = 1.0, b = 1.0, c = 1.0;
    // a falls fast so the high orders diffuse through thick cloud: the glow
    // of thin, backlit stratus.
    // Cumulus keep more contrast: their higher orders penetrate less.
    float aStep = mix(0.3, 0.5, cu);
    for (int o = 0; o < 4; o++) { ph += b * phaseCloud(cosT, c) * exp(-a * tau); a *= aStep; b *= 0.6; c *= 0.6; }
    // Powder (cumulus): just inside a lobe's edge the in-scattered light has
    // not built up yet, darkening the lobes' rims seen away from the sun.
    ph *= mix(1.0, 1.0 - exp(-sigT * 160.0), cu * 0.45 * (0.5 - 0.5 * cosT));
    float hf = sat((h - B.z) / (B.w - B.z));
    vec3 amb = 0.5 * Eup / PI * mix(0.6, 1.0, hf) + 0.5 * Lground * mix(1.0, 0.3, hf);
    // Inside dense cumulus the sky light is occluded: the hollows and shaded
    // sides go dark blue-grey against the sunlit lobes.
    amb *= mix(1.0, 0.25 + 0.75 * exp(-sigT * 300.0), cu);
    vec3 S = sigT * CLOUD_ALBEDO * (sunE * ph + amb);
    float st = exp(-sigT * dt);
    Lc += Tc * (S - S * st) / sigT;
    float dT = Tc * (1.0 - st);
    dsum += dT * t; wsum += dT;
    Tc *= st;
    if (Tc < 0.004) { Tc = 0.0; break; }
    t += dt;
  }
  if (wsum > 0.0) Dc = dsum / wsum;
}

void marchCirrus(vec3 ro, vec3 rd, float hc, float mu, float tEnd, float jit,
                 out vec3 Lc, out float Tc, out float Dc) {
  Lc = vec3(0.0); Tc = 1.0; Dc = 1e30;
  if (hitsGround(hc, mu)) return;
  vec2 sh = shellInterval(hc, mu, CI_BASE, CI_TOP);
  float t0 = max(sh.x, 0.0), t1 = min(sh.y, tEnd);
  if (!(t1 > t0)) return;
  // A thin ice sheet: one density sample where the ray crosses mid-shell,
  // times the path length through the shell.
  float hmid = 0.5 * (CI_BASE + CI_TOP);
  float tm = hc < hmid ? distToShell(hc, mu, hmid, true) : 0.5 * (t0 + t1);
  tm = clamp(tm, t0, t1);
  vec3 pm = ro + rd * tm;
  vec3 upm = upAt(pm);
  float foot = tm * uPixelAngle / max(abs(dot(rd, upm)), 0.04);
  float od = cirrusDensity(pm.xz, foot, true) * CI_EXT * (t1 - t0);
  Tc = exp(-od);
  float hm = altitudeOf(pm);
  vec3 sunE = uKeyE * sunTransmittance(hm, dot(upm, uSunDir));
  vec3 amb = 0.5 * ambientAt(2) / PI;
  Lc = (1.0 - Tc) * 0.97 * (sunE * phaseCirrus(dot(rd, uSunDir)) + amb);
  Dc = tm;
}

void main() {
  vec2 ndc = vUv * 2.0 - 1.0;
  vec4 vp = uProjInv * vec4(ndc, 1.0, 1.0);
  vec3 vdir = normalize(vp.xyz / vp.w);
  vec3 rd = normalize(mat3(uCamWorld) * vdir);
  vec3 ro = uCamPos;
  float tSurf = -1.0;
  vec3 scene = vec3(0.0);
#ifndef SKY_CUBE
  float dz = texture(tDepth, vUv).r;
  if (dz < 1.0) {
    float viewZ = (uNear * uFar) / ((uFar - uNear) * dz - uFar);
    tSurf = viewZ / vdir.z;
    scene = texture(tColor, vUv).rgb;
  }
#endif
  float jit = ign(gl_FragCoord.xy);
  float hc = altitudeOf(ro);
  vec3 upc = upAt(ro);
  float mu = dot(rd, upc);
  bool gnd = hitsGround(hc, mu);
  float tEnd = gnd ? distToGround(hc, mu) : distToTop(hc, mu);
  if (tSurf > 0.0) tEnd = min(tEnd, tSurf);

  // Clouds: three banks and the cirrus, composited by depth in the air march.
  vec3 cL[NUM_BANKS + 1];
  float cT[NUM_BANKS + 1], cD[NUM_BANKS + 1];
  // The cloud march takes white-noise jitter: IGN's diagonal structure
  // shows as a regular stipple inside dense clouds at telephoto zoom.
  uvec2 pq = uvec2(gl_FragCoord.xy);
  uint hj = pq.x * 0x8da6b343u ^ pq.y * 0xd8163841u;
  hj = (hj ^ (hj >> 13u)) * 0x85ebca6bu; hj ^= hj >> 16u;
  float jitC = float(hj) * (1.0 / 4294967296.0);
  for (int i = 0; i < NUM_BANKS; i++) marchBank(i, ro, rd, hc, mu, tEnd, jitC, cL[i], cT[i], cD[i]);
  marchCirrus(ro, rd, hc, mu, tEnd, jit, cL[NUM_BANKS], cT[NUM_BANKS], cD[NUM_BANKS]);

  float cosT = dot(rd, uSunDir);
  float pR = phaseRayleigh(cosT), pM = phaseCS(cosT, MIE_G), pF = phaseFog(cosT);
#ifdef NIGHT
  // Twilight: the sun below the horizon still lights the upper air while the
  // Moon is the key light (no cloud shadows on it).
  float cosTw = dot(rd, uTwi.xyz);
  float pRt = phaseRayleigh(cosTw), pMt = phaseCS(cosTw, MIE_G), pFt = phaseFog(cosTw);
#endif
  // Artistic shaft gain, zero toward the sun where the rays are strong. It
  // acts on contrast only: the near segment's aerosol and haze single
  // scattering is accumulated with (Ls) and without (Lu) cloud shadows, and
  // the shadowed fraction r = Ls/Lu is deepened to r^(1+gain). Fully lit air
  // keeps its physical brightness.
  // It stands for faint shafts seen against the sky (the anticrepuscular
  // rays overhead and over the hills), so it also fades for views that look
  // down through the haze onto the land or sea (from 1 to ~14 deg below the
  // horizon): from altitude, r^(1+gain) stripped the in-scatter behind every
  // cloud-shadow sheet and turned the sun bank's shadow into a black wall.
  float shaftGain = uShaftGain * smoothstep(0.7, 0.0, cosT) * smoothstep(-0.25, -0.02, mu);
  vec3 L = vec3(0.0), T = vec3(1.0);
  vec3 Ls = vec3(0.0), Lu = vec3(0.0);
  float vis = 1.0;
  // Near segment: the air where cloud shadows show (below SHAFT_TOP, at
  // most NEAR_DIST away), finely stepped with cloud shadows. Far segment:
  // the rest of the path, coarsely and unshadowed; jittered binary shadow
  // samples there would only add noise.
  float tLow = mu > 0.0 ? distToShell(hc, mu, max(SHAFT_TOP, hc + 500.0), true) : NEAR_DIST;
  float tNear = min(tEnd, min(max(tLow, 500.0), NEAR_DIST));
  bool hasFar = tEnd > tNear * 1.001;
  for (int i = 0; i < NEAR_STEPS + FAR_STEPS; i++) {
    float ta, tb;
    bool near = i < NEAR_STEPS;
    if (near) {
      // Power 1.6: dense near the eye without starving the far end.
      float u0 = float(i) / float(NEAR_STEPS), u1 = float(i + 1) / float(NEAR_STEPS);
      ta = tNear * pow(u0, 1.6); tb = tNear * pow(u1, 1.6);
    } else {
      if (!hasFar) break;
      float u0 = float(i - NEAR_STEPS) / float(FAR_STEPS), u1 = float(i - NEAR_STEPS + 1) / float(FAR_STEPS);
      float k = tEnd / tNear;
      ta = tNear * pow(k, u0); tb = tNear * pow(k, u1);
    }
    // Jitter the near samples (shafts, haze wisps); the smooth far field
    // takes midpoints, whose positions vary smoothly with the ray length.
    float dt = tb - ta, t = mix(ta, tb, near ? jit : 0.5);
    // Clouds whose depth falls in this step: add their light, and weight the
    // step's in-scatter by the visibility averaged over the step (the part
    // in front of the cloud is unoccluded).
    float visStep = vis;
    for (int k = 0; k <= NUM_BANKS; k++) {
      if (cD[k] <= tb) {
        float f = sat((cD[k] - ta) / dt);
        L += T * vis * cL[k];
        visStep -= vis * (1.0 - f) * (1.0 - cT[k]);
        vis *= cT[k];
        cD[k] = 1e30;
      }
    }
    vec3 p = ro + rd * t;
    float h = max(altitudeOf(p), 0.0);
    float mus = dot(upAt(p), uSunDir);
    Medium m = airMedium(h);
    // The local haze replaces airMedium's reference haze, in the medium and
    // (plane-parallel, the layer being thin) along the sun path.
    float dDens, dColumn;
    float fd = fogDensity(p, h, near ? 1.0 : 0.0, dDens, dColumn);
    vec3 sF = FOG_SCA * fd;
    vec3 ext = m.ext + FOG_EXT * dDens;
    vec3 Tsun = sunTransmittance(h, mus) * exp(-FOG_EXT * dColumn / max(mus, 0.035));
    // Cloud shadow averaged over four stratified taps in the step: view rays
    // toward the sun run along the shaft sheets, and a single jittered tap
    // lands in a lit or a dark lane pixel by pixel.
    float shadow = 1.0;
    if (near) {
      shadow = 0.0;
      for (int q = 0; q < 4; q++) shadow += cloudShadow(ro + rd * mix(ta, tb, (float(q) + jit) * 0.25));
      shadow *= 0.25;
    }
    vec3 sca = m.sR + vec3(m.sM) + sF;
    vec3 Saer = uKeyE * Tsun * (m.sM * pM + sF * pF);   // aerosol + haze single scattering, unshadowed
    vec3 S = uKeyE * (Tsun * shadow * m.sR * pR + msLookup(h, mus) * sca * mix(0.6, 1.0, shadow));
#ifdef NIGHT
    if (uTwi.w > 0.0) {
      float mut = dot(upAt(p), uTwi.xyz);
      vec3 Tt = sunTransmittance(h, mut) * exp(-FOG_EXT * dColumn / max(mut, 0.035));
      S += uTwi.w * (Tt * (m.sR * pRt + m.sM * pMt + sF * pFt) + msLookup(h, mut) * sca);
    }
#endif
    vec3 st = exp(-ext * dt);
    vec3 w = T * visStep * (1.0 - st) / ext;
    L += w * S;
    if (near) { Ls += w * Saer * shadow; Lu += w * Saer; }
    else L += w * Saer;
    T *= st;
  }
  for (int k = 0; k <= NUM_BANKS; k++) {
    if (cD[k] < 1e29) { L += T * vis * cL[k]; vis *= cT[k]; }
  }

  vec3 bg = scene;
  if (tSurf <= 0.0) {
    if (gnd) bg = groundRadiance(ro + rd * tEnd, rd);
    else {
      // Only open sky gets the Moon and the stars, so terrain occludes them
      // per pixel; the air and clouds in front dim and redden them through T
      // and vis below.
      bg = moonRadiance(rd, uPixelAngle);
#ifndef SKY_CUBE
      float shown = uMoonMean * uPre * dot(T, vec3(0.2126, 0.7152, 0.0722)) * vis * uExposure;
      bg *= min(1.0, MOON_DISPLAY_MAX / max(shown, 1e-9));
#endif
#ifdef NIGHT
#ifdef SKY_CUBE
      bg += nightSky(rd, uPixelAngle, 0.0);
#else
      bg += nightSky(rd, uPixelAngle, 1.0);
#endif
#endif
      bg *= uPre;
    }
#ifndef SKY_CUBE
    if (!gnd && uKeyIsSun > 0.5) {
      // Sun disc with limb darkening (u = 0.6), normalised so it delivers SUN_E.
      float ang = length(cross(rd, uSunDir));
      if (cosT > 0.0 && ang < SUN_RADIUS * 1.5) {
        float x = ang / SUN_RADIUS;
        float cover = sat((1.0 - x) * SUN_RADIUS / uPixelAngle + 0.5);
        float limb = 1.0 - 0.6 * (1.0 - safeSqrt(1.0 - min(x * x, 1.0)));
        // The true disc radiance (~3.7e5 before the air) is capped so the
        // bloom downstream gets a glare of sensible size; still >1000x sky.
        bg = vec3(min(SUN_E / (PI * SUN_RADIUS * SUN_RADIUS * 0.8), SUN_DISC_MAX) * uPre * limb * cover);
      }
    }
#endif
  }
  vec3 r = Ls / max(Lu, vec3(1e-9));
  L += Lu * pow(clamp(r, 0.0, 1.0), vec3(1.0 + shaftGain));
  vec3 col = L + T * vis * bg;
  gl_FragColor = vec4(min(col, vec3(60000.0)), 1.0);
}`});import*as Ce from"./vendor/three-0.187.0/three.module.js";function PS(a){if(a>=ri[0][0])return ri[0][1];for(let e=1;e<ri.length;e++){let[t,o]=ri[e],[s,r]=ri[e-1];if(a>=t)return 10**Ce.MathUtils.lerp(Math.log10(o),Math.log10(r),(a-t)/(s-t))}return K1}var V1,si,q1,$1,RS,AS,r0,j1,MS,CS,ri,K1,kS,LS,FS,DS,zS,HS,n0,X1=ve(()=>{Lt();nr();_t();$o();R1();C1();e0();U1();s0();V1={high:{near:64,far:12,cloud:128,light:6,shadowW:1024,shadowH:512,shadowSteps:48,shadowStrips:4,cube:256,cubeNear:16,cubeFar:8,cubeCloud:64},reference:{near:512,far:256,cloud:256,light:6,shadowW:1024,shadowH:512,shadowSteps:48,shadowStrips:1,cube:64,cubeNear:64,cubeFar:32,cubeCloud:64},low:{near:32,far:8,cloud:64,light:4,shadowW:512,shadowH:256,shadowSteps:24,shadowStrips:2,cube:128,cubeNear:10,cubeFar:6,cubeCloud:40}},si=24e3,q1=-2600,$1=4200,RS=24e3,AS=8,r0=Math.PI/180,j1=-4,MS=2,CS=-20,ri=[[5,9e3],[2,2400],[0,730],[-1,400],[-2,220],[-3,100],[-4,40],[-5,15],[-6,3.4],[-7,1.2],[-8,.42],[-9,.14],[-10,.05],[-11,.018],[-12,.008],[-14,.002],[-16,8e-4],[-18,5e-4]],K1=5e-4,kS=400,LS=1e6,FS=128e3/zt.SUN_ILLUMINANCE;DS=12e3,zS=8,HS=(()=>{let a=za.getTime(),e=a+3*36e5;for(let t=0;t<40;t++){let o=.5*(a+e);ko(new Date(o),la.lat,la.lon).elevation>0?a=o:e=o}return ko(new Date(a),la.lat,la.lon).azimuth})(),n0=class{constructor(e,{quality:t="high"}={}){this.q=V1[t]||V1.high;let o=this.q;this.luts=_1(e),this.noise=M1(e);let s=xo.length;this.common={uSunDir:he.uSunDir,uTransLUT:{value:this.luts.trans.texture},uMsLUT:{value:this.luts.ms.texture},uShapeTex:{value:this.noise.shape.texture},uDetailTex:{value:this.noise.detail.texture},uFlatTex:{value:this.noise.flat.texture},uBankA:{value:Array.from({length:s},()=>new Ce.Vector4)},uBankB:{value:Array.from({length:s},()=>new Ce.Vector4)},uBankC:{value:Array.from({length:s},()=>new Ce.Vector4)},uBankD:{value:Array.from({length:s},()=>new Ce.Vector4)},uBankFlat:{value:xo.map(i=>i.flat)},uBankRagged:{value:xo.map(i=>i.ragged)},uBankCumulus:{value:xo.map(i=>i.type==="cumulus"?1:0)},uBankPuff:{value:xo.map(()=>0)},uHighSun:{value:0},uBankE:{value:Array.from({length:s},()=>new Ce.Vector4)},uSunEdgeA:{value:new Ce.Vector4},uSunEdgeB:{value:new Ce.Vector4},uWindOffset:{value:new Ce.Vector3},uCirrusOffset:{value:new Ce.Vector2},uCiA:{value:Os.map(()=>new Ce.Vector4)},uCiB:{value:Os.map(()=>new Ce.Vector4)},uCiC:{value:Os.map(()=>new Ce.Vector4)},uCiLook:{value:Os.map(i=>i.look)},uCloudBreath:{value:0},uKeyE:{value:new Ce.Vector3},uTwi:{value:new Ce.Vector4},uPre:he.uPreExposure,uHazeScale:{value:1},uSprayScale:{value:1}},this._u10=Je.U10_DEFAULT,this._motion={t0:0,low:[0,0],ci:[0,0],evo:0},this._updateClouds(0),this.ambientRT=new Ce.WebGLRenderTarget(4,1,{type:Ce.FloatType,depthBuffer:!1,minFilter:Ce.NearestFilter,magFilter:Ce.NearestFilter,generateMipmaps:!1}),this.ambientPass=new no(G1,{...this.common}),this.shadowRT=new Ce.WebGLRenderTarget(o.shadowW,o.shadowH,{type:Ce.HalfFloatType,depthBuffer:!1,minFilter:Ce.LinearFilter,magFilter:Ce.LinearFilter,wrapS:Ce.ClampToEdgeWrapping,wrapT:Ce.ClampToEdgeWrapping,generateMipmaps:!1}),this.shadowPass=new no(B1,{...this.common,uMapOrigin:{value:new Ce.Vector3},uMapU:{value:new Ce.Vector3},uMapV:{value:new Ce.Vector3},uMapRange:{value:new Ce.Vector4(-si,si,q1,$1)},uMapSize:{value:new Ce.Vector2(o.shadowW,o.shadowH)}},{defines:{SHADOW_STEPS:o.shadowSteps}}),he.uCloudShadowMap.value=this.shadowRT.texture,this._shadowStrip=0,this._shadowDirty=!0,this._shaftGainBase=zt.SHAFT_GAIN,this._shaftGain={value:zt.SHAFT_GAIN},this._sun=he.uSunDir.value.clone(),this._keyIsSun={value:1},this._night={value:0},this._hiKey=0,P1()||o0(za),this._moonTex={value:H1()},this.moonLoaded=z1(this._moonTex).catch(i=>console.warn("moon texture",i));let r=()=>({...this.common,uCloudShadowMap:he.uCloudShadowMap,uCloudShadowMatrix:he.uCloudShadowMatrix,uHeightMap:he.uHeightMap,uHeightBounds:he.uHeightBounds,uHasHeightMap:{value:0},uAmbientTex:{value:this.ambientRT.texture},tColor:{value:null},tDepth:{value:null},uProjInv:{value:new Ce.Matrix4},uCamWorld:{value:new Ce.Matrix4},uCamPos:{value:new Ce.Vector3},uNear:{value:.3},uFar:{value:6e4},uPixelAngle:{value:.001},uShaftGain:this._shaftGain,uMoonDir:he.uMoonDir,uMoonSunDir:he.uMoonSunDir,uMoonPhase:he.uMoonPhase,uMoonFrame:he.uMoonFrame,uMoonRadiance:he.uMoonRadiance,uMoonMean:he.uMoonMean,uMoonTex:this._moonTex,uKeyIsSun:this._keyIsSun,uExposure:{value:1},uEqFrame:Ih}),n=(i,l)=>[0,1].map(c=>new no(I1,i,{defines:c?{...l,NIGHT:1}:l}));this._composites=n(r(),{NEAR_STEPS:o.near,FAR_STEPS:o.far,CLOUD_STEPS:o.cloud,LIGHT_STEPS:o.light}),this._skyPasses=n(r(),{SKY_CUBE:1,NEAR_STEPS:o.cubeNear,FAR_STEPS:o.cubeFar,CLOUD_STEPS:o.cubeCloud,LIGHT_STEPS:4}),this.cubeRT=new Ce.WebGLCubeRenderTarget(o.cube,{type:Ce.HalfFloatType,generateMipmaps:!0,minFilter:Ce.LinearMipmapLinearFilter,magFilter:Ce.LinearFilter}),this.cubeCam=new Ce.CubeCamera(1,10,this.cubeRT),this.cubeCam.coordinateSystem=e.coordinateSystem,this.cubeCam.updateCoordinateSystem(),this.cubePos=new Ce.Vector3,this.pmrem=new Ce.PMREMGenerator(e),this.pmremRT=null,this._cubeFrame=0,this._cubeInit=!1,he.uSkyCube.value=this.cubeRT.texture,this.setSun(he.uSunDir.value)}get envMap(){return this.pmremRT?this.pmremRT.texture:null}get composite(){return this._composites[this._night.value]}get skyPass(){return this._skyPasses[this._night.value]}programs(){return[...this._composites,...this._skyPasses].map(e=>[e.mesh,e.camera,null])}get shaftGain(){return this._shaftGainBase}set shaftGain(e){this._shaftGainBase=e,this._applyShaftGain()}_applyShaftGain(){this._shaftGain.value=this._shaftGainBase*(1+(Ws.shaftGain-1)*this._hiKey)}setSun(e,{progressive:t=!1}={}){e&&this._sun.copy(e).normalize();let o=this._sun,s=he.uMoonDir.value,r=Math.asin(Ce.MathUtils.clamp(o.y,-1,1))/r0,n=Math.asin(Ce.MathUtils.clamp(s.y,-1,1))/r0,i=r>j1,l=he.uSunDir.value.copy(i?o:s).normalize(),c=i?1:Ce.MathUtils.smoothstep(j1-r,0,MS),h=Bh()*c,d=i?[zt.SUN_ILLUMINANCE,zt.SUN_ILLUMINANCE,zt.SUN_ILLUMINANCE]:L1.map(G=>G*h),u=D1(),f=1;if(u){let G=((u.getTime()/36e5+la.lon/15)%24+24)%24,X=Ce.MathUtils.smoothstep,$=G>=22?X(G,22,30):G<6?X(G+24,22,30):G<8.5?1:1-X(G,8.5,11.5);f=1+zt.MORNING_HAZE*$}let p=this._loading();f*=p.haze,this.common.uHazeScale.value=f,this.common.uSprayScale.value=p.spray;let m=Dc(0,l.y,1.3*f),g=n>0?Dc(0,s.y,1.3*f)[1]:0,x=PS(r)+Bh()*FS*g*Math.max(s.y,0)+K1,v=Ce.MathUtils.clamp(kS/x,1,LS);he.uPreExposure.value=v,he.uSunColor.value.setRGB(d[0]*m[0]*v,d[1]*m[1]*v,d[2]*m[2]*v),this.common.uKeyE.value.set(d[0]*v,d[1]*v,d[2]*v);let w=!i&&r>CS?zt.SUN_ILLUMINANCE*v:0;this.common.uTwi.value.set(o.x,o.y,o.z,w),this._keyIsSun.value=i?1:0,this._night.value=r<1?1:0,this._mapU=new Ce.Vector3().crossVectors(l,new Ce.Vector3(0,1,0)),this._mapU.lengthSq()<1e-8&&this._mapU.set(1,0,0),this._mapU.normalize(),this._mapV=new Ce.Vector3().crossVectors(this._mapU,l).normalize();let S=hl,b=(Math.atan2(o.x,-o.z)/r0+360)%360,y=r>0&&b>=180,C=(y?b:HS)*r0,R=!y&&r>0?DS*Ce.MathUtils.smoothstep(r,0,zS):0,E=Math.cos(C),k=Math.sin(C);this.common.uSunEdgeA.value.set(Ke.x,Ke.z,E*S.side,k*S.side),this.common.uSunEdgeB.value.set(S.offset-R,S.ragged,0,S.width);let B=Ce.MathUtils.smoothstep(r,Ws.el0,Ws.el1);this.common.uHighSun.value=B;let W=i?r:n;this._hiKey=Ce.MathUtils.smoothstep(W,Ws.el0,Ws.el1);let I=RS*Math.max(l.y,0)*this._hiKey;this.shadowPass.uniforms.uMapRange.value.z=q1-I,this.shadowPass.uniforms.uMapRange.value.w=$1+I,xo.forEach((G,X)=>{this.common.uBankPuff.value[X]=G.type==="cumulus"?0:B*(G.puff??1)}),this._applyShaftGain();let U=this._sunChanged&&!this._cubeKeep;this._cubeKeep=t&&this._cubeInit&&!U&&this._keyWasSun===i,this._keyWasSun=i,this._sunChanged=!0,this._shadowDirty=!0}get windSpeed(){return this._u10}setWindSpeed(e){let t=Math.max(0,Number(e)||0);if(t===this._u10)return;let o=he.uTime.value,s=this._motion,r=this._rates();s.low=[s.low[0]+r.low[0]*(o-s.t0),s.low[1]+r.low[1]*(o-s.t0)],s.ci=[s.ci[0]+r.ci[0]*(o-s.t0),s.ci[1]+r.ci[1]*(o-s.t0)],s.evo+=r.evo*(o-s.t0),s.t0=o,this._u10=t,this._updateClouds(o),this.setSun(null,{progressive:!0})}_rates(){let e=this._u10/Je.U10_DEFAULT,[t,o]=dl(Je.WIND),[s,r]=dl(Je.CI_WIND),n=1+Je.CI_COUPLING*(e-1),[i,l]=Je.EVOLVE_WIND_RANGE;return{low:[t*e,o*e],ci:[s*n,r*n],evo:Ce.MathUtils.clamp(1+Je.EVOLVE_WIND*(e-1),i,l)}}_loading(){let e=this._u10-Je.U10_DEFAULT,[t,o]=zt.WIND_LOADING_RANGE;return{haze:Ce.MathUtils.clamp(1+zt.HAZE_WIND*e,t,o),spray:Ce.MathUtils.clamp(1+zt.SPRAY_WIND*e,t,o)}}_updateClouds(e){let t=this.common,o=this._motion,s=this._rates(),r=e-o.t0,n=o.low[0]+s.low[0]*r,i=o.low[1]+s.low[1]*r,l=o.evo+s.evo*r;t.uWindOffset.value.set(n,0,i);let[c,h]=dl(Je.CI_WIND);t.uCirrusOffset.value.set(o.ci[0]+s.ci[0]*r,o.ci[1]+s.ci[1]*r),t.uCloudBreath.value=2*Math.PI*e/Je.BREATH_PERIOD%(2*Math.PI*10);let d=Math.PI/180,u=Math.hypot(c,h),f=Je.CI_SWAY*Math.sin(2*Math.PI*e/Je.CI_SWAY_PERIOD)/u;Os.forEach((p,m)=>{t.uCiA.value[m].set(Math.sin(p.az*d)*p.dist+c*f,-Math.cos(p.az*d)*p.dist+h*f,p.len,p.wid),t.uCiB.value[m].set(Math.sin(p.angle*d),-Math.cos(p.angle*d),p.density,p.hook),t.uCiC.value[m].set(p.bend,p.seg,p.veil,p.bars*(1-t.uHighSun.value))}),xo.forEach((p,m)=>{let g=p.angle*d,x=p.roll*d,v=Math.sin(x),w=-Math.cos(x),S=p.sway*Math.sin(2*Math.PI*e/p.swayPeriod+m),b=n,y=i;if(p.type!=="cumulus"&&p.rolls>0){let C=n*v+i*w;b=v*C,y=w*C}t.uBankA.value[m].set(p.cx-w*S,p.cz+v*S,p.len,p.wid),t.uBankB.value[m].set(Math.sin(g),-Math.cos(g),p.base,p.top),t.uBankC.value[m].set(p.coverage*(1+(Ws.cover-1)*t.uBankPuff.value[m]),p.density,p.scale,p.seed),t.uBankD.value[m].set(v,w,p.stretch,p.rolls),t.uBankE.value[m].set(-b,-y,Je.EVOLVE*p.boil*l,p.phase??0)}),t.uSunEdgeB.value.z=hl.boil*Je.BOIL*e}_placeShadowMap(e){let t=this.q,o=this.shadowPass.uniforms.uMapRange.value,s=2*si/t.shadowW,r=(o.w-o.z)/t.shadowH,n=e.position,i=new Ce.Vector3(n.x,0,n.z),l=Math.round(i.dot(this._mapU)/s)*s,c=Math.round(i.dot(this._mapV)/r)*r,h=he.uSunDir.value,d=i.dot(h),u=new Ce.Vector3().addScaledVector(this._mapU,l).addScaledVector(this._mapV,c).addScaledVector(h,d);this._mapCentre=i;let f=this.shadowPass.uniforms;f.uMapOrigin.value.copy(u),f.uMapU.value.copy(this._mapU),f.uMapV.value.copy(this._mapV);let p=1/(2*si),m=1/(o.w-o.z),g=this._mapU,x=this._mapV,v=-u.dot(g)*p+.5,w=(-u.dot(x)-o.z)*m;he.uCloudShadowMatrix.value.set(g.x*p,g.y*p,g.z*p,v,x.x*m,x.y*m,x.z*m,w,0,0,0,0,0,0,0,1)}update(e,t,o){let s=he.uTime.value;this._updateClouds(s),this._sunChanged&&(this.ambientPass.render(e,this.ambientRT),this._sunChanged=!1,this._cubeKeep||(this._cubeInit=!1),this._cubeKeep=!1);let r=this.q;if((!this._mapCentre||Math.hypot(t.position.x-this._mapCentre.x,t.position.z-this._mapCentre.z)>si*.25)&&(this._shadowDirty=!0),this._shadowDirty)this._placeShadowMap(t),this._renderShadow(e,0,r.shadowH),this._shadowDirty=!1,this._shadowStrip=0;else{let n=Math.ceil(r.shadowH/r.shadowStrips),i=this._shadowStrip*n;this._renderShadow(e,i,Math.min(n,r.shadowH-i)),this._shadowStrip=(this._shadowStrip+1)%r.shadowStrips}if(this._cubeInit){let n=this._cubeFrame++%AS;n===0&&this.cubePos.copy(t.position),n<6&&this._renderCubeFace(e,n),n===6&&this._updatePMREM()}else{this.cubePos.copy(t.position);for(let n=0;n<6;n++)this._renderCubeFace(e,n);this._updatePMREM(),this._cubeInit=!0,this._cubeFrame=0}}_renderShadow(e,t,o){let s=this.shadowRT;s.scissor.set(0,t,s.width,o),s.scissorTest=!0,this.shadowPass.render(e,s),s.scissorTest=!1}_renderCubeFace(e,t){let o=this.cubeCam.children[t];this.cubeCam.position.set(0,0,0),this.cubeCam.updateMatrixWorld(!0);let s=this.skyPass.uniforms;s.uProjInv.value.copy(o.projectionMatrixInverse),s.uCamWorld.value.copy(o.matrixWorld),s.uCamPos.value.copy(this.cubePos),s.uPixelAngle.value=Math.PI/2/this.q.cube,s.uHasHeightMap.value=he.uHeightMap.value?1:0;let r=this.cubeRT.texture;r.mipmapsAutoUpdate=t===5,this.skyPass.render(e,this.cubeRT,t),r.mipmapsAutoUpdate=!0}_updatePMREM(){this.pmremRT=this.pmrem.fromCubemap(this.cubeRT.texture,this.pmremRT)}render(e,t,o,s,r){let n=this.composite.uniforms;s.updateMatrixWorld(),n.tColor.value=t,n.tDepth.value=o,n.uProjInv.value.copy(s.projectionMatrixInverse),n.uCamWorld.value.copy(s.matrixWorld),n.uCamPos.value.setFromMatrixPosition(s.matrixWorld),n.uNear.value=s.near,n.uFar.value=s.far;let i=e.getDrawingBufferSize(new Ce.Vector2),l=r?r.height:i.y;n.uPixelAngle.value=s.fov*Math.PI/180/l,n.uHasHeightMap.value=he.uHeightMap.value?1:0,n.uExposure.value=e.toneMappingExposure,this.composite.render(e,r)}dispose(){for(let e of[this.luts.trans,this.luts.ms,this.noise.shape,this.noise.detail,this.noise.flat,this.ambientRT,this.shadowRT,this.cubeRT,this.pmremRT])e?.dispose();this._moonTex.value?.dispose();for(let e of[this.ambientPass,this.shadowPass,...this._composites,...this._skyPasses])e.dispose();this.pmrem.dispose()}}});import*as Ye from"./vendor/three-0.187.0/three.module.js";function WS({s0:a,sR:e,R:t}){let o=(e-a)/t,s=[0];for(let r=1;;r++){let n=a/o*(Math.exp(o*r)-1);if(n>=t){s.push(t);break}s.push(n)}return s}function OS(a,{nTheta:e,sectors:t},o){let s=e/t,r=s+1,n=o.length,i=new Float32Array(r*n*3),l=new Float32Array(r*n),c=2*Math.PI/e;for(let x=0;x<r;x++){let v=(a*s+x)*c,w=Math.cos(v),S=Math.sin(v);for(let b=0;b<n;b++){let y=o[b],C=x*n+b;i[C*3]=w*y,i[C*3+2]=S*y;let R=b<n-1?o[b+1]-y:y-o[b-1];l[C]=Math.max(R,y*c)}}let h=new Uint32Array((r-1)*(n-1)*6),d=0;for(let x=0;x<r-1;x++)for(let v=0;v<n-1;v++){let w=x*n+v,S=w+1,b=w+n,y=b+1;h[d++]=w,h[d++]=b,h[d++]=S,h[d++]=S,h[d++]=b,h[d++]=y}let u=new Ye.BufferGeometry;u.setAttribute("position",new Ye.BufferAttribute(i,3)),u.setAttribute("aSpacing",new Ye.BufferAttribute(l,1)),u.setIndex(new Ye.BufferAttribute(h,1));let f=o[n-1],p=(a+.5)*s*c,m=new Ye.Vector3(Math.cos(p)*f*.5,0,Math.sin(p)*f*.5),g=0;for(let x=0;x<r*n;x++)g=Math.max(g,Math.hypot(i[x*3]-m.x,i[x*3+2]-m.z));return u.boundingSphere=new Ye.Sphere(m,Math.hypot(g,5)),u}function Q1({terrain:a,quality:e="high"}={}){let t=Y1[e]||Y1.high;Df(Tr());let o=WS(t),s=t.R,r=t.R-1,n=new Ye.WebGLArrayRenderTarget(ni,ni,3,{type:Ye.FloatType,format:Ye.RGBAFormat,minFilter:Ye.NearestFilter,magFilter:Ye.NearestFilter,generateMipmaps:!1,depthBuffer:!0}),i={value:0},l=new Ye.Scene,c=new Ye.Mesh(a.mesh.geometry,new Ye.RawShaderMaterial({vertexShader:GS,fragmentShader:BS,glslVersion:Ye.GLSL3,uniforms:{uLayer:i}}));c.frustumCulled=!1,l.add(c);let h=ni*er/2,d=new Ye.OrthographicCamera(-h,h,h,-h,1,5e3);d.up.set(0,0,-1);let u=new Ye.Vector2(NaN,NaN),f={uClip:{value:n.texture},uClipRect:{value:new Ye.Vector4(0,0,er,ni)},uPatchV:{value:new Ye.Vector4(0,0,0,s)},uSandDebug:{value:0}},p=new Ye.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});p.name="sand-patch",p.onBeforeCompile=S=>{Object.assign(S.uniforms,Ht,Ua(),jn,pt,qs,to,f),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
${IS}`).replace("#include <beginnormal_vertex>",US).replace("#include <begin_vertex>",VS),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
${qS}`).replace("#include <color_fragment>",`#include <color_fragment>
${$S}`).replace("#include <roughnessmap_fragment>","float roughnessFactor = so.rough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(so.N, 0.0)).xyz);").replace("#include <lights_fragment_begin>",`${jl}
${qa("gSunVis")}`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
${yl("gF0")}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
${Sl("gMirrorW","vWPos","so.N")}`).replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= gSkyVis;
reflectedLight.indirectSpecular *= mix(gSkyVis, 1.0, gMirrorW);`).replace("#include <opaque_fragment>",El).replace("#include <dithering_fragment>",`#include <dithering_fragment>
${f.uSandDebug.value?jS:""}`),Fa(S)},p.customProgramCacheKey=()=>`beach-sand-patch-v2${f.uSandDebug.value?"-debug":""}`;let m=new Ye.Group;m.name="sand-patch";let g=[];for(let S=0;S<t.sectors;S++){let b=new Ye.Mesh(OS(S,t,o),p);b.receiveShadow=!0,b.castShadow=!1,b.matrixAutoUpdate=!1,g.push(b),m.add(b)}let x=g.reduce((S,b)=>S+b.geometry.attributes.position.count,0);function v(S,b,y){d.position.set(b,2500,y),d.lookAt(b,0,y),d.updateMatrixWorld();let C=S.getRenderTarget(),R=S.shadowMap.autoUpdate;S.shadowMap.autoUpdate=!1;for(let E=0;E<3;E++)i.value=E,S.setRenderTarget(n,E),S.clear(),S.render(l,d);S.setRenderTarget(C),S.shadowMap.autoUpdate=R,u.set(b,y),f.uClipRect.value.set(b-h,y+h,er,ni)}let w={object:m,material:p,rings:o.length,vertices:x,radius:r,debug:f.uSandDebug,enabled:!0,invalidate(){u.set(NaN,NaN)},update(S,b){let y=b.position,C=Fe(y.x,y.z),R=w.enabled&&y.y-C<40;if(m.visible=R,pt.uSandPatch.value.w=R?1:0,!R)return;let E=Math.round(y.x/i0)*i0,k=Math.round(y.z/i0)*i0;Math.hypot(E-u.x,k-u.y)<NS||v(S,Math.round(E/er)*er,Math.round(k/er)*er);for(let B of g)B.position.set(E,C,k),B.updateMatrix();f.uPatchV.value.set(E,C,k,s),pt.uSandPatch.value.set(E,k,r,1)},dispose(){n.dispose(),c.material.dispose();for(let S of g)S.geometry.dispose();p.dispose()}};return w}var Y1,ni,er,NS,i0,GS,BS,IS,US,VS,qS,$S,jS,Z1=ve(()=>{_o();sa();qo();Ko();gl();jo();Kr();_t();Tl();Io();_r();_l();Vr();Y1={high:{nTheta:512,sectors:16,s0:.02,sR:.3,R:36},low:{nTheta:512,sectors:16,s0:.025,sR:.35,R:26}},ni=384,er=.25,NS=4,i0=.05;GS=`
precision highp float;
in vec3 position;
in vec3 normal;
in vec4 aGeo0;
in vec4 aGeo1;
in float aShoreT;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
out vec3 vN;
out float vY;
out float vT;
out vec4 vG0;
out vec4 vG1;
void main() {
  vN = normal; vY = position.y; vT = aShoreT; vG0 = aGeo0; vG1 = aGeo1;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,BS=`
precision highp float;
precision highp int;
uniform int uLayer;
in vec3 vN;
in float vY;
in float vT;
in vec4 vG0;
in vec4 vG1;
layout(location = 0) out vec4 o;
void main() {
  vec3 n = normalize(vN);
  o = uLayer == 0 ? vec4(vY, n.x, n.z, vT) : uLayer == 1 ? vG0 : vG1;
}`,IS=`
#define SAND_VERTEX
attribute float aSpacing;
uniform sampler2DArray uClip;  // layers: height, normal x, z, shore T; aGeo0; aGeo1
uniform vec4 uClipRect;    // west x, south z, texel (m), texels per side
uniform vec4 uPatchV;      // centre x, mesh origin y, centre z, outer radius
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vGeo0;
varying vec4 vGeo1;
varying float vShoreT;
varying float vBaseY;
${Dt}
#ifndef C_SAND_DRY
${gt}
#endif
${Us}
${nl}
vec4 sp_bilin(int layer, ivec2 i, vec2 f) {
  return mix(mix(texelFetch(uClip, ivec3(i, layer), 0), texelFetch(uClip, ivec3(i + ivec2(1, 0), layer), 0), f.x),
             mix(texelFetch(uClip, ivec3(i + ivec2(0, 1), layer), 0), texelFetch(uClip, ivec3(i + ivec2(1, 1), layer), 0), f.x), f.y);
}
`,US=`
vec2 spXZ = uPatchV.xz + position.xz;
vec2 spF = clamp(vec2(spXZ.x - uClipRect.x, uClipRect.y - spXZ.y) / uClipRect.z - 0.5, vec2(0.0), vec2(uClipRect.w - 1.001));
ivec2 spI = ivec2(floor(spF));
vec2 spT = spF - floor(spF);
vec4 spC0 = sp_bilin(0, spI, spT);
vec4 spG0 = sp_bilin(1, spI, spT);
vec4 spG1 = sp_bilin(2, spI, spT);
vec3 spNb = normalize(vec3(spC0.y, sqrt(max(1.0 - spC0.y * spC0.y - spC0.z * spC0.z, 0.0)), spC0.z));
vec3 objectNormal = spNb;
`,VS=`
float spR = length(position.xz);
float spRin = uSandPatch.z;
// Relief only on open sand, faded out before the hand-over radius, the
// bluff toe, headland ground and rocks.
float spOwn = smoothstep(-0.45, -0.85, spG0.x) * (1.0 - smoothstep(0.1, 0.2, spG1.x)) * (1.0 - step(0.005, spG1.y));
float spFade = (1.0 - smoothstep(spRin - 3.0, spRin - 0.4, spR)) * spOwn;
float spH = spFade > 0.001 ? spFade * sandDisplacement(vec3(spXZ.x, spC0.x, spXZ.y), spNb, spG0.x, spG0.w, aSpacing) : 0.0;
// Under the terrain wherever both draw.
float spSink = max(smoothstep(spRin - 0.4, spRin, spR), smoothstep(-0.45, -0.35, spG0.x)) * (0.004 + 0.00015 * spR);
// Stranded foam has real volume here (waves' strandedFoamHeight, 0-3 cm, the
// same lace their bubble clumps sit on); it fades out with the relief.
// Foam only lies within the swash's reach (sandWetness >= 0.5).
float spFoamH = spC0.w > -0.5 && spC0.x < 0.8 && spR < spRin - 0.4
  ? (1.0 - smoothstep(spRin - 3.0, spRin - 0.4, spR)) * strandedFoamHeight(vec3(spXZ.x, sandSwashGround(vec3(spXZ.x, spC0.x, spXZ.y)), spXZ.y), spC0.w) : 0.0;
float spY = spC0.x + spH + spFoamH - spSink;
vec3 transformed = vec3(position.x, spY - uPatchV.y, position.z);
vWPos = vec3(spXZ.x, spY, spXZ.y);
vWNrm = spNb;
vGeo0 = spG0;
vGeo1 = spG1;
vShoreT = spC0.w;
vBaseY = spC0.x;
`,qS=`
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vGeo0;
varying vec4 vGeo1;
varying float vShoreT;
varying float vBaseY;
uniform int uSandDebug;
${Dt}
#ifndef C_SAND_DRY
${gt}
#endif
${Va}
${ys}
${qn}
${Us}
${Vs}
${vl}
float gSunVis; float gSkyVis; float gMirrorW; float gF0;
`,$S=`
if (vGeo0.x > -0.25 || vGeo1.x > 0.25 || vGeo1.y > 0.02) discard;
vec3 spNg = normalize(vWNrm);
// Same driftwood contact as the terrain: banked sand tilts the base normal
// and the log hides part of the sky. The drift stays shading only: as
// geometry, its 0.25 m map shows as saw-teeth along the logs.
vec2 spContact = contactAt(vWPos.z, vGeo0.w);
vec3 spPb = vec3(vWPos.x, vBaseY, vWPos.z);
// Detail LOD from the undisplaced surface, exactly as the terrain sees it.
float spFoot = max(length(fwidth(spPb)), 1e-4);
vec4 spFoam = sandFoam(vec3(spPb.x, sandSwashGround(spPb), spPb.z), spNg, vShoreT, spFoot);
// The foam's shading follows its displaced surface close up, and the
// footprint-filtered bump further out (as on the terrain).
vec3 spNb = sandBump(spPb, spNg, spContact.y + sandFoamHeight(spFoam));
SandOut so = sandSurfaceD(vWPos, dFdx(spPb.xz), dFdy(spPb.xz), spFoot, spNg, spNb, vBaseY, vGeo0.x, vGeo0.w, vShoreT, spFoam);
diffuseColor.rgb = so.albedo;
{
  // Same light visibility as the terrain's sand.
  float bluffH = vGeo1.w;
  float toeOcc = bluffH / (bluffH + 2.0 * max(-vGeo0.x, 0.0) + 1.0);
  gSkyVis = clamp(terrainSkyVisibility(vWPos) * (1.0 - 0.45 * toeOcc) * (1.0 - spContact.x), 0.0, 1.0);
  float sun = cloudShadow(vWPos);
  if (dot(spNg, uSunDir) > -0.05 && sun > 0.0) sun *= terrainShadow(vWPos, spNg, uSunDir);
  else sun = 0.0;
  // The projected shadows of the logs, kelp and plants (grassShadow.js).
  gSunVis = sun * so.shadow * grassShadowAt(vViewPosition.z, 0.0);
  gMirrorW = so.mirror;
  gF0 = so.f0;
}
`,jS=`
if (uSandDebug == 1) gl_FragColor = vec4(vec3(gSunVis), 1.0);
if (uSandDebug == 2) gl_FragColor = vec4(so.albedo, 1.0);
if (uSandDebug == 3) gl_FragColor = vec4(so.N * 0.5 + 0.5, 1.0);
if (uSandDebug == 4) gl_FragColor = vec4(so.water, so.mirror, so.wet, 1.0);
if (uSandDebug == 5) gl_FragColor = vec4(vec3(0.5 + so.h * 40.0), 1.0);
if (uSandDebug == 6) gl_FragColor = vec4(mirrorRadiance(vWPos, so.N, so.rough), 1.0);
if (uSandDebug == 7) gl_FragColor = vec4(mirrorRadiance(vWPos, vec3(0.0, 1.0, 0.0), 0.05), 1.0);
`});import*as $e from"./vendor/three-0.187.0/three.module.js";async function J1(a){let{canvas:e,quality:t="high",onProgress:o=()=>{},tick:s=XS,heavy:r=async()=>{},sliceGap:n=0}=a,i=a.width,l=a.height;Ud(!!a.canyon);let c=[],h=performance.now(),d="boot",u=j=>{let te=performance.now();c.push([d,Math.round(te-h)]),a.log?.(`${d} done (${Math.round(te-h)} ms); ${j}`),d=j,h=te},f=new $e.WebGLRenderer({canvas:e,antialias:!1,powerPreference:"high-performance"});f.setPixelRatio(a.pixelRatio??1),f.setSize(i,l,!1),f.shadowMap.enabled=!0,f.shadowMap.type=$e.PCFShadowMap;let p={toneCurve:l0[a.toneCurve]?a.toneCurve:"Neutral",minutesBeforeSunset:a.minutesBeforeSunset??35};f.toneMapping=l0[p.toneCurve],f.toneMappingExposure=a.exposure??.5;let m=new $e.Scene,g=new $e.PerspectiveCamera(55,i/l,Ms,di),x=za.getTime()+35*6e4,v=new $e.Vector3,w=j=>{let te=new Date(x-j*6e4),we=ko(te,la.lat,la.lon);return xd(we.elevation,we.azimuth,v),he.uSunDir.value.copy(v),o0(te),we};w(p.minutesBeforeSunset);let S=50,b=null,y=-1/0;o("Building the sky\u2026",.02),await s(),await r(),u("sky");let C=new n0(f,{quality:t});C.setSun(v);let R=an(n).then(r).then(()=>Gl(f,{quality:t,names:Object.keys(bs),progressive:a.progressiveBake??!0,between:()=>an(n).then(r)})).then(()=>a.log?.("texture sets baked"),j=>console.warn("texture bake",j));o("Shaping the coast\u2026",.08),await s(),u("terrain");let E=wv({quality:t});m.add(E.mesh);let k=Pv();m.add(k),k.traverse(j=>{j.isMesh&&j.castShadow&&E.grass.userData.addContact(j)});let B=zf({quality:t,renderer:f,...a.sandBase?{base:a.sandBase}:{}}).catch(j=>console.warn("sand textures",j));u("driftwood+sand");let W=Q1({terrain:E,quality:t});m.add(W.object),o("Solving wave refraction\u2026",.5),await s(),u("waves+ocean");let I=Tr(),U=Fl(I,{quality:t});m.add(U),Bt.update(f);let G=Ov(I,{quality:t});m.add(G);let X=Yv(I,{quality:t});m.add(X);let $=t1(f,I,{quality:t}),V=Bf({renderer:f,waveField:I}),Q=r1(f,U,{quality:t});m.add(Q.mesh);let K=new $e.DirectionalLight(16777215,1);K.castShadow=!0,K.shadow.mapSize.set(4096,4096);let le=K.shadow.camera;le.left=-100,le.right=100,le.top=100,le.bottom=-100,le.near=1,le.far=3e3,K.shadow.bias=0,K.shadow.normalBias=.04,m.add(K,K.target);let _=Hp(f,{scene:m,terrain:E,waveField:I,quality:t});_.include(k,K);let H=new $e.Vector3,F=new $e.Vector3,N=new $e.Vector3,A=()=>{let j=he.uSunColor.value,te=Math.max(j.r,j.g,j.b,1e-6);K.color.setRGB(j.r/te,j.g/te,j.b/te),K.intensity=te;let we=(le.right-le.left)/K.shadow.mapSize.x;N.copy(he.uSunDir.value).negate(),H.crossVectors(N,$e.Object3D.DEFAULT_UP).normalize(),F.crossVectors(H,N);let ne=g.position,xe=Math.round(ne.dot(H)/we)*we,pe=Math.round(ne.dot(F)/we)*we;K.target.position.copy(H).multiplyScalar(xe).addScaledVector(F,pe).addScaledVector(N,ne.dot(N)),K.position.copy(K.target.position).addScaledVector(he.uSunDir.value,1500)};o("Setting up the lens\u2026",.62),u("reflection+post");let P=new Zi(f);P.setPixelRatio(f.getPixelRatio());let M=new Uh(m,g,C);P.addPass(M);let T=S1({renderer:f,scene:m,camera:g,ocean:U,near:Q,ripples:$,waveField:I,quality:t,sceneTarget:M.target,land:[...E.mesh.children,k,U,Q.mesh,G,X]});T.caustics=a.caustics??!0,M.underwater=T,P.addPass(T.lensPass);let L=new tl(f,{compensation:a.ev??0});L.enabled=a.eyeAdaptation??!0,P.addPass(L);let q=new al(L);P.addPass(q);let Y=new Dr(new $e.Vector2(i,l),.35,.6,18),oe=1500;Y.materialHighPassFilter.fragmentShader=Y.materialHighPassFilter.fragmentShader.replace("varying vec2 vUv;",`varying vec2 vUv;
      uniform vec2 uTexel;   // one full-resolution pixel (uv)
      uniform vec4 uSunUv;   // the sun on screen (uv), its exempt radius (px), 1 if in front
      vec3 karisTap( vec2 o, float k, inout float wsum ) {
        vec3 c = texture2D( tDiffuse, vUv + o * uTexel ).rgb;
        float w = 1.0 / ( 1.0 + luminance( c ) / k );
        wsum += w;
        return c * w;
      }`).replace("vec4 texel = texture2D( tDiffuse, vUv );",`
      float nearSun = uSunUv.w * ( 1.0 - smoothstep( uSunUv.z, 2.0 * uSunUv.z, length( ( vUv - uSunUv.xy ) / uTexel ) ) );
      float wsum = 0.0;
      vec3 k = karisTap( vec2( -1.0, -1.0 ), luminosityThreshold, wsum ) + karisTap( vec2( 1.0, -1.0 ), luminosityThreshold, wsum )
             + karisTap( vec2( -1.0, 1.0 ), luminosityThreshold, wsum ) + karisTap( vec2( 1.0, 1.0 ), luminosityThreshold, wsum );
      vec4 texel = vec4( mix( k / wsum, texture2D( tDiffuse, vUv ).rgb, nearSun ), 1.0 );`).replace("gl_FragColor = mix( outputColor, texel, alpha );",`
      float cap = mix( ${oe.toFixed(1)}, 1e9, nearSun );
      gl_FragColor = mix( outputColor, texel * min( 1.0, cap / max( v, 1e-6 ) ), alpha );`),Y.highPassUniforms.uTexel={value:new $e.Vector2(1/i,1/l)},Y.highPassUniforms.uSunUv={value:new $e.Vector4};let ee=new $e.Vector3,D=()=>{ee.copy(he.uSunDir.value).multiplyScalar(1e4).add(g.position).project(g);let j=ee.z<1&&Math.abs(ee.x)<1.5&&Math.abs(ee.y)<1.5,te=f.getPixelRatio()*l/(g.fov*Math.PI/180);Y.highPassUniforms.uSunUv.value.set(ee.x*.5+.5,ee.y*.5+.5,Math.max(12,.035*te),j?1:0)};P.addPass(Y),P.addPass(new el);let Z=new sl;Z.enabled=a.antialias??!0,P.addPass(Z);let O=a.time??0;he.uTime.value=O,I.setClock(x-p.minutesBeforeSunset*6e4,O);let ae=new Map,re=[],se={renderer:f,scene:m,camera:g,atmosphere:C,waveField:I,terrain:E,driftwood:k,ocean:U,nearPatch:Q,foamBubbles:G,breakers:X,ripples:$,sand:W,footprints:V,wetReflection:_,underwater:T,composer:P,autoExposure:L,bloom:Y,fxaa:Z,sun:K,shared:he,startup:c,stage:u,paused:!!a.paused,get time(){return O},set time(j){O=j,he.uTime.value=j},get toneCurve(){return p.toneCurve},set toneCurve(j){l0[j]&&(p.toneCurve=j,f.toneMapping=l0[j])},get antialias(){return Z.enabled},set antialias(j){Z.enabled=!!j},get swellHeight(){return I.swell},set swellHeight(j){I.setSwell(j)},get windSpeed(){return Za()},set windSpeed(j){Sr(j),C.setWindSpeed?.(Za())},get seaTemp(){return Bu()},set seaTemp(j){_n(j)},get surfactant(){return Iu()},set surfactant(j){Rn(j)},get minutesBeforeSunset(){return p.minutesBeforeSunset},set minutesBeforeSunset(j){p.minutesBeforeSunset=j,b=j},texturesReady:Promise.all([R,B,C.moonLoaded]),setSize(j,te,we=f.getPixelRatio()){i=j,l=te,we!==f.getPixelRatio()&&(f.setPixelRatio(we),P.setPixelRatio(we)),f.setSize(j,te,!1),P.setSize(j,te),Y.highPassUniforms.uTexel.value.set(1/(j*f.getPixelRatio()),1/(te*f.getPixelRatio())),T.setSize(M.target.width,M.target.height),g.aspect=j/te,g.updateProjectionMatrix()},frame(j){if(Bt.update(f),se.paused||(O+=j),he.uTime.value=O,b!==null&&performance.now()-y>=S){w(b),C.setSun(v,{progressive:!0});let we=x-b*6e4;Math.abs(we-1e3*O-I.epoch)>5e3&&I.setClock(we,O),b=null,y=performance.now()}il(I,O);let te=I.tide(O);_.planeY=.3+te,_.clipY=te,C.update(f,g,j),m.environment=C.envMap,A(),E.grass.userData.update(f,g),W.update(f,g),V.update(O,g),T.beforeRipples(j),$.update(f,g,O),Q.update(g,T.surfaceAtCamera??I.levelAt(g.position.z,O)),T.update(O,j),X.update(O,g),_.update(f,m,g,T.state!=="under"),T.beginFrame(),T.setCamera(),D(),q.update(),E.grass.visible&&E.grass.userData.renderShadows(f,g);try{P.render(j)}finally{E.grass.userData.shadowsOff(),T.endFrame()}},samplerAudit(){let j=[...re];return m.traverse(te=>{for(let we of[].concat(te.material||[]))j.push([te,we])}),hp(f,ae,j)},async gpuIdle(){let j=f.getContext(),te=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);if(te){for(j.flush();j.clientWaitSync(te,0,0)===j.TIMEOUT_EXPIRED;)await new Promise(we=>setTimeout(we,4));j.deleteSync(te)}},async compileAll({log:j=null}={}){let te=[],we=f.render,ne=f.readRenderTargetPixelsAsync,xe=f.toneMappingExposure,pe=se.paused;f.render=(fe,ge)=>{let be=[];fe.traverse(_e=>{(_e.isMesh||_e.isPoints||_e.isLine||_e.isSprite)&&be.push([_e,_e.material])}),te.push({s:fe,c:ge,items:be,screen:f.getRenderTarget()===null,clipping:f.clippingPlanes.slice(),local:f.localClippingEnabled})},f.readRenderTargetPixelsAsync=()=>Promise.reject(new Error("dry run")),se.paused=!0;try{se.frame(0)}finally{f.render=we,f.readRenderTargetPixelsAsync=ne,se.paused=pe}for(let[fe,ge,be]of T.programs())te.push({s:be||fe,c:ge,items:[[fe,fe.material]],screen:!1,clipping:[],local:!1});for(let[fe,ge,be]of Q.programs())te.push({s:be||fe,c:ge,items:[[fe,fe.material]],screen:!1,clipping:[],local:!1});for(let[fe,ge,be]of C.programs())te.push({s:be||fe,c:ge,items:[[fe,fe.material]],screen:!1,clipping:[],local:!1});for(let[fe,ge,be]of X.programs(g))te.push({s:be||fe,c:ge,items:[[fe,fe.material]],screen:!1,clipping:[],local:!1});for(let[fe,ge,be]of V.programs())te.push({s:be||fe,c:ge,items:[[fe,fe.material]],screen:!1,clipping:[],local:!1});let Se=new $e.WebGLRenderTarget(1,1),Ne=f.getRenderTarget(),et=f.clippingPlanes,ot=f.localClippingEnabled,mt=new Set,lt=fe=>{Array.isArray(fe)?fe.forEach(lt):fe&&fe.isTexture&&!fe.isRenderTargetTexture&&(fe.image||fe.source?.data)&&mt.add(fe)},J=new Set;for(let{s:fe,c:ge,items:be,screen:_e,clipping:z,local:ce}of te)for(let[de,ie]of be){re.push([de,ie]);for(let je of[].concat(ie||[]))if(!J.has(je)){J.add(je);for(let Pe of Object.values(je))lt(Pe);for(let Pe of Object.values(je.uniforms||{}))lt(Pe&&Pe.value)}await r();let me=f.info.programs.length,Re=performance.now();f.setRenderTarget(_e?null:Se),f.clippingPlanes=z,f.localClippingEnabled=ce;let ke=de.material;de.material=ie;let Me=f.compileAsync(de,ge,fe.isScene?fe:null);de.material=ke,await Me,f.info.programs.length>me&&(j?.(`program ${de.name||de.material?.name||de.material?.type||de.type}: ${(performance.now()-Re).toFixed(0)} ms`),await an(n)),await s()}f.setRenderTarget(Ne),f.clippingPlanes=et,f.localClippingEnabled=ot,Se.dispose();for(let fe of mt){await r();let ge=performance.now();f.initTexture(fe),await se.gpuIdle();let be=performance.now()-ge;be>8&&await an(n),j&&be>8&&j(`texture ${fe.name||(fe.image?`${fe.image.width}x${fe.image.height}${fe.image.depth?`x${fe.image.depth}`:""}`:"?")}: ${be.toFixed(0)} ms`)}return C.setSun(v),W.invalidate(),V.invalidate(),E.grass.userData.invalidate(),T.invalidate(),f.toneMappingExposure=xe,L.reset(),f.info.programs.length},async compileUnderwater(){for(let[j,te,we]of T.programs())await r(),await f.compileAsync(j,te,we),await an(n)},async prepare({warmFrames:j=4,onProgress:te=o,log:we=null}={}){te("Baking textures\u2026",.7),u("textures"),await se.texturesReady,await se.gpuIdle(),te("Compiling shaders\u2026",.8),u("compile");let ne=await se.compileAll({log:we});te("Warming up\u2026",.92),u(`warm (${ne} programs precompiled)`);let xe=se.paused;se.paused=!0;for(let pe=0;pe<j;pe++){await r();let Se=performance.now();se.frame(0),await se.gpuIdle(),we?.(`warm frame ${pe}: ${(performance.now()-Se).toFixed(0)} ms, ${f.info.programs.length} programs`),await an(n)}return se.paused=xe,u("ready"),te("",1),{programs:f.info.programs.length,startup:c}},dispose(){f.setAnimationLoop(null),P.dispose?.(),f.dispose(),f.forceContextLoss?.()}};return se.setSize(i,l),se}var l0,KS,Uh,XS,an,eg=ve(async()=>{$f();go();Qf();Jf();sp();rp();lp();dp();po();Lt();nr();await yv();await Dv();_r();qo();Pl();br();Gv();Qv();_t();a1();n1();E1();X1();s0();Z1();Io();Yi();Vr();await $r();await jr();l0={AgX:$e.AgXToneMapping,ACES:$e.ACESFilmicToneMapping,Neutral:$e.NeutralToneMapping},KS=[new $e.Plane(new $e.Vector3(0,1,0),1e9)],Uh=class extends Zt{constructor(e,t,o){super(),this.scene=e,this.camera=t,this.atmosphere=o,this.underwater=null,this.target=new $e.WebGLRenderTarget(1,1,{type:$e.HalfFloatType,depthTexture:new $e.DepthTexture(1,1,$e.FloatType)}),this.target.depthTexture.format=$e.DepthFormat}setSize(e,t){this.target.setSize(e,t)}render(e,t){e.setRenderTarget(this.target),e.setClearColor(0,0),e.clear();let o=e.clippingPlanes;e.clippingPlanes=KS,e.render(this.scene,this.camera),e.clippingPlanes=o;let s=this.renderToScreen?null:t,r=this.underwater;(!r||r.state!=="under")&&this.atmosphere.render(e,this.target.texture,this.target.depthTexture,this.camera,s),r?.composite(e,this.target,s)}dispose(){this.target.dispose()}},XS=()=>new Promise(a=>setTimeout(a,0)),an=a=>new Promise(e=>setTimeout(e,a))});var tg={};ia(tg,{createBeachRunner:()=>ZS});function ZS({post:a,close:e=()=>{}}){let t=null,o="warm",s=!1,r=null,n=null,i={},l=!1,c=!0,h=[],d=()=>c&&!l?Promise.resolve():new Promise(R=>h.push(R)),u=()=>performance.timeOrigin+performance.now();function f(){if(!t||!r)return;let R=t.camera;R.position.fromArray(r.p),R.quaternion.fromArray(r.q);let E=r.aspect??t.renderer.domElement.width/t.renderer.domElement.height;(R.fov!==r.fov||R.aspect!==E)&&(R.fov=r.fov,R.aspect=E,R.updateProjectionMatrix()),R.updateMatrixWorld()}function p(R,E){if(!t){i[R]=E;return}switch(R){case"minutesBeforeSunset":t.minutesBeforeSunset=E;break;case"toneCurve":t.toneCurve=E;break;case"eyeAdaptation":t.autoExposure.enabled=E;break;case"compensation":t.autoExposure.compensation=E;break;case"exposure":t.renderer.toneMappingExposure=E;break;case"bloom":t.bloom.strength=E;break;case"antialias":t.antialias=E;break;case"paused":t.paused=E;break;case"time":t.time=E;break;case"tideMode":t.waveField.setTide(E,t.waveField.tideOffset);break;case"tideOffset":t.waveField.setTide(t.waveField.tideMode,E);break;case"swellHeight":t.swellHeight=E;break;case"windSpeed":t.windSpeed=E;break;case"seaTemp":t.seaTemp=E;break;case"surfactant":t.surfactant=E;break;case"footprints":t.footprints.feet=E;break;default:console.warn(`beach: unknown setting ${R}`)}}let m=0,g=null;function x(){g&&(g.mode==="full"?cancelAnimationFrame(g.id):clearTimeout(g.id),g=null)}function v(){g||!s||l||o==="off"||o==="warm"&&!c||(g=o==="full"?{mode:o,id:requestAnimationFrame(S)}:{mode:o,id:setTimeout(S,1e3/YS)})}let w=-1;function S(){if(g=null,!s||l||o==="off")return;let R=performance.now(),E=Math.min(o==="full"?.1:.5,(R-m)/1e3);m=R,f(),b?.begin(),t.frame(E),b?.end(),a({type:"frame",t:t.time,at:u(),exposure:t.renderer.toneMappingExposure,paused:t.paused,ms:performance.now()-R,gpuMs:b?.last??null,water:t.underwater.surfaceAtCamera,view:t.underwater.state});let k=t.waveField.sea.clock;k.v!==w&&(w=k.v,a({type:"seaClock",clock:t.waveField.getSeaClock()})),v()}let b=null;function y(R){let E=R.getExtension("EXT_disjoint_timer_query_webgl2");if(!E)return null;let k=[],B=null;return{last:null,begin(){B=R.createQuery(),R.beginQuery(E.TIME_ELAPSED_EXT,B)},end(){for(R.endQuery(E.TIME_ELAPSED_EXT),k.push(B);k.length&&R.getQueryParameter(k[0],R.QUERY_RESULT_AVAILABLE);){let W=k.shift();R.getParameter(E.GPU_DISJOINT_EXT)||(this.last=R.getQueryParameter(W,R.QUERY_RESULT)/1e6),R.deleteQuery(W)}}}}async function C(R){let E=performance.now(),k=R.options||{},B=k.debug?G=>a({type:"log",text:`${(performance.timeOrigin+performance.now()).toFixed(0)} ${G}`}):null;if(t=await J1({canvas:R.canvas,width:R.width,height:R.height,pixelRatio:R.pixelRatio,quality:R.quality,...k,log:B,heavy:d,sliceGap:k.sliceGap??100,progressiveBake:!1,onProgress:(G,X)=>{B?.(G),a({type:"progress",label:G,fraction:X*.9})}}),l)return;for(let[G,X]of Object.entries(i))p(G,X);n&&t.setSize(n.width,n.height,n.pixelRatio);let W=t.waveField.serialize();a({type:"waveField",data:W.data},W.transfer),f();let I=await t.prepare({onProgress:(G,X)=>{B?.(G),a({type:"progress",label:G,fraction:X*.9})},log:B});if(l)return;let U=lc(QS,1);a({type:"voiceData",sampleRate:U.sampleRate,data:U.data},Object.values(U.data).map(G=>G.buffer)),k.gpuTiming&&(b=y(t.renderer.getContext())),s=!0,a({type:"progress",label:"",fraction:1}),a({type:"ready",ms:performance.now()-E,programs:I.programs,startup:I.startup}),m=performance.now(),v()}return function(E){switch(E.type){case"init":C(E).catch(k=>{console.error(k),a({type:"error",message:String(k&&k.stack||k)})});break;case"pose":r=E;break;case"size":n=E,t&&t.setSize(E.width,E.height,E.pixelRatio);break;case"running":{if(E.mode===o)break;o=E.mode,x(),v();break}case"time":p("time",E.t);break;case"step":if(!t)break;E.kind==="splash"&&t.ripples.step(E.x,E.z,E.dip),t.footprints.step(E);break;case"samplerAudit":a({type:"samplerAudit",id:E.id,result:t?t.samplerAudit():null});break;case"set":p(E.key,E.value);break;case"heavy":if(c=!!E.on,c)for(let k of h.splice(0))k();o==="warm"&&(x(),v());break;case"dispose":l=!0,x(),t?.dispose(),e();break;default:console.warn(`beach: unknown message ${E.type}`)}}}var YS,QS,ag=ve(async()=>{await eg();cc();YS=3,QS=48e3});var ng={};ia(ng,{SUN_TIME_RANGE:()=>ii,createBeachHost:()=>tE,sunAt:()=>Kh,workerSupported:()=>rg});import*as Ts from"./vendor/three-0.187.0/three.module.js";function Kh(a){let e=new Date(c0-a*6e4),t=ko(e,la.lat,la.lon);return{minutesBeforeSunset:a,date:e,label:JS.format(e),elevation:t.elevation,azimuth:t.azimuth}}function rg(){if(typeof Worker>"u"||typeof OffscreenCanvas>"u"||typeof HTMLCanvasElement>"u"||!HTMLCanvasElement.prototype.transferControlToOffscreen)return!1;let a=!1;try{let e=URL.createObjectURL(new Blob([""],{type:"text/javascript"}));new Worker(e,{get type(){return a=!0,"module"}}).terminate(),URL.revokeObjectURL(e)}catch{return!1}return a}function tE(a){let e=a.canvas,t=a.quality||"high",o=!!a.allowFly,s=!!a.allowRun,r=o?lr:tu,n={...a.options||{},...a.sandBase?{sandBase:String(a.sandBase)}:{}};n.canyon==null&&typeof location<"u"&&(n.canyon=new URLSearchParams(location.search).get("canyon")==="1");let i={width:a.width||e.clientWidth||innerWidth,height:a.height||e.clientHeight||innerHeight,pixelRatio:a.pixelRatio??Math.min(devicePixelRatio,t==="low"?1:1.5)},l={minutesBeforeSunset:n.minutesBeforeSunset??35,toneCurve:n.toneCurve||"Neutral",eyeAdaptation:n.eyeAdaptation??!0,compensation:n.ev??0,bloom:.35,antialias:n.antialias??!0,paused:!!n.paused,tideMode:"real",tideOffset:0,swellHeight:n.swellHeight??To,windSpeed:n.windSpeed??fo,seaTemp:n.seaTemp??wr,surfactant:n.surfactant??Tn,footprints:Bn.includes(n.footprints)?n.footprints:Tc},c="warm",h=a.heavyWorkAllowed??!0,d={t:n.time??0,at:$h(),paused:!!n.paused,exposure:n.exposure??.5,frameMs:0},u=null,f=!1,p=!1,m=null,g=null,x=null,v=null,w=null,S=new Set,b=new Set,y=[],C,R,E=new Promise((z,ce)=>{C=z,R=ce});E.catch(()=>{});let k=null,B=new Map,W=0;function I(z){switch(z.type){case"progress":for(let ce of S)ce({label:z.label,fraction:z.fraction});break;case"log":console.log(`beach: ${z.text}`);break;case"waveField":m=z.data,g=null;break;case"seaClock":v=z.clock,g?.setSeaClock(z.clock);break;case"voiceData":x={sampleRate:z.sampleRate,data:z.data};break;case"samplerAudit":B.get(z.id)?.(z.result),B.delete(z.id);break;case"ready":f=!0,k={mode:w.mode,ms:z.ms,programs:z.programs,startup:z.startup},C(k);break;case"frame":{d.t=z.t,d.at=z.at,d.paused=z.paused,d.exposure=z.exposure,d.frameMs=z.ms,re.surfaceAtCamera=z.water??null,re.state=z.view??null;for(let de of b)de(z);let ce=y;y=[];for(let de of ce)de(z);break}case"error":!f&&w.mode==="worker"?$(z.message):(console.error("beach:",z.message),f||R(new Error(z.message)));break;default:break}}function U(){let z=a.workerUrl||new URL("./beachWorker.js",import.meta.url),ce=new Worker(z,{type:"module",name:"beach"});ce.onmessage=ie=>I(ie.data),ce.onerror=ie=>{ie.preventDefault?.(),f?console.error("beach worker:",ie.message):$(ie.message||"worker failed to load")};let de=e.transferControlToOffscreen();w={mode:"worker",send:(ie,me)=>ce.postMessage(ie,me||[]),close:()=>ce.terminate()},w.send({type:"init",canvas:de,...i,quality:t,options:n},[de])}async function G(){let{createBeachRunner:z}=await ag().then(()=>tg);if(p)return;let ce=z({post:de=>I(de)});w={mode:"main",send:de=>ce(de),close:()=>{}},w.send({type:"init",canvas:e,...i,quality:t,options:n})}function X(){w.send({type:"heavy",on:h});for(let[z,ce]of Object.entries(l))w.send({type:"set",key:z,value:ce});u&&w.send(u),w.send({type:"running",mode:c})}function $(z){if(p||w?.mode==="main")return;console.warn(`beach: worker unavailable (${z}); running on the page's thread`),w?.close(),w={mode:"main",send:()=>{},close:()=>{}};let ce=e.cloneNode(!1);e.replaceWith(ce),e=ce,N(),G().then(X).catch(de=>R(de))}let V=new Ts.PerspectiveCamera(55,i.width/i.height,Ms,di),Q=null,K=null,le=!1,_="West, into the sun",H=a.headMotion??null;function F(z){let ce=be.getTime(),de=Z?D.footstep({...z,feet:l.footprints},ce):Vi(z.x,z.z,re.surfaceAtCamera,g,ce);w?.send({type:"step",...z,kind:de.kind,depth:de.depth,...de.kind==="splash"?{dip:mf(z,de.depth)}:{}})}function N(){let z=K;K=new bi(V,e,{allowFly:o,allowRun:s}),z&&(K.yaw=z.yaw,K.pitch=z.pitch,K.fly=z.fly,K.eye=z.eye,K.crouched=z.crouched,z.dispose()),K.headMotion=H,K.onStep=F,K.enabled=le}N(),K.apply(r[_]);function A(){let z=new Ts.Vector3(0,0,-1).applyQuaternion(V.quaternion);return{yaw:(Math.atan2(z.x,-z.z)*og%360+360)%360,pitch:Math.asin(Ts.MathUtils.clamp(z.y,-1,1))*og}}function P(){let{yaw:z,pitch:ce}=A();K.yaw=z,K.pitch=ce}function M(z=!1){V.updateMatrixWorld();let ce=V.position.toArray(),de=V.quaternion.toArray();!z&&u&&u.fov===V.fov&&u.aspect===Q&&ce.every((ie,me)=>ie===u.p[me])&&de.every((ie,me)=>ie===u.q[me])||(u={type:"pose",p:ce,q:de,fov:V.fov,aspect:Q},w?.send(u))}let T=()=>c0-l.minutesBeforeSunset*6e4;function L(z){return r[z]?(_=z,K.apply(P0(z,Ps(T()))||r[z]),Y.walked=!1,M(),!0):!1}let q=.4,Y={on:!1,walked:!1};function oe(z){let ce=P0(_,Ps(T()));if(!ce||ce.fly)return;let de=V.position,ie=1-Math.exp(-z/q),me=de.x+(ce.x-de.x)*ie,Re=de.z+(ce.z-de.z)*ie;Math.abs(me-de.x)+Math.abs(Re-de.z)<1e-5||(de.set(me,Fe(me,Re)+K.eye,Re),V.updateMatrixWorld())}let ee={enable(){le||(P(),K.keys.clear(),le=K.enabled=!0,fe())},disable(){le=K.enabled=!1,K.keys.clear(),document.pointerLockElement===e&&document.exitPointerLock(),fe()},lock(){le&&K.lock()},get enabled(){return le},get fly(){return K.fly},setFly(z){K.setFly(z)},applyPreset:L,get view(){return K}},D=null,Z=!1,O=.8,ae=null,re={surfaceAtCamera:null,state:null},se={start(z,ce){return Z?Promise.resolve():(ae??=(async()=>{await E,D||(g??=Fn.deserialize(m),j&&g.setClock(j.when,j.t),g.setTide(l.tideMode,l.tideOffset),g.setSwell(l.swellHeight),v&&g.setSeaClock(v),D=new ji(g,{...z?{context:z}:{},...ce?{destination:ce}:{},voiceData:x}),D.setWindSpeed?.(l.windSpeed),Sr(l.windSpeed),_n(l.seaTemp),Rn(l.surfactant)),await D.start(),Z=!0,se.setVolume(O),fe()})().finally(()=>{ae=null}),ae)},setVolume(z,ce=0){if(O=Math.max(0,z),!D||!D.master)return;D.volume=O;let de=D.master.gain,ie=D.ctx.currentTime;de.cancelScheduledValues(ie),de.setValueAtTime(de.value,ie),ce>0?de.linearRampToValueAtTime(O,ie+ce):de.setTargetAtTime(O,ie,.05)},async stop(){Z=!1,fe(),D&&await D.stop()},get volume(){return O},get started(){return Z},get surf(){return D}},j=null,te=(z,ce)=>{l[z]=ce,w?.send({type:"set",key:z,value:ce}),z==="minutesBeforeSunset"&&(j={when:c0-ce*6e4,t:be.getTime()},g?.setClock(j.when,j.t)),(z==="tideMode"||z==="tideOffset")&&g?.setTide(l.tideMode,l.tideOffset),z==="swellHeight"&&g?.setSwell(ce),z==="windSpeed"&&(D?.setWindSpeed?.(ce),Sr(ce)),z==="seaTemp"&&_n(ce),z==="surfactant"&&Rn(ce)},we=null,ne=-1/0,xe=new Set,pe=(z,ce,de)=>Math.min(de,Math.max(ce,Number(z))),Se={preset:{label:"View",type:"choice",options:()=>Object.keys(r),get:()=>_,set:z=>L(z)},minutesBeforeSunset:{label:"Time of day",type:"range",...ii,unit:"minutes before sunset",get:()=>l.minutesBeforeSunset,set:z=>te("minutesBeforeSunset",Math.round(pe(z,ii.min,ii.max)*10)/10)},eyeAdaptation:{label:"Eye adaptation",type:"toggle",get:()=>l.eyeAdaptation,set:z=>te("eyeAdaptation",!!z)},exposureComp:{label:"Exposure comp.",type:"range",min:-3,max:3,step:.1,unit:"EV",get:()=>l.compensation,set:z=>te("compensation",pe(z,-3,3))},toneCurve:{label:"Tone curve",type:"choice",options:()=>sg,get:()=>l.toneCurve,set:z=>sg.includes(z)&&te("toneCurve",z)},bloom:{label:"Bloom",type:"range",min:0,max:1.5,step:.01,get:()=>l.bloom,set:z=>te("bloom",pe(z,0,1.5))},antialias:{label:"Antialiasing",type:"toggle",get:()=>l.antialias,set:z=>te("antialias",!!z)},headMotion:{label:"Head motion",type:"toggle",get:()=>K.headMotion,set:z=>{H=!!z,K.headMotion=H}},footprints:{label:"Footprints",type:"choice",options:()=>Bn,get:()=>l.footprints,set:z=>Bn.includes(z)&&te("footprints",z)},volume:{label:"Volume",type:"range",min:0,max:1,step:.01,get:()=>O,set:z=>se.setVolume(pe(z,0,1),.1)},sound:{label:"Sound",type:"toggle",available:()=>!!we,get:()=>we?!!we.get():!1,set:z=>we?.set(!!z)},paused:{label:"Pause",type:"toggle",get:()=>l.paused,set:z=>te("paused",!!z)},tideMode:{label:"Tide",type:"choice",options:()=>["real","fixed"],get:()=>l.tideMode,set:z=>te("tideMode",z==="fixed"?"fixed":"real")},tideOffset:{label:"Tide offset",type:"range",min:-1.5,max:1.5,step:.05,unit:"m",get:()=>l.tideOffset,set:z=>te("tideOffset",pe(z,-1.5,1.5))},swellHeight:{label:"Swell",group:"Sea state",type:"range",...Vh,unit:"m",get:()=>l.swellHeight,set:z=>te("swellHeight",Math.round(pe(z,Vh.min,Vh.max)*100)/100)},windSpeed:{label:"Wind",group:"Sea state",type:"range",...qh,unit:"m/s",get:()=>l.windSpeed,set:z=>te("windSpeed",Math.round(pe(z,qh.min,qh.max)*10)/10)},seaTemp:{label:"Water temperature",group:"Sea state",type:"range",...gr,unit:"\xB0C",get:()=>l.seaTemp,set:z=>te("seaTemp",Math.round(pe(z,gr.min,gr.max)*10)/10)},surfactant:{label:"Surfactant",group:"Sea state",type:"range",...xr,unit:"mg/L Triton X-100 eq.",get:()=>l.surfactant,set:z=>te("surfactant",Math.round(pe(z,xr.min,xr.max)*100)/100)}},Ne=()=>Object.keys(Se).filter(z=>!Se[z].available||Se[z].available()),et=()=>Object.fromEntries(Ne().map(z=>[z,Se[z].get()])),ot=z=>{if(!z.length)return;let ce=et();for(let de of xe)de(ce,z)},mt={schema(){return Ne().map(z=>{let{get:ce,set:de,available:ie,options:me,...Re}=Se[z];return{id:z,...Re,...me?{options:me()}:{},value:ce()}})},get(z){return z===void 0?et():Se[z]?.get()},set(z,ce){let de=typeof z=="string"?{[z]:ce}:z||{},ie=[];for(let[me,Re]of Object.entries(de)){let ke=Se[me];if(!ke||ke.available&&!ke.available())continue;let Me=ke.get();ke.set(Re),ke.get()!==Me&&ie.push(me)}ot(ie)},onChange(z){return xe.add(z),()=>xe.delete(z)},bindSound(z){we=z,ot(["sound"])},notify(z=["sound"]){ot(z)}},lt=0,J=0;function fe(){let z=!p&&(le||Z)&&c==="full";z&&!lt&&(J=performance.now(),lt=requestAnimationFrame(ge)),!z&&lt&&(cancelAnimationFrame(lt),lt=0)}function ge(z){lt=requestAnimationFrame(ge);let ce=Math.min(.1,(z-J)/1e3);J=z,le&&(Y.on&&!Y.walked&&oe(ce),K.update(ce),K.moving&&(Y.walked=!0),M()),Z&&D.update(be.getTime(),V,re)}let be={ready:E,get canvas(){return e},get mode(){return w?.mode??null},get isReady(){return f},get info(){return k},onProgress(z){return S.add(z),()=>S.delete(z)},onFrame(z){return b.add(z),()=>b.delete(z)},whenRendered(){return new Promise(z=>y.push(z))},samplerAudit(){let z=++W;return new Promise(ce=>{B.set(z,ce),w?.send({type:"samplerAudit",id:z})})},setCamera({position:z,yaw:ce,pitch:de,fov:ie,aspect:me}={}){if(z&&V.position.copy(jh(z)),ce!=null||de!=null){let Re=A();V.lookAt(V.position.clone().add(wi(ce??Re.yaw,de??Re.pitch)))}ie&&(V.fov=ie,V.updateProjectionMatrix()),me!==void 0&&(Q=me),P(),M()},setCameraLookAt({position:z,target:ce,fov:de,aspect:ie}={}){z&&V.position.copy(jh(z)),ce&&V.lookAt(jh(ce)),de&&(V.fov=de,V.updateProjectionMatrix()),ie!==void 0&&(Q=ie),P(),M()},getCameraPose(){return{position:V.position.toArray(),...A(),fov:V.fov}},getCamera(){return Promise.resolve(be.getCameraPose())},camera:V,presets:Object.keys(r),applyPreset(z){L(z)&&ot(["preset"])},settings:mt,sunAt:Kh,sunTimeRange:ii,setRunning(z,{warm:ce=!0}={}){c=z?"full":ce?"warm":"off",w?.send({type:"running",mode:c}),fe()},get running(){return c},setHeavyWorkAllowed(z){h=!!z,w?.send({type:"heavy",on:h})},setSize(z,ce,de=i.pixelRatio){i={width:z,height:ce,pixelRatio:de},V.aspect=z/ce,V.updateProjectionMatrix(),w?.send({type:"size",...i})},setSceneTime(z){te("minutesBeforeSunset",(c0-z)/6e4);let ce=performance.now();ce-ne>200&&(ne=ce,ot(["minutesBeforeSunset"]))},getSceneTime:T,setFollowTide(z){Y.on=!!z,Y.walked=!1},get followingTide(){return Y.on&&!Y.walked},setTime(z){d.t=z,d.at=$h(),w?.send({type:"time",t:z})},getTime(){return d.paused||c!=="full"?d.t:d.t+Math.min(.25,($h()-d.at)/1e3)},get exposure(){return d.exposure},setExposure(z){d.exposure=z,w?.send({type:"set",key:"exposure",value:z})},controls:ee,audio:se,dispose(){p||(p=!0,fe(),w?.send({type:"dispose"}),setTimeout(()=>w?.close(),100),K.dispose(),se.stop(),R(new Error("disposed")))}};if(M(!0),a.mode?a.mode==="worker":rg())try{U(),X()}catch(z){$(z.message)}else G().then(X).catch(z=>R(z));return be}var Vh,qh,og,$h,jh,c0,sg,JS,eE,ii,ig=ve(()=>{Lt();nr();D0();_t();pi();_r();_i();Go();br();Mf();mc();Yi();Vh={min:1,max:4.6,step:.05},qh={min:0,max:15,step:.1},og=180/Math.PI,$h=()=>performance.timeOrigin+performance.now(),jh=a=>Array.isArray(a)?new Ts.Vector3().fromArray(a):new Ts.Vector3(a.x,a.y,a.z),c0=za.getTime()+35*6e4,sg=["AgX","ACES","Neutral"],JS=new Intl.DateTimeFormat("en-US",{timeZone:"America/Los_Angeles",hour:"numeric",minute:"2-digit"});eE=(()=>{let a=0,e=-90;for(let t=0;t<=600;t+=1){let o=Kh(t).elevation;o>e&&(e=o,a=t)}return a})(),ii={min:-1080,max:eE,step:1}});var es=a=>a<0?0:a>1?1:a,Xa=(a,e,t)=>a+(e-a)*t,nn=a=>(a=es(a),a*a*(3-2*a)),ln=a=>(a=es(a),a*a*a*(a*(a*6-15)+10)),dd=a=>.5-.5*Math.cos(Math.PI*es(a));function ud(){let a=new Set,e=0,t=performance.now(),o=null,s=null,r=[],n="boot";function i(l){let c=l-t;t=l,r.push([Math.round(c*10)/10,n,Math.round(l)]),r.length>2e4&&r.splice(0,5e3),o||(e+=Math.min(.1,c/1e3));for(let h of[...a])h(e);requestAnimationFrame(i)}return requestAnimationFrame(i),{get t(){return e},get held(){return!!o},frames:r,setLabel(l){n=l},onTick(l){return a.add(l),()=>a.delete(l)},holdAt(l,c){return new Promise(h=>{s={stage:l,k:c,resolve:h}})},release(){o=null},checkHold(l,c){if(s&&s.stage===l&&c>=s.k){let h=s;return s=null,o=h,h.resolve({stage:l,k:h.k}),h.k}return c},anim(l,c,h){return new Promise(d=>{let u=e,f=-1,p=this.onTick(m=>{if(o){f>=0&&h(f);return}let g=c>0?es((m-u)/c):1;g=this.checkHold(l,g),f=g,h(g),g>=1&&!o&&(p(),d())})})},wait(l){return this.anim("wait",l,()=>{})}}}var sr=Math.PI/180;function fd(a,e,t,o,s,r=s){let n=Xa(e.x,0,a),i=Xa(e.y,0,a),l=Xa(e.x+e.width,t,a),c=Xa(e.y+e.height,o,a),h=l-n,d=c-i,u=(n+l)/2,f=(i+c)/2,p=Xa(s,r,a),m=2*Math.atan(Math.tan(p*sr/2)*o/d)/sr;return{clip:{top:i,right:t-l,bottom:o-c,left:n},width:h,height:d,tx:u-t/2,ty:f-o/2,centre:{x:u,y:f},fov:m}}function cn(a,e){let t=a*sr,o=e*sr;return[Math.cos(o)*Math.sin(t),Math.sin(o),-Math.cos(o)*Math.cos(t)]}function hi(a){let e=Math.hypot(a[0],a[1],a[2])||1;return{yaw:(Math.atan2(a[0],-a[2])/sr%360+360)%360,pitch:Math.asin(a[1]/e)/sr}}function pd({position:a,target:e,fov:t}){let o=[e[0]-a[0],e[1]-a[1],e[2]-a[2]];return{position:[...a],...hi(o),fov:t}}function g0(a,e,t){let o=((e.yaw-a.yaw)%360+540)%360-180;return{position:a.position.map((s,r)=>Xa(s,e.position[r],t)),yaw:a.yaw+o*t,pitch:Xa(a.pitch,e.pitch,t),fov:Xa(a.fov,e.fov,t)}}function rr(a,e=100){let t=cn(a.yaw,a.pitch);return{position:a.position,target:a.position.map((o,s)=>o+t[s]*e),fov:a.fov}}var wg=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],hn=3,dn=4*hn,bg=(()=>{let a=document.createElement("canvas");a.width=a.height=dn;let e=a.getContext("2d"),t=[];for(let o=0;o<=16;o++){e.clearRect(0,0,dn,dn),e.fillStyle="#000";for(let s=0;s<16;s++)wg[s]>=o&&e.fillRect((s&3)*hn,(s>>2)*hn,hn,hn);t.push(`url(${a.toDataURL()})`)}return t})();function x0(a,e){let t=a.filter(Boolean).map(s=>{let r=s.getBoundingClientRect(),n=Math.max(r.left-e.x,0,e.x-r.right),i=Math.max(r.top-e.y,0,e.y-r.bottom);s.style.removeProperty("filter");let l=getComputedStyle(s).filter;return{el:s,dist:Math.hypot(n,i),shown:-1,baseFilter:l&&l!=="none"?l+" ":""}}),o=Math.max(1,...t.map(s=>s.dist));for(let s of t)s.delay=.4*s.dist/o;return{set(s){for(let r of t){let n=nn(es((s-r.delay)/.6)),i=Math.round(n*16),l=n<=0?-2:i*1e3+Math.round(n*100);if(l===r.shown)continue;r.shown=l;let c=r.el.style;if(n<=0){c.removeProperty("mask-image"),c.removeProperty("-webkit-mask-image"),c.removeProperty("filter"),c.removeProperty("visibility"),c.removeProperty("mask-size"),c.removeProperty("-webkit-mask-size"),c.removeProperty("mask-repeat"),c.removeProperty("-webkit-mask-repeat");continue}if(i>=16){c.visibility="hidden";continue}c.removeProperty("visibility"),c.maskImage=c.webkitMaskImage=bg[i],c.maskSize=c.webkitMaskSize=`${dn}px ${dn}px`,c.maskRepeat=c.webkitMaskRepeat="repeat",c.filter=`${r.baseFilter}blur(${(n*3).toFixed(2)}px)`}}}}nr();Lt();Lt();var bd=za,Cs=6e4,Rg=1440*Cs,S0=-480*Cs,yd=30,Ag=60,ks=a=>((a+S0)/Cs%1440+1440)%1440;function Sd(){if(bd)return bd.getTime();let a=new Date(Date.now()+S0);return Date.UTC(a.getUTCFullYear(),a.getUTCMonth(),a.getUTCDate(),16,21)-S0}function Ed({now:a=null}={}){let e=Date.now(),t=null;if(a&&/^\d{1,2}:\d{2}$/.test(a)){let[d,u]=a.split(":").map(Number);t=d*60+u}let o=()=>{if(t!=null)return(t+(Date.now()-e)/Cs)%1440;let d=new Date;return d.getHours()*60+d.getMinutes()+d.getSeconds()/60+d.getMilliseconds()/Cs},s="fixed",r=Sd(),n=0,i=null,l=(d,u)=>d+((u-ks(d))%1440+1440)%1440*Cs,c=(d,u)=>{let f=((u-ks(d))%1440+1440)%1440;return f>720&&(f-=1440),d+f*Cs},h=d=>{s="running",r=d,n=d-Date.now(),i=null};return{tick(){if(s==="lapse"){let d=Math.min(1,(performance.now()-i.t0)/(i.seconds*1e3)),u=i.to+(Date.now()-i.wall0);r=i.from+(u-i.from)*dd(d),d>=1&&h(u)}else s==="running"&&(r=Date.now()+n);return r},get ms(){return r},get mode(){return s},get live(){if(s!=="running")return!1;let d=Math.abs(ks(r)-o());return Math.min(d,1440-d)<.5},visitorMinute:o,reset(){s="fixed",r=Sd(),i=null},startLapse(){let d=r,u=l(d,o()),f=(u-d)/Rg;if(f*1440<1)return h(u),0;let p=yd+(Ag-yd)*f;return s="lapse",i={from:d,to:u,seconds:p,t0:performance.now(),wall0:Date.now()},p},jumpTo(d){h(c(r,d))},now(){h(c(r,o()))}}}var Td=a=>ko(new Date(a),la.lat,la.lon).elevation;function Mg(a){let e=a-ks(a)*6e4,t=s=>Td(e+s*6e4)>0,o=(s,r)=>{for(let n=0;n<20;n++){let i=.5*(s+r);t(i)===t(s)?s=i:r=i}return .5*(s+r)};return{rise:o(0,720),set:o(720,1439)}}var E0={"West, into the sun":"WEST","North along the crescent":"NORTH","South to the headland":"SOUTH","Behind: hills and rays":"BEHIND","Overhead rays":"RAYS","At the waterline":"SHORE"},T0=["Neutral","AgX","ACES"],Cg=a=>{let e=Math.floor(a/60)%24,t=Math.floor(a%60);return{h12:(e+11)%12+1,mm:String(t).padStart(2,"0"),ampm:e<12?"AM":"PM"}},kg=a=>`${Math.floor(a/60)}:${String(Math.floor(a%60)).padStart(2,"0")}`;function da(a,e={},t=""){let o=document.createElement(a);for(let[s,r]of Object.entries(e))o.setAttribute(s,r);return t&&(o.innerHTML=t),o}var Lg={off:{short:"OFF",long:"off"},boots:{short:"BOOTS",long:"boots"},bare:{short:"BARE",long:"bare feet"},robot:{short:"ROBOT",long:"robot feet"},gull:{short:"GULL",long:"a gull's feet"}},_0=(a,e={},t="k")=>da("button",{type:"button",class:t,...e},`<span class="k-top">${a}</span>`);function _d({settings:a,presets:e=Object.keys(E0),sound:t,clock:o,onOpenChange:s}){let r=da("aside",{class:"drawer",id:"ch3-drawer","aria-label":"Scene controls","aria-hidden":"true"});r.inert=!0;let n=da("div",{class:"plate"});n.innerHTML=`
    <div class="plate-word" aria-hidden="true">BIG SUR</div>
    <div class="dial" role="slider" tabindex="0" aria-label="Time of day" aria-valuemin="0" aria-valuemax="1439">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <radialGradient id="dsun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff7dc"/><stop offset=".55" stop-color="#ffd27a"/><stop offset="1" stop-color="#e98f2a"/></radialGradient>
        </defs>
        <circle class="dial-track" cx="100" cy="100" r="82"/>
        <path class="dial-night" d=""/>
        <g class="dial-ticks"></g>
        <line class="dial-horizon" x1="0" y1="0" x2="0" y2="0"/>
        <line class="dial-hand" x1="100" y1="100" x2="100" y2="18"/>
        <circle class="dial-pin" cx="100" cy="100" r="3.5"/>
        <g class="dial-sun"><circle r="12" class="dial-glow"/><circle r="7.5" fill="url(#dsun)"/></g>
      </svg>
    </div>
    <div class="plate-time" aria-hidden="true"><span class="t-num"></span><span class="t-ampm"></span></div>
    <div class="plate-sub" aria-hidden="true"></div>
    <button type="button" class="k k-now" aria-label="Back to your time of day, in real time" aria-pressed="false"><span class="k-top">NOW</span></button>`;let i=n.querySelector(".dial"),l=n.querySelector(".dial-sun"),c=n.querySelector(".dial-hand"),h=n.querySelector(".dial-night"),d=n.querySelector(".dial-horizon"),u=n.querySelector(".dial-ticks"),f=n.querySelector(".k-now"),p=n.querySelector(".t-num"),m=n.querySelector(".t-ampm"),g=n.querySelector(".plate-sub"),x=100,v=100,w=82,S=O=>(O-720)/1440*2*Math.PI,b=(O,ae=w)=>[x+ae*Math.sin(S(O)),v-ae*Math.cos(S(O))];for(let O=0;O<24;O++){let ae=O%6===0,[re,se]=b(O*60,w-(ae?9:5)),[j,te]=b(O*60,w+1);if(u.insertAdjacentHTML("beforeend",`<line class="${ae?"major":""}" x1="${re.toFixed(1)}" y1="${se.toFixed(1)}" x2="${j.toFixed(1)}" y2="${te.toFixed(1)}"/>`),ae){let[we,ne]=b(O*60,w-20);u.insertAdjacentHTML("beforeend",`<text x="${we.toFixed(1)}" y="${(ne+3.5).toFixed(1)}">${(O+11)%12+1}</text>`)}}let y=null;function C(O){let ae=Math.floor((O-288e5)/864e5);if(ae===y)return;y=ae;let{rise:re,set:se}=Mg(O),[j,te]=b(se),[we,ne]=b(re),xe=(re+1440-se)%1440>720?1:0;h.setAttribute("d",`M ${j.toFixed(2)} ${te.toFixed(2)} A ${w} ${w} 0 ${xe} 1 ${we.toFixed(2)} ${ne.toFixed(2)} Z`),d.setAttribute("x1",j.toFixed(2)),d.setAttribute("y1",te.toFixed(2)),d.setAttribute("x2",we.toFixed(2)),d.setAttribute("y2",ne.toFixed(2))}function R(){let O=o.ms,ae=ks(O);C(O);let[re,se]=b(ae);l.setAttribute("transform",`translate(${re.toFixed(2)} ${se.toFixed(2)})`);let[j,te]=b(ae,w-14);c.setAttribute("x2",j.toFixed(2)),c.setAttribute("y2",te.toFixed(2));let we=Td(O);l.classList.toggle("below",we<0);let ne=Cg(ae);p.textContent=`${ne.h12}:${ne.mm}`,m.textContent=ne.ampm;let xe;if(o.mode==="lapse")xe="TIME-LAPSE";else if(o.live)xe="LIVE";else if(o.mode==="fixed")xe="AS IT WAS";else{let pe=ae-o.visitorMinute();pe=(pe%1440+1440)%1440,pe>720&&(pe-=1440),xe=`${pe>=0?"+":"\u2212"}${kg(Math.abs(pe))}`}g.textContent=`SUN ${we.toFixed(1)}\xB0 \xB7 ${xe}`,f.setAttribute("aria-pressed",String(o.live)),i.setAttribute("aria-valuenow",String(Math.floor(ae))),i.setAttribute("aria-valuetext",`${ne.h12}:${ne.mm} ${ne.ampm}, sun ${we.toFixed(0)} degrees ${we>=0?"up":"below the horizon"}${o.live?", your time":""}`)}let E=O=>{o.jumpTo((O%1440+1440)%1440),R()},k=O=>{let ae=i.getBoundingClientRect(),re=(O.clientX-ae.left)/ae.width*200-x,se=v-(O.clientY-ae.top)/ae.height*200;return 720+Math.atan2(re,se)/(2*Math.PI)*1440};i.addEventListener("pointerdown",O=>{i.setPointerCapture(O.pointerId),i.classList.add("drag"),E(k(O))}),i.addEventListener("pointermove",O=>{i.hasPointerCapture(O.pointerId)&&E(k(O))}),i.addEventListener("pointerup",()=>i.classList.remove("drag")),i.addEventListener("keydown",O=>{let ae={ArrowRight:15,ArrowUp:15,ArrowLeft:-15,ArrowDown:-15,PageUp:60,PageDown:-60}[O.key];ae?(E(ks(o.ms)+ae),O.preventDefault()):O.key==="Home"&&(o.now(),R(),O.preventDefault())}),f.addEventListener("click",()=>{o.now(),R()});let B=da("div",{class:"panel views",role:"group","aria-label":"View"});B.append(da("div",{class:"panel-label","aria-hidden":"true"},"VIEW"));let W=da("div",{class:"view-grid"});B.append(W);let I=new Map;for(let O of e.filter(ae=>E0[ae])){let ae=_0(E0[O]||O.toUpperCase(),{"aria-label":O,"aria-pressed":"false",title:O});ae.addEventListener("click",()=>a.set({preset:O})),I.set(O,ae),W.append(ae)}let U=da("div",{class:"panel slots"}),G=da("div",{class:"panel sea",role:"group","aria-label":"Sea state"});G.append(da("div",{class:"panel-label","aria-hidden":"true"},"SEA STATE"));let X=da("div",{class:"sea-slots"});G.append(X);let $=(O,ae,re,se,j,te,we=U)=>{let ne=`slot-${O}`,xe=da("div",{class:"slot"});xe.innerHTML=`<label for="${ne}">${ae}</label><input id="${ne}" type="range" min="${re}" max="${se}" step="${j}"><output for="${ne}"></output>`;let pe=xe.querySelector("input"),Se=xe.querySelector("output");return pe.addEventListener("input",()=>{Se.textContent=te(Number(pe.value)),a.set({[O]:Number(pe.value)})}),we.append(xe),{set(Ne){pe.value=String(Ne),Se.textContent=te(Ne)}}},V={exposureComp:$("exposureComp","EXPOSURE",-3,3,.1,O=>`${O>0?"+":O<0?"\u2212":""}${Math.abs(O).toFixed(1)} EV`),bloom:$("bloom","BLOOM",0,1.5,.01,O=>O.toFixed(2)),volume:$("volume","VOLUME",0,1,.01,O=>`${Math.round(O*100)}`),swellHeight:$("swellHeight","SWELL",1,4.6,.01,O=>`${O.toFixed(2)} M`,X),windSpeed:$("windSpeed","WIND",0,15,.1,O=>`${O.toFixed(0)} M/S`,X)},Q=da("div",{class:"walk-keys"}),K=_0("HEAD MOTION",{class:"k k-head","aria-label":"Head motion while walking","aria-pressed":"false"});K.addEventListener("click",()=>a.set({headMotion:!a.get().headMotion})),a.get().headMotion!=null&&Q.append(K);let le=a.schema?.().find(O=>O.id==="footprints")?.options??[],_=_0("FEET <em></em>",{class:"k k-head k-feet","aria-label":"Footprints",title:"The prints you leave in the sand"});_.addEventListener("click",()=>{let O=a.get().footprints;a.set({footprints:le[(le.indexOf(O)+1)%le.length]})}),le.length&&Q.append(_),Q.childElementCount&&U.append(Q);let H=da("div",{class:"console-col",role:"group","aria-label":"Switches"}),F=(O,ae,re,se,j)=>{let te=da("button",{type:"button",class:`ck ${O}`,"aria-label":se},`<span class="k-top"><b>${ae}</b><small></small></span>`);return te.querySelector("small").textContent=re,te.addEventListener("click",j),H.append(te),{b:te,sub:we=>{te.querySelector("small").textContent=we}}},N=F("ck-reset","PAUSE","RUNNING","Pause the waves",()=>a.set({paused:!a.get().paused})),A=F("ck-option","OPTION","NEUTRAL","Tone curve",()=>{let O=a.get().toneCurve;a.set({toneCurve:T0[(T0.indexOf(O)+1)%T0.length]})}),P=F("ck-select","SELECT","EYE ON","Eye adaptation",()=>a.set({eyeAdaptation:!a.get().eyeAdaptation})),M=F("ck-start","START","SOUND OFF","Sound",()=>t.set(!t.get())),T=da("div",{class:"lower"});T.append(U,H);let L=da("div",{class:"case"});L.append(n,B,T,G),r.append(L),document.body.append(r),r.addEventListener("keydown",O=>{O.stopPropagation(),O.key==="Escape"&&Z.close()}),r.addEventListener("keyup",O=>O.stopPropagation());function q(O){if(O){for(let ae of Object.keys(V))O[ae]!=null&&document.activeElement?.id!==`slot-${ae}`&&V[ae].set(O[ae]);for(let[ae,re]of I)re.setAttribute("aria-pressed",String(O.preset===ae));if(N.b.setAttribute("aria-pressed",String(!!O.paused)),N.sub(O.paused?"PAUSED":"RUNNING"),A.sub(String(O.toneCurve||"Neutral").toUpperCase()),P.b.setAttribute("aria-pressed",String(!!O.eyeAdaptation)),P.sub(O.eyeAdaptation?"EYE ON":"EYE OFF"),K.setAttribute("aria-pressed",String(!!O.headMotion)),O.footprints){let ae=Lg[O.footprints]??O.footprints;_.querySelector("em").textContent=ae.short,_.setAttribute("aria-label",`Footprints: ${ae.long}`)}}}function Y(){let O=t.get();M.b.setAttribute("aria-pressed",String(O)),M.sub(O?"SOUND ON":"SOUND OFF")}a.onChange?.(q),R();let oe=0,ee=()=>{R(),oe=requestAnimationFrame(ee)},D=!1,Z={get isOpen(){return D},setOpen(O){D=O,r.classList.toggle("open",O),r.inert=!O,r.setAttribute("aria-hidden",String(!O)),O?(q(a.get()),Y(),oe||ee()):oe&&(cancelAnimationFrame(oe),oe=0),s?.(O)},close(){Z.setOpen(!1)},syncSound:Y,root:r};return Z}function Rd({settings:a,presets:e,sound:t,clock:o,onReturn:s,onFrame:r,frameNote:n,frameLabel:i="1024 \xD7 768"}){let l=document.createElement("div");l.className="ch3",l.innerHTML=`
    <button type="button" class="k ch3-reveal" aria-expanded="false" aria-controls="ch3-drawer" title="Scene controls"><span class="k-top">CONTROLS</span></button>
    <p class="ch3-hint" aria-hidden="true">Click the view to look around \xB7 WASD to walk \xB7 C to crouch \xB7 Esc frees the mouse</p>
    <button type="button" class="k ch3-space" aria-label="Return to chapter one, as it was"><span class="k-top">AS IT WAS</span></button>
    <div class="ch3-slow" role="status">
      <p></p>
      <div class="ch3-slow-keys">
        <button type="button" class="k ch3-slow-yes"><span class="k-top"></span></button>
        <button type="button" class="k ch3-slow-no"><span class="k-top">LEAVE IT</span></button>
      </div>
    </div>
    <button type="button" class="k ch3-frame" aria-pressed="false" title="Draw the beach in a smaller frame, or in the whole window"><span class="k-top"></span></button>`,document.body.appendChild(l);let c=l.querySelector(".ch3-reveal"),h=l.querySelector(".ch3-space"),d=l.querySelector(".ch3-hint"),u=null,f=l.querySelector(".ch3-slow"),p=l.querySelector(".ch3-frame");f.querySelector("p").textContent=n||"",f.querySelector(".ch3-slow-yes .k-top").textContent=i;let m=v=>{p.setAttribute("aria-pressed",String(v)),p.querySelector(".k-top").textContent=v?"FULL WINDOW":i};m(!1);let g=v=>w=>{w.stopPropagation(),f.classList.remove("on"),p.classList.add("on"),r?.(v)};f.querySelector(".ch3-slow-yes").addEventListener("click",g(!0)),f.querySelector(".ch3-slow-no").addEventListener("click",g(!1)),p.addEventListener("click",v=>{v.stopPropagation(),r?.(p.getAttribute("aria-pressed")!=="true")});let x=_d({settings:a,presets:e,sound:t,clock:o,onOpenChange:v=>{c.setAttribute("aria-expanded",String(v)),c.classList.toggle("latched",v),v&&d.classList.remove("on")}});return c.addEventListener("click",v=>{v.stopPropagation(),x.setOpen(!x.isOpen)}),h.addEventListener("click",v=>{v.stopPropagation(),!h.disabled&&(h.disabled=!0,s())}),{show(){l.classList.add("on"),h.disabled=!1,d.classList.add("on"),clearTimeout(u),u=setTimeout(()=>d.classList.remove("on"),7e3)},hide(){l.classList.remove("on"),d.classList.remove("on"),f.classList.remove("on"),x.close()},dismissHint(){d.classList.remove("on")},offerFrame(){d.classList.remove("on"),f.classList.add("on")},setFramed:m,syncSound(){x.syncSound()},drawer:x,elements:{root:l,reveal:c,space:h,hint:d,slow:f,frameKey:p}}}var Ad=[[50,57,61,64,66],[47,54,57,62,64],[43,50,54,59,61],[45,52,59,62,66],[50,57,62,64,69],[40,47,54,57,62],[43,50,57,59,66],[45,52,57,61,64]],Fg=10,Pg=4.5,Md=3,Dg=.35,zg=.8,Cd=a=>440*Math.pow(2,(a-69)/12);function Hg(a,e,t){let o=Math.round(a.sampleRate*e),s=a.createBuffer(2,o,a.sampleRate);for(let r=0;r<2;r++){let n=s.getChannelData(r),i=0;for(let l=0;l<o;l++){let c=l/o,h=.25+.7*c;i=i*h+(Math.random()*2-1)*(1-h),n[l]=i*Math.pow(1-c,t)*2.2}}return s}function kd(a,e=a.destination){let t=a.createGain();t.gain.value=0,t.connect(e);let o=a.createBiquadFilter();o.type="lowpass",o.frequency.value=900,o.Q.value=.9;let s=a.createOscillator(),r=a.createOscillator(),n=a.createGain(),i=a.createGain();s.frequency.value=.031,r.frequency.value=.0127,n.gain.value=420,i.gain.value=260,s.connect(n).connect(o.frequency),r.connect(i).connect(o.frequency),s.start(),r.start();let l=a.createWaveShaper(),c=new Float32Array(1024);for(let I=0;I<1024;I++){let U=I/511.5-1;c[I]=Math.tanh(1.6*U)/Math.tanh(1.6)}l.curve=c;let h=a.createGain();h.gain.value=.5,h.connect(l).connect(o);let d=a.createGain();d.gain.value=.55;let u=a.createConvolver();u.buffer=Hg(a,7,2.6);let f=a.createGain();f.gain.value=.75;let p=a.createDelay(2),m=a.createDelay(2);p.delayTime.value=.62,m.delayTime.value=.93;let g=a.createGain();g.gain.value=.42;let x=a.createBiquadFilter();x.type="lowpass",x.frequency.value=1800;let v=a.createChannelMerger(2),w=a.createGain();w.gain.value=.22,o.connect(d).connect(t),o.connect(u).connect(f).connect(t),o.connect(w).connect(p),p.connect(m).connect(x).connect(g).connect(p),p.connect(v,0,0),m.connect(v,0,1),v.connect(t);let S=[],b=null,y=0,C=!1,R=0;function E(I,U){S=I.map((G,X)=>{let $=Cd(G),V=a.createGain(),Q=a.createStereoPanner();Q.pan.value=(X/(I.length-1)-.5)*1.1;let K=.1*(1-X*.09);V.gain.setValueAtTime(0,U),V.gain.linearRampToValueAtTime(K,U+Pg),V.connect(Q).connect(h);let le=a.createOscillator(),_=a.createGain();le.frequency.value=.15+Math.random()*.2,_.gain.value=3+Math.random()*3,le.connect(_);let F=[["sawtooth",1,-9,.5],["sawtooth",1,8,.5],["triangle",.5,0,.9]].map(([N,A,P,M])=>{let T=a.createOscillator();T.type=N,T.frequency.setValueAtTime($*A,U),T.detune.value=P+(Math.random()-.5)*4,_.connect(T.detune);let L=a.createGain();return L.gain.value=M,T.connect(L).connect(V),{o:T,ratio:A}});for(let N of[le,...F.map(A=>A.o)])N.start(U);return{g:V,vib:le,tones:F,level:K,f:$}})}function k(I,U){S.forEach((G,X)=>{let $=Cd(I[X]);if($===G.f)return;let V=U+X*Dg,Q=V+Md;for(let{o:K,ratio:le}of G.tones)K.frequency.setValueAtTime(G.f*le,V),K.frequency.exponentialRampToValueAtTime($*le,Q);G.g.gain.setValueAtTime(G.level,V),G.g.gain.linearRampToValueAtTime(G.level*zg,V+Md*.5),G.g.gain.linearRampToValueAtTime(G.level,Q+1.5),G.f=$})}function B(){for(let I of S){for(let U of[I.vib,...I.tones.map(G=>G.o)])try{U.stop()}catch{}I.g.disconnect()}S=[]}function W(){if(!C)return;let I=Ad[y%Ad.length],U=a.currentTime+.05;S.length?k(I,U):E(I,U),y++,b=setTimeout(W,Fg*1e3)}return{output:t,get playing(){return C},start(I=.9,U=6){let G=a.currentTime;t.gain.cancelScheduledValues(G),t.gain.setValueAtTime(t.gain.value,G),t.gain.linearRampToValueAtTime(I,G+U),R++,C||(C=!0,W())},stop(I=6){let U=a.currentTime;t.gain.cancelScheduledValues(U),t.gain.setValueAtTime(t.gain.value,U),t.gain.linearRampToValueAtTime(0,U+I),C=!1,clearTimeout(b);let G=++R;setTimeout(()=>{G===R&&B()},I*1e3+100)}}}var R0=Math.PI/180,Ng=cn(240,5);function Ld(a,e,t,o,s=0){let r=o.position,n=[o.target[0]-r[0],o.target[1]-r[1],o.target[2]-r[2]],i=Math.hypot(...n);n.forEach((w,S)=>{n[S]=w/i});let l=[-n[2],0,n[0]],c=Math.hypot(...l);l.forEach((w,S)=>{l[S]=w/c});let h=[l[1]*n[2]-l[2]*n[1],l[2]*n[0]-l[0]*n[2],l[0]*n[1]-l[1]*n[0]],d=Math.tan(o.fov*R0/2),u=e/t,f=w=>{let S=w[0]*n[0]+w[1]*n[1]+w[2]*n[2];if(S<=0)return null;let b=(w[0]*l[0]+w[1]*l[1]+w[2]*l[2])/S,y=(w[0]*h[0]+w[1]*h[1]+w[2]*h[2])/S;return[e/2+b/(d*u)*e/2,t/2-y/d*t/2]},{pitch:p}=hi(n),m=t/2+Math.tan(p*R0)/d*t/2,g=a.createLinearGradient(0,0,0,Math.max(1,m));g.addColorStop(0,s?"#1b2a55":"#2c4f86"),g.addColorStop(1,"#f0b679"),a.fillStyle=g,a.fillRect(0,0,e,t);let x=a.createLinearGradient(0,m,0,t);x.addColorStop(0,"#9a7a5c"),x.addColorStop(.5,"#25384d"),x.addColorStop(1,"#c9a77a"),a.fillStyle=x,a.fillRect(0,m,e,t-m);let v=f(Ng);if(v){let w=Math.max(3,.5*R0/d*t/2*2),S=a.createRadialGradient(v[0],v[1],0,v[0],v[1],w*12);S.addColorStop(0,"#fff6dc"),S.addColorStop(.08,"#ffd89a"),S.addColorStop(1,"#ffd89a00"),a.fillStyle=S,a.fillRect(v[0]-w*12,v[1]-w*12,w*24,w*24)}a.fillStyle="#2a1d10";for(let w=-40;w<=60;w+=10)for(let S=-60;S<=60;S+=10){let b=f([w-r[0],0-r[1],S-r[2]]),y=f([w-r[0],2-r[1],S-r[2]]);b&&y&&w>5&&a.fillRect(b[0]-1.5,y[1],3,b[1]-y[1])}}function Fd({container:a,speed:e=1}){a.innerHTML=`
    <div class="mock-page">
      <header class="mi-chrome"><p class="mi-eyebrow">Atari 400/800 \xB7 BASIC type-in (mock)</p><h1>Seagull Over Ocean</h1></header>
      <div class="mi-grid">
        <div class="mi-stage">
          <div class="mi-tube"><canvas class="mi-gl" width="640" height="480"></canvas></div>
          <div class="mi-console mi-chrome"><span class="mi-seg"><button type="button" data-v="ran" aria-pressed="true">As it ran</button><button type="button" data-v="imagined" aria-pressed="false">As imagined</button></span></div>
        </div>
        <pre class="mi-listing mi-chrome">10 DIM BIRD$(4)
20 BIRD$="\u2572\u2571\u2500\u2500"
30 FLAG=1:ROW=10:COL=10
40 GRAPHICS 1
\u2026</pre>
      </div>
    </div>`;let t=a.querySelector(".mi-gl"),o=a.querySelector(".mi-tube"),s=t.getContext("2d"),r=[],n=[],i="ran",l="ran",c=0,h=!0,d=0,u=performance.now(),f=v=>{if(v!==l){l=v;for(let w of n)w(v)}},p=a.querySelectorAll(".mi-seg button"),m=v=>{i=v,p.forEach(w=>w.setAttribute("aria-pressed",String(w.dataset.v===v)))};p.forEach(v=>v.addEventListener("click",()=>{if(v.dataset.v!==i){m(v.dataset.v);for(let w of r)w(i)}}));let g=()=>{let v=238+3*Math.sin(d*.023),w=2,S=[12,3.4,4],b=cn(v,w);return{position:S,target:S.map((y,C)=>y+b[C]*100),fov:50}};function x(v){let w=Math.min(.1,(v-u)/1e3)*e;u=v,h&&(d+=w,i==="imagined"?c=Math.min(2,c+w/8):c=Math.max(0,c-w/3),f(i==="imagined"?c<1?"morphing":c<2?"frameFading":"settled":c>0?"morphing":"ran"),document.documentElement.classList.toggle("mock-dream",c>1),c>0?(Ld(s,t.width,t.height,g(),1),s.fillStyle=`rgba(0,0,0,${(1-Math.min(1,c)).toFixed(3)})`,s.fillRect(0,0,t.width,t.height)):(s.fillStyle="#000",s.fillRect(0,0,t.width,t.height),s.fillStyle="#d9a23d",s.font="28px monospace",s.fillText("READY",40,60),s.fillText("   the ocean",40,380))),requestAnimationFrame(x)}return requestAnimationFrame(x),{get view(){return i},setView(v){v!==i&&m(v)},onViewChange(v){r.push(v)},onPhase(v){n.push(v)},monitorRect(){let v=o.getBoundingClientRect();return{x:v.left,y:v.top,width:v.width,height:v.height}},glCanvas:t,cameraPose(){let v=g();return{position:v.position,target:v.target,fov:50,aspect:4/3,beach:v}},stop(){h=!1},resume(){h=!0,u=performance.now()},soundGain:null,chromeElements(){return[...a.querySelectorAll(".mi-chrome")]}}}function Pd({canvas:a}){let e=a.getContext("2d"),t={position:[26,4.2,0],target:[0,4,-40],fov:55},o=!1,s=1,r=1,n=0,i=[],l=[],c=0,h=new Promise(m=>{let g=()=>{c=Math.min(1,c+.25);for(let x of l)x(c,"mock");c>=1?m():setTimeout(g,500)};setTimeout(g,500)}),d=()=>{Ld(e,s,r,t),n++;let m=i;i=[],m.forEach(g=>g())};(function m(){o&&d(),requestAnimationFrame(m)})();let u=!1,f=[],p={minutesBeforeSunset:35,exposureComp:0,eyeAdaptation:!0,toneCurve:"Neutral",bloom:.35,volume:.8,paused:!1,fly:!1,headMotion:!0,footprints:"bare",preset:"West, into the sun"};return{ready:h,onProgress(m){l.push(m)},setCamera({position:m,yaw:g,pitch:x,fov:v}){let w=cn(g,x);t={position:m,target:m.map((S,b)=>S+w[b]*100),fov:v}},setCameraLookAt(m){t={...m}},setSceneTime(m){p.minutesBeforeSunset=(Date.UTC(2026,11,22,0,56)-m)/6e4},setFollowTide(){},async getCamera(){return{position:t.position,...hi(t.target.map((m,g)=>m-t.position[g])),fov:t.fov}},setRunning(m){o=m},setSize(m,g,x=1){s=a.width=Math.round(m*x),r=a.height=Math.round(g*x)},setTime(){},getTime(){return 0},whenRendered(){return new Promise(m=>i.push(m))},controls:{enable(){u=!0},disable(){u=!1},get enabled(){return u}},audio:{async start(){},setVolume(){}},presets:["West, into the sun","North along the crescent","South to the headland","Behind: hills and rays","Overhead rays","At the waterline","Aerial: the wave field"],settings:{get(){return{...p}},schema(){return[{id:"footprints",type:"choice",options:["off","boots","bare","robot","gull"],value:p.footprints}]},set(m){Object.assign(p,m);for(let g of f)g({...p})},onChange(m){f.push(m)}},dispose(){}}}D0();_t();var rn=new URLSearchParams(location.search),Qh=(a,e)=>rn.has(a)&&rn.get(a)!==""?Number(rn.get(a)):e,cg=Math.max(.01,Qh("speed",1)),hg=rn.get("mock")||"",aE=rn.get("now"),dg=rn.get("quality")||"high",Xh=Math.min(devicePixelRatio||1,Qh("dpr",dg==="low"?1:1.5)),oE=.8,va={rescale:1.6,wait:60/cg,full:.8,warm:.5,crossfade:2.5,open:4.5,ease:7,easeBack:4.5,close:4,fadeOut:2,unwind:1.5},h0={base:2/3,hold:.97},on={wait:"Going down to the water",staying:"Staying a while",full:"As it is",unwind:"Fading",back:"As imagined now"},Yh={stay:"Stay longer",go:"Go on down"},Aa={fps:Qh("slowfps",24),window:4,checks:3,settle:6,w:1024,h:768,margin:16},sE="This coast is a lot for this machine to draw. The Atari had its limits, and for now so do we. The future has fewer.",tr=lr["West, into the sun"],lg=document.getElementById("intro"),Pa=document.getElementById("beach-layer"),d0=document.getElementById("wait");async function rE(){if(!/intro|all/.test(hg))try{return(await Promise.resolve().then(()=>(Su(),yu))).createIntro}catch(a){console.warn("intro: using the mock",a)}return Fd}async function nE(){if(!/beach|all/.test(hg))try{return(await Promise.resolve().then(()=>(ig(),ng))).createBeachHost}catch(a){console.warn("beach host: using the mock",a)}return Pd}var jt=ud(),Kt="boot",ug=[],fg=null;function sn(a){Kt=a,fg?.(a),jt.setLabel(a),document.documentElement.dataset.chapter=a;for(let e of ug.splice(0))e(a)}var iE=a=>new Promise(e=>{let t=()=>Kt===a?e():ug.push(t);t()});async function lE(){let[a,e]=await Promise.all([rE(),nE()]),t=a({container:lg,morphSpeed:cg,externalSound:!0}),o=e({canvas:document.getElementById("beach"),quality:dg,pixelRatio:Xh}),s=()=>o.canvas||document.getElementById("beach");fg=D=>o.setHeavyWorkAllowed?.(D==="ran"||D==="settled"),sn("ran");let r=!1,n=0,i=!1,l=()=>{let D=Math.floor(Math.min(Aa.w,innerWidth-2*Aa.margin,(innerHeight-2*Aa.margin)*Aa.w/Aa.h));return[D,Math.round(D*Aa.h/Aa.w)]},c=()=>{if(!i){o.setSize(innerWidth,innerHeight,Xh);return}let[D,Z]=l();Pa.style.setProperty("--fw",D+"px"),Pa.style.setProperty("--fh",Z+"px"),o.setSize(D,Z,Xh)};addEventListener("resize",c),c(),o.setRunning(!1),o.onProgress?.(D=>{n=typeof D=="number"?D:D.fraction,d0.style.setProperty("--p",String(n))});let h=[];o.onFrame?.(D=>{h.push([D.at,D.ms,Kt]),h.length>2e4&&h.splice(0,5e3)}),o.ready.then(()=>{r=!0,d0.classList.remove("on")},D=>{console.error("beach failed to build",D),window.__error=String(D)});let d=()=>o.whenRendered?o.whenRendered():o.onFrame?new Promise(D=>{let Z=o.onFrame(()=>{Z(),D()})}):Promise.resolve(),u=async()=>o.getCamera?o.getCamera():o.getCameraPose?.(),f={ctx:null,master:null,surfBus:null,pads:null,on:!1,surfStarted:!1,surfLevel:0},p=(D,Z)=>{f.surfLevel=D,f.surfBus&&m(f.surfBus.gain,D,Z)},m=(D,Z,O)=>{let ae=f.ctx.currentTime;D.cancelScheduledValues(ae),D.setValueAtTime(D.value,ae),D.linearRampToValueAtTime(Z,ae+Math.max(.01,O))},g=(D,Z)=>{t.setSoundGain&&t.setSoundGain(D,Z)},x=()=>{if(f.ctx)return f.ctx.state!=="running"&&f.ctx.resume().catch(()=>{}),!0;try{let D=new AudioContext({latencyHint:"playback"});return f.ctx=D,f.master=D.createGain(),f.master.gain.value=0,f.master.connect(D.destination),f.surfBus=D.createGain(),f.surfBus.gain.value=0,f.surfBus.connect(f.master),f.pads=kd(D,f.master),t.attachAudio?.(D,f.master),t.setPadGain?.(0),!0}catch(D){return console.warn("audio",D),!1}},v=async()=>{if(!(f.surfStarted||!r)){f.surfStarted=!0;try{await o.audio.start(f.ctx,f.surfBus)}catch(D){f.surfStarted=!1,console.warn("surf audio",D)}}};function w(){if(!f.ctx)return;let D=t.view==="imagined";switch(Kt){case"ran":case"morphing":case"settled":D?(g(oE,6),f.on&&f.pads.start(.9,8)):(g(1,3),f.pads.stop(4)),p(0,2);break;case"handoff":g(0,3),f.pads.stop(25),f.surfLevel=1,f.on&&(v(),p(1,12));break;case"beach":f.surfLevel=1,f.on&&(v(),p(1,4));break;case"returning":f.pads.stop(2),p(0,5),g(1,8);break}}function S(D){D&&!x()||(f.on=D,f.ctx&&m(f.master.gain,D?1:0,.35),!D&&f.pads&&f.pads.stop(.4),t.setSoundKeyState?.(D),N.syncSound(),D&&w())}t.onSoundKey?.(()=>S(!f.on)),t.onViewChange(()=>{(Kt==="ran"||Kt==="morphing"||Kt==="settled")&&w()}),t.onPhase(D=>{if(Kt==="handoff"||Kt==="beach"||Kt==="returning"){Kt==="returning"&&D==="ran"&&oe?.();return}let Z=D==="settled"?"settled":D==="ran"?"ran":"morphing";Z!==Kt&&(sn(Z),Z==="settled"&&C())});let b=t.meter,y=null;function C(){if(y||!b){b||jt.wait(va.full).then(()=>{Kt==="settled"&&t.view==="imagined"&&_()});return}b.setLabel(on.wait),b.extend({ratio:h0.base,duration:va.rescale});let D=-va.rescale,Z=0,O=-1,ae=jt.t,re=!1;B(),r||d0.classList.add("on"),y=jt.onTick(se=>{let j=se-ae;if(ae=se,Kt!=="settled"||t.view!=="imagined"){R();return}E||(D+=j);let te=D;if(te<0||re)return;let we=es(te/va.wait);r||(we=Math.min(we,(h0.hold-h0.base)/(1-h0.base))),Z=Math.min(we,Z+j*1.5),(Z-O>=.002||Z>=1)&&(O=Z,b.setProgress(Z)),Z>=1&&(re=!0,W(),b.setLabel(on.full),y(),y=null,jt.wait(va.full).then(()=>{Kt==="settled"&&t.view==="imagined"?_():R()}))})}function R(){typeof y=="function"&&y(),y=null,d0.classList.remove("on"),W(),b?.reset({duration:.6})}let E=!1,k=null;function B(){E=!1;let D=b?.elements?.label?.parentElement;!D||k||(k=document.createElement("button"),k.type="button",k.className="ch-stay",k.textContent=Yh.stay,k.setAttribute("aria-pressed","false"),k.addEventListener("click",()=>{E=!E,k.textContent=E?Yh.go:Yh.stay,k.setAttribute("aria-pressed",String(E)),b.setLabel(E?on.staying:on.wait)}),D.append(k))}function W(){E=!1,k?.remove(),k=null}let I=null,U=18;function G(D){let Z=innerWidth,O=innerHeight,ae=t.monitorRect(),re=fd(D,ae,Z,O,I.fovMon,I.fovMon),se=re.clip;if(Pa.style.clipPath=D>=1?"none":`inset(${se.top}px ${se.right}px ${se.bottom}px ${se.left}px round ${(U*(1-D)).toFixed(1)}px)`,s().style.transform=D>=1?"none":`translate(${re.tx.toFixed(1)}px, ${re.ty.toFixed(1)}px)`,D>=1)Pa.style.maskImage=Pa.style.webkitMaskImage="none";else{let j=Xa(1,1.6,D),te=Xa(50,92,D);Pa.style.maskImage=Pa.style.webkitMaskImage=`radial-gradient(ellipse ${(re.width/2*j).toFixed(1)}px ${(re.height/2*j).toFixed(1)}px at ${re.centre.x.toFixed(1)}px ${re.centre.y.toFixed(1)}px, #000 ${te.toFixed(1)}%, transparent 100%)`}return re}let X=D=>{let Z=Fe(D.position[0],D.position[2])+1.2;return D.position[1]<Z&&(D.position[1]=Z),D},$=()=>({position:[tr.x,Fe(tr.x,tr.z)+Ke.eye,tr.z],yaw:tr.yaw,pitch:tr.pitch,fov:tr.fov}),V=()=>{let D=t.cameraPose(),Z=D.beach||D;return pd({position:Z.position,target:Z.target,fov:Z.fov??D.fov})},Q=()=>t.chromeElements().filter(D=>D.dataset?.sgPart!=="background"),K=()=>{let D=t.monitorRect();return{x:D.x+D.width/2,y:D.y+D.height/2}},le=D=>{lg.inert=D};async function _(){sn("handoff"),le(!0),w();let D=t.monitorRect();(D.y<0||D.y+D.height>innerHeight)&&(t.scrollToTop?.(),await jt.wait(.3));let Z=V();I={fovMon:Z.fov};let O=G(0);o.setCameraLookAt(rr({...Z,fov:O.fov})),o.setRunning(!0),await Promise.race([Promise.all([d(),jt.wait(va.warm)]),jt.wait(3)]),Pa.classList.add("shown"),await jt.anim("crossfade",va.crossfade,se=>{G(0),Pa.style.opacity=nn(se).toFixed(3)}),t.stop();let ae=x0(Q(),K());await jt.anim("open",va.open,se=>{let j=G(ln(se));o.setCameraLookAt(rr({...Z,fov:j.fov})),ae.set(se)});let re=$();await jt.anim("ease",va.ease,se=>{o.setCameraLookAt(rr(X(g0(Z,re,ln(se)))))}),o.setCamera(re),Y()}let H=Ed({now:aE}),F=-1/0;jt.onTick(()=>{if(Kt!=="beach"&&Kt!=="returning")return;let D=H.tick(),Z=performance.now();(H.mode==="lapse"||Z-F>2e3||Math.abs(D-o.getSceneTime?.())>6e4)&&(F=Z,o.setSceneTime?.(D))});let N=Rd({settings:o.settings,presets:o.presets,sound:{get:()=>f.on,set:D=>S(D)},clock:H,onReturn:()=>ee(),onFrame:D=>A(D),frameNote:sE,frameLabel:`${Aa.w} \xD7 ${Aa.h}`});function A(D){i=D,Pa.classList.toggle("framed",D),c(),N.setFramed(D)}let P=0,M=!1,T=1/0,L=()=>{P=0,T=Date.now()+Aa.settle*1e3};document.addEventListener("visibilitychange",L);let q=()=>{let D=Date.now()-Aa.window*1e3,Z=0;for(let O=h.length-1;O>=0&&h[O][0]>=D;O--)Z++;return Z/Aa.window};setInterval(()=>{if(M||i||Kt!=="beach"||document.hidden||o.settings?.get?.().paused){P=0;return}Date.now()-Aa.window*1e3<T||(P=q()<Aa.fps?P+1:0,P>=Aa.checks&&(M=!0,N.offerFrame()))},1e3),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement&&N.dismissHint()});function Y(){sn("beach"),L(),Pa.classList.add("live"),o.controls.enable(),o.setFollowTide?.(!0),H.startLapse(),N.show(),w()}let oe=null;async function ee(){if(Kt!=="beach")return;sn("returning"),N.hide(),i&&A(!1),o.controls.disable(),document.pointerLockElement&&document.exitPointerLock(),Pa.classList.remove("live"),w();let D=await Promise.resolve(u()).catch(()=>null)||$(),Z=V();I={fovMon:Z.fov},await jt.anim("easeBack",va.easeBack,re=>{o.setCameraLookAt(rr(X(g0(D,Z,ln(re)))))});let O=x0(Q(),K());await jt.anim("close",va.close,re=>{let se=G(ln(1-re));o.setCameraLookAt(rr({...Z,fov:se.fov})),O.set(1-re)}),t.resume(),await jt.anim("fadeOut",va.fadeOut,re=>{G(0),Pa.style.opacity=(1-nn(re)).toFixed(3)}),O.set(0),Pa.classList.remove("shown"),o.setRunning(!1),o.setFollowTide?.(!1),H.reset(),o.setSceneTime?.(H.ms),b?.held&&(b.setLabel(on.unwind),b.setProgress(0,va.unwind),await jt.wait(va.unwind),b.setLabel(on.back),await b.reset({duration:va.rescale}));let ae=new Promise(re=>{oe=re});t.setView("ran"),w(),await ae,oe=null,le(!1),sn("ran")}window.__chapters={intro:t,beach:o,clock:jt,T:va,sound:f,sceneClock:H,ui:N,get framed(){return i},get state(){return Kt},get beachReady(){return r},get progress(){return n},whenState:iE,holdAt:(D,Z)=>jt.holdAt(D,Z),release:()=>jt.release(),samplerAudit:()=>o.samplerAudit(),beachJank(D=0){let Z={},O=null;for(let[se,,j]of h){if(se<D){O=se;continue}O!=null&&(Z[j]||=[]).push(se-O),O=se}let ae=se=>{let j=[...se].sort((we,ne)=>we-ne),te=we=>j[Math.min(j.length-1,Math.floor(we*j.length))];return{frames:j.length,median:+te(.5).toFixed(1),p95:+te(.95).toFixed(1),p99:+te(.99).toFixed(1),max:+j[j.length-1].toFixed(1),over33:j.filter(we=>we>33.4).length,over50:j.filter(we=>we>50).length}},re={};for(let se in Z)re[se]=ae(Z[se]);return re},jank(D=0){let Z={},O=jt.frames.slice(D);for(let[se,j]of O)(Z[j]||=[]).push(se);let ae=se=>{let j=[...se].sort((we,ne)=>we-ne),te=we=>j[Math.min(j.length-1,Math.floor(we*j.length))];return{frames:j.length,median:te(.5),p95:te(.95),p99:te(.99),max:j[j.length-1],over33:j.filter(we=>we>33.4).length,over50:j.filter(we=>we>50).length}},re={};for(let se in Z)re[se]=ae(Z[se]);return re.all=ae(O.map(se=>se[0])),re.long=O.filter(se=>se[0]>100),re}},window.__ready=!0}lE().catch(a=>{console.error(a),window.__error=String(a&&a.stack||a)});
