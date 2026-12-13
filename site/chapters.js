var N1=Object.defineProperty;var Oh=t=>e=>{var a=t[e];if(a)return a();throw new Error("Module not found in bundle: "+e)};var he=(t,e,a)=>()=>{if(a)throw a[0];try{return t&&(e=t(t=0)),e}catch(o){throw a=[o],o}};var aa=(t,e)=>{for(var a in e)N1(t,a,{get:e[a],enumerable:!0})};function Eo(t,e,a){let s=(t.getTime()/864e5+24405875e-1-2451545)/36525,r=(280.46646+s*(36000.76983+3032e-7*s))%360,n=357.52911+s*(35999.05029-1537e-7*s),i=.016708634-s*(42037e-9+1267e-10*s),l=Math.sin(n*tt)*(1.914602-s*(.004817+14e-6*s))+Math.sin(2*n*tt)*(.019993-101e-6*s)+Math.sin(3*n*tt)*289e-6,c=r+l,h=125.04-1934.136*s,u=c-.00569-.00478*Math.sin(h*tt),f=23+(26+(21.448-s*(46.815+s*(59e-5-s*.001813)))/60)/60+.00256*Math.cos(h*tt),p=Math.asin(Math.sin(f*tt)*Math.sin(u*tt))/tt,m=Math.tan(f/2*tt)**2,x=4/tt*(m*Math.sin(2*r*tt)-2*i*Math.sin(n*tt)+4*i*m*Math.sin(n*tt)*Math.cos(2*r*tt)-.5*m*m*Math.sin(4*r*tt)-1.25*i*i*Math.sin(2*n*tt)),g=(t.getUTCHours()*60+t.getUTCMinutes()+t.getUTCSeconds()/60+x+4*a+1440)%1440,v=g/4<0?g/4+180:g/4-180,y=Math.sin(e*tt)*Math.sin(p*tt)+Math.cos(e*tt)*Math.cos(p*tt)*Math.cos(v*tt),b=Math.acos(Math.min(1,Math.max(-1,y)))/tt,A=Math.acos(Math.min(1,Math.max(-1,(Math.sin(e*tt)*y-Math.sin(p*tt))/(Math.cos(e*tt)*Math.sin(b*tt)))))/tt;return A=v>0?(A+180)%360:(540-A)%360,{elevation:90-b,azimuth:A}}function jh(t,e,a){let o=t*tt,s=e*tt;return a.set(Math.cos(o)*Math.sin(s),Math.sin(o),-Math.cos(o)*Math.cos(s)),a}function U1(t){let e=218.3164477+t*(481267.88123421+t*(-.0015786+t*(1855835023689734e-21-t/65194e3))),a=297.8501921+t*(445267.1114034+t*(-.0018819+t*(1/545868-t/113065e3))),o=357.5291092+t*(35999.0502909+t*(-1536e-7+t/2449e4)),s=134.9633964+t*(477198.8675055+t*(.0087414+t*(1/69699-t/14712e3))),r=93.272095+t*(483202.0175233+t*(-.0036539+t*(-1/3526e3+t/86331e4))),n=119.75+131.849*t,i=53.09+479264.29*t,l=313.45+481266.484*t,c=1-t*(.002516+74e-7*t),h=[1,c,c*c],u=0,d=0,f=0;for(let[p,m,x,w,g,v]of B1){let y=Be(p*a+m*o+x*s+w*r),b=h[Math.abs(m)];u+=g*b*Math.sin(y),d+=v*b*Math.cos(y)}for(let[p,m,x,w,g]of G1)f+=g*h[Math.abs(m)]*Math.sin(Be(p*a+m*o+x*s+w*r));return u+=3958*Math.sin(Be(n))+1962*Math.sin(Be(e-r))+318*Math.sin(Be(i)),f+=-2235*Math.sin(Be(e))+382*Math.sin(Be(l))+175*Math.sin(Be(n-r))+175*Math.sin(Be(n+r))+127*Math.sin(Be(e-s))-115*Math.sin(Be(e+s)),{lambda:e+u/1e6,beta:f/1e6,dist:385000.56+d/1e3}}function V1(t){let e=280.46646+t*(36000.76983+3032e-7*t),a=357.52911+t*(35999.05029-1537e-7*t),o=.016708634-t*(42037e-9+1267e-10*t),s=Math.sin(Be(a))*(1.914602-t*(.004817+14e-6*t))+Math.sin(Be(2*a))*(.019993-101e-6*t)+Math.sin(Be(3*a))*289e-6,r=a+s,n=1.000001018*(1-o*o)/(1+o*Math.cos(Be(r)));return{lambda:e+s,beta:0,dist:n}}function $h(t,e,a){let o=Be(t),s=Be(e),r=Be(a),n=Math.cos(s)*Math.cos(o),i=Math.cos(s)*Math.sin(o),l=Math.sin(s);return[n,i*Math.cos(r)-l*Math.sin(r),i*Math.sin(r)+l*Math.cos(r)]}function Kh(t,e,a){let o=t.getTime()/864e5+24405875e-1,s=(o+Vh/86400-2451545)/36525,r=125.04452-1934.136261*s,n=280.4665+36000.7698*s,i=218.3165+481267.8813*s,l=(-17.2*Math.sin(Be(r))-1.32*Math.sin(Be(2*n))-.23*Math.sin(Be(2*i))+.21*Math.sin(Be(2*r)))/3600,c=(9.2*Math.cos(Be(r))+.57*Math.cos(Be(2*n))+.1*Math.cos(Be(2*i))-.09*Math.cos(Be(2*r)))/3600,u=23+26/60+(21.448-s*(46.815+s*(59e-5-.001813*s)))/3600+c,d=U1(s),f=So($h(d.lambda+l,d.beta,u),d.dist),p=V1(s),m=So($h(p.lambda+l-20.4898/3600/p.dist,0,u),p.dist*qh),w=280.46061837+360.98564736629*(o-2451545)+(387933e-9-s/3871e4)*s*s,g=Be(t0(w+l*Math.cos(Be(u))+a)),v=Be(e),y=Math.atan(.99664719*Math.tan(v)),b=.99664719*Math.sin(y),A=Math.cos(y),M=[a0*A*Math.cos(g),a0*A*Math.sin(g),a0*b],R=qo(f,M),_=Math.hypot(...R),C=qo(m,M),I=Math.sin(g),z=Math.cos(g),G=Math.sin(v),U=Math.cos(v),W=He=>{let Ze=-I*He[0]+z*He[1],Je=-G*z*He[0]-G*I*He[1]+U*He[2],bt=U*z*He[0]+U*I*He[1]+G*He[2];return[Ze,bt,-Je]},q=xs(W(R)),Y=Math.asin(q[1])/tt,j=t0(Math.atan2(q[0],-q[2])/tt),V=Math.max(Y,-1.5),ee=1.02/Math.tan(Be(V+10.3/(V+5.11)))/60,re=Y+(Y>-1.5?ee:0),N=xs(qo(C,R)),F=xs(So(R,-1)),L=Math.max(-1,Math.min(1,Vo(N,F))),B=Math.acos(L)/tt,T=xs(R),P=xs(qo([0,0,1],So(T,T[2]))),E=o0(P,T),S=He=>t0(Math.atan2(Vo(He,E),Vo(He,P))/tt),k=S(qo(N,So(T,Vo(N,T)))),O=o+Vh/86400-2451545,K=[125.045-.0529921*O,250.089-.1059842*O,260.008+13.0120009*O,176.625+13.3407154*O,357.529+.9856003*O,311.589+26.4057084*O,134.963+13.064993*O,276.617+.3287146*O,34.226+1.7484877*O,15.134-.1589763*O,119.743+.0036096*O,239.961+.1643573*O,25.053+12.9590088*O].map(He=>Be(He)),[Z,H,X,ie,le,Q,te,ne,pe,Ee,Fe,se,xe]=K,fe=Math.sin,_e=Math.cos,Pe=269.9949+.0031*s-3.8787*fe(Z)-.1204*fe(H)+.07*fe(X)-.0172*fe(ie)+.0072*fe(Q)-.0052*fe(Ee)+.0043*fe(xe),Qe=66.5392+.013*s+1.5419*_e(Z)+.0239*_e(H)-.0278*_e(X)+.0068*_e(ie)-.0029*_e(Q)+9e-4*_e(te)+8e-4*_e(Ee)-9e-4*_e(xe),Ye=38.3213+13.17635815*O-14e-13*O*O+3.561*fe(Z)+.1208*fe(H)-.0642*fe(X)+.0158*fe(ie)+.0252*fe(le)-.0066*fe(Q)-.0047*fe(te)-.0046*fe(ne)+.0028*fe(pe)+.0052*fe(Ee)+.004*fe(Fe)+.0019*fe(se)-.0044*fe(xe),ke=[_e(Be(Qe))*_e(Be(Pe)),_e(Be(Qe))*fe(Be(Pe)),fe(Be(Qe))],Ue=[-fe(Be(Pe)),_e(Be(Pe)),0],$=Be(Ye),ve=qo(So(Ue,_e($)),So(o0(Ue,ke),fe($))),me=Be((2306.2181*s+.30188*s*s+.017998*s**3)/3600),D=Be((2306.2181*s+1.09468*s*s+.018203*s**3)/3600),J=Be((2004.3109*s-.42665*s*s-.041833*s**3)/3600),de=He=>{let Ze=_e(me)*He[0]-fe(me)*He[1],Je=fe(me)*He[0]+_e(me)*He[1],bt=He[2],Bt=_e(J)*Ze-fe(J)*bt,Ba=fe(J)*Ze+_e(J)*bt;return Ze=Bt,bt=Ba,[_e(D)*Ze-fe(D)*Je,fe(D)*Ze+_e(D)*Je,bt]},we=xs(de(ke)),ge=xs(de(ve)),ce=o0(we,ge),ue=Math.asin(Vo(F,we))/tt,Ce=Math.atan2(Vo(F,ce),Vo(F,ge))/tt,Le=S(qo(we,So(T,Vo(we,T)))),Me=Be(re),ot=Be(j);return{elevation:re,azimuth:j,distanceKm:_,illumination:(1+L)/2,phaseAngle:B,brightLimbAngle:k,poleAngle:Le,subObserverLon:Ce,subObserverLat:ue,angularRadius:Math.asin(I1/_),sunDistanceAu:Math.hypot(...qo(m,f))/qh,dir:[Math.cos(Me)*Math.sin(ot),Math.sin(Me),-Math.cos(Me)*Math.cos(ot)],sunDir:W(N),frame:[W(ge),W(ce),W(we)]}}var tt,Vh,Be,t0,B1,G1,I1,a0,qh,Vo,o0,So,qo,xs,Ks=he(()=>{tt=Math.PI/180;Vh=69.2,Be=t=>t*tt,t0=t=>(t%360+360)%360,B1=[[0,0,1,0,6288774,-20905355],[2,0,-1,0,1274027,-3699111],[2,0,0,0,658314,-2955968],[0,0,2,0,213618,-569925],[0,1,0,0,-185116,48888],[0,0,0,2,-114332,-3149],[2,0,-2,0,58793,246158],[2,-1,-1,0,57066,-152138],[2,0,1,0,53322,-170733],[2,-1,0,0,45758,-204586],[0,1,-1,0,-40923,-129620],[1,0,0,0,-34720,108743],[0,1,1,0,-30383,104755],[2,0,0,-2,15327,10321],[0,0,1,2,-12528,0],[0,0,1,-2,10980,79661],[4,0,-1,0,10675,-34782],[0,0,3,0,10034,-23210],[4,0,-2,0,8548,-21636],[2,1,-1,0,-7888,24208],[2,1,0,0,-6766,30824],[1,0,-1,0,-5163,-8379],[1,1,0,0,4987,-16675],[2,-1,1,0,4036,-12831],[2,0,2,0,3994,-10445],[4,0,0,0,3861,-11650],[2,0,-3,0,3665,14403],[0,1,-2,0,-2689,-7003],[2,0,-1,2,-2602,0],[2,-1,-2,0,2390,10056],[1,0,1,0,-2348,6322],[2,-2,0,0,2236,-9884],[0,1,2,0,-2120,5751],[0,2,0,0,-2069,0],[2,-2,-1,0,2048,-4950],[2,0,1,-2,-1773,4130],[2,0,0,2,-1595,0],[4,-1,-1,0,1215,-3958],[0,0,2,2,-1110,0],[3,0,-1,0,-892,3258],[2,1,1,0,-810,2616],[4,-1,-2,0,759,-1897],[0,2,-1,0,-713,-2117],[2,2,-1,0,-700,2354],[2,1,-2,0,691,0],[2,-1,0,-2,596,0],[4,0,1,0,549,-1423],[0,0,4,0,537,-1117],[4,-1,0,0,520,-1571],[1,0,-2,0,-487,-1739],[2,1,0,-2,-399,0],[0,0,2,-2,-381,-4421],[1,1,1,0,351,0],[3,0,-2,0,-340,0],[4,0,-3,0,330,0],[2,-1,2,0,327,0],[0,2,1,0,-323,1165],[1,1,-1,0,299,0],[2,0,3,0,294,0],[2,0,-1,-2,0,8752]],G1=[[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],[0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021],[4,0,-1,1,833],[0,0,1,-3,777],[4,0,-2,1,671],[2,0,0,-3,607],[2,0,2,-1,596],[2,-1,1,-1,491],[2,0,-2,1,-451],[0,0,3,-1,439],[2,0,2,1,422],[2,0,-3,-1,421],[2,1,-1,1,-366],[2,1,0,1,-351],[4,0,0,1,331],[2,-1,1,1,315],[2,-2,0,-1,302],[0,0,1,3,-283],[2,1,1,-1,-229],[1,1,0,-1,223],[1,1,0,1,223],[0,1,-2,-1,-220],[2,1,-1,-1,-220],[1,0,1,1,-185],[2,-1,-2,-1,181],[0,1,2,1,-177],[4,0,-2,-1,176],[4,-1,-1,-1,166],[1,0,1,-1,-164],[4,0,1,-1,132],[1,0,-1,-1,-119],[4,-1,0,-1,115],[2,-2,0,1,107]],I1=1737.4,a0=6378.14,qh=1495978707e-1;Vo=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],o0=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],So=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],qo=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],xs=t=>So(t,1/Math.hypot(t[0],t[1],t[2]))});import*as Ra from"./vendor/three-0.187.0/three.module.js";var Xr,oa,Aa,ae,$n,ws,Lt=he(()=>{Xr=20,oa={lat:36.42,lon:-121.915},Aa=new Date("2026-12-22T00:21:00Z"),ae={uTime:{value:0},uSunDir:{value:new Ra.Vector3(-.82,.096,.56).normalize()},uSunColor:{value:new Ra.Color(Xr*.5,Xr*.32,Xr*.16)},uPreExposure:{value:1},uSkyCube:{value:null},uCloudShadowMap:{value:null},uCloudShadowMatrix:{value:new Ra.Matrix4},uHeightMap:{value:null},uHeightBounds:{value:new Ra.Vector4(0,0,1,1)},uMoonDir:{value:new Ra.Vector3(.29,.32,-.9).normalize()},uMoonSunDir:{value:new Ra.Vector3(-.82,.096,.56).normalize()},uMoonPhase:{value:new Ra.Vector4(.94,.5,.0048,0)},uMoonFrame:{value:new Ra.Matrix3},uMoonRadiance:{value:0},uMoonMean:{value:0}},$n=6e4,ws=.3});function na(t,e,a){let o=Math.imul(t+65536,2376512323)^Math.imul(e+65536,3625334849)^Math.imul(a+65536,3407524639);return o=Math.imul(o^o>>>13,2246822507),o^=o>>>16,(o>>>0)/4294967296}function jn(t,e){return na(t,e,0)}function We(t,e){let a=Math.floor(t),o=Math.floor(e),s=t-a,r=e-o,n=Yr(s),i=Yr(r),l=jn(a,o),c=jn(a+1,o),h=jn(a,o+1),u=jn(a+1,o+1);return l+(c-l)*n+(h-l)*i+(l-c-h+u)*n*i}function Ma(t,e,a){let o=Math.floor(t),s=Math.floor(e),r=Math.floor(a),n=t-o,i=e-s,l=a-r,c=Yr(n),h=Yr(i),u=Yr(l),d=na(o,s,r),f=na(o+1,s,r),p=na(o,s+1,r),m=na(o+1,s+1,r),x=na(o,s,r+1),w=na(o+1,s,r+1),g=na(o,s+1,r+1),v=na(o+1,s+1,r+1),y=d+(f-d)*c,b=p+(m-p)*c,A=x+(w-x)*c,M=g+(v-g)*c,R=y+(b-y)*h,_=A+(M-A)*h;return R+(_-R)*u}function Yt(t,e,a=5,o=2.03,s=.5){let r=0,n=.5,i=0;for(let l=0;l<a;l++){r+=n*We(t,e),i+=n;let c=.8*t-.6*e,h=.6*t+.8*e;t=c*o+17.3,e=h*o+9.1,n*=s}return r/i}function c0(t,e,a=5,o=2.07,s=.5){let r=0,n=.5,i=0,l=1;for(let c=0;c<a;c++){let h=1-Math.abs(We(t,e)*2-1);h*=h,h*=l,l=Math.min(1,Math.max(0,h*1.6)),r+=n*h,i+=n;let u=.8*t-.6*e,d=.6*t+.8*e;t=u*o+31.7,e=d*o+3.3,n*=s}return r/i}function Ge(t){let e=t>>>0;return function(){e=e+1831565813>>>0;let a=e;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}var Yr,Qt=he(()=>{Yr=t=>t*t*t*(t*(t*6-15)+10)});function cu(t){let a=(t/864e5+24405875e-1-2415020)/36525,o=(t/36e5%24+24)%24;return{T:Ss(180+15*o),s:Ss(270.434164+481267.8831*a-.001133*a*a+19e-7*a*a*a),h:Ss(279.696678+36000.768925*a+303e-6*a*a),p:Ss(334.329556+4069.0340329*a-.010325*a*a-12e-6*a*a*a),N:Ss(259.183275-1934.142008*a+.002078*a*a+2e-6*a*a*a),p1:Ss(281.220833+1.719175*a+453e-6*a*a+3e-6*a*a*a),omega:23.452294-.0130125*a}}function ag(t){let e=5.145*Es,a=t.omega*Es,o=t.N*Es,s=Math.acos(Math.cos(e)*Math.cos(a)-Math.sin(e)*Math.sin(a)*Math.cos(o)),r=Math.atan(Math.cos(.5*(a-e))/Math.cos(.5*(a+e))*Math.tan(.5*o)),n=Math.atan(Math.sin(.5*(a-e))/Math.sin(.5*(a+e))*Math.tan(.5*o));r-=.5*o,n-=.5*o;let i=-(r+n),l=r-n,c=Math.atan2(Math.sin(2*s)*Math.sin(l),Math.sin(2*s)*Math.cos(l)+.3347),h=Math.atan2(Math.sin(s)**2*Math.sin(2*l),Math.sin(s)**2*Math.cos(2*l)+.0727),u=t.p*Es-i,d=Math.tan(.5*s)**2,f=Math.atan2(Math.sin(2*u),1/(6*d)-Math.cos(2*u)),p=Math.sqrt(1-12*d*Math.cos(2*u)+36*d*d),m=Math.atan2((5*Math.cos(s)-1)*Math.sin(u),(7*Math.cos(s)+1)*Math.cos(u)),x=Math.sqrt(.25+1.5*Math.cos(s)*Math.cos(2*u)/Math.cos(.5*s)**2+2.25*Math.cos(s)**2/Math.cos(.5*s)**4);return{I:s,xi:i,nu:l,nup:c,nupp2:h,R:f,invRa:p,Q:m,invQa:x}}function og(t){let{I:e,nu:a}=t,o=Math.sin(e),s=Math.cos(.5*e),r=Math.sin(.5*e);return{Mf:o*o/.1578,O1:o*s*s/.38,J1:Math.sin(2*e)/.7214,OO1:o*r*r/.0164,M2:s**4/.9154,K1:Math.sqrt(.8965*Math.sin(2*e)**2+.6001*Math.sin(2*e)*Math.cos(a)+.1006),K2:Math.sqrt(19.0444*o**4+2.7702*o*o*Math.cos(2*a)+.0981)}}function rg(t){let e=hu.get(t);if(e)return e;let a=Date.UTC(t,0,1),o=Date.UTC(t,6,2),s=cu(a),r=cu(o),n=ag(r),i=og(n),l=[],c=[],h=[];for(let[u,d,f,p]of tg){let m=sg[u],x=m.v[0]*s.T+m.v[1]*s.s+m.v[2]*s.h+m.v[3]*s.p+m.v[4]*s.p1+m.v[5];l.push(d*m.f(i,n)),c.push(Ss(x+m.u(n)/Es-f)*Es),h.push(p*Es/3600)}return e={t0:a,amp:Float64Array.from(l),phase:Float64Array.from(c),speed:Float64Array.from(h)},hu.set(t,e),e}function _s(t){let e=typeof t=="number"?t:t.getTime(),a=rg(new Date(e).getUTCFullYear()),o=(e-a.t0)/1e3,s=0;for(let r=0;r<a.amp.length;r++)s+=a.amp[r]*Math.cos(a.speed[r]*o+a.phase[r]);return s}var lu,SS,tg,Es,Ss,it,Ca,Kn,sg,hu,Xn=he(()=>{lu={MHHW:2.657,MHW:2.443,MSL:1.893,MTL:1.904,MLW:1.364,MLLW:1.031},SS=lu.MSL-lu.MLLW,tg=[["M2",.491,181.3,28.984104],["S2",.13,180.1,30],["N2",.112,155,28.43973],["K1",.366,219.6,15.041069],["M4",.001,272.7,57.96821],["O1",.229,203.5,13.943035],["S4",.001,343.5,60],["MN4",.001,233.4,57.423832],["NU2",.022,160.9,28.512583],["MU2",.013,114.7,27.968208],["2N2",.014,125.4,27.895355],["OO1",.011,246.4,16.139101],["LAM2",.003,213.6,29.455626],["S1",.008,317.1,15],["M1",.013,224.9,14.496694],["J1",.022,232.3,15.5854435],["SSA",.02,264.6,.0821373],["SA",.062,198.5,.0410686],["MF",.011,138.1,1.0980331],["RHO",.007,197,13.471515],["Q1",.041,194.8,13.398661],["T2",.007,165.3,29.958933],["R2",.001,163.2,30.041067],["2Q1",.005,191.7,12.854286],["P1",.115,215.8,14.958931],["2SM2",.001,348.1,31.015896],["M3",.003,7,43.47616],["L2",.011,213.4,29.528479],["2MK3",.001,126.8,42.92714],["K2",.037,170.6,30.082138],["MS4",.001,264,58.984104]],Es=Math.PI/180,Ss=t=>(t%360+360)%360;it=(t,e,a,o,s,r,n,i)=>({v:[t,e,a,o,s,r],u:n,f:i}),Ca=t=>2*t.xi-2*t.nu,Kn=t=>2*t.xi-t.nu,sg={M2:it(2,-2,2,0,0,0,Ca,t=>t.M2),S2:it(2,0,0,0,0,0,()=>0,()=>1),N2:it(2,-3,2,1,0,0,Ca,t=>t.M2),K1:it(1,0,1,0,0,-90,t=>-t.nup,t=>t.K1),M4:it(4,-4,4,0,0,0,t=>2*Ca(t),t=>t.M2**2),O1:it(1,-2,1,0,0,90,Kn,t=>t.O1),S4:it(4,0,0,0,0,0,()=>0,()=>1),MN4:it(4,-5,4,1,0,0,t=>2*Ca(t),t=>t.M2**2),NU2:it(2,-3,4,-1,0,0,Ca,t=>t.M2),MU2:it(2,-4,4,0,0,0,Ca,t=>t.M2),"2N2":it(2,-4,2,2,0,0,Ca,t=>t.M2),OO1:it(1,2,1,0,0,-90,t=>-2*t.xi-t.nu,t=>t.OO1),LAM2:it(2,-1,0,1,0,180,Ca,t=>t.M2),S1:it(1,0,0,0,0,0,()=>0,()=>1),M1:it(1,-1,1,1,0,-90,t=>t.xi-t.nu+t.Q,(t,e)=>t.O1*e.invQa),J1:it(1,1,1,-1,0,-90,t=>-t.nu,t=>t.J1),SSA:it(0,0,2,0,0,0,()=>0,()=>1),SA:it(0,0,1,0,0,0,()=>0,()=>1),MF:it(0,2,0,0,0,0,t=>-2*t.xi,t=>t.Mf),RHO:it(1,-3,3,-1,0,90,Kn,t=>t.O1),Q1:it(1,-3,1,1,0,90,Kn,t=>t.O1),T2:it(2,0,-1,0,1,0,()=>0,()=>1),R2:it(2,0,1,0,-1,180,()=>0,()=>1),"2Q1":it(1,-4,1,2,0,90,Kn,t=>t.O1),P1:it(1,0,-1,0,0,90,()=>0,()=>1),"2SM2":it(2,2,-2,0,0,0,t=>-Ca(t),t=>t.M2),M3:it(3,-3,3,0,0,0,t=>1.5*Ca(t),t=>t.M2**1.5),L2:it(2,-1,2,-1,0,180,t=>Ca(t)-t.R,(t,e)=>t.M2*e.invRa),"2MK3":it(3,-4,3,0,0,90,t=>2*Ca(t)+t.nup,t=>t.M2**2*t.K1),K2:it(2,0,2,0,0,0,t=>-t.nupp2,t=>t.K2),MS4:it(4,-2,2,0,0,0,Ca,t=>t.M2)},hu=new Map});function bg(t){return t===_o.s||(_o.s=t,_o.fade=lt(-1250,-950,t)*lt(760,560,t),_o.c1=58+12*Math.sin(t/260*2*Math.PI+.7)+(We(t/90,1.7)-.5)*12,_o.a1=gg*(.85+.3*We(t/150,3.3)),_o.c2=115+18*Math.sin(t/520*2*Math.PI+2.1)+(We(t/160,6.1)-.5)*16,_o.a2=xg*(.85+.3*We(t/230,8.9))),_o}function gu(t){Ts.on=!!t}function yg(t,e){if(!Ts.on)return 0;let a=Math.exp(-(((e-Ts.z)/Ts.width)**2));return a<.001?0:a*Ts.depth*lt(Ts.head-40,Ts.head+120,t)*lt(650,380,t)}function Sg(t,e=0){let a=d=>vu*(Math.pow(d+du,.6666666666666666)-Math.pow(du,.6666666666666666))+vg*d,o=yg(t,e),s=a(t)+o;if(t>400)return-s;let r=bg(e),n=Math.exp(-(((t-r.c1)/14)**2)),i=Math.exp(-(((t-r.c2)/24)**2)),l=s-(Math.max(a(r.c1)-r.a1,0)*n+Math.max(a(r.c2)-r.a2,0)*i*(1-Math.min(o/4,1)))*r.fade,c=s+(mg-s)*r.fade,h=r.fade>0?r.c1:60,u=wg(mu*t,c,.4)*(1-lt(h-26,h-6,t)*r.fade);return-d0(l,u,.3)}function fu(t,e){let a=lt(-1050,-900,t)*lt(720,600,t);if(a<=0||e<-3.4||e>2.8)return 0;let o=t/190+.45*(We(t/420,12.7)-.5),s=Eg*(.55+.45*We(t/300,14.1))*Math.sin(2*Math.PI*o),r=lt(-3.4,-1.8,e)*lt(2.8,1.2,e),n=t/xu+1.3*(We(t/55,16.3)-.5)+.6*(We(t/21,18.9)-.5),i=n-Math.floor(n),l=2*(Tg-wu(i)),c=h0[0]+(h0[1]-h0[0])*We(t/80,20.5),h=lt(-1.5,-.6,e)*lt(2.3,1.4,e);return a*(s*r+.5*c*l*h)}function pu(t){let e=lt(uu[0],uu[1],t);return mu*t*(1-e)+pg*e}function Rg(t){return 250*(1-Math.exp(-t/600))+.09*t}function Ag(t,e,a,o){let s=ug.at(e),r=Rg(a),n=e+340*(Yt(a/800+3.1,e/800-1.7,3)-.5)+.12*a,i=Yt(n/430+11.3,a/2600+.4,3),l=1-Math.min(1,Math.abs(i-.5)*2),c=l*l*(3-2*l),h=n+60*(We(a/150+7.7,e/150)-.5),u=We(h/95+5.5,a/600+2.2),d=1-Math.min(1,Math.abs(u-.5)*3.2),f=d*Math.sqrt(d),p=lt(10,400,a),m=lt(0,60,a),x=r*(1.08-.36*c*p)-(8+.1*r)*f*m;return x+=(Yt(t/1500+2,e/1500,3)-.5)*260*lt(300,2500,a),x+=(Yt(t/120,e/120,3)-.5)*14*lt(20,200,a),o.canyon=Math.max(c*p,.55*f*m),x*s}function Mg(t,e,a,o,s,r){let n=s-a,i=r-o,l=u0(((t-a)*n+(e-o)*i)/(n*n+i*i),0,1),c=t-(a+n*l),h=e-(o+i*l);return[Math.sqrt(c*c+h*h),l]}function Cg(t,e,a,o){let[s,r]=Mg(e,a,t.a[0],t.a[1],t.b[0],t.b[1]),n=Math.max(t.r0,t.r1);if(s>n*1.6+60)return-1/0;let i=Math.min(Math.max(t.r0,60),400),l=(We(e/(.45*i),a/(.45*i))-.5)*.5+(We(e/(.15*i)+5,a/(.15*i))-.5)*.12,c=(t.r0+(t.r1-t.r0)*r)*(1+l*t.rough),h=t.h0+(t.h1-t.h0)*Math.pow(r,1.3),u=s/c,d;if(u<1){let f=Math.max(t.r0,120),p=Yt(e/(.7*f)+3.3,a/(.7*f),3),m=h*Math.pow(1-u*u,.8)*(.7+.55*p),x=(c0(e/(.3*f),a/(.3*f),3)-.45)*.1*h*t.rough;d=m+x*(1-u);let w=lt(.62,1,u+.12*(We(e/(.2*f),a/(.2*f))-.5));d=d*(1-w)+-7*w+w*(1-w)*h*.35}else d=-7-(u-1)*30;return o&&(o.headland=Math.max(o.headland,lt(1.05,.7,u)),o.headlandQ=Math.min(o.headlandQ,u)),d}function kg(t,e,a){let o=e-t.x,s=a-t.z,r=(o*o+s*s)/(t.r*t.r);if(r>=1.4)return-1/0;let n=.75+.5*We(e/(t.r*.45)+t.x,a/(t.r*.45));return-3+(t.h+3)*Math.pow(Math.max(0,1-r),.45)*n}function Nt(t,e,a={}){let o=Ft.at(e),s=Ft.d(e),r=1/Math.sqrt(1+s*s),n=(t-o)*r;a.n=n,a.s=e,a.headland=0,a.headlandQ=99,a.rock=0,a.canyon=0;let i=ng.at(e)+(We(e/90,3.1)-.5)*8,l=ig.at(e)*(.9+.2*We(e/60,7.7)),c=Math.exp(-(((e+165)/22)**2));l*=1-.75*c;let h=((We(e/2.1,5.1)-.5)*.9+(We(e/.8,9.3)-.5)*.35)*Math.min(1,l/4),u=Math.max(0,We(e/23,2.2)*2-1),d=u*u*(1-c),f=i+(Yt(e/11,1.3,2)-.5)*3+h-1.5*d,p=Math.max(3.2,l/1.5)+7*d,m=f+p,x=pu(f),w=x+l+hg.at(e)*(1-.6*c),g=lg.at(e),v=i+Math.max(3.2,l/1.5)+g,y=cg.at(e),b;if(n<0)b=Sg(-n,e),b+=fu(e,b);else{let I=Math.min(n,f);b=pu(I),b+=fu(e,b);let z=(Yt(t/6,e/6,3)-.5)*.35*lt(1.6,2.4,b);if(b+=z,n>f){let G=(n-f)/p,U=lt(0,1,G),W=.18*lt(0,.35,G);if(b=x+l*Math.max(U,Math.min(W,U+.1))+z*(1-U),b+=(Yt(t/3,e/3,3)-.5)*.6*U*(1-U)*4,n>m){let q=lt(0,g+y,n-m);b=x+l+(w-x-l)*q,b+=(Yt(t/9,e/9,3)-.5)*.7*lt(0,3,n-m);let Y=n-v-y-8;if(Y>0){let j=(Ag(t,e,Y,a)-c*25*lt(0,120,Y))*lt(0,30,Y);b+=Math.max(j,-.5*j)}}}}for(let I of dg){let z=Cg(I,t,e,a);z>-1/0&&(b=d0(b,z,10))}for(let I of fg){let z=kg(I,t,e);z>b&&(a.rock=Math.max(a.rock,lt(b-.5,b+.5,z)),b=z)}if(b<0){let I=lt(450,700,e)+lt(-950,-1150,e)*lt(-1700,-1400,e);I>0&&(b+=(c0(t/40,e/40,3)-.35)*3*I*lt(0,-6,b)),b=Math.max(b,-60)}let R=-((o+v/r+y/r-t)*r),_=4.2,C=Math.abs(R);if(C<_+14&&n>0){let I=1-lt(_,_+14,C);b=b*(1-I)+w*I}return a.y=b,a.beachW=i,a.toeN=f,a.crestN=m,a.bluffH=l,a.roadDist=R,a.roadY=w,a.zone=n<0?"sea":n<f?"beach":n<m?"bluff":"land",a}function De(t,e){return Nt(t,e,Lg).y}function Ro(t){let e=Ft.at(t),a=Ft.d(t),o=Math.sqrt(1+a*a);return{x:e,z:t,nx:1/o,nz:-a/o}}function bu(t,e){let a=Ro(t),o=l=>De(a.x+a.nx*l,a.z+a.nz*l),s=-40,r=28;for(let l=0;l<40;l++){let c=(s+r)/2;o(c)<e?s=c:r=c}let n=(s+r)/2,i=l=>Math.round(l*100)/100;return{x:i(a.x+a.nx*n),z:i(a.z+a.nz*n)}}var To,Ft,ng,ig,lg,cg,hg,ug,dg,fg,u0,lt,d0,pg,mu,uu,mg,vg,gg,xg,vu,du,wg,_o,Ts,Eg,h0,xu,_g,Xs,wu,Tg,Lg,Zt,Ao,yu,f0,je,Su,Rt=he(()=>{Qt();Xn();Lt();To=class{constructor(e){this.z=e.map(o=>o[0]),this.v=e.map(o=>o[1]);let a=this.z.length;this.m=new Float64Array(a);for(let o=1;o<a-1;o++){let s=this.z[o]-this.z[o-1],r=this.z[o+1]-this.z[o],n=(this.v[o]-this.v[o-1])/s,i=(this.v[o+1]-this.v[o])/r;this.m[o]=n*i>0?3*(s+r)/((2*r+s)/n+(r+2*s)/i):0}}seg(e){let a=this.z,o=0,s=a.length-1;for(;s-o>1;){let r=o+s>>1;a[r]<=e?o=r:s=r}return o}at(e){let a=this.z;if(e<=a[0])return this.v[0];if(e>=a[a.length-1])return this.v[a.length-1];let o=this.seg(e),s=a[o+1]-a[o],r=(e-a[o])/s,n=r*r,i=n*r;return(2*i-3*n+1)*this.v[o]+(i-2*n+r)*s*this.m[o]+(-2*i+3*n)*this.v[o+1]+(i-n)*s*this.m[o+1]}d(e){let a=this.z;if(e<=a[0]||e>=a[a.length-1])return 0;let o=this.seg(e),s=a[o+1]-a[o],r=(e-a[o])/s,n=r*r;return((6*n-6*r)*this.v[o]+(3*n-4*r+1)*s*this.m[o]+(-6*n+6*r)*this.v[o+1]+(3*n-2*r)*s*this.m[o+1])/s}},Ft=new To([[-7e3,1900],[-4800,900],[-3200,380],[-2200,90],[-1500,-110],[-1150,-185],[-900,-150],[-600,-72],[-300,-18],[0,0],[260,-18],[460,-64],[610,-125],[740,-195],[900,-240],[1200,-215],[1700,-260],[2600,-420],[4200,-620],[6e3,-820],[8500,-1050],[11e3,-1300],[14e3,-1500]]),ng=new To([[-3e3,6],[-1350,8],[-1120,10],[-1e3,24],[-850,36],[-600,48],[-300,46],[0,43],[250,38],[450,30],[600,19],[700,8],[800,2],[1500,3],[6e3,3]]),ig=new To([[-3e3,9],[-1300,6],[-1060,3.5],[-900,3.4],[-700,4.4],[-400,5.2],[0,5.6],[300,6.1],[450,8],[600,14],[720,26],[860,38],[1500,30],[6e3,40]]),lg=new To([[-3e3,30],[-1e3,30],[-500,24],[0,22],[400,18],[700,14],[1500,14]]),cg=new To([[-7e3,0],[440,0],[650,45],[850,170],[1100,200],[2e3,140],[6e3,90]]),hg=new To([[-3e3,4],[-1100,3],[-900,2],[0,1.5],[400,2],[650,6],[850,24],[1100,30],[2e3,12]]),ug=new To([[-7e3,.8],[-2200,.7],[-1400,.42],[-1e3,.4],[-650,.72],[0,1],[700,1.1],[3e3,1.2]]),dg=[{name:"south",a:[-175,900],b:[-600,905],r0:135,r1:95,h0:165,h1:95,rough:1},{name:"north-horn",a:[-110,-1110],b:[-300,-1135],r0:80,r1:45,h0:12,h1:5,rough:1},{name:"south-1",a:[650,2900],b:[-980,3420],r0:430,r1:170,h0:390,h1:120,rough:1},{name:"south-2",a:[950,5600],b:[-1750,6550],r0:620,r1:240,h0:570,h1:170,rough:1},{name:"south-3",a:[1300,9200],b:[-2650,10650],r0:920,r1:360,h0:760,h1:230,rough:1},{name:"north-far",a:[900,-4600],b:[-420,-5250],r0:320,r1:130,h0:70,h1:22,rough:.7}],fg=(()=>{let t=[],e=(a,o,s,r)=>t.push({x:a,z:o,r:s,h:r});return e(-640,880,22,9),e(-610,840,12,4),e(-560,812,9,2.5),e(-680,930,30,16),e(-500,820,7,1.6),e(-450,800,6,1.2),e(-720,860,10,3),e(-395,790,8,.8),e(-330,760,5,.9),e(-290,742,4,.5),e(-330,-1120,14,4),e(-350,-1150,8,2),e(-300,-1090,7,1.5),e(-255,-1065,6,.8),e(-370,-1100,5,1),e(-220,-1040,4,.5),t})(),u0=(t,e,a)=>t<e?e:t>a?a:t,lt=(t,e,a)=>{let o=u0((a-t)/(e-t),0,1);return o*o*(3-2*o)},d0=(t,e,a)=>{let o=u0(.5+.5*(e-t)/a,0,1);return t*(1-o)+e*o+a*o*(1-o)},pg=2.8,mu=.09,uu=[14,40],mg=3,vg=.03,gg=1.8,xg=3,vu=.12,du=Math.pow(2/3*vu*31,3),wg=(t,e,a)=>-d0(-t,-e,a),_o={s:NaN,fade:0,c1:0,a1:0,c2:0,a2:0};Ts={on:!1,z:325,head:170,width:55,depth:12};Eg=.6,h0=[.15,.45],xu=17,_g=1,Xs=Math.PI*_g/xu,wu=t=>{let e=Math.sin(Math.PI*t);return(Math.sqrt(e*e+Xs*Xs)-Xs)/(Math.sqrt(1+Xs*Xs)-Xs)},Tg=(()=>{let t=0;for(let e=0;e<1e3;e++)t+=wu((e+.5)/1e3);return t/1e3})();Lg={};Zt=[-1e3,690],Ao=[-1060,735];yu=_s(Aa.getTime()),f0=2.55,je={...bu(0,yu+f0),eye:1.7},Su=bu(-10,yu+.35)});import*as Tu from"./vendor/three-0.187.0/three.module.js";var Yn,Fg,Ru,Qn,Eu,Dg,zg,Pg,Hg,Mo,_u,Ng,p0,Qr,Zn,Au=he(()=>{Yn=1/120,Fg=9.81,Ru=.7,Qn=2.2,Eu=.015,Dg=.025,zg=.01,Pg=.004,Hg=.0025,Mo={rate0:.25,rate1:.7,lift0:.002,lift1:.005,nod0:9e-4,nod1:.004},_u=.035,Ng=.003,p0=t=>{let e=Math.min(1,Math.max(0,t));return e*e*(3-2*e)},Qr=(t,e,a,o)=>t+(e-t)*(1-Math.exp(-o/a)),Zn=class{constructor({onStep:e=null}={}){this.enabled=!0,this.onStep=e,this.speed=0,this.stride=.5,this.heelAge=1,this.heelSize=0,this.exertion=0,this.breath=0,this.lean=0,this.crouch=0,this.amount=0,this._acc=0,this.offset={up:0,right:0,pitch:0,roll:0}}advance(e,a){this._acc=Math.min(this._acc+e,.25);let o=Math.floor(this._acc/Yn);this._acc-=o*Yn;let s=a.x-a.vx*e,r=a.z-a.vz*e;for(let n=0;n<o;n++){let i=e>0?Math.min(1,((n+1)*Yn+this._acc)/e):1;this._step(Yn,a,s+(a.x-s)*i,r+(a.z-r)*i)}return this._pose(),this.offset}_step(e,a,o,s){let r=Math.hypot(a.vx,a.vz);this.speed=Qr(this.speed,a.fly?0:r,.12,e),this.amount=Qr(this.amount,a.fly||!this.enabled?0:1,.25,e),this.crouch=this.enabled?Qr(this.crouch,a.crouch&&!a.fly?1:0,.07,e):a.crouch&&!a.fly?1:0;let n=p0((this.speed-.8)/7);this.exertion=Qr(this.exertion,n,n>this.exertion?6:20,e),this.breath+=e*(Mo.rate0+(Mo.rate1-Mo.rate0)*this.exertion);let i=Tu.MathUtils.clamp(.5*Math.atan(this.speed*(a.turn||0)/Fg),-_u,_u);if(this.lean=Qr(this.lean,a.fly?0:i,.15,e),this.heelAge+=e,a.fly||this.speed<.05)return;let l=(1.6+.3*Math.min(this.speed,6))*(1-.3*this.crouch),c=Math.floor(this.stride);if(this.stride+=l*e,Math.floor(this.stride)!==c){this.heelAge=0,this.heelSize=Math.min(2,this.speed/Qn);let h=Math.floor(this.stride)%2?1:-1;this.onStep?.({x:o+h*.1*(a.rightX??0),z:s+h*.1*(a.rightZ??0),foot:h,speed:this.speed,crouch:this.crouch})}}_pose(){let e=this.offset,a=this.amount;if(a<1e-4){e.up=e.right=e.pitch=e.roll=0;return}let o=this.speed,s=p0(o/Qn),r=p0((o-Qn)/(9-Qn)),n=1-.4*this.crouch,i=2*Math.PI*(this.stride-.15*r),l=(Eu+(Dg-Eu)*r)*s*n,c=-Math.sin(Math.PI*this.stride),h=zg*s*n*c,u=this.heelAge,d=this.heelSize*Math.exp(-u*22)*Math.sin(2*Math.PI*7*u),f=this.exertion,p=Math.sin(2*Math.PI*this.breath),m=(Mo.lift0+(Mo.lift1-Mo.lift0)*f)*p,x=(Mo.nod0+(Mo.nod1-Mo.nod0)*f)*p;e.up=a*(-l*Math.cos(i)-Pg*d+m),e.right=a*h,e.pitch=a*(-Hg*d+x),e.roll=a*(this.lean+Ng*s*c)}}});import*as mo from"./vendor/three-0.187.0/three.module.js";function ei(t,e,a=new mo.Vector3){let o=t*Jn,s=e*Jn;return a.set(Math.cos(s)*Math.sin(o),Math.sin(s),-Math.cos(s)*Math.cos(o))}function Mu(t,e){let a=Og,o=ku;if(De(a,t)>=e)return a;if(De(o,t)<=e)return o;for(let s=0;s<40;s++){let r=.5*(a+o);De(r,t)<e?a=r:o=r}return Math.round(50*(a+o))/100}function m0(t,e){let a=Ys[t];if(!a||a.fly)return a;if(t==="At the waterline")return{...a,x:Mu(a.z,e+Wg)};let o=Mu(je.z,e+f0);return a.x===je.x&&a.z===je.z?{...a,x:o}:{...a,x:Math.min(ku,Math.max(a.x,o+Bg))}}var Jn,Ys,Cu,Wg,Og,ku,Bg,ti,v0=he(()=>{Rt();Au();Jn=Math.PI/180;Ys={"West, into the sun":{x:je.x,z:je.z,yaw:248,pitch:1.5,fov:55,fly:!1},"North along the crescent":{x:je.x,z:je.z,yaw:325,pitch:1,fov:55,fly:!1},"South to the headland":{x:je.x,z:je.z,yaw:200,pitch:3,fov:55,fly:!1},"Behind: hills and rays":{x:26,z:0,yaw:62,pitch:12,fov:65,fly:!1},"Overhead rays":{x:je.x,z:je.z,yaw:236,pitch:55,fov:80,fly:!1},"At the waterline":{...Su,yaw:255,pitch:-4,fov:55,fly:!1},"Aerial: the wave field":{x:450,y:650,z:-150,yaw:250,pitch:-38,fov:55,fly:!0}},Cu=Object.fromEntries(Object.entries(Ys).filter(([,t])=>!t.fly)),Wg=.35,Og=-45,ku=40,Bg=4;ti=class{constructor(e,a,{allowFly:o=!0,allowRun:s=!0,onStep:r=null}={}){this.allowFly=o,this.allowRun=s,this.camera=e,this.dom=a,this.yaw=248,this.pitch=1.5,this.fly=!1,this.eye=je.eye,this.keys=new Set,this.speed=2.2,this.enabled=!0,this.sensitivity=.12,this.locked=!1,this.crouched=!1,this.moving=!1,this.feel=new Zn({onStep:l=>this.onStep?.(l)}),this.onStep=r;let n=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null;this._headMotion=null,this.feel.enabled=!n?.matches,this._applied=new mo.Vector3,this._shown=null,this._lastYaw=null,this._abort=new AbortController;let i=this._abort.signal;a.addEventListener("click",()=>{this.enabled&&!this.locked&&this.lock()},{signal:i}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===a,this.locked||this.keys.clear()},{signal:i}),document.addEventListener("mousemove",l=>{if(!this.locked)return;let c=this.sensitivity*e.fov/55;this.yaw+=l.movementX*c,this.pitch=mo.MathUtils.clamp(this.pitch-l.movementY*c,-85,85)},{signal:i}),a.addEventListener("wheel",l=>{this.enabled&&(e.fov=mo.MathUtils.clamp(e.fov*Math.exp(l.deltaY*.001),10,100),e.updateProjectionMatrix(),l.preventDefault())},{passive:!1,signal:i}),n?.addEventListener?.("change",()=>{this._headMotion==null&&(this.feel.enabled=!n.matches)},{signal:i}),addEventListener("keydown",l=>{!this.enabled||l.target.closest&&l.target.closest(".lil-gui")||(this.keys.add(l.code),l.code==="KeyF"&&this.allowFly&&this.setFly(!this.fly),l.code==="KeyC"&&!l.repeat&&!l.ctrlKey&&!l.metaKey&&(this.crouched=!this.crouched))},{signal:i}),addEventListener("keyup",l=>this.keys.delete(l.code),{signal:i}),addEventListener("blur",()=>this.keys.clear(),{signal:i})}get headMotion(){return this.feel.enabled}set headMotion(e){this._headMotion=e;let a=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;this.feel.enabled=e==null?!a:!!e}dispose(){this._abort.abort(),this.locked&&document.exitPointerLock()}lock(){let e=this.dom.requestPointerLock({unadjustedMovement:!0});e&&e.catch&&e.catch(()=>this.dom.requestPointerLock())}setFly(e){this.fly=e&&this.allowFly,e||(this.camera.position.y=De(this.camera.position.x,this.camera.position.z)+this.eye)}apply(e){let a=this.camera.position;this._shown=null,this._lastYaw=null,this.fly=!!e.fly&&this.allowFly,a.set(e.x,this.fly&&e.y!=null?e.y:De(e.x,e.z)+this.eye,e.z),this.yaw=e.yaw,this.pitch=e.pitch,e.fov&&(this.camera.fov=e.fov,this.camera.updateProjectionMatrix()),this.update(0)}update(e){let a=this.camera,o=a.position;this._shown&&o.equals(this._shown)&&o.sub(this._applied);let s=this.feel,r=ei(this.yaw,this.fly?this.pitch:0),n=new mo.Vector3(-r.z,0,r.x).normalize(),i=new mo.Vector3;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&i.add(r),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&i.sub(r),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&i.add(n),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&i.sub(n),this.fly&&this.keys.has("KeyE")&&(i.y+=1),this.fly&&this.keys.has("KeyQ")&&(i.y-=1);let l=o.x,c=o.z;if(this.moving=i.lengthSq()>0,this.moving){let f=this.allowRun&&(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")),p=this.fly?f?400:60:(f?9:this.speed)*(1-.55*s.crouch);o.addScaledVector(i.normalize(),p*e)}let h=this.yaw*Jn,u=this._lastYaw==null||!(e>0)?0:mo.MathUtils.clamp((h-this._lastYaw)/e,-6,6);this._lastYaw=h;let d=s.advance(e,{vx:e>0?(o.x-l)/e:0,vz:e>0?(o.z-c)/e:0,turn:u,fly:this.fly,crouch:this.crouched,x:o.x,z:o.z,rightX:n.x,rightZ:n.z});this.fly?o.y=Math.max(o.y,De(o.x,o.z)+1):o.y=De(o.x,o.z)+this.eye-Ru*s.crouch,this._applied.set(n.x*d.right,d.up,n.z*d.right),o.add(this._applied),(this._shown??=new mo.Vector3).copy(o),a.up.set(0,1,0),a.lookAt(o.clone().add(ei(this.yaw,this.pitch+d.pitch/Jn))),d.roll&&a.rotateZ(-d.roll)}}});function Lu(){let t=0,e=null,a=()=>performance.now()/1e3;return{now:()=>(e??a())-t,stop(){e==null&&(e=a())},resume(){e!=null&&(t+=a()-e,e=null)},get stopped(){return e!=null}}}var $o,mt,Zr=he(()=>{$o=t=>t<0?0:t>1?1:t,mt=t=>(t=$o(t),t*t*(3-2*t))});function Vg(t){if(t.getElementById("sg-intro-style"))return;for(let[a,o,s]of[["preconnect","https://fonts.googleapis.com"],["preconnect","https://fonts.gstatic.com",!0],["stylesheet",Gg]]){let r=t.createElement("link");r.rel=a,r.href=o,s&&(r.crossOrigin=""),t.head.append(r)}let e=t.createElement("style");e.id="sg-intro-style",e.textContent=Ig,t.head.append(e)}function Fu(t){let e=t.ownerDocument;Vg(e);let a=e.createElement("div");return a.className="sgo",a.innerHTML=Ug,t.append(a),{root:a,$:s=>a.querySelector("#sg-"+s)}}var Gg,Ig,Ug,Du=he(()=>{Gg="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;700&family=IBM+Plex+Mono:wght@400;600&family=IBM+Plex+Sans:wght@400;600&display=swap",Ig=`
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
.sgo .notes dd{margin:0;color:var(--sg-prose);max-width:62ch}
@container sgo (max-width:480px){.sgo .watch{grid-template-columns:repeat(3,minmax(0,1fr))}.sgo .watch div:nth-child(4){border-left:0}.sgo .watch div:nth-child(n+4){border-top:1px solid var(--sg-line)}.sgo .notes .n{grid-template-columns:minmax(0,1fr);gap:2px}}
@media (prefers-reduced-motion:reduce){.sgo .key{transition:none}.sgo{transition:none}}
.sgo .mem,.sgo .mem i,.sgo .mem b,.sgo .sound{transition:color calc(10s / var(--sg-speed)) ease,background-color calc(10s / var(--sg-speed)) ease,border-color calc(10s / var(--sg-speed)) ease}
.sgo.dream .mem{color:var(--sg-muted)}
.sgo.dream .mem i{background:#ffffff1f}
.sgo.dream .mem b{background:var(--sg-key)}
.sgo.dream .sound{border-color:#ffffff33}
.sgo.dream .listing,.sgo.dream .watch{backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.sgo.dream h1{text-shadow:0 0 22px #a6dcec55}
`,Ug=`
<div class="sg-bgfill" data-sg-part="background"></div>
<div class="sg-smear" data-sg-part="smear"><canvas id="sg-bgsmear" aria-hidden="true"></canvas></div>
<div class="sgo-scroll">
<div class="wrap">
  <header data-sg-part="header">
    <div>
      <p class="eyebrow" id="sg-eyebrow">Atari 400/800 \xB7 BASIC type-in</p>
      <h1 id="sg-title">Seagull Over Ocean</h1>
    </div>
    <p class="sub"><span id="sg-subText">Your listing, running on a small emulation of the GRAPHICS 1 screen and the POKEY sound chip, beside the beach it became in an eight-year-old's head. Leave it on As imagined and the memory keeps filling in.</span> The listing is from the <a href="https://archive.org/details/atari-basic-reference-manual/page/n116/mode/1up" target="_blank" rel="noopener">Atari BASIC Reference Manual on the Internet Archive</a>.</p>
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
`});function ia(t){if(g0.has(t))return g0.get(t);let e=t>>4,a=t>>1&7,o=a===0?e?.08:0:.06+a*.134,s=e?.2:0,r=((e-1)*24-20)*Math.PI/180,n=s*Math.cos(r),i=s*Math.sin(r),l=f=>Math.round(255*Math.min(1,Math.max(0,f))),c=l(o+.956*n+.621*i),h=l(o-.272*n-.647*i),u=l(o-1.106*n+1.703*i),d=(255<<24|u<<16|h<<8|c)>>>0;return g0.set(t,d),d}function ai(t){return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Hu(t,e){let a=t.disp={mode:0,chbas:224,colpf:x0.slice(),colbk:0,gr1:new Uint8Array(400),gr0:Qs(24),tw:Qs(4),cursor:null,bird:null};t.dirty=!0;function o(N,F,L){let B=N[F];for(let T=0;T<L.length&&2+T<40;T++)B[2+T]=L.charCodeAt(T)}function s(N){let F=N&128;return N&=127,(N<32?N+64:N<96?N-32:N)|F}function r(N,F,L){for(let B=0;B<L.length;B++){let T=N+B;T<20&&F<20&&(a.gr1[F*20+T]=s(L.charCodeAt(B)))}}function n(N,F){a.mode=0,a.gr0=Qs(24),N.forEach((L,B)=>o(a.gr0,B,L)),a.cursor=F==null?null:{row:F,col:2}}function i(){a.bird=null,a.mode=1,a.gr1.fill(0),a.chbas=224,a.colpf=x0.slice(),a.colbk=0,a.tw=Qs(4),a.cursor={row:0,col:2}}function l(){a.colpf=x0.slice(),a.colbk=0,a.chbas=224}let c=document.createElement("canvas");c.width=fa,c.height=jo;let h=c.getContext("2d"),u=h.createImageData(fa,jo),d=new Uint32Array(u.data.buffer),f=new Uint32Array(fa*jo),p=new Uint32Array(fa*jo),m=d,x=e.getContext("2d");function w(N,F,L,B,T){for(let P=F;P<F+B;P++){if(P<0||P>=jo)continue;let E=P*fa;for(let S=N;S<N+L;S++)S>=0&&S<fa&&(m[E+S]=T)}}function g(N,F,L,B,T){let P=Pu[L];if(P)for(let E=0;E<8;E++){let S=P[E];if(!S)continue;let k=(F+E)*fa+N;for(let O=0;O<8;O++)if(S&128>>O)for(let K=0;K<T;K++)m[k+O*T+K]=B}}function v(N,F,L){let B=ia(a.colpf[2]),T=ia(a.colpf[2]&240|a.colpf[1]&14);w(Co,F,320,L*8,B);for(let P=0;P<L;P++)for(let E=0;E<40;E++){let S=N[P][E];S!==32&&g(Co+E*8,F+P*8,S,T,1)}a.cursor&&w(Co+a.cursor.col*8,F+a.cursor.row*8,8,8,T)}t.waveT=0,t.waveL=1,t.wetMax=1,t.gpos=null,t.flapV=0,t.glideAmt=0,t.bobV=0;function y(N,F){t.waveL+=($o((10-t.waveT)/10)-t.waveL)*(1-Math.exp(-F*4)),t.wetMax=Math.max(t.waveL,t.wetMax-F*.08);let L=a.bird;if(!L)t.gpos=null;else{let T=Co+L.c*16+16,P=ba+L.r*8+4;t.gpos||(t.gpos={x:T,y:P,vx:0});let E=t.gpos,S=1-Math.exp(-F*1.4),k=E.x+(T-E.x)*S;F>0&&(E.vx+=((k-E.x)/F-E.vx)*.1),E.x=k,E.y+=(P-E.y)*S}let B=t.reduceMotion?0:N;t.glideAmt=Math.max(0,Math.sin(B*.5)),t.flapV=Math.sin(B*6.5)*(1-.85*t.glideAmt)+.15*t.glideAmt,t.bobV=Math.sin(B*6.5+1.4)*1.3*(1-t.glideAmt)}let b=ai(1986),A=[130,132,132,134,134,150,150,152,152,152,154,154,154],M=[132,132,148,148,150,150,166,166,166,168,168,184,184,184],R=[24,26,28,28,28,26,26,24],_=N=>N===103?156:N<104?A[N>>3]:N<160?M[N-104>>2]:R[N-160>>2],C=Array.from({length:80},()=>{let N=106+Math.floor(b()*50);return{x:Math.floor(b()*158),y:N,len:1+Math.floor((N-104)/18),ph:b()*6.283,sp:.7+b()*1.1}}),I=Array.from({length:90},()=>({x:Math.floor(b()*192)-16,y:163+Math.floor(b()*29),c:b()<.5?20:30}));function z(N,F,L){let B=new Uint8Array(N*F),T=F-Math.max(2,Math.round(F*.28));for(let P=0;P<F;P++)for(let E=0;E<N;E++)for(let[S,k,O]of L){let K=(E-S)/O,Z=(P-k)/(O*1.65);if(K*K+Z*Z<=1){B[P*N+E]=P>=T?2:1;break}}return{w:N,h:F,m:B}}let G=[{c:z(34,16,[[6,12,4],[13,10,6],[21,10,6],[28,12,4.5]]),y:16,x0:30,sp:1.5},{c:z(24,11,[[5,8,3.5],[11,7,4.5],[18,8,4]]),y:42,x0:130,sp:.8},{c:z(44,18,[[6,13,4.5],[14,11,6.5],[24,12,7],[33,12,6],[39,14,4]]),y:62,x0:95,sp:1.1}];function U(N){let F=t.reduceMotion?0:N*.6,L=ia(14),B=ia(156),T=t.waveL,P=t.wetMax;w(0,0,fa,ba,ia(A[0]));for(let k=0;k<192;k++)w(0,ba+k,fa,1,ia(_(k)));w(0,ba+192,fa,jo-ba-192,ia(R[R.length-1]));for(let k of I)w(Co+k.x*2,ba+k.y,2,1,ia(k.c));for(let k=-16;k<176;k++){let O=1.6*Math.sin(k*.09+F*.7)+Math.sin(k*.23-F*.9),K=Math.round(161+T*15+O),Z=Math.round(161+P*15+O*.6);for(let H=160;H<=Math.min(191,Math.max(K,Z));H++){let X=H<K-1?H<165?168:170:H<=K?14:22;w(Co+k*2,ba+H,2,1,ia(X))}}for(let k of C){let O=Math.sin(F*k.sp+k.ph);O>.6-.45*T&&w(Co+k.x*2,ba+k.y,k.len*2,1,O>.85?L:B)}for(let k=0;k<160;k++)Math.sin(k*1.7+F*2.1)+Math.sin(k*.53-F*1.3)>1.2-T*1.4&&w(Co+k*2,ba+156+k*7%3,2,1,L);let E=ia(14),S=ia(10);for(let k of G){let{w:O,h:K,m:Z}=k.c,H=192+O,X=Math.floor(((k.x0-F*k.sp)%H+H)%H-O);for(let ie=0;ie<K;ie++)for(let le=0;le<O;le++){let Q=Z[ie*O+le];if(!Q)continue;let te=(X+le)*2;te<0||te>=fa||w(te,ba+k.y+ie,2,1,Q===1?E:S)}}Y()}function W(N,F,L){N>=0&&N<fa&&F>=0&&F<jo&&(m[F*fa+N]=L)}function q(N,F,L,B,T,P){let E=Math.max(Math.abs(L-N),Math.abs(B-F),1);for(let S=0;S<=E;S++){let k=Math.round(N+(L-N)*S/E),O=Math.round(F+(B-F)*S/E);W(k,O,T),P&&W(k,O+1,T)}}function Y(){let N=t.gpos;if(!N)return;let F=Math.round(N.x),L=Math.round(N.y+t.bobV),B=t.flapV,T=ia(12),P=ia(4),E=ia(14);for(let S of[-1,1]){let k=F+S*7,O=Math.round(L-2-B*4),K=F+S*15,Z=Math.round(O+2-B*3);q(F+S*2,L,k,O,T,!0),q(k,O,K,Z,T,!1),q(F+S*12,Math.round(O+(Z-O)*.6),K,Z,P,!1)}w(F-3,L-1,7,3,E)}function j(N,F){if(N?U(F):m.fill(ia(a.colbk)),a.mode===1){let L=a.chbas===226?64:0;for(let B=0;B<20;B++)for(let T=0;T<20;T++){let P=a.gr1[B*20+T],E=L+(P&63),S=E<64?E+32:E<96?E-64:E;S!==32&&!(N&&(S===0||S===6||S===7||S===18))&&g(Co+T*16,ba+B*8,S,ia(a.colpf[P>>6]),2)}(!N||a.tw.some(B=>B.some(T=>T!==32)))&&v(a.tw,ba+160,4)}else v(a.gr0,ba,24)}let V=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];function ee(N){for(let F=0;F<jo;F++){let L=Math.min(1,Math.abs(F-(ba+104))/112)*.45,B=(F&3)*4;for(let T=0;T<fa;T++){let P=F*fa+T,E=V[B+(T>>1&3)]/16*.55+L,S=(N*1.25-E)*5;if(S<=0)d[P]=f[P];else if(S>=1)d[P]=p[P];else{let k=f[P],O=p[P],K=1-S,Z=(k&255)*K+(O&255)*S,H=(k>>8&255)*K+(O>>8&255)*S,X=(k>>16&255)*K+(O>>16&255)*S;d[P]=(255<<24|X<<16|H<<8|Z)>>>0}}}}function re(N,F){a.mode!==1||F<=0?(m=d,j(!1,N)):F>=1?(m=d,j(!0,N)):(m=f,j(!1,N),m=p,j(!0,N),ee(F),m=d),h.putImageData(u,0,0),x.imageSmoothingEnabled=!1,x.drawImage(c,0,0,768,480),x.fillStyle="rgba(0,0,0,0.26)";for(let L=1;L<480;L+=2)x.fillRect(0,L,768,1);t.dirty=!1}return{disp:a,putText:o,gr1Print:r,readyScreen:n,graphics1:i,resetColors:l,updateDynamics:y,render:re}}var Pu,Jr,zu,g0,fa,jo,Co,ba,x0,Qs,oi=he(()=>{Zr();Pu={},Jr=(t,e)=>Pu[t]=e.split(" ").map(a=>parseInt(a,16));Jr(0,"00 36 7F 7F 3E 1C 08 00");Jr(6,"03 07 0E 1C 38 70 E0 C0");Jr(7,"C0 E0 70 38 1C 0E 07 03");Jr(18,"00 00 00 FF FF 00 00 00");zu={A:"00 18 3C 66 66 7E 66 00",B:"00 7C 66 7C 66 66 7C 00",C:"00 3C 66 60 60 66 3C 00",D:"00 78 6C 66 66 6C 78 00",E:"00 7E 60 7C 60 60 7E 00",F:"00 7E 60 7C 60 60 60 00",G:"00 3E 60 60 6E 66 3E 00",H:"00 66 66 7E 66 66 66 00",I:"00 7E 18 18 18 18 7E 00",J:"00 06 06 06 06 66 3C 00",K:"00 66 6C 78 78 6C 66 00",L:"00 60 60 60 60 60 7E 00",M:"00 63 77 7F 6B 63 63 00",N:"00 66 76 7E 7E 6E 66 00",O:"00 3C 66 66 66 66 3C 00",P:"00 7C 66 66 7C 60 60 00",Q:"00 3C 66 66 66 6C 36 00",R:"00 7C 66 66 7C 6C 66 00",S:"00 3C 60 3C 06 06 3C 00",T:"00 7E 18 18 18 18 18 00",U:"00 66 66 66 66 66 7E 00",V:"00 66 66 66 66 3C 18 00",W:"00 63 63 6B 7F 77 63 00",X:"00 66 66 3C 3C 66 66 00",Y:"00 66 66 3C 18 18 18 00",Z:"00 7E 0C 18 30 60 7E 00",0:"00 3C 66 6E 76 66 3C 00",1:"00 18 38 18 18 18 7E 00",2:"00 3C 66 0C 18 30 7E 00",3:"00 7E 0C 18 0C 66 3C 00",4:"00 0C 1C 3C 6C 7E 0C 00",5:"00 7E 60 7C 06 66 3C 00",6:"00 3C 60 7C 66 66 3C 00",7:"00 7E 06 0C 18 30 30 00",8:"00 3C 66 3C 66 66 3C 00",9:"00 3C 66 3E 06 0C 38 00",a:"00 00 3C 06 3E 66 3E 00",c:"00 00 3C 60 60 60 3C 00",e:"00 00 3C 66 7E 60 3C 00",h:"00 60 60 7C 66 66 66 00",n:"00 00 7C 66 66 66 66 00",o:"00 00 3C 66 66 66 3C 00",t:"00 18 7E 18 18 18 0E 00"};for(let t in zu)Jr(t.charCodeAt(0),zu[t]);g0=new Map;fa=384,jo=240,Co=32,ba=24,x0=[40,202,148,70],Qs=t=>Array.from({length:t},()=>new Array(40).fill(32))});function Nu(t,e,a,o){let{disp:s}=e,r=new Zs,n=t.sndQ,i=new Zs,l=o("list"),c={};for(let[T,P]of w0){let E=document.createElement("span");E.className="ln";let S=document.createElement("b");S.textContent=T,E.append(S," "+P),l.append(E),c[T]=E}let h={T:0,ROW:0,COL:0,FLAG:0},u=0,d=!1,f=null,p=null,m=null,x=()=>1+Math.min(1,t.depth),w=T=>r.push({t:u,fn:T}),g=(T,P,E,S)=>n.push({t:u,ch:T,f:P&255,c:(E&14)<<4|S&15}),v=()=>Math.random(),y="\x07",b=!0;function*A(){if(yield[120,4.5],v()>.8){yield[120,2];for(let T=10;T>=5;T--)g(1,b?T:0,10,Math.floor(v()*10)),yield[120,8.5*x()];g(1,0,0,0),yield[120,4.5]}}function*M(){if(yield[175,4.5],v()>.8){yield[175,2];for(let T=10;T>=5;T--)g(1,T,10,8),yield[175,5.5*x()];g(1,0,0,0),yield[175,4.5]}}function*R(){let T=v()>.5;if(yield[300,4.5],T)return;yield[310,3.5];{let S=h.COL,k=h.ROW;w(()=>e.gr1Print(S,k,"  "))}yield[320,6];let P=Math.floor(v()*3)-1;yield[330,6.5];let E=Math.floor(v()*3)-1;yield[340,6.5],h.ROW+=P,yield[350,3],h.ROW===0&&(h.ROW=1),yield[360,3],h.ROW===20&&(h.ROW=19),yield[370,3],h.COL+=E,yield[380,3],h.COL===0&&(h.COL=1),yield[390,3],h.COL>18&&(h.COL=18),yield[400,3],yield[410,2]}function*_(){yield[200,2.5],yield*R(),yield[210,3.5];{let T=h.COL,P=h.ROW,E=h.FLAG;w(()=>{e.gr1Print(T,P,y.slice(E-1,E+1)),s.bird={c:T,r:P}})}yield[220,7],h.FLAG+=2,h.FLAG===5&&(h.FLAG=1),yield[230,5],yield[240,2]}function*C(){for(w(()=>e.readyScreen(["READY","RUN"],null)),yield[null,350],yield[10,4],yield[20,4],h.FLAG=1,h.ROW=10,h.COL=10,yield[30,6],w(e.graphics1),yield[40,40],w(()=>{s.chbas=226}),yield[40,4],yield[40,4],w(()=>{s.colpf[0]=0}),yield[50,4],w(()=>{s.colpf[1]=142}),yield[50,4],w(()=>e.gr1Print(0,0,"     the ocean")),yield[60,10];;){for(yield[70,7],yield[80,4],yield[90,3],h.T=0;h.T<=10;h.T++){g(0,h.T,8,4),yield[100,5],yield[110,2];for(let T=1;T<=50;T++)yield[110,1.8];yield*A(),yield[130,2.5],yield*_(),yield[140,3]}for(yield[150,3],h.T=10;h.T>=0;h.T--){g(0,h.T,8,4),yield[160,5],yield[170,2];for(let T=1;T<=50;T++)yield[170,1.8];yield*M(),yield[180,2];for(let T=1;T<=10;T++)yield[180,1.8];yield[185,2.5],yield*_(),yield[190,3]}yield[195,2]}}function I(){let T=f.next();if(T.done){d=!1;return}let[P,E]=T.value;P!==null&&P!==p&&(i.push({t:u,ln:P,v:{...h}}),p=P),u+=E/1e3*(1+1.2*Math.min(1,t.depth))}function z(){if(!d)return;let T=t.now();u<T-.5&&(u=T);let P=0;for(;d&&u<T+qg&&P++<2e4;)I()}let G=o("wL"),U=o("wT"),W=o("wR"),q=o("wC"),Y=o("wF"),j=o("state");function V(T){m!==null&&c[m]&&(c[m].className="ln"),m=T?T.ln:null,T?(c[T.ln].className="ln on",t.waveT=T.v.T,G.textContent=T.ln,U.textContent=T.v.T,W.textContent=T.v.ROW,q.textContent=T.v.COL,Y.textContent=T.v.FLAG):G.textContent=U.textContent=W.textContent=q.textContent=Y.textContent="\u2013"}function ee(T){j.innerHTML="<strong></strong>",j.firstChild.textContent=T}function re(T){for(;r.peek()&&r.peek().t<=T;)r.shift().fn(),t.dirty=!0;let P=null;for(;i.peek()&&i.peek().t<=T;)P=i.shift();if(P&&V(P),!a.audioActive)for(;n.peek()&&n.peek().t<=T;)a.applySnd(n.shift())}function N(){r.clear(),n.clear(),i.clear(),a.silence(),h.T=0,h.ROW=0,h.COL=0,h.FLAG=0,f=C(),p=null,u=t.now()+.02,d=!0,V(null),ee("Running"),z()}function F(){if(!d)return;let T=t.now();re(T),d=!1,r.clear(),i.clear(),n.cutAfter(T);let P=m||10,E="STOPPED AT LINE "+P;s.mode===1&&t.depth>.5?e.readyScreen([E,"","READY"],null):s.mode===1?(s.tw=Qs(4),e.putText(s.tw,0,E),e.putText(s.tw,2,"READY"),s.cursor=null):(e.putText(s.gr0,3,E),e.putText(s.gr0,5,"READY")),t.dirty=!0,c[P]&&(c[P].className="ln stop"),ee("Stopped at "+P)}function L(){d=!1,r.clear(),n.clear(),i.clear(),a.silence(),e.resetColors(),e.readyScreen(["READY"],1),t.dirty=!0,V(null),ee("Ready")}function B(T){b=T}return o("kRun").addEventListener("click",N),o("kBreak").addEventListener("click",F),o("kReset").addEventListener("click",L),{lineEls:c,pump:z,flush:re,run:N,setFix:B}}var qg,w0,Zs,b0=he(()=>{oi();qg=.35,w0=[[10,"DIM BIRD$(4)"],[20,'BIRD$="\u2572\u2571\u2500\u2500"'],[30,"FLAG=1:ROW=10:COL=10"],[40,"GRAPHICS 1:POKE 756,226:POKE 752,1"],[50,"SETCOLOR 0,0,0:SETCOLOR 1,8,14"],[60,'PRINT #6;"     the ocean"'],[70,"R=INT(RND(0)*11)"],[80,"POSITION 17,17"],[90,"FOR T=0 TO 10"],[100,"SOUND 0,T,8,4"],[110,"FOR A=1 TO 50:NEXT A"],[120,"IF RND(0)>0.8 THEN FOR D=10 TO 5 STEP -1:SOUND 1,0,10,INT(RND(0)*10):NEXT D:SOUND 1,0,0,0"],[130,"GOSUB 200"],[140,"NEXT T"],[150,"FOR T=10 TO 0 STEP -1"],[160,"SOUND 0,T,8,4"],[170,"FOR A=1 TO 50:NEXT A"],[175,"IF RND(0)>0.8 THEN FOR D=10 TO 5 STEP -1:SOUND 1,D,10,8:NEXT D:SOUND 1,0,0,0"],[180,"FOR H=1 TO 10:NEXT H"],[185,"GOSUB 200"],[190,"NEXT T"],[195,"GOTO 70"],[200,"GOSUB 300"],[210,"POSITION COL,ROW"],[220,"PRINT #6;BIRD$(FLAG,FLAG+1)"],[230,"FLAG=FLAG+2:IF FLAG=5 THEN FLAG=1"],[240,"RETURN"],[300,"IF RND(0)>0.5 THEN RETURN"],[310,"POSITION COL,ROW"],[320,'PRINT #6;"  "'],[330,"A=INT(RND(0)*3)-1"],[340,"B=INT(RND(0)*3)-1"],[350,"ROW=ROW+A"],[360,"IF ROW=0 THEN ROW=1"],[370,"IF ROW=20 THEN ROW=19"],[380,"COL=COL+B"],[390,"IF COL=0 THEN COL=1"],[400,"IF COL>18 THEN COL=18"],[410,"RETURN"]],Zs=class{constructor(){this.a=[],this.h=0}push(e){this.a.push(e)}peek(){return this.a[this.h]}shift(){let e=this.a[this.h++];return this.h>2048&&(this.a=this.a.slice(this.h),this.h=0),e}clear(){this.a=[],this.h=0}cutAfter(e){this.a=this.a.slice(this.h).filter(a=>a.t<=e),this.h=0}}});function Ou(t,{button:e,label:a,external:o=!1}){let s=[0,1,2,3].map(()=>({f:0,c:0})),r=[0,1,2,3].map(()=>({clk:0,out:0})),n=!1,i=null,l=null,c=null,h=null,u=!1,d=!1,f=null,p=new Set,m=1,x=!1,w=null,g=0,v=0,y=0,b=-99,A=0;function M(){if(w||!u||y-b<A)return;b=y,A=5+Math.random()*8+6*t.aRich;let W=760+Math.random()*220,q=Math.random()<.5?1:Math.random()<.6?2:3,Y=[],j=0,V=1+2.2*t.aDeep;for(let ee=0;ee<q;ee++){let re=(ee===0?.4+Math.random()*.15:.2+Math.random()*.08)*V;Y.push({s:j,dur:re,f0:W*(ee?.94:1)}),j+=re+(.08+Math.random()*.05)*V}g=0,w=Y}function R(W){W.ch===1&&!(s[1].c&15)&&W.c&15&&M(),s[W.ch].f=W.f,s[W.ch].c=W.c}function _(){s.forEach(W=>{W.f=0,W.c=0})}let C=2654435769;function I(){return C^=C<<13,C^=C>>>17,C^=C<<5,C&1}function z(W){let q=i.sampleRate,Y=4,j=63921/(q*Y),V=1/q,ee=1-Math.exp(-2*Math.PI*9e3/q),re=be=>1-Math.exp(-V/be),N=re(.7),F=re(.3),L=re(.08),B=re(2),T=re(1.5),P=1-Math.exp(-2*Math.PI*900/q),E=0,S=0,k=0,O=0,K=0,Z=0,H=0,X=0,ie=0,le=0,Q=0,te=0,ne=0,pe=0,Ee=0,Fe=0,se=10,xe=!0,fe=y0[0].map((be,pt)=>({f:Wu(be),ph1:Math.random()*6.28,ph2:Math.random()*6.28,pan:pt%2?.75:.25})),_e=0,Pe=0,Qe=0,Ye=0,ke=0,Ue=Math.ceil(q*1.2),$=new Float32Array(Ue),ve=new Float32Array(Ue),me=0,D=0,J=0,de=0,we=0,ge=0,ce=0,ue=Math.floor(q*.47),Ce=Math.floor(q*.71),Le=q/44100,Me=.87,ot=be=>({b:new Float32Array(Math.floor(be*Le)),i:0,f:0}),He=be=>({b:new Float32Array(Math.floor(be*Le)),i:0}),Ze=[1116,1277,1422,1557].map(ot),Je=[1139,1300,1445,1580].map(ot),bt=[556,441].map(He),Bt=[579,464].map(He),Ba=(be,pt)=>{let yt=be.b[be.i];return be.f=yt*.7+be.f*.3,be.b[be.i]=pt+be.f*Me,++be.i>=be.b.length&&(be.i=0),yt},fo=(be,pt)=>{let yt=be.b[be.i],_a=-pt+yt;return be.b[be.i]=pt+yt*.5,++be.i>=be.b.length&&(be.i=0),_a};h=i.createScriptProcessor(2048,1,2),l=i.createGain(),l.gain.value=0,c=i.createGain(),c.gain.value=m;let ao=t.sndQ;h.onaudioprocess=be=>{let pt=be.outputBuffer.getChannelData(0),yt=be.outputBuffer.getChannelData(1),_a=pt.length,ua=i.currentTime-t.now();f=f==null?ua:f*.95+ua*.05;let ms=i.outputLatency||i.baseLatency||.03,vs=(be.playbackTime||i.currentTime)-f+ms;u=!0;let gs=t.gullPan;for(let po=0;po<_a;po++){let Ga=vs+po*V;for(y=Ga;ao.peek()&&ao.peek().t<=Ga;)R(ao.shift());Z+=(t.aMix-Z)*L,H+=(t.aRich-H)*L,X+=(t.aDeep-X)*L,Me=.87+.08*X;let st=Math.cos(Z*1.5708),ft=Math.sin(Z*1.5708),St=0,Vt=0;if(st>.001){let kt=0;for(let rt=0;rt<Y;rt++)for(let Ta=0;Ta<4;Ta++){let oo=s[Ta],Bo=oo.c&15;if(!Bo)continue;let Ia=r[Ta],Go=oo.f+1;for(Ia.clk+=j;Ia.clk>=Go;)Ia.clk-=Go,oo.c>>4&2?Ia.out^=1:Ia.out=I();kt+=Ia.out*Bo}E+=(kt/Y/30-E)*ee;let ra=E-S+.996*k;S=E,k=ra,St+=ra*.9*st,Vt+=ra*.9*st}if(ft>.001){let kt=s[0],ra=kt.c&15?1:0;K+=(ra-K)*F,ra&&(O+=((10-Math.min(10,kt.f))/10-O)*N);let rt=O,Ta=70+650*rt*rt,oo=Math.min(.8,6.2832*Ta/q),Bo=1.3/Math.sqrt(oo),Ia=Math.random()*2-1,Go=Math.random()*2-1;ie+=(Ia-ie)*oo,le+=(ie-le)*oo,Q+=(Go-Q)*oo,te+=(Q-te)*oo,ne+=(Ia-ne)*P,pe+=(Go-pe)*P,Ee=.998*Ee+.012*Ia,Fe=.998*Fe+.012*Go;let Ah=(.3+.7*rt)*K*Bo*.13,Mh=.07*rt*rt*rt*rt*K,Ch=.6*K,Kl=le*Ah+(Ia-ne)*Mh+Ee*Ch,Xl=te*Ah+(Go-pe)*Mh+Fe*Ch;if(rt<.5&&(xe=!0),xe&&rt>.85&&K>.5&&(xe=!1,se=0),se<4){se+=V;let Gt=Math.min(1,se/.45)*Math.exp(-Math.max(0,se-.45)*1.1)*.22;Kl+=(ie*Bo*.35+(Ia-ne)*.25)*Gt,Xl+=(Q*Bo*.35+(Go-pe)*.25)*Gt}let Yl=0;if(w){g+=V;let Gt=null;for(let ta of w)if(g>=ta.s&&g<ta.s+ta.dur){Gt=ta;break}if(Gt){let ta=(g-Gt.s)/Gt.dur,Xt=Gt.f0*(ta<.18?1+.32*ta/.18:1.32-.62*(ta-.18)/.82);Xt*=1+.02*Math.sin(43.98*g),v+=6.2832*Xt*V,v>6283.2&&(v-=6283.2);let Io=v,P1=Math.sin(Io)+.6*Math.sin(2*Io)+.42*Math.sin(3*Io)+.25*Math.sin(4*Io)+.12*Math.sin(5*Io),H1=Math.min(1,(g-Gt.s)/.015)*Math.pow(1-ta,.6);Yl=(P1*(.7+.3*Math.sin(345.6*g))*.07+(Math.random()*2-1)*.012)*H1}else{let ta=w[w.length-1];g>ta.s+ta.dur&&(w=null)}}let kh=(Math.max(-1,Math.min(1,gs))+1)*.7854,Ql=Yl*Math.cos(kh),Zl=Yl*Math.sin(kh);ce+=6.2832*.23*V;let Lh=Math.floor((1+Math.sin(ce))*q*.003),D1=$[(me-ue-Lh+2*Ue)%Ue],z1=ve[(me-Ce-Lh+2*Ue)%Ue];++de>=3&&(de=0,D=D1,J=z1),we+=(D-we)*.3,ge+=(J-ge)*.3;let Fh=.5+.22*H+.2*X;$[me]=Ql*H+ge*Fh,ve[me]=Zl*H+we*Fh,me=(me+1)%Ue;let Dh=we*.7*H,zh=ge*.7*H,Ph=0,Hh=0;if(H>.01){_e+=V,_e>10&&(_e=0,Pe=(Pe+1)%y0.length),Qe+=(.75+.25*Math.sin(_e*.628)-Qe)*T;for(let ta=0;ta<6;ta++){let Xt=fe[ta];Xt.f+=(Wu(y0[Pe][ta])-Xt.f)*B,Xt.ph1+=6.2832*Xt.f*1.003*V,Xt.ph2+=6.2832*Xt.f*.997*V,Xt.ph1>6283.2&&(Xt.ph1-=6283.2),Xt.ph2>6283.2&&(Xt.ph2-=6283.2);let Io=Math.sin(Xt.ph1)+Math.sin(Xt.ph2)+.25*Math.sin(Xt.ph1*2);Ph+=Io*(1-Xt.pan),Hh+=Io*Xt.pan}let Gt=.022*Qe*H;Ye+=(Ph*Gt-Ye)*.08,ke+=(Hh*Gt-ke)*.08}let Nh=(Ye+ke)*.5+(Ql+Zl)*.9+(Dh+zh)*.5+(Kl+Xl)*.04,Un=0,Vn=0;for(let Gt of Ze)Un+=Ba(Gt,Nh*.12);for(let Gt of Je)Vn+=Ba(Gt,Nh*.12);for(let Gt of bt)Un=fo(Gt,Un);for(let Gt of Bt)Vn=fo(Gt,Vn);let Wh=.15+.65*H;St+=(Kl+Ql+Dh+Ye+Un*Wh)*ft,Vt+=(Xl+Zl+zh+ke+Vn*Wh)*ft}pt[po]=Math.tanh(St),yt[po]=Math.tanh(Vt)}},l.connect(c),c.connect(W),x||h.connect(l)}async function G(){if(d=!d,d&&!h)try{i=new(window.AudioContext||window.webkitAudioContext),n=!0,z(i.destination)}catch{d=!1,a.textContent="This browser blocked audio";return}if(i){if(d&&!x&&i.state!=="running")try{await i.resume()}catch{}l.gain.setTargetAtTime(d?1:0,i.currentTime,.02)}e.setAttribute("aria-pressed",d?"true":"false"),a.textContent=d?"Sound on":"Sound off"}function U(W){e.setAttribute("aria-pressed",W?"true":"false"),a.textContent=W==null?"Turn on sound":W?"Sound on":"Sound off"}return e.addEventListener("click",()=>{if(o)for(let W of p)W();else G()}),{applySnd:R,silence:_,get audioActive(){return u&&!x},get soundOn(){return d},onKey(W){return p.add(W),()=>p.delete(W)},setKeyState:U,attach(W,q=W.destination){h||(i=W,n=!1,z(q),l.gain.value=1,d=!0)},get output(){return c},setGain(W,q=0){if(m=W,!c)return;let Y=i.currentTime;c.gain.cancelScheduledValues(Y),q>0?(c.gain.setValueAtTime(c.gain.value,Y),c.gain.linearRampToValueAtTime(W,Y+q)):c.gain.setValueAtTime(W,Y)},stop(){x||(x=!0,h&&h.disconnect(),i&&n&&i.suspend().catch(()=>{}))},resume(){x&&(x=!1,f=null,h&&h.connect(l),i&&n&&d&&i.resume().catch(()=>{}))}}}var Wu,y0,Bu=he(()=>{Wu=t=>440*Math.pow(2,(t-69)/12),y0=[[50,57,62,66,69,73],[47,54,59,62,66,69],[43,50,55,59,62,66],[45,52,57,61,64,69]]});import*as Te from"./vendor/three-0.187.0/three.module.js";function $g(t){let e;try{e=new Te.WebGLRenderer({canvas:t,antialias:!1,powerPreference:"low-power",preserveDrawingBuffer:!0})}catch{return null}if(!e.getContext())return null;e.outputColorSpace=Te.LinearSRGBColorSpace,e.setPixelRatio(1),e.setSize(96,72,!1);let a=new Te.Scene,o=new Te.PerspectiveCamera(en,tn,.1,4e3),s={uTime:{value:0},uWave:{value:0},uLevel:{value:0},uWet:{value:0},uDetail:{value:0},uLevels:{value:4},uSmooth:{value:0},uDream:{value:0},uPx:{value:.1},uOp:{value:0},uSun:{value:er.clone()}},r={uLevels:s.uLevels,uSmooth:s.uSmooth,uDream:s.uDream},n=new Te.Mesh(new Te.SphereGeometry(1500,32,16),new Te.ShaderMaterial({uniforms:Object.assign({uSun:s.uSun},r),side:Te.BackSide,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:Js+Gu+"varying vec3 vDir; void main(){ vec3 d = normalize(vDir); vec3 c = d.y < 0.0 ? vec3(0.64,0.77,0.89) : skyCol(d); gl_FragColor = vec4(post(c), 1.0); }"}));n.renderOrder=-1,a.add(n);let i=new Te.PlaneGeometry(2400,900,240,240);i.rotateX(-Math.PI/2);let l=new Te.Mesh(i,new Te.ShaderMaterial({uniforms:Object.assign({uSun:s.uSun,uTime:s.uTime,uWave:s.uWave,uLevel:s.uLevel,uDetail:s.uDetail},r),vertexShader:`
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
      }`,fragmentShader:Js+Gu+S0+`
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
      }`}));l.position.set(-600,0,-447),a.add(l);let c=new Te.PlaneGeometry(2400,1700,120,140);c.rotateX(-Math.PI/2);let h=new Te.Mesh(c,l.material);h.position.set(-600,0,-1747),a.add(h);let u=new Te.Mesh(new Te.PlaneGeometry(310,16,1,1),new Te.ShaderMaterial({uniforms:Object.assign({uSun:s.uSun,uWet:s.uWet,uDetail:s.uDetail,uLevel:s.uLevel,uTime:s.uTime},r),vertexShader:"varying vec3 vW; void main(){ vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp; }",fragmentShader:Js+S0+`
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
      }`}));u.rotation.x=-Math.PI/2-Math.atan(.067),u.position.set(95,8*.067,7),a.add(u);let d=(()=>{let z=(T,P)=>{let E=Math.imul(T,374761393)+Math.imul(P,668265263)|0;return E=Math.imul(E^E>>>13,1274126177),E^=E>>>16,(E>>>0)/4294967296},G=(T,P)=>{let E=Math.floor(T),S=Math.floor(P),k=T-E,O=P-S,K=k*k*(3-2*k),Z=O*O*(3-2*O),H=z(E,S),X=z(E+1,S),ie=z(E,S+1),le=z(E+1,S+1);return H+(X-H)*K+(ie-H)*Z+(H-X-ie+le)*K*Z},U=(T,P)=>{let E=0,S=.5,k=1;for(let O=0;O<5;O++)E+=S*G(T*k,P*k),k*=2.03,S*=.5;return E/.97},j=new Float32Array(113373),V=new Float32Array(37791),ee=new Float32Array(37791),re=[];for(let T=0;T<=170;T++)for(let P=0;P<=220;P++){let E=24+1576*Math.pow(P/220,1.7),S=-E,k=(12*Math.sin(E*.018)+7*Math.sin(E*.047+1.1)+3.5*Math.sin(E*.11+2)+18*(U(E*.012,3.3)-.5))*(1+E/500)*mt((E-30)/120),O=Math.max(0,E-30),K=-1-O*(.6+.9*mt(O/1100))-k,Z=-30+460*Math.pow(T/170,1.4),H=K+Z,X=mt((E-35)/250)*(55+160*mt((E-250)/700))*(1-mt((E-850)/700))+4*(1-mt((E-1450)/150)),ie=1-Math.abs(2*U(S*.006+11,H*.006)-1),le=X*(.3*mt((Z+1)/16)+.7*(1-Math.exp(-Math.max(0,Z)/120)))*(.65+.7*U(S*.012,H*.012))*(.7+.5*ie),Q=(H+1)*.067,te=1-mt((E-30)/60);le=le*(1-te)+(Q+.2+2*mt(Z/25)*mt((E-24)/30))*te;let ne=mt(-Z/8);le=le*(1-ne)-6*ne;let pe=T*221+P;j[pe*3]=S,j[pe*3+1]=le,j[pe*3+2]=H,V[pe]=le,ee[pe]=te}for(let T=0;T<170;T++)for(let P=0;P<220;P++){let E=T*221+P,S=E+1,k=E+220+1,O=k+1;re.push(E,S,k,S,O,k)}let N=new Te.BufferGeometry;N.setAttribute("position",new Te.BufferAttribute(j,3)),N.setIndex(re),N.computeVertexNormals();let F=N.attributes.normal.array,L=new Float32Array(37791*3),B=(T,P,E)=>[T[0]+(P[0]-T[0])*E,T[1]+(P[1]-T[1])*E,T[2]+(P[2]-T[2])*E];for(let T=0;T<37791;T++){let P=j[T*3],E=j[T*3+2],S=V[T],k=1-F[T*3+1],O=B([.3,.35,.22],[.74,.63,.38],mt((U(P*.02+7,E*.02)-.42)/.22+S/320));O=B(O,[.46,.41,.36],mt((k-.3)/.25)),O=B(O,[.3,.28,.26],mt((3-S)/2.5)*(1-ee[T])),O=B(O,[.87,.77,.57],ee[T]*mt(((E+1)*.067+1.5-S)/1.2)),L[T*3]=O[0],L[T*3+1]=O[1],L[T*3+2]=O[2]}return N.setAttribute("aCol",new Te.BufferAttribute(L,3)),new Te.Mesh(N,new Te.ShaderMaterial({uniforms:Object.assign({uSun:s.uSun,uLevel:s.uLevel,uTime:s.uTime},r),vertexShader:`attribute vec3 aCol; varying vec3 vW; varying vec3 vN; varying vec3 vC;
        void main(){ vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xyz; vN = normal; vC = aCol; gl_Position = projectionMatrix*viewMatrix*wp; }`,fragmentShader:Js+S0+`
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
        }`}))})();a.add(d);let f=z=>new Te.ShaderMaterial({uniforms:Object.assign({map:{value:z}},r),transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:Js+"uniform sampler2D map; varying vec2 vUv; void main(){ vec4 t = texture2D(map, vUv); if (t.a < 0.02) discard; gl_FragColor = vec4(post(t.rgb), t.a); }"});function p(z){let G=document.createElement("canvas");G.width=256,G.height=128;let U=G.getContext("2d"),W=ai(z);for(let j=0;j<36;j++){let V=36+W()*184,ee=1-Math.abs(V-128)/128,re=74-ee*30+W()*22,N=14+W()*30*ee+6,F=U.createRadialGradient(V,re,0,V,re,N);F.addColorStop(0,"rgba(255,255,255,0.95)"),F.addColorStop(.6,"rgba(255,255,255,0.6)"),F.addColorStop(1,"rgba(255,255,255,0)"),U.fillStyle=F,U.beginPath(),U.arc(V,re,N,0,6.283),U.fill()}U.globalCompositeOperation="source-atop";let q=U.createLinearGradient(0,40,0,112);q.addColorStop(0,"rgba(190,196,214,0)"),q.addColorStop(1,"rgba(160,166,196,0.85)"),U.fillStyle=q,U.fillRect(0,0,256,128);let Y=new Te.CanvasTexture(G);return Y.colorSpace=Te.NoColorSpace,Y}let m=[];[[110,-560,1,0],[170,-640,.7,420],[80,-520,1.3,900],[140,-700,.5,1250],[200,-600,.6,640]].forEach(([z,G,U,W],q)=>{let Y=new Te.Mesh(new Te.PlaneGeometry(1,1),f(p(40+q)));Y.scale.set(190-q*12,95-q*6,1),Y.position.set(0,z,G),a.add(Y),m.push({m:Y,sp:U*4,x0:W})});let x=260,w=new Float32Array(x*3),g=new Float32Array(x),v=ai(7);for(let z=0;z<x;z++)w[z*3]=v()*90-45,w[z*3+1]=v()*18,w[z*3+2]=6-v()*70,g[z]=v()*6.283;let y=new Te.BufferGeometry;y.setAttribute("position",new Te.Float32BufferAttribute(w,3)),y.setAttribute("aPh",new Te.Float32BufferAttribute(g,1));let b=new Te.Points(y,new Te.ShaderMaterial({uniforms:{uTime:s.uTime,uOp:s.uOp,uPx:s.uPx},transparent:!0,depthWrite:!1,blending:Te.AdditiveBlending,vertexShader:`uniform float uTime; uniform float uOp; uniform float uPx; attribute float aPh; varying float vA;
      void main(){ vec3 p = position; p.y = mod(p.y + uTime*0.25*(0.5 + fract(aPh)), 18.0); p.x += sin(uTime*0.2 + aPh)*1.5;
        vec4 mv = modelViewMatrix*vec4(p, 1.0); gl_PointSize = max(1.0, (140.0*uPx/-mv.z)*(0.6 + 0.4*sin(uTime*1.3 + aPh*3.0)));
        vA = uOp*(0.45 + 0.55*sin(uTime*0.9 + aPh*5.0)); gl_Position = projectionMatrix*mv; }`,fragmentShader:"varying float vA; void main(){ float a = smoothstep(0.5, 0.0, length(gl_PointCoord - 0.5))*max(vA, 0.0); gl_FragColor = vec4(vec3(1.0,0.92,0.98)*a, a); }"}));b.frustumCulled=!1,a.add(b);function A(z){let G=new Te.BufferGeometry,U=[...z[0],...z[1],...z[2],...z[0],...z[2],...z[3]];return G.setAttribute("position",new Te.Float32BufferAttribute(U,3)),G.computeVertexNormals(),G}let M=(z,G,U)=>new Te.ShaderMaterial({side:Te.DoubleSide,uniforms:Object.assign({uColor:{value:new Te.Vector3(z,G,U)},uSun:s.uSun},r),vertexShader:"varying vec3 vN; void main(){ vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:Js+"uniform vec3 uColor; uniform vec3 uSun; varying vec3 vN; void main(){ float l = 0.6 + 0.45*abs(dot(normalize(vN), uSun)); gl_FragColor = vec4(post(uColor*l), 1.0); }"}),R=(z,G,U)=>new Te.ShaderMaterial({side:Te.DoubleSide,transparent:!0,depthWrite:!1,blending:Te.AdditiveBlending,uniforms:{uColor:{value:new Te.Vector3(z,G,U)},uA:{value:0}},vertexShader:"void main(){ gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"uniform vec3 uColor; uniform float uA; void main(){ gl_FragColor = vec4(uColor*uA, uA); }"});function _(z,G,U){let W=new Te.Group,q=[],Y=new Te.Mesh(new Te.SphereGeometry(1,12,8),U);Y.scale.set(.16,.15,.55),W.add(Y);let j=new Te.Mesh(new Te.SphereGeometry(1,10,8),U);j.scale.set(.12,.12,.14),j.position.set(0,.06,-.5),W.add(j),W.add(new Te.Mesh(A([[-.1,0,.4],[.1,0,.4],[.14,0,.75],[-.14,0,.75]]),U));for(let V of[1,-1]){let ee=new Te.Group;ee.scale.x=V,W.add(ee);let re=new Te.Group;re.position.set(.1,.02,-.05),ee.add(re),re.add(new Te.Mesh(A([[0,0,-.22],[0,0,.18],[.9,0,.14],[.9,0,-.2]]),z));let N=new Te.Group;N.position.set(.9,0,0),re.add(N),N.add(new Te.Mesh(A([[0,0,-.2],[0,0,.14],[.6,0,.08],[.62,0,-.14]]),z)),N.add(new Te.Mesh(A([[.6,0,-.14],[.6,0,.08],[.95,0,-.02],[.98,0,-.08]]),G)),q.push({inner:re,outer:N})}return W.scale.setScalar(.5),a.add(W),{grp:W,wings:q}}let C=_(M(.84,.86,.9),M(.12,.12,.14),M(1,1,1)),I=[[.35,.9,1],[1,.4,.9],[.6,.5,1]].map((z,G)=>{let U=R(...z),W=_(U,U,U);return W.mat=U,W.delay=.45*(G+1),W});return{r:e,scene:a,cam:o,sky:n,U:s,clouds:m,gull:C,ghosts:I,w:96,hist:[],v:new Te.Vector3,d:new Te.Vector3}}function Iu(t,e){t.grp.position.set(e.x,e.y,e.z),t.grp.rotation.set(.15,e.ry,e.rz);for(let a of t.wings)a.inner.rotation.z=e.flap*.55+.05,a.outer.rotation.z=e.flap*.35-.3*e.gl}function E0(t,e,a){t.position.set(Math.sin(e*.031)*5*a,2.2+a*(.9+.5*Math.sin(e*.047)),10+a),t.rotation.set(.0367-a*.03,a*(.5+.12*Math.sin(e*.023)),a*.07*Math.sin(e*.037),"YXZ"),t.updateMatrixWorld()}function Uu(t,e){let a=null;try{a=$g(e)}catch{a=null}if(!a)return null;let o=r=>t.reduceMotion?0:mt((r-.3)/.6);function s(r,n){let i=a,l=i.U,c=i.cam,h=Math.max(240,Math.min(1800,Math.round((e.clientWidth||640)*(window.devicePixelRatio||1)))),u=mt(n),d=16,f=Math.round(96*Math.pow(h/96,Math.round(u*d)/d));f!==i.w&&(i.w=f,i.r.setSize(f,Math.round(f*.75),!1),e.style.imageRendering=f<h*.7?"pixelated":"auto");let p=o(n);l.uLevels.value=4+60*n*n,l.uSmooth.value=mt((n-.55)/.4),l.uDetail.value=mt((n-.25)/.6),l.uDream.value=p,l.uOp.value=mt((n-.4)/.4),l.uPx.value=f/800,l.uTime.value=r,l.uWave.value=t.waveL,l.uLevel.value=-.05+.16*t.waveL,l.uWet.value=-.05+.16*t.wetMax,E0(c,r,p),i.sky.position.copy(c.position);for(let g of i.clouds)g.m.position.x=((g.x0+r*g.sp)%1600+1600)%1600-800,g.m.quaternion.copy(c.quaternion);let m=null,x=t.gpos;if(x){let g=i.v.set(x.x/384*2-1,1-(x.y+t.bobV)/240*2,.5).unproject(c),v=i.d.copy(g).sub(c.position).normalize(),y=12;for(v.y<0&&(y=Math.min(y,(c.position.y-.8)/-v.y)),m={t:r,x:c.position.x+v.x*y,y:c.position.y+v.y*y,z:c.position.z+v.z*y,ry:Math.max(-.9,Math.min(.9,-x.vx*.015)),rz:Math.max(-.6,Math.min(.6,-x.vx*.01)),flap:t.flapV,gl:t.glideAmt},i.gull.grp.visible=!0,Iu(i.gull,m),i.hist.push(m);i.hist.length&&i.hist[0].t<r-2;)i.hist.shift()}else i.gull.grp.visible=!1,i.hist.length=0;let w=mt((n-.45)/.4);for(let g of i.ghosts){let v=null;for(let y=i.hist.length-1;y>=0;y--)if(i.hist[y].t<=r-g.delay){v=i.hist[y];break}g.grp.visible=!!v&&w>0,g.grp.visible&&(Iu(g,v),g.mat.uniforms.uA.value=w*(.42-g.delay*.2))}i.r.render(i.scene,c)}return{renderGL:s,drift:o,camera:a.cam,renderer:a.r}}var Js,Gu,S0,er,en,tn,Vu=he(()=>{Zr();oi();Js=`
uniform float uLevels; uniform float uSmooth; uniform float uDream;
vec3 post(vec3 c){
  c = clamp(c, 0.0, 1.0);
  vec3 g = pow(c, vec3(0.85))*vec3(1.02,0.96,1.07) + vec3(0.035,0.015,0.06);
  c = mix(c, clamp(g, 0.0, 1.0), uDream);
  vec3 q = floor(c*uLevels + 0.5)/uLevels;
  return mix(q, c, uSmooth);
}`,Gu=`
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
}`,S0="float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }",er=new Te.Vector3(-.2,.17,-.96).normalize(),en=50,tn=4/3});function ju(t,e,a,o,s){let r=[],n={};function i(b,A,M){let R={node:b,orig:b.textContent,alt:A,delay:M,state:0,anim:null,dirty:!1};return r.push(R),R}i(a("title"),"Strange Loop Over Ocean",0),i(a("eyebrow"),"1986 \u21C4 2026 \xB7 G\xF6del \xB7 Beer \xB7 Illich \xB7 Watts",.6),i(a("subText"),"A child typed forty lines into a machine and a coastline came back out. Now a machine is drawing that coastline back for the grown child. Each one fills in what the other left incomplete.",1.2),["Line","Tide","Self","Other","Loop"].forEach((b,A)=>i(e.querySelectorAll(".watch span")[A],b,1.8+A*.25)),i(a("listTitle"),"Listen",2.4),i(a("fixLabel"),"Line 120",2.6),i(a("fixOn"),"Mended",2.7),i(a("fixOff"),"As it was",2.8),w0.forEach(([b],A)=>{n[b]=i(o[b].lastChild," "+jg[b],3+A*.14)}),i(a("notesTitle"),"One line of thought",3.4),e.querySelectorAll(".notes .n").forEach((b,A)=>{let M=3.8+A*.7;i(b.querySelector("dt"),$u[A][0],M),i(b.querySelector("dd"),$u[A][1],M+.1)});let l=!1,c=0;function h(b){let A=t.dreamTarget&&t.depth>=1.9;A!==l&&(l=A,c=b,e.classList.toggle("dream",A));let M=l?1:0,R=b-c;for(let _ of r){if(_.anim&&_.anim.target!==M&&(_.anim=null,_.dirty=!0),!_.anim&&(_.state!==M||_.dirty)&&(_.dirty||R>=(M?_.delay*4:_.delay*.15))){let W=_.node.textContent,q=M?_.alt:_.orig,Y=Math.max(W.length,q.length),j=new Float32Array(Y);for(let V=0;V<Y;V++)j[V]=.12+.5*(V/Y)+.38*Math.random();_.anim={t0:b,from:W,to:q,target:M,L:Y,th:j,seed:Math.random()*997|0,quick:_.dirty}}if(!_.anim)continue;let C=_.anim,I=t.reduceMotion?0:C.target&&!C.quick?Math.min(7,2.5+C.to.length*.012):.8,z=I?(b-C.t0)/I:1;if(z>=1){_.node.textContent=C.target?_.alt:_.orig,_.state=C.target,_.anim=null,_.dirty=!1;continue}let G=Math.floor(b*6),U="";for(let W=0;W<C.L;W++){let q=C.th[W],Y=C.to[W]||"",j=C.from[W]||"";if(z>=q)U+=Y;else if(z>=q-.16){let V=Y||j;U+=V===" "||V===""?V:qu[(W*31+G*17+C.seed)%qu.length]}else U+=j}_.node.textContent!==U&&(_.node.textContent=U)}}let u=()=>r.every(b=>!b.anim&&b.state===(l?1:0));function d(b){let A=" IF RND(0)>0.8 THEN FOR D=10 TO 5 STEP -1:SOUND 1,"+(b?"D":"0")+",10,INT(RND(0)*10):NEXT D:SOUND 1,0,0,0",M=n[120];M.orig=A,M.state===0&&!M.anim&&(M.node.textContent=A)}let f=a("bgsmear"),p=f.getContext("2d"),m=document.createElement("canvas"),x=m.getContext("2d"),w=e.querySelector(".tube"),g=0,v=-1;function y(b,A){g=l?Math.min(1,g+b/30):Math.max(0,g-b/3);let M=mt(g);if(t.aDeep=M,M!==v){v=M,e.style.setProperty("--sg-frameA",(1-M).toFixed(3));let re=M>.001?`radial-gradient(ellipse 50% 50% at 50% 50%, #000 ${(100-50*M).toFixed(1)}%, transparent 100%)`:"none";w.style.maskImage=re,w.style.webkitMaskImage=re,f.style.opacity=M.toFixed(3)}if(M<=.001)return;let R=e.getBoundingClientRect(),_=R.width||1,C=R.height||1,I=192,z=Math.max(64,Math.round(I*C/_));(f.width!==I||f.height!==z)&&(f.width=m.width=I,f.height=m.height=z);let G=w.getBoundingClientRect(),U=(G.left-R.left)/_*I,W=(G.top-R.top)/C*z,q=G.width/_*I,Y=G.height/C*z,j=U+q/2,V=W+Y/2;x.clearRect(0,0,I,z),x.drawImage(f,0,0),p.globalAlpha=1,p.fillStyle="#0d0f1f",p.fillRect(0,0,I,z);let ee=t.reduceMotion?1:1.03;if(p.globalAlpha=.965,p.drawImage(m,j-j*ee,V-V*ee,I*ee,z*ee),p.globalAlpha=1,A>0)try{p.drawImage(s,U,W,q,Y)}catch{}}return{updateChrome:h,updateOuter:y,setLine120:d,textSettled:u,get chromeOn(){return l},get outer(){return g}}}var qu,jg,$u,Ku=he(()=>{Zr();b0();qu="\u2571\u2572\u2500\u2502\u2588\u2593\u2592\u2591\u2665\u25C6\u25C7\u25CF\u25CB\u25E2\u25E3\u25E4\u25E5\u259A\u259E\u221E",jg={10:"DIM SELF$(\u221E)",20:'SELF$="\u2572\u2571\u2500\u2500"',30:"MEMORY=1:WONDER=10:YOU=10",40:"GRAPHICS \u221E:POKE CHILD,1986:POKE NOW,2026",50:"SETCOLOR SKY,DUSK:SETCOLOR GULL,LIGHT",60:'PRINT #6;"the ocean, remembering"',70:"R=INT(RND(0)*EVERYTHING)",80:"POSITION HERE,NOW",90:"FOR TIDE=0 TO 10",100:"SOUND 0,TIDE,ROAR,BREATH",110:"FOR A=1 TO 50:NEXT ATTENTION",120:"IF DOUBT>0.8 THEN ASK:LISTEN:NEXT QUESTION",130:"GOSUB OTHERS",140:"NEXT TIDE",150:"FOR TIDE=10 TO 0 STEP -LETTING GO",160:"SOUND SHORE,TIDE,8,4",170:"FOR A=1 TO 50:NEXT \u25C6",175:"IF WONDER>0.8 THEN CALL:ECHO:ECHO:ECHO\u2026",180:"FOR H=1 TO 10:NEXT HAND",185:"GOSUB 200",190:"NEXT TIDE",195:"GOTO 70: REM THERE IS NO LINE AFTER THIS",200:"GOSUB 300: REM EVERY SYSTEM HOLDS A SYSTEM",210:"POSITION SELF,OTHER",220:"PRINT #6;WAVE$(OF,OCEAN)",230:"LOOP=LOOP+2:IF LOOP=5 THEN PLAY",240:"RETURN, CHANGED",300:"IF DECIDABLE THEN RETURN",310:"GOSUB META: REM ONE LEVEL UP",320:'PRINT #6;"\u2665\u2665": REM ERASING IS ALSO A MARK',330:"A=CHOICES+1",340:"B=CHOICES+1",350:"SELF=SELF+OTHER",360:"IF TRUE AND NOT PROVABLE THEN ASK THE CHILD",370:"IF TOOL>HAND THEN GIVE IT BACK",380:"OTHER=OTHER+SELF",390:"IF NEED>CHOICE THEN UNLEARN",400:"IF WAVE<>OCEAN THEN LOOK AGAIN",410:"RETURN TO 10"},$u=[["1 Incomplete","G\xF6del, 1931: any consistent system rich enough to count contains true statements it cannot prove, and it cannot prove its own consistency from the inside. Forty lines of BASIC never contained the Pacific. The truth of this program was always somewhere the program could not reach."],["2 Metasystem","Stafford Beer read G\xF6del as an engineering requirement. Whatever a system cannot decide about itself has to be decided one level up, by a metasystem speaking a richer language. In 1986 that level was an eight-year-old who heard noise and decided it was surf."],["3 Recursion","Beer\u2019s Viable System Model is recursive: every viable system contains viable systems and is contained in one. The loop at line 90 sits inside the loop at line 195, inside a child, inside a family, inside a coast. The model sits inside you as you read it, and you sit inside it."],["4 What it does","Beer\u2019s rule of thumb: the purpose of a system is what it does. The listing says SOUND 0,T,8,4. What it does is keep a beach in someone\u2019s head for forty years. Judge an AI the same way, by what it does to the people using it rather than what it says it is for."],["5 Watershed","Illich saw tools cross two watersheds. At the first they make people more capable. Past the second they make people need them, until the tool holds a radical monopoly and the old way of doing it yourself quietly disappears. Medicine, schooling, cars. Now, maybe, imagining."],["6 Convivial","Illich\u2019s alternative was the convivial tool: one anyone can pick up, as often or as seldom as they like, for purposes they choose. You could read every line of this listing and change one character of line 120. The question for any AI is whether it leaves the metasystem in your hands or quietly takes it."],["7 The wave","Alan Watts liked to say that you are something the whole universe is doing, the way a wave is something the whole ocean is doing. There is no last level above the metasystem, no place outside the loop to steer it from. The observer is more ocean."],["8 GOTO 70","Watts compared defining yourself to biting your own teeth. G\xF6del showed a system cannot close itself. Beer built around that gap, Illich warned about who might take it over, and Watts said the gap is where you live. Line 195 never exits. It does not need an exit. It needs someone to play it."]]});var Xu={};aa(Xu,{createIntro:()=>Yg});import*as ka from"./vendor/three-0.187.0/three.module.js";function Xg(t,e){if(t==="geographic")return Math.PI/2;let a=_0(er,Math.PI/2);return Math.PI/2+(a-e)*Math.PI/180}function _0(t,e){let a=t.x*Math.cos(e)+t.z*Math.sin(e),o=-t.x*Math.sin(e)+t.z*Math.cos(e);return(Math.atan2(a,-o)*180/Math.PI+360)%360}function Yg({container:t,morphSpeed:e=1,externalSound:a=!1,audio:o=null}={}){let{root:s,$:r}=Fu(t),n=Lu(),i={now:n.now,reduceMotion:!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches),sndQ:new Zs,depth:0,dreamTarget:!1,aMix:0,aRich:0,aDeep:0,gullPan:0},l=Math.max(.01,Number(e)||1);s.style.setProperty("--sg-speed",String(l));let c=r("gl"),h=r("scan"),u=s.querySelector(".tube"),d=Hu(i,r("scr")),f=Ou(i,{button:r("kSound"),label:r("sLabel"),external:a||!!o});o&&f.attach(o.context,o.destination);let p=Uu(i,c),m=Nu(i,d,f,r),x=ju(i,s,r,m.lineEls,c),w=p?2:1,g=r("memLabel"),v=r("memBar"),y="",b=!1;function A(){if(b)return;let se=i.depth,xe=i.dreamTarget,fe;se<=0?fe="As it ran":se<1?fe=xe?"Remembering":"Fading":se<1.12&&w>1?fe=xe?"As imagined in 1986":"Fading":se<w?fe=xe?"Filling in":"Fading":fe=w>1?"As imagined now":"As imagined in 1986",fe!==y&&(y=fe,g.textContent=fe),v.style.width=(se/2*100).toFixed(1)+"%"}let M=`color ${10/l}s ease,background-color ${10/l}s ease,border-color ${10/l}s ease`,R=2/3,_=0;function C(se,xe){return clearTimeout(_),v.style.transition=xe>0?`${M},width ${xe}s ease-in-out`:"",v.offsetWidth,v.style.width=se.toFixed(2)+"%",new Promise(fe=>{_=setTimeout(()=>{v.style.transition="",fe()},xe*1e3)})}let I={get held(){return b},get ratio(){return R},extend({ratio:se=2/3,duration:xe=1.5}={}){return b=!0,R=$o(se),C(R*100,xe)},setProgress(se,xe=0){return b=!0,C((R+(1-R)*$o(se))*100,xe)},setLabel(se){b=!0,g.textContent=se},reset({duration:se=1.5}={}){return b?C(i.depth/2*100,se).then(()=>{b=!1,y="",A()}):Promise.resolve()},elements:{bar:v,track:v.parentElement,label:g}},z=new Set,G=new Set,U="ran";function W(){return i.dreamTarget&&i.depth>=w&&(w<2||x.outer>=1)?"settled":x.chromeOn?"frameFading":!i.dreamTarget&&i.depth<=0&&x.outer<=0?"ran":"morphing"}function q(){let se=W();if(se!==U){U=se;for(let xe of z)xe(se)}}let Y=i.now(),j=Y,V=0,ee=0,re=0,N=0,F=!1;function L(){let se=i.now(),xe=Math.min(.1,Math.max(0,se-Y));Y=se,j=se,m.flush(se);let fe=xe*l;ee+=fe,i.dreamTarget?i.depth=i.depth<1?Math.min(1,i.depth+fe/3):Math.min(w,i.depth+fe/60):i.depth=i.depth>1?Math.max(1,i.depth-fe/1.5):Math.max(0,i.depth-fe/2.5);let _e=i.depth;i.aMix=mt(Math.min(1,_e)),i.aRich=$o((_e-1.12)/.88),d.updateDynamics(se,xe),i.gullPan=i.gpos?(i.gpos.x-192)/170:0;let Pe=d.disp.mode===1,Qe=$o((_e-1.12)/.88);V=Qe;let Ye=Pe&&p?mt((_e-1.12)/.1):0;Ye>0?(c.style.opacity=Ye.toFixed(3),p.renderGL(se,Qe)):c.style.opacity!=="0"&&(c.style.opacity="0"),h.style.opacity=(Ye*(1-mt((Qe-.1)/.5))).toFixed(3),Ye<1&&(i.dirty||Pe&&_e>0)&&d.render(se,Pe?mt(Math.min(1,_e)):0),A(),x.updateChrome(ee),x.updateOuter(fe,Ye),q(),re=requestAnimationFrame(L)}let B=r("vReal"),T=r("vDream");function P(se){i.dreamTarget=se,B.setAttribute("aria-pressed",se?"false":"true"),T.setAttribute("aria-pressed",se?"true":"false"),i.dirty=!0}let E=se=>()=>{let xe=i.dreamTarget;if(P(se),xe!==se)for(let fe of G)fe(se?"imagined":"ran")};B.addEventListener("click",E(!1)),T.addEventListener("click",E(!0));let S=r("fixOn"),k=r("fixOff");function O(se){m.setFix(se),S.setAttribute("aria-pressed",se?"true":"false"),k.setAttribute("aria-pressed",se?"false":"true"),x.setLine120(se)}S.addEventListener("click",()=>O(!0)),k.addEventListener("click",()=>O(!1)),O(!0);let K=s.querySelector(".sgo-scroll"),Z=s.querySelector(".grid"),H=s.querySelector(".tv"),X=16,ie=200;function le(){u.style.maxWidth="";let se=s.getBoundingClientRect(),xe=u.getBoundingClientRect(),fe=H.getBoundingClientRect(),_e=Z.getBoundingClientRect().top-se.top+K.scrollTop+(xe.top-fe.top),Pe=fe.bottom-xe.bottom,Qe=Math.max(ie,(se.height-_e-Pe-X)*4/3);Qe<xe.width&&(u.style.maxWidth=Qe.toFixed(1)+"px")}let Q=new ResizeObserver(le);Q.observe(s),document.fonts&&document.fonts.ready.then(le),d.readyScreen(["READY"],1),d.render(i.now(),0),m.run();function te(){N=setInterval(m.pump,15),Y=i.now(),re=requestAnimationFrame(L)}te();let ne=new ka.PerspectiveCamera(en,tn,.1,4e3),pe=se=>[se.x,se.y,se.z];function Ee({mapping:se="sun",sunAzimuthDeg:xe=Kg,targetDistance:fe=100}={}){E0(ne,j,p?p.drift(V):0);let _e=new ka.Vector3(0,0,-1).applyQuaternion(ne.quaternion),Pe=new ka.Vector3(0,1,0).applyQuaternion(ne.quaternion),Qe=ne.position.clone().addScaledVector(_e,fe),Ye=Xg(se,xe),ke=new ka.Matrix4().makeRotationY(Ye),Ue=new ka.Matrix4().makeTranslation(-si.x,-si.y,-si.z).premultiply(ke),$=ne.position.clone().applyMatrix4(Ue),ve=Qe.clone().applyMatrix4(Ue),me=_e.clone().transformDirection(ke),D=Pe.clone().transformDirection(ke),J=er.clone().transformDirection(ke),de=new ka.Quaternion().setFromRotationMatrix(ke).multiply(ne.quaternion),we=180/Math.PI,ge=new ka.Vector3().crossVectors(me,new ka.Vector3(0,1,0)).normalize(),ce=Math.asin(Math.max(-1,Math.min(1,-D.dot(ge))))*we;return{position:pe(ne.position),target:pe(Qe),up:pe(Pe),quaternion:ne.quaternion.toArray(),fov:en,aspect:tn,near:.1,far:4e3,sun:pe(er),beach:{position:pe($),target:pe(ve),up:pe(D),quaternion:de.toArray(),fov:en,aspect:tn,yaw:_0(_e,Ye),pitch:Math.asin(me.y)*we,roll:ce,sun:{direction:pe(J),azimuth:_0(er,Ye),elevation:Math.asin(J.y)*we}},toBeach:{matrix:Ue.toArray(),rotationY:Ye,atariOrigin:pe(si),beachOrigin:[0,0,0],scale:1,mapping:se}}}let Fe={root:s,glCanvas:c,get view(){return i.dreamTarget?"imagined":"ran"},setView(se){P(se==="imagined")},onViewChange(se){return G.add(se),()=>G.delete(se)},get phase(){return U},onPhase(se){return z.add(se),()=>z.delete(se)},monitorRect(){return u.getBoundingClientRect()},cameraPose:Ee,stop(){F||(F=!0,cancelAnimationFrame(re),clearInterval(N),re=N=0,n.stop(),f.stop())},resume(){F&&(F=!1,n.resume(),f.resume(),te())},setPaused(se){se?Fe.stop():Fe.resume()},get stopped(){return F},get soundGain(){return f.output},setSoundGain(se,xe=0){f.setGain(se,xe)},onSoundKey(se){return f.onKey(se)},attachAudio(se,xe){f.attach(se,xe)},setSoundKeyState(se){f.setKeyState(se)},meter:I,chromeElements(){return[...s.querySelectorAll("[data-sg-part]")]},scroller:K,scrollToTop(){K.scrollTop=0},dispose(){Fe.stop(),Q.disconnect(),p&&p.renderer.dispose(),s.remove()},_debug:{state:()=>({depth:i.depth,outer:x.outer,chromeOn:x.chromeOn,phase:U,t:j,p:V,textSettled:x.textSettled(),mt:ee}),setDepth(se){i.depth=se}}};return Fe}var si,Kg,Yu=he(()=>{Zr();Du();oi();b0();Bu();Vu();Ku();si=new ka.Vector3(0,0,-1),Kg=236});function Zu(t){let e=Qg;if(t<=e[0][0])return e[0][1];for(let a=1;a<e.length;a++){let[o,s]=e[a],[r,n]=e[a-1];if(t<=o)return n+(s-n)*(t-r)/(o-r)}return e[e.length-1][1]}function Zg(t,e,a){if(t<=0)return 0;let o=1/e,s=t<=o?.07:.09,r=Math.exp(-((t-o)**2)/(2*s*s*o*o));return Qu*Qu*Math.pow(2*Math.PI,-4)*Math.pow(t,-5)*Math.exp(-1.25*Math.pow(o/t,4))*Math.pow(a,r)}function Jg(t=ya){let e=t.SAMPLES,a=t.DURATION,o=1/a,s=new Float64Array(e/2);for(let r of t.TRAINS){let n=new Float64Array(e/2),i=0;for(let c=1;c<e/2;c++)n[c]=Zg(c*o,r.Tp,r.gamma),i+=n[c]*o;let l=r.Hs*r.Hs/16/i;for(let c=1;c<e/2;c++)s[c]+=n[c]*l}return{S:s,df:o}}function T0(t,e,a){let o=t.length;for(let s=1,r=0;s<o;s++){let n=o>>1;for(;r&n;n>>=1)r^=n;if(r^=n,s<r){let i=t[s];t[s]=t[r],t[r]=i,i=e[s],e[s]=e[r],e[r]=i}}for(let s=2;s<=o;s<<=1){let r=a*2*Math.PI/s,n=Math.cos(r),i=Math.sin(r);for(let l=0;l<o;l+=s){let c=1,h=0;for(let u=0;u<s/2;u++){let d=l+u,f=d+s/2,p=t[f]*c-e[f]*h,m=t[f]*h+e[f]*c;t[f]=t[d]-p,e[f]=e[d]-m,t[d]+=p,e[d]+=m;let x=c*n-h*i;h=c*i+h*n,c=x}}}}function ex(t=ya){let e=t.SAMPLES,a=t.DURATION,{S:o,df:s}=Jg(t),r=Ge(t.SEED),n=()=>{let c=Math.max(r(),1e-12),h=r();return Math.sqrt(-2*Math.log(c))*Math.cos(2*Math.PI*h)},i=new Float64Array(e),l=new Float64Array(e);for(let c=1;c<e/2;c++){let h=Math.sqrt(o[c]*s);i[c]=h*n(),l[c]=h*n()}return T0(i,l,1),{re:i,im:l,dt:a/e}}function tx(t,e){let a=t.length,o=[];for(let l=0;l<a;l++){let c=t[l],h=t[(l+1)%a];c<0&&h>=0&&o.push(l+c/(c-h))}let s=[],r=[],n=[];for(let l=0;l<o.length;l++){let c=o[l],h=l+1<o.length?o[l+1]:o[0]+a,u=-1,d=-1/0,f=1/0;for(let v=Math.ceil(c);v<=Math.floor(h);v++){let y=t[v%a];y>d&&(d=y,u=v),y<f&&(f=y)}let p=t[(u-1+a)%a],m=d,x=t[(u+1)%a],w=p-2*m+x,g=w<0?Math.max(-.5,Math.min(.5,.5*(p-x)/w)):0;s.push(((u+g)*e+a*e)%(a*e)),r.push(d-f),n.push((h-c)*e)}let i=s.map((l,c)=>c).sort((l,c)=>s[l]-s[c]);return{t:i.map(l=>s[l]),H:i.map(l=>r[l]),Tz:i.map(l=>n[l])}}function ax(t,e=ya){let a=t.re.length,o=t.dt,s=new Float64Array(a),r=new Float64Array(a);for(let g=0;g<a;g++)s[g]=t.re[g]*t.re[g]+t.im[g]*t.im[g];T0(s,r,-1);let[n,i]=e.IG_BAND,l=1/(a*o);for(let g=0;g<a;g++){let v=Math.min(g,a-g)*l,y=v<n?0:v>i?Math.max(0,Math.cos(Math.min(1,(v-i)/i)*Math.PI*.5))**2:1;s[g]*=y/a,r[g]*=y/a}T0(s,r,1);let c=1-Math.exp(-o/e.IG_RESPONSE),h=0,u=new Float64Array(a);for(let g=0;g<2;g++)for(let v=0;v<a;v++)h+=(s[v]-h)*c,u[v]=h;let d=0;for(let g=0;g<a;g++)d+=u[g];d/=a;let f=0;for(let g=0;g<a;g++)u[g]-=d,f+=u[g]*u[g];let p=Math.sqrt(f/a)||1,m=Math.round(e.BIN/o),x=Math.round(a*o/e.BIN),w=new Float32Array(x);for(let g=0;g<x;g++)w[g]=u[g*m]/p;return w}function Ju(t=ya){let e=ex(t),a=tx(e.re,e.dt),o=ax(e,t),s=t.DURATION,r=a.t.length,n=o.length,i=Math.max(r+1,n),l=new Float32Array(i*2*4),c=i*4,h=Math.round(t.BEAT_MEMORY/t.BIN),u=-1;for(let d=0;d<n;d++){let f=d*t.BIN;for(;u+1<r&&a.t[u+1]<=f;)u++;let p=-1/0;for(let m=0;m<=h;m++)p=Math.max(p,o[(d-m+n)%n]);l[c+d*4]=u,l[c+d*4+1]=o[d],l[c+d*4+2]=p}for(let d=0;d<r;d++){let f=Math.fround(a.t[d]),p=d+1<r?a.t[d+1]:a.t[0]+s,m=f/t.BIN,x=Math.floor(m),w=m-x;l[d*4]=f,l[d*4+1]=a.H[d],l[d*4+2]=p-a.t[d],l[d*4+3]=o[x%n]*(1-w)+o[(x+1)%n]*w}return{duration:s,count:r,bins:n,bin:t.BIN,width:i,table:l,waves:a,beat:o}}var ya,vo,Qg,Qu,ri=he(()=>{Qt();ya={DURATION:4096,SAMPLES:65536,TRAINS:[{Hs:2.25,Tp:13,gamma:3.3},{Hs:.9,Tp:17,gamma:7}],TP:13,SEED:20261211,IG_BAND:[1/400,1/25],IG_RESPONSE:20,BEAT_MEMORY:150,BIN:1},vo=Math.sqrt(ya.TRAINS.reduce((t,e)=>t+e.Hs*e.Hs,0)),Qg=[[1,9],[vo,ya.TP],[4.6,15]];Qu=9.81});function td(t,e,a){let o=nt.ENTRAIN[0]+(nt.ENTRAIN[1]-nt.ENTRAIN[0])*a,s=.5*Math.max(Math.min((nt.PLUME[0]+(nt.PLUME[1]-nt.PLUME[0])*a)*t,e),.01);return{V:o*t*t*t/(4*Math.max(e,.02)*s),tau:s/nt.RISE}}function ad(t){let e=Math.min(Math.max(t,0),.999);return 2*e/(1-e)*nt.BUBBLE/((1-nt.ASYM)*1.5)}function ar(t,e,a){let o=tr((a-t)/(e-t),0,1);return o*o*(3-2*o)}function or(t,e,a){let o=t.data,s=t.n-1;for(;s>0&&e<o[4*s+a];)s--;return 4*s}function Xo(t,e){let a=t.clock;if(!a)return e;let o=or(a,e,0),s=a.data;return s[o+1]+(e-s[o])*s[o+3]}function od(t,e){let a=t.clock;if(!a)return e;let o=or(a,e,1),s=a.data;return s[o]+(e-s[o+1])*s[o+2]}function sr(t,e){let a=t.clock;if(!a)return 1;let o=ye.PERIOD_MEMORY,s=or(a,e,0);return s===or(a,e-o,0)?a.data[s+2]:o/(Xo(t,e)-Xo(t,e-o))}function ni(t,e,a){let o=Math.floor((e+.5)/t.count),s=(e-o*t.count)*4,r=t.table;return a[0]=r[s]+o*t.duration,a[1]=r[s+1],a[2]=r[s+2],a[3]=r[s+3],a}function an(t,e,a=[0,0,0,0]){ni(t,e,a),a[1]*=t.energy??1;let o=t.clock;if(o){let s=a[0],r=or(o,s,1),n=o.data;a[0]=n[r]+(s-n[r+1])*n[r+2],a[2]=r===or(o,s+a[2],1)?a[2]*n[r+2]:od(t,s+a[2])-a[0]}return a}function Qo(t,e){return od(t,ni(t,e,M0)[0])}function A0(t,e){let a=Math.floor((e+.5)/t.count);return t.table[(e-a*t.count)*4]+a*t.duration}function Zo(t,e){return rd(t,Xo(t,e))}function sd(t,e,a){let o=t.clock?.lo??-1/0;if(e>=o)return Zo(t,a-e);let s=a-o,r=ye.PERIOD_MEMORY,n=Xo(t,s);return rd(t,n+(o-e)*(n-Xo(t,s-r))/r)}function rd(t,e){let a=t.duration,o=Math.floor(e/a),s=e-o*a,r=Math.min(Math.floor(s/t.bin),t.bins-1),n=t.table[t.width*4+r*4],i=A0(t,n),l=A0(t,n+1);for(let c=0;c<2&&l<=s;c++)n++,i=l,l=A0(t,n+1);return o*t.count+n+(s-i)/(l-i)}function nd(t,e){let a=Xo(t,e),o=t.duration,r=(a-Math.floor(a/o)*o)/t.bin,n=Math.floor(r),i=r-n,l=t.table,c=t.width*4,h=c+n%t.bins*4,u=c+(n+1)%t.bins*4;return[l[h+1]*(1-i)+l[u+1]*i,l[h+2]*(1-i)+l[u+2]*i]}function li(t,e,a){let o=Math.floor(a),s=a-o,r=ni(t,o,M0)[1],n=ni(t,o+1,M0)[1];return(r+(n-r)*s)*(t.energy??1)*(.88+.24*Ma(e/85,a,3.7))}function on(t,e,a,o=1,s=1){return t+Math.sqrt(e*o)*s*(Ko.setup+Ko.beat*a)}function id(t){return 1-ar(0,ye.SURF_DEPTH,t)}function ed(t){let e=t*Math.pow(1-Math.exp(-Math.pow(t,1.25)),-.4);return Math.tanh(e)*(1+2*e/Math.sinh(2*e))}function sx(t,e){if(e===1)return 1;let a=ox*t;return Math.sqrt(ed(a)/ed(a/(e*e)))}function L0(t,e,a,o,s,r=1){let n=Math.max(-o,.15),i=Math.max(s-o,.02);a*=sx(i,r);let l=a*n/i,c=ye.LEVELS,h=tr(l,c[0],c[c.length-1]),u=ux(h),d=0,f=0;for(let p=0;p<c.length;p++)u[p]&&(d+=u[p]*t[p],f+=u[p]*e[p]);return{H:a*d*(1+(h/l-1)*tr(f,0,1)),beta:f}}function rx(t,e=1){return .5*ye.R2_C*ye.INC_C*ye.BEACH_SLOPE*Math.sqrt(Math.max(t,0)*ii)*e}function nx(t){let e=ye.SWASH_DUR*Math.max(t,ye.SWASH_MIN_T);return{tUp:ye.SWASH_PEAK*e,dur:e}}function ix(t,e){return 1+.6*(.65*Ma(t/2.7,e,51.3)+.35*Ma(t/.9,e,57.9)-.5)}function ld(t,e,a,o,s){let r=an(t,s),n=an(t,s+1)[3],i=li(t,e,s),l=t.energy??1,c=sr(t,r[0]),h=sr(t,r[0]+r[2]),{tUp:u,dur:d}=nx(r[2]),f=-ye.SWASH_LOW*Ko.swash*Math.sqrt(a*l);return{m:s,t:r[0],H0:i,I:r[2],B0:on(o,a,r[3],l,c),B1:on(o,a,n,l,h),R:rx(i*a,c)*ix(e,s),lo:f*c,lo1:f*h,tUp:u,dur:d}}function F0(t,e){return t.B0+(t.B1-t.B0)*tr(e/t.I,0,1)}function cd(t,e){return t.lo+(t.lo1-t.lo)*tr(e/t.I,0,1)}function ci(t,e){let a=F0(t,e),o=cd(t,e);if(e<0||e>=t.dur)return a+o;if(e<t.tUp){let r=1-e/t.tUp;return a+o+(t.R-o)*(1-r*r)}let s=(e-t.tUp)/(t.dur-t.tUp);return a+t.R-(t.R-o)*Math.pow(s,1.6)}function hi(t){return F0(t,t.tUp)+t.R}function hd(t,e){let a=t.tUp;for(let o=0;o<2;o++){let s=Math.pow(tr((t.R-(e-F0(t,a)))/Math.max(t.R-cd(t,a),.001),0,1),.625);a=t.tUp+s*(t.dur-t.tUp)}return a}function D0(t,e,a,o,s,r=1){let n=Math.min(Math.max(a/(ye.H0_MEAN*o),.5),1.6),i=Ma(t/30,e,21.7),l=ar(.34-.12*(n-1),.6,i)*Math.min(Math.max(.3+.6*n,0),1),c=10+24*Ma(t/80,e,33.1)+8*(n-1),h=(.02+.05*Ma(t/50,e,41.3))*Math.min(Math.max(a/ye.H0_MEAN,.5),1.6);return{amount:Math.min(l*s,1),lifetime:Math.max(c,8)*r,bandWidth:h}}function ud(t,e,a,o){let[s,r,n,i,l]=ye.SECTION,c=ar(sn[0],sn[1],o);if(c<=0)return 0;let h=t/s,u=Math.floor(h),d=nn,f=lx;for(let w=-2;w<=2;w++){let g=u+w;if(na(g,e,431)<z0)continue;let v=(g+.1+.8*na(g,e,401))*s,y=r+(n-r)*na(g,e,409),b=t-v;f=Math.min(f,i*na(g,e,419)+(Math.sqrt(b*b+d*d)-d)/y)}let p=f/l,m=p*p,x=f/Math.sqrt(Math.sqrt(1+m*m))-ye.SECTION[5];return c*(x>0?x*ar(ye.SECTION_DEPTH[0],ye.SECTION_DEPTH[1],a):x)}function pi(t,e,a=1){let o=t*a/Math.sqrt(Math.max(e,.03)/ii),[s,r]=ye.PLUNGE_XI;return ar(.75*s,1.25*s,o)*(1-ar(.75*r,1.25*r,o))}function ux(t,e=hx){let a=ye.LEVELS.length,o=Math.min(Math.max(Math.log(Math.max(t,1e-6)/ye.LEVEL_MIN)/cx,0),a-1);e.fill(0);let s=Math.min(Math.floor(o),a-2),r=o-s;return e[s]=1-r,e[s+1]=r,e}var ye,nt,C0,Va,rn,k0,ii,R0,Ko,tr,Yo,M0,ox,ui,di,fi,lx,sn,z0,nn,cx,hx,Jo=he(()=>{Qt();ri();ye={G:9.81,HS:vo,H0_MEAN:.627*vo,TP:ya.TP,GAMMA_B:.62,GAMMA_S:.35,DISS_K:.12,LEVEL_MIN:.4,LEVEL_RATIO:Math.pow(20,1/7),BEACH_SLOPE:.09,SETUP_C:.35,INC_C:.75,IG_C:.06,R2_C:1.1,SURF_DEPTH:2.5,SWASH_LOW:.35,SWASH_PEAK:.36,SWASH_DUR:.92,SWASH_MIN_T:6,PLUNGE_XI:[.4,2],PLUNGE_FACE:1.8,SECTION:[16,1.2,3,.8,4,1.6],SECTION_DEPTH:[.04,.18],SECTION_HAND:.1,CURL:[1,2],SQUASH:[.12,.9,.38],PERIOD_MEMORY:ya.IG_RESPONSE};ye.LEVELS=Array.from({length:8},(t,e)=>ye.LEVEL_MIN*Math.pow(ye.LEVEL_RATIO,e));nt={ENTRAIN:[.12,.4],ROLLER_AREA:.9,VOID:[.3,.45],PLUME:[.5,1],RISE:.25,BUBBLE:.0017,ASYM:.85,YIELD:.015,LIFE:30,SURF_C:.78},C0=[.482,.94,1.511],Va=24,rn=70,k0=Array.from({length:Va},(t,e)=>rn*(e/(Va-1))**2);ii=ye.G*ye.TP*ye.TP/(2*Math.PI),R0=Math.sqrt(ye.HS*ii),Ko={setup:ye.SETUP_C*ye.BEACH_SLOPE*R0,beat:ye.IG_C*R0/4,swash:ye.INC_C*ye.BEACH_SLOPE*R0,L0:ii},tr=(t,e,a)=>t<e?e:t>a?a:t;Yo=24;M0=[0,0,0,0];ox=(2*Math.PI/ya.TP)**2/ye.G;ui=6,di=12,fi=38.8,lx=9,sn=[.15,.4],z0=.3,nn=3;cx=Math.log(ye.LEVEL_RATIO),hx=new Float64Array(8)});function fd(t,e=dx){let a=42844e-9+1/(.157*(t+64.993)**2-91.296),o=1.541+.01998*t-952e-7*t*t,s=7.974-.07561*t+4724e-7*t*t;return a*(1+o*e+s*e*e)}function fx(t,e){let a=o=>(846e-7+163e-8*o-335e-10*o*o)*(Math.max(t,0)+3.354-.062*o)**2;return a(e)/a(ir)}function md(){return qa.t}function vd(){return qa.c}function cn(t){let e=pd(Number.isFinite(Number(t))?Number(t):ir,rr.min,rr.max);e!==qa.t&&(qa.t=e,xd())}function hn(t){let e=pd(Number.isFinite(Number(t))?Number(t):ln,nr.min,nr.max);e!==qa.c&&(qa.c=e,xd())}function gd(t){return H0.add(t),()=>H0.delete(t)}function xd(){qa.foam=null;for(let t of H0)t()}function ko(){if(!qa.foam){let t=qa.c,e=ln,a=qa.t,o=dd(t)/dd(e),s=o*(fd(a)/fd(ir));qa.foam={yield:nt.YIELD*(t/(t+P0)/(e/(e+P0))),life:nt.LIFE*s,persist:s,whitecapLife:s,whitecapCover:r=>o*fx(r,a)}}return qa.foam}var ir,rr,ln,nr,P0,dx,dd,qa,H0,pd,lr=he(()=>{Jo();ir=12.3,rr={min:9,max:18,step:.1},ln=.4,nr={min:.1,max:1.5,step:.05},P0=.16,dx=.0335,dd=t=>1+Math.max(t,0)/P0;qa={t:ir,c:ln,foam:null},H0=new Set,pd=(t,e,a)=>Math.min(a,Math.max(e,t))});import*as Lo from"./vendor/three-0.187.0/three.module.js";function mx(t){let e=Math.max(t,.05),a=so*W0/(e*e),o=3.5*(so/e)*Math.pow(a,-.33),s=.877*so/(2*Math.PI*e),r=Math.max(o,s),n=.0016*Math.sqrt(so*W0)*e/so,i=.21*e*e/so,l=Math.max(.076*Math.pow(Math.min(a,14300*1e3),-.22),.0081);return{lp:so/(2*Math.PI*r*r),hs:Math.min(n,i),wp:2*Math.PI*r,alpha:l}}function gx(t){let e=Math.max(t,.2),a=so/(e*e),o=.84*Math.pow(Math.tanh(Math.pow(a*W0/22e3,.4)),-.75),s=a*o*o,r=N0(s),n=Math.sqrt((.8+.065*e)*.001)*e,i=Math.max(0,.01*(1+(n<=un?1:3)*Math.log(n/un))),l=.006*Math.sqrt(o),c=o<1?1.7:1.7+6*Math.log(o),h=.08*(1+4*Math.pow(o,-3)),u=p=>{let m=N0(p),x=Math.exp(-1.25*(s/p)**2),w=Math.pow(c,Math.exp(-((Math.sqrt(p/s)-1)**2)/(2*h*h))),g=x*w*Math.exp(-o/Math.sqrt(10)*(Math.sqrt(p/s)-1)),v=Math.exp(-.25*(p/Sd-1)**2);return .5*l*(r/m)*g+.5*i*(un/m)*v};return{mss:(p,m,x=()=>1)=>{let g=Math.log(p),v=(Math.log(m)-g)/48,y=0;for(let b=0;b<48;b++){let A=Math.exp(g+(b+.5)*v);y+=u(A)*x(A)*v}return y},spread:p=>{let m=N0(p);return Math.tanh(Math.log(2)/4+4*Math.pow(m/r,2.5)+.13*(n/un)*Math.pow(un/m,2.5))},kp:s}}function bd(t,e){let a=Math.PI*(t-.5);for(let o=0;o<6;o++)a-=((a+Math.PI/2+.5*e*Math.sin(2*a))/Math.PI-t)*Math.PI/(1+e*Math.cos(2*a));return a}function go(){return pa.u10}function hr(t){pa.u10=Math.max(0,Math.min(Number(t)||0,30)),wi()}function Ed(t){if(!pa.sea){let e=Ge(4711),a=t*Math.PI/180,o=[];for(let r=0;r<pn;r++){let n=cr*Math.pow(gi/cr,r/(pn-1)),i=e();for(let l=0;l<dn;l++){let c=r*dn+l;o.push({band:r,lam:n*Math.pow(fn,.5*(e()-.5)),q:(l+i)/dn%1,back:c%8===5})}}o.sort((r,n)=>n.lam-r.lam);let s=o.map(r=>{let n=2*Math.PI/r.lam;return new Lo.Vector4(n,0,Math.sqrt(so*n+.074/1e3*n*n*n),0)});pa.sea={parts:o,base:a,uniforms:{uWindSea:{value:s},uWindSeaTail:{value:Array.from({length:Fo+2>>1},()=>new Lo.Vector4)},uWindDir:{value:new Lo.Vector2(Math.sin(a),-Math.cos(a))},uWindParams:{value:new Lo.Vector4},uWhitecap:{value:new Lo.Vector4}}},wi()}return pa.sea.uniforms}function xi(t){if(!pa.wave){let e=Ge(1234),a=t*Math.PI/180,o=[];for(let r=0;r<O0;r++){let n=e();for(let i=0;i<vi;i++)o.push({band:r,at:e(),q:(i+n)/vi%1})}let s=o.map(()=>new Lo.Vector4(1,0,0,0));pa.wave={parts:o,base:a,uniform:{value:s},chop:{value:new Lo.Vector4(2.5,0,0,0)}},wi()}return{uWaveWind:pa.wave.uniform,uWindChop:pa.wave.chop}}function wi(){let t=pa.u10,e=ro,a=gx(t),o=px(t)/a.mss(.05,2e4);if(pa.sea){let{parts:s,base:r,uniforms:n}=pa.sea,i=n.uWindSea.value,l=new Array(Fo),c=new Array(Fo);s.forEach((w,g)=>{let v=cr*Math.pow(gi/cr,w.band/(pn-1)),y=2*Math.PI/v,b=Math.hypot(i[g].x,i[g].y),A=o*a.mss(y/Math.sqrt(fn),y*Math.sqrt(fn))/dn*vx(w.lam,t),M=bd(w.q,a.spread(b)),R=r+M+(w.back?Math.PI:0);i[g].set(b*Math.sin(R),-b*Math.cos(R),i[g].z,Math.sqrt(2*A)),l[g]=A,c[g]=A*Math.cos(2*M)});let h=mi(1,2.2,t),u=Math.max(o*a.mss(wd,2e4)*h,4e-4),d=o*a.mss(wd,2e4,w=>.5*a.spread(w))*h,f=n.uWindSeaTail.value,p=w=>{let g=f[w>>1];w&1?(g.z=u,g.w=d):(g.x=u,g.y=d)};p(Fo);for(let w=Fo-1;w>=0;w--)u+=l[w],d+=c[w],p(w);let m=t<e?.3+.25*mi(.5,e,t):.55+.45*mi(4,7,t);n.uWindParams.value.set(.8,m,0,t);let x=.5*gt.BREAKER*mx(t).lp/(2*gt.AXES[1]);n.uWhitecap.value.set(Math.min(yd(t),gt.MEAN_AREA),x,gt.LIFE*ko().whitecapLife/gt.SHAPE,gt.DRIFT*t)}if(pa.wave){let{parts:s,base:r,uniform:n,chop:i}=pa.wave,l=cr*Math.sqrt(fn),c=2*Math.PI/a.kp,h=Math.max(1.15,Math.pow(1.5*c/l,1/O0));s.forEach((d,f)=>{let p=l*Math.pow(h,d.band),m=p*h,x=p*Math.pow(h,.25+.5*d.at),w=2*Math.PI/x,g=r+bd(d.q,a.spread(w)),v=o*a.mss(2*Math.PI/m,2*Math.PI/p)/vi;n.value[f].set(w*Math.sin(g),-w*Math.cos(g),Math.sqrt(so*w),Math.min(Math.sqrt(2*v),.1)/w)});let u=4*Math.sqrt(n.value.reduce((d,f)=>d+.5*f.w*f.w,0));i.value.set(Math.max(.4/Math.max(u,.001),1),0,0,0)}}var pn,dn,Fo,O0,vi,B0,ro,cr,gi,fn,wd,W0,so,px,G0,yd,gt,mi,vx,Sd,un,N0,pa,es=he(()=>{Qt();lr();pn=16,dn=3,Fo=pn*dn,O0=8,vi=3,B0=O0*vi,ro=3,cr=2.4,gi=.017,fn=Math.pow(cr/gi,1/(pn-1)),wd=2*Math.PI/(gi/Math.sqrt(fn)),W0=1e5,so=9.81,px=t=>.003+.00512*t,G0=t=>384e-8*Math.pow(Math.max(t,0),3.41),yd=(t=pa.u10)=>G0(t)*ko().whitecapCover(t),gt={AXES:[.2,.4],GROW:.1,FADE:.7,LIFE:3.5,BREAKER:.25,DRIFT:.03};{let t=gt.GROW,e=gt.FADE,a=o=>o-(1+e)*o*o/2+e*o*o*o/3;gt.SHAPE=t/2-(1+e)*t*t/3+e*t*t*t/4+a(1)-a(t)}gt.MEAN_AREA=Math.PI*gt.AXES[0]*gt.AXES[1]*gt.SHAPE;mi=(t,e,a)=>{let o=Math.min(Math.max((a-t)/(e-t),0),1);return o*o*(3-2*o)};vx=(t,e)=>t<.3?mi(1,2.2,e):1,Sd=370,un=.23,N0=t=>Math.sqrt(so/t*(1+(t/Sd)**2));pa={u10:ro,sea:null,wave:null,params:null};gd(()=>wi())});import*as ct from"./vendor/three-0.187.0/three.module.js";function xx(t,e,a){let o=ts(-2.5,-1.2,a);return o<=0?0:o*.8*(.65*Ma(e/2.6,t/5,71.3)+.35*Ma(e/.9,t/1.7,77.9)-.5)}function yx(t,e){let o=t*t/ur*e,s=o*Math.pow(1-Math.exp(-Math.pow(o,1.25)),-.4)/e;for(let r=0;r<3;r++){let n=Math.tanh(s*e),i=ur*s*n-t*t,l=ur*n+ur*s*e*(1-n*n);s-=i/l}return s}function I0(t,e=-1/0){let a=new Float32Array(4*Yo);return a.set([0,0,t,1/t]),{n:1,data:a,v:0,lo:e}}function dr(){return mn||(mn=new vn),mn}var ur,wx,bx,Et,Sx,Ex,_x,Tx,Rx,Ax,no,_d,ts,Td,Mx,Cx,mn,vn,fr=he(()=>{Rt();Lt();Jo();es();lr();ri();Xn();Qt();ur=ye.G,wx={wsw:65,wnw:110},bx={period:13,dirDeg:wx.wnw,cell:3,bounds:[-1500,-2400,300,1300],far:{cell:50,bounds:[-5e3,-16e3,6e3,16e3]},shoreStep:1,levels:[-2.4,.2,25],sampleStep:5,iterations:2,transportIterations:2};Et=20,Sx=.5,Ex=1,_x=7,Tx=17,Rx=8*3600,Ax=.15/3600,no=(t,e,a)=>t<e?e:t>a?a:t,_d=t=>{let e=new Uint16Array(t.length);for(let a=0;a<t.length;a++)e[a]=ct.DataUtils.toHalfFloat(t[a]);return e},ts=(t,e,a)=>{let o=no((a-t)/(e-t),0,1);return o*o*(3-2*o)},Td=100,Mx=.5,Cx=.25;mn=null;vn=class t{constructor(e={}){let a=performance.now(),o={...bx,...e};this.period=o.period;let s=Ju();this.sea={duration:s.duration,count:s.count,bins:s.bins,bin:s.bin,width:s.width,table:s.table,energy:1,clock:I0(1)},this.epoch=o.epoch??Aa.getTime(),this.tideMode="real",this.tideOffset=0,this.dirDeg=o.dirDeg,this.omega=2*Math.PI/o.period;let r=o.dirDeg*Math.PI/180;this.dir={x:Math.sin(r),z:-Math.cos(r)},this.c0=ur/this.omega,this.cg0=this.c0/2,this.cell=o.cell;let[n,i,l,c]=o.bounds;this.x0=n,this.z0=i,this.nx=Math.floor((l-n)/o.cell)+1,this.nz=Math.floor((c-i)/o.cell)+1,this.x1=n+(this.nx-1)*o.cell,this.z1=i+(this.nz-1)*o.cell;let h=1e-6;this.inflow={west:this.dir.x>h,east:this.dir.x<-h,north:this.dir.z>h,south:this.dir.z<-h},this.outflowZ=this.dir.z<-h?this.z0:this.dir.z>h?this.z1:null,this._solve(o);let u=performance.now();this._buildFar(o.far);let d=performance.now();this._buildShore(o),this._buildBeach(),this._buildShoreLevels(o.levels),this.timings={solve:u-a,far:d-u,shoreAndBeach:performance.now()-d},this.sea.clock.lo=this._seaWindow().lo,this.buildMs=performance.now()-a,mn||(mn=this)}_solve(e){let{nx:a,nz:o,cell:s,x0:r,z0:n,x1:i,z1:l,inflow:c}=this,h=a*o,u=new Float32Array(h),d=new Float32Array(h),f=new Float32Array(h),p=new Float32Array(h),m=new Uint8Array(h),x=new Float64Array(h).fill(1/0),w=this.dir,g=this.c0,v=this.cg0,y=this.omega,b=512,A=.05,M=200,R=new Float32Array(b),_=new Float32Array(b);for(let $=0;$<b;$++){let ve=A*Math.pow(M/A,$/(b-1)),me=yx(y,ve),D=y/me,J=2*me*ve,de=.5*(1+(J>50?0:J/Math.sinh(J)));R[$]=D,_[$]=de*D}let C=Math.log(M/A),I=($,ve)=>{let me=no(Math.log(Math.max(ve,A)/A)/C*(b-1),0,b-1.001),D=Math.floor(me),J=me-D;return $[D]+($[D+1]-$[D])*J};this.ks6=Math.sqrt(v/I(_,6));let z={},G=.15;for(let $=0;$<o;$++){let ve=n+$*s,me=Ft.at(ve);for(let D=0;D<a;D++){let J=r+D*s,de=$*a+D;if(J-me>70){u[de]=10;continue}Nt(J,ve,z);let we=z.y;u[de]=we;let ge;if(we<-G)ge=-we;else if(we<=.2&&z.rock<.5)ge=G;else if(z.zone==="beach"&&z.rock<.3&&z.headland<.3&&we<3.5)ge=G;else continue;let ce=I(R,ge)*Math.sqrt(1+.7*Math.exp(-ge/1.5)),ue=I(_,ge),Ce=Math.min(c.west?J-r:1/0,c.east?i-J:1/0,c.north?ve-n:1/0,c.south?l-ve:1/0),Le=ts(0,400,Ce);ce=g+(ce-g)*Le,ue=v+(ue-v)*Le,d[de]=1/ce,f[de]=ue,p[de]=ge}}for(let $=0;$<o;$++)for(let ve=0;ve<a;ve++){if(!(c.west&&ve===0||c.east&&ve===a-1||c.north&&$===0||c.south&&$===o-1))continue;let me=$*a+ve;if(d[me]===0)continue;let D=r+ve*s,J=n+$*s;x[me]=(D*w.x+J*w.z)/g,m[me]=1}let U=[[1,1],[-1,1],[1,-1],[-1,-1]];for(let $=0;$<e.iterations;$++)for(let[ve,me]of U){let D=me>0?0:o-1,J=me>0?o:-1,de=ve>0?0:a-1,we=ve>0?a:-1;for(let ge=D;ge!==J;ge+=me){let ce=ge*a;for(let ue=de;ue!==we;ue+=ve){let Ce=ce+ue,Le=d[Ce];if(Le===0||m[Ce])continue;let Me=Math.min(ue>0?x[Ce-1]:1/0,ue<a-1?x[Ce+1]:1/0),ot=Math.min(ge>0?x[Ce-a]:1/0,ge<o-1?x[Ce+a]:1/0),He=Le*s,Ze,Je=Me-ot;Je>=He||Je<=-He?Ze=Math.min(Me,ot)+He:Ze=.5*(Me+ot+Math.sqrt(2*He*He-Je*Je)),Ze<x[Ce]&&(x[Ce]=Ze)}}}let W=new Float32Array(h),q=new Float32Array(h),Y=$=>d[$]!==0&&x[$]<1/0;for(let $=0;$<o;$++)for(let ve=0;ve<a;ve++){let me=$*a+ve;if(!Y(me))continue;let D=ve>0&&Y(me-1),J=ve<a-1&&Y(me+1),de=$>0&&Y(me-a),we=$<o-1&&Y(me+a);W[me]=D&&J?(x[me+1]-x[me-1])/(2*s):J?(x[me+1]-x[me])/s:D?(x[me]-x[me-1])/s:w.x/g,q[me]=de&&we?(x[me+a]-x[me-a])/(2*s):we?(x[me+a]-x[me])/s:de?(x[me]-x[me-a])/s:w.z/g}let j=ye.LEVELS.length,V=new Float32Array(h),ee=new Float32Array(h),re=new Float32Array(h*j),N=new Float32Array(h*j),F=new Float32Array(h),L=new Float32Array(h),B=-w.z,T=w.x;for(let $=0;$<h;$++){if(!Y($))continue;let ve=Math.hypot(W[$],q[$])||1;if(F[$]=f[$]*W[$]/ve,L[$]=f[$]*q[$]/ve,m[$]){let me=$%a,D=($-me)/a;V[$]=1;for(let J=0;J<j;J++)re[$*j+J]=1;ee[$]=(r+me*s)*B+(n+D*s)*T}}let P=9,E=new Int32Array(4),S=new Float64Array(4),k=new Float64Array(j),O=new Float64Array(j),K=ye.DISS_K*s,Z=ye.GAMMA_B,H=ye.GAMMA_S,X=Float64Array.from(ye.LEVELS,$=>1/($*$)),ie=new Int32Array(h*4).fill(-1),le=new Float32Array(h*2);for(let $=0;$<h;$++){if(!Y($)||m[$]||!f[$])continue;let ve=$%a,me=($-ve)/a,D=F[$]/f[$],J=L[$]/f[$];if(!D&&!J)continue;let de=Math.min(Math.sqrt(ur*H*p[$])/f[$],1);for(let we=0;we<2;we++){let ge=we?-1:1,ce=D-ge*de*J,ue=J+ge*de*D,Ce,Le,Me;if(Math.abs(ce)>=Math.abs(ue)){let Ze=ve-Math.sign(ce),Je=-ue/Math.abs(ce),bt=me+Math.sign(Je);if(Ze<0||Ze>=a)continue;Ce=me*a+Ze,Le=bt>=0&&bt<o?bt*a+Ze:-1,Me=Math.abs(Je)}else{let Ze=me-Math.sign(ue),Je=-ce/Math.abs(ue),bt=ve+Math.sign(Je);if(Ze<0||Ze>=o)continue;Ce=Ze*a+ve,Le=bt>=0&&bt<a?Ze*a+bt:-1,Me=Math.abs(Je)}let ot=Y(Ce),He=Le>=0&&Y(Le);!ot&&!He||(He?ot||(Ce=Le,Me=1):(Le=Ce,Me=0),ie[$*4+we*2]=Ce,ie[$*4+we*2+1]=Le,le[$*2+we]=Me)}}let Q=new Uint8Array(h);for(let $=0;$<e.transportIterations;$++)for(let[ve,me]of U){let D=me>0?0:o-1,J=me>0?o:-1,de=ve>0?0:a-1,we=ve>0?a:-1;for(let ge=D;ge!==J;ge+=me)for(let ce=de;ce!==we;ce+=ve){let ue=ge*a+ce;if(m[ue]||d[ue]===0)continue;let Ce=0,Le=0,Me=0;for(let st=0;st<4;st++){let ft,St,Vt;if(st===0){if(ce===0){Ce+=Math.max(0,-F[ue]);continue}ft=ue-1,St=-1,Vt=0}else if(st===1){if(ce===a-1){Ce+=Math.max(0,F[ue]);continue}ft=ue+1,St=1,Vt=0}else if(st===2){if(ge===0){Ce+=Math.max(0,-L[ue]);continue}ft=ue-a,St=-1,Vt=1}else{if(ge===o-1){Ce+=Math.max(0,L[ue]);continue}ft=ue+a,St=1,Vt=1}let kt=Vt===0?F[ue]:L[ue];if(d[ft]===0){let rt=St*kt;rt>0&&(Ce+=rt);continue}let ra=St*.5*(kt+(Vt===0?F[ft]:L[ft]));ra>0?Ce+=ra:(E[Me]=ft,S[Me]=-ra,Me++,Le+=-ra)}let ot=ue*j;if(Le<=0){V[ue]=0,re.fill(0,ot,ot+j);continue}let He=0,Ze=0;k.fill(0),O.fill(0);for(let st=0;st<Me;st++){let ft=E[st],St=S[st],Vt=ft*j;He+=V[ft]*St,Ze+=ee[ft]*St;for(let kt=0;kt<j;kt++)k[kt]+=re[Vt+kt]*St,O[kt]+=N[Vt+kt]*St}ee[ue]=Ze/Le;let Je=Ce>1e-9?1/Ce:0;V[ue]=Je?Math.min(P,He*Je):P;let bt=p[ue],Bt=Math.exp(-K/bt),Ba=1/Le,fo=(Z*bt)**2,ao=(H*bt)**2,be=ue*4,pt=ue*2,yt=ie[be],_a=ie[be+1],ua=ie[be+2],ms=ie[be+3],vs=yt>=0&&Q[yt]|Q[_a]||ua>=0&&Q[ua]|Q[ms],gs=le[pt],po=le[pt+1],Ga=0;for(let st=0;st<j;st++){let ft=Je?Math.min(P,k[st]*Je):P,St=O[st]*Ba;if(vs){let kt=yt>=0?N[yt*j+st]+(N[_a*j+st]-N[yt*j+st])*gs:0,ra=ua>=0?N[ua*j+st]+(N[ms*j+st]-N[ua*j+st])*po:0,rt=Math.max(kt,ra);rt>.5&&rt>St&&(St=rt)}let Vt=fo*X[st];if(ft>Vt&&(ft=Vt,St=1),St>.5){let kt=ao*X[st];ft>kt?ft=kt+(ft-kt)*Bt:St=0}re[ot+st]=ft,N[ot+st]=St,St>0&&(Ga=1)}Q[ue]=Ga}}let te=($,ve,me)=>{let D=$;for(let J=0;J<me;J++){let de=new Float32Array(D.length);for(let we=0;we<o;we++)for(let ge=0;ge<a;ge++){let ce=we*a+ge;if(Y(ce))for(let ue=0;ue<ve;ue++){let Ce=0,Le=0;for(let Me=-1;Me<=1;Me++)for(let ot=-1;ot<=1;ot++){let He=ge+ot,Ze=we+Me;if(He<0||Ze<0||He>=a||Ze>=o)continue;let Je=Ze*a+He;if(!Y(Je))continue;let bt=(ot===0?2:1)*(Me===0?2:1);Ce+=D[Je*ve+ue]*bt,Le+=bt}de[ce*ve+ue]=Ce/Le}}D=de}return D};for(let $=0;$<h;$++)V[$]=Math.sqrt(V[$]);for(let $=0;$<re.length;$++)re[$]=Math.sqrt(re[$]);let ne=te(V,1,2),pe=te(re,j,1),Ee=te(N,j,1),Fe=new Float32Array(h),se=new Uint8Array(h);for(let $=0;$<h;$++)Y($)&&(Fe[$]=x[$],se[$]=1);let xe=6+2*j,fe=[[-1,0],[1,0],[0,-1],[0,1]],_e=new Float64Array(xe*4096);for(let $=0;$<4;$++){let ve=0;for(let me=0;me<o;me++)for(let D=0;D<a;D++){let J=me*a+D;if(se[J])continue;let de=0;for(let[ge,ce]of fe){let ue=D+ge,Ce=me+ce;ue>=0&&Ce>=0&&ue<a&&Ce<o&&se[Ce*a+ue]&&de++}if(!de)continue;if((ve+1)*xe>_e.length){let ge=new Float64Array(_e.length*2);ge.set(_e),_e=ge}let we=ve++*xe;_e.fill(0,we,we+xe),_e[we]=J;for(let[ge,ce]of fe){let ue=D+ge,Ce=me+ce;if(ue<0||Ce<0||ue>=a||Ce>=o)continue;let Le=Ce*a+ue;if(se[Le]){_e[we+1]+=(Fe[Le]-(W[Le]*ge+q[Le]*ce)*s)/de,_e[we+2]+=W[Le]/de,_e[we+3]+=q[Le]/de,_e[we+4]+=ne[Le]/de,_e[we+5]+=ee[Le]/de;for(let Me=0;Me<j;Me++)_e[we+6+Me]+=pe[Le*j+Me]/de,_e[we+6+j+Me]+=Ee[Le*j+Me]/de}}}for(let me=0;me<ve;me++){let D=me*xe,J=_e[D];Fe[J]=_e[D+1],W[J]=_e[D+2],q[J]=_e[D+3],ne[J]=_e[D+4],ee[J]=_e[D+5];for(let de=0;de<j;de++)pe[J*j+de]=_e[D+6+de],Ee[J*j+de]=_e[D+6+j+de];se[J]=1}}for(let $=0;$<o;$++)for(let ve=0;ve<a;ve++){let me=$*a+ve;if(se[me])continue;let D=r+ve*s,J=n+$*s;Fe[me]=(D*w.x+J*w.z)/g,W[me]=w.x/g,q[me]=w.z/g,ne[me]=0,ee[me]=D*B+J*T}let Pe=new Float32Array(h);for(let $=0;$<o;$++){let ve=n+$*s,me=Ft.at(ve);for(let D=0;D<a;D++){let J=$*a+D;Y(J)&&(Pe[J]=no(Math.max(-u[J],0)/Math.max(me-(r+D*s),2),0,.3))}}let Qe=new Float32Array(h*4),Ye=new Float32Array(h*4),ke=new Float32Array(h*j),Ue=new Float32Array(h*j);for(let $=0;$<h;$++){Qe[$*4]=Fe[$],Qe[$*4+1]=W[$],Qe[$*4+2]=q[$],Qe[$*4+3]=u[$],Ye[$*4]=ne[$],Ye[$*4+1]=ee[$],Ye[$*4+2]=Pe[$];for(let ve=0;ve<j;ve++){let me=(ve<4?$*4:(h+$)*4)+(ve&3);ke[me]=pe[$*j+ve],Ue[me]=Ee[$*j+ve]}}this.dataA=Qe,this.dataB=Ye;for(let $=0;$<ke.length;$++)ke[$]=ct.DataUtils.fromHalfFloat(ct.DataUtils.toHalfFloat(ke[$])),Ue[$]=ct.DataUtils.fromHalfFloat(ct.DataUtils.toHalfFloat(Ue[$]));this.dataC=ke,this.dataD=Ue}_buildFar(e){let[a,o,s,r]=e.bounds,n=e.cell,i=Math.floor((s-a)/n)+1,l=Math.floor((r-o)/n)+1,c=new Float32Array(i*l*4),h={};for(let u=0;u<l;u++){let d=o+u*n,f=Ft.at(d);for(let p=0;p<i;p++){let m=a+p*n,x;m-f>200?x=50:x=Nt(m,d,h).y,c[(u*i+p)*4]=x}}this.far={x0:a,z0:o,cell:n,nx:i,nz:l,data:c}}sample(e,a,o={}){let{x0:s,z0:r,x1:n,z1:i,dir:l,c0:c}=this;if(o.KL||(o.KL=new Float64Array(8),o.BL=new Float64Array(8)),e>=s&&e<=n&&a>=r&&a<=i){this._bilin(e,a,o);let u=this.beach?this.beachGround(e,a):null;return u!==null&&(o.g+=(u-o.g)*this._beachW),o.T+=xx(e,a,o.g),o}let h=this.groundFar(e,a);return this._outflowEdge(e,a,o)?(o.g=h,o):(o.g=h,o.T=(e*l.x+a*l.z)/c,o.gx=l.x/c,o.gz=l.z/c,o.K=1,o.Q=e*-l.z+a*l.x,o.S=0,o.KL.fill(1),o.BL.fill(0),o)}_outflowEdge(e,a,o){let{x0:s,x1:r,z0:n,nz:i,cell:l,dir:c,c0:h,outflowZ:u}=this;if(u===null)return!1;let d=(a-u)/c.z;if(!(d>0))return!1;let f=e-c.x*d;return f<s||f>r?!1:(this._bilin(f,u===n?n:n+(i-1.001)*l,o),o.T+=d/h,!0)}_bilin(e,a,o){let{x0:s,z0:r,cell:n,nx:i,nz:l}=this;o.KL||(o.KL=new Float64Array(8),o.BL=new Float64Array(8));let c=no((e-s)/n,0,i-1.0001),h=no((a-r)/n,0,l-1.0001),u=Math.floor(c),d=Math.floor(h),f=c-u,p=h-d,m=(d*i+u)*4,x=m+4,w=m+i*4,g=w+4,v=(1-f)*(1-p),y=f*(1-p),b=(1-f)*p,A=f*p,M=(I,z)=>I[m+z]*v+I[x+z]*y+I[w+z]*b+I[g+z]*A,R=this.dataA,_=this.dataB;o.T=M(R,0),o.gx=M(R,1),o.gz=M(R,2),o.g=M(R,3),o.K=M(_,0),o.Q=M(_,1),o.S=M(_,2);let C=i*l*4;for(let I=0;I<4;I++)o.KL[I]=M(this.dataC,I),o.BL[I]=M(this.dataD,I),o.KL[I+4]=M(this.dataC,C+I),o.BL[I+4]=M(this.dataD,C+I);return o}groundFar(e,a){let o=this.far,s=(e-o.x0)/o.cell,r=(a-o.z0)/o.cell;if(s<0||r<0||s>o.nx-1||r>o.nz-1)return-60;let n=Math.min(Math.floor(s),o.nx-2),i=Math.min(Math.floor(r),o.nz-2),l=s-n,c=r-i,h=o.data,u=o.nx,d=h[(i*u+n)*4],f=h[(i*u+n+1)*4],p=h[((i+1)*u+n)*4],m=h[((i+1)*u+n+1)*4];return(d*(1-l)+f*l)*(1-c)+(p*(1-l)+m*l)*c}_buildShore(e){let[a,o]=Ao,s=a-20,r=o+20,n={},i=[],l=new Float32Array(Et*131072),c=0;for(let d=s;d<=r+1e-6;d+=e.sampleStep){let f=Ft.at(d);this.sample(f,d,n);let p=n.T,m=n.Q,x=c,w=f,g=d,v=null;for(let y=0;y<1500;y++){this.sample(w,g,n);let b=-n.g;if((c+1)*Et>l.length){let _=new Float32Array(l.length*2);_.set(l),l=_}let A=c++*Et;l[A]=w,l[A+1]=g,l[A+2]=b,l[A+3]=n.T;for(let _=0;_<8;_++)l[A+4+_]=n.KL[_],l[A+12+_]=n.BL[_];if(v===null&&b>=6&&(v=n.K/this.ks6),b>Tx&&y>40)break;let M=Math.hypot(n.gx,n.gz)||1,R=b>_x?Ex:Sx;w-=n.gx/M*R,g-=n.gz/M*R}i.push({s:d,xs:f,Tshore:p,Q:m,Kr:Math.min(v??1,1.3),o:x,n:c-x})}this.profiles={s0:s,ds:e.sampleStep,rows:i,pk:l.slice(0,c*Et)};let h=Math.floor((r-s)/e.shoreStep)+1,u=new Float32Array(h*4);for(let d=0;d<h;d++){let f=s+d*e.shoreStep,p=Ft.at(f);this.sample(p,f,n);let m=no((f-s)/e.sampleStep,0,i.length-1.0001),x=Math.floor(m),w=m-x;u[d*4]=n.T,u[d*4+1]=n.Q,u[d*4+2]=i[x].Kr*(1-w)+i[x+1].Kr*w,u[d*4+3]=p}this.shoreTable={s0:s,ds:e.shoreStep,n:h,data:u},this.shoreSamples=[];for(let d=a;d<=o+1e-6;d+=e.sampleStep){let f=this._row(d),p=this._breaks(f,ye.H0_MEAN,0,0,0),m=p[0]||{brk:{x:f.xs,z:d},tBreak:f.Tshore};this.shoreSamples.push({s:d,shore:{x:f.xs,z:d},brk:m.brk,Tshore:f.Tshore,Tbreak:m.tBreak,Kr:f.Kr,Q:f.Q,breaks:p})}}_buildBeach(){let e=this.shoreTable,a=-60,o=.25,s=Math.round((44-a)/o)+1,r=e.n,n=new Float32Array(s*r*4);for(let i=0;i<r;i++){let l=e.s0+i*e.ds,c=Ft.at(l),h=Ft.d(l),u=Math.sqrt(1+h*h);for(let d=0;d<s;d++)n[(i*s+d)*4]=De(c+(a+d*o)*u,l)}this.beach={n0:a,dn:o,nn:s,rows:r,data:n}}beachGround(e,a){let o=this.shoreTable,s=this.beach,r=(a-o.s0)/o.ds;if(r<0||r>s.rows-1)return null;let n=Ft.at(a),i=Ft.d(a),l=((e-n)/Math.sqrt(1+i*i)-s.n0)/s.dn;if(l<0||l>s.nn-1)return null;let c=Math.min(Math.floor(r),s.rows-2),h=Math.min(Math.floor(l),s.nn-2),u=r-c,d=l-h,f=s.data,p=s.nn;this._beachW=ts(0,12,l)*ts(0,12,p-1-l)*ts(0,2,r)*ts(0,2,s.rows-1-r);let m=f[(c*p+h)*4],x=f[(c*p+h+1)*4],w=f[((c+1)*p+h)*4],g=f[((c+1)*p+h+1)*4];return(m*(1-d)+x*d)*(1-u)+(w*(1-d)+g*d)*u}_buildShoreLevels([e,a,o]){let s=this.shoreTable,r=this.beach,n=new Float32Array(s.n*(1+o)*4);n.set(s.data);let i={},l=-220;for(let c=0;c<s.n;c++){let h=s.s0+c*s.ds,u=Ft.at(h),d=Ft.d(h),f=Math.sqrt(1+d*d),p=v=>{if(v>=r.n0){let y=Math.min((v-r.n0)/r.dn,r.nn-1.0001),b=Math.floor(y),A=y-b;return r.data[(c*r.nn+b)*4]*(1-A)+r.data[(c*r.nn+b+1)*4]*A}return this._bilin(u+v*f,h,i).g},m=o-1,x=(r.nn-1)*r.dn+r.n0,w=p(x),g=(v,y)=>{let b=u+y*f,A=((1+v)*s.n+c)*4;n[A]=this.sample(b,h,i).T,n[A+1]=b};for(;m>=0&&w<e+m*a;)g(m--,x);for(let v=x;m>=0&&v>l;){let y=v>r.n0?r.dn:1;v-=y;let b=p(v);for(;m>=0&&b<e+m*a;){let A=e+m*a;g(m--,v+y*((A-b)/Math.max(w-b,1e-6)))}w=b}for(;m>=0;)g(m--,l)}s.data=n,s.levels={z0:e,dz:a,count:o}}_row(e){let a=this.profiles;return a.rows[no(Math.round((e-a.s0)/a.ds),0,a.rows.length-1)]}shoreAt(e){let a=this.shoreTable,o=no((e-a.s0)/a.ds,0,a.n-1.0001),s=Math.floor(o),r=o-s,n=a.data,i=l=>n[s*4+l]*(1-r)+n[s*4+4+l]*r;return[i(0),i(1),i(2),i(3)]}shoreAtLevel(e,a){let o=this.shoreTable,s=o.levels,r=o.data,n=no((e-o.s0)/o.ds,0,o.n-1.001),i=no((a-s.z0)/s.dz,0,s.count-1.001),l=Math.floor(n),c=Math.floor(i)+1,h=n-l,u=i-Math.floor(i),d=(f,p)=>r[(f*o.n+l)*4+p]*(1-h)+r[(f*o.n+l+1)*4+p]*h;return[d(c,0)*(1-u)+d(c+1,0)*u,d(c,1)*(1-u)+d(c+1,1)*u]}_taper(e){let a=this.shoreTable,o=a.s0,s=a.s0+(a.n-1)*a.ds,r=(n,i,l)=>{let c=no((l-n)/(i-n),0,1);return c*c*(3-2*c)};return r(o,o+20,e)*(1-r(s-20,s,e))}_breaks(e,a,o,s,r){let n=this.profiles.pk,i=e.n,l=[],c=this._brkKL||(this._brkKL=new Float64Array(8)),h=this._brkBL||(this._brkBL=new Float64Array(8)),u=this.sea,d=Qo(u,o),f=sr(u,d),p=this._brkScratch&&this._brkScratch.B.length>=i?this._brkScratch:this._brkScratch={B:new Float64Array(i*2),H:new Float64Array(i*2),h:new Float64Array(i*2)};for(let g=i-1;g>=0;g--){let v=(e.o+g)*Et,y=-n[v+2],b=n[v+1],A=s+this._taper(b)*Math.sqrt(this.shoreAt(b)[2])*id(s-y)*on(0,1,r,u.energy,f);for(let R=0;R<8;R++)c[R]=n[v+4+R],h[R]=n[v+12+R];let M=L0(c,h,a,y,A,f);p.B[g]=M.beta,p.H[g]=M.H,p.h[g]=A-y}let m=g=>n[(e.o+g)*Et+3],x=!0,w=i-1;for(let g=i-1;g>=0;g--){let v=(e.o+g)*Et,y=Math.max(n[v+2],0)/Math.max(Math.hypot(n[v]-n[e.o*Et],n[v+1]-n[e.o*Et+1]),2),b=m(g)-ud(e.Q,o,p.h[g],pi(y,p.H[g],f));for(;w>0&&m(w-1)<=b;)w--;let A=p.B[w],M=p.H[w];if(w>0&&m(w)<b){let _=(b-m(w))/Math.max(m(w-1)-m(w),1e-9);A+=(p.B[w-1]-A)*_,M+=(p.H[w-1]-M)*_}let R=b-m(g);if(Math.abs(R)>=.01){let _=ts(0,ye.SECTION_HAND,Math.sign(-R)*(p.B[g]-A));A=p.B[g]+(A-p.B[g])*_,M=p.H[g]+(M-p.H[g])*_}else A=p.B[g],M=p.H[g];if(x&&A>.5&&p.h[g]>.05){let _=(e.o+g)*Et,C=(e.o+w)*Et,I=Math.max(n[C+2],0)/Math.max(Math.hypot(n[C]-n[e.o*Et],n[C+1]-n[e.o*Et+1]),2);l.push({tBreak:n[_+3]+d,brk:{x:n[_],z:n[_+1]},Hb:M,depth:p.h[g],P:pi(I,M,f),from:{x:n[C],z:n[C+1],depth:p.h[w]}}),x=!1}else!x&&A<.3&&(x=!0)}return l}setClock(e,a=0){this.epoch=(typeof e=="number"?e:e.getTime())-1e3*a}setSwell(e,{immediate:a=!1}={}){let o=Math.max(Number(e)||vo,.1);this.sea.energy=o/vo,this._seaTarget=Zu(o)/ya.TP,(a||this._seaTick===void 0&&!this.deserialized)&&this._setSeaClock(I0(this._seaTarget,this.sea.clock.lo))}get swell(){return vo*(this.sea.energy??1)}get seaPeriod(){return ya.TP*(this._seaTarget??1)}periodAt(e){return ya.TP*sr(this.sea,e)}tickSea(e){let a=this._seaTick,o=Math.fround(this._seaTarget??1);this._seaTick=e;let s=this.sea.clock,r=s.data,n=this._seaWindow();if(a!==void 0&&e<a-1){(s.n>1||r[2]!==o)&&this._setSeaClock(I0(o,s.lo));return}let i=!1;for(;s.n>1&&r[4]<e-n.hi-Td;)r.copyWithin(0,4,4*s.n),s.n--,i=!0;let l=4*(s.n-1),c=e-n.lo;if(r[l+2]!==o){if(s.n>1&&r[l]>c+Cx)r[l-2]===o?s.n--:(r[l+2]=o,r[l+3]=Math.fround(1/o)),i=!0;else if(s.n<Yo){let h=Math.fround(Math.max(c+Mx,s.n>1?r[l]+n.spacing:-1/0)),u=Math.fround(Xo(this.sea,h));r.set([h,u,o,Math.fround(1/o)],4*s.n),s.n++,i=!0}}i&&s.v++}_seaWindow(){if(this._seaWin)return this._seaWin;let e=1/0,a=-1/0;for(let o=0;o<this.dataA.length;o+=4){let s=this.dataA[o];s<e&&(e=s),s>a&&(a=s)}return this._seaWin={lo:e,hi:a,spacing:(a-e+Td)/(Yo-2)}}getSeaClock(){let e=this.sea.clock;return{n:e.n,data:e.data.slice(),v:e.v,lo:e.lo}}setSeaClock(e){this._setSeaClock(e)}_setSeaClock(e){let a=this.sea.clock;a.data.set(e.data),a.n=e.n,a.lo=e.lo??a.lo,a.v=Math.max(a.v,e.v??0)+1}setTide(e=this.tideMode,a=this.tideOffset){this.tideMode=e==="fixed"?"fixed":"real",this.tideOffset=Number(a)||0}tide(e){return(this.tideMode==="fixed"?0:_s(this.epoch+1e3*e))+this.tideOffset}seepLevel(e){let a=-1/0;for(let o=0;o<=Rx;o+=600)a=Math.max(a,this.tide(e-o)-Ax*o);return a}levelAt(e,a){let[o,,s]=this.shoreAt(e);return on(this.tide(a),s,nd(this.sea,a-o)[0],this.sea.energy,sr(this.sea,a-o))}_since(e,a){return a-this.shoreAtLevel(e,this.levelAt(e,a))[0]}_arrival(e,a){let o=Qo(this.sea,a),s=this.shoreAt(e)[0]+o;for(let r=0;r<4;r++)s=this.shoreAtLevel(e,this.levelAt(e,s))[0]+o;return s}_swash(e,a,o){let[,s,r]=this.shoreAt(e);return ld(this.sea,s,r,this.tide(o),a)}crestInfo(e,a){let o=this._arrival(e,a),s=this._swash(e,a,o),r=this._row(e),n=r.s===e?s.H0:li(this.sea,this.shoreAt(r.s)[1],a),i=r.s===e?o:this._arrival(r.s,a),l=this._breaks(r,n,a,this.tide(i),an(this.sea,a)[3]),c=l[0]||{tBreak:o,brk:{x:this.shoreAtLevel(e,s.B0)[1],z:e},Hb:0,depth:0};return{s:e,m:a,H0:s.H0,Hb:c.Hb,breakDepth:c.depth,brk:c.brk,tBreak:c.tBreak,tShore:o,level:s.B0,runup:hi(s),backwash:s.B0+s.lo,swashUp:s.tUp,swashDur:s.dur,breaks:l,strandedFoam:D0(e,a,s.H0,this.sea.energy??1,this.beachFoamSupply(),ko().persist)}}crestOnRay(e,a,o,s={}){let r=this._row(e),n=this.profiles.pk,i=A=>n[(r.o+A)*Et+3],l=o-Qo(this.sea,a),c=0,h=r.n-1;if(r.n<2||l>i(0)||l<i(h))return null;for(;h-c>1;){let A=c+h>>1;i(A)>=l?c=A:h=A}let u=(r.o+c)*Et,d=(r.o+h)*Et,f=n[u+3]-n[d+3],p=f>0?(n[u+3]-l)/f:0;s.x=n[u]+(n[d]-n[u])*p,s.z=n[u+1]+(n[d+1]-n[u+1])*p;let m=Math.max(c-2,0),x=Math.min(h+2,r.n-1),w=(r.o+m)*Et,g=(r.o+x)*Et,v=n[w]-n[g],y=n[w+1]-n[g+1],b=Math.hypot(v,y)||1;return s.kx=v/b,s.kz=y/b,s.c=b/Math.max(n[w+3]-n[g+3],.001),s}crestAmplitude(e,a){let o=this._breaks(this._row(e),li(this.sea,this.shoreAt(e)[1],a),a,this.tide(this._arrival(e,a)),an(this.sea,a)[3]);return o.length?o[0].Hb:0}runup(e,a){return hi(this._swash(e,a,this._arrival(e,a)))}crestTime(e){return Qo(this.sea,e)}crestCountAt(e,a){return sd(this.sea,e,a)}crestIndexAt(e,a){return Math.floor(Zo(this.sea,this._since(e,a)))}swashEdgeAt(e,a){let o=this._since(e,a),s=Math.floor(Zo(this.sea,o)),r=this._swash(e,s,a),n=this._swash(e,s-1,a),i=ci(r,o-Qo(this.sea,s)),l=o-Qo(this.sea,s-1);return l<n.dur?Math.max(i,ci(n,l)):i}foamPopRate(e,a){let o=this._since(e,a),s=Math.floor(Zo(this.sea,o)),r=-1/0,n=0,i=this.sea.energy??1,l=this.beachFoamSupply(),c=ko().persist;for(let h=0;h<di;h++){let u=s-h,d=o-Qo(this.sea,u),f=this._swash(e,u,a);if(h>=ui&&(c<=1||d-f.tUp>fi*c))break;let p=hi(f),m=ci(f,d),x=D0(e,u,f.H0,i,l,c),w=Math.max(p-2*x.bandWidth,r),g=Math.max(p-.5*x.bandWidth,.5*(w+p));if(h<2&&d<f.dur&&g<m){r=Math.max(r,m);continue}if(x.amount>0&&p>w){let v=(d-hd(f,g))/x.lifetime;if(v>0&&v<1){let y=(p-w+.03)/ye.BEACH_SLOPE,b=720*.6*x.amount*y;n+=b*6*v*(1-v)/x.lifetime}}r=Math.max(r,d<f.tUp?m:p)}return n}carriedFoam(){let e=this.sea.energy??1,a=this._seaTarget??1,o=go(),s=ko();if(e!==this._supE||a!==this._supS||o!==this._supU||s!==this._supW){if(!this._carryRef){let i={yield:nt.YIELD,life:nt.LIFE,whitecapLife:1,whitecapCover:()=>1};this._carryRef=this._breakFoamCarry(1,1,i),this._supRef=this._carryRef[0]+this._windFoamFlux(ro,i)}let r=this._breakFoamCarry(e,a,s),n=this._windFoamFlux(o,s);for(let i=0;i<r.length;i++)r[i]+=n;this._carry=r,this._supply=r[0]/this._supRef,this._supE=e,this._supS=a,this._supU=o,this._supW=s}return this._carry}beachFoamSupply(){return this.carriedFoam(),this._supply}_breakFoamCarry(e,a,o){let s=this.profiles.pk,r=this.profiles.rows,n=Va,i=new Float64Array(8),l=new Float64Array(8),c=new Float32Array(n),h=0;for(let d=0;d<r.length;d+=2,h++){let f=r[d],p=f.o*Et,m=s[p+3],x=0,w=n-1,g=1/0,v=0;for(let y=f.n-1;y>=0;y--){let b=(f.o+y)*Et,A=s[b+2],M=m-s[b+3];if(y<f.n-1&&(x*=Math.exp(-(s[b+3]-s[b+Et+3])/o.life)),A>.02&&y>0){for(let C=0;C<8;C++)i[C]=s[b+4+C],l[C]=s[b+12+C];let R=Math.hypot(s[b]-s[b-Et],s[b+1]-s[b-Et+1]),_=A/Math.max(Math.hypot(s[b]-s[p],s[b+1]-s[p+1]),2);for(let C of C0){let I=L0(i,l,ye.H0_MEAN*e*C,-A,0,a),z=ts(.3,.7,I.beta);z>0&&(x+=z*td(I.H,A,pi(_,I.H,a)).V*R/C0.length)}}for(;w>=0&&k0[w]>=M;){let R=k0[w];c[w]+=g===1/0||g===M?x:v+(x-v)*(g-R)/(g-M),w--}g=M,v=x}for(;w>=0;w--)c[w]+=x}let u=o.yield/(h*ye.TP*a);for(let d=0;d<n;d++)c[d]*=u;return c}_windFoamFlux(e,a){let o=Math.min(G0(e)*a.whitecapCover(e),gt.MEAN_AREA),s=gt.GROW,r=gt.SHAPE/(s/2+(1-s)*(1-s)/2);return o/r*ad(r)*gt.SHAPE/(gt.LIFE*a.whitecapLife)*a.yield*a.life*gt.DRIFT*e}shoreTime(e){return this.shoreAt(e)[0]}serialize(){let e=this.profiles,a=this.shoreTable,o=e.pk.slice(),s=a.data.slice(),r=this.sea.table.slice(),n={v:3,period:this.period,dirDeg:this.dirDeg,omega:this.omega,dir:{...this.dir},c0:this.c0,cg0:this.cg0,profiles:{s0:e.s0,ds:e.ds,rows:e.rows,pk:o},shoreTable:{s0:a.s0,ds:a.ds,n:a.n,levels:{...a.levels},data:s},sea:{...this.sea,table:r,clock:this.getSeaClock()},seaTarget:this._seaTarget,epoch:this.epoch,tideMode:this.tideMode,tideOffset:this.tideOffset,shoreSamples:this.shoreSamples,timings:this.timings,buildMs:this.buildMs};return{data:n,transfer:[o.buffer,s.buffer,r.buffer,n.sea.clock.data.buffer]}}static deserialize(e){if(!e||e.v!==3)throw new Error("WaveField.deserialize: unknown format");let a=Object.create(t.prototype);return Object.assign(a,e),a._seaTarget=e.seaTarget,delete a.v,delete a.seaTarget,a.deserialized=!0,a}gpu(){if(this._gpu)return this._gpu;let e=(s,r,n,i=ct.FloatType)=>{let l=new ct.DataTexture(s,r,n,ct.RGBAFormat,i);return l.minFilter=l.magFilter=ct.NearestFilter,l.wrapS=l.wrapT=ct.ClampToEdgeWrapping,l.generateMipmaps=!1,l.needsUpdate=!0,l},a=this.far,o=this.shoreTable;return this._gpu={fieldA:e(this.dataA,this.nx,this.nz),fieldB:e(this.dataB,this.nx,this.nz),fieldC:e(_d(this.dataC),this.nx,2*this.nz,ct.HalfFloatType),fieldD:e(_d(this.dataD),this.nx,2*this.nz,ct.HalfFloatType),far:e(a.data,a.nx,a.nz),shore:e(o.data,o.n,1+o.levels.count),shoreLevels:new ct.Vector3(o.levels.z0,o.levels.dz,o.levels.count),sea:e(this.sea.table,this.sea.width,2),seaGrid:new ct.Vector4(this.sea.duration,this.sea.count,this.sea.bin,this.sea.bins),beach:e(this.beach.data,this.beach.nn,this.beach.rows),beachGrid:new ct.Vector3(this.beach.n0,this.beach.dn,this.beach.nn),grid:new ct.Vector4(this.x0,this.z0,this.cell,0),gridN:new ct.Vector2(this.nx,this.nz),farGrid:new ct.Vector4(a.x0,a.z0,a.cell,0),farN:new ct.Vector2(a.nx,a.nz),shoreGrid:new ct.Vector3(o.s0,o.ds,o.n),dir:new ct.Vector4(this.dir.x,this.dir.z,1/this.c0,this.period)},this._gpu}}});function gn(t,e){let a=new Float32Array(t);for(let o=0;o<t;o++)a[o]=e()+e()+e()-1.5;return a}function U0(t,e){let a=gn(t,e),o=new Float32Array(t),s=0,r=0,n=0,i=0,l=0,c=0,h=0;for(let u=0;u<t;u++){let d=a[u];s=.99886*s+d*.0555179,r=.99332*r+d*.0750759,n=.969*n+d*.153852,i=.8665*i+d*.3104856,l=.55*l+d*.5329522,c=-.7616*c-d*.016898,o[u]=s+r+n+i+l+c+h+d*.5362,h=d*.115926}return o}function Fx(t,e,a){let o=gn(t,e),s=new Float32Array(t),r=Math.exp(-2*Math.PI*20/a),n=0;for(let i=0;i<t;i++)n=r*n+o[i],s[i]=n;return s}function Dx(t,e,a){let o=new Float32Array(t),s=gn(t,e),r=Math.exp(-2*Math.PI*300/a),n=0,i=0,l=new Float32Array(t);for(let u=0;u<t;u++)n=r*n+(1-r)*(e()-.5),l[u]=Math.abs(n),i+=l[u];i/=t;for(let u=0;u<t;u++)o[u]=s[u]*(.35+.65*l[u]/i);bi(o);let c=new Float32Array(t),h=2e4;for(let u=0;u+=Math.max(1,Math.round(-Math.log(1-e())/h*a)),!(u>=t);){let d=Math.max(-2.5,Math.min(2.5,(e()+e()+e()-1.5)*2)),f=.5+1.5*e();for(let p=0;p<6&&u+p<t;p++)c[u+p]+=d*Math.exp(-p/f)}bi(c);for(let u=0;u<t;u++)o[u]=Math.sqrt(.75)*o[u]+.5*c[u];return o}function zx(t,e,a,o){let s=new Float32Array(t);for(let[r,n,i]of o){let l=bi(r(t,e,a));for(let[h,u,d,f]of n)Rd(l,a,h,u,d,f);let c=Math.sqrt(i);for(let h=0;h<t;h++)s[h]+=c*l[h]}return s}function Rd(t,e,a,o,s,r=0){o=Math.min(o,.45*e);let n=2*Math.PI*o/e,i=Math.cos(n),l=Math.sin(n)/(2*s),c,h,u,d,f,p;if(a==="lowpass")h=1-i,c=u=h/2,d=1+l,f=-2*i,p=1-l;else if(a==="highpass")h=-(1+i),c=u=(1+i)/2,d=1+l,f=-2*i,p=1-l;else if(a==="bandpass")c=l,h=0,u=-l,d=1+l,f=-2*i,p=1-l;else{let v=Math.pow(10,r/40);c=1+l*v,h=-2*i,u=1-l*v,d=1+l/v,f=-2*i,p=1-l/v}c/=d,h/=d,u/=d,f/=d,p/=d;let m=0,x=0,w=0,g=0;for(let v=0;v<t.length;v++){let y=t[v],b=c*y+h*m+u*x-f*w-p*g;x=m,m=y,g=w,w=b,t[v]=b}return t}function bi(t){let e=0;for(let o=0;o<t.length;o++)e+=t[o]*t[o];let a=1/Math.sqrt(e/t.length||1);for(let o=0;o<t.length;o++)t[o]*=a;return t}function Px(t,e,a,o){let s=new Float32Array(a);for(let r=o;r<a;r++)s[r]=t[e+r];for(let r=0;r<o;r++){let n=Math.PI/2*(r/o);s[r]=t[e+r]*Math.sin(n)+t[e+a+r]*Math.cos(n)}return s}function V0(t,e=1){let a={},o=0;for(let[s,r]of Object.entries(Hx)){let n=Ge(e*7919+ ++o*104729),i=Math.round(r.secs*t),l=Math.round(kx*t),c=Math.round(Lx*t),h=bi(r.gen(c+i+l,n,t));for(let[u,d,f,p]of r.filters)Rd(h,t,u,d,f,p);a[s]=Px(h,c,i,l)}return{sampleRate:t,data:a}}function Ad(t,e=1,a=null){let{sampleRate:o,data:s}=a||V0(t.sampleRate,e),r={};for(let[n,i]of Object.entries(s)){let l=t.createBuffer(1,i.length,o);l.copyToChannel(i,0),r[n]=l}return r}var kx,Lx,Hx,q0=he(()=>{Qt();kx=.12,Lx=.5;Hx={outer:{secs:18.7,filters:[],gen:(t,e,a)=>zx(t,e,a,[[U0,[["highpass",35,.6],["peaking",160,.8,3],["lowpass",1300,.5]],.85],[gn,[["highpass",1200,.6],["lowpass",5e3,.6]],.15]])},crash:{gen:U0,secs:17.3,filters:[["highpass",45,.6],["peaking",250,.8,3],["lowpass",3400,.5]]},hiss:{gen:gn,secs:13.1,filters:[["highpass",750,.6],["lowpass",8e3,.6]]},swash:{gen:U0,secs:16.1,filters:[["bandpass",2300,.5]]},fizz:{gen:Dx,secs:14.9,filters:[["highpass",2600,.6],["highpass",2600,.6],["lowpass",12e3,.6]]},roar:{gen:Fx,secs:12.7,filters:[["lowpass",380,.5]]}}});function Wd(t,e,a,o,s=t.sampleRate){let r=Math.round(a*s),n=Math.round(.1*s),i=t.createBuffer(e,r,s);for(let l=0;l<e;l++){let c=new Float32Array(r+n);o(c);let h=0;for(let f=0;f<r+n;f++)h+=c[f]*c[f];let u=1/Math.sqrt(h/(r+n)||1),d=i.getChannelData(l);for(let f=0;f<r;f++)d[f]=c[f]*u;for(let f=0;f<n;f++){let p=(f+.5)/n;d[f]=d[f]*Math.sin(.5*Math.PI*p)+c[r+f]*u*Math.cos(.5*Math.PI*p)}}return i}function sw(t,e){let a=0;for(let s=0;s<t.length;s++)a=.998*a+(e()-.5),t[s]=a;let o=0;for(let s=0;s<t.length;s++)o+=t[s];o/=t.length;for(let s=0;s<t.length;s++)t[s]-=o}function rw(t,e,a){let o=0;for(;;){o+=-Math.log(1-a())/250;let s=Math.floor(o*e);if(s>=t.length)break;let r=3e3+6e3*a(),n=(1e-4+3e-4*a())*e,i=.05+Math.pow(a(),4),l=a()<.5?-1:1,c=Math.min(t.length-s,Math.ceil(6*n));for(let h=0;h<c;h++)t[s+h]+=l*i*Math.sin(2*Math.PI*r*h/e)*Math.exp(-h/n)}}function Od(t,e,a,o,s){let r=t.sampleRate,n=Math.ceil(r*(.002+7*a)),i=t.createBuffer(1,n,r),l=i.getChannelData(0),c=.0015,h=s*a,u=0;for(let d=0;d<n;d++){let f=d/r,p=e*(1+o*(1-Math.exp(-f/h)));u+=2*Math.PI*p/r;let m=f<c?Math.sin(.5*Math.PI*f/c)**2:1,x=d>.85*n?.5+.5*Math.cos(Math.PI*(d-.85*n)/(.15*n)):1;l[d]=Math.sin(u)*m*Math.exp(-f/a)*x}return i}function nw(t,e){let a=t.sampleRate,o=Math.round(.6*a),s=t.createBuffer(2,o,a);for(let r=0;r<2;r++){let n=s.getChannelData(r),i=0,l=0;for(let c=0;c<o;c++){let h=c/a,u=e()+e()+e()-1.5;l+=.15*(u-l);let d=u-.6*i;i=u;let f=(h<.006?Math.sin(.5*Math.PI*h/.006)**2:1)*(.7*Math.exp(-h/.08)+.3*Math.exp(-h/.2))*(c>.9*o?(o-c)/(.1*o):1);n[c]=(.6*d+.6*l)*f}}return s}var Md,Cd,Nx,Wx,Ox,Bx,Gx,kd,Ix,Ux,Ld,Vx,qx,$x,jx,Fd,Dd,Kx,zd,Pd,Hd,Xx,Yx,Qx,Zx,Jx,ew,tw,aw,Nd,xn,ow,yi,Bd=he(()=>{Qt();Md=620,Cd=300,Nx=1.6,Wx=[.5176,.7071,1.9319],Ox=[.5412,1.3066],Bx=180,Gx=4,kd=.6,Ix=1.25,Ux=.15,Ld=[-.1,.12],Vx=.03,qx=.07,$x=1600,jx=.05,Fd=700,Dd=12e3,Kx=.9,zd=.12,Pd=.3,Hd=.012,Xx=15e-5,Yx=.12,Qx=.012,Zx=.05,Jx=.03,ew=.8,tw=.5,aw=28,Nd=.03,xn=(t,e,a)=>t<e?e:t>a?a:t,ow=(t,e,a)=>{let o=xn((a-t)/(e-t),0,1);return o*o*(3-2*o)},yi=class{constructor(e,{input:a,output:o,seed:s=1,oneShots:r=!0,bed:n=!0}){this.ctx=e,this.oneShotsOn=r,this.bedOn=n,this.input=a,this.output=o,this.seed=s,this.rand=Ge(s*7919+17>>>0);let i=l=>{let c=e.createGain();return c.gain.value=l,c};this.gClean=i(1),this.gAir=i(1),a.connect(this.gClean).connect(this.gAir).connect(o),this.built=!1,this.u=0,this.depth=-1,this.sub=!1,this.lastNow=null,this.pos=null,this.speed=0,this.vy=0,this.fc=-1,this.voiceEnds=[],this.lastSurface=-1e9,this.lastDive=-1e9,this.loops=null,this.idleSince=0,this.rumbleW=-1,this._buffers()}get status(){return{u:this.u,depth:this.depth,under:this.sub}}_build(){let e=this.ctx;this.built=!0;let a=(n=0)=>{let i=e.createGain();return i.gain.value=n,i},o=(n,i,l)=>{let c=e.createBiquadFilter();return c.type=n,c.frequency.value=i,c.Q.value=l,c};this.earLp=Ox.map(n=>o("lowpass",Dd,n)),this.gEar=a(0),this.input.connect(this.earLp[0]).connect(this.earLp[1]).connect(this.gEar).connect(this.gAir),this.shelf=o("lowshelf",Bx,.7),this.shelf.gain.value=Gx,this.wetLp=Wx.map(n=>o("lowpass",Md,n));let s=a(Ix*kd);s.channelCount=1,s.channelCountMode="explicit",s.channelInterpretation="speakers";let r=a(Ux*kd);this.gWet=a(0),this.input.connect(this.shelf).connect(this.wetLp[0]).connect(this.wetLp[1]).connect(this.wetLp[2]),this.wetLp[2].connect(s).connect(this.gWet),this.wetLp[2].connect(r).connect(this.gWet),this.gWet.connect(this.output),this.gBed=a(0),this.bedOn&&this.gBed.connect(this.output),this.rumbleLp=o("lowpass",140,.7),this.gRumble=a(Hd),this.rumbleLp.connect(this.gRumble).connect(this.gBed),this.gCrackle=a(Xx),this.gCrackle.connect(this.gBed),this.oneShots=a(1),this.oneShots.connect(this.output)}_buffers(){let e=this.ctx,a=e.sampleRate,o=Ge(this.seed*104729+5>>>0);this.rumbleBuf=Wd(e,1,7.3,s=>sw(s,o),8e3),this.crackleBuf=Wd(e,1,3.7,s=>rw(s,a,o)),this.bubbles=[];for(let s=0;s<16;s++){let r=.0045*Math.pow(4,(s+o())/16),n=3.26/r,i=8+10*o();this.bubbles.push({buf:Od(e,n,i/(Math.PI*n),.25+.45*o(),.7+o()),amp:Math.sqrt(r/.008)})}this.drips=[];for(let s=0;s<5;s++){let r=1300+1300*o();this.drips.push({buf:Od(e,r,(6+4*o())/(Math.PI*r),.6+.9*o(),.5),amp:1})}this.splashBuf=nw(e,o)}_startLoops(e){if(this.loops)return;let a=this.ctx,o=(s,r)=>{let n=a.createBufferSource();return n.buffer=s,n.loop=!0,n.connect(r),n.start(e,this.rand()*s.duration),n};this.loops=[o(this.rumbleBuf,this.rumbleLp),o(this.crackleBuf,this.gCrackle)]}_stopLoops(e){if(this.loops){for(let a of this.loops)try{a.stop(e)}catch{}this.loops=null}}stop(){this._stopLoops(this.ctx.currentTime)}_glide(e,a,o,s){e.cancelScheduledValues(o),e.setTargetAtTime(a,o,s),(a===0||a===1)&&e.setValueAtTime(a,o+10*s)}_fade(e,a,o,s){e.cancelScheduledValues(o),e.setValueAtTime(e.value,o),e.linearRampToValueAtTime(a,o+s)}_voiceFree(e){let a=this.voiceEnds;for(let o=a.length-1;o>=0;o--)a[o]<=e&&a.splice(o,1);return a.length<aw}_play(e,a,o,s,r,n=this.oneShots){if(!this.oneShotsOn||!this._voiceFree(a))return;let i=this.ctx,l=i.createBufferSource();l.buffer=e.buf,l.playbackRate.value=s;let c=i.createGain();c.gain.value=o*e.amp;let h=c;if(r&&i.createStereoPanner){let u=i.createStereoPanner();u.pan.value=r,c.connect(u),h=u}l.connect(c),h.connect(n),l.start(a),this.voiceEnds.push(a+e.buf.duration/s)}_bubble(e,a,o=.5){let s=this.rand(),r=Math.min(this.bubbles.length-1,Math.floor(this.bubbles.length*Math.pow(s,1.6-1.2*o))),n=this.bubbles[this.bubbles.length-1-r];this._play(n,e,Yx*a*Math.exp(.5*(this.rand()-.5)),.85+.35*this.rand(),.5*(this.rand()*2-1))}_splash(e,a,o){if(!this.oneShotsOn)return;let s=this.ctx.createBufferSource();s.buffer=this.splashBuf,s.playbackRate.value=.9+.2*this.rand();let r=this.ctx.createGain();r.gain.value=a,s.connect(r).connect(o),s.start(e)}update(e,a,o){let s=this.lastNow===null?0:xn(e-this.lastNow,0,.1);if(this.lastNow=e,this.pos&&s>0){let h=Math.hypot(a.px-this.pos[0],a.py-this.pos[1],a.pz-this.pos[2])/s,u=Math.min(1,s/.25);this.speed+=(Math.min(h,8)-this.speed)*u,this.vy+=((a.py-this.pos[1])/s-this.vy)*u}this.pos=this.pos||[0,0,0],this.pos[0]=a.px,this.pos[1]=a.py,this.pos[2]=a.pz;let r=this.u,n=o?.state,i=o?.surfaceAtCamera;if(i!=null&&Number.isFinite(i)&&(this.depth=i-a.py),!o||n==="air"||n==null?r=0:n==="under"?r=1:i!=null&&(r=ow(Ld[0],Ld[1],this.depth)),r>.001&&!this.built&&this._build(),!this.built)return;if(r<.001?r=0:r>.999&&(r=1),r!==this.u){let h=r>this.u?Vx:qx;this._glide(this.gWet.gain,r,e,h),this._glide(this.gAir.gain,1-r,e,h),this.gBed.gain.cancelScheduledValues(e),this.gBed.gain.setTargetAtTime(r,e,2*h),this.u=r}r>0?(this.idleSince=e,this._startLoops(e)):this.loops&&e-this.idleSince>3&&this._stopLoops(e);let l=Math.max(0,this.depth),c=Cd+(Md-Cd)*Math.exp(-l/Nx);if(r>0&&Math.abs(c-this.fc)>.03*this.fc){for(let h of this.wetLp)h.frequency.setTargetAtTime(c,e,.2);this.fc=c}if(!this.sub&&r>=ew){this.sub=!0;for(let p of this.wetLp)p.frequency.cancelScheduledValues(e),p.frequency.setValueAtTime($x,e),p.frequency.setTargetAtTime(c,e,jx);this.fc=c;for(let p of this.earLp)p.frequency.cancelScheduledValues(e),p.frequency.setValueAtTime(Fd,e);this._fade(this.gClean.gain,0,e,.03),this._fade(this.gEar.gain,1,e,.03);let h=xn((e-this.lastSurface)/2,.25,1),u=xn(-this.vy/1.5,0,1),d=h*(.5+.5*u);this._splash(e+.005,Zx*d,this.shelf);let f=Math.round(10+22*d);for(let p=0;p<f;p++)this._bubble(e+Nd+.35*-Math.log(1-.95*this.rand()),.6+.6*d,.7);this.lastDive=e}else if(this.sub&&r<=tw){this.sub=!1,this.lastSurface=e;for(let d of this.earLp)d.frequency.cancelScheduledValues(e),d.frequency.setValueAtTime(Fd,e),d.frequency.exponentialRampToValueAtTime(Dd,e+Kx);for(let[d,f]of[[this.gClean.gain,1],[this.gEar.gain,0]])d.cancelScheduledValues(e),d.setValueAtTime(d.value,e),d.setTargetAtTime(f,e+zd,Pd),d.setValueAtTime(f,e+zd+10*Pd);let h=xn((e-this.lastDive)/2,.3,1);this._splash(e+.01,Jx*h,this.input);let u=Math.round(4+6*h);for(let d=0;d<u;d++){let f=e+.05+2.2*Math.pow(this.rand(),1.7);this._play(this.drips[Math.floor(this.rand()*this.drips.length)],f,Qx*(.5+this.rand()),.9+.2*this.rand(),.6*(this.rand()*2-1),this.input)}}if(r>0&&s>0){let h=Math.exp(-(e-this.lastDive)/1.5),u=r*(1.5+3*this.speed+6*h)+20*r*(1-r),d=0;for(let f=u*s;f>0;f-=1)this.rand()<f&&d++;for(let f=0;f<d;f++)this._bubble(e+Nd+s*this.rand(),r*(.5+.5*this.rand()),r<.9?.3:.5)}if(r>0){let h=Hd*Math.exp(.45*(We(e*.07,3.1)+.6*We(e*.31,7.7)-.8)*2);Math.abs(h-this.rumbleW)>.03*this.rumbleW&&(this.gRumble.gain.setTargetAtTime(h,e,.5),this.rumbleW=h)}}}});function Ti(t,e,a,o,s){let r=De(t,e),n=a==null?-1:a-r;if(n>.005)return{kind:"splash",depth:n};let i=-1/0;if(o?.swashEdgeAt)for(let l=0;l<4;l++)i=Math.max(i,o.swashEdgeAt(e,s-3*l));return{kind:r<i+.15||n>-.01?"wet":"dry",depth:n}}function Ud({speed:t=2.2,crouch:e=0},a){return iw*Math.min(2,Math.max(.4,t/2.2))*(1-.5*e)*Math.min(1,.5+.05/Math.max(a,.02))}function X0(t,e,a,o,s,r){let n=Math.floor(a*e),i=Math.min(t.length-n,Math.ceil(s*6*e));for(let l=0;l<i;l++){let c=l/e;t[n+l]+=r*Math.sin(Ri*o*c*(1-.3*c/(s*6)))*Math.exp(-c/s)*Math.min(1,c*600)}}function as(t,e,a){let o=1-Math.exp(-Ri*a/e),s=0;for(let r=0;r<t.length;r++)s+=o*(t[r]-s),t[r]=s;return t}function _i(t,e,a){let o=Math.exp(-Ri*a/e),s=0,r=0;for(let n=0;n<t.length;n++)s=o*(s+t[n]-r),r=t[n],t[n]=s;return t}function j0(t,e,a,o,s,r,n){for(let i=0;i<r;i++){let l=o+s*Math.pow(a(),1.6),c=Math.floor(l*e),h=n*(.3+a())*(1-.6*(l-o)/s),u=Math.floor((4e-4+.0012*a())*e);for(let d=0;d<u&&c+d<t.length;d++)t[c+d]+=h*Ei(a)*Math.exp(-d/(.3*u))}}function Y0(t,e,a=.9){let o=0;for(let r=0;r<t.length;r++)o=Math.max(o,Math.abs(t[r]));if(o>0)for(let r=0;r<t.length;r++)t[r]*=a/o;let s=Math.floor(.003*e);for(let r=0;r<s;r++)t[t.length-1-r]*=r/s;return t}function lw(t,e){let a=new Float32Array(Math.floor(K0*t)),o=new Float32Array(a.length),s=.005,r=.09+.04*e();j0(o,t,e,s,.07,260,1),j0(o,t,e,r,.09,220,.75),_i(o,t,1800),as(o,t,6e3),as(o,t,6e3);for(let n=0;n<a.length;n++)a[n]=o[n];return X0(a,t,s,70+20*e(),.014,.25),Y0(a,t)}function cw(t,e){let a=new Float32Array(Math.floor(K0*t)),o=.005;X0(a,t,o,85+25*e(),.018,.8);let s=new Float32Array(a.length),r=.12+.05*e(),n=r+.1+.05*e();for(let i=0;i<a.length;i++){let l=i/t,c=Math.exp(-((l-.05)**2)/(2*.03**2))+.6*Math.exp(-((l-n)**2)/(2*.012**2));s[i]=Ei(e)*c}j0(s,t,e,o,.05,40,.15),_i(s,t,180),as(s,t,900),as(s,t,1100);for(let i=0;i<a.length;i++)a[i]+=1.6*s[i];return Y0(a,t)}function hw(t,e,a){let o=new Float32Array(Math.floor(K0*t)),s=Math.min(1,a/.25),r=new Float32Array(o.length);for(let l=0;l<Math.floor(.03*t);l++)r[l]=Ei(e)*Math.exp(-l/(.006*t));_i(r,t,900),as(r,t,5e3),as(r,t,5e3);for(let l=0;l<o.length;l++)o[l]+=(.7-.3*s)*r[l];X0(o,t,.01,380-180*s,.02+.04*s,.35+.4*s);let n=Math.round(8+30*s);for(let l=0;l<n;l++){let c=.04+(.08+.25*s)*Math.pow(e(),.8),u=3260/(.8+2.2*e()),d=.006+.012*e(),f=(.15+.25*e())*(1-.5*(c-.04)/.33),p=Math.floor(c*t),m=Math.floor(d*6*t),x=0;for(let w=0;w<m&&p+w<o.length;w++){let g=w/t;x+=Ri*u*(1+.6*g/(d*6))/t,o[p+w]+=f*Math.sin(x)*Math.exp(-g/d)*Math.min(1,g*4e3)}}let i=new Float32Array(o.length);for(let l=0;l<o.length;l++){let c=l/t;i[l]=Ei(e)*Math.exp(-c/(.05+.1*s))*Math.min(1,c*200)}_i(i,t,2500),as(i,t,8e3),as(i,t,8e3);for(let l=0;l<o.length;l++)o[l]+=.25*i[l];return Y0(o,t)}var Gd,K0,Id,$0,iw,Si,Ri,Ei,Q0=he(()=>{Qt();Rt();Gd=6,K0=.45,Id={dry:.18,wet:.14,splash:.18},$0=[.01,.03,.06,.1,.15,.25];iw=.012;Si=class{constructor(e,a,{seed:o=1}={}){this.ctx=e,this.out=a,this.rand=Ge(o*7919+13);let s=e.sampleRate;this.bank={dry:[...Array(Gd)].map((r,n)=>this._buffer(lw(s,Ge(o*101+n)))),wet:[...Array(Gd)].map((r,n)=>this._buffer(cw(s,Ge(o*211+n)))),splash:$0.map((r,n)=>this._buffer(hw(s,Ge(o*307+n),r)))}}_buffer(e){let a=this.ctx.createBuffer(1,e.length,this.ctx.sampleRate);return a.copyToChannel(e,0),a}play({kind:e="dry",depth:a=0,speed:o=2.2,foot:s=1,crouch:r=0}={}){let n=this.ctx,i=this.bank[e]||this.bank.dry,l=this.rand,c;if(e==="splash"){let p=0;for(;p<$0.length-1&&$0[p+1]<=a;)p++;c=i[p]}else c=i[Math.floor(l()*i.length)];let h=n.createBufferSource();h.buffer=c,h.playbackRate.value=.92+.16*l();let u=n.createGain(),d=Math.min(2.2,Math.max(.35,o/2.2));u.gain.value=(Id[e]??Id.dry)*Math.pow(d,.7)*(1-.4*r)*(.8+.4*l());let f=h.connect(u);if(n.createStereoPanner){let p=n.createStereoPanner();p.pan.value=.12*s,f=f.connect(p)}f.connect(this.out),h.start(n.currentTime+.005),h.onended=()=>{h.disconnect(),u.disconnect()}}},Ri=2*Math.PI,Ei=t=>t()+t()+t()-1.5});function Hw(t){let e=Math.log(3e3/Math.max(t,1));if(e<=bn[0][1])return 60;for(let a=1;a<bn.length;a++)if(e<=bn[a][1]){let[o,s]=bn[a-1],[r,n]=bn[a];return Math.exp(o+(r-o)*(e-s)/(n-s))}return 2e4}function yn(t,e,a,o,s){let r=0,n=o,i=600;for(let l=0;l<s;l++){let c=t*n,h=e/i+a*7.13+l*3.71;r+=We(.8*c-.6*h,.6*c+.8*h+a*1.37)-.5,n*=Qd,i/=Qd}return r*2.5/Math.sqrt(s)}function Yw(t,e,a,o,s=.02){let r=t._last||(t._last=[NaN,NaN,NaN]);Math.abs(e-r[0])+Math.abs(a-r[1])+Math.abs(o-r[2])<s||(r[0]=e,r[1]=a,r[2]=o,t.positionX?(t.positionX.value=e,t.positionY.value=a,t.positionZ.value=o):t.setPosition(e,a,o))}function Qw(t,e){if(t.isObject3D){t.updateMatrixWorld();let a=t.matrixWorld.elements;e.px=a[12],e.py=a[13],e.pz=a[14];let o=-a[8],s=-a[9],r=-a[10],n=a[4],i=a[5],l=a[6],c=Math.hypot(o,s,r)||1,h=Math.hypot(n,i,l)||1;e.fx=o/c,e.fy=s/c,e.fz=r/c,e.ux=n/h,e.uy=i/h,e.uz=l/h}else{let a=(o,s)=>o?Array.isArray(o)?o:[o.x,o.y,o.z]:s;[e.px,e.py,e.pz]=a(t.position,[0,0,0]),[e.fx,e.fy,e.fz]=a(t.forward,[0,0,-1]),[e.ux,e.uy,e.uz]=a(t.up,[0,1,0])}return e}function Zw(t,e){let o=new Float32Array(4097);for(let s=0;s<4097;s++){let r=s/4096*2-1,n=Math.abs(r);o[s]=Math.sign(r)*(n<=t?n:t+e*Math.tanh((n-t)/e))}return o}var uw,Z0,dw,fw,pw,mw,vw,ki,tc,Vd,qd,gw,xw,pr,ww,bw,yw,Sw,Ew,mr,$d,_w,Tw,Rw,Aw,Sa,Mw,Cw,kw,io,J0,Lw,jd,Rs,wn,Fw,Dw,zw,Pw,bn,Nw,Ww,Ow,Kd,Bw,Xd,Yd,gr,Gw,tf,Iw,la,os,Qd,Mi,ec,Uw,Vw,qw,vr,Ai,Zd,$w,jw,Kw,Jd,Xw,ef,Ci,af=he(()=>{Rt();Jo();Qt();q0();Bd();Q0();uw=9.81,Z0=.75,dw=ye.H0_MEAN,fw=.28,pw=.005,mw=30,vw=15,ki=15,tc=.45,Vd=6,qd=10,gw=1/31,xw=.07,pr=343,ww=200,bw=.6,yw=.7,Sw=45,Ew=45,mr=3,$d=60,_w=.7,Tw=90,Rw=30,Aw=[{name:"outer",ta:.9,td:1.8,tau:4,floor:.2},{name:"inner",ta:.5,td:1.1,tau:3,floor:.3},{name:"shore",ta:.3,td:.5,tau:1.4,floor:0}],Sa={outerCrash:.02,outerHiss:.011,innerCrash:.055,innerHiss:.024,shoreCrash:.08,shoreHiss:.08,swash:.04,fizz:.009,foam:.0015,roar:.004,slap:.015,whitecap:.043},Mw=[.3,.3,.3,.3],Cw=.6,kw=40,io={outer:0,innerCrash:1,innerHiss:2,shoreCrash:3,shoreHiss:4,swash:5,fizz:6},J0=[0,1,1,2,2,3,3],Lw=["outer","crash","hiss","crash","hiss","swash","fizz"],jd=["outer","inner","inner","shore","shore","swash",null],Rs=4,wn=7,Fw=[120,50,15,0],Dw=[150,220,280,90],zw=120,Pw=[[63,.1],[125,.4],[250,1.1],[500,2],[1e3,3.7],[2e3,8.8],[4e3,28],[8e3,100],[16e3,340]],bn=Pw.map(([t,e])=>[Math.log(t),Math.log(e)]);Nw=.05,Ww=.2,Ow=(t,e=0)=>{if(t<=$d)return 1;let a=1-os(Nw,Ww,Math.abs(e)/t);return a>0?Math.pow($d/t,_w*a):1},Kd=[-1400,720],Bw=50,Xd=100,Yd=3,gr=150,Gw=Math.PI*Math.log(1+gr*gr/4),tf=t=>384e-8*Math.pow(Math.max(t,0),3.41),Iw=tf(12),la=(t,e,a)=>t<e?e:t>a?a:t,os=(t,e,a)=>{let o=la((a-t)/(e-t),0,1);return o*o*(3-2*o)},Qd=2.31;Mi=ki/tc,ec=Mi/ki,Uw=t=>t<=Mi?t/ki:ec+Math.log(t/Mi)/tc,Vw=t=>t<=ec?t*ki:Mi*Math.exp((t-ec)*tc),qw=["outer","inner","shore","swash","backwash","foam","roar","sea"],vr=24,Ai=3,Zd=.32,$w=.2,jw={outer:0,inner:-5.1,shore:-10.6,swash:-12.1,backwash:-15.2,foam:5.3,roar:0},Kw=10,Jd=6,Xw=24,ef=4,Ci=class{constructor(e,a={}){this.wf=e,this.opts=a,this.N=a.emitters||22,this.mix=Object.fromEntries(qw.map(o=>[o,(a.mix?.[o]??1)*Math.pow(10,(jw[o]??0)/20)])),this.volume=1,this.ctx=null,this.started=!1,this._prepareSamples(),this._layoutS=NaN,this.lastUpdateMs=0,this.state={pos:new Float32Array(this.N*Rs*3),amp:new Float32Array(this.N*wn)},this._acc=new Float64Array(wn),this._cen=new Float64Array(Rs*6),this.u10=Yd,this._coast=[];for(let o=Kd[0];o<=Kd[1];o+=Bw){let s=Ro(o);this._coast.push(s.x,s.z)}this._coastRef=this._coastSum(je.x,De(je.x,je.z)+je.eye,je.z)}setWindSpeed(e){this.u10=Math.max(0,Number(e)||0)}_coastSum(e,a,o){let s=this._coast,r=Xd*Xd,n=0;for(let i=0;i<s.length;i+=2){let l=s[i]-e,c=s[i+1]-o;n+=1/Math.max(l*l+a*a+c*c,r)}return n}_prepareSamples(){let e=[...this.wf.shoreSamples].sort((s,r)=>s.s-r.s),a=e.length,o=s=>Float64Array.from(e,s);this.smp={n:a,s:o(s=>s.s),sx:o(s=>s.shore.x),sz:o(s=>s.shore.z),bx:o(s=>s.brk.x),bz:o(s=>s.brk.z),Ts:o(s=>s.Tshore),Tb:o(s=>s.Tbreak)},this.sMin=Math.max(this.smp.s[0],Ao[0]),this.sMax=Math.min(this.smp.s[a-1],Ao[1]),this.grid=[];for(let s=this.sMin;s<=this.sMax+1e-6;s+=Vd)this.grid.push(this._sampleAt(s,{}));this._pf=0}_sampleAt(e,a){let o=this.smp,s=0,r=o.n-1;if(e<=o.s[0])r=1;else if(e>=o.s[r])s=r-1;else for(;r-s>1;){let u=s+r>>1;o.s[u]<=e?s=u:r=u}let n=la((e-o.s[s])/(o.s[r]-o.s[s]||1),0,1),i=u=>u[s]+(u[r]-u[s])*n;a.s=e,a.shx=i(o.sx),a.shz=i(o.sz),a.bkx=i(o.bx),a.bkz=i(o.bz),a.Ts=i(o.Ts),a.Tb=i(o.Tb);let l=Ro(e);a.nx=l.nx,a.nz=l.nz;let c=Math.ceil(Ew/mr),h=c+Math.ceil(Sw/mr);a.face=new Float32Array(h+1),a.face0=c;for(let u=0;u<=h;u++){let d=(u-c)*mr;a.face[u]=De(a.shx+a.nx*d,a.shz+a.nz*d)}return a.cache=new Array(vr).fill(null),a}_crest(e,a,o=!1){let s=(a%vr+vr)%vr,r=e.cache?.[s],n=this.wf.sea?.energy??1,i=this.wf.sea?.clock?.v??0;if(r&&r.m===a&&(r.E===n&&r.cv===i||o&&this._budget<=0))return r;if(o&&this._budget--<=0)return null;let l=this.wf,c=l.seaPeriod??l.period,h,u,d,f,p,m,x=0,w=0;if(l.crestInfo){let _=l.crestInfo(e.s,a);h=_.breaks?.length?_.breaks:[{tBreak:_.tBreak,brk:_.brk,Hb:_.Hb}],u=_.tShore,d=_.runup,f=_.swashUp,p=_.swashDur,m=_.H0,x=_.level??0,w=_.backwash??x}else{let _=l.crestTime?l.crestTime(a):a*c;h=[{tBreak:e.Tb+_,brk:{x:e.bkx,z:e.bkz},Hb:l.crestAmplitude(e.s,a)}],u=e.Ts+_,d=l.runup(e.s,a),f=.8*Math.sqrt(2*Math.max(d,.01)/uw)/gw,p=Math.min(3*f,.9*c),f=Math.min(f,.36*p)}let g=la(m?m/dw:(h[0].Hb||Z0)/Z0,.2,3),v=h.map(_=>{let C=Math.hypot(_.brk.x-e.shx,_.brk.z-e.shz),I=Math.max(0,_.Hb),z=la(_.P??.5,0,1);return{t:Math.min(_.tBreak,u-.3),x:_.brk.x,z:_.brk.z,Hb:I,line:C>=Tw?0:C>=Rw?1:2,loud:Math.pow(I/Z0,1.3)*Math.pow(g,1.1),ck:Zd+(1-Zd)*z,hk:1+$w*(1-z),dur:la(Math.sqrt(g),.7,1.5),bright:la(11e3/Math.pow(g,1.2)*(.8+.45*(1-z)),2500,16e3)}}).sort((_,C)=>_.t-C.t),y=la(f,.5,.45*c),b=v[v.length-1],A;l.shoreAtLevel?A=(l.shoreAtLevel(e.s,x)[1]-e.shx)*e.nx:A=this._faceRun(e,x);let M=l.levelAt?(l.levelAt(e.s,u+3)-l.levelAt(e.s,u-3))/6:0,R={m:a,brk:v,tShore:u,level:x,low:w,rise:Math.max(.02,d-w),run0:A,wx:e.shx+e.nx*A,wz:e.shz+e.nz*A,surge:la(1+.5*M/pw,.7,1.8),Tu:y,Td:la(p-y,.5,1.5*c-y),sz:g,collapse:b.line===2?0:.45*b.loud*b.ck,cdur:b.dur};return R.E=n,R.cv=i,e.cache&&(e.cache[s]=R),R}_faceRun(e,a){let o=e.face,s=o.length-1;if(a>=o[s])return(s-e.face0)*mr;for(let r=s-1;r>=0;r--)if(o[r]<a)return(r-e.face0+(a-o[r])/Math.max(o[r+1]-o[r],1e-4))*mr;return-e.face0*mr}_bore(e,a,o,s,r,n,i){let l=e.brk,c=l[a],h=a+1<l.length?l[a+1]:null,u=Math.max(.5,(h?h.t:e.tShore)-c.t),d=o-c.t;if(i&&d-Math.max(0,Math.hypot(i.shx-s,i.shz-n)-ww)/pr>u+3)return null;let f=h?h.x:e.wx,p=h?h.z:e.wz,m=.4,x=_=>1-Math.pow(1-la(_/u,0,1),1.3),w=x(d),g=c.x+(f-c.x)*w,v=c.z+(p-c.z)*w;for(let _=0;_<2;_++){let C=o-c.t-Math.hypot(g-s,m-r,v-n)/pr;w=x(C),g=c.x+(f-c.x)*w,v=c.z+(p-c.z)*w,d=C}if(d<=0||d>u+3)return null;let y=Aw[c.line],b=y.ta*c.dur,A=y.td*c.dur,M=y.tau*c.dur,R=this._boreOut||(this._boreOut={});return R.crash=(d<b?os(0,b,d):Math.exp(-(d-b)/A))*c.loud*(c.ck??1),R.hiss=os(.1,.4+b,d)*(y.floor+(1-y.floor)*Math.exp(-d/M))*c.loud*(c.hk??1)*(d<u?1:Math.exp(-(d-u)/.8)),R.x=g,R.y=m,R.z=v,R.d=Math.hypot(g-s,m-r,v-n),R.tb=d,R}_swash(e,a,o){if(!(o>=0&&o<a.Tu+a.Td))return null;let s=Math.pow(a.rise/fw,.8)*Math.pow(a.sz,.8)*a.surge,r=this._swashOut||(this._swashOut={}),n;if(o<a.Tu){let c=o/a.Tu;r.swash=s*os(0,.4,o)*Math.pow(.25+.75*(1-c),1.3),r.fizz=s*.5*os(.2,1.2,o),n=1-(1-c)*(1-c)}else{let c=(o-a.Tu)/a.Td;r.swash=s*.15*Math.exp(-(o-a.Tu)/1.5),r.fizz=s*(.5+1.2*Math.pow(c,.6))*Math.pow(1-c,.8),n=1-Math.pow(c,1.6)}let i=a.low+n*a.rise,l=this._faceRun(e,i);return r.x=e.shx+e.nx*l,r.z=e.shz+e.nz*l,r.y=i+.1,r}_layout(e){this._layoutS=e,this._pmQueue=[];let a=c=>Math.sign(c-e)*Uw(Math.abs(c-e)),o=c=>e+Math.sign(c)*Vw(Math.abs(c)),s=a(this.sMin),r=a(this.sMax),n=(r-s)/this.N,i=this.grid,l=c=>la(Math.round((c-this.sMin)/Vd),0,i.length-1);for(let c=0;c<this.N;c++){let h=this.em[c],u=o(s+c*n),d=o(s+(c+1)*n),f=d-u;h.sc=o(s+(c+.5)*n);let p=la(Math.round(qd*120/Math.max(1,Math.abs(h.sc-e))),4,qd),m=l(u),x=Math.max(m+1,l(d)),w=x-m,g=Math.max(1,Math.ceil(w/p));h.subs=[];for(let v=m+((w-1)%g>>1);v<x;v+=g)h.subs.push(i[v]);if(h.lsub=f/h.subs.length,this.opts.quality!=="low"){let v=Math.abs(h.sc-e);h.voices.forEach((y,b)=>{let A=v<Dw[b]?"HRTF":"equalpower";y.p.panningModel!==A&&this._pmQueue.push([y.p,A])})}h.near=Math.abs(h.sc-e)<zw}}async start(){if(this.started){this.ctx.state==="suspended"&&!this._offline&&await this.ctx.resume();return}let e=this.ctx=this.opts.context||new AudioContext({latencyHint:"balanced"});this._offline=typeof OfflineAudioContext<"u"&&e instanceof OfflineAudioContext,this.started=!0;let a=Ge((this.opts.seed??1)*31337),o=Ad(e,this.opts.seed??1,this.opts.voiceData),s=e.currentTime;this._sources=[];let r=m=>{let x=e.createBufferSource();return x.buffer=m,x.loop=!0,x.start(s,a()*m.duration),this._sources.push(x),x},n=(m,x,w)=>{let g=e.createBiquadFilter();return g.type=m,g.frequency.value=x,g.Q.value=w,g},i=(m=0)=>{let x=e.createGain();return x.gain.value=m,x},l=(...m)=>{for(let x=1;x<m.length;x++)m[x-1].connect(m[x]);return m[m.length-1]},c=()=>{let m=e.createPanner();return m.panningModel=this.opts.quality==="low"?"equalpower":"HRTF",m.distanceModel="linear",m.rolloffFactor=0,m.refDistance=1,m.maxDistance=1e5,m};this.bus=i(1),this.master=i(0);let h=e.createDynamicsCompressor();h.threshold.value=-14,h.knee.value=10,h.ratio.value=3,h.attack.value=.03,h.release.value=.4;let u=e.createWaveShaper();u.curve=Zw(.6,.28),u.oversample="none";let d=l(this.bus,n("highpass",22,.7));l(this.master,h,u,this.opts.destination||e.destination),this.underwater=new yi(e,{input:d,output:this.master,seed:this.opts.seed??1,...this.opts.underwater}),this.em=[];for(let m=0;m<this.N;m++){let x={subs:[],sc:0};x.voices=[...Array(Rs)].map(()=>{let w={lp:n("lowpass",Math.min(12e3,.45*e.sampleRate),.6),p:c(),pos:null,fc:-1};return l(w.lp,w.p,this.bus),w}),x.g=Lw.map((w,g)=>{let v=i();return l(r(o[w]),v,x.voices[J0[g]].lp),v}),x.last=new Float32Array(wn).fill(-1),this.em.push(x)}let f=e.createChannelMerger(2);this.roarGs=[i(),i()],this.roarGs.forEach((m,x)=>{l(r(o.roar),m),m.connect(f,0,x)}),f.connect(this.bus),this._roar=[0,0];let p=e.createChannelMerger(2);this.seaGs=[0,1].map(m=>{let x=i(),w=i();return l(r(o.swash),n("lowpass",1400,.7),x),l(r(o.hiss),w),x.connect(p,0,m),w.connect(p,0,m),{slap:x,hiss:w,lastSlap:-1,lastHiss:-1}}),p.connect(this.bus),this._layout(la(je.z,this.sMin,this.sMax));for(let[m,x]of this._pmQueue)m.panningModel=x;this._pmQueue=[],this.master.gain.setTargetAtTime(this._masterGain(),s,.4),!this._offline&&e.state==="suspended"&&await e.resume()}footstep(e,a){let o=Ti(e.x,e.z,this._water?.surfaceAtCamera??null,this.wf,a);return!this.started||!this.ctx||(this._steps??=new Si(this.ctx,this.bus,{seed:this.opts.seed??1}),this._steps.play({...e,...o})),o}setVolume(e){this.volume=Math.max(0,e),this.ctx&&this.master&&this.master.gain.setTargetAtTime(this._masterGain(),this.ctx.currentTime,.05)}async stop(){if(!this.started)return;let e=this.ctx;if(this.started=!1,!this._offline){this.master.gain.setTargetAtTime(0,e.currentTime,.08),await new Promise(a=>setTimeout(a,400));for(let a of this._sources)try{a.stop()}catch{}this.underwater?.stop(),this.opts.context||await e.close(),this.ctx=null}}_masterGain(){return this._E=this.wf.sea?.energy??1,this.volume*bw*Math.pow(this._E,-yw)}update(e,a,o){if(this.master&&this.ctx&&(this.wf.sea?.energy??1)!==this._E&&this.master.gain.setTargetAtTime(this._masterGain(),this.ctx.currentTime,2),!this.started||!this.ctx)return;let s=performance.now(),r=this.ctx,n=r.currentTime,i=this.wf;this._water=o;let l=Qw(a,this._pose||(this._pose={}));this._setListener(l),this.underwater.update(n,l,o);let c=la(l.pz,this.sMin,this.sMax);Math.abs(c-this._layoutS)<5||this._layout(c);for(let V=0;V<2&&this._pmQueue.length;V++){let[ee,re]=this._pmQueue.shift();ee.panningModel=re}let h=i.seaPeriod??i.period,u=l.px,d=l.py,f=l.pz,p=this._acc,m=this._cen,x=0,w=0,g=(V,ee,re,N,F,L,B)=>{p[V]+=ee;let T=J0[V]*6;m[T]+=ee,m[T+1]+=re*ee,m[T+2]+=N*ee,m[T+3]+=F*ee,m[T+4]+=L*ee,m[T+5]+=B*ee},v=0,y=(V,ee)=>v/vw*(mw/Math.max(V,3))**2*Ow(V,ee),b=Math.log(16e3);this._budget=Kw-Jd,this._prefetch(e),this._budget=Math.max(this._budget,0)+Jd,this._frame=(this._frame||0)+1;for(let V=0;V<this.N;V++){let ee=this.em[V];if((this._frame+V)%(ee.near?2:4))continue;let re=ee.lastNow===void 0?1:1-Math.exp(-la(n-ee.lastNow,0,.5)/.06);ee.lastNow=n,p.fill(0),m.fill(0),v=ee.lsub;for(let B of ee.subs){let T=1e-9*v;for(let E=0;E<Rs;E++){let S=Fw[E],k=B.shx-B.nx*S,O=B.shz-B.nz*S;m[E*6]+=T,m[E*6+1]+=k*T,m[E*6+2]+=.4*T,m[E*6+3]+=O*T,m[E*6+4]+=Math.hypot(k-u,O-f)*T,m[E*6+5]+=b*T}let P=this._shoreCrest(B,e);if(P!==void 0)for(let E=P-Ai;E<P+vr-Ai-1;E++){let S=this._crest(B,E,!0);if(!S)continue;if(E>P&&S.brk[0].t>e)break;let k=S.brk;for(let K=0;K<k.length;K++){let Z=k[K];if(e<=Z.t)break;let H=this._bore(S,K,e,u,d,f,B);if(!H)continue;let{x:X,y:ie,z:le,d:Q}=H,te=y(Q,d-ie),ne=Math.log(Z.bright);Z.line===0?g(io.outer,te*((Sa.outerCrash*H.crash)**2+(Sa.outerHiss*H.hiss)**2),X,ie,le,Q,ne):Z.line===1?(g(io.innerCrash,te*(Sa.innerCrash*H.crash)**2,X,ie,le,Q,ne),g(io.innerHiss,te*(Sa.innerHiss*H.hiss)**2,X,ie,le,Q,ne)):(g(io.shoreCrash,te*(Sa.shoreCrash*H.crash)**2,X,ie,le,Q,ne),g(io.shoreHiss,te*(Sa.shoreHiss*H.hiss)**2,X,ie,le,Q,ne)),K===0&&Math.abs(B.s-f)>250&&H.tb<h&&(x+=Z.loud*Z.loud*v,w+=v)}let O=e-S.tShore;if(S.collapse>0&&O>=0){let K=S.wx,Z=S.wz,H=S.level+.3,X=Math.hypot(K-u,H-d,Z-f),ie=O-X/pr;if(ie>=0&&ie<3){let le=.25*S.cdur,Q=(ie<le?os(0,le,ie):Math.exp(-(ie-le)/(.5*S.cdur)))*S.collapse,te=os(.05,.4,ie)*Math.exp(-ie/(1.2*S.cdur))*S.collapse,ne=y(X,d-H),pe=Math.log(12e3);g(io.shoreCrash,ne*(Sa.shoreCrash*Q)**2,K,H,Z,X,pe),g(io.shoreHiss,ne*(Sa.shoreHiss*te)**2,K,H,Z,X,pe)}}if(O>=0){let K=null,Z=Math.hypot(S.wx-u,S.level-d,S.wz-f);if(O-Z/pr>=0&&(K=this._swash(B,S,O-Z/pr)),K&&(K=this._swash(B,S,O-Math.hypot(K.x-u,K.y-d,K.z-f)/pr)),K){let{x:H,y:X,z:ie}=K,le=Math.hypot(H-u,X-d,ie-f),Q=y(le,d-X);g(io.swash,Q*(Sa.swash*K.swash)**2,H,X,ie,le,b),g(io.fizz,Q*(Sa.fizz*K.fizz*this.mix.backwash)**2,H,X,ie,le,b)}}}}if(ee.near&&i.foamPopRate&&this.mix.foam>0){let B=ee.subs[ee.subs.length>>1],T=i.foamPopRate(B.s,e),P=T>0&&B.mS!==void 0?this._crest(B,B.mS,!0):null;if(P){let E=P.low+.85*P.rise,S=Math.max(P.run0,this._faceRun(B,E)),k=B.shx+B.nx*S,O=B.shz+B.nz*S,K=E+.05,Z=Math.hypot(k-u,K-d,O-f);v=ee.lsub*ee.subs.length,g(io.fizz,y(Z,d-K)*(T/kw)*(Sa.foam*this.mix.foam)**2,k,K,O,Z,b)}}let N=[];for(let B=0;B<Rs;B++)N.push(Math.exp(Mw[B]*yn(e,ee.sc,B+1,.03,7)));let F=Math.exp(Cw*yn(e,ee.sc,7,.2,5)),L=this.state;for(let B=0;B<wn;B++){let T=Math.sqrt(p[B])*(jd[B]?this.mix[jd[B]]:1)*(B===io.fizz?F:N[J0[B]]),P=ee.last[B];L.amp[V*wn+B]=T,Math.abs(T-P)>1e-5+.015*P&&(ee.g[B].gain.setTargetAtTime(T,n,xw),ee.last[B]=T)}for(let B=0;B<Rs;B++){let T=m[B*6],P=ee.voices[B],E=m[B*6+1]/T,S=m[B*6+2]/T,k=m[B*6+3]/T,O=P.pos||(P.pos=[E,S,k]);O[0]+=(E-O[0])*re,O[1]+=(S-O[1])*re,O[2]+=(k-O[2])*re,Yw(P.p,O[0],O[1],O[2],.005*(m[B*6+4]/T));let K=Math.min(Hw(m[B*6+4]/T),Math.exp(m[B*6+5]/T),.45*r.sampleRate);Math.abs(K-P.fc)>.05*P.fc&&(P.lp.frequency.value=K,P.fc=K),L.pos.set(O,(V*Rs+B)*3)}}let A=w>0?Math.sqrt(x/w):1,M=Math.sqrt(this._coastSum(u,d,f)/this._coastRef);for(let V=0;V<2;V++){let ee=Sa.roar*this.mix.roar*M*(.3+.9*A)*Math.exp(.35*yn(e,V*300,11,.0015,6));(Math.abs(ee-this._roar[V])>.01*this._roar[V]||this._roar[V]===0)&&(this.roarGs[V].gain.setTargetAtTime(ee,n,2),this._roar[V]=ee)}let R=i.levelAt?i.levelAt(c,e):0,_=Ro(c),C=i.shoreAtLevel?(i.shoreAtLevel(c,R)[1]-_.x)*_.nx:0,I=Math.abs(f-c),z=d-R,G=(u-_.x)*_.nx-C;I>0&&(G=De(u,f)<R?-gr:Math.max(G,I));let U=Math.max(1,G>0?Math.hypot(G,z):Math.abs(z)),q=(1-.5*os(-gr,0,G))*Math.PI*Math.log(1+gr*gr/(U*U))/Gw,Y=this.u10,j=la(.52*Y,1,8);for(let V=0;V<2;V++){let ee=this.seaGs[V],re=Sa.slap*this.mix.sea*Math.sqrt(Math.pow(Y/Yd,3)*q)*Math.exp(.6*yn(e,V*157,13+V,1/j,4)),N=Sa.whitecap*this.mix.sea*Math.sqrt(tf(Y)/Iw*q)*Math.exp(.5*yn(e,V*211,17+V,.3,4));Math.abs(re-ee.lastSlap)>1e-6+.02*ee.lastSlap&&(ee.slap.gain.setTargetAtTime(re,n,.15),ee.lastSlap=re),Math.abs(N-ee.lastHiss)>1e-6+.02*ee.lastHiss&&(ee.hiss.gain.setTargetAtTime(N,n,.15),ee.lastHiss=N)}this.lastUpdateMs=performance.now()-s}_shoreCrest(e,a){let o=this.wf,s=o.seaPeriod??o.period,r=e.mS,n=r===void 0?null:this._crest(e,r,!0);if(!n||a<n.tShore-2*s||a>n.tShore+4*s){if(o.crestIndexAt||o.crestCountAt){if(this._budget<ef)return e.mS=void 0;this._budget-=ef}r=o.crestIndexAt?o.crestIndexAt(e.s,a):Math.floor(o.crestCountAt?o.crestCountAt(e.Ts,a):(a-e.Ts)/s)}else if(a<n.tShore){for(let i;(i=this._crest(e,r-1,!0))&&i.tShore>a;)r--;this._crest(e,r-1,!0)&&r--}else for(let i;(i=this._crest(e,r+1,!0))&&i.tShore<=a;)r++;return e.mS=r}_prefetch(e){let a=this.grid,o=this.wf,s=o.seaPeriod??o.period;for(let r=0;r<Xw&&this._budget>0;r++){let n=a[this._pf],i=this._shoreCrest(n,e);if(i===void 0)break;let l=!0;for(let c=i-Ai;c<i+vr-Ai-1;c++){let h=this._crest(n,c,!0);if(!h){l=!1;break}if(c>i&&h.brk[0].t>e+2)break}if(!l)break;this._pf=(this._pf+1)%a.length}}_setListener(e){let a=this.ctx.listener;a.positionX?(a.positionX.value=e.px,a.positionY.value=e.py,a.positionZ.value=e.pz,a.forwardX.value=e.fx,a.forwardY.value=e.fy,a.forwardZ.value=e.fz,a.upX.value=e.ux,a.upY.value=e.uy,a.upZ.value=e.uz):(a.setPosition(e.px,e.py,e.pz),a.setOrientation(e.fx,e.fy,e.fz,e.ux,e.uy,e.uz))}}});var xr,ac=he(()=>{xr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});import{BufferGeometry as Jw,Float32BufferAttribute as of,OrthographicCamera as e2,Mesh as t2}from"./vendor/three-0.187.0/three.module.js";var qt,a2,oc,o2,Jt,lo=he(()=>{qt=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},a2=new e2(-1,1,1,-1,0,1),oc=class extends Jw{constructor(){super(),this.setAttribute("position",new of([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new of([0,2,0,0,2,0],2))}},o2=new oc,Jt=class{constructor(e){this._mesh=new t2(o2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,a2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});import{ShaderMaterial as sf,UniformsUtils as s2}from"./vendor/three-0.187.0/three.module.js";var wr,sc=he(()=>{lo();wr=class extends qt{constructor(e,a="tDiffuse"){super(),this.textureID=a,this.uniforms=null,this.material=null,e instanceof sf?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=s2.clone(e.uniforms),this.material=new sf({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Jt(this.material)}render(e,a,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var Sn,Li,rf=he(()=>{lo();Sn=class extends qt{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,o){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let n,i;this.inverse?(n=0,i=1):(n=1,i=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,n,4294967295),r.buffers.stencil.setClear(i),r.buffers.stencil.setLocked(!0),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Li=class extends qt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});import{HalfFloatType as r2,NoBlending as n2,Timer as i2,Vector2 as nf,WebGLRenderTarget as l2}from"./vendor/three-0.187.0/three.module.js";var Fi,lf=he(()=>{ac();sc();rf();Fi=class{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){let o=e.getSize(new nf);this._width=o.width,this._height=o.height,a=new l2(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:r2}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new wr(xr),this.copyPass.material.blending=n2,this.timer=new i2}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let a=this.renderer.getRenderTarget(),o=!1;for(let s=0,r=this.passes.length;s<r;s++){let n=this.passes[s];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,o),n.needsSwap){if(o){let i=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(i.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(i.EQUAL,1,4294967295)}this.swapBuffers()}Sn!==void 0&&(n instanceof Sn?o=!0:n instanceof Li&&(o=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){let a=this.renderer.getSize(new nf);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;let o=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(o,s),this.renderTarget2.setSize(o,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(o,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});import{Color as c2}from"./vendor/three-0.187.0/three.module.js";var cf,hf=he(()=>{cf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new c2(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});import{AdditiveBlending as h2,Color as uf,HalfFloatType as rc,MeshBasicMaterial as u2,ShaderMaterial as Di,UniformsUtils as df,Vector2 as ss,Vector3 as En,WebGLRenderTarget as nc}from"./vendor/three-0.187.0/three.module.js";var br,ff=he(()=>{lo();ac();hf();br=class t extends qt{constructor(e,a=1,o,s){super(),this.strength=a,this.radius=o,this.threshold=s,this.resolution=e!==void 0?new ss(e.x,e.y):new ss(256,256),this.clearColor=new uf(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new nc(r,n,{type:rc,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new nc(r,n,{type:rc,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new nc(r,n,{type:rc,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),n=Math.round(n/2)}let i=cf;this.highPassUniforms=df.clone(i.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Di({uniforms:this.highPassUniforms,vertexShader:i.vertexShader,fragmentShader:i.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ss(1/r,1/n),r=Math.round(r/2),n=Math.round(n/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=a,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new En(1,1,1),new En(1,1,1),new En(1,1,1),new En(1,1,1),new En(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=df.clone(xr.uniforms),this.blendMaterial=new Di({uniforms:this.copyUniforms,vertexShader:xr.vertexShader,fragmentShader:xr.fragmentShader,premultipliedAlpha:!0,blending:h2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new uf,this._oldClearAlpha=1,this._basic=new u2,this._fsQuad=new Jt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,a){let o=Math.round(e/2),s=Math.round(a/2);this.renderTargetBright.setSize(o,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(o,s),this.renderTargetsVertical[r].setSize(o,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ss(1/o,1/s),o=Math.round(o/2),s=Math.round(s/2)}render(e,a,o,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let i=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=i.texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),i=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=n}_getSeparableBlurMaterial(e){let a=[],o=e/3;for(let n=0;n<e;n++)a.push(.39894*Math.exp(-.5*n*n/(o*o))/o);let s=[],r=[];for(let n=1;n<e;n+=2){let i=a[n],l=n+1<e?a[n+1]:0,c=i+l;s.push((n*i+(n+1)*l)/c),r.push(c)}return new Di({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ss(.5,.5)},direction:{value:new ss(.5,.5)},centerWeight:{value:a[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Di({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};br.BlurDirectionX=new ss(1,0);br.BlurDirectionY=new ss(0,1)});var _n,pf=he(()=>{_n={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});import{ColorManagement as d2,RawShaderMaterial as f2,UniformsUtils as p2,LinearToneMapping as m2,ReinhardToneMapping as v2,CineonToneMapping as g2,AgXToneMapping as x2,ACESFilmicToneMapping as w2,NeutralToneMapping as b2,CustomToneMapping as y2,SRGBTransfer as S2}from"./vendor/three-0.187.0/three.module.js";var zi,mf=he(()=>{lo();pf();zi=class extends qt{constructor(){super(),this.isOutputPass=!0,this.uniforms=p2.clone(_n.uniforms),this.material=new f2({name:_n.name,uniforms:this.uniforms,vertexShader:_n.vertexShader,fragmentShader:_n.fragmentShader}),this._fsQuad=new Jt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},d2.getTransfer(this._outputColorSpace)===S2&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===m2?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===v2?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===g2?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===w2?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===x2?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===b2?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===y2&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});import*as ma from"./vendor/three-0.187.0/three.module.js";var Do,rs,xf,wf,E2,_2,T2,R2,vf,gf,A2,M2,C2,k2,Pi,bf=he(()=>{lo();Lt();Do=64,rs=36,xf=-16,wf=32,E2=6400,_2=.3,T2=-2.5,R2=1,vf=[3,5.5],gf=[.04,.12],A2=.75,M2=.25,C2=2.5,k2={uniforms:{tDiffuse:{value:null},uTexel:{value:new ma.Vector2}},vertexShader:`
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
      float v = clamp((acc / 16.0 - ${xf.toFixed(1)}) / ${wf.toFixed(1)}, 0.0, 1.0);
      // Two-byte fixed point in R (high) and G (low).
      float hi = floor(v * 255.0) / 255.0;
      float lo = fract(v * 255.0);
      gl_FragColor = vec4(hi, lo, 0.0, 1.0);
    }`},Pi=class extends qt{constructor(e,a={}){super(),this.needsSwap=!1,this.renderer=e,this.enabled=!0,this.key=a.key??.11,this.compensation=a.compensation??0,this.tauUp=a.tauUp??1.2,this.tauDown=a.tauDown??.6,this.minExposure=.02,this.maxExposure=1e7,this.absExposure=null,this.follower=null,this.glare=0,this.adaptLuminance=1e3,this._readPre=1,this._lastSet=null,this.target=new ma.WebGLRenderTarget(Do,rs,{type:ma.UnsignedByteType,depthBuffer:!1}),this.quad=new Jt(new ma.ShaderMaterial(k2)),this.pixels=new Uint8Array(Do*rs*4),this.weights=this._meterWeights(),this.average=null,this.pending=!1,this.frame=0,this.lastTime=performance.now()}_meterWeights(){let e=new Float32Array(Do*rs);for(let a=0;a<rs;a++)for(let o=0;o<Do;o++){let s=(o+.5)/Do-.5,r=(a+.5)/rs,n=Math.exp(-(s*s)/.18),i=r<.66?1:1-.7*(r-.66)/.34;e[a*Do+o]=n*i}return e}reset(){this.average=null,this.absExposure=null,this.follower=null}render(e,a,o){let s=performance.now(),r=Math.min(.25,(s-this.lastTime)/1e3);if(this.lastTime=s,!this.pending&&this.frame++%3===0){let n=this.quad.material;n.uniforms.tDiffuse.value=o.texture,n.uniforms.uTexel.value.set(1/Do,1/rs),e.setRenderTarget(this.target),this.quad.render(e),this.pending=!0;let i=ae.uPreExposure.value;e.readRenderTargetPixelsAsync(this.target,0,0,Do,rs,this.pixels).then(()=>{this._readPre=i,this._ingest()}).catch(()=>{}).finally(()=>{this.pending=!1})}if(this.average!=null){let n=ae.uPreExposure.value;(this.absExposure==null||e.toneMappingExposure!==this._lastSet)&&(this.absExposure=this.follower=e.toneMappingExposure*n);let i=this.average/this._readPre;this.adaptLuminance=i*E2;let l=ma.MathUtils.smoothstep(Math.log10(Math.max(this.adaptLuminance,1e-9)),T2,R2),c=this.key*ma.MathUtils.lerp(_2,1,l),h=2**(-A2*ma.MathUtils.smoothstep(this.glare,gf[0],gf[1])),u=ma.MathUtils.clamp(c*2**this.compensation*h/i,this.minExposure,this.maxExposure),d=this.absExposure,f=u>d?this.tauUp:this.tauDown,p=this._snap,m=p?1:1-Math.exp(-r/f);this._snap=!1,this.absExposure=Math.exp(Math.log(d)+(Math.log(u)-Math.log(d))*m);let x=p?1:1-Math.exp(-r/C2);this.follower=Math.exp(Math.log(this.follower)+(Math.log(this.absExposure)-Math.log(this.follower))*x);let w=M2*Math.min(0,Math.log(this.absExposure)-Math.log(this.follower)),g=ma.MathUtils.clamp(this.absExposure*Math.exp(w),this.minExposure,this.maxExposure);e.toneMappingExposure=this._lastSet=g/n}}_ingest(){let e=this.pixels,a=this.weights,o=new Float32Array(Do*rs);for(let u=0;u<o.length;u++)o[u]=(e[4*u]+e[4*u+1]/255)/255*wf+xf;let s=Float32Array.from(o).sort(),r=s[Math.floor(s.length*.97)],n=0,i=0;for(let u=0;u<o.length;u++){let d=Math.min(o[u],r);n+=d*a[u],i+=a[u]}let l=this.average==null,c=n/i;this.average=2**c;let h=0;for(let u=0;u<o.length;u++)h+=a[u]*ma.MathUtils.smoothstep(o[u]-c,vf[0],vf[1]);this.glare=h/i,l&&(this._snap=!0)}setSize(){}dispose(){this.target.dispose(),this.quad.dispose()}}});import*as Ni from"./vendor/three-0.187.0/three.module.js";var L2,F2,D2,z2,Hi,yf=he(()=>{lo();L2=.65,F2=.5,D2=-2.5,z2={uniforms:{tDiffuse:{value:null},uStrength:{value:0}},vertexShader:`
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
    }`},Hi=class extends qt{constructor(e){super(),this.autoExposure=e,this.quad=new Jt(new Ni.ShaderMaterial(z2)),this.enabled=!1}update(){let e=Math.max(this.autoExposure.enabled?this.autoExposure.adaptLuminance:1e3,1e-9),a=L2*(1-Ni.MathUtils.smoothstep(Math.log10(e),D2,F2));this.quad.material.uniforms.uStrength.value=a,this.enabled=a>.003}render(e,a,o){this.quad.material.uniforms.tDiffuse.value=o.texture,e.setRenderTarget(this.renderToScreen?null:a),this.quad.render(e)}dispose(){this.quad.dispose(),this.quad.material.dispose()}}});import{Vector2 as P2}from"./vendor/three-0.187.0/three.module.js";var ic,Sf=he(()=>{ic={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new P2(1/1024,1/512)}},vertexShader:`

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

		}`}});import*as Ef from"./vendor/three-0.187.0/three.module.js";function N2(){let t=ic.fragmentShader,e=(a,o,s)=>{a.test(t)?t=t.replace(a,o):console.warn(`fxaa: FXAAShader changed; ${s} stays at three's default`)};return e(/float\s+_SubpixelBlending\s*=\s*[0-9.]+\s*;/,"uniform float _SubpixelBlending;","subpixel blending"),e(/#define EDGE_STEP_COUNT 6\s*#define EDGE_GUESS 8\.0\s*#define EDGE_STEPS [^\n]*/,`#define EDGE_STEP_COUNT 10
#define EDGE_GUESS 12.0
#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 4.0, 8.0`,"the edge search"),{name:"FXAA",uniforms:{tDiffuse:{value:null},resolution:{value:new Ef.Vector2(1/1024,1/512)},_SubpixelBlending:{value:.5}},vertexShader:ic.vertexShader,fragmentShader:H2+t}}var H2,Wi,_f=he(()=>{Sf();sc();H2=`
precision highp float;
precision highp int;
precision highp sampler2D;
`;Wi=class extends wr{constructor({subpixel:e=.5}={}){super(N2()),this.material.name="fxaa",this.uniforms._SubpixelBlending&&(this.uniforms._SubpixelBlending.value=e)}get subpixel(){return this.uniforms._SubpixelBlending?.value??1}set subpixel(e){this.uniforms._SubpixelBlending&&(this.uniforms._SubpixelBlending.value=e)}setSize(e,a){this.uniforms.resolution.value.set(1/e,1/a)}}});var Dt,xo=he(()=>{Dt=`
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
`});var Ie,lc,La,As=he(()=>{xo();Jo();Ie=t=>Number.isInteger(t)?t.toFixed(1):String(t),lc=Dt+`
#ifndef BEACH_WAVE_CREST
#define BEACH_WAVE_CREST
uniform float uWaveTime;
uniform sampler2D uWaveShore;     // row 0 per along-shore sample: (Tshore, Q, Kr, x of waterline) at mean sea level;
                                  // row 1 + k: (T, x) of the waterline at water level z0 + k dz
uniform vec3 uWaveShoreGrid;      // s0, ds, count
uniform vec3 uWaveShoreLevels;    // z0, dz, count
uniform sampler2D uWaveSea;       // sea table (seaState.js): row 0 crests, row 1 time bins
uniform vec4 uWaveSeaGrid;        // duration (s), crest count, bin (s), bins
uniform vec4 uWaveTide;           // tide now, seepage line of the beach face (m above MSL), the sea's height scale E (WaveField.setSwell),
                                  // the beach foam supply S (WaveField.beachFoamSupply; 1 at the default sea)
uniform vec4 uWaveClock[${Yo}];  // the sea clock's breakpoints (u_k, tau_k, s_k, 1 / s_k), oldest first (crest.js seaClock)
uniform vec4 uWaveFoamWater;      // the water's foam (waterCondition.js waterFoam): residual yield, residual lifetime (s), foam persistence over the default water's
uniform float uWaveFoamCarry[${Va}];   // residual foam flux the bores carry in (m^3 of air / s / m of beach) at travel times ${rn} (k / ${Va-1})^2 s from the waterline (WaveField.carriedFoam)
uniform vec2 uWaveClockN;         // breakpoints in use (>= 1), the travel time seaward of which the far rule applies (crestCountAt)

const float WV_PI = 3.14159265;
const float WV_G = ${Ie(ye.G)};
const float WV_HS = ${Ie(ye.HS)};
const float WV_H0_MEAN = ${Ie(ye.H0_MEAN)};
const float WV_L0 = ${Ie(Ko.L0)};
const float WV_GAMMA_B = ${Ie(ye.GAMMA_B)};
const float WV_GAMMA_S = ${Ie(ye.GAMMA_S)};
// Breaking levels: WV_LEVEL_MIN x ratio^i, i = 0..7 (crest.js WAVE.LEVELS).
const float WV_LEVEL_MIN = ${Ie(ye.LEVEL_MIN)};
const float WV_LEVEL_MAX = ${Ie(ye.LEVELS[7])};
const float WV_LEVEL_LOGR = ${Ie(Math.log(ye.LEVEL_RATIO))};
const float WV_PERIOD_MEMORY = ${Ie(ye.PERIOD_MEMORY)};
const float WV_SETUP = ${Ie(Ko.setup)};
const float WV_BEAT = ${Ie(Ko.beat)};
const float WV_RUNUP_INC = ${Ie(.5*ye.R2_C*ye.INC_C*ye.BEACH_SLOPE)};
const float WV_SWASH_LO = ${Ie(ye.SWASH_LOW*Ko.swash)};
const float WV_SURF_DEPTH = ${Ie(ye.SURF_DEPTH)};
const float WV_PEAK = ${Ie(ye.SWASH_PEAK)};
const float WV_DUR = ${Ie(ye.SWASH_DUR)};
const float WV_MIN_T = ${Ie(ye.SWASH_MIN_T)};
const vec2 WV_PLUNGE_XI = vec2(${ye.PLUNGE_XI.map(Ie).join(", ")});
const float WV_PLUNGE_FACE = ${Ie(ye.PLUNGE_FACE)};
const float WV_SEC_L = ${Ie(ye.SECTION[0])};
const vec4 WV_SEC = vec4(${ye.SECTION.slice(1,5).map(Ie).join(", ")});   // peel speeds, peak delay, longest delay
const vec2 WV_SEC_DEPTH = vec2(${ye.SECTION_DEPTH.map(Ie).join(", ")});
const float WV_SEC_EARLY = ${Ie(ye.SECTION[5])};
const float WV_SEC_HAND = ${Ie(ye.SECTION_HAND)};
const vec3 WV_SQUASH = vec3(${ye.SQUASH.map(Ie).join(", ")});
const float WV_BEACH_SLOPE = ${Ie(ye.BEACH_SLOPE)};
// Foam from breaking (crest.js FOAM): entrainment share and plume depth over
// H (spilling, plunging), bubble rise speed (m/s), reduced optical depth per
// m of air, residual-foam yield and lifetime (s; the water's condition's,
// uWaveFoamWater), surf water's beam attenuation (/m).
const vec2 WV_FOAM_ENTRAIN = vec2(${nt.ENTRAIN.map(Ie).join(", ")});
const vec2 WV_FOAM_PLUME = vec2(${nt.PLUME.map(Ie).join(", ")});
const float WV_FOAM_RISE = ${Ie(nt.RISE)};
const float WV_FOAM_OPT = ${Ie((1-nt.ASYM)*1.5/nt.BUBBLE)};
#define WV_FOAM_YIELD uWaveFoamWater.x
#define WV_FOAM_LIFE uWaveFoamWater.y
// The stranded foam's crest window (crest.js STRAND_CRESTS).
const int WV_STRAND_CRESTS = ${ui};
const int WV_STRAND_CRESTS_MAX = ${di};
const float WV_STRAND_LIFE_MAX = ${Ie(fi)};
const float WV_SURF_C = ${Ie(nt.SURF_C)};
const vec2 WV_FOAM_VOID = vec2(${nt.VOID.map(Ie).join(", ")}) * ${Ie(nt.ROLLER_AREA)};   // roller void fraction x its area over H^2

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
  vec4 r = texelFetch(uWaveSea, ivec2(int(m - n * uWaveSeaGrid.y), 0), 0);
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
  float i = texelFetch(uWaveSea, ivec2(b, 1), 0).x;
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
  vec4 a = texelFetch(uWaveSea, ivec2(int(mod(b0, nb)), 1), 0);
  vec4 b = texelFetch(uWaveSea, ivec2(int(mod(b0 + 1.0, nb)), 1), 0);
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
  float sec = smoothstep(${Ie(sn[0])}, ${Ie(sn[1])}, P);
  if (sec <= 0.0) return 0.0;
  float f = Q / WV_SEC_L, i = floor(f), d = 9.0;
  for (int k = -2; k <= 2; k++) {
    int c = int(i) + k;
    if (hash3i(ivec3(c, int(m), 431)) < ${Ie(z0)}) continue;
    float peak = (float(c) + 0.1 + 0.8 * hash3i(ivec3(c, int(m), 401))) * WV_SEC_L;
    float v = mix(WV_SEC.x, WV_SEC.y, hash3i(ivec3(c, int(m), 409)));
    float dq = Q - peak;
    d = min(d, WV_SEC.z * hash3i(ivec3(c, int(m), 419)) + (sqrt(dq * dq + ${Ie(nn*nn)}) - ${Ie(nn)}) / v);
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
const float WV_X0_TP = ${Ie((2*Math.PI/ye.TP)**2/ye.G)};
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
  vec4 a = texelFetch(uWaveShore, ivec2(int(i), 0), 0);
  vec4 b = texelFetch(uWaveShore, ivec2(int(i) + 1, 0), 0);
  return mix(a, b, f - i);
}

// (T, x) of the waterline at along-shore s for mean water level z.
vec2 wv_shoreAtLevel(float s, float z) {
  float f = clamp((s - uWaveShoreGrid.x) / uWaveShoreGrid.y, 0.0, uWaveShoreGrid.z - 1.001);
  float g = clamp((z - uWaveShoreLevels.x) / uWaveShoreLevels.y, 0.0, uWaveShoreLevels.z - 1.001);
  ivec2 i = ivec2(int(f), int(g) + 1);
  float u = fract(f);
  vec2 a = mix(texelFetch(uWaveShore, i, 0).xy, texelFetch(uWaveShore, i + ivec2(1, 0), 0).xy, u);
  vec2 b = mix(texelFetch(uWaveShore, i + ivec2(0, 1), 0).xy, texelFetch(uWaveShore, i + ivec2(1, 1), 0).xy, u);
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
// WaveField.carriedFoam, at travel times ${rn} (k / ${Va-1})^2 s.
float wv_carriedFoam(float tau) {
  float x = min(sqrt(max(tau, 0.0) / ${Ie(rn)}), 1.0) * ${Ie(Va-1)};
  int i = int(min(floor(x), ${Ie(Va-2)}));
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
`,La=lc+`
#ifndef BEACH_WAVE_FIELD
#define BEACH_WAVE_FIELD
uniform sampler2D uWaveA;     // T, dT/dx, dT/dz, ground
uniform sampler2D uWaveB;     // K, Q, bed slope along the ray
uniform sampler2D uWaveC;     // K per height level: levels 0-3 in rows 0..nz-1, 4-7 in rows nz..2nz-1 (half float)
uniform sampler2D uWaveD;     // broken flag per height level, the same layout
uniform sampler2D uWaveFar;   // ground (50 m cells)
uniform vec4 uWaveGrid;       // x0, z0, cell
uniform vec2 uWaveGridN;
uniform vec4 uWaveFarGrid;
uniform vec2 uWaveFarN;
uniform vec4 uWaveDir;        // deep-water direction (x, z), 1/c0, period
uniform sampler2D uWaveBeach; // accurate ground over the beach face (rows: s, columns: n)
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

vec4 wv_tex4(sampler2D tx, ivec2 ii, vec2 t) {
  vec4 a = texelFetch(tx, ii, 0), b = texelFetch(tx, ii + ivec2(1, 0), 0);
  vec4 c = texelFetch(tx, ii + ivec2(0, 1), 0), d = texelFetch(tx, ii + ivec2(1, 1), 0);
  return mix(mix(a, b, t.x), mix(c, d, t.x), t.y);
}

void wv_bilin(vec2 f, inout WvField r, bool withGround) {
  f = clamp(f, vec2(0.0), uWaveGridN - 1.001);
  vec2 i = floor(f); vec2 t = f - i; ivec2 ii = ivec2(i);
  vec4 A = wv_tex4(uWaveA, ii, t), B = wv_tex4(uWaveB, ii, t);
  r.T = A.x; r.gT = A.yz; if (withGround) r.g = A.w;
  r.K = B.x; r.Q = B.y; r.S = B.z;
  ivec2 hi = ii + ivec2(0, int(uWaveGridN.y));
  r.KL0 = wv_tex4(uWaveC, ii, t); r.KL1 = wv_tex4(uWaveC, hi, t);
  r.BL0 = wv_tex4(uWaveD, ii, t); r.BL1 = wv_tex4(uWaveD, hi, t);
}

float wv_groundFar(vec2 p) {
  vec2 f = (p - uWaveFarGrid.xy) / uWaveFarGrid.z;
  if (any(lessThan(f, vec2(0.0))) || any(greaterThan(f, uWaveFarN - 1.0))) return -60.0;
  f = min(f, uWaveFarN - 1.001);
  vec2 i = floor(f); vec2 t = f - i; ivec2 ii = ivec2(i);
  float a = texelFetch(uWaveFar, ii, 0).x, b = texelFetch(uWaveFar, ii + ivec2(1, 0), 0).x;
  float c = texelFetch(uWaveFar, ii + ivec2(0, 1), 0).x, d = texelFetch(uWaveFar, ii + ivec2(1, 1), 0).x;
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
  float xa = texelFetch(uWaveShore, ivec2(ri, 0), 0).w, xb = texelFetch(uWaveShore, ivec2(ri + 1, 0), 0).w;
  float xs = mix(xa, xb, u), d = (xb - xa) / uWaveShoreGrid.y;
  float fc = ((p.x - xs) * inversesqrt(1.0 + d * d) - uWaveBeachGrid.x) / uWaveBeachGrid.y;
  if (fc < 0.0 || fc > uWaveBeachGrid.z - 1.0) return 0.0;
  float c = min(floor(fc), uWaveBeachGrid.z - 2.0), v = fc - c;
  ivec2 ii = ivec2(int(c), ri);
  float a = texelFetch(uWaveBeach, ii, 0).x, b = texelFetch(uWaveBeach, ii + ivec2(1, 0), 0).x;
  float e = texelFetch(uWaveBeach, ii + ivec2(0, 1), 0).x, g = texelFetch(uWaveBeach, ii + ivec2(1, 1), 0).x;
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
  float a = texelFetch(uWaveA, ii, 0).w, b = texelFetch(uWaveA, ii + ivec2(1, 0), 0).w;
  float c = texelFetch(uWaveA, ii + ivec2(0, 1), 0).w, d = texelFetch(uWaveA, ii + ivec2(1, 1), 0).w;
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
`});import*as ns from"./vendor/three-0.187.0/three.module.js";var cc,Tf,$a,wo,yr,Oi,Rf,Af,Mf,Cf,is=he(()=>{xo();cc=`
precision highp float;
precision highp int;
precision highp sampler2D;
`,Tf=new ns.DataTexture(new Float32Array(4),1,1,ns.RGBAFormat,ns.FloatType);Tf.needsUpdate=!0;$a={uRippleTex:{value:Tf},uRippleTile:{value:new ns.Vector4(0,0,1,0)},uRippleFlow:{value:1}},wo=`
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
`,yr=`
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
`,Oi=`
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
`,Rf=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Af=t=>cc+t+`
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
`,Mf=cc+Dt+`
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
`,Cf=cc+`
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
`});import*as ja from"./vendor/three-0.187.0/three.module.js";function zo(t){let e=t.gpu();Pt.uWaveShore.value=e.shore,Pt.uWaveShoreGrid.value.copy(e.shoreGrid),Pt.uWaveShoreLevels.value.copy(e.shoreLevels),Pt.uWaveSea.value=e.sea,Pt.uWaveSeaGrid.value.copy(e.seaGrid),Pt.uWaveReady.value=1}function Gi(t,e){Pt.uWaveTide.value.set(t.tide(e),t.seepLevel(e),t.sea.energy??1,t.beachFoamSupply()),Pt.uWaveFoamCarry.value.set(t.carriedFoam());let a=ko();Pt.uWaveFoamWater.value.set(a.yield,a.life,a.persist,0),t.tickSea(e);let o=t.sea.clock;if(kf!==o||Lf!==o.v){let s=Pt.uWaveClock.value;for(let r=0;r<o.n;r++)s[r].fromArray(o.data,4*r);Pt.uWaveClockN.value.set(o.n,Number.isFinite(o.lo)?o.lo:-1e9),kf=o,Lf=o.v}}function Ff(t,e=dr()){zo(e);let a=t.attributes.position,o=a.count,s=new Float32Array(o).fill(-1),[r,n]=Ao;for(let i=0;i<o;i++){let l=a.getX(i),c=a.getY(i),h=a.getZ(i);if(h<r-15||h>n+15||c<-8||c>8)continue;let u=e.shoreAt(h)[3];Math.abs(l-u)>150||(s[i]=e.shoreTime(h))}t.setAttribute("aShoreT",new ja.BufferAttribute(s,1))}var Tn,Bi,Pt,kf,Lf,Po=he(()=>{Lt();Rt();As();Jo();fr();lr();is();Tn=lc+`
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
`,Bi=`#define WV_VERTEX
`+Tn,Pt={uWaveTime:ae.uTime,uWaveShore:{value:null},uWaveShoreGrid:{value:new ja.Vector3(0,1,1)},uWaveShoreLevels:{value:new ja.Vector3(0,1,1)},uWaveSea:{value:null},uWaveSeaGrid:{value:new ja.Vector4(1,1,1,1)},uWaveTide:{value:new ja.Vector4(0,0,1,1)},uWaveClock:{value:Array.from({length:Yo},()=>new ja.Vector4(0,0,1,1))},uWaveClockN:{value:new ja.Vector2(1,-1e9)},uWaveFoamCarry:{value:new Float32Array(Va)},uWaveFoamWater:{value:new ja.Vector4(nt.YIELD,nt.LIFE,1,0)},uWaveReady:{value:0},...$a};kf=null,Lf=-1});function Df({cx:t,cz:e,bounds:a,nTheta:o,nR:s,s0:r,density:n}){let[i,l,c,h]=a,u=8192,d=new Float64Array(u+1);for(let b=0;b<u;b++){let A=(b+.5)/u*Ii,M=W2(Math.cos(A),Math.sin(A));d[b+1]=d[b]+n(M)}let f=d[u];for(let b=0;b<=u;b++)d[b]/=f;let p=new Float64Array(o),m=0;for(let b=0;b<o;b++){let A=b/o;for(;m<u-1&&d[m+1]<A;)m++;let M=(A-d[m])/Math.max(1e-12,d[m+1]-d[m]);p[b]=(m+M)/u*Ii}let x=new Float64Array(o),w=new Float64Array(o),g=new Float64Array(o),v=new Float64Array(o);for(let b=0;b<o;b++){let A=Math.cos(p[b]),M=Math.sin(p[b]);x[b]=A,w[b]=M;let R=1/0;A>1e-9?R=Math.min(R,(c-t)/A):A<-1e-9&&(R=Math.min(R,(i-t)/A)),M>1e-9?R=Math.min(R,(h-e)/M):M<-1e-9&&(R=Math.min(R,(l-e)/M)),g[b]=R;let _=Math.log(2*R/r)/s;for(let C=0;C<40;C++)_=Math.asinh(R*_/r)/s;v[b]=_}return{cx:t,cz:e,bounds:a,nTheta:o,nR:s,s0:r,phi:p,cos:x,sin:w,rmax:g,b:v,radius:(b,A)=>r/v[b]*Math.sinh(v[b]*A),cdf:d}}function W2(t,e){let a=Math.atan2(t,-e)*180/Math.PI;return a<0?a+360:a}function zf(t,e,a,o,s,r){let{cx:n,cz:i,nTheta:l,nR:c,s0:h,b:u,cdf:d}=t,f=c+1,p=d.length-1,[m,x,w,g]=a,v=(w-m)/o,y=(g-x)/s,b=p/Ii,A=1/h;for(let M=0;M<s;M++){let R=x+(M+.5)*y-i,_=R*R;for(let C=0;C<o;C++){let I=m+(C+.5)*v-n,z=Math.sqrt(I*I+_),G=Math.atan2(R,I);G<0&&(G+=Ii);let U=G*b,W=U>=p?p-1:U|0,q=(d[W]+(d[W+1]-d[W])*(U-W))*l,Y=q|0,j=q-Y;Y>=l&&(Y-=l);let V=Y+1===l?0:Y+1,ee=u[Y],re=u[V],N=Math.asinh(z*ee*A)/ee,F=Math.asinh(z*re*A)/re;N>c&&(N=c),F>c&&(F=c);let L=N|0;L>c-1&&(L=c-1);let B=F|0;B>c-1&&(B=c-1);let T=Y*f+L,P=V*f+B,E=e[T]+(e[T+1]-e[T])*(N-L),S=e[P]+(e[P+1]-e[P])*(F-B);r(M*o+C,E+(S-E)*j)}}}var Ii,Pf=he(()=>{Ii=Math.PI*2});function qi(t){let e=t.toward*Math.PI/180,a=t.kmh/3.6;return[a*Math.sin(e),-a*Math.cos(e)]}function Hf(){let t=zt,e=Math.sqrt((t.R_TOP-t.R_GROUND)*(t.R_TOP+t.R_GROUND));return`
#define PI 3.14159265358979
#define R_GROUND ${Ke(t.R_GROUND)}
#define R_TOP ${Ke(t.R_TOP)}
#define H_TOP_RHO ${Ke(e)}
#define RAY_SCA ${Ui(t.RAY_SCA)}
#define RAY_H ${Ke(t.RAY_H)}
#define MIE_SCA ${Ke(t.MIE_SCA)}
#define MIE_EXT ${Ke(t.MIE_EXT)}
#define MIE_H ${Ke(t.MIE_H)}
#define MIE_G ${Ke(t.MIE_G)}
#define OZONE_ABS ${Ui(t.OZONE_ABS)}
#define OZONE_C ${Ke(t.OZONE_C)}
#define OZONE_W ${Ke(t.OZONE_W)}
#define FOG_EXT ${Ui(hc())}
#define FOG_SCA ${Ui(hc().map(a=>a*t.FOG_ALBEDO))}
#define FOG_H ${Ke(t.FOG_H)}
#define FOG_W1 ${Ke(t.FOG_W1)}
#define FOG_ZI ${Ke(t.FOG_ZI)}
#define FOG_DZ ${Ke(t.FOG_DZ)}
#define FOG_G ${Ke(t.FOG_G)}
#define FOG_AUR_G ${Ke(t.FOG_AUR_G)}
#define FOG_AUR_W ${Ke(t.FOG_AUR_W)}
#define FOG_BACK_G ${Ke(t.FOG_BACK_G)}
#define FOG_BACK_W ${Ke(t.FOG_BACK_W)}
#define FOG_LAND ${Ke(t.FOG_LAND)}
#define SPRAY_EXT ${Ke(t.SPRAY_EXT)}
#define SPRAY_H ${Ke(t.SPRAY_H)}
#define GROUND_ALBEDO ${Ke(t.GROUND_ALBEDO)}
#define SUN_E ${Ke(t.SUN_ILLUMINANCE)}
#define SUN_RADIUS ${Ke(t.SUN_ANGULAR_RADIUS)}
#define CLOUD_EXT ${Ke(et.EXT)}
#define CLOUD_ALBEDO ${Ke(et.ALBEDO)}
#define CI_BASE ${Ke(et.CI_BASE)}
#define CI_TOP ${Ke(et.CI_TOP)}
#define CI_EXT ${Ke(et.CI_EXT)}
#define CLOUD_EVOLVE_DETAIL ${Ke(et.EVOLVE_DETAIL)}
#define SUN_EDGE_WANDER ${Ke(Vi.wander)}
#define CLOUD_OUTLINE_SLIDE ${Ke(et.BOIL/et.EVOLVE)}
#define CLOUD_BREATH_AMP ${Ke(et.BREATH_AMP)}
#define CLOUD_THIN ${Ke(et.THIN)}
#define CLOUD_RAG_VAR ${Ke(et.RAG_VAR)}
#define NUM_BANKS ${co.length}
#define NUM_CIRRUS ${Cs.length}
`}function hc(){return[680,550,440].map(t=>zt.FOG_EXT*(550/t)**zt.FOG_ANGSTROM)}function O2(t){let e=zt;return e.FOG_W1*Math.exp(-t/e.FOG_H)+(1-e.FOG_W1)/(1+Math.exp(Math.min((t-e.FOG_ZI)/e.FOG_DZ,60)))}function B2(t,e){let a=zt,o=Math.exp(-t/a.RAY_H),s=Math.exp(-t/a.MIE_H),r=Math.max(0,1-Math.abs(t-a.OZONE_C)/a.OZONE_W),n=O2(t)*e,i=hc();return[0,1,2].map(l=>a.RAY_SCA[l]*o+a.MIE_EXT*s+a.OZONE_ABS[l]*r+i[l]*n)}function uc(t,e,a=1){let o=zt,s=o.R_GROUND+t,r=(s*e)**2-t*(2*o.R_GROUND+t);if(e<0&&r>=0)return[0,0,0];let n=(o.R_TOP-s)*(o.R_TOP+s)+(s*e)**2,i=-s*e+Math.sqrt(Math.max(0,n)),l=2e3,c=[0,0,0];for(let h=0;h<l;h++){let u=h/l,d=(h+1)/l,f=i*u*u,p=i*d*d,m=.5*(f+p),x=Math.sqrt(m*m+2*s*e*m+s*s)-o.R_GROUND,w=B2(x,a);for(let g=0;g<3;g++)c[g]+=w[g]*(p-f)}return c.map(h=>Math.exp(-h))}var zt,co,Vi,Ms,et,Cs,Ke,Ui,Ho=he(()=>{Lt();zt={R_GROUND:636e4,R_TOP:646e4,RAY_SCA:[5802e-9,13558e-9,331e-7],RAY_H:8e3,MIE_SCA:12e-6,MIE_EXT:13e-6,MIE_H:1200,MIE_G:.76,OZONE_ABS:[16e-7,175e-8,3e-7],OZONE_C:25e3,OZONE_W:15e3,FOG_EXT:2e-4,FOG_ANGSTROM:.4,FOG_ALBEDO:.97,FOG_H:90,FOG_W1:.35,FOG_ZI:800,FOG_DZ:150,FOG_G:.75,FOG_AUR_G:.95,FOG_AUR_W:.18,FOG_BACK_G:-.5,FOG_BACK_W:.1,MORNING_HAZE:.5,FOG_LAND:.4,HAZE_WIND:.035,SPRAY_WIND:.08,WIND_LOADING_RANGE:[.6,2.5],SPRAY_EXT:6e-4,SPRAY_H:28,SHAFT_GAIN:4,GROUND_ALBEDO:.08,SUN_ILLUMINANCE:Xr,SUN_ANGULAR_RADIUS:.004654},co=[{name:"sun",cx:-8034,cz:4137,len:3500,wid:4e3,angle:146,base:830,top:1050,coverage:.82,density:1,scale:1.2,seed:4,roll:236,stretch:3,rolls:1,flat:.85,ragged:.5,boil:1,sway:60,swayPeriod:1200,phase:.75},{name:"nw",type:"cumulus",cx:-18018,cz:-12628,len:9e3,wid:4e3,angle:215,base:750,top:3800,coverage:.8,density:1,scale:1,seed:1,roll:0,stretch:1,rolls:0,flat:0,ragged:1,boil:1.5,sway:500,swayPeriod:2400,phase:0},{name:"w",type:"cumulus",cx:-29940,cz:2093,len:8e3,wid:4e3,angle:176,base:800,top:4500,coverage:.8,density:1,scale:1.1,seed:3,roll:0,stretch:1,rolls:0,flat:0,ragged:1,boil:1.5,sway:500,swayPeriod:2700,phase:0},{name:"congestus",type:"cumulus",cx:-24432,cz:-8893,len:2600,wid:2200,angle:200,base:800,top:5e3,coverage:.95,density:1,scale:1.1,seed:9,roll:0,stretch:1,rolls:1,flat:0,ragged:.15,boil:1.5,sway:200,swayPeriod:2600,phase:0},{name:"humilis",type:"cumulus",cx:-10876,cz:-5071,len:6e3,wid:2500,angle:205,base:650,top:1500,coverage:.55,density:1,scale:.45,seed:7,roll:0,stretch:1,rolls:0,flat:0,ragged:1,boil:1.5,sway:300,swayPeriod:2e3,phase:0},{name:"sw",type:"cumulus",cx:-20944,cz:26792,len:7e3,wid:4e3,angle:128,base:800,top:4e3,coverage:.8,density:1,scale:1,seed:5,roll:0,stretch:1,rolls:0,flat:0,ragged:1,boil:1.5,sway:500,swayPeriod:3e3,phase:0},{name:"south",cx:-2500,cz:9500,len:6500,wid:2800,angle:120,base:380,top:700,coverage:.7,density:.7,scale:1.4,seed:2,roll:120,stretch:2,rolls:.2,flat:.8,ragged:1,boil:1,sway:400,swayPeriod:2e3}],Vi={offset:46,ragged:30,width:15,side:1,boil:3,wander:1},Ms={el0:6,el1:16,cover:.85,shaftGain:0},et={EXT:.045,ALBEDO:.985,WIND:{kmh:2.5,toward:65},U10_DEFAULT:3,CI_COUPLING:.15,EVOLVE_WIND:.25,EVOLVE_WIND_RANGE:[.8,1.8],EVOLVE:15e-5,EVOLVE_DETAIL:3.2,BREATH_AMP:.08,BREATH_PERIOD:600,THIN:2.5,RAG_VAR:.5,BOIL:4e-5,CI_BASE:8700,CI_TOP:9400,CI_EXT:6e-4,CI_WIND:{kmh:3,toward:80},CI_SWAY:2500,CI_SWAY_PERIOD:3600},Cs=[{az:160,dist:3e3,len:6e4,wid:6e3,angle:250,density:.45,hook:.15,bend:700,seg:14e3,veil:0,bars:0,look:1},{az:228,dist:25e3,len:11e3,wid:4500,angle:75,density:1,hook:.9,bend:1500,seg:9e3,veil:0,bars:0,look:1},{az:186,dist:3e4,len:1e4,wid:5e3,angle:62,density:.8,hook:.5,bend:1500,seg:9e3,veil:0,bars:0,look:1},{az:335,dist:27e3,len:14e3,wid:4e3,angle:48,density:.85,hook:.35,bend:1500,seg:9e3,veil:0,bars:0,look:1},{az:236,dist:55e3,len:22e3,wid:2e4,angle:236,density:.22,hook:0,bend:0,seg:3e4,veil:.85,bars:0,look:1},{az:72,dist:3e4,len:12e3,wid:4500,angle:30,density:.75,hook:.6,bend:1500,seg:9e3,veil:0,bars:0,look:1},{az:237,dist:67e3,len:17e3,wid:2e4,angle:236,density:1,hook:0,bend:0,seg:2e4,veil:0,bars:1,look:.4}];Ke=t=>{let e=Number(t).toPrecision(8);return e.includes(".")||e.includes("e")?e:e+".0"},Ui=t=>`vec3(${Ke(t[0])}, ${Ke(t[1])}, ${Ke(t[2])})`});var Nf,$i,dc,fc,pc=he(()=>{Ho();Nf=co.filter(t=>t.type!=="cumulus"),$i=Math.min(...Nf.map(t=>t.base))-60,dc=Math.max(...Nf.map(t=>t.top))+60,fc=`
#define DOME_LOW 0.6
#define CU_WARP 300.0
#define ST_WARP 350.0
#define SE_WARP 60.0
#define LOW_MIN ${$i.toFixed(1)}
#define LOW_MAX ${dc.toFixed(1)}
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
`});var Fa,ks=he(()=>{pc();Ho();Fa=`
#ifndef BEACH_CLOUD_SHADOW
#define BEACH_CLOUD_SHADOW
uniform sampler2D uCloudShadowMap;
uniform mat4 uCloudShadowMatrix;
float cloudShadow(vec3 worldPos) {
  vec4 c = uCloudShadowMatrix * vec4(worldPos, 1.0);
  vec4 od = texture(uCloudShadowMap, c.xy);
  float h = worldPos.y + dot(worldPos.xz, worldPos.xz) * ${(.5/zt.R_GROUND).toExponential(6)};
  float f = (h - ${$i.toFixed(1)}) * ${(3/(dc-$i)).toExponential(6)};
  float o;
  if (f <= 0.0) o = od.r;
  else if (f < 1.0) o = mix(od.r, od.g, f);
  else if (f < 2.0) o = mix(od.g, od.b, f - 1.0);
  else if (f < 3.0) o = mix(od.b, od.a, f - 2.0);
  else o = od.a * clamp((${et.CI_TOP.toFixed(1)} - h) / ${(et.CI_TOP-et.CI_BASE).toFixed(1)}, 0.0, 1.0);
  vec2 e = smoothstep(vec2(0.0), vec2(0.05), c.xy) * smoothstep(vec2(1.0), vec2(0.95), c.xy);
  return exp(-o * e.x * e.y);
}
#endif
`});var Da,Ls=he(()=>{Da=`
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
`});import*as ji from"./vendor/three-0.187.0/three.module.js";function Ea(t){Object.assign(t.uniforms,Of);let e=ji.ShaderChunk.shadowmap_pars_fragment,a=e.indexOf(`#if defined( SHADOWMAP_TYPE_PCF )

		float getShadow(`),o=a>=0?a:e.search(/#if defined\( SHADOWMAP_TYPE_PCF \)\s*float getShadow\(/),s=e.indexOf("#elif defined( SHADOWMAP_TYPE_VSM )",o);if(o<0||s<0)return;let r=e.slice(0,o)+`#if defined( SHADOWMAP_TYPE_PCF )
`+G2+`
`+e.slice(s);t.fragmentShader=t.fragmentShader.replace("#include <shadowmap_pars_fragment>",r)}function I2(t){if(!t||!t.shadow||!t.shadow.camera)return;let e=t.shadow.camera;Of.uPCSSParams.value.set(e.far-e.near,e.right-e.left,0,1)}function Ki(t,e){(!Sr||!Sr.parent)&&(Sr=null,e.traverse(a=>{!Sr&&a.isDirectionalLight&&a.castShadow&&(Sr=a)})),I2(Sr)}var Of,Wf,G2,Sr,No=he(()=>{Of={uPCSSParams:{value:new ji.Vector4(1,1,0,0)}},Wf=Math.tan(.265*Math.PI/180),G2=`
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
  vec2 rs = vec2(max(DMAX * ${Wf.toFixed(6)} / mPerUV, 1.5 * texel.x));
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
  float w = max(2.0 * d * ${Wf.toFixed(6)} / mPerUV, 1.2 * texel.x);
  shadow = 0.0;
  for (int i = 0; i < 12; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, 12, phi) * 0.5 * w, shadowCoord.z));
  return mix(1.0, shadow / 12.0, shadowIntensity * gPCSSWeight);
}
`;Sr=null});import*as Er from"./vendor/three-0.187.0/three.module.js";function za(){return{uSunDir:ae.uSunDir,uCloudShadowMap:ae.uCloudShadowMap,uCloudShadowMatrix:ae.uCloudShadowMatrix,uHeightMap:ae.uHeightMap,uHeightBounds:ae.uHeightBounds}}function Ha(t,e=null){let a=Er.ShaderChunk.lights_fragment_begin,o=a.indexOf("#if ( NUM_SUN_LIGHTS > 0 )"),s=a.indexOf("#if ( NUM_RECT_AREA_LIGHTS > 0 )"),r=a.slice(o,s).replace(/getDirectionalLightInfo\( directionalLight, directLight \);/,`$&
		directLight.color *= ${t};`).replace(/getSunLightInfo\( sunLight, directLight \);/,`$&
		directLight.color *= ${t};`);return e&&(r=r.replaceAll("RE_Direct( directLight, geometryPosition, geometryNormal,",`RE_Direct( directLight, geometryPosition, ${e},`)),a.slice(0,o)+r+a.slice(s)}function Rn({name:t,roughness:e=.8,side:a=Er.FrontSide}={}){let o=new Er.MeshStandardMaterial({color:16777215,roughness:e,metalness:0,side:a,vertexColors:!0});return o.name=t,o.onBeforeCompile=s=>{Object.assign(s.uniforms,za()),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
${Pa}`).replace("#include <lights_fragment_begin>",`float propSun = cloudShadow(vSunWPos);
if (propSun > 0.0) propSun *= terrainShadow(vSunWPos, normalize(vSunWNrm) * (gl_FrontFacing ? 1.0 : -1.0), uSunDir);
${Ha("propSun")}`),Ea(s)},o.customProgramCacheKey=()=>`beach-sunlit-color-${a}-v2`,o}var Pa,Wo=he(()=>{Lt();ks();Ls();No();Pa=`
#ifndef BEACH_SUN_DIR
#define BEACH_SUN_DIR
uniform vec3 uSunDir;
#endif
${Fa}
${Da}
`});import*as mc from"./vendor/three-0.187.0/three.module.js";var Bf,_r,U2,vt,ea=he(()=>{Bf={SAND_DRY:"#C8B48E",SAND_WET:"#8A7A60",SAND_HEAVY:"#4A4440",SAND_PALE:"#D6C6A2",ROCK_GREY:"#9C948A",ROCK_WARM:"#B8A58C",ROCK_DARK:"#5A5550",LICHEN_O:"#C08A3E",LICHEN_B:"#2E2C2A",BLUFF:"#B08A5E",BLUFF_DARK:"#8A6644",BLUFF_PALE:"#C8A878",SCRUB:"#4A4E31",SAGE:"#616959",ICE_G:"#4B5D30",ICE_R:"#8A4436",SCRUB_OLIVE:"#5E5A34",SCRUB_BROWN:"#6A5236",SCRUB_GOLD:"#86704A",SCRUB_GREY:"#66684F",SCRUB_DARK:"#3A4128",GRASS_G1:"#3F5530",GRASS_G2:"#485B34",GRASS_GOLD:"#A28B5D",GRASS_TAN:"#95815D",CANYON:"#2F3E2A",DIRT:"#8E7656",ASPHALT:"#4A4A4C",LINE_Y:"#D8A830",LINE_W:"#E0E0D8",WRACK:"#3A3222",ALGAE:"#3E4A2E"},_r=t=>new mc.Color(Bf[t]),U2=t=>{let e=new mc.Color(t);return`vec3(${e.r.toFixed(5)}, ${e.g.toFixed(5)}, ${e.b.toFixed(5)})`},vt=Object.entries(Bf).map(([t,e])=>`#define C_${t} ${U2(e)}`).join(`
`)});var Gf,Tr,Xi=he(()=>{Gf={SUN:.64,SKY:.72},Tr=`
#define CANOPY_SUN ${Gf.SUN.toFixed(3)}
#define CANOPY_SKY ${Gf.SKY.toFixed(3)}
`});import*as va from"./vendor/three-0.187.0/three.module.js";function Vf(t){let e=Math.ceil((Zt[1]-Zt[0])/ls),a=Math.ceil((Fs[1]-Fs[0])/ls),o=new Float32Array(e*a),s=new Float32Array(e*a);for(let i of t){let[l,c]=i.a,[h,u]=i.b,d=i.y0+i.R-i.ground0,f=i.y1+i.R-i.ground1,p=Math.max(d,f)*6+i.R*3+.5,m=Math.min(c,u)-p,x=Math.max(c,u)+p,w=h-l,g=u-c,v=w*w+g*g,y=Math.sqrt(v);for(let b=Math.max(0,Math.floor((m-Zt[0])/ls));b<=Math.min(e-1,Math.ceil((x-Zt[0])/ls));b++){let A=Zt[0]+(b+.5)*ls,M=Ft.at(A),R=Ft.d(A),_=1/Math.sqrt(1+R*R),C=Math.min(l,h)-p,I=Math.max(l,h)+p,z=(C-M)*_,G=(I-M)*_;for(let U=Math.max(0,Math.floor((z-Fs[0])/ls));U<=Math.min(a-1,Math.ceil((G-Fs[0])/ls));U++){let W=Fs[0]+(U+.5)*ls,Y=M+W/_-l,j=A-c,V=(Y*w+j*g)/v,ee=Math.min(1,Math.max(0,V)),re=Y-w*ee,N=j-g*ee,F=Math.sqrt(re*re+N*N),L=d+(f-d)*ee;if(L<=.02)continue;let B=Math.max(0,-V,V-1)*y,T=Math.exp(-((B/(1.2*i.R+.1))**2)),P=Math.max(F-.75*i.R,.02),E=Math.atan2(L,P),S=.5*Math.sin(E)**2*T;F<.75*i.R&&(S=Math.max(S,.85*T));let k=b+U*e;o[k]=1-(1-o[k])*(1-S);let O=re*If[0]+N*If[1],K=Math.max(F-i.R,0),Z=O>0?.5*L*Math.exp(-K/(2.2*L+.2)):.3*L*Math.exp(-K/(.8*L+.1));s[k]=Math.max(s[k],Z*T*Math.min(1,F/(.6*i.R+.001)))}}}let r=new Uint8Array(e*a*2);for(let i=0;i<e*a;i++)r[i*2]=Math.round(Math.min(1,o[i])*255),r[i*2+1]=Math.round(Math.min(1,s[i]/Uf)*255);let n=new va.DataTexture(r,e,a,va.RGFormat,va.UnsignedByteType);return n.minFilter=va.LinearFilter,n.magFilter=va.LinearFilter,n.generateMipmaps=!1,n.wrapS=n.wrapT=va.ClampToEdgeWrapping,n.colorSpace=va.NoColorSpace,n.needsUpdate=!0,An.uContactMap.value=n,n}var ls,Fs,Uf,If,An,Yi,Qi=he(()=>{Rt();ls=.25,Fs=[0,64],Uf=.6,If=[Math.sin(70*Math.PI/180),-Math.cos(70*Math.PI/180)],An={uContactMap:{value:null},uContactBounds:{value:new va.Vector4(Zt[0],Fs[0],Zt[1],Fs[1])}},Yi=`
#ifndef BEACH_CONTACT
#define BEACH_CONTACT
uniform sampler2D uContactMap;
uniform vec4 uContactBounds;
vec2 contactAt(float s, float n) {
  vec2 uv = vec2((s - uContactBounds.x) / (uContactBounds.z - uContactBounds.x),
                 (n - uContactBounds.y) / (uContactBounds.w - uContactBounds.y));
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return vec2(0.0);
  vec2 t = texture(uContactMap, uv).rg;
  return vec2(t.r, t.g * ${Uf.toFixed(2)});
}
#endif
`});import*as ut from"./vendor/three-0.187.0/three.module.js";function Xf(t,e,a,o,s){let r=new ut.DataTexture(new Uint8Array([t,e,a,o]),1,1,ut.RGBAFormat,ut.UnsignedByteType);return r.wrapS=r.wrapT=ut.RepeatWrapping,r.colorSpace=s?ut.SRGBColorSpace:ut.NoColorSpace,r.needsUpdate=!0,r}function Yf(t){let e=t.gpu();!e.beach||!e.beachGrid||(ht.uWaveBeach.value=e.beach,ht.uWaveBeachGrid.value.copy(e.beachGrid))}async function q2(t){let e=await fetch(t);if(!e.ok)throw new Error(`sand texture ${t}: HTTP ${e.status}`);let a=await createImageBitmap(await e.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),o=new OffscreenCanvas(a.width,a.height),s=o.getContext("2d",{willReadFrequently:!0});s.drawImage(a,0,0);let r=s.getImageData(0,0,a.width,a.height).data;return a.close?.(),{px:r,w:o.width,h:o.height}}function jf(t,e,a,o){let s=new ut.DataTexture(t,e,e,ut.RGBAFormat,ut.UnsignedByteType);return s.wrapS=s.wrapT=ut.RepeatWrapping,s.magFilter=ut.LinearFilter,s.minFilter=ut.LinearMipmapLinearFilter,s.generateMipmaps=!0,s.anisotropy=o,s.colorSpace=a?ut.SRGBColorSpace:ut.NoColorSpace,s.needsUpdate=!0,s}async function Kf(t,e,a,o){let s=d=>new URL(`${t.file}_${d}_${e}.jpg`,o).href,[r,n,i,l]=await Promise.all(["diff","disp","nor_gl","rough"].map(d=>q2(s(d)))),c=r.w;for(let d of[n,i,l])if(d.w!==c||d.h!==c)throw new Error(`sand texture ${t.file}: map sizes differ`);let h=new Uint8Array(c*c*4),u=new Uint8Array(c*c*4);for(let d=0;d<c*c*4;d+=4)h[d]=r.px[d],h[d+1]=r.px[d+1],h[d+2]=r.px[d+2],h[d+3]=n.px[d],u[d]=i.px[d],u[d+1]=i.px[d+1],u[d+2]=l.px[d],u[d+3]=255;return{A:jf(h,c,!0,a),B:jf(u,c,!1,a),n:c}}function Qf({quality:t="high",renderer:e=null,base:a=V2}={}){if(Zi)return Zi;let o=t==="low"?"1k":"2k",s=e?Math.min(8,e.capabilities.getMaxAnisotropy()):4,r=performance.now();return Zi=Promise.all([Kf(Mn.dry,o,s,a),Kf(Mn.wet,o,s,a)]).then(([n,i])=>(ht.uSandDryA.value=n.A,ht.uSandDryB.value=n.B,ht.uSandWetA.value=i.A,ht.uSandWetB.value=i.B,ht.uSandTex.value.set(1,n.n,0,0),{bytes:Math.round((n.n*n.n+i.n*i.n)*4*2*4/3),res:o,ms:performance.now()-r})),Zi}var V2,Mn,qf,$f,ht,Zi,cs=he(()=>{V2=new URL("./assets/textures/sand/",import.meta.url).href,Mn={dry:{file:"sand_03",size:2,hScale:.042,hMean:.56,meanLin:[.1512,.1183,.0785]},wet:{file:"damp_beach_sand_02",size:1.87,hScale:.014,hMean:.505,meanLin:[.1096,.0928,.0611]}};qf=Xf(128,128,128,128,!0),$f=Xf(128,128,220,255,!1),ht={uSandDryA:{value:qf},uSandDryB:{value:$f},uSandWetA:{value:qf},uSandWetB:{value:$f},uSandTex:{value:new ut.Vector4(0,1,0,0)},uSandPatch:{value:new ut.Vector4(0,0,0,0)},uSandUnderwater:{value:-1e4},uSandWaterEnv:{value:null},uSandWaterTile:{value:new ut.Vector4(0,0,1,0)},uSandWaterLevel:{value:new ut.Vector2(-1e4,-1e4)},uSandWaterLens:{value:null},uSandWaterLensTile:{value:new ut.Vector4(0,0,1,0)},uWaveBeach:{value:null},uWaveBeachGrid:{value:new ut.Vector3(0,0,0)}};Zi=null});var Ji,vc=he(()=>{Ji=`
#ifndef BEACH_NEAR_LENS_READ
#define BEACH_NEAR_LENS_READ
float wv_lensSurface(sampler2D lens, vec4 tile, vec2 xz, float outside) {
  if (tile.w < 0.5) return outside;
  vec2 g = (xz - tile.xy) / tile.z - 0.5;
  vec2 n = vec2(textureSize(lens, 0) - 1);
  float edge = min(min(g.x, g.y), min(n.x - g.x, n.y - g.y));   // texels to the tile's edge
  if (edge <= 0.0) return outside;
  ivec2 i = ivec2(g);
  vec2 f = g - vec2(i);
  float a = texelFetch(lens, i, 0).x, b = texelFetch(lens, i + ivec2(1, 0), 0).x;
  float c = texelFetch(lens, i + ivec2(0, 1), 0).x, d = texelFetch(lens, i + ivec2(1, 1), 0).x;
  return mix(outside, mix(mix(a, b, f.x), mix(c, d, f.x), f.y), smoothstep(0.0, 8.0, edge));
}
#endif
`});function $2(){let t=Ge(4242),e=[],a=(s,r,n)=>{let i=r[0]-s[0],l=r[1]-s[1],c=Math.hypot(i,l);e.push([[s[0],s[1],i/c,l/c],[c,n.stride,n.amp,n.wl],[t()*6.28,n.age,n.depth,t()<.5?0:1]])},o=[{n:27,z0:-110,z1:120,stride:.71,amp:.35,wl:11,age:.15,depth:.014},{n:33.5,z0:-90,z1:100,stride:.66,amp:.55,wl:8,age:.7,depth:.026},{n:38,z0:-70,z1:80,stride:.76,amp:.6,wl:13,age:.9,depth:.03}];for(let s of o){let r=t()<.5;for(let n=s.z0;n<s.z1;n+=40){let i=n,l=Math.min(n+40,s.z1),c=[Ft.at(i)+s.n,i],h=[Ft.at(l)+s.n,l];r&&([c,h]=[h,c]),a(c,h,s)}}for(let[s,r,n]of[[-17,6,.6],[8,-5,.4],[23,9,.85]])a([Ft.at(s)+41,s],[Ft.at(s+r)+24,s+r],{stride:.74,amp:.25,wl:9,age:n,depth:.024});return e}var hs,Zf,Rr,gc,el,tl,Ds,al,ol,sl,rl=he(()=>{Rt();Qt();cs();As();is();vc();hs=t=>Number.isInteger(t)?t.toFixed(1):String(t),Zf=t=>`vec3(${t.map(hs).join(", ")})`;Rr=$2(),gc=t=>`vec4[${Rr.length}](${Rr.map(e=>`vec4(${e[t].map(a=>hs(+a.toFixed(4))).join(", ")})`).join(", ")})`,el=Mn.dry,tl=Mn.wet,Ds=La+wo+Ji+`
#ifndef BEACH_SAND
#define BEACH_SAND
uniform sampler2D uSandDryA;
uniform sampler2D uSandDryB;
uniform sampler2D uSandWetA;
uniform sampler2D uSandWetB;
uniform vec4 uSandTex;      // x: textures loaded, y: texels per tile edge, z: 1 = lite (reflection pass)
uniform vec4 uSandPatch;    // centre x, z, hand-over radius, on
uniform float uSandUnderwater;  // water level (m) while the camera is under the water, else -1e4
uniform sampler2D uSandWaterEnv;   // the water surface tile (src/underwater): .x surface height (m)
uniform vec4 uSandWaterTile;       // its corner x, z, size (m), 1 while valid
uniform vec2 uSandWaterLevel;      // beyond it: the mean level, the tide (m); -1e4 when unset
uniform sampler2D uSandWaterLens;  // the near patch's surface about the camera (nearPatch.js)
uniform vec4 uSandWaterLensTile;   // its corner x, z, texel (m), 1 while the patch is drawn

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
    float surf = wv_lensSurface(uSandWaterLens, uSandWaterLensTile, P.xz, texture(uSandWaterEnv, uv).x);
    sub = mix(sub, smoothstep(0.03, 0.15, surf - P.y), inTile);
  }
  return sub;
}
// uWaveBeach / uWaveBeachGrid (declared by WAVE_FIELD_GLSL) are bound through
// sandUniforms from the shared WaveField.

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

const float SD_DRY_SIZE = ${hs(el.size)};
const float SD_DRY_H = ${hs(el.hScale)};
const float SD_DRY_HMEAN = ${hs(el.hMean)};
const vec3 SD_DRY_MEAN = ${Zf(el.meanLin)};
const float SD_WET_SIZE = ${hs(tl.size)};
const float SD_WET_H = ${hs(tl.hScale)};
const float SD_WET_HMEAN = ${hs(tl.hMean)};
const vec3 SD_WET_MEAN = ${Zf(tl.meanLin)};
// The onshore wind blows toward azimuth 65 deg; ripple crests lie across it.
const vec2 SD_WIND = vec2(0.9063, -0.4226);
const int SD_NTRAIL = ${Rr.length};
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
const vec4 SD_TA[${Rr.length}] = ${gc(0)};
const vec4 SD_TB[${Rr.length}] = ${gc(1)};
const vec4 SD_TC[${Rr.length}] = ${gc(2)};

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

SdTex sd_texFS(sampler2D tA, sampler2D tB, vec2 xz, float size, float hScale, float hMean, vec3 meanLin, vec2 dx, vec2 dy, int seed) {
  vec2 uv = xz / size;
  vec2 gx = dx / size, gy = dy / size;
  SdHex H = sd_hex(uv, seed);
  vec4 a1 = textureGrad(tA, H.q1, sd_rot(H.r1, gx), sd_rot(H.r1, gy));
  vec4 a2 = textureGrad(tA, H.q2, sd_rot(H.r2, gx), sd_rot(H.r2, gy));
  vec4 a3 = textureGrad(tA, H.q3, sd_rot(H.r3, gx), sd_rot(H.r3, gy));
  vec4 b1 = textureGrad(tB, H.q1, sd_rot(H.r1, gx), sd_rot(H.r1, gy));
  vec4 b2 = textureGrad(tB, H.q2, sd_rot(H.r2, gx), sd_rot(H.r2, gy));
  vec4 b3 = textureGrad(tB, H.q3, sd_rot(H.r3, gx), sd_rot(H.r3, gy));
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
float sd_texH(sampler2D tA, vec2 xz, float size, float hScale, float hMean, float lod, int seed) {
  SdHex H = sd_hex(xz / size, seed);
  vec3 hs = vec3(textureLod(tA, H.q1, lod).a, textureLod(tA, H.q2, lod).a, textureLod(tA, H.q3, lod).a);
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

// Height of all the procedural relief; also the run-up marks' heavy minerals
// (markDark) and the pebble there (pebCover, pebCol) for the shading.
// Every call site inlines the whole of it (a tenth of a second of program
// link each), so the fragment shader calls it from one loop.
float sd_procH(vec3 P, SdCtx c, float w, out float markDark, out float pebCover, out vec3 pebCol) {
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
  return h;
}

// Photoscan height at P for sampling interval w.
float sd_texHeight(vec2 xz, SdCtx c, float w) {
  if (uSandTex.x < 0.5) return 0.0;
  float lod = log2(max(w * uSandTex.y / SD_DRY_SIZE, 1.0));
  float hd = c.swashTex < 0.999 ? sd_texH(uSandDryA, xz, SD_DRY_SIZE, SD_DRY_H, SD_DRY_HMEAN, lod, 11) : 0.0;
  float hw = c.swashTex > 0.001 ? sd_texH(uSandWetA, xz, SD_WET_SIZE, SD_WET_H, SD_WET_HMEAN, lod, 23) : 0.0;
  return mix(hd, hw, c.swashTex);
}

float sandDisplacement(vec3 P, vec3 Nb, float nToe, float nShore, float spacing) {
  SdCtx c = sd_ctx(P, Nb, nToe, nShore);
  float w = 2.0 * spacing;
  float dk, pc; vec3 pcol;
  float h = sd_procH(P, c, w, dk, pc, pcol) + sd_texHeight(P.xz, c, w);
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
    if (c.swashTex < 0.999) td = sd_texFS(uSandDryA, uSandDryB, P.xz, SD_DRY_SIZE, SD_DRY_H, SD_DRY_HMEAN, SD_DRY_MEAN, dx, dy, 11);
    if (c.swashTex > 0.001) tw = sd_texFS(uSandWetA, uSandWetB, P.xz, SD_WET_SIZE, SD_WET_H, SD_WET_HMEAN, SD_WET_MEAN, dx, dy, 23);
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
    float dk, pc; vec3 pcol;
    float hq = sd_procH(Q, c, w, dk, pc, pcol);
    if (j == 0) { h0 = hq; markDark = dk; pebCover = pc; pebCol = pcol; }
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
`,al=t=>`
material.specularColor = vec3(${t});
material.specularColorBlended = vec3(${t});
material.specularF90 = clamp(${t} / 0.005, 0.0, 1.0);`,ol=(t,e,a)=>`
if (${t} > 0.001) radiance = mix(radiance, mirrorRadiance(${e}, ${a}, material.roughness), ${t});`,sl=`outgoingLight = min(outgoingLight, vec3(3.0e4));
#include <opaque_fragment>`});var zs,nl=he(()=>{zs=`
#ifndef BEACH_MIRROR
#define BEACH_MIRROR
uniform sampler2D uMirrorTex;      // rgb premultiplied radiance, a coverage; mipmapped
uniform sampler2D uMirrorDepth;    // mirror camera depth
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

// Inverse distance along R from P to what the mirror saw around uv (0 for
// sky). The depth texture can only be read nearest, which made the reflection
// jump in blocks a mirror texel wide; this blends the four nearest texels'
// hits bilinearly instead (inverse distance, so sky texels blend in smoothly).
float mr_hitInv(vec3 P, vec3 R, vec2 uv) {
  vec2 sz = vec2(textureSize(uMirrorDepth, 0));
  vec2 f = uv * sz - 0.5, i = floor(f), w = f - i;
  float acc = 0.0;
  for (int k = 0; k < 4; k++) {
    ivec2 o = ivec2(k & 1, k >> 1);
    ivec2 ij = clamp(ivec2(i) + o, ivec2(0), ivec2(sz) - 1);
    float d = texelFetch(uMirrorDepth, ij, 0).r;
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
`});var il,ll,xc,Ar,Mr,wc,Jf,cl,hl,ep,ul,Cr=he(()=>{As();ks();Ls();kr();is();es();il=t=>Number.isInteger(t)?t.toFixed(1):String(t),ll=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
`,xc=`
#ifndef BEACH_WATER_COLUMN
#define BEACH_WATER_COLUMN
vec3 wv_columnSigma(float turb) { return vec3(0.45, 0.09, 0.12) + turb * vec3(0.35, 0.12, 0.16); }
vec3 wv_columnTau(float turb, float z, float cosT) { return exp(-wv_columnSigma(turb) * z * (1.0 / max(cosT, 0.25) + 1.2)); }
float wv_columnMean(vec3 tau) { return dot(tau, vec3(0.25, 0.45, 0.3)); }
#endif
`,Ar=`
uniform vec4 uWaveWind[${B0}];   // kx, kz, omega, amplitude (m)
uniform vec4 uWindChop;              // x: depth limit (the chop's height at most 0.4 x depth, as 1/m) (windRipples.js)
uniform vec4 uWindSea[${Fo}];      // the wind sea (windRipples.js): kx, kz, omega, slope amplitude
uniform vec4 uWindSeaTail[${Fo+2>>1}];   // components i.. and the capillary tail: slope variance, upwind minus crosswind (two entries per vec4)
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
  for (int i = 0; i < ${B0}; i++) {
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
  int n = uWindSeaTail[0].x > 0.0 ? ${Fo} : 0;   // (a bound the compiler cannot see: one copy of the body)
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
`,Mr=`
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
`,wc=`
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
`,Jf=`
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
`,cl=ll+La+Ar+wo+Mr+`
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
`,hl=ll+La+Ar+wo+yr+Oi+Mr+wc+Jf+`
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
`,ep=ll+La+Ar+wo+yr+Oi+Mr+wc+Jf+`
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
`,ul=ll+xc+La+Fa+Da+zs+Ar+wo+yr+Mr+`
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

${Oi}
${wc}

// The wind's whitecaps (windRipples.js WHITECAP): foam whiteness 0..1 at p,
// which the foam pattern draws as coverage. The sea is cut into cells along
// and across the wind (uWhitecap.y m), drifting with the surface. In each
// cell's slots of uWhitecap.z s (staggered per cell) a whitecap breaks with
// a probability set so that the mean coverage is uWhitecap.x = W(U10): an
// ellipse of semi-axes ${gt.AXES.join(" and ")} of the cell (along, across the wind) at
// a random place, whose foam grows over the first ${gt.GROW} of the slot and
// shrinks linearly to nothing by its end (a ragged edge that keeps its area
// on average), fading from a white stage A to the patchy foam of stage B
// (whiteness 1 - ${gt.FADE} age). Beyond the footprint fw (m) it is the mean.
float wv_whitecap(vec2 p, float t, float fw) {
  if (uWhitecap.x <= 0.0) return 0.0;
  vec2 wd = uWindDir, wn = vec2(-wd.y, wd.x);
  vec2 q = vec2(dot(p, wd) - uWhitecap.w * t, dot(p, wn)) / uWhitecap.y;
  ivec2 ic = ivec2(floor(q));
  vec2 fr = fract(q);
  float s = t / uWhitecap.z + hash3i(ivec3(ic, 601));
  float slot = floor(s), age = s - slot;
  float c = 0.0;
  if (hash3i(ivec3(ic.x * 7 + int(slot) * 131, ic.y, 607)) < uWhitecap.x / ${il(gt.MEAN_AREA)}) {
    // Centre: anywhere the ragged ellipse stays inside its cell.
    vec2 ax = vec2(${gt.AXES.map(il).join(", ")});
    vec2 o = 0.5 + (vec2(hash3i(ivec3(ic, int(slot) + 613)), hash3i(ivec3(ic, int(slot) + 617))) - 0.5) * (0.98 - 2.2 * ax);
    vec2 d = (fr - o) / ax;
    float r2 = dot(d, d) + 0.35 * (vnoise3(vec3(q * 4.0, slot)) - 0.5);
    float size = min(age / ${il(gt.GROW)}, 1.0) * (1.0 - age);
    float e = 0.04 + fw / uWhitecap.y;
    c = (1.0 - smoothstep(size - e, size + e, r2)) * (1.0 - ${il(gt.FADE)} * age);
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

  vec3 Esky = WV_PI * (0.5 * wv_sky(vec3(0.0, 1.0, 0.0)) + 0.25 * wv_sky(vec3(0.7, 0.7, 0.0)) + 0.25 * wv_sky(vec3(-0.7, 0.7, 0.0)));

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
`});import*as Ht from"./vendor/three-0.187.0/three.module.js";function K2(t,e){let a=(t-1)/2,o=e*a,s=5;for(let i=0;i<50;i++)s=Math.asinh(j2*s/o);let r=o/s,n=new Float32Array(t);for(let i=0;i<t;i++)n[i]=r*Math.sinh(s*(i/a-1));return n}function X2(t,e){let a=K2(t,e),o=new Float32Array(t*t*3),s=new Float32Array(t*t),r=c=>c<t-1?a[c+1]-a[c]:a[c]-a[c-1];for(let c=0;c<t;c++)for(let h=0;h<t;h++){let u=c*t+h;o[u*3]=a[h],o[u*3+2]=a[c],s[u]=Math.max(r(h),r(c))}let n=new Uint32Array((t-1)*(t-1)*6),i=0;for(let c=0;c<t-1;c++)for(let h=0;h<t-1;h++){let u=c*t+h,d=u+1,f=u+t,p=f+1;n[i++]=u,n[i++]=f,n[i++]=d,n[i++]=d,n[i++]=f,n[i++]=p}let l=new Ht.BufferGeometry;return l.setAttribute("position",new Ht.BufferAttribute(o,3)),l.setAttribute("aSpacing",new Ht.BufferAttribute(s,1)),l.setIndex(new Ht.BufferAttribute(n,1)),l}function fl(t,{quality:e="high",mirror:a=!1}={}){let[o,s]=dl[e]||dl.high,r=t.gpu();zo(t);let n={...Pt,uWaveA:{value:r.fieldA},uWaveB:{value:r.fieldB},uWaveC:{value:r.fieldC},uWaveD:{value:r.fieldD},uWaveFar:{value:r.far},uWaveGrid:{value:r.grid},uWaveGridN:{value:r.gridN},uWaveFarGrid:{value:r.farGrid},uWaveFarN:{value:r.farN},uWaveDir:{value:r.dir},uWaveBeach:{value:r.beach},uWaveBeachGrid:{value:r.beachGrid},...xi(et.WIND.toward),...Ed(et.WIND.toward),uOrigin:{value:new Ht.Vector2},uNearPatch:{value:new Ht.Vector4},uNearGridSp:{value:s},uWaveDebug:{value:0},uSunDir:ae.uSunDir,uSunColor:ae.uSunColor,uSkyCube:{value:null},uHasSky:{value:0},uSkyFlip:{value:1},uCloudShadowMap:ae.uCloudShadowMap,uCloudShadowMatrix:ae.uCloudShadowMatrix,uHeightMap:ae.uHeightMap,uHeightBounds:ae.uHeightBounds,uHasHeightMap:{value:0},...Ps,...$a},i=new Ht.ShaderMaterial({name:"ocean",uniforms:n,vertexShader:cl,fragmentShader:ul,defines:a?{OCEAN_MIRROR:""}:{},transparent:!0,premultipliedAlpha:!0,blending:Ht.CustomBlending,blendSrc:Ht.OneFactor,blendDst:Ht.OneMinusSrcAlphaFactor,blendSrcAlpha:Ht.OneFactor,blendDstAlpha:Ht.ZeroFactor,depthWrite:!0}),l=new Ht.Mesh(X2(o,s),i);l.name="ocean",l.frustumCulled=!1;let c=s*2;return l.onBeforeRender=(h,u,d)=>{Gi(t,ae.uTime.value),n.uOrigin.value.set(Math.round(d.position.x/c)*c,Math.round(d.position.z/c)*c);let f=ae.uSkyCube.value;n.uSkyCube.value=f,n.uHasSky.value=f?1:0,n.uSkyFlip.value=f&&f.isRenderTargetTexture?1:-1,n.uHasHeightMap.value=ae.uHeightMap.value?1:0},l}var dl,j2,tp,pl=he(()=>{Lt();Cr();es();Ho();es();Po();kr();is();dl={low:[640,.5],medium:[1024,.4],high:[1536,.3]},j2=25e3,tp=t=>(dl[t]||dl.high)[1]});import*as $e from"./vendor/three-0.187.0/three.module.js";function Q2(t,e=2){let a=t.mesh.geometry,{nTheta:o,nR:s}=t.grid,r=s+1,n=[];for(let p=0;p<o;p+=e)n.push(p);let i=[];for(let p=0;p<=s;p+=e)i.push(p);i[i.length-1]!==s&&i.push(s);let l=new $e.BufferGeometry;for(let p of Object.keys(a.attributes))l.setAttribute(p,a.attributes[p]);let c=n.length,h=i.length,u=new Uint32Array(c*(h-1)*6),d=0;for(let p=0;p<c;p++){let m=n[p]*r,x=n[(p+1)%c]*r;for(let w=0;w<h-1;w++){let g=m+i[w],v=m+i[w+1],y=x+i[w],b=x+i[w+1];u[d++]=g,u[d++]=y,u[d++]=v,u[d++]=v,u[d++]=y,u[d++]=b}}l.setIndex(new $e.BufferAttribute(u,1)),l.boundingSphere=a.boundingSphere;let f=new $e.Mesh(l,t.mesh.material);return f.name="terrain-reflection",f.frustumCulled=!1,f.receiveShadow=!0,f}function ap(t,{scene:e,terrain:a=null,waveField:o=null,quality:s="high",planeY:r=.3,clipY:n=0,scale:i}={}){let l=i??(s==="low"?.33:.5),c=new $e.WebGLRenderTarget(4,4,{type:$e.HalfFloatType,generateMipmaps:!0,minFilter:$e.LinearMipmapLinearFilter,magFilter:$e.LinearFilter,depthTexture:new $e.DepthTexture(4,4,$e.UnsignedIntType)});c.texture.name="wet-reflection";let h=new $e.PerspectiveCamera;h.layers.set(bc);let u=[];if(a&&u.push(Q2(a,s==="low"?4:2)),o){let y=fl(o,{quality:"low",mirror:!0});y.name="ocean-reflection",u.push(y)}for(let y of u)y.layers.set(bc),e.add(y);let d=new $e.Vector2,f=[new $e.Plane(new $e.Vector3(0,1,0),-n)],p=new $e.Vector3,m=new $e.Vector3,x=new $e.Color,w=!0,g=Ps,v={target:c,camera:h,proxies:u,planeY:r,clipY:n,lastMs:0,include(...y){for(let b of y)b.traverse(A=>A.layers.enable(bc))},set enabled(y){w=y,y||(g.uMirrorParams.value.x=0)},get enabled(){return w},update(y,b,A,M=!0){if(!w||!M||A.position.y<v.planeY+.05){g.uMirrorParams.value.x=0;return}let R=performance.now();y.getDrawingBufferSize(d);let _=Math.max(16,Math.round(d.x*l)),C=Math.max(16,Math.round(d.y*l));(c.width!==_||c.height!==C)&&c.setSize(_,C),A.updateMatrixWorld(),h.position.copy(A.position),h.position.y=2*v.planeY-A.position.y,p.set(0,0,-1).transformDirection(A.matrixWorld),p.y=-p.y,m.set(0,1,0).transformDirection(A.matrixWorld),m.y=-m.y,h.up.copy(m),h.lookAt(h.position.x+p.x,h.position.y+p.y,h.position.z+p.z),h.fov=Math.min(150,2*Math.atan(Math.tan(A.fov*Math.PI/360)*1.15)*180/Math.PI),h.aspect=A.aspect,h.near=A.near,h.far=A.far,h.updateProjectionMatrix(),h.updateMatrixWorld(),f[0].constant=-v.clipY,g.uMirrorParams.value.x=0,g.uMirrorTex.value=yc,g.uMirrorDepth.value=Sc;let I=ht.uSandPatch.value.w;ht.uSandPatch.value.w=0,ht.uSandTex.value.z=1;let z=y.getRenderTarget(),G=y.shadowMap.autoUpdate,U=y.getClearAlpha(),W=y.clippingPlanes;y.clippingPlanes=f,y.getClearColor(x),y.shadowMap.autoUpdate=!1,y.setRenderTarget(c),y.setClearColor(0,0),y.clear(),y.render(b,h),y.setRenderTarget(z),y.clippingPlanes=W,y.setClearColor(x,U),y.shadowMap.autoUpdate=G,ht.uSandPatch.value.w=I,ht.uSandTex.value.z=0,g.uMirrorTex.value=c.texture,g.uMirrorDepth.value=c.depthTexture,g.uMirrorViewProj.value.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),g.uMirrorInvViewProj.value.copy(g.uMirrorViewProj.value).invert();let q=2*Math.tan(h.fov*Math.PI/360)/C;g.uMirrorParams.value.set(1,q,Math.floor(Math.log2(Math.max(_,C)))-1,g.uMirrorParams.value.w),v.lastMs=performance.now()-R},dispose(){c.dispose();for(let y of u)y.removeFromParent()}};return v}var bc,yc,Sc,Y2,Ps,kr=he(()=>{Lt();pl();cs();nl();bc=5,yc=new $e.DataTexture(new Uint8Array([0,0,0,0]),1,1);yc.needsUpdate=!0;Sc=new $e.DataTexture(new Float32Array([1]),1,1,$e.RedFormat,$e.FloatType);Sc.needsUpdate=!0;Y2={get x(){return ae.uSkyCube.value?1:0},get y(){let t=ae.uSkyCube.value;return t&&t.isRenderTargetTexture?1:-1},get z(){let t=ae.uSkyCube.value,e=t&&(t.image&&t.image.width||t.source&&t.source.data&&t.source.data[0]&&t.source.data[0].width);return e?Math.log2(e):6}},Ps={uMirrorTex:{value:yc},uMirrorDepth:{value:Sc},uMirrorViewProj:{value:new $e.Matrix4},uMirrorInvViewProj:{value:new $e.Matrix4},uMirrorParams:{value:new $e.Vector4(0,.003,6,2500)},uMirrorSky:ae.uSkyCube,uMirrorSkyInfo:{value:Y2}}});var Cn,Ec=he(()=>{Cn=`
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
`});var kn,op,sp,rp,np,ip,ml,lp,cp,hp,up,dp,fp=he(()=>{kn=`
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
`,op=`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`,sp=(t,e)=>`
${kn}
${e}
${t}
uniform float uRelief;
layout(location = 0) out highp vec4 txOut;
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  txOut = vec4(txErosionInit(uv) * uRelief, 0.0, 0.0, 0.0);
}`,rp=(t,e,a)=>`
${kn}
${a?`uniform highp sampler2D uErosion;
uniform float uRelief;
vec4 txEroded(vec2 uv) { vec4 s = txBilinear(uErosion, uv); s.x /= uRelief; return s; }`:""}
${e}
#define TX_STAGE_HEIGHT
${t}
layout(location = 0) out highp vec4 txOut;
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  txOut = txHeight(uv);
}`,np=`
${kn}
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
}`,ip=(t,e)=>`
${kn}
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
${t}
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
}`,ml=`
${kn}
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
`,lp=`
${ml}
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
}`,cp=`
${ml}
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
}`,hp=`
${ml}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec4 s = S(c);
  vec2 vel = txVel(c, s.y);
  vec2 from = (vec2(c) + 0.5 - vel * uDt) / vec2(R());
  s.z = txBilinear(uState, from).z;
  txOut = s;
}`,up=`
${ml}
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
}`,dp=`
uniform highp sampler2D uTex;
layout(location = 0) out highp vec4 txOut;
void main() { txOut = textureLod(uTex, vec2(0.5), 16.0); }
`});import*as ze from"./vendor/three-0.187.0/three.module.js";function J2(t,e,a,o){let s=new ze.WebGLRenderTarget(t,e,{count:o,type:ze.UnsignedByteType,format:ze.RGBAFormat,depthBuffer:!1,minFilter:ze.LinearMipmapLinearFilter,magFilter:ze.LinearFilter,generateMipmaps:!0,wrapS:ze.RepeatWrapping,wrapT:ze.RepeatWrapping,anisotropy:a});return s.textures.forEach((r,n)=>{r.colorSpace=n===0?ze.SRGBColorSpace:ze.NoColorSpace}),s}async function pp(t,e,{quality:a="high",progressive:o=!1,onSet:s=null,between:r=null}={}){let n=performance.now(),i=a==="low",l=t.capabilities.getMaxAnisotropy(),c=()=>new Promise(C=>typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>C()):setTimeout(C,0)),h=new ho(np,{uHeightTex:{value:null},uAoRadius:{value:.01},uCurvRadius:{value:.005}}),u=()=>({uState:{value:null},uFlux:{value:null},uTilt:{value:new ze.Vector2},uDt:{value:0},uRain:{value:0},uCapacity:{value:0},uDissolve:{value:0},uDeposit:{value:0},uEvap:{value:0},uTalus:{value:0},uThermal:{value:0}}),d={flux:new ho(lp,u()),water:new ho(cp,u()),advect:new ho(hp,u()),thermal:new ho(up,u())},f=new ho(dp,{uTex:{value:null}}),p=[h,f,...Object.values(d)],m=0,x=async(C,I)=>{let z=performance.now(),G=new ze.Scene;for(let U of C)G.add(U.mesh);I?t.compile(G,Tc):await t.compileAsync(G,Tc),m+=performance.now()-z},w=e.map(C=>{let I=C.glsl,z=C.erosion?Object.assign({},tb,C.erosion):null,G=new ho(rp(_c(C.defines)+`
`+I,Cn,!!z),z?{uErosion:{value:null},uRelief:{value:1}}:{}),U=z?new ho(sp(_c(C.defines)+`
`+I,Cn),{uRelief:{value:1}}):null,W=[{name:C.name,description:C.description,defines:{}},...C.variants||[]],q=W.map(Y=>new ho(ip(_c(Object.assign({},C.defines,Y.defines,C.anisotropy?{TX_ANISO:1}:{}))+`
`+I,Cn),{uHeightTex:{value:null},uAnalysisTex:{value:null},uAoStrength:{value:C.aoStrength??1}}));return{def:C,erosion:z,height:G,erosionInit:U,variants:W,surfaces:q,own:[G,...q,...U?[U]:[]]}}),g=[...p,...w.flatMap(C=>C.own)];if(o)await x(p,!0);else if(r)for(let C of g)await r(),await x([C],!1);else await x(g,!1);let v=new Map,y=(C,I,z)=>{let G=`${C}x${I}:${z}`;return v.has(G)||v.set(G,Z2(C,I)),v.get(G)},b=new ze.WebGLRenderTarget(8,1,{type:ze.FloatType,depthBuffer:!1}),A=new Float32Array(32),M=new Map;for(let{def:C,erosion:I,height:z,erosionInit:G,variants:U,surfaces:W,own:q}of w){o&&await c();let Y=i?C.res.map(K=>Math.max(64,K>>1)):C.res,[j,V]=Y,ee=m;o&&await x(q,!0);let re=m-ee,N=t.getRenderTarget(),F=t.autoClear;t.autoClear=!1;let L=(K,Z=j,H=V)=>{K.u.uRes.value.set(Z,H),K.u.uSize.value.set(C.size[0],C.size[1]),K.u.uHeightScale.value=C.heightScale},B=performance.now(),T=0,P=y(j,V,"h"),E=y(j,V,"a");if(I){let K=performance.now(),Z=I,H=Math.max(32,Math.round(j*Z.scale)),X=Math.max(32,Math.round(V*Z.scale)),ie=[y(H,X,"s0"),y(H,X,"s1")],le=[y(H,X,"f0"),y(H,X,"f1")];for(let pe of le)t.setRenderTarget(pe),t.setClearColor(0,0),t.clear();L(G,H,X),G.u.uRelief.value=Z.relief,G.run(t,ie[0]);for(let pe of Object.values(d)){let Ee=pe.u;Ee.uRes.value.set(H,X),Ee.uDt.value=Z.dt,Ee.uRain.value=Z.rain,Ee.uCapacity.value=Z.capacity,Ee.uDissolve.value=Z.dissolve,Ee.uDeposit.value=Z.deposit,Ee.uEvap.value=Z.evap,Ee.uTalus.value=Z.talus,Ee.uThermal.value=Z.thermal,Ee.uTilt.value.set(Z.tilt[0],Z.tilt[1])}let Q=0,te=0,ne=(pe,Ee)=>{pe.u.uState.value=ie[Q].texture,pe.u.uFlux.value=le[te].texture,Ee?(pe.run(t,ie[1-Q]),Q=1-Q):(pe.run(t,le[1-te]),te=1-te)};for(let pe=0;pe<Z.iterations;pe++)ne(d.flux,!1),ne(d.water,!0),ne(d.advect,!0),ne(d.thermal,!0);z.u.uErosion.value=ie[Q].texture,z.u.uRelief.value=Z.relief,T=performance.now()-K}L(z),z.run(t,P),L(h),h.u.uHeightTex.value=P.texture,h.u.uAoRadius.value=C.aoRadius??.01,h.u.uCurvRadius.value=C.curvRadius??(C.aoRadius??.01)*.5,h.run(t,E);let S=C.anisotropy?4:3,k=U.map((K,Z)=>{let H=J2(j,V,l,S),X=W[Z];return L(X),X.u.uHeightTex.value=P.texture,X.u.uAnalysisTex.value=E.texture,X.run(t,H),{name:K.name,description:K.description,parent:Z?C.name:null,size:C.size.slice(),res:[j,V],heightScale:C.heightScale,tileable:C.tileable!==!1,A:H.textures[0],B:H.textures[1],C:H.textures[2],D:H.textures[3]||null,renderTarget:H,glint:Object.assign({},eb,C.glint),specularColor:C.specularColor||[1,1,1],mean:new ze.Color,meanRough:0,meanAo:1,bakeMs:0,compileMs:0,erosionMs:T,bytes:j*V*4*S*4/3}});k.forEach((K,Z)=>{for(let H=0;H<2;H++)f.u.uTex.value=H?K.B:K.A,b.viewport.set(Z*2+H,0,1,1),f.run(t,b)}),t.readRenderTargetPixels(b,0,0,k.length*2,1,A);let O=performance.now()-B;k.forEach((K,Z)=>{K.mean.setRGB(A[Z*8],A[Z*8+1],A[Z*8+2]),K.meanAo=A[Z*8+3],K.meanRough=A[Z*8+6],K.bakeMs=O/k.length,K.compileMs=re/k.length,M.set(K.name,K)}),t.setRenderTarget(N),t.autoClear=F;for(let K of q)K.dispose();if(s)for(let K of k)s(K)}b.dispose();for(let C of v.values())C.dispose();for(let C of p)C.dispose();let R=performance.now()-n,_=0;for(let C of M.values())_+=C.bytes;return{sets:M,stats:{quality:a,progressive:o,compileMs:m,bakeMs:R-m,totalMs:R,bytes:_}}}var vl,Tc,ho,Z2,eb,_c,tb,mp=he(()=>{Ec();fp();vl=null,Tc=new ze.OrthographicCamera(-1,1,1,-1,0,1),ho=class{constructor(e,a={},o={}){vl||(vl=new ze.BufferGeometry,vl.setAttribute("position",new ze.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))),this.material=new ze.ShaderMaterial({glslVersion:ze.GLSL3,vertexShader:op,fragmentShader:e,defines:o,uniforms:Object.assign({uRes:{value:new ze.Vector2},uSize:{value:new ze.Vector2},uHeightScale:{value:1}},a),depthTest:!1,depthWrite:!1,blending:ze.NoBlending,toneMapped:!1}),this.mesh=new ze.Mesh(vl,this.material),this.mesh.frustumCulled=!1}get u(){return this.material.uniforms}run(e,a){e.setRenderTarget(a),e.render(this.mesh,Tc)}dispose(){this.material.dispose()}},Z2=(t,e)=>new ze.WebGLRenderTarget(t,e,{type:ze.FloatType,format:ze.RGBAFormat,depthBuffer:!1,minFilter:ze.NearestFilter,magFilter:ze.NearestFilter,generateMipmaps:!1,wrapS:ze.RepeatWrapping,wrapT:ze.RepeatWrapping});eb={facets:.6,spread:.35,tolerance:.03,coverage:.3,f0:.05},_c=(t={})=>Object.entries(t).map(([e,a])=>`#define ${e} ${a}`).join(`
`),tb={iterations:80,relief:24,dt:.05,rain:.02,capacity:1,dissolve:.3,deposit:.3,evap:.05,talus:.6,thermal:.1,tilt:[0,0],scale:1}});var gp={};aa(gp,{glslColor:()=>Se});import*as vp from"./vendor/three-0.187.0/three.module.js";function Se(t){let e=new vp.Color(t);return`vec3(${e.r.toFixed(5)}, ${e.g.toFixed(5)}, ${e.b.toFixed(5)})`}var Na=he(()=>{});var xp={};aa(xp,{default:()=>ob});var ab,ob,wp=he(()=>{ea();Na();ab=`
${vt}
#define C_BINDER ${Se("#454546")}
#define C_SEAL ${Se("#1A1919")}
#define C_CHIP ${Se("#7C7A76")}
#define C_CHIP_DARK ${Se("#4A4846")}
#define C_CHIP_WARM ${Se("#80766A")}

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
`,ob={name:"asphalt",description:"Aged chip-seal asphalt: embedded rounded stones, near-black binder, polished wheel path, longitudinal/transverse cracks, flat sealant overbands",size:[2,2],res:[1024,1024],heightScale:.006,aoRadius:.006,curvRadius:.003,aoStrength:.8,glsl:ab,glint:{facets:.15,spread:.3,tolerance:.03,coverage:.2,f0:.045}}});var bp={};aa(bp,{BLUFF_CREST_V:()=>Ln,BLUFF_UV_GLSL:()=>gl,default:()=>rb});var Ln,gl,sb,rb,Rc=he(()=>{ea();Na();Ln=.97,gl=`
#ifndef TX_BLUFF_UV
#define TX_BLUFF_UV
// Bluff texture coordinates from distance along the bluff (m) and depth below
// the crest (m). Tile 4 m; topsoil band once at the crest, sediment repeats.
vec2 bluffUV(float alongM, float depthM) {
  float d = max(depthM, 0.0);
  const float zone = (${Ln.toFixed(2)} - 0.5) * 4.0;   // 1.88 m
  float v = d < zone ? ${Ln.toFixed(2)} - d / 4.0 : 0.5 - mod(d - zone, 2.0) / 4.0;
  return vec2(alongM / 4.0, v);
}
#endif
`,sb=`
${vt}
#define C_TOPSOIL ${Se("#4C3D30")}
#define C_TOPSOIL_D ${Se("#33291F")}
#define C_BHOR ${Se("#9C6A44")}
#define C_IRON ${Se("#B8763E")}
#define C_SILT ${Se("#C9B08A")}
#define C_MATRIX ${Se("#A48C6C")}
#define C_ROOT ${Se("#A88E6C")}
const float V_CREST = ${Ln.toFixed(2)};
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
    vec3 pc = k < 0.35 ? ${Se("#A79E94")} : k < 0.6 ? ${Se("#55514C")} : k < 0.72 ? ${Se("#7E4A38")} : k < 0.93 ? ${Se("#9C8668")} : ${Se("#CFC8BC")};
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
`,rb={name:"bluff",description:"Bluff sediment: bedded orange-tan terrace sands, cobble lens, rills; topsoil band once at the crest (bluffUV)",size:[4,4],res:[1024,1024],heightScale:.16,aoRadius:.06,curvRadius:.02,glsl:sb}});var yp={};aa(yp,{WOOD_GLSL:()=>Fn});var Fn,xl=he(()=>{Fn=`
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
`});var Sp={};aa(Sp,{default:()=>ib});var nb,ib,Ep=he(()=>{ea();xl();Na();nb=`
${vt}
#define C_SILVER ${Se("#CDCBC5")}
#define C_SILVER_WARM ${Se("#CAC6BD")}
#define C_SALT ${Se("#E6E5E1")}
#define C_GROOVE ${Se("#97928B")}
#define C_CHECK ${Se("#3A332C")}
#define C_HOLE ${Se("#241F1A")}
#define C_LINING ${Se("#CFC8B8")}
#define C_DAMP ${Se("#857868")}
${Fn}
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
`,ib={name:"driftwood",description:"Bleached driftwood, side grain: latewood ridges, checks, borer holes, sand in crevices, salt-whitened highs",size:[1.6,.8],res:[1536,768],heightScale:.012,aoRadius:.008,curvRadius:.0025,anisotropy:!0,glint:{facets:.5,spread:.4,tolerance:.035,coverage:.25,f0:.045},glsl:nb,variants:[{name:"driftwood-damp",description:"Driftwood, damp underside: same relief, darker, wet sand, faint algae film",defines:{DAMP:1}}]}});var _p={};aa(_p,{default:()=>cb});var lb,cb,Tp=he(()=>{ea();Na();lb=`
${vt}
#define C_GREY ${Se("#B9B5AD")}
#define C_SAP ${Se("#C2B8A4")}
#define C_HEART ${Se("#A08268")}
#define C_CHECK ${Se("#2E2822")}
#define C_ROT ${Se("#6A584A")}
#define C_ROT_PALE ${Se("#C4B9A3")}
#define C_ZONE ${Se("#1C1714")}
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
`,cb={name:"driftwood-end",description:"Driftwood end grain disc (not tileable): eccentric growth rings, radial and star checks, decay pockets with zone lines, sand in cracks",size:[.8,.8],res:[1024,1024],heightScale:.016,aoRadius:.008,curvRadius:.003,tileable:!1,glint:{coverage:.2},glsl:lb}});var Rp={};aa(Rp,{default:()=>ub});var hb,ub,Ap=he(()=>{ea();Na();hb=`
${vt}
#define C_PLAG ${Se("#C8C6BE")}
#define C_QTZ ${Se("#6E6F70")}
#define C_KFS ${Se("#C6BBB0")}
#define C_MAFIC ${Se("#1F1E1D")}
#define C_GRIME ${Se("#77716A")}
#define C_CRUST ${Se("#A9AC9A")}
#define C_BARNACLE ${Se("#D6D2C6")}
#define C_VERRUCARIA ${Se("#1B1B19")}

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
`,ub={name:"granite",description:"Granodiorite: crystal speckle, joints, eroded rills and rounding, salt pits, orange and black lichen",size:[1,1],res:[1024,1024],heightScale:.05,aoRadius:.02,curvRadius:.01,defines:{FLOW_GAIN:"1.0"},erosion:{scale:.5,iterations:60,dt:.08,relief:24,capacity:2},glint:{facets:.8,spread:.3,tolerance:.03,coverage:.3,f0:.05},glsl:hb,variants:[{name:"granite-wet",description:"Intertidal granodiorite: wet, algae film, black Verrucaria, barnacles",defines:{WET:1}}]}});var Mp={};aa(Mp,{default:()=>fb});var db,fb,Cp=he(()=>{ea();Na();db=`
${vt}
#define C_STRAW ${Se("#D6C79C")}
#define C_WEATHERED ${Se("#9C8E72")}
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
`,fb={name:"grass-blade",description:"Dry grass blade atlas: 8 blades (base v=0, tip v=1), veins, midrib; A.a = alpha",size:[.08,.5],res:[256,1024],heightScale:8e-4,aoRadius:5e-4,curvRadius:3e-4,aoStrength:0,tileable:!1,glsl:db,anisotropy:!0}});var kp={};aa(kp,{default:()=>mb});var pb,mb,Lp=he(()=>{ea();Na();pb=`
${vt}
#define C_LEAF_BASE ${Se("#8E9A4C")}
#define C_GLAUCOUS ${Se("#8A9C70")}
#define C_LEAF_LIGHT ${Se("#9AB04C")}
#define C_DEAD ${Se("#8C6E44")}
#define C_DEAD_D ${Se("#5A4630")}
#define C_LITTER ${Se("#3A3024")}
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
`,mb={name:"iceplant",description:"Ice plant mat (Carpobrotus): overlapping triangular finger leaves, red tips and stressed patches, dead leaves and litter beneath",size:[1,1],res:[1024,1024],heightScale:.05,aoRadius:.025,curvRadius:.004,glsl:pb}});var Dp={};aa(Dp,{default:()=>vb});var Fp,vb,zp=he(()=>{Na();ea();Fp=`
${vt}
#define C_KELP ${Se("#4E3F1E")}
#define C_KELP_DARK ${Se("#2C2414")}
#define C_KELP_EDGE ${Se("#7A6A30")}
#define C_KELP_BLEACH ${Se("#8E8256")}
#define C_SCUFF ${Se("#8A7A58")}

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
`,vb=[{name:"kelp",description:"Bull kelp blade strip: u along the blade, v across it (edges at v = 0/1); olive-brown, soft ruffled pale margins, bullate surface, drying patches",size:[1,.25],res:[1024,256],heightScale:.01,aoRadius:.006,curvRadius:.003,aoStrength:.6,glsl:Fp,anisotropy:!0,glint:{facets:.05,spread:.35,tolerance:.03,coverage:.2,f0:.045}},{name:"kelp-stipe",description:"Bull kelp stipe strip: u along the stipe, v around it (0.1 m); glossy dark brown, striations, scuffs, sand",size:[1,.1],res:[1024,128],heightScale:.002,aoRadius:.002,curvRadius:.001,aoStrength:.5,defines:{STIPE:1},glsl:Fp,anisotropy:!0,glint:{facets:.05,spread:.35,tolerance:.03,coverage:.2,f0:.045}}]});var Pp={};aa(Pp,{default:()=>xb});var gb,xb,Hp=he(()=>{ea();xl();Na();gb=`
${vt}
#define C_SILVER ${Se("#BAB7B1")}
#define C_BROWN ${Se("#9C8873")}
#define C_CHECK ${Se("#2F2923")}
#define C_LICHEN_G ${Se("#B2B8A2")}
#define C_LICHEN_Y ${Se("#C9A23A")}
${Fn}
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
`,xb={name:"post",description:"Weathered sawn post: flat-sawn cathedral grain, silvering, checks, crustose lichen, faint saw marks",size:[1,.5],res:[1024,512],heightScale:.008,aoRadius:.006,curvRadius:.002,anisotropy:!0,glsl:gb}});var Np={};aa(Np,{default:()=>bb});var wb,bb,Wp=he(()=>{ea();Na();wb=`
${vt}
#define C_RED ${Se("#8E5A43")}
#define C_RED_LIGHT ${Se("#9E6849")}
#define C_SILVER ${Se("#B6AFA6")}
#define C_FURROW ${Se("#3E2A20")}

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
`,bb={name:"redwood-root",description:"Redwood root wad / bark remnant: braided fibrous ridges weathered silver-grey, red-brown on furrow walls, abraded, broken and fraying crowns, sand in furrows",size:[1,.5],res:[1024,512],heightScale:.025,aoRadius:.012,curvRadius:.004,anisotropy:!0,glint:{coverage:.25},glsl:wb}});var Bp={};aa(Bp,{default:()=>yb});var Op,yb,Gp=he(()=>{ea();Na();Op=`
${vt}
#define C_QUARTZ ${Se("#D2C29E")}
#define C_QUARTZ_IRON ${Se("#C09A6A")}
#define C_FELD_PINK ${Se("#DCC0A8")}
#define C_FELD_WHITE ${Se("#E2DCCC")}
#define C_LITHIC ${Se("#8E877C")}
#define C_MAGNETITE ${Se("#2A2826")}
#define C_GARNET ${Se("#8A3A34")}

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
`,yb=[{name:"sand",description:"Coarse granitic sand grains 0.5-2 mm: quartz, feldspar, lithics, magnetite and garnet flecks",size:[.25,.25],res:[1024,1024],heightScale:.0015,aoRadius:.0012,curvRadius:4e-4,aoStrength:.8,glsl:Op,glint:{facets:.12,spread:.35,tolerance:.03,coverage:.3,f0:.045}},{name:"sand-ripple",description:"Coarse sand on wave ripples (~9 cm), bifurcating crests, heavy minerals in the troughs; v across the crests",size:[1,1],res:[1024,1024],heightScale:.012,aoRadius:.012,curvRadius:.004,aoStrength:.7,defines:{RIPPLE:1},glsl:Op,glint:{facets:.35,spread:.35,tolerance:.03,coverage:.3,f0:.045}}]});var Sb,Ac=he(()=>{Sb=Oh({"./asphalt.js":()=>Promise.resolve().then(()=>(wp(),xp)),"./bluff.js":()=>Promise.resolve().then(()=>(Rc(),bp)),"./driftwood.js":()=>Promise.resolve().then(()=>(Ep(),Sp)),"./driftwoodEnd.js":()=>Promise.resolve().then(()=>(Tp(),_p)),"./granite.js":()=>Promise.resolve().then(()=>(Ap(),Rp)),"./grass.js":()=>Promise.resolve().then(()=>(Cp(),Mp)),"./iceplant.js":()=>Promise.resolve().then(()=>(Lp(),kp)),"./index.js":()=>Mc().then(()=>Ip),"./kelp.js":()=>Promise.resolve().then(()=>(zp(),Dp)),"./post.js":()=>Promise.resolve().then(()=>(Hp(),Pp)),"./redwoodRoot.js":()=>Promise.resolve().then(()=>(Wp(),Np)),"./sand.js":()=>Promise.resolve().then(()=>(Gp(),Bp)),"./util.js":()=>Promise.resolve().then(()=>(Na(),gp)),"./wood.glsl.js":()=>Promise.resolve().then(()=>(xl(),yp))})});var Ip={};aa(Ip,{SET_DEFS:()=>wl,SET_LOAD_ERRORS:()=>Up});var Cc,Eb,Up,wl,Mc=he(async()=>{Ac();Cc=["driftwood","driftwoodEnd","redwoodRoot","post","granite","bluff","iceplant","sand","asphalt","kelp","grass"],Eb=await Promise.allSettled(Cc.map(t=>Sb(`./${t}.js`))),Up=[],wl=Eb.flatMap((t,e)=>t.status==="fulfilled"?[t.value.default].flat():(Up.push({file:`${Cc[e]}.js`,error:String(t.reason)}),console.error(`texture set module ${Cc[e]}.js failed to load; its sets are skipped:`,t.reason),[]))});var Vp,_b,kc,Hs,Lc=he(()=>{Vp=`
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
TxSample txSample(sampler2D A, sampler2D B, vec2 uv) { return txDecode(texture(A, uv), texture(B, uv)); }
TxSample txSampleGrad(sampler2D A, sampler2D B, vec2 uv, vec2 dx, vec2 dy) {
  return txDecode(textureGrad(A, uv, dx, dy), textureGrad(B, uv, dx, dy));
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
vec4 txTriplanarTex(sampler2D T, vec3 p, vec3 N, float tile, float sharpness) {
  vec3 w = pow(abs(N), vec3(sharpness));
  w /= max(dot(w, vec3(1.0)), 1e-5);
  vec3 sg = vec3(N.x < 0.0 ? -1.0 : 1.0, N.y < 0.0 ? -1.0 : 1.0, N.z < 0.0 ? -1.0 : 1.0);
  vec3 q = p / tile;
  return texture(T, vec2(-sg.x * q.z, q.y)) * w.x + texture(T, vec2(q.x, -sg.y * q.z)) * w.y + texture(T, vec2(sg.z * q.x, q.y)) * w.z;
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
    float dens = textureLod(C, uv, max(li, 0.0)).b;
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
  float D = txGlintD(C, uv, dx, dy, res, Hts, glint);
  float F = f0g + (1.0 - f0g) * pow(1.0 - max(dot(V, H), 0.0), 5.0);
  return vec3(min(coverage * F * D / (4.0 * max(NV, 0.2)), 40.0));
}

vec2 txApply(TxXform x, vec2 uv) { return x.rot * uv + x.off; }
vec3 txUnrotate(TxXform x, vec3 n) { return vec3(transpose(x.rot) * n.xy, n.z); }
TxSample txSampleInstanced(sampler2D A, sampler2D B, vec2 uv, float seed, int mode) {
  TxXform x = txInstanceXform(seed, mode);
  TxSample s = txSample(A, B, txApply(x, uv));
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
  TxSample sx = txSample(A, B, vec2(-sg.x * q.z, q.y));
  TxSample sy = txSample(A, B, vec2(q.x, -sg.y * q.z));
  TxSample sz = txSample(A, B, vec2(sg.z * q.x, q.y));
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

// Wet surfaces (after Lagarde 2013): porous materials darken as water fills
// the pores, and a water film lowers roughness.
void txWet(inout vec3 albedo, inout float rough, float wet, float porosity) {
  albedo *= mix(1.0, mix(0.85, 0.35, porosity), wet);
  rough = mix(rough, mix(0.08, 0.35, porosity), wet * 0.85);
}

float txDisplace(sampler2D B, vec2 uv, float heightScale) {
  return (textureLod(B, uv, 0.0).a - 0.5) * heightScale;
}
#endif
`,_b=`
#ifndef TX_SAMPLE_FRAG
#define TX_SAMPLE_FRAG
vec2 txParallax(sampler2D B, vec2 uv, vec3 viewTS, float depthUv, int steps) {
  vec2 dx = dFdx(uv), dy = dFdy(uv);
  float n = float(steps);
  vec2 delta = -viewTS.xy / max(viewTS.z, 0.15) * depthUv / n;
  float layer = 1.0 / n, cur = 0.0;
  vec2 p = uv;
  float depth = 1.0 - textureGrad(B, p, dx, dy).a;
  float prevDepth = depth;
  for (int i = 0; i < 64; i++) {
    if (i >= steps || cur >= depth) break;
    p += delta; cur += layer;
    prevDepth = depth;
    depth = 1.0 - textureGrad(B, p, dx, dy).a;
  }
  // Linear refinement between the last two layers.
  float after = depth - cur, before = prevDepth - (cur - layer);
  float t = after / min(after - before, -1e-5);
  return p - delta * clamp(t, 0.0, 1.0);
}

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

#endif
`,kc=Vp,Hs=Vp+_b});import*as Ka from"./vendor/three-0.187.0/three.module.js";function Rb(t,e){if(!t)throw new Error(`${e}: no texture set (got ${t}); call it after bakeTextureSets() has resolved, with a name from TEXTURE_SET_NAMES`);for(let a of Tb)if(t[a]==null)throw new Error(`${e}: texture set '${t.name??"?"}' has no '${a}'`);if(t.size.length!==2||t.res.length!==2)throw new Error(`${e}: texture set '${t.name}' needs size and res as [u, v]`)}function Fc(t,e,a={}){Rb(e,"applyTextureSet");let o={mapping:"uv",uvMetres:null,vertexPars:"",repeat:[1,1],seed:null,rotation:0,tile:e.size[0],sharpness:4,displacement:0,pom:0,pomScale:1,normalScale:1,aoIntensity:1,aoDirect:.3,glints:1,grey:null,glintOnly:!1,glintNaive:!1},s={};for(let f of Object.keys(o))s[f]=a[f]??o[f];if(!Array.isArray(s.repeat)||s.repeat.length!==2)throw new Error(`applyTextureSet('${e.name}'): repeat must be [u, v], got ${JSON.stringify(a.repeat)}`);let r=s.mapping==="triplanar",n=!!t.isMeshPhysicalMaterial,i=n&&!!e.D&&!r;t.roughness=1,n&&(t.clearcoat=1,i&&(t.anisotropy=1)),t.defines=Object.assign(t.defines||{},{TX_ROT:s.rotation|0,...r?{TX_TRIPLANAR:""}:{},...s.displacement?{TX_DISPLACE:""}:{},...s.pom&&!r?{TX_POM:s.pom|0}:{},...e.D?{TX_HAS_D:""}:{},...s.glints>0?{TX_GLINTS:""}:{},...s.grey!=null?{TX_GREY:Number(s.grey).toFixed(4)}:{},...s.glintOnly?{TX_GLINT_ONLY:""}:{},...s.glintNaive?{TX_GLINT_NAIVE:""}:{},...s.seed==="attribute"?{TX_SEED_ATTR:""}:s.seed==="matrix"?{TX_SEED_MATRIX:""}:{}});let l=e.glint,c={txMapA:{value:e.A},txMapB:{value:e.B},txMapC:{value:e.C},txMapD:{value:e.D||e.C},txTile:{value:new Ka.Vector2(e.size[0],e.size[1])},txRes:{value:new Ka.Vector2(e.res[0],e.res[1])},txRepeat:{value:new Ka.Vector2(s.repeat[0],s.repeat[1])},txTriTile:{value:s.tile},txSharp:{value:s.sharpness},txDisp:{value:s.displacement*e.heightScale},txPomDepth:{value:s.pomScale*e.heightScale/e.size[0]},txNormalScale:{value:s.normalScale},txAo:{value:s.aoIntensity},txAoDirect:{value:s.aoDirect},txSpecColor:{value:new Ka.Color().fromArray(e.specularColor)},txGlintP:{value:new Ka.Vector4(l.facets,l.spread,l.tolerance,0)},txGlintK:{value:new Ka.Vector3(l.coverage,l.f0,s.glints)}},h=s.uvMetres?`(${s.uvMetres}) / txTile`:"uv * txRepeat";t.userData.txBase||(t.userData.txBase={onBeforeCompile:t.onBeforeCompile,key:t.customProgramCacheKey});let u=t.userData.txBase.onBeforeCompile,d=t.userData.txBase.key;return t.onBeforeCompile=(f,p)=>{u&&u.call(t,f,p),Object.assign(f.uniforms,c),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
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
${kc}`).replace("#include <begin_vertex>",`#include <begin_vertex>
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
${Hs}`).replace("#include <map_fragment>",`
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
#include <aomap_fragment>`);m=m.replace("#include <lights_fragment_begin>",Ka.ShaderChunk.lights_fragment_begin),m=m.replace(/(getDirectionalLightInfo\( directionalLight, directLight \);[\s\S]*?RE_Direct\([^;]*\);)/,`$1
		#ifdef TX_GLINTS
		txGlintAcc += directLight.color * txGlintK.z * txGlint(txMapC, txGuv, txGdx, txGdy, txRes, txGF, directLight.direction, geometryViewDir, txGlintP, txGlintK.x, txGlintK.y);
		#endif`),m=m.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directSpecular += txGlintAcc;`),f.fragmentShader=m},t.customProgramCacheKey=()=>`${d?d.call(t):""}|tx-${s.mapping}-${s.uvMetres||"uv"}`,t.needsUpdate=!0,t.userData.txUniforms=c,t}var Tb,qp=he(()=>{Lc();Tb=["A","B","C","size","res","heightScale","glint","specularColor"]});import*as $p from"./vendor/three-0.187.0/three.module.js";async function yl(t,{quality:e="high",names:a=null,progressive:o=!1,between:s=null}={}){let r=i=>!a||a.includes(i.name)||(i.variants||[]).some(l=>a.includes(l.name)),n=wl.filter(i=>r(i)&&!bl.has(i.name)&&!Dc.has(i.name));if(n.length){for(let i of n)Dc.add(i.name);try{let{stats:i}=await pp(t,n,{quality:e,progressive:o,between:s,onSet:l=>bl.set(l.name,l)});Ab=i}finally{for(let i of n)Dc.delete(i.name)}}return bl}var bl,Dc,Ab,iT,Sl,Lr=he(async()=>{mp();await Mc();Ec();Lc();qp();Rc();bl=new Map,Dc=new Set,Ab=null,iT=wl.flatMap(t=>[t.name,...(t.variants||[]).map(e=>e.name)]);Sl=t=>bl.get(t)||null});import*as $t from"./vendor/three-0.187.0/three.module.js";function El(t,e){let a=new $t.DataTexture(new Uint8Array(t),1,1,$t.RGBAFormat);return a.colorSpace=e?$t.SRGBColorSpace:$t.NoColorSpace,a.wrapS=a.wrapT=$t.RepeatWrapping,a.needsUpdate=!0,a}function _l(t){return`uniform float uTxOn;
`+t.map(e=>`uniform sampler2D ${e}A, ${e}B, ${e}C, ${e}D;
uniform vec2 ${e}Size, ${e}Res;
uniform float ${e}HScale;
uniform vec3 ${e}Mean, ${e}GlintK;
uniform vec4 ${e}GlintP;`).join(`
`)}function Kp(t){Hc?t():Pc.push(t)}function jp(){let t=Object.keys(Fr).map(Sl);if(t.some(e=>!e))return!1;for(Object.entries(Fr).forEach(([e,a],o)=>{let s=t[o];_t[`${a}A`].value=s.A,_t[`${a}B`].value=s.B,_t[`${a}Size`].value.set(s.size[0],s.size[1]),_t[`${a}HScale`].value=s.heightScale,_t[`${a}Mean`].value.copy(s.mean),s.C&&(_t[`${a}C`].value=s.C),_t[`${a}D`].value=s.D||_t[`${a}C`].value,s.res&&_t[`${a}Res`].value.set(s.res[0],s.res[1]),s.glint&&(_t[`${a}GlintP`].value.set(s.glint.facets,s.glint.spread,s.glint.tolerance,0),_t[`${a}GlintK`].value.set(s.glint.coverage,s.glint.f0,1))}),_t.uTxOn.value=1,Hc=!0;Pc.length;)Pc.shift()();return!0}function Tl(t){Hc||zc||jp()||++Fb<Db||(zc=!0,yl(t,{names:Object.keys(Fr)}).then(()=>{zc=!1,jp()}).catch(e=>{console.error("world texture bake failed",e)}))}var Fr,Mb,Cb,kb,Lb,_t,Pc,Hc,Fb,zc,Db,Dr=he(async()=>{await Lr();Fr={driftwood:"txWood","driftwood-damp":"txWoodDamp","driftwood-end":"txWoodEnd","redwood-root":"txRoot",post:"txPost",granite:"txGranite","granite-wet":"txGraniteWet",bluff:"txBluff",iceplant:"txIce"};Mb=El([255,255,255,255],!0),Cb=El([128,128,255,128],!1),kb=El([0,26,0,128],!1),Lb=El([255,128,0,0],!1),_t={uTxOn:{value:0}};for(let t of Object.values(Fr))_t[`${t}A`]={value:Mb},_t[`${t}B`]={value:Cb},_t[`${t}C`]={value:kb},_t[`${t}D`]={value:Lb},_t[`${t}Res`]={value:new $t.Vector2(1,1)},_t[`${t}GlintP`]={value:new $t.Vector4(1,.1,.1,0)},_t[`${t}GlintK`]={value:new $t.Vector3(0,.04,1)},_t[`${t}Size`]={value:new $t.Vector2(1,1)},_t[`${t}HScale`]={value:0},_t[`${t}Mean`]={value:new $t.Color(.5,.5,.5)};Pc=[],Hc=!1;Fb=0,zc=!1,Db=120});import*as Re from"./vendor/three-0.187.0/three.module.js";function Jp(){let t={type:Re.HalfFloatType,format:Re.RGBAFormat,colorSpace:Re.NoColorSpace,minFilter:Re.NearestFilter,magFilter:Re.NearestFilter,generateMipmaps:!1,depthBuffer:!1},e=new Re.WebGLRenderTarget(1,1,{...t,samples:4}),a=new Re.WebGLRenderTarget(1,1,t),o=new Re.WebGLRenderTarget(1,1,t),s={uGrassShadowPass:{value:new Re.Vector4},uGrassEye:{value:new Re.Vector3}},r=new Re.ShaderMaterial({name:"grass-shadow-blur",uniforms:{tSrc:{value:null},uStep:{value:new Re.Vector2},uMpp:{value:1},uPacked:{value:1}},vertexShader:`varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:Hb,depthTest:!1,depthWrite:!1}),n=new Jt(r),i=new Re.Scene;i.matrixWorldAutoUpdate=!1;let l=new Map,c=new Re.Vector2,h=new Re.Color,u=new Set;function d(v,y,b="grass-shadow"){return new Re.ShaderMaterial({name:b,uniforms:{...v,uGrassShadowPass:s.uGrassShadowPass,uTime:ae.uTime,uSunDir:ae.uSunDir,uHeightMap:ae.uHeightMap,uHeightBounds:ae.uHeightBounds},defines:{GRASS_SHADOW:""},vertexShader:y,fragmentShader:Yp,side:Re.DoubleSide,depthTest:!1,depthWrite:!1,blending:Re.CustomBlending,blendEquation:Re.AddEquation,blendSrc:Re.ZeroFactor,blendDst:Re.OneMinusSrcColorFactor,blendEquationAlpha:Re.MinEquation,blendSrcAlpha:Re.OneFactor,blendDstAlpha:Re.OneFactor})}function f(v,y,b,A,M){r.uniforms.tSrc.value=y.texture,r.uniforms.uStep.value.copy(A),r.uniforms.uPacked.value=M,v.setRenderTarget(b),n.render(v)}let p=new Map,m=(()=>{let v=ae.uHeightMap.value,y=ae.uHeightBounds.value;if(!v)return()=>0;let{data:b,width:A,height:M}=v.image,R=(_,C)=>Re.DataUtils.fromHalfFloat(b[Math.min(M-1,Math.max(0,C))*A+Math.min(A-1,Math.max(0,_))]);return(_,C)=>{let I=(_-y.x)/(y.z-y.x)*A-.5,z=(C-y.y)/(y.w-y.y)*M-.5,G=Math.floor(I),U=Math.floor(z),W=I-G,q=z-U;return(R(G,U)*(1-W)+R(G+1,U)*W)*(1-q)+(R(G,U+1)*(1-W)+R(G+1,U+1)*W)*q}}),x=new Re.Sphere;function w(v,{range:y=zb,maxAlong:b=40}={}){let A=m();v.updateMatrixWorld(!0);let M=v.geometry;if(v.isInstancedMesh){let C=new Float32Array(v.count),I=new Re.Matrix4,z=new Re.Vector3;for(let G=0;G<v.count;G++)v.getMatrixAt(G,I),z.setFromMatrixPosition(I).applyMatrix4(v.matrixWorld),C[G]=De(z.x,z.z)-A(z.x,z.z);M.setAttribute("aContactAnchor",new Re.InstancedBufferAttribute(C,1))}else{let C=M.attributes.position,I=new Float32Array(C.count),z=new Re.Vector3;for(let G=0;G<C.count;G++)z.fromBufferAttribute(C,G).applyMatrix4(v.matrixWorld),I[G]=De(z.x,z.z)-A(z.x,z.z);M.setAttribute("aContactAnchor",new Re.BufferAttribute(I,1))}let R=new Re.ShaderMaterial({name:"contact-shadow",uniforms:{uContact:{value:new Re.Vector4(y?y[0]:0,y?y[1]:0,b,0)},uGrassEye:s.uGrassEye,uSunDir:ae.uSunDir,uHeightMap:ae.uHeightMap,uHeightBounds:ae.uHeightBounds},vertexShader:Pb,fragmentShader:Yp,side:Re.DoubleSide,depthTest:!1,depthWrite:!1,blending:Re.CustomBlending,blendEquation:Re.AddEquation,blendSrc:Re.ZeroFactor,blendDst:Re.OneMinusSrcColorFactor,blendEquationAlpha:Re.MinEquation,blendSrcAlpha:Re.OneFactor,blendDstAlpha:Re.OneFactor}),_;v.isInstancedMesh?(_=new Re.InstancedMesh(M,R,v.count),_.instanceMatrix=v.instanceMatrix):_=new Re.Mesh(M,R),_.matrixAutoUpdate=!1,_.matrixWorld.copy(v.matrixWorld),_.frustumCulled=!1,_.name=`${v.name}-shadow`,i.add(_),y||(v.castShadow=!1),M.boundingSphere||M.computeBoundingSphere(),p.set(v,{proxy:_,range:y})}let g=new Re.Vector2;return{target:o,makeMaterial:d,addContact:w,range:Wc,render(v,y,b){v.getDrawingBufferSize(c);let A=Math.max(1,Math.ceil(c.x/2)),M=Math.max(1,Math.ceil(c.y/2));if(e.width!==A||e.height!==M)for(let G of[e,a,o])G.setSize(A,M);let R=2*Math.tan(y.fov*Math.PI/360)/M;s.uGrassShadowPass.value.x=R,s.uGrassEye.value.copy(y.position);for(let[G,U]of p){let W=G.visible&&(!G.parent||G.parent.visible);W&&U.range&&(x.copy(G.isInstancedMesh&&G.boundingSphere?G.boundingSphere:G.geometry.boundingSphere).applyMatrix4(G.matrixWorld),W=x.distanceToPoint(y.position)<U.range[1]),U.proxy.visible=W,G.isInstancedMesh&&(U.proxy.count=G.count)}r.uniforms.uMpp.value=R;let _=Math.max(.02,ae.uSunDir.value.y)/Math.max(.05,Math.hypot(ae.uSunDir.value.x,ae.uSunDir.value.z));Wa.uGrassShadowFar.value.x=1-.14*Math.min(1.5,Math.max(.25,.09/_));let C=new Set;for(let G of b){let U=l.get(G);U||(U=new Re.InstancedMesh(G.geometry,G.material.userData.shadow,G.count),U.instanceMatrix=G.instanceMatrix,U.matrixAutoUpdate=!1,U.boundingSphere=G.boundingSphere.clone(),U.boundingSphere.radius+=Rl,l.set(G,U),i.add(U)),U.count=G.count,C.add(G)}for(let G of u)C.has(G)||(i.remove(l.get(G)),l.delete(G));u=C;let I=v.getRenderTarget(),z=v.getClearAlpha();v.getClearColor(h),v.setRenderTarget(e),v.setClearColor(16777215,1),v.clear(!0,!1,!1),v.render(i,y),f(v,e,a,g.set(1/A,0),1),f(v,a,o,g.set(0,1/M),0),v.setRenderTarget(I),v.setClearColor(h,z),Wa.uGrassShadowMap.value=o.texture,Wa.uGrassShadowView.value.set(1/c.x,1/c.y,1,4)},enable(v){Wa.uGrassShadowView.value.z=v?1:0}}}var Wc,zn,Rl,Dn,Nc,Xp,Al,zb,Wa,us,Qp,Zp,Pb,Yp,Hb,zr=he(()=>{lo();Lt();Ls();Rt();Wc=[26,38],zn=2e3,Rl=16,Dn=256,Nc=6,Xp=[40,52],Al=`gPCSSWeight = smoothstep(${Xp[0].toFixed(1)}, ${Xp[1].toFixed(1)}, vViewPosition.z);`,zb=[44,56],Wa={uGrassShadowMap:{value:null},uGrassShadowView:{value:new Re.Vector4(1,1,0,4)},uGrassShadowFar:{value:new Re.Vector4(1,Wc[0]-4,Wc[1],0)}};{let t=new Re.DataTexture(new Uint8Array([255,255,255,255]),1,1);t.needsUpdate=!0,Wa.uGrassShadowMap.value=t}us=`
#ifndef BEACH_GRASS_SHADOW_READ
#define BEACH_GRASS_SHADOW_READ
uniform sampler2D uGrassShadowMap;
uniform vec4 uGrassShadowView;
uniform vec4 uGrassShadowFar;
// Sun transmittance through the grass shadows at this pixel, for a surface
// at view depth 'depth' (m) under a grass canopy of the given amount (0..1).
// Bilinear over the half-resolution target, each texel counted only where
// its nearest shadow lies on this surface; easing to the canopy's mean
// shading where the casters end.
float grassShadowAt(float depth, float canopy) {
  if (uGrassShadowView.z < 0.5) return 1.0;
  vec2 size = vec2(textureSize(uGrassShadowMap, 0));
  vec2 p = gl_FragCoord.xy * uGrassShadowView.xy * size - 0.5;
  vec2 f = fract(p), b = floor(p) + 0.5;
  // (Loose enough for the blur, which spreads a shadow's depth a few pixels
  // over ground whose depth changes fast at a grazing view.)
  float tolF = 0.2 + 0.02 * depth, tolB = 0.4 + 0.04 * depth;
  float sum = 0.0;
  for (int k = 0; k < int(uGrassShadowView.w); k++) {
    vec2 o = vec2(float(k & 1), float(k >> 1));
    vec4 s = texture(uGrassShadowMap, (b + o) / size);
    float w = mix(1.0 - f.x, f.x, o.x) * mix(1.0 - f.y, f.y, o.y);
    float sd = s.a * ${zn.toFixed(1)};
    float off = s.a < 0.999 ? max(smoothstep(tolF, 2.0 * tolF, sd - depth), smoothstep(tolB, 2.0 * tolB, depth - sd)) : 1.0;
    sum += w * mix(s.r, 1.0, off);
  }
  // Beyond the blades' casting range, a grass canopy takes their mean shade.
  float far = mix(1.0, uGrassShadowFar.x, canopy * smoothstep(uGrassShadowFar.y, uGrassShadowFar.z, depth));
  return max(sum, 0.15) * far;
}
#endif
`,Qp=Da,Zp=`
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
  float along = clamp(above / max(rate, 0.01), 0.0, ${Rl.toFixed(1)});
  float dh = g0.y - terrainHeightAt(g0.xz);
  for (int i = 0; i < 2; i++) {
    vec2 q = P.xz - L.xz * along;
    float f = P.y - L.y * along - terrainHeightAt(q) - dh;
    vec2 e = vec2(0.5, 0.0);
    vec2 grad = vec2(terrainHeightAt(q + e.xy) - terrainHeightAt(q - e.xy), terrainHeightAt(q + e.yx) - terrainHeightAt(q - e.yx));
    float df = -L.y + dot(grad, L.xz);
    along = clamp(along - f / min(df, -0.01), 0.0, ${Rl.toFixed(1)});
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
  vShadowOp = coverage * fade * lodW * (1.0 - smoothstep(uGrassCast.x, uGrassCast.y, dist)) * (1.0 - smoothstep(11.0, ${Rl.toFixed(1)}, along));
  vShadowDepth = depth;
  vShadowAlong = along;
  gl_Position = projectionMatrix * viewMatrix * vec4(Pg, 1.0);
}
`,Pb=`
uniform vec3 uSunDir;
uniform vec3 uGrassEye;
uniform vec4 uContact;           // fade start, end (m from the camera; 0: never), longest shadow (m)
attribute float aContactAnchor;  // exact ground height minus the heightmap's, where it stands
varying float vShadowOp;
varying float vShadowDepth;
varying float vShadowAlong;
${Da}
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
`,Yp=`
varying float vShadowOp;
varying float vShadowDepth;
varying float vShadowAlong;
void main() {
  // A faded-out shadow leaves no depth either.
  if (vShadowOp < 0.004) discard;
  float op = min(vShadowOp, 1.0);
  gl_FragColor = vec4(op, op * vShadowAlong / ${Dn.toFixed(1)}, 1.0, clamp(vShadowDepth / ${zn.toFixed(1)}, 0.0, 0.998));
}
`,Hb=`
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
    depth = cov > 0.02 ? (s.a - (1.0 - cov)) / cov * ${zn.toFixed(1)} : 0.0;
    return cov > 0.02;
  }
  depth = s.a * ${zn.toFixed(1)};
  return s.a < 0.999;
}
float along(vec4 s) {
  // (A faint shadow's ratio is ill-conditioned: ease it to a typical 3 m.)
  float d = 1.0 - s.r;
  float a = uPacked > 0.5 ? (1.0 - s.g) / max(d, 1e-3) * ${Dn.toFixed(1)} : s.g * ${Dn.toFixed(1)};
  return mix(3.0, clamp(a, 0.0, ${Dn.toFixed(1)}), smoothstep(0.02, 0.1, d));
}
void main() {
  vec4 c = texture(tSrc, vUv);
  float cDepth;
  bool cIn = shadowDepth(c, cDepth);
  float dark = 0.0, wSum = 0.0, sAlong = 0.0, sDepth = 0.0;
  for (int i = -${Nc}; i <= ${Nc}; i++) {
    vec4 s = texture(tSrc, vUv + uStep * float(i));
    float d = 1.0 - s.r, depth;
    if (!shadowDepth(s, depth) || d <= 0.0) continue;
    // Not across a depth step (blade against hill), but along the ground,
    // whose depth changes fast from pixel to pixel at a grazing view.
    if (cIn && abs(depth - cDepth) > 0.5 + 0.12 * cDepth) continue;
    // The penumbra of the sun's disc, 0.93 cm wide per metre of d (a
    // Gaussian of a quarter of that, plus a touch), in texels.
    float a = along(s);
    float sigma = clamp((0.0023 * a + 0.002) / (depth * uMpp), 0.35, ${(Nc/2).toFixed(1)});
    float x = float(i);
    float g = exp(-x * x / (2.0 * sigma * sigma)) / max(1.0, 2.5066 * sigma);
    dark += d * g;
    sAlong += d * g * a; sDepth += d * g * depth; wSum += d * g;
  }
  // Distance down the ray and depth: the means of what spread here.
  gl_FragColor = wSum > 1e-4 ? vec4(1.0 - min(dark, 0.95), sAlong / wSum / ${Dn.toFixed(1)}, 0.0, min(sDepth / wSum / ${zn.toFixed(1)}, 0.998)) : vec4(1.0);
}
`});function Nb(t,e){let a=We(t*.9+5.3,e*.9+5.3),o=We(t*.9+1.7,e*.9+1.7);return Yt(t+.8*(a-.5),e+.8*(o-.5),3)}function Bb(t,e,a){if(a.headland>.2||a.rock>.05||a.canyon>.55)return[0,0];let o=a.n-a.crestN,s=Ob(e,o);if(s<=0)return[1,0];let r=s*Wb(t,e);return[1-r,r]}function Gb(t,e,a,o,s){let r=1/Math.sqrt(1+o*o+s*s);if(r<.74)return null;let n=Math.abs(a.roadDist),i=1-ga(5,6.5,n)*(1-ga(16,24,n))*ga(.95,.8,r);if(i<.05)return null;let l=Pn(s*1.5),c=Pn((-s*.7+o*.5)*1.5),h=Pn(.08+.6*(Yt(t/380,e/380,3)-.5)*2+.18*c-.3*l-.5*a.canyon),u=Yt(t/41,e/41,3),d=ga(.45,.8,h),f=We(t/60,e/60),p=.98+.12*(We(t/9,e/9)-.5),m=C=>{let I=bo.GRASS_G1[C]+(bo.GRASS_G2[C]-bo.GRASS_G1[C])*u,z=bo.GRASS_GOLD[C]+(bo.GRASS_TAN[C]-bo.GRASS_GOLD[C])*f;return(I+(z-I)*d)*p},x=1-ga(60,260,a.y),w=.55*Yt(t/45+5,e/45+5,4)+.5*a.canyon+.22*l-.18*c+.12*x+.25*(Yt(t/11+3,e/11+3,2)-.5)*x+Oc*ga(8,30,a.roadDist),g=ga(.5,.6,w);i*=1-.75*g;let v=m("r"),y=m("g"),b=m("b");v+=(bo.SCRUB.r*.9-v)*g*.6,y+=(bo.SCRUB.g*.9-y)*g*.6,b+=(bo.SCRUB.b*.9-b)*g*.6;let A=a.n-a.crestN,M=a.roadDist<-6?ga(2,6,A):0,R=Pn(1.6*a.canyon+.7*M+.2*l-.25*c+.35*(Yt(t/25+9,e/25,2)-.5)),_=1-ga(1,18,A);return{weight:i,dryness:h,moisture:R,exposure:_,scrub:g,r:v,g:y,b}}var bo,Oc,Pn,ga,Wb,Ob,em,Ml,Bc=he(()=>{Qt();Rt();ea();bo={};for(let t of["GRASS_G1","GRASS_G2","GRASS_GOLD","GRASS_TAN","SCRUB"])bo[t]=_r(t);Oc=.3,Pn=t=>t<0?0:t>1?1:t,ga=(t,e,a)=>{let o=Pn((a-t)/(e-t));return o*o*(3-2*o)};Wb=(t,e)=>ga(.38,.52,Nb(t/5+2,e/5+2)),Ob=(t,e)=>1-ga(1,6+4*We(t/12,2),e);em=["y","nCrest","road","cover","ice","weight","dryness","moisture","exposure","scrub","r","g","b","straw","hx","hz"],Ml=class{constructor(e,a,o,s){this.x0=e,this.z0=a,this.n=s,this.res=o/s;let r=s+1,n=r*r;for(let l of em)this[l]=new Float32Array(n);let i={};for(let l=0;l<r;l++)for(let c=0;c<r;c++){let h=e+c*this.res,u=a+l*this.res,d=l*r+c;Nt(h,u,i),this.y[d]=i.y,this.nCrest[d]=i.n-i.crestN,this.road[d]=i.roadDist,[this.cover[d],this.ice[d]]=Bb(h,u,i),this.straw[d]=Yt(h/14+4,u/14,2)}for(let l=0;l<r;l++)for(let c=0;c<r;c++){let h=l*r+c,u=Math.max(0,c-1),d=Math.min(s,c+1),f=Math.max(0,l-1),p=Math.min(s,l+1),m=(this.y[l*r+d]-this.y[l*r+u])/((d-u)*this.res),x=(this.y[p*r+c]-this.y[f*r+c])/((p-f)*this.res);this.hx[h]=m,this.hz[h]=x;let w=e+c*this.res,g=a+l*this.res;Nt(w,g,i);let v=Gb(w,g,i,m,x);v&&(this.weight[h]=v.weight,this.dryness[h]=v.dryness,this.moisture[h]=v.moisture,this.exposure[h]=v.exposure,this.scrub[h]=v.scrub,this.r[h]=v.r,this.g[h]=v.g,this.b[h]=v.b)}}sample(e,a,o){let s=this.n+1,r=Math.min(this.n-1e-6,Math.max(0,(e-this.x0)/this.res)),n=Math.min(this.n-1e-6,Math.max(0,(a-this.z0)/this.res)),i=r|0,l=n|0,c=r-i,h=n-l,u=l*s+i,d=(1-c)*(1-h),f=c*(1-h),p=(1-c)*h,m=c*h;for(let x of em){let w=this[x];o[x]=w[u]*d+w[u+1]*f+w[u+s]*p+w[u+s+1]*m}return o}}});import*as am from"./vendor/three-0.187.0/three.module.js";function om(){let t=new am.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});return t.name="terrain",t.userData.debug={value:0},t.onBeforeCompile=e=>{Object.assign(e.uniforms,Pt,za(),An,ht,Ps,_t,Wa,{uTime:ae.uTime,uTerrainDebug:t.userData.debug}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${Ib}`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${Ub}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${Vb}`).replace("#include <color_fragment>",`#include <color_fragment>
terrainSurface();
diffuseColor.rgb = gAlbedo;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gRough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(gNrmW, 0.0)).xyz);").replace("#include <lights_fragment_begin>",`${Al}
${Ha("gSunVis","gDirN")}`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
${t.userData.debug.value?qb:""}`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
${al("gF0")}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
${ol("gMirrorW","vWPos","gNrmW")}`).replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= gSkyVis;
reflectedLight.indirectSpecular *= mix(gSkyVis, 1.0, gMirrorW);`).replace("#include <opaque_fragment>",sl),Ea(e)},t.customProgramCacheKey=()=>`beach-terrain-v7${t.userData.debug.value?"-debug":""}`,t}var tm,Ib,Ub,Vb,qb,sm=he(async()=>{Lt();xo();Po();Wo();ea();Rt();Xi();Qi();No();rl();cs();nl();kr();await Lr();await Dr();zr();Bc();tm={tone:.82,shade:.8},Ib=`
attribute vec4 aGeo0;
attribute vec4 aGeo1;
attribute float aShoreT;
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vGeo0;
varying vec4 vGeo1;
varying float vShoreT;
`,Ub=`
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vWNrm = normalize(mat3(modelMatrix) * objectNormal);
vGeo0 = aGeo0;
vGeo1 = aGeo1;
vShoreT = aShoreT;
`,Vb=`
${vt}
uniform int uTerrainDebug;
${Tr}
${Yi}
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vGeo0;
varying vec4 vGeo1;
varying float vShoreT;
${Dt}
${Pa}
${us}
${Hs}
${gl}
${_l(["txGranite","txGraniteWet","txBluff","txIce"])}
${Tn}
${Ds}
${zs}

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
  float wSmooth = smoothstep(2.5, 6.0, 0.02 * length(P.xz - vec2(${je.x.toFixed(2)}, ${je.z.toFixed(2)})));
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
      + ${Oc.toFixed(2)} * smoothstep(8.0, 30.0, roadD);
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
    aggC = mix(aggC, vec3(dot(aggC, vec3(0.3, 0.55, 0.15))), 0.15) * ${tm.tone.toFixed(3)} * mix(0.55, 1.25, crown);
    scrubC = mix(scrubC, aggC, mounds);
    landCanopy *= 1.0 - 0.8 * mounds;
    scrubShade = mix(1.0, mix(0.55, 1.0, crown) * ${tm.shade.toFixed(3)}, mounds);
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
`,qb=`
if (uTerrainDebug == 1) gl_FragColor = vec4(vec3(gSunVis), 1.0);
if (uTerrainDebug == 2) gl_FragColor = vec4(vec3(gSkyVis), 1.0);
if (uTerrainDebug == 3) gl_FragColor = vec4(gAlbedo, 1.0);
if (uTerrainDebug == 4) gl_FragColor = vec4(gNrmW * 0.5 + 0.5, 1.0);
if (uTerrainDebug == 5) gl_FragColor = vec4(reflectedLight.directDiffuse / max(diffuseColor.rgb, vec3(0.02)), 1.0);
if (uTerrainDebug == 6) gl_FragColor = vec4(reflectedLight.indirectDiffuse / max(diffuseColor.rgb, vec3(0.02)), 1.0);
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
if (uTerrainDebug == 7) gl_FragColor = vec4(vec3(getShadow(directionalShadowMap[0], directionalLightShadows[0].shadowMapSize, directionalLightShadows[0].shadowIntensity, directionalLightShadows[0].shadowBias, directionalLightShadows[0].shadowRadius, vDirectionalShadowCoord[0])), 1.0);
#endif
`});import*as Ns from"./vendor/three-0.187.0/three.module.js";function Pr(t,e){let a=t.attributes.position.count,o=new Float32Array(a*3);for(let s=0;s<a;s++)o[s*3]=e.r,o[s*3+1]=e.g,o[s*3+2]=e.b;return t.setAttribute("color",new Ns.BufferAttribute(o,3)),t}function Gc(t){let e=0,a=0;for(let c of t)e+=c.attributes.position.count,a+=c.index?c.index.count:c.attributes.position.count;let o=new Float32Array(e*3),s=new Float32Array(e*3),r=new Uint32Array(a),n=0,i=0;for(let c of t){let h=c.attributes.position,u=c.attributes.color;for(let d=0;d<h.count;d++)o[(n+d)*3]=h.getX(d),o[(n+d)*3+1]=h.getY(d),o[(n+d)*3+2]=h.getZ(d),s[(n+d)*3]=u.getX(d),s[(n+d)*3+1]=u.getY(d),s[(n+d)*3+2]=u.getZ(d);if(c.index)for(let d=0;d<c.index.count;d++)r[i++]=n+c.index.getX(d);else for(let d=0;d<h.count;d++)r[i++]=n+d;n+=h.count}let l=new Ns.BufferGeometry;return l.setAttribute("position",new Ns.BufferAttribute(o,3)),l.setAttribute("color",new Ns.BufferAttribute(s,3)),l.setIndex(new Ns.BufferAttribute(r,1)),l}var Ic=he(()=>{});import*as At from"./vendor/three-0.187.0/three.module.js";function Uc(t,e,a,o,s,r,n,i,l){let c=new At.IcosahedronGeometry(1,2),h=c.attributes.position;for(let u=0;u<h.count;u++){let d=h.getX(u),f=h.getY(u),p=h.getZ(u),m=.8+.4*We(d*2.3+i,p*2.3+f*1.7);h.setXYZ(u,e+d*s*m,a+f*r*m,o+p*n*m)}return Pr(c,l)}function Cl(t,e,a,o,s,r,n,i,l){let c=Math.hypot(o-t,s-e,r-a),h=new At.CylinderGeometry(i,n,c,7,1,!0);h.translate(0,c/2,0);let u=new At.Vector3(o-t,s-e,r-a).normalize();return h.applyQuaternion(new At.Quaternion().setFromUnitVectors(new At.Vector3(0,1,0),u)),h.translate(t,e,a),Pr(h,l)}function $b(t){let e=Ge(t*17+3),a=new At.Color("#4A3C30"),o=[],s=.25+.2*e(),r=2+Math.floor(e()*2),n=[];for(let c=0;c<r;c++){let h=e()*nm,u=4+2.5*e(),d=Math.cos(h)*1.5+s*u+1.5,f=Math.sin(h)*2.5;o.push(Cl(0,-.5,0,d*.5,u*.6,f*.5,.45,.3,a)),o.push(Cl(d*.5,u*.6,f*.5,d,u,f,.3,.15,a)),n.push([d,u,f])}let i=9+Math.floor(e()*5);for(let c=0;c<i;c++){let[h,u,d]=n[c%n.length],f=e(),p=h+(f-.35)*7,m=d+(e()-.5)*7,x=u+.5+2.2*e()-.08*Math.abs(m-d)*2+.25*(p-h),w=.75+.35*e(),g=new At.Color("#2F3E2A").multiplyScalar(w);o.push(Uc(e,p,x,m,2.2+1.6*e(),.9+.7*e(),2+1.5*e(),t+c,g))}let l=Gc(o);return l.computeVertexNormals(),l}function jb(t){let e=Ge(t*29+11),a=[],o=new At.Color("#3E3228");if(t%2===0){let r=22+12*e();a.push(Cl(0,-1,0,0,r,0,.9,.2,o));for(let n=0;n<7;n++){let i=r*(.3+.1*n),l=(1-i/r)*4.5+.8;a.push(Uc(e,e()-.5,i,e()-.5,l,r*.09,l,t+n,new At.Color("#26331F").multiplyScalar(.8+.3*e())))}}else{a.push(Cl(0,-1,0,.5,4,0,.6,.35,o));for(let r=0;r<6;r++)a.push(Uc(e,(e()-.5)*7,6+3*e(),(e()-.5)*7,3+2*e(),2.2+e(),3+2*e(),t+r,new At.Color("#34422A").multiplyScalar(.75+.35*e())))}let s=Gc(a);return s.computeVertexNormals(),s}function rm(t,e,a,o,s){let r=[],n=new At.Matrix4,i=new At.Quaternion,l=new At.Vector3,c=new At.Vector3,h=t.map(()=>[]);return a.forEach((u,d)=>h[d%t.length].push(u)),t.forEach((u,d)=>{let f=h[d];if(!f.length)return;let p=new At.InstancedMesh(u,e,f.length);f.forEach((m,x)=>{i.setFromAxisAngle(new At.Vector3(0,1,0),m.yaw??s()*nm),l.setScalar(m.scale),c.set(m.x,m.y,m.z),n.compose(c,i,l),p.setMatrixAt(x,n)}),p.name=o,p.castShadow=!0,p.receiveShadow=!0,p.computeBoundingSphere(),r.push(p)}),r}function im({seed:t=3}={}){let e=Ge(t),a=new At.Group;a.name="trees";let o={},s=[],r=[[-1180,60,9],[-1020,90,7],[-870,40,5],[-1300,120,6],[-200,50,4],[-120,70,3]];for(let[l,c,h]of r)for(let u=0;u<h;u++){let d=l+(e()-.5)*70,f=c+(e()-.5)*40,p=100;for(let m=0;m<4;m++)Nt(p,d,o),p+=f-o.roadDist;Nt(p,d,o),!(o.headland>.3||Math.abs(o.roadDist)<9)&&s.push({x:p,y:o.y,z:d,scale:.8+.5*e(),yaw:(e()-.5)*.5})}let n=Rn({name:"cypress",roughness:.9});a.add(...rm([0,1,2].map($b),n,s,"cypress",e));let i=[];for(let l=0;l<6e4&&i.length<900;l++){let c=60+e()*2600,h=-2200+e()*3600;if(Nt(c,h,o),o.canyon<.6||o.roadDist<25||o.y<15||o.y>520||o.headland>.2||e()>(o.canyon-.55)*2.5)continue;let u=o.y,d=0;for(let[f,p]of[[70,0],[-70,0],[0,70],[0,-70]])d+=Nt(c+f,h+p,{}).y;d/4-u<6||i.push({x:c,y:u,z:h,scale:.7+.6*e()})}return a.add(...rm([0,1,2,3].map(jb),n,i,"canyon-trees",e)),a.userData.counts={cypress:s.length,canyon:i.length},a}var nm,lm=he(()=>{Qt();Rt();Ic();Wo();nm=Math.PI*2});import*as Tt from"./vendor/three-0.187.0/three.module.js";function Kb(){let t=Rn({name:"post",roughness:.9});return t.color.set("#8E877C"),Kp(()=>{Fc(t,Sl("post"),{uvMetres:"vec2(uv.y * 1.1, uv.x * 0.16)",seed:"matrix",rotation:1}),t.color.set(16777215)}),t}function Xb(t){let e=Ge(t*13+1),a=new Tt.BoxGeometry(.15,1.1,.15,1,10,1).translate(0,.45,0),o=a.attributes.position,s=1,r=[(e()-.5)*.12,(e()-.5)*.12];for(let n=0;n<o.count;n++){let i=o.getX(n),l=o.getY(n),c=o.getZ(n),h=(l+.1)*.04;i+=.006*Math.sin(l*5+1.3),c+=.006*Math.cos(l*4),[i,c]=[i*Math.cos(h)-c*Math.sin(h),i*Math.sin(h)+c*Math.cos(h)],l>s-1e-4&&(l+=r[0]*i/.075*.25+r[1]*c/.075*.25+.008*Math.sin(i*70+c*40)),o.setXYZ(n,i,l,c)}return Pr(a,new Tt.Color(1,1,1)),a.computeVertexNormals(),a}function Yb(t,e,a){let o=100;for(let s=0;s<5;s++)Nt(o,t,a),o+=e-a.roadDist;return o}function cm({seed:t=5}={}){let e=Ge(t),a={},o=new Tt.Group;o.name="roadside";let s=[];for(let u=380;u<1010;u+=2.6)s.push([u,-5.4]);for(let u=-48;u<44;u+=2.2)s.push([u,-10.5]);let r=new Tt.InstancedMesh(Xb(t),Kb(),s.length),n=new Tt.Matrix4,i=new Tt.Quaternion,l=new Tt.Vector3(1,1,1),c=new Tt.Vector3,h=[];if(s.forEach(([u,d],f)=>{let p=Yb(u,d,a),m=De(p,u);i.setFromAxisAngle(new Tt.Vector3(0,1,0),(e()-.5)*.3),l.set(1,.85+.3*e(),1),c.set(p,m,u),n.compose(c,i,l),r.setMatrixAt(f,n),u>590&&d===-5.4&&h.push(new Tt.Vector3(p+.12,m+.72,u))}),r.name="road-posts",r.castShadow=r.receiveShadow=!0,r.computeBoundingSphere(),o.add(r),h.length>1){let u=[],d=[],f=[[0,.17],[.05,.11],[0,.05],[.05,-.01],[0,-.07]];for(let g of h)for(let[v,y]of f)u.push(g.x-v,g.y+y,g.z);let p=f.length;for(let g=0;g<h.length-1;g++)for(let v=0;v<p-1;v++){let y=g*p+v,b=y+1,A=y+p,M=A+1;d.push(y,b,A,b,M,A)}let m=new Tt.BufferGeometry;m.setAttribute("position",new Tt.Float32BufferAttribute(u,3)),m.setIndex(d),Pr(m,new Tt.Color("#A4A6A2")),m.computeVertexNormals();let x=Rn({name:"guardrail",roughness:.45,side:Tt.DoubleSide}),w=new Tt.Mesh(m,x);w.name="guardrail",w.castShadow=w.receiveShadow=!0,o.add(w)}return o}var hm=he(async()=>{Qt();Rt();Ic();Wo();await Lr();await Dr()});import*as Wt from"./vendor/three-0.187.0/three.module.js";function Jb(t){let e=Ge(t),a=new Oo;for(let o=0;o<6;o++){let[s,r,n]=Ya(e,.12);a.strip({rx:s,rz:r,len:.14+.14*e(),a0:.2+.5*e(),bend:.4*e(),az:n+(e()-.5),w:.012,segs:2,part:ca.CARPET,rand:e()})}return a.geometry()}function dm(t,{stalks:e,segs:a,heads:o,widthMul:s}){let r=Ge(t),n=new Oo;for(let i=0;i<e;i++){let[l,c]=Ya(r,.14),h=r()<.28,u=.4+.4*r(),d=r()*Xa,f=r(),p=h?.8+.6*r():.05+.3*r(),m=n.strip({rx:l,rz:c,len:u,a0:p,bend:.15+.45*r(),az:d,w:.0013*s,segs:a,part:ca.STRAW,rand:f,profile:"stem"});if(o&&r()<.6){let x=r()<.55,w=x?3+Math.floor(r()*3):2+Math.floor(r()*3);for(let g=0;g<w;g++){let v=x?r()*Xa:d+(r()-.5)*1.2;n.strip({rx:l,rz:c,y0:Math.max(.02,m[1]-.02*g),len:x?.02+.012*r():.03+.02*r(),a0:x?2.3+.5*r():1.6+.6*r(),bend:.2,az:v,w:x?.0028:.002,segs:2,profile:"spindle",part:ca.HEAD,rand:r(),t0:.95,t1:1});let y=6,b=n.pos,A=b.length;for(let M=A-y*3;M<A;M+=3)b[M]+=m[0]-l,b[M+2]+=m[2]-c}}}for(let i=0;i<Math.ceil(e/2);i++){let[l,c,h]=Ya(r,.12);n.strip({rx:l,rz:c,len:.1+.12*r(),a0:.6+.5*r(),bend:.6,az:h,w:.002*s,segs:Math.max(1,a-2),part:ca.STRAW,rand:r(),fold:s>1?0:.8})}return n.geometry()}function fm(t,{leaves:e,skirt:a,panicles:o,segs:s,widthMul:r}){let n=Ge(t),i=new Oo;for(let l=0;l<e;l++){let[c,h,u]=Ya(n,.2);i.strip({rx:c,rz:h,len:.55+.45*n(),a0:.15+.45*n(),bend:.8+.9*n(),az:u+(n()-.5)*.8,w:(.005+.002*n())*r,segs:s,part:ca.REED,rand:n(),fold:r>1?0:.9})}for(let l=0;l<a;l++){let[c,h,u]=Ya(n,.24);i.strip({rx:c,rz:h,len:.4+.3*n(),a0:1+.45*n(),bend:.4,az:u,w:.005*r,segs:Math.max(1,s-1),part:ca.REED_DEAD,rand:n(),fold:r>1?0:.6})}for(let l=0;l<o;l++){let[c,h]=Ya(n,.12);i.strip({rx:c,rz:h,len:.95+.4*n(),a0:.05+.2*n(),bend:.15+.3*n(),az:n()*Xa,w:.0018*r,segs:s,part:ca.PANICLE,rand:n(),profile:"panicle"})}return i.geometry()}function e3(t){let e=Ge(t),a=new Oo;for(let o=0;o<14;o++){let[s,r,n]=Ya(e,.07);a.strip({rx:s,rz:r,len:.18+.15*e(),a0:.2+.5*e(),bend:.6+.5*e(),az:n,w:.0016,segs:3,part:ca.NEEDLE,rand:e(),fold:1.2})}for(let o=0;o<4;o++){let[s,r]=Ya(e,.05),n=e()*Xa,i=a.strip({rx:s,rz:r,len:.32+.16*e(),a0:.1+.25*e(),bend:.3+.3*e(),az:n,w:.0011,segs:3,part:ca.NEEDLE,rand:e(),profile:"stem"});for(let l=0;l<4;l++){a.strip({rx:s,rz:r,y0:i[1],len:.08+.05*e(),a0:.9+.8*e(),bend:.8,az:n+(e()-.5)*2,w:8e-4,segs:2,part:ca.AWN,rand:e(),profile:"stem",t0:.9,t1:1});let c=a.pos,h=c.length;for(let u=h-18;u<h;u+=3)c[u]+=i[0]-s,c[u+2]+=i[2]-r}}return a.geometry()}function t3(t){let e=Ge(t),a=new Oo;for(let o=0;o<22;o++){let[s,r,n]=Ya(e,.08);a.strip({rx:s,rz:r,len:.08+.12*e(),a0:.1+.6*e(),bend:.3+.5*e(),az:n,w:.0013,segs:2,part:ca.FESCUE,rand:e()})}return a.geometry()}function a3(t){let e=Ge(t),a=new Oo;for(let o=0;o<16;o++){let[s,r,n]=Ya(e,.13);a.strip({rx:s,rz:r,len:.05+.04*e(),a0:.9+.5*e(),bend:-.5-.4*e(),az:n+(e()-.5)*1.5,w:.0045,segs:2,part:ca.ICE,rand:e(),profile:"stem",fold:1.6})}return a.geometry()}function pm(t,{seg:e,rings:a,cards:o=0}){let s=Ge(t),r=Array.from({length:7},()=>{let M=s()*Xa,R=.15+s()*1.1;return[Math.cos(M)*Math.cos(R),Math.sin(R),Math.sin(M)*Math.cos(R),.1+.14*s()]}),n=(M,R,_)=>{let C=1+.2*(Ma(M*3.5+5,R*3.5,_*3.5)-.5)+.1*(Ma(M*8+9,R*8,_*8)-.5);for(let[I,z,G,U]of r)C+=U*Math.exp(-((M-I)**2+(R-z)**2+(_-G)**2)*5);return C},i=[],l=[],c=[],h=[],u=[],d=[],f=(M,R,_,C,I=0,z=0,G=0)=>{i.push(M,R,_),l.push(C,ca.SCRUB,s(),0),c.push(0,0),h.push(0,0,-1),u.push(I,z,G)},p=.78;for(let M=0;M<e;M++){let R=M/e*Xa;f(Math.cos(R)*1.04,-.12,Math.sin(R)*1.04,0)}for(let M=0;M<a;M++){let R=M/a*Math.PI*.5;for(let _=0;_<e;_++){let C=(_+.5*M)/e*Xa,I=Math.cos(R)*Math.cos(C),z=Math.sin(R),G=Math.cos(R)*Math.sin(C),U=n(I,z,G);f(I*U,z*U*p,G*U,Math.max(0,z*U*p))}}{let M=n(0,1,0);f(0,M*p,0,M*p)}let m=a+1;for(let M=0;M<m-1;M++)for(let R=0;R<e;R++){let _=M*e+R,C=M*e+(R+1)%e,I=_+e,z=C+e;d.push(_,I,C,C,I,z)}let x=m*e,w=(m-1)*e;for(let M=0;M<e;M++)d.push(w+M,x,w+(M+1)%e);let g=i.length/3,v=[];for(let M=0;M<o;M++){let R=s()*Xa,_=Math.sqrt(s())*.97+.03,C=Math.sqrt(1-_*_),I=C*Math.cos(R),z=C*Math.sin(R),G=n(I,_,z)*(.93+.05*s()),U=I*G,W=_*G*p,q=z*G,Y=new Wt.Vector3(I,_/p,z).normalize(),j=new Wt.Vector3(-z,0,I).normalize();j.lengthSq()<.5&&j.set(1,0,0);let V=new Wt.Vector3().crossVectors(Y,j),ee=s()*Xa,N=j.clone().multiplyScalar(Math.cos(ee)).addScaledVector(V,Math.sin(ee)).clone().multiplyScalar(.4+.6*s()).addScaledVector(Y,.25+.6*s()).add(new Wt.Vector3(s()-.5,s()-.5,s()-.5).multiplyScalar(.5)).normalize(),F=new Wt.Vector3().crossVectors(N,Y);F.lengthSq()<1e-4&&F.copy(j),F.normalize().applyAxisAngle(N,(s()-.5)*1.2);let L=.28+.16*s(),B=L,T=i.length/3,P=Math.max(0,W);for(let[E,S]of[[0,0],[1,0],[0,1],[1,1]]){let k=new Wt.Vector3(U,W,q).addScaledVector(N,(S-.15)*L).addScaledVector(F,(E-.5)*B);f(k.x,k.y,k.z,P+S*L*N.y,E,S,1),v.push(Y)}d.push(T,T+1,T+2,T+1,T+3,T+2)}let y=0;for(let M=0;M<l.length;M+=4)y=Math.max(y,l[M]);for(let M=0;M<l.length;M+=4)l[M]=Math.min(1,l[M]/y);let b=new Wt.BufferGeometry;b.setAttribute("position",new Wt.Float32BufferAttribute(i,3)),b.setAttribute("aBlade",new Wt.Float32BufferAttribute(l,4)),b.setAttribute("aRoot",new Wt.Float32BufferAttribute(c,2)),b.setAttribute("aSide",new Wt.Float32BufferAttribute(h,3)),b.setAttribute("aCard",new Wt.Float32BufferAttribute(u,3)),b.setIndex(d),b.computeVertexNormals();let A=b.attributes.normal.array;return v.forEach((M,R)=>{let _=(g+R)*3;A[_]=M.x,A[_+1]=M.y,A[_+2]=M.z}),b}function o3(t){let e=Ge(t),a=new Oo;for(let s=0;s<46;s++){let[r,n,i]=Ya(e,.3);a.strip({rx:r,rz:n,len:.9+.6*e(),a0:.25+.5*e(),bend:1.2+.9*e(),az:i+(e()-.5)*.6,w:.006,segs:4,part:ca.REED,rand:e(),fold:.7})}let o=6+Math.floor(e()*4);for(let s=0;s<o;s++){let[r,n]=Ya(e,.15),i=e()*Xa,l=a.strip({rx:r,rz:n,len:1.9+.8*e(),a0:.03+.12*e(),bend:.08+.1*e(),az:i,w:.004,segs:4,part:ca.HEAD,rand:e(),profile:"stem"}),c=e();for(let h=0;h<5;h++){let u=a.pos.length;a.strip({rx:r,rz:n,y0:l[1]-.1,len:.38+.15*c,a0:.04+.1*e(),bend:.06,az:i+h*Xa/5,w:.022,segs:3,part:ca.PLUME,rand:c,profile:"spindle"});for(let d=u;d<a.pos.length;d+=3)a.pos[d]+=l[0]-r,a.pos[d+2]+=l[2]-n}}return a.geometry()}function mm(t,e="high"){let a=e!=="low";return{tuft:Jb(t+9),strawNear:dm(t+2,{stalks:5,segs:a?4:3,heads:!0,widthMul:1}),strawFar:dm(t+3,{stalks:4,segs:2,heads:!1,widthMul:2.2}),reedNear:fm(t+4,{leaves:a?26:20,skirt:10,panicles:5,segs:a?4:3,widthMul:1}),reedFar:fm(t+5,{leaves:12,skirt:4,panicles:2,segs:2,widthMul:1.8}),needle:e3(t+6),fescue:t3(t+7),ice:a3(t+8),scrubNear:pm(t+10,{seg:a?14:10,rings:a?6:4,cards:a?340:200}),scrubFar:pm(t+10,{seg:9,rings:3}),pampas:o3(t+11)}}var Xa,ca,Vc,Qb,Zb,ds,um,qc,Oo,Ya,$c=he(()=>{Qt();Xa=Math.PI*2,ca={CARPET:0,STRAW:1,HEAD:2,REED:3,REED_DEAD:4,PANICLE:5,NEEDLE:6,AWN:7,FESCUE:8,ICE:9,SCRUB:10,PLUME:11},Vc=[["#86A84E","#9AB45C"],["#A8946C","#948263"],["#B0A07A","#9C8C6A"],["#506048","#5E6A55"],["#8E8068","#7A6E5A"],["#9C8870","#8C7870"],["#52573F","#5E5E45"],["#A68474","#8E7268"],["#425235","#4E5A3A"],["#45572C","#506232"],["#000000","#000000"],["#CFC3AA","#C2B196"]],Qb=[.4,1,1.1,.55,.35,1.2,.9,1.4,.5,.05,.05,.8],Zb=[1,.45,.6,.8,.35,.5,.7,.6,.9,.5,.15,.55],ds=Vc.length,um=t=>{let e=new Wt.Color(t);return`vec3(${e.r.toFixed(5)}, ${e.g.toFixed(5)}, ${e.b.toFixed(5)})`},qc=`
const vec3 PART_A[${ds}] = vec3[${ds}](${Vc.map(t=>um(t[0])).join(", ")});
const vec3 PART_B[${ds}] = vec3[${ds}](${Vc.map(t=>um(t[1])).join(", ")});
const float PART_STIFF[${ds}] = float[${ds}](${Qb.map(t=>t.toFixed(2)).join(", ")});
const float PART_TRANS[${ds}] = float[${ds}](${Zb.map(t=>t.toFixed(2)).join(", ")});
`,Oo=class{constructor(){this.pos=[],this.blade=[],this.root=[],this.side=[],this.idx=[]}strip(e){let{rx:a,rz:o,len:s,a0:r,bend:n,az:i,w:l,segs:c,part:h,rand:u}=e,d=e.profile||"leaf",f=e.t0??0,p=e.t1??1,m=Math.cos(i),x=Math.sin(i),w=-x,g=m,v=a,y=e.y0??0,b=o,A=this.pos.length/3,M=[];for(let C=0;C<=c;C++){let I=C/c,z=r+n*(I+.5/c);M.push([v,y,b,I,z]);let G=s/c;v+=Math.sin(z)*m*G,b+=Math.sin(z)*x*G,y=Math.max(.01,y+Math.cos(z)*G)}let R=e.fold||0,_=R?3:2;for(let[C,I,z,G,U]of M){let W;G>=1?W=0:d==="stem"?W=l:d==="spindle"?W=l*Math.sin(Math.PI*G):d==="panicle"?W=G<.62?l:l*(1+3.2*Math.sin(Math.PI*Math.min(1,(G-.62)/.38))*(1.15-G)):W=l*Math.pow(1-G,.65)+4e-4;let q=f+(p-f)*G;if(this.pos.push(C-w*W,I,z-g*W),this.side.push(-w,-g,W),R){let Y=Math.sin(U)*m,j=Math.cos(U),V=Math.sin(U)*x,ee=-g*j,re=g*Y-w*V,N=w*j,F=W*R;this.pos.push(C+ee*F,I+re*F,z+N*F),this.side.push(w,g,-1)}this.pos.push(C+w*W,I,z+g*W),this.side.push(w,g,W);for(let Y=0;Y<_;Y++)this.blade.push(q,h,u,l),this.root.push(a,o)}for(let C=0;C<c;C++){let I=A+C*_;for(let z=0;z<_-1;z++){let G=I+z,U=G+1,W=G+_,q=W+1;this.idx.push(G,U,W,U,q,W)}}return M[M.length-1]}geometry(){let e=new Wt.BufferGeometry;return e.setAttribute("position",new Wt.Float32BufferAttribute(this.pos,3)),e.setAttribute("aBlade",new Wt.Float32BufferAttribute(this.blade,4)),e.setAttribute("aRoot",new Wt.Float32BufferAttribute(this.root,2)),e.setAttribute("aSide",new Wt.Float32BufferAttribute(this.side,3)),e.setIndex(this.idx),e.computeVertexNormals(),e}},Ya=(t,e)=>{let a=t()*Xa,o=e*Math.sqrt(t());return[Math.cos(a)*o,Math.sin(a)*o,a]}});import*as at from"./vendor/three-0.187.0/three.module.js";function gm(t){return{...t,...Kc,uTime:ae.uTime,uGrassEye:jc,uGrassEyeVel:wm}}function Zc(t,{density:e,lod:a,widen:o=1.5,shadows:s=null,cast:r=[26,38],bush:n=!1}){let i=new at.MeshStandardMaterial({color:16777215,roughness:n?.9:.75,metalness:0,side:n?at.FrontSide:at.DoubleSide});i.name=t,n&&(i.defines={GRASS_BUSH:""},i.side=at.DoubleSide);let l={uGrassDensity:{value:new at.Vector4(e.d0,e.floor,e.reach[0],e.reach[1])},uGrassLod:{value:new at.Vector4(a?a.band[0]:0,a?a.band[1]:1,a?a.mode==="far"?2:1:0,o)},uGrassCast:{value:new at.Vector2(r[0],r[1])}};return i.userData.lod=l.uGrassLod,s&&(i.userData.shadow=s.makeMaterial(gm(l),n3)),i.onBeforeCompile=c=>{Object.assign(c.uniforms,za(),gm(l),Wa,{uSunColor:ae.uSunColor,uScrubPaint:r3}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
${ym}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${Sm}`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
${i3}`).replace("#include <color_fragment>",`#include <color_fragment>
${n?l3:c3}`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(roughness, 1.0, gGrassFar);").replace("#include <normal_fragment_maps>",n?`#include <normal_fragment_maps>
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
}`).replace("#include <lights_fragment_begin>",Ha("gGrassSun","gGrassDirN")).replace("#include <aomap_fragment>",`#include <aomap_fragment>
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
}`),Ea(c)},i.customProgramCacheKey=()=>n?"beach-grass-bush-v5":"beach-grass-v12",i}function _m(t){let e=performance.now()/1e3,a=Math.min(.25,e-vm);if(a>1e-4){let o=s3.subVectors(t,jc.value);o.length()>5?o.set(0,0,0):o.divideScalar(a),wm.value.lerp(o,1-Math.exp(-a/.25)).clampLength(0,8)}vm=e,jc.value.copy(t)}function Tm(){let t=new at.WebGLRenderTarget(xm,xm,{type:at.UnsignedByteType,format:at.RGBAFormat,colorSpace:at.NoColorSpace,minFilter:at.LinearFilter,magFilter:at.LinearFilter,generateMipmaps:!1,depthBuffer:!1}),e=new at.ShaderMaterial({name:"grass-sun-bake",uniforms:{uBounds:{value:new at.Vector4},uSun:{value:new at.Vector3},uHeightMap:ae.uHeightMap,uHeightBounds:ae.uHeightBounds},vertexShader:`varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:h3,depthTest:!1,depthWrite:!1}),a=new Jt(e),o=new at.Vector3(0,-2,0),s=new at.Vector2(1e9,1e9);return{update(r,n){let i=ae.uSunDir.value,l=Math.max(Math.abs(n.x-s.x),Math.abs(n.z-s.y))>Hn/4;if(!l&&o.y>-1.5&&i.angleTo(o)<.005)return;l&&s.set(Math.round(n.x/64)*64,Math.round(n.z/64)*64),o.copy(i);let c=e.uniforms.uBounds.value.set(s.x-Hn/2,s.y-Hn/2,s.x+Hn/2,s.y+Hn/2);e.uniforms.uSun.value.copy(i);let h=r.getRenderTarget();r.setRenderTarget(t),a.render(r),r.setRenderTarget(h),Kc.uGrassSunMap.value=t.texture,Kc.uGrassSunBounds.value.copy(c)},invalidate(){o.set(0,-2,0)}}}var Xc,jc,wm,s3,vm,bm,Yc,Kc,r3,Qc,ym,Sm,n3,i3,Em,l3,c3,xm,Hn,h3,Jc=he(()=>{lo();Lt();xo();Rt();ea();Wo();Xi();No();Ls();$c();zr();Xc={value:new at.Vector3(je.x,0,je.z)},jc=Xc,wm={value:new at.Vector3},s3=new at.Vector3,vm=0,bm=new at.DataTexture(new Uint8Array([255,255,255,255]),1,1);bm.needsUpdate=!0;Yc={uGrassSunMap:{value:bm},uGrassSunBounds:{value:new at.Vector4(-1,-1,1,1)}},Kc=Yc,r3={value:_r("SCRUB").clone().multiplyScalar(.95)},Qc=`
#ifndef BEACH_GRASS_GUST
#define BEACH_GRASS_GUST
const vec3 GRASS_WIND = vec3(0.9397, 0.0, -0.3420);
float grassGust(vec2 xz, float time) {
  vec2 gp = (xz - GRASS_WIND.xz * time * 4.5) / 14.0;
  return vnoise2(gp) * 0.65 + vnoise2(gp * 2.3 + 7.1) * 0.35;
}
#endif
`,ym=`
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
${Qc}
${qc}
`,Sm=`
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
${Zp}
#endif
}
`,n3=`
${ym}
${Qp}
void main() {
  vec3 transformed = vec3(position);
${Sm}
}
`,i3=`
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
${Pa}
${us}
${qc}
${Tr}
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
`,Em=`
if (vGrassLod.x < 0.999 || vGrassLod.y > 0.5) {
  const float BAYER[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
  ivec2 bp = ivec2(gl_FragCoord.xy) & 3;
  float thr = fract((BAYER[bp.y * 4 + bp.x] + 0.5) / 16.0 + vGrassBlade.w * 7.31);
  if ((vGrassLod.y > 0.5) == (thr < vGrassLod.x)) discard;
}
`,l3=`
{
${Em}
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
`,c3=`
{
${Em}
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
`;xm=512,Hn=1024,h3=`
precision highp float;
precision highp int;
precision highp sampler2D;
${Da}
uniform vec4 uBounds;
uniform vec3 uSun;
varying vec2 vUv;
void main() {
  vec2 xz = mix(uBounds.xy, uBounds.zw, vUv);
  float v = terrainShadow(vec3(xz.x, terrainHeightAt(xz), xz.y), vec3(0.0, 1.0, 0.0), uSun);
  gl_FragColor = vec4(v, v, v, 1.0);
}
`});import*as xa from"./vendor/three-0.187.0/three.module.js";function km({groundAt:t}){let e=(It+1)*(It+1),a=new Uint32Array(It*It*6);for(let d=0,f=0;d<It;d++)for(let p=0;p<It;p++){let m=d*(It+1)+p,x=m+1,w=m+It+1,g=w+1;a[f++]=m,a[f++]=w,a[f++]=x,a[f++]=x,a[f++]=w,a[f++]=g}let o=new xa.BufferAttribute(a,1),s=new xa.InstancedBufferAttribute(Float32Array.from({length:eh},(d,f)=>f/(eh-1)),1),r=new xa.MeshStandardMaterial({color:16777215,roughness:.85,metalness:0,transparent:!0,depthWrite:!0});r.name="grass-shell",r.onBeforeCompile=d=>{Object.assign(d.uniforms,za(),Yc,Wa,{uTime:ae.uTime,uGrassEye:Xc,uSunColor:ae.uSunColor}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
${f3}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${p3}`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
${m3}`).replace("#include <color_fragment>",`#include <color_fragment>
${v3}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
}`).replace("#include <lights_fragment_begin>",Ha("gShellSun","gShellDirN")).replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectDiffuse *= mix(1.0, CANOPY_SKY, gShellCanopy) * mix(0.6, 1.0, vShell.z);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{
  // A little light through the blades toward the low sun.
  vec3 V = normalize(cameraPosition - vShellW);
  float fwd = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 6.0);
  totalEmissiveRadiance += uSunColor * gShellAlb * vec3(0.7, 1.0, 0.55) * (0.15 + 0.6 * fwd) * vShell.z * 0.2 * gShellSun / PI;
}`),Ea(d)},r.customProgramCacheKey=()=>"beach-grass-shell-v1";let n=new xa.Mesh(new xa.InstancedBufferGeometry,r);n.name="grass-shell",n.frustumCulled=!1,n.receiveShadow=!0,n.visible=!1,n.renderOrder=1;let i=null,l=null,c={};function h(d,f){i={cx:d,cz:f,row:0,pos:new Float32Array(e*3),nrm:new Float32Array(e*3),shell:new Float32Array(e*4),col:new Float32Array(e*3)}}function u(d){let f=i,p=f.cx-ah,m=f.cz-ah;for(;f.row<=It;f.row++){if(performance.now()>d)return!1;let v=m+f.row*Ws;for(let y=0;y<=It;y++){let b=p+y*Ws,A=f.row*(It+1)+y;f.pos[A*3]=b,f.pos[A*3+1]=De(b,v),f.pos[A*3+2]=v,t(b,v,c);let M=Mm(5.6,6.6,Math.abs(c.road))*Mm(.4,1.2,c.nCrest),R=Cm(M*c.cover*Math.min(1,c.weight/.6)*(1-.5*c.scrub));f.shell[A*4]=R,f.shell[A*4+1]=(1-.45*c.exposure)*(.85+.35*c.moisture),f.col[A*3]=c.r,f.col[A*3+1]=c.g,f.col[A*3+2]=c.b}}let x=f.pos;for(let v=0;v<=It;v++)for(let y=0;y<=It;y++){let b=v*(It+1)+y,A=v*(It+1)+Math.max(0,y-1),M=v*(It+1)+Math.min(It,y+1),R=Math.max(0,v-1)*(It+1)+y,_=Math.min(It,v+1)*(It+1)+y,C=(x[M*3+1]-x[A*3+1])/(x[M*3]-x[A*3]),I=(x[_*3+1]-x[R*3+1])/(x[_*3+2]-x[R*3+2]),z=1/Math.hypot(C,1,I);f.nrm[b*3]=-C*z,f.nrm[b*3+1]=z,f.nrm[b*3+2]=-I*z}let w=new xa.InstancedBufferGeometry;w.setIndex(o),w.setAttribute("position",new xa.BufferAttribute(f.pos,3)),w.setAttribute("normal",new xa.BufferAttribute(f.nrm,3)),w.setAttribute("aShell",new xa.BufferAttribute(f.shell,4)),w.setAttribute("aShellCol",new xa.BufferAttribute(f.col,3)),w.setAttribute("aLayer",s),w.instanceCount=eh;let g=n.geometry;return n.geometry=w,g.deleteAttribute("aLayer"),g.setIndex(null),g.dispose(),n.visible=!0,l=[f.cx,f.cz],i=null,!0}return{mesh:n,update(d,f=d3){let p=d.position;if(p.y-De(p.x,p.z)>th[1]){n.visible=!1;return}n.visible=!!l,(!l||Math.max(Math.abs(p.x-l[0]),Math.abs(p.z-l[1]))>Rm)&&(!i||Math.max(Math.abs(p.x-i.cx),Math.abs(p.z-i.cz))>Rm)&&h(Math.round(p.x/Ws)*Ws,Math.round(p.z/Ws)*Ws),i&&u(l?performance.now()+f:1/0)},pending:()=>i?1:0}}var eh,u3,th,ah,Ws,It,Rm,d3,Am,Cm,Mm,f3,p3,m3,v3,Lm=he(()=>{Lt();Rt();xo();Wo();Xi();No();Jc();zr();eh=12,u3=.15,th=[26,38],ah=54,Ws=.5,It=Math.round(2*ah/Ws),Rm=12,d3=3,Am=.017,Cm=t=>t<0?0:t>1?1:t,Mm=(t,e,a)=>{let o=Cm((a-t)/(e-t));return o*o*(3-2*o)},f3=`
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
${Qc}
`,p3=`
{
  float h = aLayer;
  float H = ${u3.toFixed(3)} * aShell.y * aShell.x;
  float dist = length(position - uGrassEye);
  float fade = 1.0 - smoothstep(${th[0].toFixed(1)}, ${th[1].toFixed(1)}, dist);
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
`,m3=`
uniform vec3 uSunColor;
varying vec3 vShellW;
varying vec2 vShellP;
varying vec4 vShell;
varying vec3 vShellCol;
${Dt}
${Pa}
${us}
${Tr}
float gShellSun;
vec3 gShellDirN;
float gShellCanopy;
vec3 gShellAlb;
`,v3=`
{
  float cover = vShell.x, h = vShell.z;
  if (cover <= 0.003) discard;
  // The blade field: one blade per cell, of random length (clumped by a
  // low noise), tapering to its tip.
  vec2 cp = mat2(0.866, 0.5, -0.5, 0.866) * vShellP / ${Am.toFixed(4)};
  vec2 ci = floor(cp), f = cp - ci;
  ivec2 ii = ivec2(ci);
  float rb = hash2i(ii);
  vec2 ctr = vec2(0.22 + 0.56 * hash3i(ivec3(ii, 7)), 0.22 + 0.56 * hash3i(ivec3(ii, 11)));
  float clump = vnoise2(vShellP * 3.1) * 0.6 + vnoise2(vShellP * 0.8 + 3.0) * 0.4;
  float len = (0.35 + 0.65 * rb) * mix(0.55, 1.15, clump);
  float rad = 0.55 * max(0.0, 1.0 - h / len);
  float foot = length(fwidth(vShellP)) / ${Am.toFixed(4)};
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
`});import*as xt from"./vendor/three-0.187.0/three.module.js";function Dm({quality:t="high",seed:e=9}={}){let a=performance.now(),o=t==="low",s=Object.entries(x3).map(([E,S],k)=>({id:E,k,...S,rho0:S.rho0*(o?.45:1),reach:o?S.reach.map(O=>O*.75):S.reach})),r=mm(e,t),n=["position","normal","aBlade","aRoot","aSide","aCard"],i=Jp(),l={};for(let E of s){let S={density:{d0:E.d0,floor:E.floor,reach:E.reach},widen:E.widen,shadows:E.casts?i:null,cast:E.cast,bush:!!E.bush};E.lod&&E.lod.geos.forEach((k,O)=>{l[`${E.id}:${k}`]=Zc(`grass-${k}`,{...S,lod:{band:E.lod.band,mode:O?"far":"near"}})});for(let k of E.geos||[])l[`${E.id}:${k}`]=Zc(`grass-${k}`,{...S,lod:E.fadeIn?{band:E.fadeIn,mode:"far"}:null})}let c=(E,S)=>l[`${E.id}:${S}`],h=new xt.Group;h.name="grass";let u=Tm(),d=new Map,f=(E,S,k)=>{let O=`${E}:${S},${k}`,K=d.get(O);return K||d.set(O,K={grid:new Ml(S*E,k*E,E,b3),users:0,size:E,tx:S,tz:k}),K},p=km({groundAt:(E,S,k)=>f(32,Math.floor(E/32),Math.floor(S/32)).grid.sample(E,S,k)});h.add(p.mesh);let m=s.map(()=>new Map),x={tiles:0,meshes:0,buildMs:0,built:0},w=[],g=null,v=new xt.Vector3(1e9,0,0),y=new xt.Vector3,b=new xt.Vector3,A=new xt.Frustum,M=new xt.Matrix4,R=new xt.Sphere,_=!0;function C(E){for(let S of E.meshes){h.remove(S);for(let k of n)S.geometry.getAttribute(k)&&S.geometry.deleteAttribute(k);S.geometry.setIndex(null),S.geometry.dispose()}x.meshes-=E.meshes.length,E.meshes=[]}function I(E,S,k){C(k);let O=k.hasGrid&&d.get(`${E.tile}:${S}`);O&&--O.users<=0&&d.delete(`${E.tile}:${S}`),m[E.k].delete(S),x.tiles--}function z(E,S,k){let O=E.tile,K=E.rho0*O*O;return{sp:E,tile:S,level:k,size:O,nMax:K,n:Math.ceil(K*k),i:0,r:Ge(na(S.tx,S.tz,E.k*7919+e)*4294967296),grid:null,out:{},s:{}}}function G(E,S){let{sp:k,tile:O,size:K,r:Z,out:H,s:X}=E;if(!E.grid){let te=f(K,O.tx,O.tz);if(O.hasGrid||(te.users++,O.hasGrid=!0),E.grid=te.grid,performance.now()>S)return!1}let ie=O.tx*K,le=O.tz*K,Q=k.cover==="ice";for(;E.i<E.n;E.i++){if((E.i&127)===0&&performance.now()>S)return!1;let te=ie+Z()*K,ne=le+Z()*K,pe=(E.i+.5)/E.nMax,Ee=Z()*g3,Fe=Z(),se=Z();if(E.grid.sample(te,ne,X),Math.abs(X.road)<6||X.nCrest<(Q?.3:.4)||se>(Q?X.ice:k.gate?k.gate(X):X.cover*X.weight))continue;let xe=k.pick(X,Z,te,ne);if(!xe)continue;let fe=H[xe.geo]||=[],[_e,Pe,Qe]=xe.col||[X.r,X.g,X.b];fe.push(te,De(te,ne)-.02,ne,Ee,xe.sx,xe.sy,X.hx,X.hz,X.exposure,Fe,_e,Pe,Qe,pe)}return ee(E),!0}let U=new xt.Matrix4,W=new xt.Quaternion,q=new xt.Vector3,Y=new xt.Vector3,j=new xt.Vector3(0,1,0),V=14;function ee(E){let{sp:S,tile:k,out:O}=E;C(k),k.level=E.level;let K=0;for(let[Z,H]of Object.entries(O)){let X=H.length/V;K+=X;let ie=new Float32Array(X*16),le=new Float32Array(X*4),Q=new Float32Array(X*4),te=1/0,ne=-1/0;for(let xe=0;xe<X;xe++){let fe=xe*V;W.setFromAxisAngle(j,H[fe+3]),q.set(H[fe+4],H[fe+5],H[fe+4]),Y.set(H[fe],H[fe+1],H[fe+2]),U.compose(Y,W,q).toArray(ie,xe*16),le.set([H[fe+6],H[fe+7],H[fe+8],H[fe+9]],xe*4),Q.set([H[fe+10],H[fe+11],H[fe+12],H[fe+13]],xe*4),te=Math.min(te,H[fe+1]),ne=Math.max(ne,H[fe+1])}let pe=new xt.InstancedBufferAttribute(ie,16),Ee=new xt.InstancedBufferAttribute(le,4),Fe=new xt.InstancedBufferAttribute(Q,4),se=S.lod&&Z===S.id?S.lod.geos:[Z];for(let xe of se){let fe=r[xe],_e=new xt.BufferGeometry;for(let Ye of n)fe.getAttribute(Ye)&&_e.setAttribute(Ye,fe.getAttribute(Ye));_e.setIndex(fe.index),_e.setAttribute("aInst",Ee),_e.setAttribute("aInstCol",Fe);let Pe=new xt.InstancedMesh(_e,c(S,xe),X);Pe.instanceMatrix=pe;let Qe=S.tile/2;Pe.boundingSphere=new xt.Sphere(new xt.Vector3(k.tx*S.tile+Qe,(te+ne)/2,k.tz*S.tile+Qe),Qe*Math.SQRT2+(ne-te)/2+2.5),Pe.receiveShadow=!0,Pe.name=`grass-${xe}`,Pe.userData.lod=S.lod?S.lod.geos.indexOf(xe):-1,Pe.userData.casts=!!S.casts,Pe.userData.tile=k,Pe.userData.sp=S,h.add(Pe),k.meshes.push(Pe)}}x.meshes+=k.meshes.length,x.built++,k.count=K,re(S,k)}function re(E,S){if(!E.lod)return;let[k,O]=F(E,S);for(let K of S.meshes)K.visible=K.userData.lod===0?k<E.lod.band[1]+2:O>E.lod.band[0]-2}let N=0;function F(E,S){let k=S.tx*E.tile,O=S.tz*E.tile,K=k+E.tile,Z=O+E.tile,H=Math.max(k-v.x,0,v.x-K),X=Math.max(O-v.z,0,v.z-Z),ie=Math.max(Math.abs(v.x-k),Math.abs(v.x-K)),le=Math.max(Math.abs(v.z-O),Math.abs(v.z-Z));return[Math.hypot(H,X,N),Math.hypot(ie,le,N)]}function L(E){v.copy(E.position),N=Math.max(0,v.y-De(v.x,v.z)-3),E.getWorldDirection(y),M.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),A.setFromProjectionMatrix(M),w=[];for(let S of s){let k=S.tile,O=S.reach[1],K=Math.floor((v.x-O)/k),Z=Math.floor((v.x+O)/k),H=Math.floor((v.z-O)/k),X=Math.floor((v.z+O)/k),ie=m[S.k],le=new Set;for(let Q=H;Q<=X;Q++)for(let te=K;te<=Z;te++){let ne=`${te},${Q}`,pe=ie.get(ne)||{tx:te,tz:Q,level:0,meshes:[]},[Ee]=F(S,pe);if(Ee>O)continue;R.center.set(te*k+k/2,De(te*k+k/2,Q*k+k/2),Q*k+k/2),R.radius=k*.75+40;let Fe=A.intersectsSphere(R);if(S.inView&&!Fe&&Ee>k&&!ie.has(ne))continue;le.add(ne);let se=S3(S,Math.max(0,Ee-8)),xe=w3.find(fe=>fe>=se-1e-6)??1;ie.has(ne)||(ie.set(ne,pe),x.tiles++),re(S,pe),pe.level<xe&&w.push({sp:S,tile:pe,level:xe,prio:Ee+(Fe?0:1e3)})}for(let[Q,te]of ie)le.has(Q)||F(S,te)[0]>O+k*.5&&I(S,Q,te)}for(let[S,k]of d){if(k.users>0)continue;let O=(k.tx+.5)*k.size,K=(k.tz+.5)*k.size;Math.hypot(O-v.x,K-v.z)>150&&d.delete(S)}w.sort((S,k)=>S.prio-k.prio),g&&!m[g.sp.k].has(`${g.tile.tx},${g.tile.tz}`)&&(g=null),g&&(w=w.filter(S=>S.tile!==g.tile))}function B(E,S){_m(S.position),u.update(E,S.position),(_||S.position.distanceTo(v)>2||S.getWorldDirection(b).dot(y)<.995)&&L(S);let k=performance.now();for(;g||w.length;){if(!g){let K=w.shift();if(K.tile.level>=K.level)continue;g=z(K.sp,K.tile,K.level),g.inView=K.prio<1e3}let O=_&&g.inView?1/0:k+y3;if(!G(g,O))break;g=null}p.update(S),x.buildMs+=performance.now()-k,_=!1}let T=[];function P(E,S){if(T.length=0,h.userData.castShadows!==!1)for(let k of h.children)!k.visible||!k.userData.casts||!k.count||F(k.userData.sp,k.userData.tile)[0]<(k.userData.sp.cast||i.range)[1]&&T.push(k);i.render(E,S,T)}return h.userData.update=B,h.userData.renderShadows=P,h.userData.addContact=(E,S)=>i.addContact(E,S),h.userData.shadowsOff=()=>i.enable(!1),h.userData.shadowTarget=i.target,h.userData.pending=()=>w.length+(g?1:0)+p.pending(),h.userData.invalidate=()=>u.invalidate(),h.userData.stats=x,h.userData.counts=()=>{let E={};for(let S of h.children)S.visible&&S.isInstancedMesh&&(E[S.name]=(E[S.name]||0)+S.count);return E},x.setupMs=performance.now()-a,h}var g3,Fm,Nn,x3,w3,b3,y3,S3,zm=he(()=>{Qt();Rt();ea();$c();Bc();Jc();zr();Lm();g3=Math.PI*2,Fm=t=>t<0?0:t>1?1:t,Nn=["SCRUB_OLIVE","SCRUB_BROWN","SCRUB_GOLD","SCRUB_GREY","SCRUB_DARK"].map(_r),x3={sod:{tile:32,rho0:2.5,d0:18,floor:.3,reach:[35,50],widen:1.5,geos:["fescue"],pick:(t,e)=>e()>.35+.65*t.exposure?null:{geo:"fescue",sx:1.1+.5*e(),sy:(1-.45*t.exposure)*(.7+.4*e())}},ice:{tile:32,rho0:18,d0:15,floor:.3,reach:[22,32],widen:1.4,geos:["ice"],cover:"ice",pick:(t,e)=>({geo:"ice",sx:.9+.5*e(),sy:(1-.3*t.exposure)*(.8+.4*e())})},tuft:{tile:128,rho0:.6,d0:60,floor:.25,reach:[420,520],fadeIn:[26,44],widen:2,geos:["tuft"],inView:!0,pick:(t,e)=>({geo:"tuft",sx:1+.4*e(),sy:1.1*(1-.4*t.exposure)*(.8+.5*t.moisture)})},straw:{tile:64,rho0:3,d0:40,floor:.2,reach:[200,260],widen:3,casts:!0,lod:{geos:["strawNear","strawFar"],band:[35,60]},pick:(t,e)=>{let a=ga(.2,.5,t.dryness+.45*(t.straw-.5));return e()>a*(1-.6*t.moisture)?null:{geo:"straw",sx:1,sy:(1-.5*t.exposure)*(1+.25*t.moisture)*(.8+.4*e())}}},reed:{tile:64,rho0:1.2,d0:120,floor:.35,reach:[270,340],widen:1.5,casts:!0,lod:{geos:["reedNear","reedFar"],band:[25,45]},pick:(t,e)=>{if(e()>Fm(-.08+1.15*t.moisture)*(1-.35*t.exposure))return null;let a=1.3*(.75+.5*e())*(1-.35*t.exposure)*(1+.25*t.moisture);return{geo:"reed",sx:a*(.9+.3*e()),sy:a}}},native:{tile:64,rho0:1.8,d0:45,floor:.3,reach:[140,180],widen:1.5,casts:!0,geos:["needle","fescue"],pick:(t,e)=>{let a=.15+.85*t.exposure,o=.35*Fm(1-1.5*t.moisture)*(1-t.exposure),s=e()*1.2;return s<a?{geo:"fescue",sx:1.2*(.9+.4*e()),sy:1.2*(1-.4*t.exposure)*(.8+.4*e())}:s<a+o?{geo:"needle",sx:1.6*(.9+.3*e()),sy:1.5*(.8+.4*e())}:null}},scrub:{tile:64,rho0:.55,d0:160,floor:.38,reach:[380,470],widen:1.35,inView:!0,casts:!0,cast:[32,46],bush:!0,lod:{geos:["scrubNear","scrubFar"],band:[16,32]},gate:t=>t.cover*t.scrub*ga(6,10,t.road),pick:(t,e)=>{let a=e()<.04+.3*t.moisture,o=e(),s=a?Nn[4].clone():Nn[0].clone().lerp(Nn[1],o).lerp(Nn[2],Math.max(0,t.dryness-.3)*e()).lerp(Nn[3],.35*e());s.multiplyScalar(.85+.3*e());let r=a?1+.6*e():.55+1*e()**1.5;return{geo:"scrub",sx:r,sy:(a?1.1:.62+.15/r)*r*(.8+.4*e())*(1-.3*t.exposure),col:[s.r,s.g,s.b]}}},pampas:{tile:64,rho0:.06,d0:200,floor:.5,reach:[260,320],widen:1,casts:!0,geos:["pampas"],gate:t=>t.cover,pick:(t,e,a,o)=>{let s=Math.abs(t.road);return s<6.3||s>10||We(a/45,o/45+7)<.55?null:{geo:"pampas",sx:.9+.3*e(),sy:.9+.25*e()}}}},w3=[.2,.35,.55,.8,1],b3=16,y3=4,S3=(t,e)=>{let a=e/t.d0;return Math.max(t.floor,1/(1+a*a))*(1-ga(t.reach[0],t.reach[1],e))}});import*as Mt from"./vendor/three-0.187.0/three.module.js";function E3(t){let e=Math.min(1,Math.max(0,(t-218)/16)),a=Math.min(1,Math.max(0,(t-322)/16)),o=r=>r*r*(3-2*r);return 1-.72*(o(e)*(1-o(a)))}function Hm({quality:t="high"}={}){let e=Pm[t]||Pm.high,a=performance.now(),o=Df({cx:je.x,cz:je.z,bounds:oh,nTheta:e.nTheta,nR:e.nR,s0:e.s0,density:E3}),{nTheta:s,nR:r}=o,n=r+1,i=s*n,l=new Float32Array(i*3),c=new Float32Array(i),h=new Float32Array(i*4),u=new Float32Array(i*4),d={};for(let N=0;N<s;N++){let F=o.cos[N],L=o.sin[N];for(let B=0;B<=r;B++){let T=o.radius(N,B),P=o.cx+F*T,E=o.cz+L*T;Nt(P,E,d);let S=N*n+B;l[S*3]=P,l[S*3+1]=d.y,l[S*3+2]=E,c[S]=d.y,h[S*4]=d.n-d.toeN,h[S*4+1]=d.n-d.crestN,h[S*4+2]=d.roadDist,h[S*4+3]=d.n,u[S*4]=d.headland,u[S*4+1]=d.rock,u[S*4+2]=d.canyon,u[S*4+3]=d.bluffH}}let f=performance.now(),p=new Float32Array(i*3);for(let N=0;N<s;N++){let F=(N+1)%s*n,L=(N-1+s)%s*n,B=N*n;for(let T=1;T<=r;T++){let P=B+T,E=B+Math.min(r,T+1),S=B+T-1,k=l[E*3]-l[S*3],O=l[E*3+1]-l[S*3+1],K=l[E*3+2]-l[S*3+2],Z=F+T,H=L+T,X=l[Z*3]-l[H*3],ie=l[Z*3+1]-l[H*3+1],le=l[Z*3+2]-l[H*3+2],Q=ie*K-le*O,te=le*k-X*K,ne=X*O-ie*k;te<0&&(Q=-Q,te=-te,ne=-ne);let pe=Math.hypot(Q,te,ne)||1;p[P*3]=Q/pe,p[P*3+1]=te/pe,p[P*3+2]=ne/pe}}{let F=o.cx,L=o.cz,B=(De(F+.25,L)-De(F-.25,L))/(2*.25),T=(De(F,L+.25)-De(F,L-.25))/(2*.25),P=Math.hypot(B,1,T);for(let E=0;E<s;E++){let S=E*n;p[S*3]=-B/P,p[S*3+1]=1/P,p[S*3+2]=-T/P}}let m=new Uint32Array(s*r*6),x=0;for(let N=0;N<s;N++){let F=N*n,L=(N+1)%s*n;for(let B=0;B<r;B++){let T=F+B,P=F+B+1,E=L+B,S=L+B+1;m[x++]=T,m[x++]=E,m[x++]=P,m[x++]=P,m[x++]=E,m[x++]=S}}let w=new Mt.BufferGeometry;w.setAttribute("position",new Mt.BufferAttribute(l,3)),w.setAttribute("normal",new Mt.BufferAttribute(p,3)),w.setAttribute("aGeo0",new Mt.BufferAttribute(h,4)),w.setAttribute("aGeo1",new Mt.BufferAttribute(u,4)),w.setIndex(new Mt.BufferAttribute(m,1)),w.computeBoundingSphere();let g=performance.now();Ff(w);let v=performance.now(),[y,b,A,M]=oh,R=e.mapW,_=e.mapH,C=new Uint16Array(R*_);zf(o,c,oh,R,_,(N,F)=>{C[N]=T3(F)});let I=new Mt.DataTexture(C,R,_,Mt.RedFormat,Mt.HalfFloatType);I.minFilter=Mt.LinearFilter,I.magFilter=Mt.LinearFilter,I.wrapS=I.wrapT=Mt.ClampToEdgeWrapping,I.generateMipmaps=!1,I.colorSpace=Mt.NoColorSpace,I.needsUpdate=!0;let z=new Mt.Vector4(y,b,A,M);ae.uHeightMap.value=I,ae.uHeightBounds.value.copy(z);let G=performance.now(),U=new Mt.Mesh(w,om());U.name="terrain",U.receiveShadow=!0,U.castShadow=!1,U.frustumCulled=!1,U.onBeforeRender=(N,F)=>{Ki(N,F),Tl(N)};let W=performance.now(),q=im(),Y=cm(),j=performance.now(),V=Dm({quality:t}),ee=performance.now();U.add(q,Y,V),q.traverse(N=>{N.isMesh&&V.userData.addContact(N,{range:null,maxAlong:320})}),Y.traverse(N=>{N.isMesh&&N.castShadow&&V.userData.addContact(N)});let re={vertices:i,triangles:m.length/3,sampleMs:f-a,meshMs:g-f,shoreMs:v-g,heightMapMs:G-v,propsMs:j-W,grassMs:ee-j,totalMs:G-a+(ee-W),trees:q.userData.counts,grass:V.userData.stats};return{mesh:U,heightMap:I,bounds:z,grid:o,stats:re,grass:V}}function T3(t){Nm[0]=t;let e=_3[0],a=e>>>16&32768,o=(e>>>23&255)-112;return o<=0?a:o>30?a|31744:a|(o<<10)+((e&8388607)+4096>>>13)}var oh,Pm,Nm,_3,Wm=he(async()=>{Lt();Rt();Po();Pf();await sm();lm();await hm();zm();No();await Dr();oh=[-3500,-7e3,6e3,13e3],Pm={high:{nTheta:2048,nR:511,s0:.4,mapW:2048,mapH:4096},low:{nTheta:1024,nR:255,s0:.6,mapW:1024,mapH:2048}};Nm=new Float32Array(1),_3=new Uint32Array(Nm.buffer)});import*as wt from"./vendor/three-0.187.0/three.module.js";function kl(t,e,a,o,s,r,n){let i=[],l=s/r;for(let c=0;c<=r;c++)i.push([e,a,o]),o+=(t()-.5)*.6+n,e+=Math.cos(o)*l,a+=Math.sin(o)*l;return i}function A3(t,e,a,o,s,r){let n=a.length-1,i=8,l=t.pos.length/3;for(let h=0;h<=n;h++){let u=h/n,d=.008+.012*Math.pow(u,1.3),[f,p,m]=a[h],x=-Math.sin(m),w=Math.cos(m),g=o.stipe.clone().lerp(o.stipeTop,u),v=d*.85+.001+r(f,p)*.6;for(let y=0;y<=i;y++){let b=y/i*Os,A=Math.cos(b)*d,M=Math.sin(b)*d*.85,R=M<-d*.3&&e()<s?g.clone().lerp(Om,.6):g;t.v(f+x*A,v+M,p+w*A,R,0)}}let c=i+1;for(let h=0;h<n;h++)for(let u=0;u<i;u++){let d=l+h*c+u,f=d+1,p=d+c,m=p+1;t.idx.push(d,f,p,f,m,p)}}function M3(t,e,a,o,s,r,n){let i=new wt.SphereGeometry(r,12,8);i.scale(1.5,.85,1),i.rotateY(-s),i.translate(e,a+r*.6,o);let l=i.attributes.position,c=t.pos.length/3;for(let h=0;h<l.count;h++)t.v(l.getX(h),l.getY(h),l.getZ(h),n.bulb,.3);for(let h=0;h<i.index.count;h++)t.idx.push(c+i.index.getX(h))}function sh(t,e,a,o,s,r,n,i,l,c,h){let u=a.length-1,d=t.pos.length/3,f=e()*Os,p=30+25*e(),m=e()*Os,x=3+4*e();for(let w=0;w<=u;w++){let g=w/u,[v,y,b]=a[w],A=-Math.sin(b),M=Math.cos(b),R=o(g)/2,_=i*Math.max(0,Math.sin(g*x+m))**2,C=i*.6*Math.sin(g*x*.7+m),I=.003+r+n(v,y)+_,z=g*p,G=l*Math.sin(z+f),U=l*Math.sin(z*1.13+f+1.7),W=e()<h?s.clone().lerp(Om,.5):s;t.v(v-A*R,I+Math.max(0,G)-C*R*4,y-M*R,W,c),t.v(v,I+l*.15,y,W,c),t.v(v+A*R,I+Math.max(0,U)+C*R*4,y+M*R,W,c)}for(let w=0;w<u;w++){let g=d+w*3;t.idx.push(g,g+3,g+1,g+1,g+3,g+4,g+1,g+4,g+2,g+2,g+4,g+5)}}function C3(t,e){let a=Ge(t*37+11),o=new rh,s=0,r=[],n=(h,u)=>{let d=0;for(let[f,p,m,x]of r)d=Math.max(d,x*Math.exp(-(((h-f)**2+(u-p)**2)/(m*m))));return d},i=1+Math.floor(a()*2.6),l=[];for(let h=0;h<i;h++){let u=(a()-.5)*.8,d=(a()-.5)*.8;r.push([u+(a()-.5)*.3,d+(a()-.5)*.3,.35+.35*a(),.1+.18*a()]),l.push([u,d])}for(let[h,u]of l){let d=2.5+3.5*a(),f=kl(a,h,u,a()*Os,d,40,(a()-.5)*.3).reverse().map(([x,w,g])=>[x,w,g+Math.PI]);A3(o,a,f,e,.35,n);let p=f[f.length-1][2],m=14+Math.floor(a()*12);for(let x=0;x<m;x++){let w=1+2*a(),g=.1+.1*a(),v=p+(a()-.5)*3,y=kl(a,h+Math.cos(v)*.05,u+Math.sin(v)*.05,v,w,22,(a()-.5)*.35);s+=.004,sh(o,a,y,b=>g*(.3+.7*Math.sin(Math.PI*Math.min(1,.15+b*.95))),e.blade[x%3],s,n,.02+.06*a(),.008+.016*a(),1,.25)}M3(o,h,n(h,u)+s,u,p,.04+.025*a(),e)}for(let h=0;h<3;h++){let u=kl(a,a()-.5,a()-.5,a()*Os,1+1.5*a(),18,(a()-.5)*.3);s+=.003,sh(o,a,u,()=>.016,e.boa,s,n,.03,.003,.4,.3)}let c=4+Math.floor(a()*5);for(let h=0;h<c;h++){let u=kl(a,(a()-.5)*1.5,(a()-.5)*1.5,a()*Os,.5+.8*a(),10,(a()-.5)*.4);s+=.002,sh(o,a,u,()=>.006,e.eel,s,n,.01,.002,1,.2)}return o.geometry()}function k3(t){let e=new wt.MeshPhysicalMaterial({color:16777215,vertexColors:!0,side:wt.DoubleSide,metalness:0,roughness:t?.5:.75,clearcoat:t?.6:.15,clearcoatRoughness:t?.16:.4});e.name=t?"kelp-fresh":"kelp-dry";let a=t?1:.25;return e.onBeforeCompile=o=>{Object.assign(o.uniforms,za(),{uSunColor:ae.uSunColor}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
${Pa}
float gKelpSun;`).replace("#include <color_fragment>",`#include <color_fragment>
gKelpSun = cloudShadow(vKelpWPos) * terrainShadow(vKelpWPos, vec3(0.0, 1.0, 0.0), uSunDir);`).replace("#include <lights_fragment_begin>",Ha("gKelpSun")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{
  // Thin blades glow amber when the low sun shines through them.
  vec3 V = normalize(cameraPosition - vKelpWPos);
  float fwd = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 4.0);
  totalEmissiveRadiance += uSunColor * diffuseColor.rgb * vec3(1.0, 0.85, 0.45) * vThin * (0.12 + 0.5 * fwd) * ${a.toFixed(2)} * 0.5 * gKelpSun / PI;
}`),Ea(o)},e.customProgramCacheKey=()=>`beach-kelp-${t?"f":"d"}-v4`,e}function L3(t){let e=Ro(t);return{x:e.x,nx:e.nx,nz:e.nz}}function Bm({seed:t=1}={}){let e=new wt.Group;e.name="kelp-wrack";let a=Ge(t*211+3),o=[];for(let h=0;h<26;h++){let u=h===0?je.z-7:a()<.5?je.z+(a()-.5)*420:Zt[0]+40+a()*(Zt[1]-Zt[0]-80);o.push({z:u,count:2+Math.floor(a()*4)})}let s={fresh:[],dry:[]};for(let h of o)for(let u=0;u<h.count;u++){let d=a()<.55,f=h.z+(a()-.5)*5,p=L3(f),m=d?1.45+.3*a():1.75+.35*a(),x=4;for(let w=0;w<80&&!(De(p.x+p.nx*x,f+p.nz*x)>m);w++)x+=.5;x+=(a()-.5)*1.5,s[d?"fresh":"dry"].push({x:p.x+p.nx*x,z:f+p.nz*x,yaw:a()*Os,sc:.8+.4*a()})}let r=new wt.Matrix4,n=new wt.Quaternion,i=new wt.Vector3,l=new wt.Vector3,c=new wt.Vector3(0,1,0);for(let[h,u]of Object.entries(s)){let d=h==="fresh",f=k3(d),p=[0,1,2,3].map(m=>C3(t*10+m+(d?0:50),R3[h]));p.forEach((m,x)=>{let w=u.filter((v,y)=>y%p.length===x);if(!w.length)return;let g=new wt.InstancedMesh(m,f,w.length);w.forEach((v,y)=>{let b=De(v.x,v.z),A=De(v.x+.5,v.z)-De(v.x-.5,v.z),M=De(v.x,v.z+.5)-De(v.x,v.z-.5);n.setFromUnitVectors(c,new wt.Vector3(-A,1,-M).normalize()),n.multiply(new wt.Quaternion().setFromAxisAngle(c,v.yaw)),i.set(v.sc,1,v.sc),l.set(v.x,b,v.z),g.setMatrixAt(y,r.compose(l,n,i))}),g.name=`kelp-${h}`,g.castShadow=!0,g.receiveShadow=!0,g.computeBoundingSphere(),e.add(g)})}return e}var Os,sa,R3,Om,rh,Gm=he(()=>{Lt();Qt();Rt();Wo();No();Os=Math.PI*2,sa=t=>new wt.Color(t),R3={fresh:{stipe:sa("#3E3018"),stipeTop:sa("#56421E"),bulb:sa("#634C24"),blade:[sa("#5A4620"),sa("#6A5224"),sa("#4E3E1C")],boa:sa("#33281A"),eel:sa("#4E5228")},dry:{stipe:sa("#33281A"),stipeTop:sa("#3E3020"),bulb:sa("#4A3A22"),blade:[sa("#2E2416"),sa("#3A2C18"),sa("#2A2014")],boa:sa("#241C12"),eel:sa("#4A4630")}},Om=sa("#B8A27A"),rh=class{constructor(){this.pos=[],this.col=[],this.thin=[],this.idx=[]}v(e,a,o,s,r){return this.pos.push(e,a,o),this.col.push(s.r,s.g,s.b),this.thin.push(r),this.pos.length/3-1}geometry(){let e=new wt.BufferGeometry;return e.setAttribute("position",new wt.Float32BufferAttribute(this.pos,3)),e.setAttribute("color",new wt.Float32BufferAttribute(this.col,3)),e.setAttribute("aThin",new wt.Float32BufferAttribute(this.thin,1)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}}});import*as Oe from"./vendor/three-0.187.0/three.module.js";function $m(t){let e=Math.abs(t.y)<.9?new Oe.Vector3(0,1,0):new Oe.Vector3(1,0,0),a=new Oe.Vector3().crossVectors(t,e).normalize(),o=new Oe.Vector3().crossVectors(a,t).normalize();return[a,o]}function nh(t,e){let{nu:a,nt:o,length:s,seed:r}=e,n=e.kind??Gs.WOOD,i=t.count,l=new Oe.Vector3,c=new Oe.Vector3,h=null,u=null,d=[],f=e.unitWrap?1:Math.max(1,Math.round(Is*e.radius(.5,0)/F3[n]));for(let x=0;x<=a;x++){let w=x/a;e.centre(w,l),e.tangent(w,c),h?(h.addScaledVector(c,-h.dot(c)).normalize(),u.crossVectors(h,c).normalize()):[h,u]=$m(c),d.push([h.clone(),u.clone()]);let g=w*s,v=e.plate?-1:e.tipOnly?(s-g)*4:Math.min(g,s-g);for(let y=0;y<=o;y++){let b=y/o*Is,A=e.radius(w,b);Bs.copy(l).addScaledVector(h,Math.cos(b)*A).addScaledVector(u,Math.sin(b)*A),t.vert(Bs,g,b*e.radius(w,0),r,v,[y/o*f,0,0,n])}}let p=o+1;for(let x=0;x<a;x++)for(let w=0;w<o;w++){let g=i+x*p+w,v=g+1,y=g+p,b=y+1;t.idx.push(g,y,v,v,y,b)}let m=(x,w)=>{e.centre(x,l),e.tangent(x,c);let g=Math.round(x*a),v=i+g*p,[y,b]=d[g],A=e.radius(x,0),M=n===Gs.ROOT?n:Gs.END;Im.copy(l).addScaledVector(c,(w?1:-1)*-.25*A);let R=t.vert(Im,x*s,0,r,0,[0,0,0,M]),_=t.count;for(let C=0;C<=o;C++){let I=(v+C)*3;Bs.set(t.pos[I],t.pos[I+1],t.pos[I+2]);let z=Bs.x-l.x,G=Bs.y-l.y,U=Bs.z-l.z,W=(z*y.x+G*y.y+U*y.z)/(2*A),q=(z*b.x+G*b.y+U*b.z)/(2*A);t.vert(Bs,x*s,0,r,0,[0,W,q,M])}for(let C=0;C<o;C++)w?t.idx.push(R,_+C+1,_+C):t.idx.push(R,_+C,_+C+1)};e.capStart&&m(0,!1),e.capEnd&&m(1,!0)}function jm(t,{p0:e,dir:a,L:o,R:s,seed:r,taper:n,bow:i,rootWad:l,unitWrap:c=!1}){let h=Ge(r*7919+13),[u,d]=$m(a),f=i*o,p=h()*Is,m=[],x=Math.floor(o/1.8*h());for(let R=0;R<x;R++)m.push([.1+.8*h(),h()*Is,.18+.25*h()]);let w=h()*100,g=l?1.2:.25*h(),v=(R,_)=>{let C=1-(1-n)*Math.pow(R,1.3);C*=1+g*Math.exp(-(R*o)/(1.6*s+.3)),C*=1+.1*Math.cos(2*_+3*We(R*o*.3+w,1))+.08*(We(R*o*.8+w,_*1.6)-.5)+.06*(We(R*o*3+w,_*3)-.5);for(let[I,z,G]of m){let U=(R-I)*o/s,W=Math.atan2(Math.sin(_-z),Math.cos(_-z));C+=G*Math.exp(-(U*U)*2.5-W*W*6)}return R>.97&&(C*=1-.25*We(_*3+w,5)),s*C},y=(R,_)=>_.copy(e).addScaledVector(a,R*o).addScaledVector(u,f*Math.sin(Math.PI*R)*Math.cos(p)).addScaledVector(d,f*Math.sin(Math.PI*R)*Math.sin(p)),b=(R,_)=>{let C=new Oe.Vector3,I=new Oe.Vector3;return y(Math.max(0,R-.01),C),y(Math.min(1,R+.01),I),_.subVectors(I,C).normalize()},A=Math.min(48,Math.max(10,Math.round(o/.3))),M=s>.35?18:14;nh(t,{nu:A,nt:M,length:o,seed:r,centre:y,tangent:b,radius:v,capStart:!l,capEnd:!0,unitWrap:c}),l&&D3(t,{p0:e,dir:a,R:s,seed:r,r:h,e1:u,e2:d})}function D3(t,{p0:e,dir:a,R:o,seed:s,r,e1:n,e2:i}){let l=o*(2.6+.8*r())+.3,c=o*2,h=r()*50;nh(t,{nu:6,nt:30,length:c,seed:s+.11,plate:!0,kind:Gs.ROOT,centre:(p,m)=>m.copy(e).addScaledVector(a,(p-.7)*c),tangent:(p,m)=>m.copy(a),radius:(p,m)=>l*(.6+.5*We(m*2.2+h,p*2)+.25*We(m*6+h,p*4+2)+.1*We(m*15+h,p*6))*(.45+.55*Math.sin(Math.PI*Math.min(1,.25+p*1.1)*.62+.3)),capStart:!0,capEnd:!1});let u=26+Math.floor(r()*12),d=1.3*o+.5,f=(p,m,x,w,g,v,y)=>{let b=r()*Is,A=[];for(let R=0;R<=8;R++){let _=R/8;A.push(p.clone().addScaledVector(m,x*_).addScaledVector(a,-x*g*_*_*.5).addScaledVector(n,.12*x*Math.sin(_*5+b)*_).addScaledVector(i,.12*x*Math.cos(_*4+b)*_))}let M=new Oe.CatmullRomCurve3(A);if(nh(t,{nu:9,nt:y?5:7,length:x,seed:v,centre:(R,_)=>_.copy(M.getPoint(R)),tangent:(R,_)=>_.copy(M.getTangent(R)),radius:R=>w*Math.pow(1-.9*R,1.4)+.01,capStart:!1,capEnd:!0,tipOnly:!0,kind:Gs.ROOT}),!y){let R=1+Math.floor(r()*3);for(let _=0;_<R;_++){let C=.35+.5*r(),I=M.getPoint(C),z=M.getTangent(C),U=new Oe.Vector3().crossVectors(z,a).normalize().multiplyScalar(r()<.5?1:-1).addScaledVector(z,.8).normalize();f(I,U,x*(.3+.3*r()),w*(.35+.2*r())*(1-.8*C),g*.5,v+.5+_,1)}}};for(let p=0;p<u;p++){let m=p/u*Is+r()*.4,x=new Oe.Vector3().addScaledVector(n,Math.cos(m)).addScaledVector(i,Math.sin(m)).addScaledVector(a,(r()-.6)*.5).normalize(),w=e.clone().addScaledVector(x,l*(.3+.5*r())).addScaledVector(a,-.45*c);f(w,x,d*(.4+.6*r()),o*(.18+.22*r()),.2+.6*r(),s+p*.37,0)}}function Km(t){let e=Ro(t);return{x:e.x,z:t,nx:e.nx,nz:e.nz,tx:-e.nz,tz:e.nx}}function z3(t){let e=Math.exp(-((t/140)**2)),a=Math.exp(-(((t+165)/35)**2)),o=Math.exp(-(((t-520)/70)**2)),s=Math.exp(-(((t+820)/90)**2));return .06+.22*e+.45*a+.12*o+.1*s}function Xm(t,e,a,o){let s=(h,u,d)=>{let f=d[0]-u[0],p=d[1]-u[1],m=Math.max(0,Math.min(1,((h[0]-u[0])*f+(h[1]-u[1])*p)/(f*f+p*p||1)));return Math.hypot(h[0]-u[0]-f*m,h[1]-u[1]-p*m)},r=(h,u,d)=>(u[0]-h[0])*(d[1]-h[1])-(u[1]-h[1])*(d[0]-h[0]),n=r(t,e,a),i=r(t,e,o),l=r(a,o,t),c=r(a,o,e);return n*i<0&&l*c<0?0:Math.min(s(t,a,o),s(e,a,o),s(a,t,e),s(o,t,e))}function P3(t=1){let e=Ge(t),a=[],o={},s=Zt[0]+25;for(;s<Zt[1]-15;){s+=-Math.log(1-e())/z3(s);let r=Km(s);Nt(r.x+r.nx*10,s,o);let n=o.toeN;if(n<6)continue;let i=3+12*Math.pow(e(),2),l=Math.min(1.2,Math.max(.3,.22+i*.05+(e()-.3)*.3)),c=l/2,h=i>6&&l>.6&&e()<.3,u=n-1-c-Math.min(n*.45,12)*Math.pow(e(),1.7),d=(e()-.5)*.7;e()<.18&&(d=(e()<.5?1:-1)*(.9+.6*e()));let f=Math.cos(d),p=Math.sin(d),m=r.tx*f+r.nx*p,x=r.tz*f+r.nz*p,w=r.x+r.nx*u,g=s+r.nz*u,v=[w-m*i/2,g-x*i/2],y=[w+m*i/2,g+x*i/2],b=Nt(v[0],v[1],{}),A=Nt(y[0],y[1],{});if(b.n>b.toeN-.3-c||A.n>A.toeN-.3-c||b.n<8||A.n<8)continue;let M=null,R=!1;for(let _ of a){let C=Xm(v,y,_.a,_.b);if(C<c+_.R+.1)if(!M&&C===0&&e()<.65&&!_.support)M=_;else{R=!0;break}}R||a.push({a:v,b:y,L:i,R:c,rootWad:h,support:M,seed:a.length+1,taper:.55+.3*e(),bow:.01+.03*e()})}return a}function Um(t,e){let{a,b:o,L:s,R:r}=e,n=[a,o].map(([f,p])=>De(f,p)),i=n[0]+r*.55,l=n[1]+r*.55*(1-.3),c=0;for(let f=1;f<8;f++){let p=f/8,m=De(a[0]+(o[0]-a[0])*p,a[1]+(o[1]-a[1])*p)+r*.5*(1-.3*p);c=Math.max(c,m-(i+(l-i)*p))}if(i+=c,l+=c,e.support){let f=e.support,p=Vm(a,o,f.a,f.b),m=f.y0+(f.y1-f.y0)*Vm(f.a,f.b,a,o)+f.R*.85+r;if(p<.5){let x=(m-l)/Math.max(.15,1-p);i=l+x}else{let x=(m-i)/Math.max(.15,p);l=i+x}}e.y0=i,e.y1=l,e.ground0=n[0],e.ground1=n[1];let h=new Oe.Vector3(a[0],i,a[1]),u=new Oe.Vector3(o[0]-a[0],l-i,o[1]-a[1]),d=u.length();u.divideScalar(d),jm(t,{p0:h,dir:u,L:d,R:r,seed:e.seed,taper:e.taper,bow:e.bow,rootWad:e.rootWad})}function Vm(t,e,a,o){let s=e[0]-t[0],r=e[1]-t[1],n=o[0]-a[0],i=o[1]-a[1],l=s*i-r*n;return Math.abs(l)<1e-9?.5:Math.max(0,Math.min(1,((a[0]-t[0])*i-(a[1]-t[1])*n)/l))}function N3(){return Ha("gWoodSun").replace(/(getDirectionalLightInfo\( directionalLight, directLight \);[\s\S]*?RE_Direct\([^;]*\);)/,`$1
		if (gWoodRough >= 0.0 && gWoodKind < 0.5) gWoodGlint += directLight.color * txGlint(txWoodC, gWoodUV, gWoodDx, gWoodDy, txWoodRes, gWoodTBN, directLight.direction, geometryViewDir, txWoodGlintP, txWoodGlintK.x, txWoodGlintK.y);`)}function qm({instanced:t,grounded:e=!1}){let a=new Oe.MeshPhysicalMaterial({color:16777215,roughness:.85,metalness:0,clearcoat:1,clearcoatRoughness:.2,anisotropy:1,sheen:1,sheenRoughness:.45,sheenColor:new Oe.Color(.8,.8,.76)});return a.name=t?"driftwood-instanced":"driftwood",a.onBeforeCompile=o=>{Object.assign(o.uniforms,za(),_t),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
${H3}`).replace("#include <normal_fragment_begin>",`#define vUv gWoodUV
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
      txAddC(t, texture(txWoodEndC, gWoodUV));
    } else if (kind == 2) {
      gWoodUV = txApply(txInstanceXform(seed, 1), vec2(along / txRootSize.x, vTex.x));
      t = txSample(txRootA, txRootB, gWoodUV);
      txAddC(t, texture(txRootC, gWoodUV));
      txAddD(t, texture(txRootD, gWoodUV));
    } else {
      gWoodUV = txApply(txInstanceXform(seed, 1), vec2(along / txWoodSize.x, vTex.x));
      t = txSample(txWoodA, txWoodB, gWoodUV);
      txAddC(t, texture(txWoodC, gWoodUV));
      txAddD(t, texture(txWoodD, gWoodUV));
      TxSample dmp = txSample(txWoodDampA, txWoodDampB, gWoodUV);
      txAddC(dmp, texture(txWoodDampC, gWoodUV));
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
#endif`).replace("#include <lights_fragment_begin>",N3()).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
}`),Ea(o)},a.defines={},e&&(a.defines.WOOD_GROUNDED=""),a.customProgramCacheKey=()=>`beach-driftwood-${t?"i":"s"}${e?"c":""}-v4`,a}function W3(t){let e=new Ll;return jm(e,{p0:new Oe.Vector3(0,0,0),dir:new Oe.Vector3(1,0,0),L:1,R:1,seed:1e3+t,taper:.5,bow:.04,rootWad:!1,unitWrap:!0}),e.geometry()}function Ym({seed:t=1}={}){let e=new Oe.Group;e.name="driftwood";let a=P3(t),o=new Ll;for(let m of a)m.support||Um(o,m);for(let m of a)m.support&&Um(o,m);let s=o.geometry();{let m=s.attributes.position,x=new Float32Array(m.count);for(let w=0;w<m.count;w++)x[w]=m.getY(w)-De(m.getX(w),m.getZ(w));s.setAttribute("aGround",new Oe.BufferAttribute(x,1))}Vf(a);let r=new Oe.Mesh(s,qm({instanced:!1,grounded:!0}));r.name="driftwood-logs",r.castShadow=r.receiveShadow=!0,r.onBeforeRender=(m,x)=>{Ki(m,x),Tl(m)},e.add(r);let n=Ge(t*101+5),i=[0,1,2,3].map(W3),l=qm({instanced:!0}),c=160,h=new Oe.Matrix4,u=new Oe.Quaternion,d=new Oe.Vector3,f=new Oe.Vector3,p=new Oe.Euler;for(let m of i){let x=new Oe.InstancedMesh(m,l,c);for(let w=0;w<c;w++){let g,v;if(n()<.6&&a.length){let U=a[Math.floor(n()*a.length)],W=n();g=U.a[0]+(U.b[0]-U.a[0])*W+(n()-.5)*5,v=U.a[1]+(U.b[1]-U.a[1])*W+(n()-.5)*5}else{v=Zt[0]+30+n()*(Zt[1]-Zt[0]-60),n()<.5&&(v=je.z+(n()-.5)*300);let U=Km(v),W=Nt(U.x+U.nx*10,v,{}),q=W.toeN-.5-Math.min(W.toeN*.6,16)*n();g=U.x+U.nx*q,v=v+U.nz*q}let y=Nt(g,v,{});if(y.n>y.toeN-.3||y.n<6){h.makeScale(0,0,0),x.setMatrixAt(w,h);continue}let b=.4+2.6*Math.pow(n(),1.5),A=.02+.07*Math.pow(n(),1.5)+b*.01,M=n()*Is,R=g-Math.cos(M)*b/2,_=v+Math.sin(M)*b/2,C=g+Math.cos(M)*b/2,I=v-Math.sin(M)*b/2;if(a.some(U=>Xm([R,_],[C,I],U.a,U.b)<U.R*1.6+A)){h.makeScale(0,0,0),x.setMatrixAt(w,h);continue}let z=De(R,_),G=De(C,I);p.set(0,M,Math.atan2(G-z,b),"YZX"),u.setFromEuler(p),d.set(b,A,A),f.set(R,z+A*.4,_),h.compose(f,u,d),x.setMatrixAt(w,h)}x.name="driftwood-sticks",x.castShadow=x.receiveShadow=!0,x.computeBoundingSphere(),e.add(x)}return e.add(Bm({seed:t})),e.userData.logs=a.map(({a:m,b:x,L:w,R:g,rootWad:v,y0:y,y1:b})=>({a:m,b:x,L:w,R:g,rootWad:v,y0:y,y1:b})),e}var Is,Wn,Gs,F3,Ll,Bs,Im,H3,Qm=he(async()=>{Qt();xo();Rt();Wo();Gm();Qi();No();await Lr();await Dr();Is=Math.PI*2,Wn=t=>{let e=new Oe.Color(t);return`vec3(${e.r.toFixed(5)}, ${e.g.toFixed(5)}, ${e.b.toFixed(5)})`},Gs={WOOD:0,END:1,ROOT:2},F3={[Gs.WOOD]:.8,[Gs.ROOT]:.5},Ll=class{constructor(){this.pos=[],this.log=[],this.tex=[],this.idx=[]}get count(){return this.pos.length/3}vert(e,a,o,s,r,n=[0,0,0,0]){return this.pos.push(e.x,e.y,e.z),this.log.push(a,o,s,r),this.tex.push(n[0],n[1],n[2],n[3]),this.count-1}geometry(){let e=new Oe.BufferGeometry;return e.setAttribute("position",new Oe.Float32BufferAttribute(this.pos,3)),e.setAttribute("aLog",new Oe.Float32BufferAttribute(this.log,4)),e.setAttribute("aTex",new Oe.Float32BufferAttribute(this.tex,4)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}},Bs=new Oe.Vector3,Im=new Oe.Vector3;H3=`
#define C_SILVER ${Wn("#A8A29A")}
#define C_SILVER_WARM ${Wn("#B4A994")}
#define C_WOOD_DARK ${Wn("#6E665C")}
#define C_WOOD_BROWN ${Wn("#7A6650")}
#define C_SAND_STAIN ${Wn("#A89676")}
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vLog;
varying vec4 vTex;
varying float vGround;
${Dt}
${Pa}
${Hs}
${_l(["txWood","txWoodDamp","txWoodEnd","txRoot"])}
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
`});import*as Ct from"./vendor/three-0.187.0/three.module.js";function U3(t,e){let a=Math.round(2*e/t)+1,o=new Float32Array(a*a*3);for(let i=0;i<a;i++)for(let l=0;l<a;l++){let c=(i*a+l)*3;o[c]=(l-(a-1)/2)*t,o[c+2]=(i-(a-1)/2)*t}let s=new Uint32Array((a-1)*(a-1)*6),r=0;for(let i=0;i<a-1;i++)for(let l=0;l<a-1;l++){let c=i*a+l,h=c+1,u=c+a,d=u+1;s[r++]=c,s[r++]=u,s[r++]=h,s[r++]=h,s[r++]=u,s[r++]=d}let n=new Ct.BufferGeometry;return n.setAttribute("position",new Ct.BufferAttribute(o,3)),n.setIndex(new Ct.BufferAttribute(s,1)),n}function V3(t,e){let a=Math.round(2*e/t),o=[];for(let r=0;r<a;r++)for(let n=0;n<a;n++){let i=(n-a/2+.5)*t,l=(r-a/2+.5)*t;Math.hypot(i,l)<=e+t&&o.push(i,0,l)}let s=new Ct.BufferGeometry;return s.setAttribute("position",new Ct.Float32BufferAttribute(o,3)),s}function av(t,{quality:e="high",shed:a=!0}={}){let o=Zm[e]||Zm.high;zo(t);let s=t.gpu(),r={...Pt,uWaveA:{value:s.fieldA},uWaveB:{value:s.fieldB},uWaveC:{value:s.fieldC},uWaveD:{value:s.fieldD},uWaveFar:{value:s.far},uWaveGrid:{value:s.grid},uWaveGridN:{value:s.gridN},uWaveFarGrid:{value:s.farGrid},uWaveFarN:{value:s.farN},uWaveDir:{value:s.dir},uWaveBeach:{value:s.beach},uWaveBeachGrid:{value:s.beachGrid},uSunDir:ae.uSunDir,uSunColor:ae.uSunColor,uSkyCube:{value:null},uHasSky:{value:0},uSkyFlip:{value:1},uCloudShadowMap:ae.uCloudShadowMap,uCloudShadowMatrix:ae.uCloudShadowMatrix,uHeightMap:ae.uHeightMap,uHeightBounds:ae.uHeightBounds,uHasHeightMap:{value:0}},n=new Ct.Group;n.name="foam-3d";let i=[],[l,c,h,u]=o.blob,d=(x,w,g)=>{let v={...r,uGrid:{value:new Ct.Vector4(0,0,x,w)},uRing:{value:g}},y=new Ct.Mesh(U3(x,w),new Ct.ShaderMaterial({name:"foam-blobs",uniforms:v,vertexShader:O3,fragmentShader:B3}));y.frustumCulled=!1,n.add(y),i.push({u:v,spacing:x,key:"uGrid"})};l&&d(l,c,new Ct.Vector3(0,c-.15,u)),d(h,u,new Ct.Vector3(l?c-.45:0,u-.1,u));let f=null;if(a&&o.shed[0]){f={...r,...ht,uShed:{value:new Ct.Vector4(0,0,o.shed[0],o.shed[1])},uProjScale:{value:500}};let x=new Ct.Points(V3(o.shed[0],o.shed[1]),new Ct.ShaderMaterial({name:"foam-shed-bubbles",uniforms:f,vertexShader:G3,fragmentShader:I3}));x.frustumCulled=!1,n.add(x),i.push({u:f,spacing:o.shed[0],key:"uShed"})}let p=new Ct.Vector2,m=(x,w,g)=>{for(let y of i){let b=y.u[y.key].value;b.x=Math.round(g.position.x/y.spacing)*y.spacing,b.y=Math.round(g.position.z/y.spacing)*y.spacing}if(f){let y=x.getRenderTarget();f.uProjScale.value=.5*(y?y.height:x.getDrawingBufferSize(p).y)*g.projectionMatrix.elements[5]}let v=ae.uSkyCube.value;r.uSkyCube.value=v,r.uHasSky.value=v?1:0,r.uSkyFlip.value=v&&v.isRenderTargetTexture?1:-1,r.uHasHeightMap.value=ae.uHeightMap.value?1:0};return n.children[0].onBeforeRender=m,n.update=()=>{},n}var Zm,Jm,ev,tv,O3,B3,G3,I3,ov=he(()=>{Lt();As();Po();ks();Ls();rl();cs();ea();Zm={low:{blob:[0,0,.07,9],shed:[0,0]},medium:{blob:[.025,4,.06,10],shed:[.03,3]},high:{blob:[.02,4,.05,11],shed:[.025,3.5]}},Jm=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
`,ev=Jm+La+Bi+Fa+Da+`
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
`,tv=Jm+`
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
`,O3=ev+`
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
`,B3=tv+`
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
`,G3=ev+`
#define SAND_VERTEX
#ifndef C_SAND_DRY
${vt}
#endif
`+Ds+`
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
`,I3=tv+`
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
`});var Qa,wa,ih,sv,rv,nv,iv,lv,cv,hv=he(()=>{As();xo();ks();Ls();Jo();Qa={JET:[.35,.55],RISE:[.45,.35],THICK:[.12,.22],ABSORB:"vec3(0.55, 0.085, 0.12)",SCATTER:8,OPAQUE:20,EXTINCT:2.5,BODY:2.5,GLOW:3},wa=t=>Number.isInteger(t)?t.toFixed(1):String(t),ih=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
`,sv=La+Fa+Da+`
attribute vec4 iA0, iA1, iA2, iB0, iB1, iB2;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uHasHeightMap;
uniform float uProjScale;    // pixels per metre at clip w = 1

const float BR_G = ${wa(9.81)};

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
  l.Te = mix(${wa(ye.CURL[0])}, ${wa(ye.CURL[1])}, l.P) * l.H / max(l.c, 0.5) * (0.8 + 0.4 * n);
  l.v = vec2(mix(${wa(Qa.JET[0])}, ${wa(Qa.JET[1])}, l.P) * l.c * (0.8 + 0.4 * n),
             mix(${wa(Qa.RISE[0])}, ${wa(Qa.RISE[1])}, l.P) * sqrt(BR_G * l.H));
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
`,rv=ih+`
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
`,nv=ih+sv+`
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
  const float FOAM_T = ${wa(.5*nt.PLUME[1]/nt.RISE)};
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
  if (fl <= 1.0) th = l.H * mix(${wa(Qa.THICK[0])}, ${wa(Qa.THICK[1])}, l.P) * (1.0 - 0.65 * fl);
  vLip = vec4(l.a, l.phi - tau, fl, th);
  vWorld = P;
  vLight = vec4(br_sun(P), l.P);
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.0);
  // Fade out where the lip is under a couple of pixels tall, and at the
  // crest, where the sheet leaves the wave's own surface.
  float px = l.H * uProjScale / max(gl_Position.w, 1e-3);
  vMisc = vec2(smoothstep(0.8, 2.5, px) * (tNew > 0.0 ? 1.0 : smoothstep(0.0, 0.12, fl)) * step(0.005, tOld - tNew), l.H);
}
`,iv=rv+Dt+`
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
  vec3 sigA = ${Qa.ABSORB} * (1.0 + turb);
  float behind = smoothstep(-0.05, 0.25, -NdL);          // sun on the other side of the sheet
  // Path of the sun's ray in the water: through the sheet, and for a low sun
  // behind the wave through the crest it comes over.
  // The low sun reaches the middle of the falling curtain through the crest
  // behind it, so the curtain is dark and green-tinted; it reaches the lip's
  // top edge and its thinning tip almost directly, so those glow amber.
  float path = th / max(abs(NdL), 0.2) + behind * ${wa(Qa.BODY)} * vMisc.y * smoothstep(0.05, 0.45, fl) * (1.0 - smoothstep(0.7, 1.0, fl));
  vec3 trans = exp(-(sigA + ${wa(Qa.EXTINCT)}) * path);
  float scat = 1.0 - exp(-${wa(Qa.SCATTER)} * th / NdV);
  // Sand and bubbles scatter all colours alike: part of the light keeps the sun's colour.
  // Ripples on the jet focus the light it passes into streaks along the flight.
  float streak = 0.5 + vnoise3(vec3(vLip.x * 2.2, vLip.y * 6.0, 7.0));
  vec3 glow = sun * mix(trans, vec3(dot(trans, vec3(0.3, 0.5, 0.2))), 0.3) * br_hg(dot(-V, L), 0.75) * scat * mix(0.35, 1.0, behind) * streak * ${wa(Qa.GLOW)};
  vec3 Rrs = vec3(0.0070, 0.0165, 0.0135);
  vec3 tauV = exp(-(sigA + ${wa(Qa.OPAQUE)}) * th / NdV);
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
`,lv=ih+sv+`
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
`,cv=rv+`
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
`});import*as Ve from"./vendor/three-0.187.0/three.module.js";function $3(t){let e=Math.sqrt(t/ye.G);return 1.2*ye.CURL[1]*t/1.5+2.5*e+Math.max(.5*nt.PLUME[1]*t/nt.RISE,1.35*Math.sqrt(t/.3))}function fv(t,{quality:e="high"}={}){let a=uv[e]||uv.high;zo(t);let o=t.gpu(),s={...Pt,uWaveA:{value:o.fieldA},uWaveB:{value:o.fieldB},uWaveC:{value:o.fieldC},uWaveD:{value:o.fieldD},uWaveFar:{value:o.far},uWaveGrid:{value:o.grid},uWaveGridN:{value:o.gridN},uWaveFarGrid:{value:o.farGrid},uWaveFarN:{value:o.farN},uWaveDir:{value:o.dir},uWaveBeach:{value:o.beach},uWaveBeachGrid:{value:o.beachGrid},uSunDir:ae.uSunDir,uSunColor:ae.uSunColor,uSkyCube:{value:null},uHasSky:{value:0},uSkyFlip:{value:1},uCloudShadowMap:ae.uCloudShadowMap,uCloudShadowMatrix:ae.uCloudShadowMatrix,uHeightMap:ae.uHeightMap,uHeightBounds:ae.uHeightBounds,uHasHeightMap:{value:0},uProjScale:{value:500}},r=["iA0","iA1","iA2","iB0","iB1","iB2"],n=r.map(()=>new Ve.InstancedBufferAttribute(new Float32Array(a.seg*4),4).setUsage(Ve.DynamicDrawUsage)),i=new Ve.InstancedBufferGeometry;{let L=a.along+1,B=a.rows+1,T=new Float32Array(L*B*2);for(let E=0;E<B;E++)for(let S=0;S<L;S++)T[(E*L+S)*2]=S/a.along,T[(E*L+S)*2+1]=E/a.rows;let P=[];for(let E=0;E<a.rows;E++)for(let S=0;S<a.along;S++){let k=E*L+S,O=k+1,K=k+L,Z=K+1;P.push(k,K,O,O,K,Z)}i.setAttribute("position",new Ve.BufferAttribute(new Float32Array(L*B*3),3)),i.setAttribute("aSheet",new Ve.BufferAttribute(T,2)),i.setIndex(P)}let l=new Ve.InstancedBufferGeometry;{let L=new Float32Array(a.drops*4),B=2654435769,T=()=>(B^=B<<13,B^=B>>>17,B^=B<<5,(B>>>0)/4294967296);for(let P=0;P<a.drops;P++)L[P*4]=T(),L[P*4+1]=T(),L[P*4+2]=T(),L[P*4+3]=T();l.setAttribute("position",new Ve.BufferAttribute(new Float32Array(a.drops*3),3)),l.setAttribute("aDrop",new Ve.BufferAttribute(L,4))}r.forEach((L,B)=>{i.setAttribute(L,n[B]),l.setAttribute(L,n[B])}),i.instanceCount=l.instanceCount=0;let c={uniforms:s,transparent:!0,premultipliedAlpha:!0,depthWrite:!1},h=new Ve.ShaderMaterial({name:"breaker-lips",vertexShader:nv,fragmentShader:iv,side:Ve.DoubleSide,...c}),u=new Ve.ShaderMaterial({name:"breaker-spray",vertexShader:lv,fragmentShader:cv,...c});h.blending=u.blending=Ve.CustomBlending;for(let L of[h,u])L.blendSrc=Ve.OneFactor,L.blendDst=Ve.OneMinusSrcAlphaFactor,L.blendSrcAlpha=Ve.OneFactor,L.blendDstAlpha=Ve.OneMinusSrcAlphaFactor;let d=new Ve.Mesh(i,h),f=new Ve.Points(l,u);d.name="breaker-lips",f.name="breaker-spray",d.renderOrder=2,f.renderOrder=3;for(let L of[d,f])L.frustumCulled=!1;let p=new Ve.Group;p.name="breakers",p.add(d,f),p.visible=!1;let m=new Ve.Vector2;d.onBeforeRender=(L,B,T)=>{let P=L.getRenderTarget();s.uProjScale.value=.5*(P?P.height:L.getDrawingBufferSize(m).y)*T.projectionMatrix.elements[5];let E=ae.uSkyCube.value;s.uSkyCube.value=E,s.uHasSky.value=E?1:0,s.uSkyFlip.value=E&&E.isRenderTargetTexture?1:-1,s.uHasHeightMap.value=ae.uHeightMap.value?1:0};let x=t,w=x.sea,g=x.profiles,v=g.rows,y=v.map(()=>new Map),b="",A=0,M=0,R=1.5;function _(L,B){return x.crestInfo(v[L].s,B).breaks.map(T=>({m:B,tB:T.tBreak,x:T.brk.x,z:T.brk.z,H:T.Hb,P:T.P,end:T.tBreak+$3(T.Hb)}))}function C(){let L=performance.now()+R;for(let B=0;B<v.length;B++){let T=(M+B)%v.length;for(let[P,E]of y[T])if(E.gen!==A){if(performance.now()>L){M=T;return}E.ev=_(T,P),E.gen=A}}}let I={},z=v.map(L=>g.pk[L.o*Et+3]),G=v.map(L=>g.pk[(L.o+L.n-1)*Et+3]);function U(L,B){let T=y[L].get(B);if(T)return T.ev;let P=_(L,B);return y[L].set(B,{ev:P,gen:A}),P}let W=n.map(L=>L.array),q=new Ve.Frustum,Y=new Ve.Matrix4,j=new Ve.Sphere(new Ve.Vector3,g.ds+7),V=0,ee=[],re=[];function N(L,B,T,P,E){let S=L*4,k=B*3;W[k][S]=P.x,W[k][S+1]=P.z,W[k][S+2]=T.tB,W[k][S+3]=T.H,W[k+1][S]=P.kx,W[k+1][S+1]=P.kz,W[k+1][S+2]=P.c,W[k+1][S+3]=T.P,W[k+2][S]=T.m,W[k+2][S+1]=E,W[k+2][S+2]=0,W[k+2][S+3]=0}function F(L,B){let T=-L.kz,P=L.kx;return P*B<0&&(T=-T,P=-P),{x:L.x+T*g.ds,z:L.z+P*g.ds,kx:L.kx,kz:L.kz,c:L.c}}return p.enabled=!0,p.update=(L,B)=>{if(!p.enabled){V=0,p.visible=!1;return}let T=`${x.epoch}|${x.tideMode}|${x.tideOffset}|${x.sea.energy}|${x.sea.clock.v}`;T!==b&&(b=T,A++),C();let P=B.position.x,E=B.position.z;B.updateMatrixWorld(),q.setFromProjectionMatrix(Y.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse)),j.center.y=x.tide(L),ee.length=0;for(let S=0;S<v.length;S++){let k=v[S];if(Math.abs(k.s-E)>lh||Math.abs(k.xs-P)>lh+250){y[S].size&&y[S].clear();continue}let O=Math.floor(Zo(w,L-8-z[S])),K=Math.floor(Zo(w,L+dv-G[S]))+1;for(let H of y[S].keys())H<O&&y[S].delete(H);let Z=[];for(let H=O;H<=K;H++)for(let X of U(S,H)){if(L<X.tB-dv||L>X.end)continue;let ie=Math.hypot(X.x-P,X.z-E);if(ie>Math.min(lh,150*Math.sqrt(X.H/.1)))continue;let le=x.crestOnRay(k.s,H,L,{});le&&(j.center.x=le.x,j.center.z=le.z,q.intersectsSphere(j)&&Z.push({e:X,pc:le,d:ie,left:!1}))}ee.push({ri:S,here:Z})}re.length=0;for(let S=0;S<ee.length;S++){let k=ee[S],O=ee[S+1]&&ee[S+1].ri===k.ri+1?ee[S+1]:null;for(let K of k.here){let Z=null,H=q3;if(O)for(let X of O.here){if(X.e.m!==K.e.m)continue;let ie=Math.hypot(X.e.x-K.e.x,X.e.z-K.e.z);ie<H&&(H=ie,Z=X)}Z&&(Z.left=!0),(L>=K.e.tB||Z&&L>=Z.e.tB)&&re.push({a:K,b:Z,d:Math.min(K.d,Z?Z.d:K.d)})}}for(let S of ee)for(let k of S.here)!k.left&&L>=k.e.tB&&re.push({a:null,b:k,d:k.d});re.sort((S,k)=>S.d-k.d),V=Math.min(re.length,a.seg);for(let S=0;S<V;S++){let{a:k,b:O}=re[S];k&&O?(N(S,0,k.e,k.pc,1),N(S,1,O.e,O.pc,1)):k?(N(S,0,k.e,k.pc,1),N(S,1,k.e,F(k.pc,1),0)):(N(S,0,O.e,F(O.pc,-1),0),N(S,1,O.e,O.pc,1))}for(let S of n)S.clearUpdateRanges(),S.addUpdateRange(0,V*4),S.needsUpdate=!0;i.instanceCount=l.instanceCount=V,p.visible=V>0},p.programs=L=>[[new Ve.Mesh(i,h),L,null],[new Ve.Points(l,u),L,null]],Object.defineProperty(p,"count",{get:()=>V}),p}var uv,dv,q3,lh,pv=he(()=>{Lt();Jo();Po();fr();hv();uv={low:{seg:48,along:3,rows:10,drops:12},medium:{seg:72,along:4,rows:14,drops:24},high:{seg:96,along:5,rows:18,drops:96}},dv=1.5,q3=20,lh=650});import*as Ne from"./vendor/three-0.187.0/three.module.js";function xv(t,e,{quality:a="high"}={}){let{n:o,dx:s,env:r}=mv[a]||mv.high,n=o*s,l={type:t.extensions.has("OES_texture_float_linear")?Ne.FloatType:Ne.HalfFloatType,format:Ne.RGFormat,minFilter:Ne.LinearFilter,magFilter:Ne.LinearFilter,wrapS:Ne.ClampToEdgeWrapping,wrapT:Ne.ClampToEdgeWrapping,depthBuffer:!1,generateMipmaps:!1},c=[new Ne.WebGLRenderTarget(o,o,l),new Ne.WebGLRenderTarget(o,o,l)],h=new Ne.WebGLRenderTarget(r,r,{count:2,type:Ne.HalfFloatType,minFilter:Ne.LinearFilter,magFilter:Ne.LinearFilter,depthBuffer:!1}),u=new Ne.WebGLRenderTarget(o,o,{type:Ne.HalfFloatType,minFilter:Ne.LinearMipmapLinearFilter,magFilter:Ne.LinearFilter,generateMipmaps:!0,depthBuffer:!1});u.texture.name="ripples";let d=e.gpu(),f=new Ne.Vector4(0,0,n,s),p={value:0},m=(N,F)=>new Ne.ShaderMaterial({glslVersion:Ne.GLSL3,vertexShader:Rf,fragmentShader:N,uniforms:F,depthTest:!1,depthWrite:!1,toneMapped:!1});zo(e);let x=m(Af(La+Ar+yr),{...Pt,uWaveTime:p,uRpTile:{value:f},uRpSpacing:{value:tp(a)},...xi(et.WIND.toward),uWaveA:{value:d.fieldA},uWaveB:{value:d.fieldB},uWaveC:{value:d.fieldC},uWaveD:{value:d.fieldD},uWaveFar:{value:d.far},uWaveGrid:{value:d.grid},uWaveGridN:{value:d.gridN},uWaveFarGrid:{value:d.farGrid},uWaveFarN:{value:d.farN},uWaveDir:{value:d.dir},uWaveBeach:{value:d.beach},uWaveBeachGrid:{value:d.beachGrid}});x.name="ripples-env";let w={uState:{value:null},uEnvA:{value:h.textures[0]},uEnvB:{value:h.textures[1]},uRpTile:{value:f},uRpStep:{value:new Ne.Vector4},uRpGain:{value:gv.clone()},uRpParams:{value:K3.clone()},uRpBody:{value:new Ne.Vector4},uRpSteps:{value:[0,1,2,3].map(()=>new Ne.Vector4)}},g=m(Mf,w);g.name="ripples-step";let v={uState:{value:null},uEnvA:{value:h.textures[0]},uRpTile:{value:f}},y=m(Cf,v);y.name="ripples-out";let b=new Ne.Mesh(new Ne.PlaneGeometry(2,2),x);b.frustumCulled=!1;let A=new Ne.Scene;A.add(b);let M=new Ne.OrthographicCamera(-1,1,1,-1,0,1),R=(N,F)=>{b.material=N,t.setRenderTarget(F),t.render(A,M)},_=new Ne.Color,[C,I]=Ao,z=0,G=0,U=0,W=!0,q=0,Y=0,j=!0,V=[],ee=(N,F)=>{if(F<C-20||F>I+20)return!1;let L=e.shoreAt(F)[3];return N<L+22&&N+n>L-150},re={target:u,env:h.textures[1],envMargin:h.textures[0],tile:f,body:w.uRpBody.value,gain:w.uRpGain.value,params:w.uRpParams.value,lastMs:0,active:!1,steps:0,step(N,F,L=.012){V.length>=4&&V.shift(),V.push([N,F,L])},get enabled(){return j},set enabled(N){j=N,N||($a.uRippleTile.value.w=0,W=!0)},update(N,F,L){let B=performance.now(),T=$a.uRippleTile.value,P=F.position,E=P.x,S=P.z,k=Math.round(E/s)-o/2,O=Math.round(S/s)-o/2,K=P.y,Z=go();if(w.uRpGain.value.w=gv.w*(Z/ro)*Math.min(Math.max((Z-1)/1.2,0),1),re.active=j&&K<30&&(ee(k*s,S)||K<e.tide(L)+3),!re.active){T.w=0,W=!0,q=L,re.steps=0,V.length=0,re.lastMs=performance.now()-B;return}let H=k-G,X=O-U;G=k,U=O,f.set(G*s,U*s,n,s);let ie=L-q;q=L;let le,Q,te=N.getRenderTarget();if(W||ie<0||ie>.5||Math.abs(H)>=o/2||Math.abs(X)>=o/2){N.getClearColor(_);let Ee=N.getClearAlpha();N.setClearColor(0,0);for(let Fe of c)N.setRenderTarget(Fe),N.clear(!0,!1,!1);N.setClearColor(_,Ee),W=!1,Y=0,H=X=0,le=vv,Q=L-(vv-1)*Hr}else Y+=ie,le=Math.min(Math.floor(Y/Hr),ch),Y=le===ch?0:Y-le*Hr,Q=L-(le-1)*Hr;let ne=le>ch;p.value=ne?Q:L,R(x,h);let pe=w.uRpSteps.value;for(let Ee=0;Ee<le;Ee++){let Fe=Q+Ee*Hr;ne&&Ee>0&&Ee%j3===0&&(p.value=Fe,R(x,h));for(let se=0;se<4;se++){let xe=V[se];xe?pe[se].set(xe[0],xe[1],0,xe[2]):pe[se].set(0,0,0,0)}V.length=0,w.uState.value=c[z].texture,w.uRpStep.value.set(Hr,Fe,Ee===0?H:0,Ee===0?X:0),z^=1,R(g,c[z])}le===0&&(H||X)&&(w.uState.value=c[z].texture,w.uRpStep.value.set(0,L,H,X),z^=1,R(g,c[z])),v.uState.value=c[z].texture,R(y,u),N.setRenderTarget(te),$a.uRippleTex.value=u.texture,T.set(G*s,U*s,n,1-Ne.MathUtils.smoothstep(K,12,30)),re.steps=le,re.lastMs=performance.now()-B},dispose(){for(let N of[...c,h,u])N.dispose();for(let N of[x,g,y])N.dispose();b.geometry.dispose(),$a.uRippleTile.value.w=0}};return re}var mv,Hr,ch,vv,j3,gv,K3,wv=he(()=>{Rt();As();Cr();pl();es();Ho();Po();is();mv={high:{n:1024,dx:.035,env:192},medium:{n:768,dx:.045,env:160},low:{n:512,dx:.06,env:128}},Hr=1/60,ch=3,vv=60,j3=10,gv=new Ne.Vector4(6,12,6,1.4),K3=new Ne.Vector4(12e-7,.0012,0,40)});import*as dt from"./vendor/three-0.187.0/three.module.js";function ty(t,e){let a=(t-1)/2,o=e*a,s=5;for(let i=0;i<50;i++)s=Math.asinh(X3*s/o);let r=o/s,n=new Float32Array(t);for(let i=0;i<t;i++)n[i]=r*Math.sinh(s*(i/a-1));return{v:n,A:r}}function ay(t,e){let{v:a,A:o}=ty(t,e),s=new Float32Array(t*t*3),r=new Float32Array(t*t);for(let l=0;l<t;l++)for(let c=0;c<t;c++){let h=l*t+c;s[h*3]=a[c],s[h*3+2]=a[l];let u=Math.max(Math.abs(a[c]),Math.abs(a[l]))/o;r[h]=e*Math.sqrt(1+u*u)}let n=[];for(let l=0;l<t-1;l++)for(let c=0;c<t-1;c++){let h=Math.max(a[c],Math.min(0,a[c+1])),u=Math.max(a[l],Math.min(0,a[l+1]));if(Math.hypot(h,u)>Y3)continue;let d=l*t+c,f=d+1,p=d+t,m=p+1;n.push(d,p,f,f,p,m)}let i=new dt.BufferGeometry;return i.setAttribute("position",new dt.BufferAttribute(s,3)),i.setAttribute("aSpacing",new dt.BufferAttribute(r,1)),i.setIndex(new dt.BufferAttribute(new Uint32Array(n),1)),{geometry:i,A:o}}function Sv(t,e,{quality:a="high"}={}){let[o,s]=bv[a]||bv.high,{geometry:r,A:n}=ay(o,s),i=e.material.uniforms,l={uNearOrigin:{value:new dt.Vector2},uNearWarp:{value:new dt.Vector2(s,n)},uNearLensTile:{value:new dt.Vector4(0,0,Nr,0)}},c=new dt.ShaderMaterial({name:"ocean-near",uniforms:{...i,...l},vertexShader:hl,fragmentShader:ul,defines:{OCEAN_NEAR:""},transparent:e.material.transparent,premultipliedAlpha:!0,blending:e.material.blending,blendSrc:e.material.blendSrc,blendDst:e.material.blendDst,blendSrcAlpha:e.material.blendSrcAlpha,blendDstAlpha:e.material.blendDstAlpha,depthWrite:!0}),h=new dt.Mesh(r,c);h.name="ocean-near",h.frustumCulled=!1,h.visible=!1,h.renderOrder=e.renderOrder-1,h.onBeforeRender=(...v)=>e.onBeforeRender(...v);let u=new dt.WebGLRenderTarget(Fl,Fl,{type:dt.FloatType,format:dt.RGBAFormat,minFilter:dt.NearestFilter,magFilter:dt.NearestFilter,depthBuffer:!1,generateMipmaps:!1});u.texture.name="ocean-near-lens";let d=new dt.ShaderMaterial({name:"ocean-near-lens",uniforms:{...i,...l},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:ep,depthTest:!1,depthWrite:!1,toneMapped:!1}),f=new dt.BufferGeometry;f.setAttribute("position",new dt.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));let p=new dt.Mesh(f,d);p.frustumCulled=!1;let m=new dt.OrthographicCamera(-1,1,1,-1,0,1),x=i.uNearPatch.value,w=2*s,g={mesh:h,geometry:r,uniforms:l,lens:u.texture,lensTile:l.uNearLensTile.value,enabled:!0,get active(){return x.w>.5},get weight(){return x.z},update(v,y){let b=v.position,A=b.y-y,M=g.enabled?yv(J3,ey,A)*(1-yv(Z3,Q3,A)):0;if(x.set(b.x,b.z,M,M>0?1:0),h.visible=M>0,l.uNearLensTile.value.w=0,M<=0)return;l.uNearOrigin.value.set(Math.round(b.x/w)*w,Math.round(b.z/w)*w),l.uNearLensTile.value.set((Math.round(b.x/Nr)-Fl/2)*Nr,(Math.round(b.z/Nr)-Fl/2)*Nr,Nr,1);let R=t.getRenderTarget();t.setRenderTarget(u),t.render(p,m),t.setRenderTarget(R)},programs:()=>[[p,m,null]],dispose(){u.dispose(),r.dispose(),f.dispose(),c.dispose(),d.dispose()}};return g}var bv,X3,Y3,Fl,Nr,Q3,Z3,J3,ey,yv,Ev=he(()=>{Cr();bv={high:[257,.025],medium:[193,.035],low:[129,.05]},X3=7.5,Y3=7.2,Fl=128,Nr=.0125,Q3=1.2,Z3=.6,J3=-6,ey=-4,yv=(t,e,a)=>{let o=Math.min(Math.max((a-t)/(e-t),0),1);return o*o*(3-2*o)}});var Za,Wr,hh,_v,oy,Tv,Rv,yo,Av,Mv,Cv,uh,kv,Lv,Fv,Dv,zv,Pv,Hv=he(()=>{is();ks();xo();Cr();vc();Za=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
`,Wr=Ji+`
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
uniform sampler2D uUwLens;   // the near patch's surface y (m) in .x over a square about the camera (nearPatch.js)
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
  return wv_lensSurface(uUwLens, uUwLensTile, xz, uw_surfaceAt(xz));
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
`,hh=`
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
`,_v=`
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
`,oy=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Tv=Za+Dt+`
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
`,Rv=Za+Dt+wo+_v+`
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
`,yo=oy,Av=Za+hh+`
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
`,Mv=Za+Fa+Wr+hh+`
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
`,Cv=Za+xc+Wr+`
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
`,uh=Za+Dt+Fa+wo+Wr+_v+Mr+`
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
`,kv=Za+Wr+hh+`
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
`,Lv=Za+Wr+`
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
`,Fv=Za+`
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
`,Dv=Za+Dt+`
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
`,zv=Za+`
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
`,Pv=Za+Wr+`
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
`});import*as oe from"./vendor/three-0.187.0/three.module.js";function fs(t){let e=new oe.Mesh(Wv,t);return e.frustumCulled=!1,e}function mh(t,e,a,o){let s=Math.hypot(e,1,a),r=-e/s,n=1/s,i=-a/s,l=-t.x,c=-t.y,h=-t.z,u=1/Or,d=r*l+n*c+i*h,f=1-u*u*(1-d*d),p=u*d+Math.sqrt(Math.max(f,0)),m=u*l-p*r,x=u*c-p*n,w=u*h-p*i;return o[0]=m/-x,o[1]=w/-x,o}function Ov({renderer:t,scene:e,camera:a,ocean:o,near:s,ripples:r,waveField:n,sceneTarget:i,land:l,quality:c="high"}){let h=Nv[c]||Nv.high,u={uUwC:{value:dh.c.clone()},uUwB:{value:dh.b.clone()},uUwKd:{value:dh.kd.clone()},uUwSun:{value:new oe.Vector3},uUwSunDir:{value:new oe.Vector3(0,-1,0)},uUwLevel:{value:0},uUwGradMax:{value:ny},uUwTide:{value:0},uUwEnv:{value:r.env},uUwEnvTile:{value:new oe.Vector4(0,0,1,0)},uUwLens:{value:s.lens},uUwLensTile:{value:s.lensTile},uSkyCube:ae.uSkyCube,uSkyFlip:{value:1},uUwSkyLod:{value:6},uUwCurvTile:{value:new oe.Vector4(0,0,Dl,Dl/h.curv)},uUwFocusA:{value:new oe.Vector4(1,0,0,1)},uUwFocusO:{value:new oe.Vector2}},d=new oe.WebGLRenderTarget(512,512,{type:oe.HalfFloatType,minFilter:oe.LinearMipmapLinearFilter,magFilter:oe.LinearFilter,wrapS:oe.RepeatWrapping,wrapT:oe.RepeatWrapping,generateMipmaps:!0,depthBuffer:!1});d.texture.name="underwater-wave-patch",u.uUwPatch={value:d.texture},u.uUwPatchSize={value:4},u.uUwWindDir={value:et.WIND.toward*Math.PI/180};let f=1,p=.25;u.uUwCausticGain={value:f},u.uUwSlopeGain={value:p},u.uUwNear={value:.3};let m=new oe.ShaderMaterial({name:"underwater-wave-patch",vertexShader:yo,fragmentShader:Tv,uniforms:u,depthTest:!1,depthWrite:!1,toneMapped:!1}),x=fs(m),w=!1,g=new oe.WebGLRenderTarget(h.curv,h.curv,{type:oe.HalfFloatType,minFilter:oe.LinearMipmapLinearFilter,magFilter:oe.LinearFilter,generateMipmaps:!0,depthBuffer:!1});g.texture.name="underwater-curvature",u.uUwCurv={value:g.texture};let v=o.material.uniforms,y=new oe.ShaderMaterial({name:"underwater-curvature",vertexShader:yo,fragmentShader:Rv,uniforms:{...u,...$a,uWaveTime:v.uWaveTime},depthTest:!1,depthWrite:!1,toneMapped:!1}),b=fs(y),A=new oe.WebGLRenderTarget(32,1,{type:oe.FloatType,depthBuffer:!1});u.uUwFocusMean={value:A.texture};let M=new oe.ShaderMaterial({name:"underwater-focus-mean",vertexShader:yo,fragmentShader:Av,uniforms:u,depthTest:!1,depthWrite:!1,toneMapped:!1}),R=fs(M),_=new oe.WebGLRenderTarget(128,1,{type:oe.FloatType,depthBuffer:!1});u.uUwHorizon={value:_.texture};let C=new oe.ShaderMaterial({name:"underwater-horizon",vertexShader:yo,fragmentShader:zv,uniforms:{uHeightMap:ae.uHeightMap,uHeightBounds:ae.uHeightBounds,uCamPos:{value:new oe.Vector3},uUwLevel:u.uUwLevel},depthTest:!1,depthWrite:!1,toneMapped:!1}),I=fs(C),z=new oe.Vector3(1e9,0,0),G=new oe.WebGLRenderTarget(1,1,{type:oe.FloatType,depthBuffer:!1}),U=new oe.ShaderMaterial({name:"underwater-probe",vertexShader:yo,fragmentShader:Pv,uniforms:{...u,uCamPos:{value:new oe.Vector3},uReach:{value:.45}},depthTest:!1,depthWrite:!1,toneMapped:!1}),W=fs(U),q=new Float32Array(4),Y={pending:!1,valid:!1,c:0,lo:0,hi:0,at:new oe.Vector3(1e9,0,0)},j=new oe.ShaderMaterial({name:"ocean-under",vertexShader:cl,fragmentShader:uh,uniforms:{...v,...u},defines:{OCEAN_UNDER:""},side:oe.BackSide}),V=new oe.Mesh(o.geometry,j);V.name="ocean-under",V.frustumCulled=!1,V.visible=!1,V.onBeforeRender=(...ce)=>o.onBeforeRender(...ce),e.add(V);let ee=new oe.ShaderMaterial({name:"ocean-near-under",vertexShader:hl,fragmentShader:uh,uniforms:{...v,...s.uniforms,...u},defines:{OCEAN_UNDER:"",OCEAN_NEAR:""},side:oe.BackSide}),re=new oe.Mesh(s.geometry,ee);re.name="ocean-near-under",re.frustumCulled=!1,re.visible=!1,re.onBeforeRender=(...ce)=>o.onBeforeRender(...ce),e.add(re);let N=new oe.WebGLRenderTarget(1,1,{depthTexture:new oe.DepthTexture(1,1,oe.FloatType)});N.depthTexture.format=oe.DepthFormat;let F=new oe.Vector2(1,1),L={...u,tDepth:{value:N.depthTexture},uProjInv:{value:new oe.Matrix4},uCamWorld:{value:new oe.Matrix4},uSunDir:ae.uSunDir,uSunColor:ae.uSunColor,uCloudShadowMap:ae.uCloudShadowMap,uCloudShadowMatrix:ae.uCloudShadowMatrix,uRes:{value:F},uFarOk:{value:0},uUwEnvMargin:{value:r.envMargin},uCamPos:{value:new oe.Vector3}},B=new oe.ShaderMaterial({name:"underwater-caustics",vertexShader:yo,fragmentShader:Mv,uniforms:L,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:oe.CustomBlending,blendEquation:oe.AddEquation,blendSrc:oe.DstColorFactor,blendDst:oe.ZeroFactor,blendSrcAlpha:oe.ZeroFactor,blendDstAlpha:oe.OneFactor}),T=fs(B);T.name="underwater-caustics",T.renderOrder=-1e6,T.visible=!1;let P=!1,E=ce=>{let ue=ce.getRenderTarget();ue!==i||P||(ce.copyTextureToTexture(i.depthTexture,N.depthTexture),ce.setRenderTarget(ue),P=!0)};T.onBeforeRender=E,e.add(T);let S=new oe.ShaderMaterial({name:"underwater-column-tint",vertexShader:yo,fragmentShader:Cv,uniforms:{...u,tDepth:L.tDepth,uProjInv:L.uProjInv,uCamWorld:L.uCamWorld,uCamPos:L.uCamPos,uRes:L.uRes},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:oe.CustomBlending,blendEquation:oe.AddEquation,blendSrc:oe.DstColorFactor,blendDst:oe.ZeroFactor,blendSrcAlpha:oe.ZeroFactor,blendDstAlpha:oe.OneFactor}),k=fs(S);k.name="underwater-column-tint",k.renderOrder=-2e6,k.onBeforeRender=E,e.add(k);let O=new oe.ShaderMaterial({name:"underwater-composite",vertexShader:yo,fragmentShader:kv,uniforms:{...u,tColor:{value:null},tDepth:{value:null},uProjInv:L.uProjInv,uCamWorld:L.uCamWorld,uCamPos:{value:new oe.Vector3},uNear:{value:.3},uFar:{value:1e3},uSubmerged:{value:0},uShafts:{value:1.4}},depthTest:!1,depthWrite:!1,toneMapped:!1,blending:oe.CustomBlending,blendEquation:oe.AddEquation,blendSrc:oe.OneFactor,blendDst:oe.OneMinusSrcAlphaFactor,blendSrcAlpha:oe.OneFactor,blendDstAlpha:oe.OneMinusSrcAlphaFactor}),K=fs(O),Z=new oe.BufferGeometry;{let ce=h.particles,ue=new Float32Array(ce*4),Ce=625341585,Le=()=>(Ce^=Ce<<13,Ce^=Ce>>>17,Ce^=Ce<<5,(Ce>>>0)/4294967296);for(let Me=0;Me<ce*4;Me++)ue[Me]=Le();for(let Me=0;Me<ce;Me++)ue[Me*4+3]=Math.pow(ue[Me*4+3],3);Z.setAttribute("aSeed",new oe.BufferAttribute(ue,4)),Z.setAttribute("position",new oe.BufferAttribute(new Float32Array(ce*3),3))}let H=new oe.ShaderMaterial({name:"underwater-particles",vertexShader:Lv,fragmentShader:Fv,uniforms:{...u,tDepth:O.uniforms.tDepth,uRes:{value:new oe.Vector2(1,1)},uNear:O.uniforms.uNear,uFar:O.uniforms.uFar,uTime:{value:0},uBox:{value:7},uSway:{value:new oe.Vector2},uSwayW:{value:.6}},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:oe.CustomBlending,blendEquation:oe.AddEquation,blendSrc:oe.OneFactor,blendDst:oe.OneFactor}),X=new oe.Points(Z,H);X.frustumCulled=!1;let ie=new oe.Scene;ie.add(X);let le=new oe.ShaderMaterial({name:"underwater-lens",vertexShader:yo,fragmentShader:Dv,uniforms:{tDiffuse:{value:null},uAge:{value:0},uSeed:{value:1},uAspect:{value:new oe.Vector2(1,1)},uDrops:{value:Array.from({length:ph},()=>new oe.Vector4)},uTrails:{value:Array.from({length:ph},()=>new oe.Vector4)}},depthTest:!1,depthWrite:!1,toneMapped:!1});class Q extends qt{constructor(){super(),this.enabled=!1,this.quad=new Jt(le)}render(ue,Ce,Le){le.uniforms.tDiffuse.value=Le.texture,le.uniforms.uAspect.value.set(Le.width/Le.height,1),ue.setRenderTarget(this.renderToScreen?null:Ce),this.quad.render(ue)}dispose(){this.quad.dispose()}}let te=new Q,ne=Array.from({length:ph},()=>({x:0,y:0,r:0,a:0,vx:0,vy:0,hold:0,grow:0,tx:0,ty:0,ta:0})),pe=1,Ee=()=>(pe=pe*16807%2147483647,pe/2147483647),Fe=new oe.Quaternion,se=new oe.Quaternion,xe=new oe.Vector3,fe=new oe.Vector3,_e=new oe.Vector3,Pe={x:0,y:0},Qe=ce=>{pe=1+Math.floor(Math.random()*1e6);for(let ue of ne)ue.x=Ee()*ce,ue.y=Ee(),ue.r=.012+.035*Ee()*Ee(),ue.a=1,ue.vx=ue.vy=0,ue.hold=.2+1*Ee(),ue.grow=.006*Ee(),ue.tx=ue.x,ue.ty=ue.y,ue.ta=0},Ye=(ce,ue,Ce)=>{xe.set(0,-1,0).applyQuaternion(se.copy(a.quaternion).invert());let Le=Math.hypot(xe.x,xe.y)||1,Me=xe.x/Le,ot=xe.y/Le;se.copy(Fe).invert().multiply(a.quaternion);let He=2*Math.acos(Math.min(1,Math.abs(se.w))),Ze=He>1e-6?1/Math.sin(He/2):0,Je=a.fov*Math.PI/180,bt=ce>0?se.y*Ze*He/ce/Je:0,Bt=ce>0?se.x*Ze*He/ce/Je:0;fe.copy(a.position).sub(_e).applyQuaternion(se.copy(a.quaternion).invert());let Ba=ce>0?fe.x/ce:0,fo=1-Math.exp(-ce/.4);Pe.x+=(.15*bt-.02*Ba-Pe.x)*fo,Pe.y+=(-.15*Bt-Pe.y)*fo;for(let be of ne){if(be.a<=0)continue;be.r+=be.grow*ce,be.hold-=ce;let pt=be.hold<=0&&be.r>.017,yt=pt?.08+3*(be.r-.017):0;pt&&be.ta<=0&&(be.tx=be.x,be.ty=be.y),be.vx+=(Me*yt-be.vx)*Math.min(1,ce*6),be.vy+=(ot*yt-be.vy)*Math.min(1,ce*6),be.x+=(be.vx+Pe.x)*ce,be.y+=(be.vy+Pe.y)*ce,pt&&(be.ta=Math.min(1,be.ta+ce*2),be.r-=.004*yt*ce*10,Ee()<ce*.8&&(be.hold=.3+Ee(),be.grow=.002*Ee())),be.ta=Math.max(0,be.ta-ce*(pt?0:.35));let _a=.0022*(1+2*Math.min(Ce,1));be.r-=_a*ce,be.r<.006&&(be.a=Math.max(0,be.a-ce*2)),(be.y<-.1||be.x<-.1||be.x>ue+.1||be.y>1.1)&&(be.a=0)}let ao=le.uniforms;ne.forEach((be,pt)=>{ao.uDrops.value[pt].set(be.x,be.y,Math.max(be.r,.004),be.a),ao.uTrails.value[pt].set(be.tx,be.ty,Math.max(be.r*.35,.003),be.ta*be.a)})},ke=new oe.Vector3,Ue=new oe.Vector3,$=[0,0],ve=[0,0],me=[],D=0,J=!1,de=fh,we=null,ge={state:"air",enabled:!0,caustics:!0,get shafts(){return O.uniforms.uShafts.value},set shafts(ce){O.uniforms.uShafts.value=ce},particles:!0,lensPass:te,surfaceAtCamera:null,get cameraUnder(){return J},get lensAge(){return de},uniforms:u,materials:{surface:j,caustics:B,composite:O,particles:H,curvature:y},setSize(ce,ue){N.setSize(ce,ue),t.initRenderTarget(N),F.set(ce,ue),H.uniforms.uRes.value.set(ce,ue)},beforeRipples(ce){let ue=a.position;if(ce>0){let Me=Math.hypot(ue.x-ke.x,ue.z-ke.z)/ce;D+=(Math.min(Me,5)-D)*Math.min(1,ce*4)}ke.copy(ue);let Ce=ge.surfaceAtCamera,Le=ge.enabled&&Ce!=null&&ue.y-1.6<Ce&&ue.y+.15>Ce;r.body.set(ue.x,ue.z,.22,Le?1.5+6*D:0)},update(ce,ue){let Ce=go(),Le=Math.sqrt(Ce/ro)*Math.min(Math.max((Ce-1)/1.2,0),1);u.uUwCausticGain.value=f*Le,u.uUwSlopeGain.value=p*Le;let Me=a.position,ot=r.active,He=r.tile;u.uUwEnvTile.value.set(He.x,He.y,He.z,ot?1:0);let Ze=ws+(iy-ws)*s.weight;a.near!==Ze&&(a.near=Ze,a.updateProjectionMatrix()),u.uUwNear.value=a.near;let Je=n.tide(ce),bt=Y.valid&&Y.at.distanceTo(Me)<.3,Bt;if(!ge.enabled)Bt="air";else if(!ot)Bt=Me.y>Je+3?"air":"mixed";else if(!Y.valid||Y.at.distanceTo(Me)>3)Bt=Me.y>Je+3?"air":"mixed";else{let rt=ry+.5*Y.at.distanceTo(Me);Bt=Me.y>Y.hi+rt?"air":Me.y<Y.lo-rt?"under":"mixed"}ge.state=Bt,ge.surfaceAtCamera=ot?Y.valid?Y.c:null:Je,u.uUwLevel.value=n.levelAt(Me.z,ce),u.uUwTide.value=Je;let Ba=bt||!ot,fo=Ba&&Me.y<ge.surfaceAtCamera,ao=Me.distanceTo(Ue)>1;Ue.copy(Me);let be=a.aspect||1;ao?de=fh:J&&!fo&&Ba&&(de=0,le.uniforms.uSeed.value=1+Math.floor(Math.random()*1e3),Qe(be)),(Ba||ao)&&(J=fo),de+=ue,te.enabled=ge.enabled&&de<fh&&!J,le.uniforms.uAge.value=de,te.enabled&&Ye(ue,be,D),Fe.copy(a.quaternion),_e.copy(Me);let pt=ae.uSunDir.value,yt=Math.max(pt.y,0),_a=Math.sqrt(1-yt*yt)/Or,ua=Math.sqrt(1-_a*_a),ms=0;if(yt>1e-4){let rt=(yt-Or*ua)/(yt+Or*ua),Ta=(Or*yt-ua)/(Or*yt+ua);ms=1-.5*(rt*rt+Ta*Ta)}let vs=ae.uSunColor.value,gs=ms*yt/ua;u.uUwSun.value.set(vs.r*gs,vs.g*gs,vs.b*gs);let po=Math.hypot(pt.x,pt.z)||1;u.uUwSunDir.value.set(-pt.x/po*_a,-ua,-pt.z/po*_a);let Ga=.001;mh(pt,0,0,$),u.uUwFocusO.value.set(-$[0],-$[1]);let st=u.uUwFocusA.value;mh(pt,Ga,0,ve),st.x=(ve[0]-$[0])/Ga,st.y=(ve[1]-$[1])/Ga,mh(pt,0,Ga,ve),st.z=(ve[0]-$[0])/Ga,st.w=(ve[1]-$[1])/Ga;let ft=ae.uSkyCube.value,St=ft&&(ft.image&&ft.image.width||ft.width);u.uUwSkyLod.value=St?Math.max(Math.log2(St)-2,0):0,u.uSkyFlip.value=ft&&ft.isRenderTargetTexture?1:-1,ht.uSandUnderwater.value=ge.enabled&&J&&Bt!=="air"?ge.surfaceAtCamera??Je:-1e4,ht.uSandWaterEnv.value=r.env,ht.uSandWaterTile.value.copy(u.uUwEnvTile.value),ht.uSandWaterLens.value=s.lens,ht.uSandWaterLensTile.value.copy(s.lensTile),ge.enabled?ht.uSandWaterLevel.value.set(u.uUwLevel.value,Je):ht.uSandWaterLevel.value.set(-1e4,-1e4),ge.enabled||(ht.uSandWaterTile.value.w=ht.uSandWaterLensTile.value.w=0);let Vt=ge.enabled&&ge.caustics&&(ot&&$a.uRippleTile.value.w>0&&Me.y-Je<30||Bt!=="air");if(T.visible=Vt,k.visible=ge.enabled&&Bt==="air",P=!1,L.uFarOk.value=Bt==="air"?0:1,V.visible=Bt!=="air",re.visible=V.visible&&s.active,Vt||Bt!=="air"){let rt=Dl/h.curv,Ta=Me.x,oo=Me.z;u.uUwCurvTile.value.set((Math.round(Ta/rt)-h.curv/2)*rt,(Math.round(oo/rt)-h.curv/2)*rt,Dl,rt);let Bo=t.getRenderTarget();w||(t.setRenderTarget(d),t.render(x,Oa),w=!0),t.setRenderTarget(g),t.render(b,Oa),t.setRenderTarget(A),t.render(R,Oa),Bt!=="air"&&ae.uHeightMap.value&&z.distanceTo(Me)>2&&(C.uniforms.uCamPos.value.copy(Me),z.copy(Me),t.setRenderTarget(_),t.render(I,Oa)),t.setRenderTarget(Bo)}if(ot&&ge.enabled&&Me.y<Je+3&&!Y.pending){U.uniforms.uCamPos.value.copy(Me);let rt=t.getRenderTarget();t.setRenderTarget(G),t.render(W,Oa),t.setRenderTarget(rt),Y.pending=!0;let Ta=Me.clone();t.readRenderTargetPixelsAsync(G,0,0,1,1,q).then(()=>{Y.valid=q[3]>.5,Y.c=q[0],Y.lo=q[1],Y.hi=q[2],Y.at.copy(Ta)}).catch(()=>{}).finally(()=>{Y.pending=!1})}else ot||(Y.valid=!1);let kt=H.uniforms;kt.uTime.value=ce;let ra=n.dirDeg*Math.PI/180;kt.uSway.value.set(Math.sin(ra)*.25,-Math.cos(ra)*.25)},beginFrame(){if(ge.state==="under"){me.length=0;for(let ce of l)ce.visible&&(ce.visible=!1,me.push(ce));we=a.far,a.far=sy,a.updateProjectionMatrix()}},endFrame(){for(let ce of me)ce.visible=!0;me.length=0,we!=null&&(a.far=we,a.updateProjectionMatrix(),we=null)},composite(ce,ue,Ce){if(ge.state==="air")return;let Le=O.uniforms;a.updateMatrixWorld(),Le.tColor.value=ue.texture,Le.tDepth.value=ue.depthTexture,Le.uCamPos.value.setFromMatrixPosition(a.matrixWorld),Le.uNear.value=a.near,Le.uFar.value=a.far,Le.uSubmerged.value=ge.state==="under"?1:0;let Me=ce.getRenderTarget(),ot=ce.autoClear;ce.autoClear=!1,ce.setRenderTarget(Ce),ce.render(K,Oa),ge.particles&&ce.render(ie,a),ce.setRenderTarget(Me),ce.autoClear=ot},invalidate(){w=!1,z.set(1e9,0,0)},setCamera(){a.updateMatrixWorld(),L.uProjInv.value.copy(a.projectionMatrixInverse),L.uCamWorld.value.copy(a.matrixWorld),L.uCamPos.value.setFromMatrixPosition(a.matrixWorld)},programs(){return[[V,a,e],[re,a,e],[T,a,e],[k,a,e],[x,Oa,null],[b,Oa,null],[R,Oa,null],[I,Oa,null],[W,Oa,null],[K,Oa,null],[X,a,ie],[te.quad._mesh,Oa,null]]},dispose(){for(let ce of[d,g,A,_,G,N])ce.dispose();for(let ce of[S,m,y,M,C,U,j,ee,B,O,H,le])ce.dispose();Z.dispose(),e.remove(V,re,T,k)}};return ge}var Or,dh,Nv,Dl,sy,ry,fh,ph,ny,iy,Wv,Oa,Bv=he(()=>{lo();Lt();Cr();is();es();Ho();cs();Hv();Or=1.333,dh={c:new oe.Vector3(.95,.64,.74),b:new oe.Vector3(.42,.42,.4),kd:new oe.Vector3(.6,.2,.28)},Nv={high:{curv:1024,particles:5e3},medium:{curv:768,particles:3500},low:{curv:512,particles:2e3}},Dl=28,sy=60,ry=.3,fh=7,ph=18,ny=6,iy=.1,Wv=new oe.BufferGeometry;Wv.setAttribute("position",new oe.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));Oa=new oe.OrthographicCamera(-1,1,1,-1,0,1)});var Us,vh=he(()=>{Ho();Us=`
${Hf()}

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
`});import*as eo from"./vendor/three-0.187.0/three.module.js";function cy(){return zl||(zl=new eo.BufferGeometry,zl.setAttribute("position",new eo.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))),zl}var ly,zl,Ja,Pl=he(()=>{ly=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,zl=null;Ja=class{constructor(e,a,{defines:o={},blending:s=eo.NoBlending}={}){this.material=new eo.ShaderMaterial({vertexShader:ly,fragmentShader:e,uniforms:a,defines:o,depthTest:!1,depthWrite:!1,blending:s,toneMapped:!1}),this.mesh=new eo.Mesh(cy(),this.material),this.mesh.frustumCulled=!1,this.camera=new eo.OrthographicCamera(-1,1,1,-1,0,1)}get uniforms(){return this.material.uniforms}render(e,a,o=0){let s=e.getRenderTarget(),r=e.getActiveCubeFace(),n=e.getActiveMipmapLevel(),i=e.autoClear;e.autoClear=!1,e.setRenderTarget(a,o),e.render(this.mesh,this.camera),e.setRenderTarget(s,r,n),e.autoClear=i}dispose(){this.material.dispose()}}});import*as to from"./vendor/three-0.187.0/three.module.js";function Gv(t,e){return new to.WebGLRenderTarget(t,e,{type:to.FloatType,format:to.RGBAFormat,depthBuffer:!1,minFilter:to.LinearFilter,magFilter:to.LinearFilter,wrapS:to.ClampToEdgeWrapping,wrapT:to.ClampToEdgeWrapping,generateMipmaps:!1})}function Iv(t){let e=Gv(256,128),a=Gv(32,32),o=new Ja(hy,{});o.render(t,e);let s=new Ja(uy,{uTransLUT:{value:e.texture}});return s.render(t,a),o.dispose(),s.dispose(),{trans:e,ms:a}}var hy,uy,Uv=he(()=>{vh();Pl();hy=`
${Us}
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
}`,uy=`
${Us}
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
}`});import*as jt from"./vendor/three-0.187.0/three.module.js";function Vv(t,e,a){let o=new jt.WebGL3DRenderTarget(e,e,e,{format:jt.RGBAFormat,type:jt.UnsignedByteType,depthBuffer:!1}),s=o.texture;s.wrapS=s.wrapT=s.wrapR=jt.RepeatWrapping,s.minFilter=s.magFilter=jt.LinearFilter,s.generateMipmaps=!1;let r=new Ja(a,{uLayer:{value:0},uSize:{value:e}});for(let n=0;n<e;n++)r.uniforms.uLayer.value=n,r.render(t,o,n);return r.dispose(),o}function qv(t){let e=Vv(t,128,dy),a=Vv(t,32,fy),o=new jt.WebGLRenderTarget(512,512,{format:jt.RGBAFormat,type:jt.UnsignedByteType,depthBuffer:!1,wrapS:jt.RepeatWrapping,wrapT:jt.RepeatWrapping,minFilter:jt.LinearMipmapLinearFilter,magFilter:jt.LinearFilter,generateMipmaps:!0}),s=new Ja(py,{uSize:{value:512}});return s.render(t,o),s.dispose(),{shape:e,detail:a,flat:o}}var gh,dy,fy,py,$v=he(()=>{Pl();gh=`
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
`,dy=`
${gh}
uniform float uLayer, uSize;
void main() {
  vec3 p = vec3(gl_FragCoord.xy, uLayer + 0.5) / uSize;
  float perlin = perlinFbm(p, 4, 11, 4) * 0.5 + 0.5;
  float w0 = worleyFbm(p, 4, 21);
  // Perlin-Worley (Schneider 2015): perlin remapped from [w-1, 1] to [0, 1],
  // billowy cells with smooth interiors.
  float pw = clamp((perlin - (w0 - 1.0)) / (2.0 - w0), 0.0, 1.0);
  gl_FragColor = vec4(pw, w0, worleyFbm(p, 8, 31), worleyFbm(p, 16, 41));
}`,fy=`
${gh}
uniform float uLayer, uSize;
void main() {
  vec3 p = vec3(gl_FragCoord.xy, uLayer + 0.5) / uSize;
  gl_FragColor = vec4(worleyFbm(p, 3, 51), worleyFbm(p, 6, 61), worleyFbm(p, 12, 71), 1.0);
}`,py=`
${gh}
uniform float uSize;
float fbm2(vec2 p, int period, int seed) {
  // A thin slab of 3D gradient noise: tileable in x and y.
  return perlinFbm(vec3(p, 0.37), period, seed, 5) * 0.5 + 0.5;
}
void main() {
  vec2 p = gl_FragCoord.xy / uSize;
  gl_FragColor = vec4(fbm2(p, 4, 81), fbm2(p, 8, 91), fbm2(p, 16, 101), fbm2(p, 32, 111));
}`});import*as Ot from"./vendor/three-0.187.0/three.module.js";function wh(){return Nl?zt.SUN_ILLUMINANCE/398107*xh(Math.min(Nl.phaseAngle,150)):0}function wy(t,e){let o=(280.46061837+360.98564736629*(t.getTime()/864e5+24405875e-1-2451545)+e.lon)%360*Br,s=Math.sin(o),r=Math.cos(o),n=Math.sin(e.lat*Br),i=Math.cos(e.lat*Br);bh.value.set(-s,r,0,i*r,i*s,n,n*r,n*s,-i)}function Wl(t,e=oa){let a=Kh(t,e.lat,e.lon);Nl=a,Xv=t,wy(t,e),ae.uMoonDir.value.fromArray(a.dir).normalize(),ae.uMoonSunDir.value.fromArray(a.sunDir).normalize();let[o,s,r]=a.frame;ae.uMoonFrame.value.set(o[0],s[0],r[0],o[1],s[1],r[1],o[2],s[2],r[2]);let n=a.phaseAngle*Br,i=xh(Math.min(a.phaseAngle,150))/xy(Math.min(n,150*Br)),l=my*(vy/a.distanceKm)**2*gy(Math.PI-n);return ae.uMoonPhase.value.set(a.illumination,n,a.angularRadius,l/i),ae.uMoonRadiance.value=zt.SUN_ILLUMINANCE*jv*i/Hl,ae.uMoonMean.value=zt.SUN_ILLUMINANCE*jv*xh(Math.min(a.phaseAngle,150)),a}async function Zv(t,e=new URL("./assets/textures/moon/moon_albedo_1k.jpg",import.meta.url).href){let a=await fetch(e);if(!a.ok)throw new Error(`moon texture ${e}: HTTP ${a.status}`);let o=await createImageBitmap(await a.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),s=new OffscreenCanvas(o.width,o.height),r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(o,0,0);let n=r.getImageData(0,0,o.width,o.height).data;o.close?.();let i=new Ot.DataTexture(n,s.width,s.height,Ot.RGBAFormat,Ot.UnsignedByteType);return i.colorSpace=Ot.SRGBColorSpace,i.wrapS=Ot.RepeatWrapping,i.wrapT=Ot.ClampToEdgeWrapping,i.magFilter=Ot.LinearFilter,i.minFilter=Ot.LinearMipmapLinearFilter,i.generateMipmaps=!0,i.needsUpdate=!0,t.value=i,i}function Jv(){let t=Math.round(255*(Hl<=.0031308?Hl*12.92:1.055*Hl**.4166666666666667-.055)),e=new Ot.DataTexture(new Uint8Array([t,t,t,255]),1,1,Ot.RGBAFormat,Ot.UnsignedByteType);return e.colorSpace=Ot.SRGBColorSpace,e.needsUpdate=!0,e}var Br,jv,Hl,my,vy,gy,xy,xh,Kv,Nl,Xv,Yv,Qv,bh,e1,Ol=he(()=>{Lt();Ks();Ho();Br=Math.PI/180,jv=1/398107/(Math.PI*(.259*Br)**2),Hl=.3969,my=.367,vy=6371,gy=t=>(Math.sin(t)+(Math.PI-t)*Math.cos(t))/Math.PI,xy=t=>t<1e-4?1:1-Math.sin(t/2)*Math.tan(t/2)*Math.log(1/Math.tan(t/4)),xh=t=>10**(-.4*(.026*t+4e-9*t**4)),Kv=[1.124,.986,.769],Nl=null,Xv=null,Yv=()=>Nl,Qv=()=>Xv;bh={value:new Ot.Matrix3};e1=`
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
`});var t1,a1=he(()=>{t1=`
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
`});var o1,s1,r1,n1=he(()=>{vh();Ol();pc();ks();a1();o1=`
#define NIGHT
${Us}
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
}`,s1=`
${Us}
#define CLOUD_NO_WARP
${fc}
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
}`,r1=`
${Us}
${fc}
${Fa}
${e1}
${t1}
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
}`});import*as Ae from"./vendor/three-0.187.0/three.module.js";function Ay(t){if(t>=Bn[0][0])return Bn[0][1];for(let e=1;e<Bn.length;e++){let[a,o]=Bn[e],[s,r]=Bn[e-1];if(t>=a)return 10**Ae.MathUtils.lerp(Math.log10(o),Math.log10(r),(t-a)/(s-a))}return u1}var i1,On,l1,c1,by,yy,Bl,h1,Sy,Ey,Bn,u1,_y,Ty,Ry,My,Cy,ky,Gl,d1=he(()=>{Lt();Ks();Rt();Ho();Uv();$v();Pl();n1();Ol();i1={high:{near:64,far:12,cloud:128,light:6,shadowW:1024,shadowH:512,shadowSteps:48,shadowStrips:4,cube:256,cubeNear:16,cubeFar:8,cubeCloud:64},reference:{near:512,far:256,cloud:256,light:6,shadowW:1024,shadowH:512,shadowSteps:48,shadowStrips:1,cube:64,cubeNear:64,cubeFar:32,cubeCloud:64},low:{near:32,far:8,cloud:64,light:4,shadowW:512,shadowH:256,shadowSteps:24,shadowStrips:2,cube:128,cubeNear:10,cubeFar:6,cubeCloud:40}},On=24e3,l1=-2600,c1=4200,by=24e3,yy=8,Bl=Math.PI/180,h1=-4,Sy=2,Ey=-20,Bn=[[5,9e3],[2,2400],[0,730],[-1,400],[-2,220],[-3,100],[-4,40],[-5,15],[-6,3.4],[-7,1.2],[-8,.42],[-9,.14],[-10,.05],[-11,.018],[-12,.008],[-14,.002],[-16,8e-4],[-18,5e-4]],u1=5e-4,_y=400,Ty=1e6,Ry=128e3/zt.SUN_ILLUMINANCE;My=12e3,Cy=8,ky=(()=>{let t=Aa.getTime(),e=t+3*36e5;for(let a=0;a<40;a++){let o=.5*(t+e);Eo(new Date(o),oa.lat,oa.lon).elevation>0?t=o:e=o}return Eo(new Date(t),oa.lat,oa.lon).azimuth})(),Gl=class{constructor(e,{quality:a="high"}={}){this.q=i1[a]||i1.high;let o=this.q;this.luts=Iv(e),this.noise=qv(e);let s=co.length;this.common={uSunDir:ae.uSunDir,uTransLUT:{value:this.luts.trans.texture},uMsLUT:{value:this.luts.ms.texture},uShapeTex:{value:this.noise.shape.texture},uDetailTex:{value:this.noise.detail.texture},uFlatTex:{value:this.noise.flat.texture},uBankA:{value:Array.from({length:s},()=>new Ae.Vector4)},uBankB:{value:Array.from({length:s},()=>new Ae.Vector4)},uBankC:{value:Array.from({length:s},()=>new Ae.Vector4)},uBankD:{value:Array.from({length:s},()=>new Ae.Vector4)},uBankFlat:{value:co.map(i=>i.flat)},uBankRagged:{value:co.map(i=>i.ragged)},uBankCumulus:{value:co.map(i=>i.type==="cumulus"?1:0)},uBankPuff:{value:co.map(()=>0)},uHighSun:{value:0},uBankE:{value:Array.from({length:s},()=>new Ae.Vector4)},uSunEdgeA:{value:new Ae.Vector4},uSunEdgeB:{value:new Ae.Vector4},uWindOffset:{value:new Ae.Vector3},uCirrusOffset:{value:new Ae.Vector2},uCiA:{value:Cs.map(()=>new Ae.Vector4)},uCiB:{value:Cs.map(()=>new Ae.Vector4)},uCiC:{value:Cs.map(()=>new Ae.Vector4)},uCiLook:{value:Cs.map(i=>i.look)},uCloudBreath:{value:0},uKeyE:{value:new Ae.Vector3},uTwi:{value:new Ae.Vector4},uPre:ae.uPreExposure,uHazeScale:{value:1},uSprayScale:{value:1}},this._u10=et.U10_DEFAULT,this._motion={t0:0,low:[0,0],ci:[0,0],evo:0},this._updateClouds(0),this.ambientRT=new Ae.WebGLRenderTarget(4,1,{type:Ae.FloatType,depthBuffer:!1,minFilter:Ae.NearestFilter,magFilter:Ae.NearestFilter,generateMipmaps:!1}),this.ambientPass=new Ja(o1,{...this.common}),this.shadowRT=new Ae.WebGLRenderTarget(o.shadowW,o.shadowH,{type:Ae.HalfFloatType,depthBuffer:!1,minFilter:Ae.LinearFilter,magFilter:Ae.LinearFilter,wrapS:Ae.ClampToEdgeWrapping,wrapT:Ae.ClampToEdgeWrapping,generateMipmaps:!1}),this.shadowPass=new Ja(s1,{...this.common,uMapOrigin:{value:new Ae.Vector3},uMapU:{value:new Ae.Vector3},uMapV:{value:new Ae.Vector3},uMapRange:{value:new Ae.Vector4(-On,On,l1,c1)},uMapSize:{value:new Ae.Vector2(o.shadowW,o.shadowH)}},{defines:{SHADOW_STEPS:o.shadowSteps}}),ae.uCloudShadowMap.value=this.shadowRT.texture,this._shadowStrip=0,this._shadowDirty=!0,this._shaftGainBase=zt.SHAFT_GAIN,this._shaftGain={value:zt.SHAFT_GAIN},this._sun=ae.uSunDir.value.clone(),this._keyIsSun={value:1},this._night={value:0},this._hiKey=0,Yv()||Wl(Aa),this._moonTex={value:Jv()},this.moonLoaded=Zv(this._moonTex).catch(i=>console.warn("moon texture",i));let r=()=>({...this.common,uCloudShadowMap:ae.uCloudShadowMap,uCloudShadowMatrix:ae.uCloudShadowMatrix,uHeightMap:ae.uHeightMap,uHeightBounds:ae.uHeightBounds,uHasHeightMap:{value:0},uAmbientTex:{value:this.ambientRT.texture},tColor:{value:null},tDepth:{value:null},uProjInv:{value:new Ae.Matrix4},uCamWorld:{value:new Ae.Matrix4},uCamPos:{value:new Ae.Vector3},uNear:{value:.3},uFar:{value:6e4},uPixelAngle:{value:.001},uShaftGain:this._shaftGain,uMoonDir:ae.uMoonDir,uMoonSunDir:ae.uMoonSunDir,uMoonPhase:ae.uMoonPhase,uMoonFrame:ae.uMoonFrame,uMoonRadiance:ae.uMoonRadiance,uMoonMean:ae.uMoonMean,uMoonTex:this._moonTex,uKeyIsSun:this._keyIsSun,uExposure:{value:1},uEqFrame:bh}),n=(i,l)=>[0,1].map(c=>new Ja(r1,i,{defines:c?{...l,NIGHT:1}:l}));this._composites=n(r(),{NEAR_STEPS:o.near,FAR_STEPS:o.far,CLOUD_STEPS:o.cloud,LIGHT_STEPS:o.light}),this._skyPasses=n(r(),{SKY_CUBE:1,NEAR_STEPS:o.cubeNear,FAR_STEPS:o.cubeFar,CLOUD_STEPS:o.cubeCloud,LIGHT_STEPS:4}),this.cubeRT=new Ae.WebGLCubeRenderTarget(o.cube,{type:Ae.HalfFloatType,generateMipmaps:!0,minFilter:Ae.LinearMipmapLinearFilter,magFilter:Ae.LinearFilter}),this.cubeCam=new Ae.CubeCamera(1,10,this.cubeRT),this.cubeCam.coordinateSystem=e.coordinateSystem,this.cubeCam.updateCoordinateSystem(),this.cubePos=new Ae.Vector3,this.pmrem=new Ae.PMREMGenerator(e),this.pmremRT=null,this._cubeFrame=0,this._cubeInit=!1,ae.uSkyCube.value=this.cubeRT.texture,this.setSun(ae.uSunDir.value)}get envMap(){return this.pmremRT?this.pmremRT.texture:null}get composite(){return this._composites[this._night.value]}get skyPass(){return this._skyPasses[this._night.value]}programs(){return[...this._composites,...this._skyPasses].map(e=>[e.mesh,e.camera,null])}get shaftGain(){return this._shaftGainBase}set shaftGain(e){this._shaftGainBase=e,this._applyShaftGain()}_applyShaftGain(){this._shaftGain.value=this._shaftGainBase*(1+(Ms.shaftGain-1)*this._hiKey)}setSun(e,{progressive:a=!1}={}){e&&this._sun.copy(e).normalize();let o=this._sun,s=ae.uMoonDir.value,r=Math.asin(Ae.MathUtils.clamp(o.y,-1,1))/Bl,n=Math.asin(Ae.MathUtils.clamp(s.y,-1,1))/Bl,i=r>h1,l=ae.uSunDir.value.copy(i?o:s).normalize(),c=i?1:Ae.MathUtils.smoothstep(h1-r,0,Sy),h=wh()*c,u=i?[zt.SUN_ILLUMINANCE,zt.SUN_ILLUMINANCE,zt.SUN_ILLUMINANCE]:Kv.map(W=>W*h),d=Qv(),f=1;if(d){let W=((d.getTime()/36e5+oa.lon/15)%24+24)%24,q=Ae.MathUtils.smoothstep,Y=W>=22?q(W,22,30):W<6?q(W+24,22,30):W<8.5?1:1-q(W,8.5,11.5);f=1+zt.MORNING_HAZE*Y}let p=this._loading();f*=p.haze,this.common.uHazeScale.value=f,this.common.uSprayScale.value=p.spray;let m=uc(0,l.y,1.3*f),x=n>0?uc(0,s.y,1.3*f)[1]:0,w=Ay(r)+wh()*Ry*x*Math.max(s.y,0)+u1,g=Ae.MathUtils.clamp(_y/w,1,Ty);ae.uPreExposure.value=g,ae.uSunColor.value.setRGB(u[0]*m[0]*g,u[1]*m[1]*g,u[2]*m[2]*g),this.common.uKeyE.value.set(u[0]*g,u[1]*g,u[2]*g);let v=!i&&r>Ey?zt.SUN_ILLUMINANCE*g:0;this.common.uTwi.value.set(o.x,o.y,o.z,v),this._keyIsSun.value=i?1:0,this._night.value=r<1?1:0,this._mapU=new Ae.Vector3().crossVectors(l,new Ae.Vector3(0,1,0)),this._mapU.lengthSq()<1e-8&&this._mapU.set(1,0,0),this._mapU.normalize(),this._mapV=new Ae.Vector3().crossVectors(this._mapU,l).normalize();let y=Vi,b=(Math.atan2(o.x,-o.z)/Bl+360)%360,A=r>0&&b>=180,M=(A?b:ky)*Bl,R=!A&&r>0?My*Ae.MathUtils.smoothstep(r,0,Cy):0,_=Math.cos(M),C=Math.sin(M);this.common.uSunEdgeA.value.set(je.x,je.z,_*y.side,C*y.side),this.common.uSunEdgeB.value.set(y.offset-R,y.ragged,0,y.width);let I=Ae.MathUtils.smoothstep(r,Ms.el0,Ms.el1);this.common.uHighSun.value=I;let z=i?r:n;this._hiKey=Ae.MathUtils.smoothstep(z,Ms.el0,Ms.el1);let G=by*Math.max(l.y,0)*this._hiKey;this.shadowPass.uniforms.uMapRange.value.z=l1-G,this.shadowPass.uniforms.uMapRange.value.w=c1+G,co.forEach((W,q)=>{this.common.uBankPuff.value[q]=W.type==="cumulus"?0:I*(W.puff??1)}),this._applyShaftGain();let U=this._sunChanged&&!this._cubeKeep;this._cubeKeep=a&&this._cubeInit&&!U&&this._keyWasSun===i,this._keyWasSun=i,this._sunChanged=!0,this._shadowDirty=!0}get windSpeed(){return this._u10}setWindSpeed(e){let a=Math.max(0,Number(e)||0);if(a===this._u10)return;let o=ae.uTime.value,s=this._motion,r=this._rates();s.low=[s.low[0]+r.low[0]*(o-s.t0),s.low[1]+r.low[1]*(o-s.t0)],s.ci=[s.ci[0]+r.ci[0]*(o-s.t0),s.ci[1]+r.ci[1]*(o-s.t0)],s.evo+=r.evo*(o-s.t0),s.t0=o,this._u10=a,this._updateClouds(o),this.setSun(null,{progressive:!0})}_rates(){let e=this._u10/et.U10_DEFAULT,[a,o]=qi(et.WIND),[s,r]=qi(et.CI_WIND),n=1+et.CI_COUPLING*(e-1),[i,l]=et.EVOLVE_WIND_RANGE;return{low:[a*e,o*e],ci:[s*n,r*n],evo:Ae.MathUtils.clamp(1+et.EVOLVE_WIND*(e-1),i,l)}}_loading(){let e=this._u10-et.U10_DEFAULT,[a,o]=zt.WIND_LOADING_RANGE;return{haze:Ae.MathUtils.clamp(1+zt.HAZE_WIND*e,a,o),spray:Ae.MathUtils.clamp(1+zt.SPRAY_WIND*e,a,o)}}_updateClouds(e){let a=this.common,o=this._motion,s=this._rates(),r=e-o.t0,n=o.low[0]+s.low[0]*r,i=o.low[1]+s.low[1]*r,l=o.evo+s.evo*r;a.uWindOffset.value.set(n,0,i);let[c,h]=qi(et.CI_WIND);a.uCirrusOffset.value.set(o.ci[0]+s.ci[0]*r,o.ci[1]+s.ci[1]*r),a.uCloudBreath.value=2*Math.PI*e/et.BREATH_PERIOD%(2*Math.PI*10);let u=Math.PI/180,d=Math.hypot(c,h),f=et.CI_SWAY*Math.sin(2*Math.PI*e/et.CI_SWAY_PERIOD)/d;Cs.forEach((p,m)=>{a.uCiA.value[m].set(Math.sin(p.az*u)*p.dist+c*f,-Math.cos(p.az*u)*p.dist+h*f,p.len,p.wid),a.uCiB.value[m].set(Math.sin(p.angle*u),-Math.cos(p.angle*u),p.density,p.hook),a.uCiC.value[m].set(p.bend,p.seg,p.veil,p.bars*(1-a.uHighSun.value))}),co.forEach((p,m)=>{let x=p.angle*u,w=p.roll*u,g=Math.sin(w),v=-Math.cos(w),y=p.sway*Math.sin(2*Math.PI*e/p.swayPeriod+m),b=n,A=i;if(p.type!=="cumulus"&&p.rolls>0){let M=n*g+i*v;b=g*M,A=v*M}a.uBankA.value[m].set(p.cx-v*y,p.cz+g*y,p.len,p.wid),a.uBankB.value[m].set(Math.sin(x),-Math.cos(x),p.base,p.top),a.uBankC.value[m].set(p.coverage*(1+(Ms.cover-1)*a.uBankPuff.value[m]),p.density,p.scale,p.seed),a.uBankD.value[m].set(g,v,p.stretch,p.rolls),a.uBankE.value[m].set(-b,-A,et.EVOLVE*p.boil*l,p.phase??0)}),a.uSunEdgeB.value.z=Vi.boil*et.BOIL*e}_placeShadowMap(e){let a=this.q,o=this.shadowPass.uniforms.uMapRange.value,s=2*On/a.shadowW,r=(o.w-o.z)/a.shadowH,n=e.position,i=new Ae.Vector3(n.x,0,n.z),l=Math.round(i.dot(this._mapU)/s)*s,c=Math.round(i.dot(this._mapV)/r)*r,h=ae.uSunDir.value,u=i.dot(h),d=new Ae.Vector3().addScaledVector(this._mapU,l).addScaledVector(this._mapV,c).addScaledVector(h,u);this._mapCentre=i;let f=this.shadowPass.uniforms;f.uMapOrigin.value.copy(d),f.uMapU.value.copy(this._mapU),f.uMapV.value.copy(this._mapV);let p=1/(2*On),m=1/(o.w-o.z),x=this._mapU,w=this._mapV,g=-d.dot(x)*p+.5,v=(-d.dot(w)-o.z)*m;ae.uCloudShadowMatrix.value.set(x.x*p,x.y*p,x.z*p,g,w.x*m,w.y*m,w.z*m,v,0,0,0,0,0,0,0,1)}update(e,a,o){let s=ae.uTime.value;this._updateClouds(s),this._sunChanged&&(this.ambientPass.render(e,this.ambientRT),this._sunChanged=!1,this._cubeKeep||(this._cubeInit=!1),this._cubeKeep=!1);let r=this.q;if((!this._mapCentre||Math.hypot(a.position.x-this._mapCentre.x,a.position.z-this._mapCentre.z)>On*.25)&&(this._shadowDirty=!0),this._shadowDirty)this._placeShadowMap(a),this._renderShadow(e,0,r.shadowH),this._shadowDirty=!1,this._shadowStrip=0;else{let n=Math.ceil(r.shadowH/r.shadowStrips),i=this._shadowStrip*n;this._renderShadow(e,i,Math.min(n,r.shadowH-i)),this._shadowStrip=(this._shadowStrip+1)%r.shadowStrips}if(this._cubeInit){let n=this._cubeFrame++%yy;n===0&&this.cubePos.copy(a.position),n<6&&this._renderCubeFace(e,n),n===6&&this._updatePMREM()}else{this.cubePos.copy(a.position);for(let n=0;n<6;n++)this._renderCubeFace(e,n);this._updatePMREM(),this._cubeInit=!0,this._cubeFrame=0}}_renderShadow(e,a,o){let s=this.shadowRT;s.scissor.set(0,a,s.width,o),s.scissorTest=!0,this.shadowPass.render(e,s),s.scissorTest=!1}_renderCubeFace(e,a){let o=this.cubeCam.children[a];this.cubeCam.position.set(0,0,0),this.cubeCam.updateMatrixWorld(!0);let s=this.skyPass.uniforms;s.uProjInv.value.copy(o.projectionMatrixInverse),s.uCamWorld.value.copy(o.matrixWorld),s.uCamPos.value.copy(this.cubePos),s.uPixelAngle.value=Math.PI/2/this.q.cube,s.uHasHeightMap.value=ae.uHeightMap.value?1:0;let r=this.cubeRT.texture;r.mipmapsAutoUpdate=a===5,this.skyPass.render(e,this.cubeRT,a),r.mipmapsAutoUpdate=!0}_updatePMREM(){this.pmremRT=this.pmrem.fromCubemap(this.cubeRT.texture,this.pmremRT)}render(e,a,o,s,r){let n=this.composite.uniforms;s.updateMatrixWorld(),n.tColor.value=a,n.tDepth.value=o,n.uProjInv.value.copy(s.projectionMatrixInverse),n.uCamWorld.value.copy(s.matrixWorld),n.uCamPos.value.setFromMatrixPosition(s.matrixWorld),n.uNear.value=s.near,n.uFar.value=s.far;let i=e.getDrawingBufferSize(new Ae.Vector2),l=r?r.height:i.y;n.uPixelAngle.value=s.fov*Math.PI/180/l,n.uHasHeightMap.value=ae.uHeightMap.value?1:0,n.uExposure.value=e.toneMappingExposure,this.composite.render(e,r)}dispose(){for(let e of[this.luts.trans,this.luts.ms,this.noise.shape,this.noise.detail,this.noise.flat,this.ambientRT,this.shadowRT,this.cubeRT,this.pmremRT])e?.dispose();this._moonTex.value?.dispose();for(let e of[this.ambientPass,this.shadowPass,...this._composites,...this._skyPasses])e.dispose();this.pmrem.dispose()}}});import*as Xe from"./vendor/three-0.187.0/three.module.js";function Fy({s0:t,sR:e,R:a}){let o=(e-t)/a,s=[0];for(let r=1;;r++){let n=t/o*(Math.exp(o*r)-1);if(n>=a){s.push(a);break}s.push(n)}return s}function Dy(t,{nTheta:e,sectors:a},o){let s=e/a,r=s+1,n=o.length,i=new Float32Array(r*n*3),l=new Float32Array(r*n),c=2*Math.PI/e;for(let w=0;w<r;w++){let g=(t*s+w)*c,v=Math.cos(g),y=Math.sin(g);for(let b=0;b<n;b++){let A=o[b],M=w*n+b;i[M*3]=v*A,i[M*3+2]=y*A;let R=b<n-1?o[b+1]-A:A-o[b-1];l[M]=Math.max(R,A*c)}}let h=new Uint32Array((r-1)*(n-1)*6),u=0;for(let w=0;w<r-1;w++)for(let g=0;g<n-1;g++){let v=w*n+g,y=v+1,b=v+n,A=b+1;h[u++]=v,h[u++]=b,h[u++]=y,h[u++]=y,h[u++]=b,h[u++]=A}let d=new Xe.BufferGeometry;d.setAttribute("position",new Xe.BufferAttribute(i,3)),d.setAttribute("aSpacing",new Xe.BufferAttribute(l,1)),d.setIndex(new Xe.BufferAttribute(h,1));let f=o[n-1],p=(t+.5)*s*c,m=new Xe.Vector3(Math.cos(p)*f*.5,0,Math.sin(p)*f*.5),x=0;for(let w=0;w<r*n;w++)x=Math.max(x,Math.hypot(i[w*3]-m.x,i[w*3+2]-m.z));return d.boundingSphere=new Xe.Sphere(m,Math.hypot(x,5)),d}function p1({terrain:t,quality:e="high"}={}){let a=f1[e]||f1.high;Yf(dr());let o=Fy(a),s=a.R,r=a.R-1,n=new Xe.WebGLRenderTarget(Gn,Gn,{count:3,type:Xe.FloatType,format:Xe.RGBAFormat,minFilter:Xe.NearestFilter,magFilter:Xe.NearestFilter,generateMipmaps:!1,depthBuffer:!0}),i=new Xe.Scene,l=new Xe.Mesh(t.mesh.geometry,new Xe.RawShaderMaterial({vertexShader:zy,fragmentShader:Py,glslVersion:Xe.GLSL3}));l.frustumCulled=!1,i.add(l);let c=Gn*Vs/2,h=new Xe.OrthographicCamera(-c,c,c,-c,1,5e3);h.up.set(0,0,-1);let u=new Xe.Vector2(NaN,NaN),d={uClip0:{value:n.textures[0]},uClip1:{value:n.textures[1]},uClip2:{value:n.textures[2]},uClipRect:{value:new Xe.Vector4(0,0,Vs,Gn)},uPatchV:{value:new Xe.Vector4(0,0,0,s)},uSandDebug:{value:0}},f=new Xe.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});f.name="sand-patch",f.onBeforeCompile=v=>{Object.assign(v.uniforms,Pt,za(),An,ht,Ps,Wa,d),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
${Hy}`).replace("#include <beginnormal_vertex>",Ny).replace("#include <begin_vertex>",Wy),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
${Oy}`).replace("#include <color_fragment>",`#include <color_fragment>
${By}`).replace("#include <roughnessmap_fragment>","float roughnessFactor = so.rough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(so.N, 0.0)).xyz);").replace("#include <lights_fragment_begin>",`${Al}
${Ha("gSunVis")}`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
${al("gF0")}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
${ol("gMirrorW","vWPos","so.N")}`).replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= gSkyVis;
reflectedLight.indirectSpecular *= mix(gSkyVis, 1.0, gMirrorW);`).replace("#include <opaque_fragment>",sl).replace("#include <dithering_fragment>",`#include <dithering_fragment>
${d.uSandDebug.value?Gy:""}`),Ea(v)},f.customProgramCacheKey=()=>`beach-sand-patch-v2${d.uSandDebug.value?"-debug":""}`;let p=new Xe.Group;p.name="sand-patch";let m=[];for(let v=0;v<a.sectors;v++){let y=new Xe.Mesh(Dy(v,a,o),f);y.receiveShadow=!0,y.castShadow=!1,y.matrixAutoUpdate=!1,m.push(y),p.add(y)}let x=m.reduce((v,y)=>v+y.geometry.attributes.position.count,0);function w(v,y,b){h.position.set(y,2500,b),h.lookAt(y,0,b),h.updateMatrixWorld();let A=v.getRenderTarget(),M=v.shadowMap.autoUpdate;v.shadowMap.autoUpdate=!1,v.setRenderTarget(n),v.clear(),v.render(i,h),v.setRenderTarget(A),v.shadowMap.autoUpdate=M,u.set(y,b),d.uClipRect.value.set(y-c,b+c,Vs,Gn)}let g={object:p,material:f,rings:o.length,vertices:x,radius:r,debug:d.uSandDebug,enabled:!0,invalidate(){u.set(NaN,NaN)},update(v,y){let b=y.position,A=De(b.x,b.z),M=g.enabled&&b.y-A<40;if(p.visible=M,ht.uSandPatch.value.w=M?1:0,!M)return;let R=Math.round(b.x/Il)*Il,_=Math.round(b.z/Il)*Il;Math.hypot(R-u.x,_-u.y)<Ly||w(v,Math.round(R/Vs)*Vs,Math.round(_/Vs)*Vs);for(let C of m)C.position.set(R,A,_),C.updateMatrix();d.uPatchV.value.set(R,A,_,s),ht.uSandPatch.value.set(R,_,r,1)},dispose(){n.dispose(),l.material.dispose();for(let v of m)v.geometry.dispose();f.dispose()}};return g}var f1,Gn,Vs,Ly,Il,zy,Py,Hy,Ny,Wy,Oy,By,Gy,m1=he(()=>{xo();ea();Po();Wo();Qi();No();zr();Rt();rl();cs();fr();nl();kr();f1={high:{nTheta:512,sectors:16,s0:.02,sR:.3,R:36},low:{nTheta:512,sectors:16,s0:.025,sR:.35,R:26}},Gn=384,Vs=.25,Ly=4,Il=.05;zy=`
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
}`,Py=`
precision highp float;
in vec3 vN;
in float vY;
in float vT;
in vec4 vG0;
in vec4 vG1;
layout(location = 0) out vec4 o0;
layout(location = 1) out vec4 o1;
layout(location = 2) out vec4 o2;
void main() {
  vec3 n = normalize(vN);
  o0 = vec4(vY, n.x, n.z, vT);
  o1 = vG0;
  o2 = vG1;
}`,Hy=`
#define SAND_VERTEX
attribute float aSpacing;
uniform sampler2D uClip0;
uniform sampler2D uClip1;
uniform sampler2D uClip2;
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
${vt}
#endif
${Ds}
${Bi}
vec4 sp_bilin(sampler2D t, ivec2 i, vec2 f) {
  return mix(mix(texelFetch(t, i, 0), texelFetch(t, i + ivec2(1, 0), 0), f.x),
             mix(texelFetch(t, i + ivec2(0, 1), 0), texelFetch(t, i + ivec2(1, 1), 0), f.x), f.y);
}
`,Ny=`
vec2 spXZ = uPatchV.xz + position.xz;
vec2 spF = clamp(vec2(spXZ.x - uClipRect.x, uClipRect.y - spXZ.y) / uClipRect.z - 0.5, vec2(0.0), vec2(uClipRect.w - 1.001));
ivec2 spI = ivec2(floor(spF));
vec2 spT = spF - floor(spF);
vec4 spC0 = sp_bilin(uClip0, spI, spT);
vec4 spG0 = sp_bilin(uClip1, spI, spT);
vec4 spG1 = sp_bilin(uClip2, spI, spT);
vec3 spNb = normalize(vec3(spC0.y, sqrt(max(1.0 - spC0.y * spC0.y - spC0.z * spC0.z, 0.0)), spC0.z));
vec3 objectNormal = spNb;
`,Wy=`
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
`,Oy=`
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vGeo0;
varying vec4 vGeo1;
varying float vShoreT;
varying float vBaseY;
uniform int uSandDebug;
${Dt}
#ifndef C_SAND_DRY
${vt}
#endif
${Pa}
${us}
${Tn}
${Ds}
${zs}
${Yi}
float gSunVis; float gSkyVis; float gMirrorW; float gF0;
`,By=`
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
`,Gy=`
if (uSandDebug == 1) gl_FragColor = vec4(vec3(gSunVis), 1.0);
if (uSandDebug == 2) gl_FragColor = vec4(so.albedo, 1.0);
if (uSandDebug == 3) gl_FragColor = vec4(so.N * 0.5 + 0.5, 1.0);
if (uSandDebug == 4) gl_FragColor = vec4(so.water, so.mirror, so.wet, 1.0);
if (uSandDebug == 5) gl_FragColor = vec4(vec3(0.5 + so.h * 40.0), 1.0);
if (uSandDebug == 6) gl_FragColor = vec4(mirrorRadiance(vWPos, so.N, so.rough), 1.0);
if (uSandDebug == 7) gl_FragColor = vec4(mirrorRadiance(vWPos, vec3(0.0, 1.0, 0.0), 0.05), 1.0);
`});import*as qe from"./vendor/three-0.187.0/three.module.js";async function v1(t){let{canvas:e,quality:a="high",onProgress:o=()=>{},tick:s=Uy,heavy:r=async()=>{},sliceGap:n=0}=t,i=t.width,l=t.height;gu(!!t.canyon);let c=[],h=performance.now(),u="boot",d=Q=>{let te=performance.now();c.push([u,Math.round(te-h)]),t.log?.(`${u} done (${Math.round(te-h)} ms); ${Q}`),u=Q,h=te},f=new qe.WebGLRenderer({canvas:e,antialias:!1,powerPreference:"high-performance"});f.setPixelRatio(t.pixelRatio??1),f.setSize(i,l,!1),f.shadowMap.enabled=!0,f.shadowMap.type=qe.PCFShadowMap;let p={toneCurve:Ul[t.toneCurve]?t.toneCurve:"Neutral",minutesBeforeSunset:t.minutesBeforeSunset??35};f.toneMapping=Ul[p.toneCurve],f.toneMappingExposure=t.exposure??.5;let m=new qe.Scene,x=new qe.PerspectiveCamera(55,i/l,ws,$n),w=Aa.getTime()+35*6e4,g=new qe.Vector3,v=Q=>{let te=new Date(w-Q*6e4),ne=Eo(te,oa.lat,oa.lon);return jh(ne.elevation,ne.azimuth,g),ae.uSunDir.value.copy(g),Wl(te),ne};v(p.minutesBeforeSunset);let y=50,b=null,A=-1/0;o("Building the sky\u2026",.02),await s(),await r(),d("sky");let M=new Gl(f,{quality:a});M.setSun(g);let R=Gr(n).then(r).then(()=>yl(f,{quality:a,names:Object.keys(Fr),progressive:t.progressiveBake??!0,between:()=>Gr(n).then(r)})).then(()=>t.log?.("texture sets baked"),Q=>console.warn("texture bake",Q));o("Shaping the coast\u2026",.08),await s(),d("terrain");let _=Hm({quality:a});m.add(_.mesh);let C=Ym();m.add(C),C.traverse(Q=>{Q.isMesh&&Q.castShadow&&_.grass.userData.addContact(Q)});let I=Qf({quality:a,renderer:f,...t.sandBase?{base:t.sandBase}:{}}).catch(Q=>console.warn("sand textures",Q));d("driftwood+sand");let z=p1({terrain:_,quality:a});m.add(z.object),o("Solving wave refraction\u2026",.5),await s(),d("waves+ocean");let G=dr(),U=fl(G,{quality:a});m.add(U);let W=av(G,{quality:a});m.add(W);let q=fv(G,{quality:a});m.add(q);let Y=xv(f,G,{quality:a}),j=Sv(f,U,{quality:a});m.add(j.mesh);let V=new qe.DirectionalLight(16777215,1);V.castShadow=!0,V.shadow.mapSize.set(4096,4096);let ee=V.shadow.camera;ee.left=-100,ee.right=100,ee.top=100,ee.bottom=-100,ee.near=1,ee.far=3e3,V.shadow.bias=0,V.shadow.normalBias=.04,m.add(V,V.target);let re=ap(f,{scene:m,terrain:_,waveField:G,quality:a});re.include(C,V);let N=new qe.Vector3,F=new qe.Vector3,L=new qe.Vector3,B=()=>{let Q=ae.uSunColor.value,te=Math.max(Q.r,Q.g,Q.b,1e-6);V.color.setRGB(Q.r/te,Q.g/te,Q.b/te),V.intensity=te;let ne=(ee.right-ee.left)/V.shadow.mapSize.x;L.copy(ae.uSunDir.value).negate(),N.crossVectors(L,qe.Object3D.DEFAULT_UP).normalize(),F.crossVectors(N,L);let pe=x.position,Ee=Math.round(pe.dot(N)/ne)*ne,Fe=Math.round(pe.dot(F)/ne)*ne;V.target.position.copy(N).multiplyScalar(Ee).addScaledVector(F,Fe).addScaledVector(L,pe.dot(L)),V.position.copy(V.target.position).addScaledVector(ae.uSunDir.value,1500)};o("Setting up the lens\u2026",.62),d("reflection+post");let T=new Fi(f);T.setPixelRatio(f.getPixelRatio());let P=new yh(m,x,M);T.addPass(P);let E=Ov({renderer:f,scene:m,camera:x,ocean:U,near:j,ripples:Y,waveField:G,quality:a,sceneTarget:P.target,land:[..._.mesh.children,C,U,j.mesh,W,q]});E.caustics=t.caustics??!0,P.underwater=E,T.addPass(E.lensPass);let S=new Pi(f,{compensation:t.ev??0});S.enabled=t.eyeAdaptation??!0,T.addPass(S);let k=new Hi(S);T.addPass(k);let O=new br(new qe.Vector2(i,l),.35,.6,18),K=1500;O.materialHighPassFilter.fragmentShader=O.materialHighPassFilter.fragmentShader.replace("varying vec2 vUv;",`varying vec2 vUv;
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
      float cap = mix( ${K.toFixed(1)}, 1e9, nearSun );
      gl_FragColor = mix( outputColor, texel * min( 1.0, cap / max( v, 1e-6 ) ), alpha );`),O.highPassUniforms.uTexel={value:new qe.Vector2(1/i,1/l)},O.highPassUniforms.uSunUv={value:new qe.Vector4};let Z=new qe.Vector3,H=()=>{Z.copy(ae.uSunDir.value).multiplyScalar(1e4).add(x.position).project(x);let Q=Z.z<1&&Math.abs(Z.x)<1.5&&Math.abs(Z.y)<1.5,te=f.getPixelRatio()*l/(x.fov*Math.PI/180);O.highPassUniforms.uSunUv.value.set(Z.x*.5+.5,Z.y*.5+.5,Math.max(12,.035*te),Q?1:0)};T.addPass(O),T.addPass(new zi);let X=new Wi;X.enabled=t.antialias??!0,T.addPass(X);let ie=t.time??0;ae.uTime.value=ie,G.setClock(w-p.minutesBeforeSunset*6e4,ie);let le={renderer:f,scene:m,camera:x,atmosphere:M,waveField:G,terrain:_,driftwood:C,ocean:U,nearPatch:j,foamBubbles:W,breakers:q,ripples:Y,sand:z,wetReflection:re,underwater:E,composer:T,autoExposure:S,bloom:O,fxaa:X,sun:V,shared:ae,startup:c,stage:d,paused:!!t.paused,get time(){return ie},set time(Q){ie=Q,ae.uTime.value=Q},get toneCurve(){return p.toneCurve},set toneCurve(Q){Ul[Q]&&(p.toneCurve=Q,f.toneMapping=Ul[Q])},get antialias(){return X.enabled},set antialias(Q){X.enabled=!!Q},get swellHeight(){return G.swell},set swellHeight(Q){G.setSwell(Q)},get windSpeed(){return go()},set windSpeed(Q){hr(Q),M.setWindSpeed?.(go())},get seaTemp(){return md()},set seaTemp(Q){cn(Q)},get surfactant(){return vd()},set surfactant(Q){hn(Q)},get minutesBeforeSunset(){return p.minutesBeforeSunset},set minutesBeforeSunset(Q){p.minutesBeforeSunset=Q,b=Q},texturesReady:Promise.all([R,I,M.moonLoaded]),setSize(Q,te,ne=f.getPixelRatio()){i=Q,l=te,ne!==f.getPixelRatio()&&(f.setPixelRatio(ne),T.setPixelRatio(ne)),f.setSize(Q,te,!1),T.setSize(Q,te),O.highPassUniforms.uTexel.value.set(1/(Q*f.getPixelRatio()),1/(te*f.getPixelRatio())),E.setSize(P.target.width,P.target.height),x.aspect=Q/te,x.updateProjectionMatrix()},frame(Q){if(le.paused||(ie+=Q),ae.uTime.value=ie,b!==null&&performance.now()-A>=y){v(b),M.setSun(g,{progressive:!0});let ne=w-b*6e4;Math.abs(ne-1e3*ie-G.epoch)>5e3&&G.setClock(ne,ie),b=null,A=performance.now()}Gi(G,ie);let te=G.tide(ie);re.planeY=.3+te,re.clipY=te,M.update(f,x,Q),m.environment=M.envMap,B(),_.grass.userData.update(f,x),z.update(f,x),E.beforeRipples(Q),Y.update(f,x,ie),j.update(x,E.surfaceAtCamera??G.levelAt(x.position.z,ie)),E.update(ie,Q),q.update(ie,x),re.update(f,m,x,E.state!=="under"),E.beginFrame(),E.setCamera(),H(),k.update(),_.grass.visible&&_.grass.userData.renderShadows(f,x);try{T.render(Q)}finally{_.grass.userData.shadowsOff(),E.endFrame()}},async gpuIdle(){let Q=f.getContext(),te=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);if(te){for(Q.flush();Q.clientWaitSync(te,0,0)===Q.TIMEOUT_EXPIRED;)await new Promise(ne=>setTimeout(ne,4));Q.deleteSync(te)}},async compileAll({log:Q=null}={}){let te=[],ne=f.render,pe=f.readRenderTargetPixelsAsync,Ee=f.toneMappingExposure,Fe=le.paused;f.render=(ke,Ue)=>{let $=[];ke.traverse(ve=>{(ve.isMesh||ve.isPoints||ve.isLine||ve.isSprite)&&$.push([ve,ve.material])}),te.push({s:ke,c:Ue,items:$,screen:f.getRenderTarget()===null,clipping:f.clippingPlanes.slice(),local:f.localClippingEnabled})},f.readRenderTargetPixelsAsync=()=>Promise.reject(new Error("dry run")),le.paused=!0;try{le.frame(0)}finally{f.render=ne,f.readRenderTargetPixelsAsync=pe,le.paused=Fe}for(let[ke,Ue,$]of E.programs())te.push({s:$||ke,c:Ue,items:[[ke,ke.material]],screen:!1,clipping:[],local:!1});for(let[ke,Ue,$]of j.programs())te.push({s:$||ke,c:Ue,items:[[ke,ke.material]],screen:!1,clipping:[],local:!1});for(let[ke,Ue,$]of M.programs())te.push({s:$||ke,c:Ue,items:[[ke,ke.material]],screen:!1,clipping:[],local:!1});for(let[ke,Ue,$]of q.programs(x))te.push({s:$||ke,c:Ue,items:[[ke,ke.material]],screen:!1,clipping:[],local:!1});let se=new qe.WebGLRenderTarget(1,1),xe=f.getRenderTarget(),fe=f.clippingPlanes,_e=f.localClippingEnabled,Pe=new Set,Qe=ke=>{Array.isArray(ke)?ke.forEach(Qe):ke&&ke.isTexture&&!ke.isRenderTargetTexture&&(ke.image||ke.source?.data)&&Pe.add(ke)},Ye=new Set;for(let{s:ke,c:Ue,items:$,screen:ve,clipping:me,local:D}of te)for(let[J,de]of $){for(let Ce of[].concat(de||[]))if(!Ye.has(Ce)){Ye.add(Ce);for(let Le of Object.values(Ce))Qe(Le);for(let Le of Object.values(Ce.uniforms||{}))Qe(Le&&Le.value)}await r();let we=f.info.programs.length,ge=performance.now();f.setRenderTarget(ve?null:se),f.clippingPlanes=me,f.localClippingEnabled=D;let ce=J.material;J.material=de;let ue=f.compileAsync(J,Ue,ke.isScene?ke:null);J.material=ce,await ue,f.info.programs.length>we&&(Q?.(`program ${J.name||J.material?.name||J.material?.type||J.type}: ${(performance.now()-ge).toFixed(0)} ms`),await Gr(n)),await s()}f.setRenderTarget(xe),f.clippingPlanes=fe,f.localClippingEnabled=_e,se.dispose();for(let ke of Pe){await r();let Ue=performance.now();f.initTexture(ke),await le.gpuIdle();let $=performance.now()-Ue;$>8&&await Gr(n),Q&&$>8&&Q(`texture ${ke.name||(ke.image?`${ke.image.width}x${ke.image.height}${ke.image.depth?`x${ke.image.depth}`:""}`:"?")}: ${$.toFixed(0)} ms`)}return M.setSun(g),z.invalidate(),_.grass.userData.invalidate(),E.invalidate(),f.toneMappingExposure=Ee,S.reset(),f.info.programs.length},async compileUnderwater(){for(let[Q,te,ne]of E.programs())await r(),await f.compileAsync(Q,te,ne),await Gr(n)},async prepare({warmFrames:Q=4,onProgress:te=o,log:ne=null}={}){te("Baking textures\u2026",.7),d("textures"),await le.texturesReady,await le.gpuIdle(),te("Compiling shaders\u2026",.8),d("compile");let pe=await le.compileAll({log:ne});te("Warming up\u2026",.92),d(`warm (${pe} programs precompiled)`);let Ee=le.paused;le.paused=!0;for(let Fe=0;Fe<Q;Fe++){await r();let se=performance.now();le.frame(0),await le.gpuIdle(),ne?.(`warm frame ${Fe}: ${(performance.now()-se).toFixed(0)} ms, ${f.info.programs.length} programs`),await Gr(n)}return le.paused=Ee,d("ready"),te("",1),{programs:f.info.programs.length,startup:c}},dispose(){f.setAnimationLoop(null),T.dispose?.(),f.dispose(),f.forceContextLoss?.()}};return le.setSize(i,l),le}var Ul,Iy,yh,Uy,Gr,g1=he(async()=>{lf();lo();ff();mf();bf();yf();_f();Lt();Ks();await Wm();await Qm();fr();Po();pl();lr();ov();pv();Rt();wv();Ev();Bv();d1();Ol();m1();cs();kr();await Lr();await Dr();Ul={AgX:qe.AgXToneMapping,ACES:qe.ACESFilmicToneMapping,Neutral:qe.NeutralToneMapping},Iy=[new qe.Plane(new qe.Vector3(0,1,0),1e9)],yh=class extends qt{constructor(e,a,o){super(),this.scene=e,this.camera=a,this.atmosphere=o,this.underwater=null,this.target=new qe.WebGLRenderTarget(1,1,{type:qe.HalfFloatType,depthTexture:new qe.DepthTexture(1,1,qe.FloatType)}),this.target.depthTexture.format=qe.DepthFormat}setSize(e,a){this.target.setSize(e,a)}render(e,a){e.setRenderTarget(this.target),e.setClearColor(0,0),e.clear();let o=e.clippingPlanes;e.clippingPlanes=Iy,e.render(this.scene,this.camera),e.clippingPlanes=o;let s=this.renderToScreen?null:a,r=this.underwater;(!r||r.state!=="under")&&this.atmosphere.render(e,this.target.texture,this.target.depthTexture,this.camera,s),r?.composite(e,this.target,s)}dispose(){this.target.dispose()}},Uy=()=>new Promise(t=>setTimeout(t,0)),Gr=t=>new Promise(e=>setTimeout(e,t))});var x1={};aa(x1,{createBeachRunner:()=>$y});function $y({post:t,close:e=()=>{}}){let a=null,o="warm",s=!1,r=null,n=null,i={},l=!1,c=!0,h=[],u=()=>c&&!l?Promise.resolve():new Promise(R=>h.push(R)),d=()=>performance.timeOrigin+performance.now();function f(){if(!a||!r)return;let R=a.camera;R.position.fromArray(r.p),R.quaternion.fromArray(r.q);let _=r.aspect??a.renderer.domElement.width/a.renderer.domElement.height;(R.fov!==r.fov||R.aspect!==_)&&(R.fov=r.fov,R.aspect=_,R.updateProjectionMatrix()),R.updateMatrixWorld()}function p(R,_){if(!a){i[R]=_;return}switch(R){case"minutesBeforeSunset":a.minutesBeforeSunset=_;break;case"toneCurve":a.toneCurve=_;break;case"eyeAdaptation":a.autoExposure.enabled=_;break;case"compensation":a.autoExposure.compensation=_;break;case"exposure":a.renderer.toneMappingExposure=_;break;case"bloom":a.bloom.strength=_;break;case"antialias":a.antialias=_;break;case"paused":a.paused=_;break;case"time":a.time=_;break;case"tideMode":a.waveField.setTide(_,a.waveField.tideOffset);break;case"tideOffset":a.waveField.setTide(a.waveField.tideMode,_);break;case"swellHeight":a.swellHeight=_;break;case"windSpeed":a.windSpeed=_;break;case"seaTemp":a.seaTemp=_;break;case"surfactant":a.surfactant=_;break;default:console.warn(`beach: unknown setting ${R}`)}}let m=0,x=null;function w(){x&&(x.mode==="full"?cancelAnimationFrame(x.id):clearTimeout(x.id),x=null)}function g(){x||!s||l||o==="off"||o==="warm"&&!c||(x=o==="full"?{mode:o,id:requestAnimationFrame(y)}:{mode:o,id:setTimeout(y,1e3/Vy)})}let v=-1;function y(){if(x=null,!s||l||o==="off")return;let R=performance.now(),_=Math.min(o==="full"?.1:.5,(R-m)/1e3);m=R,f(),b?.begin(),a.frame(_),b?.end(),t({type:"frame",t:a.time,at:d(),exposure:a.renderer.toneMappingExposure,paused:a.paused,ms:performance.now()-R,gpuMs:b?.last??null,water:a.underwater.surfaceAtCamera,view:a.underwater.state});let C=a.waveField.sea.clock;C.v!==v&&(v=C.v,t({type:"seaClock",clock:a.waveField.getSeaClock()})),g()}let b=null;function A(R){let _=R.getExtension("EXT_disjoint_timer_query_webgl2");if(!_)return null;let C=[],I=null;return{last:null,begin(){I=R.createQuery(),R.beginQuery(_.TIME_ELAPSED_EXT,I)},end(){for(R.endQuery(_.TIME_ELAPSED_EXT),C.push(I);C.length&&R.getQueryParameter(C[0],R.QUERY_RESULT_AVAILABLE);){let z=C.shift();R.getParameter(_.GPU_DISJOINT_EXT)||(this.last=R.getQueryParameter(z,R.QUERY_RESULT)/1e6),R.deleteQuery(z)}}}}async function M(R){let _=performance.now(),C=R.options||{},I=C.debug?W=>t({type:"log",text:`${(performance.timeOrigin+performance.now()).toFixed(0)} ${W}`}):null;if(a=await v1({canvas:R.canvas,width:R.width,height:R.height,pixelRatio:R.pixelRatio,quality:R.quality,...C,log:I,heavy:u,sliceGap:C.sliceGap??100,progressiveBake:!1,onProgress:(W,q)=>{I?.(W),t({type:"progress",label:W,fraction:q*.9})}}),l)return;for(let[W,q]of Object.entries(i))p(W,q);n&&a.setSize(n.width,n.height,n.pixelRatio);let z=a.waveField.serialize();t({type:"waveField",data:z.data},z.transfer),f();let G=await a.prepare({onProgress:(W,q)=>{I?.(W),t({type:"progress",label:W,fraction:q*.9})},log:I});if(l)return;let U=V0(qy,1);t({type:"voiceData",sampleRate:U.sampleRate,data:U.data},Object.values(U.data).map(W=>W.buffer)),C.gpuTiming&&(b=A(a.renderer.getContext())),s=!0,t({type:"progress",label:"",fraction:1}),t({type:"ready",ms:performance.now()-_,programs:G.programs,startup:G.startup}),m=performance.now(),g()}return function(_){switch(_.type){case"init":M(_).catch(C=>{console.error(C),t({type:"error",message:String(C&&C.stack||C)})});break;case"pose":r=_;break;case"size":n=_,a&&a.setSize(_.width,_.height,_.pixelRatio);break;case"running":{if(_.mode===o)break;o=_.mode,w(),g();break}case"time":p("time",_.t);break;case"step":a?.ripples.step(_.x,_.z,_.dip);break;case"set":p(_.key,_.value);break;case"heavy":if(c=!!_.on,c)for(let C of h.splice(0))C();o==="warm"&&(w(),g());break;case"dispose":l=!0,w(),a?.dispose(),e();break;default:console.warn(`beach: unknown message ${_.type}`)}}}var Vy,qy,w1=he(async()=>{await g1();q0();Vy=3,qy=48e3});var E1={};aa(E1,{SUN_TIME_RANGE:()=>In,createBeachHost:()=>Xy,sunAt:()=>Rh,workerSupported:()=>S1});import*as ps from"./vendor/three-0.187.0/three.module.js";function Rh(t){let e=new Date(Vl-t*6e4),a=Eo(e,oa.lat,oa.lon);return{minutesBeforeSunset:t,date:e,label:jy.format(e),elevation:a.elevation,azimuth:a.azimuth}}function S1(){if(typeof Worker>"u"||typeof OffscreenCanvas>"u"||typeof HTMLCanvasElement>"u"||!HTMLCanvasElement.prototype.transferControlToOffscreen)return!1;let t=!1;try{let e=URL.createObjectURL(new Blob([""],{type:"text/javascript"}));new Worker(e,{get type(){return t=!0,"module"}}).terminate(),URL.revokeObjectURL(e)}catch{return!1}return t}function Xy(t){let e=t.canvas,a=t.quality||"high",o=!!t.allowFly,s=!!t.allowRun,r=o?Ys:Cu,n={...t.options||{},...t.sandBase?{sandBase:String(t.sandBase)}:{}};n.canyon==null&&typeof location<"u"&&(n.canyon=new URLSearchParams(location.search).get("canyon")==="1");let i={width:t.width||e.clientWidth||innerWidth,height:t.height||e.clientHeight||innerHeight,pixelRatio:t.pixelRatio??Math.min(devicePixelRatio,a==="low"?1:1.5)},l={minutesBeforeSunset:n.minutesBeforeSunset??35,toneCurve:n.toneCurve||"Neutral",eyeAdaptation:n.eyeAdaptation??!0,compensation:n.ev??0,bloom:.35,antialias:n.antialias??!0,paused:!!n.paused,tideMode:"real",tideOffset:0,swellHeight:n.swellHeight??vo,windSpeed:n.windSpeed??ro,seaTemp:n.seaTemp??ir,surfactant:n.surfactant??ln},c="warm",h=t.heavyWorkAllowed??!0,u={t:n.time??0,at:_h(),paused:!!n.paused,exposure:n.exposure??.5,frameMs:0},d=null,f=!1,p=!1,m=null,x=null,w=null,g=null,v=null,y=new Set,b=new Set,A=[],M,R,_=new Promise((D,J)=>{M=D,R=J});_.catch(()=>{});let C=null;function I(D){switch(D.type){case"progress":for(let J of y)J({label:D.label,fraction:D.fraction});break;case"log":console.log(`beach: ${D.text}`);break;case"waveField":m=D.data,x=null;break;case"seaClock":g=D.clock,x?.setSeaClock(D.clock);break;case"voiceData":w={sampleRate:D.sampleRate,data:D.data};break;case"ready":f=!0,C={mode:v.mode,ms:D.ms,programs:D.programs,startup:D.startup},M(C);break;case"frame":{u.t=D.t,u.at=D.at,u.paused=D.paused,u.exposure=D.exposure,u.frameMs=D.ms,le.surfaceAtCamera=D.water??null,le.state=D.view??null;for(let de of b)de(D);let J=A;A=[];for(let de of J)de(D);break}case"error":!f&&v.mode==="worker"?W(D.message):(console.error("beach:",D.message),f||R(new Error(D.message)));break;default:break}}function z(){let D=t.workerUrl||new URL("./beachWorker.js",import.meta.url),J=new Worker(D,{type:"module",name:"beach"});J.onmessage=we=>I(we.data),J.onerror=we=>{we.preventDefault?.(),f?console.error("beach worker:",we.message):W(we.message||"worker failed to load")};let de=e.transferControlToOffscreen();v={mode:"worker",send:(we,ge)=>J.postMessage(we,ge||[]),close:()=>J.terminate()},v.send({type:"init",canvas:de,...i,quality:a,options:n},[de])}async function G(){let{createBeachRunner:D}=await w1().then(()=>x1);if(p)return;let J=D({post:de=>I(de)});v={mode:"main",send:de=>J(de),close:()=>{}},v.send({type:"init",canvas:e,...i,quality:a,options:n})}function U(){v.send({type:"heavy",on:h});for(let[D,J]of Object.entries(l))v.send({type:"set",key:D,value:J});d&&v.send(d),v.send({type:"running",mode:c})}function W(D){if(p||v?.mode==="main")return;console.warn(`beach: worker unavailable (${D}); running on the page's thread`),v?.close(),v={mode:"main",send:()=>{},close:()=>{}};let J=e.cloneNode(!1);e.replaceWith(J),e=J,F(),G().then(U).catch(de=>R(de))}let q=new ps.PerspectiveCamera(55,i.width/i.height,ws,$n),Y=null,j=null,V=!1,ee="West, into the sun",re=t.headMotion??null;function N(D){let J=ve.getTime(),de=H?Z.footstep(D,J):Ti(D.x,D.z,le.surfaceAtCamera,x,J);de.kind==="splash"&&v?.send({type:"step",x:D.x,z:D.z,dip:Ud(D,de.depth)})}function F(){let D=j;j=new ti(q,e,{allowFly:o,allowRun:s}),D&&(j.yaw=D.yaw,j.pitch=D.pitch,j.fly=D.fly,j.eye=D.eye,j.crouched=D.crouched,D.dispose()),j.headMotion=re,j.onStep=N,j.enabled=V}F(),j.apply(r[ee]);function L(){let D=new ps.Vector3(0,0,-1).applyQuaternion(q.quaternion);return{yaw:(Math.atan2(D.x,-D.z)*b1%360+360)%360,pitch:Math.asin(ps.MathUtils.clamp(D.y,-1,1))*b1}}function B(){let{yaw:D,pitch:J}=L();j.yaw=D,j.pitch=J}function T(D=!1){q.updateMatrixWorld();let J=q.position.toArray(),de=q.quaternion.toArray();!D&&d&&d.fov===q.fov&&d.aspect===Y&&J.every((we,ge)=>we===d.p[ge])&&de.every((we,ge)=>we===d.q[ge])||(d={type:"pose",p:J,q:de,fov:q.fov,aspect:Y},v?.send(d))}let P=()=>Vl-l.minutesBeforeSunset*6e4;function E(D){return r[D]?(ee=D,j.apply(m0(D,_s(P()))||r[D]),k.walked=!1,T(),!0):!1}let S=.4,k={on:!1,walked:!1};function O(D){let J=m0(ee,_s(P()));if(!J||J.fly)return;let de=q.position,we=1-Math.exp(-D/S),ge=de.x+(J.x-de.x)*we,ce=de.z+(J.z-de.z)*we;Math.abs(ge-de.x)+Math.abs(ce-de.z)<1e-5||(de.set(ge,De(ge,ce)+j.eye,ce),q.updateMatrixWorld())}let K={enable(){V||(B(),j.keys.clear(),V=j.enabled=!0,Ue())},disable(){V=j.enabled=!1,j.keys.clear(),document.pointerLockElement===e&&document.exitPointerLock(),Ue()},lock(){V&&j.lock()},get enabled(){return V},get fly(){return j.fly},setFly(D){j.setFly(D)},applyPreset:E,get view(){return j}},Z=null,H=!1,X=.8,ie=null,le={surfaceAtCamera:null,state:null},Q={start(D,J){return H?Promise.resolve():(ie??=(async()=>{await _,Z||(x??=vn.deserialize(m),te&&x.setClock(te.when,te.t),x.setTide(l.tideMode,l.tideOffset),x.setSwell(l.swellHeight),g&&x.setSeaClock(g),Z=new Ci(x,{...D?{context:D}:{},...J?{destination:J}:{},voiceData:w}),Z.setWindSpeed?.(l.windSpeed),hr(l.windSpeed),cn(l.seaTemp),hn(l.surfactant)),await Z.start(),H=!0,Q.setVolume(X),Ue()})().finally(()=>{ie=null}),ie)},setVolume(D,J=0){if(X=Math.max(0,D),!Z||!Z.master)return;Z.volume=X;let de=Z.master.gain,we=Z.ctx.currentTime;de.cancelScheduledValues(we),de.setValueAtTime(de.value,we),J>0?de.linearRampToValueAtTime(X,we+J):de.setTargetAtTime(X,we,.05)},async stop(){H=!1,Ue(),Z&&await Z.stop()},get volume(){return X},get started(){return H},get surf(){return Z}},te=null,ne=(D,J)=>{l[D]=J,v?.send({type:"set",key:D,value:J}),D==="minutesBeforeSunset"&&(te={when:Vl-J*6e4,t:ve.getTime()},x?.setClock(te.when,te.t)),(D==="tideMode"||D==="tideOffset")&&x?.setTide(l.tideMode,l.tideOffset),D==="swellHeight"&&x?.setSwell(J),D==="windSpeed"&&(Z?.setWindSpeed?.(J),hr(J)),D==="seaTemp"&&cn(J),D==="surfactant"&&hn(J)},pe=null,Ee=-1/0,Fe=new Set,se=(D,J,de)=>Math.min(de,Math.max(J,Number(D))),xe={preset:{label:"View",type:"choice",options:()=>Object.keys(r),get:()=>ee,set:D=>E(D)},minutesBeforeSunset:{label:"Time of day",type:"range",...In,unit:"minutes before sunset",get:()=>l.minutesBeforeSunset,set:D=>ne("minutesBeforeSunset",Math.round(se(D,In.min,In.max)*10)/10)},eyeAdaptation:{label:"Eye adaptation",type:"toggle",get:()=>l.eyeAdaptation,set:D=>ne("eyeAdaptation",!!D)},exposureComp:{label:"Exposure comp.",type:"range",min:-3,max:3,step:.1,unit:"EV",get:()=>l.compensation,set:D=>ne("compensation",se(D,-3,3))},toneCurve:{label:"Tone curve",type:"choice",options:()=>y1,get:()=>l.toneCurve,set:D=>y1.includes(D)&&ne("toneCurve",D)},bloom:{label:"Bloom",type:"range",min:0,max:1.5,step:.01,get:()=>l.bloom,set:D=>ne("bloom",se(D,0,1.5))},antialias:{label:"Antialiasing",type:"toggle",get:()=>l.antialias,set:D=>ne("antialias",!!D)},headMotion:{label:"Head motion",type:"toggle",get:()=>j.headMotion,set:D=>{re=!!D,j.headMotion=re}},volume:{label:"Volume",type:"range",min:0,max:1,step:.01,get:()=>X,set:D=>Q.setVolume(se(D,0,1),.1)},sound:{label:"Sound",type:"toggle",available:()=>!!pe,get:()=>pe?!!pe.get():!1,set:D=>pe?.set(!!D)},paused:{label:"Pause",type:"toggle",get:()=>l.paused,set:D=>ne("paused",!!D)},tideMode:{label:"Tide",type:"choice",options:()=>["real","fixed"],get:()=>l.tideMode,set:D=>ne("tideMode",D==="fixed"?"fixed":"real")},tideOffset:{label:"Tide offset",type:"range",min:-1.5,max:1.5,step:.05,unit:"m",get:()=>l.tideOffset,set:D=>ne("tideOffset",se(D,-1.5,1.5))},swellHeight:{label:"Swell",group:"Sea state",type:"range",...Sh,unit:"m",get:()=>l.swellHeight,set:D=>ne("swellHeight",Math.round(se(D,Sh.min,Sh.max)*100)/100)},windSpeed:{label:"Wind",group:"Sea state",type:"range",...Eh,unit:"m/s",get:()=>l.windSpeed,set:D=>ne("windSpeed",Math.round(se(D,Eh.min,Eh.max)*10)/10)},seaTemp:{label:"Water temperature",group:"Sea state",type:"range",...rr,unit:"\xB0C",get:()=>l.seaTemp,set:D=>ne("seaTemp",Math.round(se(D,rr.min,rr.max)*10)/10)},surfactant:{label:"Surfactant",group:"Sea state",type:"range",...nr,unit:"mg/L Triton X-100 eq.",get:()=>l.surfactant,set:D=>ne("surfactant",Math.round(se(D,nr.min,nr.max)*100)/100)}},fe=()=>Object.keys(xe).filter(D=>!xe[D].available||xe[D].available()),_e=()=>Object.fromEntries(fe().map(D=>[D,xe[D].get()])),Pe=D=>{if(!D.length)return;let J=_e();for(let de of Fe)de(J,D)},Qe={schema(){return fe().map(D=>{let{get:J,set:de,available:we,options:ge,...ce}=xe[D];return{id:D,...ce,...ge?{options:ge()}:{},value:J()}})},get(D){return D===void 0?_e():xe[D]?.get()},set(D,J){let de=typeof D=="string"?{[D]:J}:D||{},we=[];for(let[ge,ce]of Object.entries(de)){let ue=xe[ge];if(!ue||ue.available&&!ue.available())continue;let Ce=ue.get();ue.set(ce),ue.get()!==Ce&&we.push(ge)}Pe(we)},onChange(D){return Fe.add(D),()=>Fe.delete(D)},bindSound(D){pe=D,Pe(["sound"])},notify(D=["sound"]){Pe(D)}},Ye=0,ke=0;function Ue(){let D=!p&&(V||H)&&c==="full";D&&!Ye&&(ke=performance.now(),Ye=requestAnimationFrame($)),!D&&Ye&&(cancelAnimationFrame(Ye),Ye=0)}function $(D){Ye=requestAnimationFrame($);let J=Math.min(.1,(D-ke)/1e3);ke=D,V&&(k.on&&!k.walked&&O(J),j.update(J),j.moving&&(k.walked=!0),T()),H&&Z.update(ve.getTime(),q,le)}let ve={ready:_,get canvas(){return e},get mode(){return v?.mode??null},get isReady(){return f},get info(){return C},onProgress(D){return y.add(D),()=>y.delete(D)},onFrame(D){return b.add(D),()=>b.delete(D)},whenRendered(){return new Promise(D=>A.push(D))},setCamera({position:D,yaw:J,pitch:de,fov:we,aspect:ge}={}){if(D&&q.position.copy(Th(D)),J!=null||de!=null){let ce=L();q.lookAt(q.position.clone().add(ei(J??ce.yaw,de??ce.pitch)))}we&&(q.fov=we,q.updateProjectionMatrix()),ge!==void 0&&(Y=ge),B(),T()},setCameraLookAt({position:D,target:J,fov:de,aspect:we}={}){D&&q.position.copy(Th(D)),J&&q.lookAt(Th(J)),de&&(q.fov=de,q.updateProjectionMatrix()),we!==void 0&&(Y=we),B(),T()},getCameraPose(){return{position:q.position.toArray(),...L(),fov:q.fov}},getCamera(){return Promise.resolve(ve.getCameraPose())},camera:q,presets:Object.keys(r),applyPreset(D){E(D)&&Pe(["preset"])},settings:Qe,sunAt:Rh,sunTimeRange:In,setRunning(D,{warm:J=!0}={}){c=D?"full":J?"warm":"off",v?.send({type:"running",mode:c}),Ue()},get running(){return c},setHeavyWorkAllowed(D){h=!!D,v?.send({type:"heavy",on:h})},setSize(D,J,de=i.pixelRatio){i={width:D,height:J,pixelRatio:de},q.aspect=D/J,q.updateProjectionMatrix(),v?.send({type:"size",...i})},setSceneTime(D){ne("minutesBeforeSunset",(Vl-D)/6e4);let J=performance.now();J-Ee>200&&(Ee=J,Pe(["minutesBeforeSunset"]))},getSceneTime:P,setFollowTide(D){k.on=!!D,k.walked=!1},get followingTide(){return k.on&&!k.walked},setTime(D){u.t=D,u.at=_h(),v?.send({type:"time",t:D})},getTime(){return u.paused||c!=="full"?u.t:u.t+Math.min(.25,(_h()-u.at)/1e3)},get exposure(){return u.exposure},setExposure(D){u.exposure=D,v?.send({type:"set",key:"exposure",value:D})},controls:K,audio:Q,dispose(){p||(p=!0,Ue(),v?.send({type:"dispose"}),setTimeout(()=>v?.close(),100),j.dispose(),Q.stop(),R(new Error("disposed")))}};if(T(!0),t.mode?t.mode==="worker":S1())try{z(),U()}catch(D){W(D.message)}else G().then(U).catch(D=>R(D));return ve}var Sh,Eh,b1,_h,Th,Vl,y1,jy,Ky,In,_1=he(()=>{Lt();Ks();v0();Rt();Xn();fr();ri();es();lr();af();Q0();Sh={min:1,max:4.6,step:.05},Eh={min:0,max:15,step:.1},b1=180/Math.PI,_h=()=>performance.timeOrigin+performance.now(),Th=t=>Array.isArray(t)?new ps.Vector3().fromArray(t):new ps.Vector3(t.x,t.y,t.z),Vl=Aa.getTime()+35*6e4,y1=["AgX","ACES","Neutral"],jy=new Intl.DateTimeFormat("en-US",{timeZone:"America/Los_Angeles",hour:"numeric",minute:"2-digit"});Ky=(()=>{let t=0,e=-90;for(let a=0;a<=600;a+=1){let o=Rh(a).elevation;o>e&&(e=o,t=a)}return t})(),In={min:-1080,max:Ky,step:1}});var Uo=t=>t<0?0:t>1?1:t,Ua=(t,e,a)=>t+(e-t)*a,Vr=t=>(t=Uo(t),t*t*(3-2*t)),qr=t=>(t=Uo(t),t*t*t*(t*(t*6-15)+10)),Bh=t=>.5-.5*Math.cos(Math.PI*Uo(t));function Gh(){let t=new Set,e=0,a=performance.now(),o=null,s=null,r=[],n="boot";function i(l){let c=l-a;a=l,r.push([Math.round(c*10)/10,n,Math.round(l)]),r.length>2e4&&r.splice(0,5e3),o||(e+=Math.min(.1,c/1e3));for(let h of[...t])h(e);requestAnimationFrame(i)}return requestAnimationFrame(i),{get t(){return e},get held(){return!!o},frames:r,setLabel(l){n=l},onTick(l){return t.add(l),()=>t.delete(l)},holdAt(l,c){return new Promise(h=>{s={stage:l,k:c,resolve:h}})},release(){o=null},checkHold(l,c){if(s&&s.stage===l&&c>=s.k){let h=s;return s=null,o=h,h.resolve({stage:l,k:h.k}),h.k}return c},anim(l,c,h){return new Promise(u=>{let d=e,f=-1,p=this.onTick(m=>{if(o){f>=0&&h(f);return}let x=c>0?Uo((m-d)/c):1;x=this.checkHold(l,x),f=x,h(x),x>=1&&!o&&(p(),u())})})},wait(l){return this.anim("wait",l,()=>{})}}}var $s=Math.PI/180;function Ih(t,e,a,o,s,r=s){let n=Ua(e.x,0,t),i=Ua(e.y,0,t),l=Ua(e.x+e.width,a,t),c=Ua(e.y+e.height,o,t),h=l-n,u=c-i,d=(n+l)/2,f=(i+c)/2,p=Ua(s,r,t),m=2*Math.atan(Math.tan(p*$s/2)*o/u)/$s;return{clip:{top:i,right:a-l,bottom:o-c,left:n},width:h,height:u,tx:d-a/2,ty:f-o/2,centre:{x:d,y:f},fov:m}}function $r(t,e){let a=t*$s,o=e*$s;return[Math.cos(o)*Math.sin(a),Math.sin(o),-Math.cos(o)*Math.cos(a)]}function qn(t){let e=Math.hypot(t[0],t[1],t[2])||1;return{yaw:(Math.atan2(t[0],-t[2])/$s%360+360)%360,pitch:Math.asin(t[1]/e)/$s}}function Uh({position:t,target:e,fov:a}){let o=[e[0]-t[0],e[1]-t[1],e[2]-t[2]];return{position:[...t],...qn(o),fov:a}}function Jl(t,e,a){let o=((e.yaw-t.yaw)%360+540)%360-180;return{position:t.position.map((s,r)=>Ua(s,e.position[r],a)),yaw:t.yaw+o*a,pitch:Ua(t.pitch,e.pitch,a),fov:Ua(t.fov,e.fov,a)}}function js(t,e=100){let a=$r(t.yaw,t.pitch);return{position:t.position,target:t.position.map((o,s)=>o+a[s]*e),fov:t.fov}}var W1=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],jr=3,Kr=4*jr,O1=(()=>{let t=document.createElement("canvas");t.width=t.height=Kr;let e=t.getContext("2d"),a=[];for(let o=0;o<=16;o++){e.clearRect(0,0,Kr,Kr),e.fillStyle="#000";for(let s=0;s<16;s++)W1[s]>=o&&e.fillRect((s&3)*jr,(s>>2)*jr,jr,jr);a.push(`url(${t.toDataURL()})`)}return a})();function e0(t,e){let a=t.filter(Boolean).map(s=>{let r=s.getBoundingClientRect(),n=Math.max(r.left-e.x,0,e.x-r.right),i=Math.max(r.top-e.y,0,e.y-r.bottom);s.style.removeProperty("filter");let l=getComputedStyle(s).filter;return{el:s,dist:Math.hypot(n,i),shown:-1,baseFilter:l&&l!=="none"?l+" ":""}}),o=Math.max(1,...a.map(s=>s.dist));for(let s of a)s.delay=.4*s.dist/o;return{set(s){for(let r of a){let n=Vr(Uo((s-r.delay)/.6)),i=Math.round(n*16),l=n<=0?-2:i*1e3+Math.round(n*100);if(l===r.shown)continue;r.shown=l;let c=r.el.style;if(n<=0){c.removeProperty("mask-image"),c.removeProperty("-webkit-mask-image"),c.removeProperty("filter"),c.removeProperty("visibility"),c.removeProperty("mask-size"),c.removeProperty("-webkit-mask-size"),c.removeProperty("mask-repeat"),c.removeProperty("-webkit-mask-repeat");continue}if(i>=16){c.visibility="hidden";continue}c.removeProperty("visibility"),c.maskImage=c.webkitMaskImage=O1[i],c.maskSize=c.webkitMaskSize=`${Kr}px ${Kr}px`,c.maskRepeat=c.webkitMaskRepeat="repeat",c.filter=`${r.baseFilter}blur(${(n*3).toFixed(2)}px)`}}}}Ks();Lt();Lt();var Xh=Aa,bs=6e4,q1=1440*bs,s0=-480*bs,Yh=30,$1=60,ys=t=>((t+s0)/bs%1440+1440)%1440;function Qh(){if(Xh)return Xh.getTime();let t=new Date(Date.now()+s0);return Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate(),16,21)-s0}function Zh({now:t=null}={}){let e=Date.now(),a=null;if(t&&/^\d{1,2}:\d{2}$/.test(t)){let[u,d]=t.split(":").map(Number);a=u*60+d}let o=()=>{if(a!=null)return(a+(Date.now()-e)/bs)%1440;let u=new Date;return u.getHours()*60+u.getMinutes()+u.getSeconds()/60+u.getMilliseconds()/bs},s="fixed",r=Qh(),n=0,i=null,l=(u,d)=>u+((d-ys(u))%1440+1440)%1440*bs,c=(u,d)=>{let f=((d-ys(u))%1440+1440)%1440;return f>720&&(f-=1440),u+f*bs},h=u=>{s="running",r=u,n=u-Date.now(),i=null};return{tick(){if(s==="lapse"){let u=Math.min(1,(performance.now()-i.t0)/(i.seconds*1e3)),d=i.to+(Date.now()-i.wall0);r=i.from+(d-i.from)*Bh(u),u>=1&&h(d)}else s==="running"&&(r=Date.now()+n);return r},get ms(){return r},get mode(){return s},get live(){if(s!=="running")return!1;let u=Math.abs(ys(r)-o());return Math.min(u,1440-u)<.5},visitorMinute:o,reset(){s="fixed",r=Qh(),i=null},startLapse(){let u=r,d=l(u,o()),f=(d-u)/q1;if(f*1440<1)return h(d),0;let p=Yh+($1-Yh)*f;return s="lapse",i={from:u,to:d,seconds:p,t0:performance.now(),wall0:Date.now()},p},jumpTo(u){h(c(r,u))},now(){h(c(r,o()))}}}var eu=t=>Eo(new Date(t),oa.lat,oa.lon).elevation;function j1(t){let e=t-ys(t)*6e4,a=s=>eu(e+s*6e4)>0,o=(s,r)=>{for(let n=0;n<20;n++){let i=.5*(s+r);a(i)===a(s)?s=i:r=i}return .5*(s+r)};return{rise:o(0,720),set:o(720,1439)}}var r0={"West, into the sun":"WEST","North along the crescent":"NORTH","South to the headland":"SOUTH","Behind: hills and rays":"BEHIND","Overhead rays":"RAYS","At the waterline":"SHORE"},n0=["Neutral","AgX","ACES"],K1=t=>{let e=Math.floor(t/60)%24,a=Math.floor(t%60);return{h12:(e+11)%12+1,mm:String(a).padStart(2,"0"),ampm:e<12?"AM":"PM"}},X1=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`;function da(t,e={},a=""){let o=document.createElement(t);for(let[s,r]of Object.entries(e))o.setAttribute(s,r);return a&&(o.innerHTML=a),o}var Jh=(t,e={},a="k")=>da("button",{type:"button",class:a,...e},`<span class="k-top">${t}</span>`);function tu({settings:t,presets:e=Object.keys(r0),sound:a,clock:o,onOpenChange:s}){let r=da("aside",{class:"drawer",id:"ch3-drawer","aria-label":"Scene controls","aria-hidden":"true"});r.inert=!0;let n=da("div",{class:"plate"});n.innerHTML=`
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
    <button type="button" class="k k-now" aria-label="Back to your time of day, in real time" aria-pressed="false"><span class="k-top">NOW</span></button>`;let i=n.querySelector(".dial"),l=n.querySelector(".dial-sun"),c=n.querySelector(".dial-hand"),h=n.querySelector(".dial-night"),u=n.querySelector(".dial-horizon"),d=n.querySelector(".dial-ticks"),f=n.querySelector(".k-now"),p=n.querySelector(".t-num"),m=n.querySelector(".t-ampm"),x=n.querySelector(".plate-sub"),w=100,g=100,v=82,y=H=>(H-720)/1440*2*Math.PI,b=(H,X=v)=>[w+X*Math.sin(y(H)),g-X*Math.cos(y(H))];for(let H=0;H<24;H++){let X=H%6===0,[ie,le]=b(H*60,v-(X?9:5)),[Q,te]=b(H*60,v+1);if(d.insertAdjacentHTML("beforeend",`<line class="${X?"major":""}" x1="${ie.toFixed(1)}" y1="${le.toFixed(1)}" x2="${Q.toFixed(1)}" y2="${te.toFixed(1)}"/>`),X){let[ne,pe]=b(H*60,v-20);d.insertAdjacentHTML("beforeend",`<text x="${ne.toFixed(1)}" y="${(pe+3.5).toFixed(1)}">${(H+11)%12+1}</text>`)}}let A=null;function M(H){let X=Math.floor((H-288e5)/864e5);if(X===A)return;A=X;let{rise:ie,set:le}=j1(H),[Q,te]=b(le),[ne,pe]=b(ie),Ee=(ie+1440-le)%1440>720?1:0;h.setAttribute("d",`M ${Q.toFixed(2)} ${te.toFixed(2)} A ${v} ${v} 0 ${Ee} 1 ${ne.toFixed(2)} ${pe.toFixed(2)} Z`),u.setAttribute("x1",Q.toFixed(2)),u.setAttribute("y1",te.toFixed(2)),u.setAttribute("x2",ne.toFixed(2)),u.setAttribute("y2",pe.toFixed(2))}function R(){let H=o.ms,X=ys(H);M(H);let[ie,le]=b(X);l.setAttribute("transform",`translate(${ie.toFixed(2)} ${le.toFixed(2)})`);let[Q,te]=b(X,v-14);c.setAttribute("x2",Q.toFixed(2)),c.setAttribute("y2",te.toFixed(2));let ne=eu(H);l.classList.toggle("below",ne<0);let pe=K1(X);p.textContent=`${pe.h12}:${pe.mm}`,m.textContent=pe.ampm;let Ee;if(o.mode==="lapse")Ee="TIME-LAPSE";else if(o.live)Ee="LIVE";else if(o.mode==="fixed")Ee="AS IT WAS";else{let Fe=X-o.visitorMinute();Fe=(Fe%1440+1440)%1440,Fe>720&&(Fe-=1440),Ee=`${Fe>=0?"+":"\u2212"}${X1(Math.abs(Fe))}`}x.textContent=`SUN ${ne.toFixed(1)}\xB0 \xB7 ${Ee}`,f.setAttribute("aria-pressed",String(o.live)),i.setAttribute("aria-valuenow",String(Math.floor(X))),i.setAttribute("aria-valuetext",`${pe.h12}:${pe.mm} ${pe.ampm}, sun ${ne.toFixed(0)} degrees ${ne>=0?"up":"below the horizon"}${o.live?", your time":""}`)}let _=H=>{o.jumpTo((H%1440+1440)%1440),R()},C=H=>{let X=i.getBoundingClientRect(),ie=(H.clientX-X.left)/X.width*200-w,le=g-(H.clientY-X.top)/X.height*200;return 720+Math.atan2(ie,le)/(2*Math.PI)*1440};i.addEventListener("pointerdown",H=>{i.setPointerCapture(H.pointerId),i.classList.add("drag"),_(C(H))}),i.addEventListener("pointermove",H=>{i.hasPointerCapture(H.pointerId)&&_(C(H))}),i.addEventListener("pointerup",()=>i.classList.remove("drag")),i.addEventListener("keydown",H=>{let X={ArrowRight:15,ArrowUp:15,ArrowLeft:-15,ArrowDown:-15,PageUp:60,PageDown:-60}[H.key];X?(_(ys(o.ms)+X),H.preventDefault()):H.key==="Home"&&(o.now(),R(),H.preventDefault())}),f.addEventListener("click",()=>{o.now(),R()});let I=da("div",{class:"panel views",role:"group","aria-label":"View"});I.append(da("div",{class:"panel-label","aria-hidden":"true"},"VIEW"));let z=da("div",{class:"view-grid"});I.append(z);let G=new Map;for(let H of e.filter(X=>r0[X])){let X=Jh(r0[H]||H.toUpperCase(),{"aria-label":H,"aria-pressed":"false",title:H});X.addEventListener("click",()=>t.set({preset:H})),G.set(H,X),z.append(X)}let U=da("div",{class:"panel slots"}),W=da("div",{class:"panel sea",role:"group","aria-label":"Sea state"});W.append(da("div",{class:"panel-label","aria-hidden":"true"},"SEA STATE"));let q=da("div",{class:"sea-slots"});W.append(q);let Y=(H,X,ie,le,Q,te,ne=U)=>{let pe=`slot-${H}`,Ee=da("div",{class:"slot"});Ee.innerHTML=`<label for="${pe}">${X}</label><input id="${pe}" type="range" min="${ie}" max="${le}" step="${Q}"><output for="${pe}"></output>`;let Fe=Ee.querySelector("input"),se=Ee.querySelector("output");return Fe.addEventListener("input",()=>{se.textContent=te(Number(Fe.value)),t.set({[H]:Number(Fe.value)})}),ne.append(Ee),{set(xe){Fe.value=String(xe),se.textContent=te(xe)}}},j={exposureComp:Y("exposureComp","EXPOSURE",-3,3,.1,H=>`${H>0?"+":H<0?"\u2212":""}${Math.abs(H).toFixed(1)} EV`),bloom:Y("bloom","BLOOM",0,1.5,.01,H=>H.toFixed(2)),volume:Y("volume","VOLUME",0,1,.01,H=>`${Math.round(H*100)}`),swellHeight:Y("swellHeight","SWELL",1,4.6,.01,H=>`${H.toFixed(2)} M`,q),windSpeed:Y("windSpeed","WIND",0,15,.1,H=>`${H.toFixed(0)} M/S`,q)},V=Jh("HEAD MOTION",{class:"k k-head","aria-label":"Head motion while walking","aria-pressed":"false"});V.addEventListener("click",()=>t.set({headMotion:!t.get().headMotion})),t.get().headMotion!=null&&U.append(V);let ee=da("div",{class:"console-col",role:"group","aria-label":"Switches"}),re=(H,X,ie,le,Q)=>{let te=da("button",{type:"button",class:`ck ${H}`,"aria-label":le},`<span class="k-top"><b>${X}</b><small></small></span>`);return te.querySelector("small").textContent=ie,te.addEventListener("click",Q),ee.append(te),{b:te,sub:ne=>{te.querySelector("small").textContent=ne}}},N=re("ck-reset","PAUSE","RUNNING","Pause the waves",()=>t.set({paused:!t.get().paused})),F=re("ck-option","OPTION","NEUTRAL","Tone curve",()=>{let H=t.get().toneCurve;t.set({toneCurve:n0[(n0.indexOf(H)+1)%n0.length]})}),L=re("ck-select","SELECT","EYE ON","Eye adaptation",()=>t.set({eyeAdaptation:!t.get().eyeAdaptation})),B=re("ck-start","START","SOUND OFF","Sound",()=>a.set(!a.get())),T=da("div",{class:"lower"});T.append(U,ee);let P=da("div",{class:"case"});P.append(n,I,T,W),r.append(P),document.body.append(r),r.addEventListener("keydown",H=>{H.stopPropagation(),H.key==="Escape"&&Z.close()}),r.addEventListener("keyup",H=>H.stopPropagation());function E(H){if(H){for(let X of Object.keys(j))H[X]!=null&&document.activeElement?.id!==`slot-${X}`&&j[X].set(H[X]);for(let[X,ie]of G)ie.setAttribute("aria-pressed",String(H.preset===X));N.b.setAttribute("aria-pressed",String(!!H.paused)),N.sub(H.paused?"PAUSED":"RUNNING"),F.sub(String(H.toneCurve||"Neutral").toUpperCase()),L.b.setAttribute("aria-pressed",String(!!H.eyeAdaptation)),L.sub(H.eyeAdaptation?"EYE ON":"EYE OFF"),V.setAttribute("aria-pressed",String(!!H.headMotion))}}function S(){let H=a.get();B.b.setAttribute("aria-pressed",String(H)),B.sub(H?"SOUND ON":"SOUND OFF")}t.onChange?.(E),R();let k=0,O=()=>{R(),k=requestAnimationFrame(O)},K=!1,Z={get isOpen(){return K},setOpen(H){K=H,r.classList.toggle("open",H),r.inert=!H,r.setAttribute("aria-hidden",String(!H)),H?(E(t.get()),S(),k||O()):k&&(cancelAnimationFrame(k),k=0),s?.(H)},close(){Z.setOpen(!1)},syncSound:S,root:r};return Z}function au({settings:t,presets:e,sound:a,clock:o,onReturn:s}){let r=document.createElement("div");r.className="ch3",r.innerHTML=`
    <button type="button" class="k ch3-reveal" aria-expanded="false" aria-controls="ch3-drawer" title="Scene controls"><span class="k-top">CONTROLS</span></button>
    <p class="ch3-hint" aria-hidden="true">Click the view to look around \xB7 WASD to walk \xB7 C to crouch \xB7 Esc frees the mouse</p>
    <button type="button" class="k ch3-space" aria-label="Return to chapter one, as it ran"><span class="k-top">AS IT RAN</span></button>`,document.body.appendChild(r);let n=r.querySelector(".ch3-reveal"),i=r.querySelector(".ch3-space"),l=r.querySelector(".ch3-hint"),c=null,h=tu({settings:t,presets:e,sound:a,clock:o,onOpenChange:u=>{n.setAttribute("aria-expanded",String(u)),n.classList.toggle("latched",u),u&&l.classList.remove("on")}});return n.addEventListener("click",u=>{u.stopPropagation(),h.setOpen(!h.isOpen)}),i.addEventListener("click",u=>{u.stopPropagation(),!i.disabled&&(i.disabled=!0,s())}),{show(){r.classList.add("on"),i.disabled=!1,l.classList.add("on"),clearTimeout(c),c=setTimeout(()=>l.classList.remove("on"),7e3)},hide(){r.classList.remove("on"),l.classList.remove("on"),h.close()},dismissHint(){l.classList.remove("on")},syncSound(){h.syncSound()},drawer:h,elements:{root:r,reveal:n,space:i,hint:l}}}var ou=[[50,57,61,64,66],[47,54,57,62,64],[43,50,54,59,61],[45,52,59,62,66],[50,57,62,64,69],[40,47,54,57,62],[43,50,57,59,66],[45,52,57,61,64]],i0=10,Y1=4.5,Q1=7,Z1=t=>440*Math.pow(2,(t-69)/12);function J1(t,e,a){let o=Math.round(t.sampleRate*e),s=t.createBuffer(2,o,t.sampleRate);for(let r=0;r<2;r++){let n=s.getChannelData(r),i=0;for(let l=0;l<o;l++){let c=l/o,h=.25+.7*c;i=i*h+(Math.random()*2-1)*(1-h),n[l]=i*Math.pow(1-c,a)*2.2}}return s}function su(t,e=t.destination){let a=t.createGain();a.gain.value=0,a.connect(e);let o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=900,o.Q.value=.9;let s=t.createOscillator(),r=t.createOscillator(),n=t.createGain(),i=t.createGain();s.frequency.value=.031,r.frequency.value=.0127,n.gain.value=420,i.gain.value=260,s.connect(n).connect(o.frequency),r.connect(i).connect(o.frequency),s.start(),r.start();let l=t.createWaveShaper(),c=new Float32Array(1024);for(let I=0;I<1024;I++){let z=I/511.5-1;c[I]=Math.tanh(1.6*z)/Math.tanh(1.6)}l.curve=c;let h=t.createGain();h.gain.value=.5,h.connect(l).connect(o);let u=t.createGain();u.gain.value=.55;let d=t.createConvolver();d.buffer=J1(t,7,2.6);let f=t.createGain();f.gain.value=.75;let p=t.createDelay(2),m=t.createDelay(2);p.delayTime.value=.62,m.delayTime.value=.93;let x=t.createGain();x.gain.value=.42;let w=t.createBiquadFilter();w.type="lowpass",w.frequency.value=1800;let g=t.createChannelMerger(2),v=t.createGain();v.gain.value=.22,o.connect(u).connect(a),o.connect(d).connect(f).connect(a),o.connect(v).connect(p),p.connect(m).connect(w).connect(x).connect(p),p.connect(g,0,0),m.connect(g,0,1),g.connect(a);let y=[],b=null,A=0,M=!1,R=0;function _(I,z){let G=z+i0+Q1;for(let U=0;U<I.length;U++){let W=Z1(I[U]),q=t.createGain(),Y=t.createStereoPanner();Y.pan.value=(U/(I.length-1)-.5)*1.1;let j=.1*(1-U*.09);q.gain.setValueAtTime(0,z),q.gain.linearRampToValueAtTime(j,z+Y1),q.gain.setValueAtTime(j,z+i0),q.gain.linearRampToValueAtTime(0,G),q.connect(Y).connect(h);let V=t.createOscillator(),ee=t.createGain();V.frequency.value=.15+Math.random()*.2,ee.gain.value=3+Math.random()*3,V.connect(ee);let re=[["sawtooth",W,-9,.5],["sawtooth",W,8,.5],["triangle",W/2,0,.9]],N=[V];for(let[L,B,T,P]of re){let E=t.createOscillator();E.type=L,E.frequency.value=B,E.detune.value=T+(Math.random()-.5)*4,ee.connect(E.detune);let S=t.createGain();S.gain.value=P,E.connect(S).connect(q),N.push(E)}for(let L of N)L.start(z),L.stop(G+.1);let F={oscs:N,g:q};y.push(F),N[1].onended=()=>{q.disconnect();let L=y.indexOf(F);L>=0&&y.splice(L,1)}}}function C(){M&&(_(ou[A%ou.length],t.currentTime+.05),A++,b=setTimeout(C,i0*1e3))}return{output:a,get playing(){return M},start(I=.9,z=6){let G=t.currentTime;a.gain.cancelScheduledValues(G),a.gain.setValueAtTime(a.gain.value,G),a.gain.linearRampToValueAtTime(I,G+z),R++,M||(M=!0,C())},stop(I=6){let z=t.currentTime;a.gain.cancelScheduledValues(z),a.gain.setValueAtTime(a.gain.value,z),a.gain.linearRampToValueAtTime(0,z+I),M=!1,clearTimeout(b);let G=++R;setTimeout(()=>{if(G===R)for(let U of[...y])for(let W of U.oscs)try{W.stop()}catch{}},I*1e3+100)}}}var l0=Math.PI/180,eg=$r(240,5);function ru(t,e,a,o,s=0){let r=o.position,n=[o.target[0]-r[0],o.target[1]-r[1],o.target[2]-r[2]],i=Math.hypot(...n);n.forEach((v,y)=>{n[y]=v/i});let l=[-n[2],0,n[0]],c=Math.hypot(...l);l.forEach((v,y)=>{l[y]=v/c});let h=[l[1]*n[2]-l[2]*n[1],l[2]*n[0]-l[0]*n[2],l[0]*n[1]-l[1]*n[0]],u=Math.tan(o.fov*l0/2),d=e/a,f=v=>{let y=v[0]*n[0]+v[1]*n[1]+v[2]*n[2];if(y<=0)return null;let b=(v[0]*l[0]+v[1]*l[1]+v[2]*l[2])/y,A=(v[0]*h[0]+v[1]*h[1]+v[2]*h[2])/y;return[e/2+b/(u*d)*e/2,a/2-A/u*a/2]},{pitch:p}=qn(n),m=a/2+Math.tan(p*l0)/u*a/2,x=t.createLinearGradient(0,0,0,Math.max(1,m));x.addColorStop(0,s?"#1b2a55":"#2c4f86"),x.addColorStop(1,"#f0b679"),t.fillStyle=x,t.fillRect(0,0,e,a);let w=t.createLinearGradient(0,m,0,a);w.addColorStop(0,"#9a7a5c"),w.addColorStop(.5,"#25384d"),w.addColorStop(1,"#c9a77a"),t.fillStyle=w,t.fillRect(0,m,e,a-m);let g=f(eg);if(g){let v=Math.max(3,.5*l0/u*a/2*2),y=t.createRadialGradient(g[0],g[1],0,g[0],g[1],v*12);y.addColorStop(0,"#fff6dc"),y.addColorStop(.08,"#ffd89a"),y.addColorStop(1,"#ffd89a00"),t.fillStyle=y,t.fillRect(g[0]-v*12,g[1]-v*12,v*24,v*24)}t.fillStyle="#2a1d10";for(let v=-40;v<=60;v+=10)for(let y=-60;y<=60;y+=10){let b=f([v-r[0],0-r[1],y-r[2]]),A=f([v-r[0],2-r[1],y-r[2]]);b&&A&&v>5&&t.fillRect(b[0]-1.5,A[1],3,b[1]-A[1])}}function nu({container:t,speed:e=1}){t.innerHTML=`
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
    </div>`;let a=t.querySelector(".mi-gl"),o=t.querySelector(".mi-tube"),s=a.getContext("2d"),r=[],n=[],i="ran",l="ran",c=0,h=!0,u=0,d=performance.now(),f=g=>{if(g!==l){l=g;for(let v of n)v(g)}},p=t.querySelectorAll(".mi-seg button"),m=g=>{i=g,p.forEach(v=>v.setAttribute("aria-pressed",String(v.dataset.v===g)))};p.forEach(g=>g.addEventListener("click",()=>{if(g.dataset.v!==i){m(g.dataset.v);for(let v of r)v(i)}}));let x=()=>{let g=238+3*Math.sin(u*.023),v=2,y=[12,3.4,4],b=$r(g,v);return{position:y,target:y.map((A,M)=>A+b[M]*100),fov:50}};function w(g){let v=Math.min(.1,(g-d)/1e3)*e;d=g,h&&(u+=v,i==="imagined"?c=Math.min(2,c+v/8):c=Math.max(0,c-v/3),f(i==="imagined"?c<1?"morphing":c<2?"frameFading":"settled":c>0?"morphing":"ran"),document.documentElement.classList.toggle("mock-dream",c>1),c>0?(ru(s,a.width,a.height,x(),1),s.fillStyle=`rgba(0,0,0,${(1-Math.min(1,c)).toFixed(3)})`,s.fillRect(0,0,a.width,a.height)):(s.fillStyle="#000",s.fillRect(0,0,a.width,a.height),s.fillStyle="#d9a23d",s.font="28px monospace",s.fillText("READY",40,60),s.fillText("   the ocean",40,380))),requestAnimationFrame(w)}return requestAnimationFrame(w),{get view(){return i},setView(g){g!==i&&m(g)},onViewChange(g){r.push(g)},onPhase(g){n.push(g)},monitorRect(){let g=o.getBoundingClientRect();return{x:g.left,y:g.top,width:g.width,height:g.height}},glCanvas:a,cameraPose(){let g=x();return{position:g.position,target:g.target,fov:50,aspect:4/3,beach:g}},stop(){h=!1},resume(){h=!0,d=performance.now()},soundGain:null,chromeElements(){return[...t.querySelectorAll(".mi-chrome")]}}}function iu({canvas:t}){let e=t.getContext("2d"),a={position:[26,4.2,0],target:[0,4,-40],fov:55},o=!1,s=1,r=1,n=0,i=[],l=[],c=0,h=new Promise(m=>{let x=()=>{c=Math.min(1,c+.25);for(let w of l)w(c,"mock");c>=1?m():setTimeout(x,500)};setTimeout(x,500)}),u=()=>{ru(e,s,r,a),n++;let m=i;i=[],m.forEach(x=>x())};(function m(){o&&u(),requestAnimationFrame(m)})();let d=!1,f=[],p={minutesBeforeSunset:35,exposureComp:0,eyeAdaptation:!0,toneCurve:"Neutral",bloom:.35,volume:.8,paused:!1,fly:!1,headMotion:!0,preset:"West, into the sun"};return{ready:h,onProgress(m){l.push(m)},setCamera({position:m,yaw:x,pitch:w,fov:g}){let v=$r(x,w);a={position:m,target:m.map((y,b)=>y+v[b]*100),fov:g}},setCameraLookAt(m){a={...m}},setSceneTime(m){p.minutesBeforeSunset=(Date.UTC(2026,11,22,0,56)-m)/6e4},setFollowTide(){},async getCamera(){return{position:a.position,...qn(a.target.map((m,x)=>m-a.position[x])),fov:a.fov}},setRunning(m){o=m},setSize(m,x,w=1){s=t.width=Math.round(m*w),r=t.height=Math.round(x*w)},setTime(){},getTime(){return 0},whenRendered(){return new Promise(m=>i.push(m))},controls:{enable(){d=!0},disable(){d=!1},get enabled(){return d}},audio:{async start(){},setVolume(){}},presets:["West, into the sun","North along the crescent","South to the headland","Behind: hills and rays","Overhead rays","At the waterline","Aerial: the wave field"],settings:{get(){return{...p}},set(m){Object.assign(p,m);for(let x of f)x({...p})},onChange(m){f.push(m)}},dispose(){}}}v0();Rt();var Ur=new URLSearchParams(location.search),A1=(t,e)=>Ur.has(t)&&Ur.get(t)!==""?Number(Ur.get(t)):e,M1=Math.max(.01,A1("speed",1)),C1=Ur.get("mock")||"",Yy=Ur.get("now"),k1=Ur.get("quality")||"high",T1=Math.min(devicePixelRatio||1,A1("dpr",k1==="low"?1:1.5)),ha={rescale:1.6,wait:60/M1,full:.8,warm:.5,crossfade:2.5,open:4.5,ease:7,easeBack:4.5,close:4,fadeOut:2,unwind:1.5},ql={base:2/3,hold:.97},$l={wait:"Going down to the water",full:"As it is",unwind:"Fading",back:"As imagined now"},qs=Ys["West, into the sun"],R1=document.getElementById("intro"),uo=document.getElementById("beach-layer"),jl=document.getElementById("wait");async function Qy(){if(!/intro|all/.test(C1))try{return(await Promise.resolve().then(()=>(Yu(),Xu))).createIntro}catch(t){console.warn("intro: using the mock",t)}return nu}async function Zy(){if(!/beach|all/.test(C1))try{return(await Promise.resolve().then(()=>(_1(),E1))).createBeachHost}catch(t){console.warn("beach host: using the mock",t)}return iu}var Ut=Gh(),Kt="boot",L1=[],F1=null;function Ir(t){Kt=t,F1?.(t),Ut.setLabel(t),document.documentElement.dataset.chapter=t;for(let e of L1.splice(0))e(t)}var Jy=t=>new Promise(e=>{let a=()=>Kt===t?e():L1.push(a);a()});async function eS(){let[t,e]=await Promise.all([Qy(),Zy()]),a=t({container:R1,morphSpeed:M1,externalSound:!0}),o=e({canvas:document.getElementById("beach"),quality:k1,pixelRatio:T1}),s=()=>o.canvas||document.getElementById("beach");F1=F=>o.setHeavyWorkAllowed?.(F==="ran"||F==="settled"),Ir("ran");let r=!1,n=0,i=()=>o.setSize(innerWidth,innerHeight,T1);addEventListener("resize",i),i(),o.setRunning(!1),o.onProgress?.(F=>{n=typeof F=="number"?F:F.fraction,jl.style.setProperty("--p",String(n))});let l=[];o.onFrame?.(F=>{l.push([F.at,F.ms,Kt]),l.length>2e4&&l.splice(0,5e3)}),o.ready.then(()=>{r=!0,jl.classList.remove("on")},F=>{console.error("beach failed to build",F),window.__error=String(F)});let c=()=>o.whenRendered?o.whenRendered():o.onFrame?new Promise(F=>{let L=o.onFrame(()=>{L(),F()})}):Promise.resolve(),h=async()=>o.getCamera?o.getCamera():o.getCameraPose?.(),u={ctx:null,master:null,surfBus:null,pads:null,on:!1,surfStarted:!1,surfLevel:0},d=(F,L)=>{u.surfLevel=F,u.surfBus&&f(u.surfBus.gain,F,L)},f=(F,L,B)=>{let T=u.ctx.currentTime;F.cancelScheduledValues(T),F.setValueAtTime(F.value,T),F.linearRampToValueAtTime(L,T+Math.max(.01,B))},p=(F,L)=>{a.setSoundGain&&a.setSoundGain(F,L)},m=()=>{if(u.ctx)return u.ctx.state!=="running"&&u.ctx.resume().catch(()=>{}),!0;try{let F=new AudioContext({latencyHint:"playback"});return u.ctx=F,u.master=F.createGain(),u.master.gain.value=0,u.master.connect(F.destination),u.surfBus=F.createGain(),u.surfBus.gain.value=0,u.surfBus.connect(u.master),u.pads=su(F,u.master),a.attachAudio?.(F,u.master),!0}catch(F){return console.warn("audio",F),!1}},x=async()=>{if(!(u.surfStarted||!r)){u.surfStarted=!0;try{await o.audio.start(u.ctx,u.surfBus)}catch(F){u.surfStarted=!1,console.warn("surf audio",F)}}};function w(){if(!u.ctx)return;let F=a.view==="imagined";switch(Kt){case"ran":case"morphing":case"settled":F?(p(0,6),u.on&&u.pads.start(.9,8)):(p(1,3),u.pads.stop(4)),d(0,2);break;case"handoff":p(0,3),u.pads.stop(25),u.surfLevel=1,u.on&&(x(),d(1,12));break;case"beach":u.surfLevel=1,u.on&&(x(),d(1,4));break;case"returning":u.pads.stop(2),d(0,5),p(1,8);break}}function g(F){F&&!m()||(u.on=F,u.ctx&&f(u.master.gain,F?1:0,.35),!F&&u.pads&&u.pads.stop(.4),a.setSoundKeyState?.(F),V.syncSound(),F&&w())}a.onSoundKey?.(()=>g(!u.on)),a.onViewChange(()=>{(Kt==="ran"||Kt==="morphing"||Kt==="settled")&&w()}),a.onPhase(F=>{if(Kt==="handoff"||Kt==="beach"||Kt==="returning"){Kt==="returning"&&F==="ran"&&re?.();return}let L=F==="settled"?"settled":F==="ran"?"ran":"morphing";L!==Kt&&(Ir(L),L==="settled"&&b())});let v=a.meter,y=null;function b(){if(y||!v){v||Ut.wait(ha.full).then(()=>{Kt==="settled"&&a.view==="imagined"&&q()});return}v.setLabel($l.wait),v.extend({ratio:ql.base,duration:ha.rescale});let F=Ut.t,L=0,B=-1,T=F,P=!1;r||jl.classList.add("on"),y=Ut.onTick(E=>{let S=E-T;if(T=E,Kt!=="settled"||a.view!=="imagined"){A();return}let k=E-F-ha.rescale;if(k<0||P)return;let O=Uo(k/ha.wait);r||(O=Math.min(O,(ql.hold-ql.base)/(1-ql.base))),L=Math.min(O,L+S*1.5),(L-B>=.002||L>=1)&&(B=L,v.setProgress(L)),L>=1&&(P=!0,v.setLabel($l.full),y(),y=null,Ut.wait(ha.full).then(()=>{Kt==="settled"&&a.view==="imagined"?q():A()}))})}function A(){typeof y=="function"&&y(),y=null,jl.classList.remove("on"),v?.reset({duration:.6})}let M=null,R=18;function _(F){let L=innerWidth,B=innerHeight,T=a.monitorRect(),P=Ih(F,T,L,B,M.fovMon,M.fovMon),E=P.clip;if(uo.style.clipPath=F>=1?"none":`inset(${E.top}px ${E.right}px ${E.bottom}px ${E.left}px round ${(R*(1-F)).toFixed(1)}px)`,s().style.transform=F>=1?"none":`translate(${P.tx.toFixed(1)}px, ${P.ty.toFixed(1)}px)`,F>=1)uo.style.maskImage=uo.style.webkitMaskImage="none";else{let S=Ua(1,1.6,F),k=Ua(50,92,F);uo.style.maskImage=uo.style.webkitMaskImage=`radial-gradient(ellipse ${(P.width/2*S).toFixed(1)}px ${(P.height/2*S).toFixed(1)}px at ${P.centre.x.toFixed(1)}px ${P.centre.y.toFixed(1)}px, #000 ${k.toFixed(1)}%, transparent 100%)`}return P}let C=F=>{let L=De(F.position[0],F.position[2])+1.2;return F.position[1]<L&&(F.position[1]=L),F},I=()=>({position:[qs.x,De(qs.x,qs.z)+je.eye,qs.z],yaw:qs.yaw,pitch:qs.pitch,fov:qs.fov}),z=()=>{let F=a.cameraPose(),L=F.beach||F;return Uh({position:L.position,target:L.target,fov:L.fov??F.fov})},G=()=>a.chromeElements().filter(F=>F.dataset?.sgPart!=="background"),U=()=>{let F=a.monitorRect();return{x:F.x+F.width/2,y:F.y+F.height/2}},W=F=>{R1.inert=F};async function q(){Ir("handoff"),W(!0),w();let F=a.monitorRect();(F.y<0||F.y+F.height>innerHeight)&&(a.scrollToTop?.(),await Ut.wait(.3));let L=z();M={fovMon:L.fov};let B=_(0);o.setCameraLookAt(js({...L,fov:B.fov})),o.setRunning(!0),await Promise.race([Promise.all([c(),Ut.wait(ha.warm)]),Ut.wait(3)]),uo.classList.add("shown"),await Ut.anim("crossfade",ha.crossfade,E=>{_(0),uo.style.opacity=Vr(E).toFixed(3)}),a.stop();let T=e0(G(),U());await Ut.anim("open",ha.open,E=>{let S=_(qr(E));o.setCameraLookAt(js({...L,fov:S.fov})),T.set(E)});let P=I();await Ut.anim("ease",ha.ease,E=>{o.setCameraLookAt(js(C(Jl(L,P,qr(E)))))}),o.setCamera(P),ee()}let Y=Zh({now:Yy}),j=-1/0;Ut.onTick(()=>{if(Kt!=="beach"&&Kt!=="returning")return;let F=Y.tick(),L=performance.now();(Y.mode==="lapse"||L-j>2e3||Math.abs(F-o.getSceneTime?.())>6e4)&&(j=L,o.setSceneTime?.(F))});let V=au({settings:o.settings,presets:o.presets,sound:{get:()=>u.on,set:F=>g(F)},clock:Y,onReturn:()=>N()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement&&V.dismissHint()});function ee(){Ir("beach"),uo.classList.add("live"),o.controls.enable(),o.setFollowTide?.(!0),Y.startLapse(),V.show(),w()}let re=null;async function N(){if(Kt!=="beach")return;Ir("returning"),V.hide(),o.controls.disable(),document.pointerLockElement&&document.exitPointerLock(),uo.classList.remove("live"),w();let F=await Promise.resolve(h()).catch(()=>null)||I(),L=z();M={fovMon:L.fov},await Ut.anim("easeBack",ha.easeBack,P=>{o.setCameraLookAt(js(C(Jl(F,L,qr(P)))))});let B=e0(G(),U());await Ut.anim("close",ha.close,P=>{let E=_(qr(1-P));o.setCameraLookAt(js({...L,fov:E.fov})),B.set(1-P)}),a.resume(),await Ut.anim("fadeOut",ha.fadeOut,P=>{_(0),uo.style.opacity=(1-Vr(P)).toFixed(3)}),B.set(0),uo.classList.remove("shown"),o.setRunning(!1),o.setFollowTide?.(!1),Y.reset(),o.setSceneTime?.(Y.ms),v?.held&&(v.setLabel($l.unwind),v.setProgress(0,ha.unwind),await Ut.wait(ha.unwind),v.setLabel($l.back),await v.reset({duration:ha.rescale}));let T=new Promise(P=>{re=P});a.setView("ran"),w(),await T,re=null,W(!1),Ir("ran")}window.__chapters={intro:a,beach:o,clock:Ut,T:ha,sound:u,sceneClock:Y,get state(){return Kt},get beachReady(){return r},get progress(){return n},whenState:Jy,holdAt:(F,L)=>Ut.holdAt(F,L),release:()=>Ut.release(),beachJank(F=0){let L={},B=null;for(let[E,,S]of l){if(E<F){B=E;continue}B!=null&&(L[S]||=[]).push(E-B),B=E}let T=E=>{let S=[...E].sort((O,K)=>O-K),k=O=>S[Math.min(S.length-1,Math.floor(O*S.length))];return{frames:S.length,median:+k(.5).toFixed(1),p95:+k(.95).toFixed(1),p99:+k(.99).toFixed(1),max:+S[S.length-1].toFixed(1),over33:S.filter(O=>O>33.4).length,over50:S.filter(O=>O>50).length}},P={};for(let E in L)P[E]=T(L[E]);return P},jank(F=0){let L={},B=Ut.frames.slice(F);for(let[E,S]of B)(L[S]||=[]).push(E);let T=E=>{let S=[...E].sort((O,K)=>O-K),k=O=>S[Math.min(S.length-1,Math.floor(O*S.length))];return{frames:S.length,median:k(.5),p95:k(.95),p99:k(.99),max:S[S.length-1],over33:S.filter(O=>O>33.4).length,over50:S.filter(O=>O>50).length}},P={};for(let E in L)P[E]=T(L[E]);return P.all=T(B.map(E=>E[0])),P.long=B.filter(E=>E[0]>100),P}},window.__ready=!0}eS().catch(t=>{console.error(t),window.__error=String(t&&t.stack||t)});
