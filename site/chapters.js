var X1=Object.defineProperty;var qh=t=>e=>{var a=t[e];if(a)return a();throw new Error("Module not found in bundle: "+e)};var he=(t,e,a)=>()=>{if(a)throw a[0];try{return t&&(e=t(t=0)),e}catch(o){throw a=[o],o}};var sa=(t,e)=>{for(var a in e)X1(t,a,{get:e[a],enumerable:!0})};function Ro(t,e,a){let s=(t.getTime()/864e5+24405875e-1-2451545)/36525,r=(280.46646+s*(36000.76983+3032e-7*s))%360,n=357.52911+s*(35999.05029-1537e-7*s),i=.016708634-s*(42037e-9+1267e-10*s),l=Math.sin(n*et)*(1.914602-s*(.004817+14e-6*s))+Math.sin(2*n*et)*(.019993-101e-6*s)+Math.sin(3*n*et)*289e-6,c=r+l,h=125.04-1934.136*s,u=c-.00569-.00478*Math.sin(h*et),f=23+(26+(21.448-s*(46.815+s*(59e-5-s*.001813)))/60)/60+.00256*Math.cos(h*et),p=Math.asin(Math.sin(f*et)*Math.sin(u*et))/et,m=Math.tan(f/2*et)**2,v=4/et*(m*Math.sin(2*r*et)-2*i*Math.sin(n*et)+4*i*m*Math.sin(n*et)*Math.cos(2*r*et)-.5*m*m*Math.sin(4*r*et)-1.25*i*i*Math.sin(2*n*et)),g=(t.getUTCHours()*60+t.getUTCMinutes()+t.getUTCSeconds()/60+v+4*a+1440)%1440,w=g/4<0?g/4+180:g/4-180,y=Math.sin(e*et)*Math.sin(p*et)+Math.cos(e*et)*Math.cos(p*et)*Math.cos(w*et),b=Math.acos(Math.min(1,Math.max(-1,y)))/et,S=Math.acos(Math.min(1,Math.max(-1,(Math.sin(e*et)*y-Math.sin(p*et))/(Math.cos(e*et)*Math.sin(b*et)))))/et;return S=w>0?(S+180)%360:(540-S)%360,{elevation:90-b,azimuth:S}}function Jh(t,e,a){let o=t*et,s=e*et;return a.set(Math.cos(o)*Math.sin(s),Math.sin(o),-Math.cos(o)*Math.cos(s)),a}function tg(t){let e=218.3164477+t*(481267.88123421+t*(-.0015786+t*(1855835023689734e-21-t/65194e3))),a=297.8501921+t*(445267.1114034+t*(-.0018819+t*(1/545868-t/113065e3))),o=357.5291092+t*(35999.0502909+t*(-1536e-7+t/2449e4)),s=134.9633964+t*(477198.8675055+t*(.0087414+t*(1/69699-t/14712e3))),r=93.272095+t*(483202.0175233+t*(-.0036539+t*(-1/3526e3+t/86331e4))),n=119.75+131.849*t,i=53.09+479264.29*t,l=313.45+481266.484*t,c=1-t*(.002516+74e-7*t),h=[1,c,c*c],u=0,d=0,f=0;for(let[p,m,v,x,g,w]of Z1){let y=Ge(p*a+m*o+v*s+x*r),b=h[Math.abs(m)];u+=g*b*Math.sin(y),d+=w*b*Math.cos(y)}for(let[p,m,v,x,g]of J1)f+=g*h[Math.abs(m)]*Math.sin(Ge(p*a+m*o+v*s+x*r));return u+=3958*Math.sin(Ge(n))+1962*Math.sin(Ge(e-r))+318*Math.sin(Ge(i)),f+=-2235*Math.sin(Ge(e))+382*Math.sin(Ge(l))+175*Math.sin(Ge(n-r))+175*Math.sin(Ge(n+r))+127*Math.sin(Ge(e-s))-115*Math.sin(Ge(e+s)),{lambda:e+u/1e6,beta:f/1e6,dist:385000.56+d/1e3}}function ag(t){let e=280.46646+t*(36000.76983+3032e-7*t),a=357.52911+t*(35999.05029-1537e-7*t),o=.016708634-t*(42037e-9+1267e-10*t),s=Math.sin(Ge(a))*(1.914602-t*(.004817+14e-6*t))+Math.sin(Ge(2*a))*(.019993-101e-6*t)+Math.sin(Ge(3*a))*289e-6,r=a+s,n=1.000001018*(1-o*o)/(1+o*Math.cos(Ge(r)));return{lambda:e+s,beta:0,dist:n}}function Zh(t,e,a){let o=Ge(t),s=Ge(e),r=Ge(a),n=Math.cos(s)*Math.cos(o),i=Math.cos(s)*Math.sin(o),l=Math.sin(s);return[n,i*Math.cos(r)-l*Math.sin(r),i*Math.sin(r)+l*Math.cos(r)]}function eu(t,e,a){let o=t.getTime()/864e5+24405875e-1,s=(o+Yh/86400-2451545)/36525,r=125.04452-1934.136261*s,n=280.4665+36000.7698*s,i=218.3165+481267.8813*s,l=(-17.2*Math.sin(Ge(r))-1.32*Math.sin(Ge(2*n))-.23*Math.sin(Ge(2*i))+.21*Math.sin(Ge(2*r)))/3600,c=(9.2*Math.cos(Ge(r))+.57*Math.cos(Ge(2*n))+.1*Math.cos(Ge(2*i))-.09*Math.cos(Ge(2*r)))/3600,u=23+26/60+(21.448-s*(46.815+s*(59e-5-.001813*s)))/3600+c,d=tg(s),f=To(Zh(d.lambda+l,d.beta,u),d.dist),p=ag(s),m=To(Zh(p.lambda+l-20.4898/3600/p.dist,0,u),p.dist*Qh),x=280.46061837+360.98564736629*(o-2451545)+(387933e-9-s/3871e4)*s*s,g=Ge(i0(x+l*Math.cos(Ge(u))+a)),w=Ge(e),y=Math.atan(.99664719*Math.tan(w)),b=.99664719*Math.sin(y),S=Math.cos(y),M=[l0*S*Math.cos(g),l0*S*Math.sin(g),l0*b],A=Ko(f,M),T=Math.hypot(...A),C=Ko(m,M),B=Math.sin(g),H=Math.cos(g),$=Math.sin(w),U=Math.cos(w),P=ze=>{let Ye=-B*ze[0]+H*ze[1],Qe=-$*H*ze[0]-$*B*ze[1]+U*ze[2],bt=U*H*ze[0]+U*B*ze[1]+$*ze[2];return[Ye,bt,-Qe]},X=Es(P(A)),V=Math.asin(X[1])/et,q=i0(Math.atan2(X[0],-X[2])/et),j=Math.max(V,-1.5),Q=1.02/Math.tan(Ge(j+10.3/(j+5.11)))/60,se=V+(V>-1.5?Q:0),W=Es(Ko(C,A)),F=Es(To(A,-1)),L=Math.max(-1,Math.min(1,jo(W,F))),G=Math.acos(L)/et,R=Es(A),z=Es(Ko([0,0,1],To(R,R[2]))),_=c0(z,R),E=ze=>i0(Math.atan2(jo(ze,_),jo(ze,z))/et),k=E(Ko(W,To(R,jo(W,R)))),O=o+Yh/86400-2451545,K=[125.045-.0529921*O,250.089-.1059842*O,260.008+13.0120009*O,176.625+13.3407154*O,357.529+.9856003*O,311.589+26.4057084*O,134.963+13.064993*O,276.617+.3287146*O,34.226+1.7484877*O,15.134-.1589763*O,119.743+.0036096*O,239.961+.1643573*O,25.053+12.9590088*O].map(ze=>Ge(ze)),[ee,N,Y,ne,me,xe,fe,Z,ae,ue,Le,ce,ge]=K,pe=Math.sin,_e=Math.cos,Oe=269.9949+.0031*s-3.8787*pe(ee)-.1204*pe(N)+.07*pe(Y)-.0172*pe(ne)+.0072*pe(xe)-.0052*pe(ue)+.0043*pe(ge),Je=66.5392+.013*s+1.5419*_e(ee)+.0239*_e(N)-.0278*_e(Y)+.0068*_e(ne)-.0029*_e(xe)+9e-4*_e(fe)+8e-4*_e(ue)-9e-4*_e(ge),Xe=38.3213+13.17635815*O-14e-13*O*O+3.561*pe(ee)+.1208*pe(N)-.0642*pe(Y)+.0158*pe(ne)+.0252*pe(me)-.0066*pe(xe)-.0047*pe(fe)-.0046*pe(Z)+.0028*pe(ae)+.0052*pe(ue)+.004*pe(Le)+.0019*pe(ce)-.0044*pe(ge),dt=[_e(Ge(Je))*_e(Ge(Oe)),_e(Ge(Je))*pe(Ge(Oe)),pe(Ge(Je))],rt=[-pe(Ge(Oe)),_e(Ge(Oe)),0],I=Ge(Xe),ve=Ko(To(rt,_e(I)),To(c0(rt,dt),pe(I))),de=Ge((2306.2181*s+.30188*s*s+.017998*s**3)/3600),be=Ge((2306.2181*s+1.09468*s*s+.018203*s**3)/3600),Ce=Ge((2004.3109*s-.42665*s*s-.041833*s**3)/3600),D=ze=>{let Ye=_e(de)*ze[0]-pe(de)*ze[1],Qe=pe(de)*ze[0]+_e(de)*ze[1],bt=ze[2],Ut=_e(Ce)*Ye-pe(Ce)*bt,Ia=pe(Ce)*Ye+_e(Ce)*bt;return Ye=Ut,bt=Ia,[_e(be)*Ye-pe(be)*Qe,pe(be)*Ye+_e(be)*Qe,bt]},J=Es(D(dt)),ie=Es(D(ve)),te=c0(J,ie),le=Math.asin(jo(F,J))/et,Re=Math.atan2(jo(F,te),jo(F,ie))/et,ke=E(Ko(J,To(R,jo(J,R)))),Te=Ge(se),qe=Ge(q);return{elevation:se,azimuth:q,distanceKm:T,illumination:(1+L)/2,phaseAngle:G,brightLimbAngle:k,poleAngle:ke,subObserverLon:Re,subObserverLat:le,angularRadius:Math.asin(eg/T),sunDistanceAu:Math.hypot(...Ko(m,f))/Qh,dir:[Math.cos(Te)*Math.sin(qe),Math.sin(Te),-Math.cos(Te)*Math.cos(qe)],sunDir:P(W),frame:[P(ie),P(te),P(J)]}}var et,Yh,Ge,i0,Z1,J1,eg,l0,Qh,jo,c0,To,Ko,Es,Js=he(()=>{et=Math.PI/180;Yh=69.2,Ge=t=>t*et,i0=t=>(t%360+360)%360,Z1=[[0,0,1,0,6288774,-20905355],[2,0,-1,0,1274027,-3699111],[2,0,0,0,658314,-2955968],[0,0,2,0,213618,-569925],[0,1,0,0,-185116,48888],[0,0,0,2,-114332,-3149],[2,0,-2,0,58793,246158],[2,-1,-1,0,57066,-152138],[2,0,1,0,53322,-170733],[2,-1,0,0,45758,-204586],[0,1,-1,0,-40923,-129620],[1,0,0,0,-34720,108743],[0,1,1,0,-30383,104755],[2,0,0,-2,15327,10321],[0,0,1,2,-12528,0],[0,0,1,-2,10980,79661],[4,0,-1,0,10675,-34782],[0,0,3,0,10034,-23210],[4,0,-2,0,8548,-21636],[2,1,-1,0,-7888,24208],[2,1,0,0,-6766,30824],[1,0,-1,0,-5163,-8379],[1,1,0,0,4987,-16675],[2,-1,1,0,4036,-12831],[2,0,2,0,3994,-10445],[4,0,0,0,3861,-11650],[2,0,-3,0,3665,14403],[0,1,-2,0,-2689,-7003],[2,0,-1,2,-2602,0],[2,-1,-2,0,2390,10056],[1,0,1,0,-2348,6322],[2,-2,0,0,2236,-9884],[0,1,2,0,-2120,5751],[0,2,0,0,-2069,0],[2,-2,-1,0,2048,-4950],[2,0,1,-2,-1773,4130],[2,0,0,2,-1595,0],[4,-1,-1,0,1215,-3958],[0,0,2,2,-1110,0],[3,0,-1,0,-892,3258],[2,1,1,0,-810,2616],[4,-1,-2,0,759,-1897],[0,2,-1,0,-713,-2117],[2,2,-1,0,-700,2354],[2,1,-2,0,691,0],[2,-1,0,-2,596,0],[4,0,1,0,549,-1423],[0,0,4,0,537,-1117],[4,-1,0,0,520,-1571],[1,0,-2,0,-487,-1739],[2,1,0,-2,-399,0],[0,0,2,-2,-381,-4421],[1,1,1,0,351,0],[3,0,-2,0,-340,0],[4,0,-3,0,330,0],[2,-1,2,0,327,0],[0,2,1,0,-323,1165],[1,1,-1,0,299,0],[2,0,3,0,294,0],[2,0,-1,-2,0,8752]],J1=[[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],[0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021],[4,0,-1,1,833],[0,0,1,-3,777],[4,0,-2,1,671],[2,0,0,-3,607],[2,0,2,-1,596],[2,-1,1,-1,491],[2,0,-2,1,-451],[0,0,3,-1,439],[2,0,2,1,422],[2,0,-3,-1,421],[2,1,-1,1,-366],[2,1,0,1,-351],[4,0,0,1,331],[2,-1,1,1,315],[2,-2,0,-1,302],[0,0,1,3,-283],[2,1,1,-1,-229],[1,1,0,-1,223],[1,1,0,1,223],[0,1,-2,-1,-220],[2,1,-1,-1,-220],[1,0,1,1,-185],[2,-1,-2,-1,181],[0,1,2,1,-177],[4,0,-2,-1,176],[4,-1,-1,-1,166],[1,0,1,-1,-164],[4,0,1,-1,132],[1,0,-1,-1,-119],[4,-1,0,-1,115],[2,-2,0,1,107]],eg=1737.4,l0=6378.14,Qh=1495978707e-1;jo=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],c0=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],To=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],Ko=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],Es=t=>To(t,1/Math.hypot(t[0],t[1],t[2]))});import*as Ca from"./vendor/three-0.187.0/three.module.js";var tn,ra,ka,oe,Zn,_s,Lt=he(()=>{tn=20,ra={lat:36.42,lon:-121.915},ka=new Date("2026-12-22T00:21:00Z"),oe={uTime:{value:0},uSunDir:{value:new Ca.Vector3(-.82,.096,.56).normalize()},uSunColor:{value:new Ca.Color(tn*.5,tn*.32,tn*.16)},uPreExposure:{value:1},uSkyCube:{value:null},uCloudShadowMap:{value:null},uCloudShadowMatrix:{value:new Ca.Matrix4},uHeightMap:{value:null},uHeightBounds:{value:new Ca.Vector4(0,0,1,1)},uMoonDir:{value:new Ca.Vector3(.29,.32,-.9).normalize()},uMoonSunDir:{value:new Ca.Vector3(-.82,.096,.56).normalize()},uMoonPhase:{value:new Ca.Vector4(.94,.5,.0048,0)},uMoonFrame:{value:new Ca.Matrix3},uMoonRadiance:{value:0},uMoonMean:{value:0}},Zn=6e4,_s=.3});function la(t,e,a){let o=Math.imul(t+65536,2376512323)^Math.imul(e+65536,3625334849)^Math.imul(a+65536,3407524639);return o=Math.imul(o^o>>>13,2246822507),o^=o>>>16,(o>>>0)/4294967296}function Jn(t,e){return la(t,e,0)}function Ne(t,e){let a=Math.floor(t),o=Math.floor(e),s=t-a,r=e-o,n=an(s),i=an(r),l=Jn(a,o),c=Jn(a+1,o),h=Jn(a,o+1),u=Jn(a+1,o+1);return l+(c-l)*n+(h-l)*i+(l-c-h+u)*n*i}function La(t,e,a){let o=Math.floor(t),s=Math.floor(e),r=Math.floor(a),n=t-o,i=e-s,l=a-r,c=an(n),h=an(i),u=an(l),d=la(o,s,r),f=la(o+1,s,r),p=la(o,s+1,r),m=la(o+1,s+1,r),v=la(o,s,r+1),x=la(o+1,s,r+1),g=la(o,s+1,r+1),w=la(o+1,s+1,r+1),y=d+(f-d)*c,b=p+(m-p)*c,S=v+(x-v)*c,M=g+(w-g)*c,A=y+(b-y)*h,T=S+(M-S)*h;return A+(T-A)*u}function Zt(t,e,a=5,o=2.03,s=.5){let r=0,n=.5,i=0;for(let l=0;l<a;l++){r+=n*Ne(t,e),i+=n;let c=.8*t-.6*e,h=.6*t+.8*e;t=c*o+17.3,e=h*o+9.1,n*=s}return r/i}function m0(t,e,a=5,o=2.07,s=.5){let r=0,n=.5,i=0,l=1;for(let c=0;c<a;c++){let h=1-Math.abs(Ne(t,e)*2-1);h*=h,h*=l,l=Math.min(1,Math.max(0,h*1.6)),r+=n*h,i+=n;let u=.8*t-.6*e,d=.6*t+.8*e;t=u*o+31.7,e=d*o+3.3,n*=s}return r/i}function Be(t){let e=t>>>0;return function(){e=e+1831565813>>>0;let a=e;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}var an,Jt=he(()=>{an=t=>t*t*t*(t*(t*6-15)+10)});function mu(t){let a=(t/864e5+24405875e-1-2415020)/36525,o=(t/36e5%24+24)%24;return{T:As(180+15*o),s:As(270.434164+481267.8831*a-.001133*a*a+19e-7*a*a*a),h:As(279.696678+36000.768925*a+303e-6*a*a),p:As(334.329556+4069.0340329*a-.010325*a*a-12e-6*a*a*a),N:As(259.183275-1934.142008*a+.002078*a*a+2e-6*a*a*a),p1:As(281.220833+1.719175*a+453e-6*a*a+3e-6*a*a*a),omega:23.452294-.0130125*a}}function pg(t){let e=5.145*Ms,a=t.omega*Ms,o=t.N*Ms,s=Math.acos(Math.cos(e)*Math.cos(a)-Math.sin(e)*Math.sin(a)*Math.cos(o)),r=Math.atan(Math.cos(.5*(a-e))/Math.cos(.5*(a+e))*Math.tan(.5*o)),n=Math.atan(Math.sin(.5*(a-e))/Math.sin(.5*(a+e))*Math.tan(.5*o));r-=.5*o,n-=.5*o;let i=-(r+n),l=r-n,c=Math.atan2(Math.sin(2*s)*Math.sin(l),Math.sin(2*s)*Math.cos(l)+.3347),h=Math.atan2(Math.sin(s)**2*Math.sin(2*l),Math.sin(s)**2*Math.cos(2*l)+.0727),u=t.p*Ms-i,d=Math.tan(.5*s)**2,f=Math.atan2(Math.sin(2*u),1/(6*d)-Math.cos(2*u)),p=Math.sqrt(1-12*d*Math.cos(2*u)+36*d*d),m=Math.atan2((5*Math.cos(s)-1)*Math.sin(u),(7*Math.cos(s)+1)*Math.cos(u)),v=Math.sqrt(.25+1.5*Math.cos(s)*Math.cos(2*u)/Math.cos(.5*s)**2+2.25*Math.cos(s)**2/Math.cos(.5*s)**4);return{I:s,xi:i,nu:l,nup:c,nupp2:h,R:f,invRa:p,Q:m,invQa:v}}function mg(t){let{I:e,nu:a}=t,o=Math.sin(e),s=Math.cos(.5*e),r=Math.sin(.5*e);return{Mf:o*o/.1578,O1:o*s*s/.38,J1:Math.sin(2*e)/.7214,OO1:o*r*r/.0164,M2:s**4/.9154,K1:Math.sqrt(.8965*Math.sin(2*e)**2+.6001*Math.sin(2*e)*Math.cos(a)+.1006),K2:Math.sqrt(19.0444*o**4+2.7702*o*o*Math.cos(2*a)+.0981)}}function gg(t){let e=vu.get(t);if(e)return e;let a=Date.UTC(t,0,1),o=Date.UTC(t,6,2),s=mu(a),r=mu(o),n=pg(r),i=mg(n),l=[],c=[],h=[];for(let[u,d,f,p]of fg){let m=vg[u],v=m.v[0]*s.T+m.v[1]*s.s+m.v[2]*s.h+m.v[3]*s.p+m.v[4]*s.p1+m.v[5];l.push(d*m.f(i,n)),c.push(As(v+m.u(n)/Ms-f)*Ms),h.push(p*Ms/3600)}return e={t0:a,amp:Float64Array.from(l),phase:Float64Array.from(c),speed:Float64Array.from(h)},vu.set(t,e),e}function Cs(t){let e=typeof t=="number"?t:t.getTime(),a=gg(new Date(e).getUTCFullYear()),o=(e-a.t0)/1e3,s=0;for(let r=0;r<a.amp.length;r++)s+=a.amp[r]*Math.cos(a.speed[r]*o+a.phase[r]);return s}var pu,BS,fg,Ms,As,lt,Fa,ei,vg,vu,ti=he(()=>{pu={MHHW:2.657,MHW:2.443,MSL:1.893,MTL:1.904,MLW:1.364,MLLW:1.031},BS=pu.MSL-pu.MLLW,fg=[["M2",.491,181.3,28.984104],["S2",.13,180.1,30],["N2",.112,155,28.43973],["K1",.366,219.6,15.041069],["M4",.001,272.7,57.96821],["O1",.229,203.5,13.943035],["S4",.001,343.5,60],["MN4",.001,233.4,57.423832],["NU2",.022,160.9,28.512583],["MU2",.013,114.7,27.968208],["2N2",.014,125.4,27.895355],["OO1",.011,246.4,16.139101],["LAM2",.003,213.6,29.455626],["S1",.008,317.1,15],["M1",.013,224.9,14.496694],["J1",.022,232.3,15.5854435],["SSA",.02,264.6,.0821373],["SA",.062,198.5,.0410686],["MF",.011,138.1,1.0980331],["RHO",.007,197,13.471515],["Q1",.041,194.8,13.398661],["T2",.007,165.3,29.958933],["R2",.001,163.2,30.041067],["2Q1",.005,191.7,12.854286],["P1",.115,215.8,14.958931],["2SM2",.001,348.1,31.015896],["M3",.003,7,43.47616],["L2",.011,213.4,29.528479],["2MK3",.001,126.8,42.92714],["K2",.037,170.6,30.082138],["MS4",.001,264,58.984104]],Ms=Math.PI/180,As=t=>(t%360+360)%360;lt=(t,e,a,o,s,r,n,i)=>({v:[t,e,a,o,s,r],u:n,f:i}),Fa=t=>2*t.xi-2*t.nu,ei=t=>2*t.xi-t.nu,vg={M2:lt(2,-2,2,0,0,0,Fa,t=>t.M2),S2:lt(2,0,0,0,0,0,()=>0,()=>1),N2:lt(2,-3,2,1,0,0,Fa,t=>t.M2),K1:lt(1,0,1,0,0,-90,t=>-t.nup,t=>t.K1),M4:lt(4,-4,4,0,0,0,t=>2*Fa(t),t=>t.M2**2),O1:lt(1,-2,1,0,0,90,ei,t=>t.O1),S4:lt(4,0,0,0,0,0,()=>0,()=>1),MN4:lt(4,-5,4,1,0,0,t=>2*Fa(t),t=>t.M2**2),NU2:lt(2,-3,4,-1,0,0,Fa,t=>t.M2),MU2:lt(2,-4,4,0,0,0,Fa,t=>t.M2),"2N2":lt(2,-4,2,2,0,0,Fa,t=>t.M2),OO1:lt(1,2,1,0,0,-90,t=>-2*t.xi-t.nu,t=>t.OO1),LAM2:lt(2,-1,0,1,0,180,Fa,t=>t.M2),S1:lt(1,0,0,0,0,0,()=>0,()=>1),M1:lt(1,-1,1,1,0,-90,t=>t.xi-t.nu+t.Q,(t,e)=>t.O1*e.invQa),J1:lt(1,1,1,-1,0,-90,t=>-t.nu,t=>t.J1),SSA:lt(0,0,2,0,0,0,()=>0,()=>1),SA:lt(0,0,1,0,0,0,()=>0,()=>1),MF:lt(0,2,0,0,0,0,t=>-2*t.xi,t=>t.Mf),RHO:lt(1,-3,3,-1,0,90,ei,t=>t.O1),Q1:lt(1,-3,1,1,0,90,ei,t=>t.O1),T2:lt(2,0,-1,0,1,0,()=>0,()=>1),R2:lt(2,0,1,0,-1,180,()=>0,()=>1),"2Q1":lt(1,-4,1,2,0,90,ei,t=>t.O1),P1:lt(1,0,-1,0,0,90,()=>0,()=>1),"2SM2":lt(2,2,-2,0,0,0,t=>-Fa(t),t=>t.M2),M3:lt(3,-3,3,0,0,0,t=>1.5*Fa(t),t=>t.M2**1.5),L2:lt(2,-1,2,-1,0,180,t=>Fa(t)-t.R,(t,e)=>t.M2*e.invRa),"2MK3":lt(3,-4,3,0,0,90,t=>2*Fa(t)+t.nup,t=>t.M2**2*t.K1),K2:lt(2,0,2,0,0,0,t=>-t.nupp2,t=>t.K2),MS4:lt(4,-2,2,0,0,0,Fa,t=>t.M2)},vu=new Map});function Fg(t){return t===Ao.s||(Ao.s=t,Ao.fade=ct(-1250,-950,t)*ct(760,560,t),Ao.c1=58+12*Math.sin(t/260*2*Math.PI+.7)+(Ne(t/90,1.7)-.5)*12,Ao.a1=Cg*(.85+.3*Ne(t/150,3.3)),Ao.c2=115+18*Math.sin(t/520*2*Math.PI+2.1)+(Ne(t/160,6.1)-.5)*16,Ao.a2=kg*(.85+.3*Ne(t/230,8.9))),Ao}function Eu(t){ks.on=!!t}function Dg(t,e){if(!ks.on)return 0;let a=Math.exp(-(((e-ks.z)/ks.width)**2));return a<.001?0:a*ks.depth*ct(ks.head-40,ks.head+120,t)*ct(650,380,t)}function Hg(t,e=0){let a=d=>Su*(Math.pow(d+xu,.6666666666666666)-Math.pow(xu,.6666666666666666))+Mg*d,o=Dg(t,e),s=a(t)+o;if(t>400)return-s;let r=Fg(e),n=Math.exp(-(((t-r.c1)/14)**2)),i=Math.exp(-(((t-r.c2)/24)**2)),l=s-(Math.max(a(r.c1)-r.a1,0)*n+Math.max(a(r.c2)-r.a2,0)*i*(1-Math.min(o/4,1)))*r.fade,c=s+(Ag-s)*r.fade,h=r.fade>0?r.c1:60,u=Lg(yu*t,c,.4)*(1-ct(h-26,h-6,t)*r.fade);return-x0(l,u,.3)}function wu(t,e){let a=ct(-1050,-900,t)*ct(720,600,t);if(a<=0||e<-3.4||e>2.8)return 0;let o=t/190+.45*(Ne(t/420,12.7)-.5),s=zg*(.55+.45*Ne(t/300,14.1))*Math.sin(2*Math.PI*o),r=ct(-3.4,-1.8,e)*ct(2.8,1.2,e),n=t/_u+1.3*(Ne(t/55,16.3)-.5)+.6*(Ne(t/21,18.9)-.5),i=n-Math.floor(n),l=2*(Ng-Tu(i)),c=v0[0]+(v0[1]-v0[0])*Ne(t/80,20.5),h=ct(-1.5,-.6,e)*ct(2.3,1.4,e);return a*(s*r+.5*c*l*h)}function bu(t){let e=ct(gu[0],gu[1],t);return yu*t*(1-e)+Rg*e}function Wg(t){return 250*(1-Math.exp(-t/600))+.09*t}function Og(t,e,a,o){let s=Eg.at(e),r=Wg(a),n=e+340*(Zt(a/800+3.1,e/800-1.7,3)-.5)+.12*a,i=Zt(n/430+11.3,a/2600+.4,3),l=1-Math.min(1,Math.abs(i-.5)*2),c=l*l*(3-2*l),h=n+60*(Ne(a/150+7.7,e/150)-.5),u=Ne(h/95+5.5,a/600+2.2),d=1-Math.min(1,Math.abs(u-.5)*3.2),f=d*Math.sqrt(d),p=ct(10,400,a),m=ct(0,60,a),v=r*(1.08-.36*c*p)-(8+.1*r)*f*m;return v+=(Zt(t/1500+2,e/1500,3)-.5)*260*ct(300,2500,a),v+=(Zt(t/120,e/120,3)-.5)*14*ct(20,200,a),o.canyon=Math.max(c*p,.55*f*m),v*s}function Gg(t,e,a,o,s,r){let n=s-a,i=r-o,l=g0(((t-a)*n+(e-o)*i)/(n*n+i*i),0,1),c=t-(a+n*l),h=e-(o+i*l);return[Math.sqrt(c*c+h*h),l]}function Bg(t,e,a,o){let[s,r]=Gg(e,a,t.a[0],t.a[1],t.b[0],t.b[1]),n=Math.max(t.r0,t.r1);if(s>n*1.6+60)return-1/0;let i=Math.min(Math.max(t.r0,60),400),l=(Ne(e/(.45*i),a/(.45*i))-.5)*.5+(Ne(e/(.15*i)+5,a/(.15*i))-.5)*.12,c=(t.r0+(t.r1-t.r0)*r)*(1+l*t.rough),h=t.h0+(t.h1-t.h0)*Math.pow(r,1.3),u=s/c,d;if(u<1){let f=Math.max(t.r0,120),p=Zt(e/(.7*f)+3.3,a/(.7*f),3),m=h*Math.pow(1-u*u,.8)*(.7+.55*p),v=(m0(e/(.3*f),a/(.3*f),3)-.45)*.1*h*t.rough;d=m+v*(1-u);let x=ct(.62,1,u+.12*(Ne(e/(.2*f),a/(.2*f))-.5));d=d*(1-x)+-7*x+x*(1-x)*h*.35}else d=-7-(u-1)*30;return o&&(o.headland=Math.max(o.headland,ct(1.05,.7,u)),o.headlandQ=Math.min(o.headlandQ,u)),d}function Ig(t,e,a){let o=e-t.x,s=a-t.z,r=(o*o+s*s)/(t.r*t.r);if(r>=1.4)return-1/0;let n=.75+.5*Ne(e/(t.r*.45)+t.x,a/(t.r*.45));return-3+(t.h+3)*Math.pow(Math.max(0,1-r),.45)*n}function Nt(t,e,a={}){let o=Ft.at(e),s=Ft.d(e),r=1/Math.sqrt(1+s*s),n=(t-o)*r;a.n=n,a.s=e,a.headland=0,a.headlandQ=99,a.rock=0,a.canyon=0;let i=xg.at(e)+(Ne(e/90,3.1)-.5)*8,l=wg.at(e)*(.9+.2*Ne(e/60,7.7)),c=Math.exp(-(((e+165)/22)**2));l*=1-.75*c;let h=((Ne(e/2.1,5.1)-.5)*.9+(Ne(e/.8,9.3)-.5)*.35)*Math.min(1,l/4),u=Math.max(0,Ne(e/23,2.2)*2-1),d=u*u*(1-c),f=i+(Zt(e/11,1.3,2)-.5)*3+h-1.5*d,p=Math.max(3.2,l/1.5)+7*d,m=f+p,v=bu(f),x=v+l+Sg.at(e)*(1-.6*c),g=bg.at(e),w=i+Math.max(3.2,l/1.5)+g,y=yg.at(e),b;if(n<0)b=Hg(-n,e),b+=wu(e,b);else{let B=Math.min(n,f);b=bu(B),b+=wu(e,b);let H=(Zt(t/6,e/6,3)-.5)*.35*ct(1.6,2.4,b);if(b+=H,n>f){let $=(n-f)/p,U=ct(0,1,$),P=.18*ct(0,.35,$);if(b=v+l*Math.max(U,Math.min(P,U+.1))+H*(1-U),b+=(Zt(t/3,e/3,3)-.5)*.6*U*(1-U)*4,n>m){let X=ct(0,g+y,n-m);b=v+l+(x-v-l)*X,b+=(Zt(t/9,e/9,3)-.5)*.7*ct(0,3,n-m);let V=n-w-y-8;if(V>0){let q=(Og(t,e,V,a)-c*25*ct(0,120,V))*ct(0,30,V);b+=Math.max(q,-.5*q)}}}}for(let B of _g){let H=Bg(B,t,e,a);H>-1/0&&(b=x0(b,H,10))}for(let B of Tg){let H=Ig(B,t,e);H>b&&(a.rock=Math.max(a.rock,ct(b-.5,b+.5,H)),b=H)}if(b<0){let B=ct(450,700,e)+ct(-950,-1150,e)*ct(-1700,-1400,e);B>0&&(b+=(m0(t/40,e/40,3)-.35)*3*B*ct(0,-6,b)),b=Math.max(b,-60)}let A=-((o+w/r+y/r-t)*r),T=4.2,C=Math.abs(A);if(C<T+14&&n>0){let B=1-ct(T,T+14,C);b=b*(1-B)+x*B}return a.y=b,a.beachW=i,a.toeN=f,a.crestN=m,a.bluffH=l,a.roadDist=A,a.roadY=x,a.zone=n<0?"sea":n<f?"beach":n<m?"bluff":"land",a}function Fe(t,e){return Nt(t,e,Ug).y}function Co(t){let e=Ft.at(t),a=Ft.d(t),o=Math.sqrt(1+a*a);return{x:e,z:t,nx:1/o,nz:-a/o}}function Ru(t,e){let a=Co(t),o=l=>Fe(a.x+a.nx*l,a.z+a.nz*l),s=-40,r=28;for(let l=0;l<40;l++){let c=(s+r)/2;o(c)<e?s=c:r=c}let n=(s+r)/2,i=l=>Math.round(l*100)/100;return{x:i(a.x+a.nx*n),z:i(a.z+a.nz*n)}}var Mo,Ft,xg,wg,bg,yg,Sg,Eg,_g,Tg,g0,ct,x0,Rg,yu,gu,Ag,Mg,Cg,kg,Su,xu,Lg,Ao,ks,zg,v0,_u,Pg,er,Tu,Ng,Ug,ea,ko,Au,w0,$e,Mu,Rt=he(()=>{Jt();ti();Lt();Mo=class{constructor(e){this.z=e.map(o=>o[0]),this.v=e.map(o=>o[1]);let a=this.z.length;this.m=new Float64Array(a);for(let o=1;o<a-1;o++){let s=this.z[o]-this.z[o-1],r=this.z[o+1]-this.z[o],n=(this.v[o]-this.v[o-1])/s,i=(this.v[o+1]-this.v[o])/r;this.m[o]=n*i>0?3*(s+r)/((2*r+s)/n+(r+2*s)/i):0}}seg(e){let a=this.z,o=0,s=a.length-1;for(;s-o>1;){let r=o+s>>1;a[r]<=e?o=r:s=r}return o}at(e){let a=this.z;if(e<=a[0])return this.v[0];if(e>=a[a.length-1])return this.v[a.length-1];let o=this.seg(e),s=a[o+1]-a[o],r=(e-a[o])/s,n=r*r,i=n*r;return(2*i-3*n+1)*this.v[o]+(i-2*n+r)*s*this.m[o]+(-2*i+3*n)*this.v[o+1]+(i-n)*s*this.m[o+1]}d(e){let a=this.z;if(e<=a[0]||e>=a[a.length-1])return 0;let o=this.seg(e),s=a[o+1]-a[o],r=(e-a[o])/s,n=r*r;return((6*n-6*r)*this.v[o]+(3*n-4*r+1)*s*this.m[o]+(-6*n+6*r)*this.v[o+1]+(3*n-2*r)*s*this.m[o+1])/s}},Ft=new Mo([[-7e3,1900],[-4800,900],[-3200,380],[-2200,90],[-1500,-110],[-1150,-185],[-900,-150],[-600,-72],[-300,-18],[0,0],[260,-18],[460,-64],[610,-125],[740,-195],[900,-240],[1200,-215],[1700,-260],[2600,-420],[4200,-620],[6e3,-820],[8500,-1050],[11e3,-1300],[14e3,-1500]]),xg=new Mo([[-3e3,6],[-1350,8],[-1120,10],[-1e3,24],[-850,36],[-600,48],[-300,46],[0,43],[250,38],[450,30],[600,19],[700,8],[800,2],[1500,3],[6e3,3]]),wg=new Mo([[-3e3,9],[-1300,6],[-1060,3.5],[-900,3.4],[-700,4.4],[-400,5.2],[0,5.6],[300,6.1],[450,8],[600,14],[720,26],[860,38],[1500,30],[6e3,40]]),bg=new Mo([[-3e3,30],[-1e3,30],[-500,24],[0,22],[400,18],[700,14],[1500,14]]),yg=new Mo([[-7e3,0],[440,0],[650,45],[850,170],[1100,200],[2e3,140],[6e3,90]]),Sg=new Mo([[-3e3,4],[-1100,3],[-900,2],[0,1.5],[400,2],[650,6],[850,24],[1100,30],[2e3,12]]),Eg=new Mo([[-7e3,.8],[-2200,.7],[-1400,.42],[-1e3,.4],[-650,.72],[0,1],[700,1.1],[3e3,1.2]]),_g=[{name:"south",a:[-175,900],b:[-600,905],r0:135,r1:95,h0:165,h1:95,rough:1},{name:"north-horn",a:[-110,-1110],b:[-300,-1135],r0:80,r1:45,h0:12,h1:5,rough:1},{name:"south-1",a:[650,2900],b:[-980,3420],r0:430,r1:170,h0:390,h1:120,rough:1},{name:"south-2",a:[950,5600],b:[-1750,6550],r0:620,r1:240,h0:570,h1:170,rough:1},{name:"south-3",a:[1300,9200],b:[-2650,10650],r0:920,r1:360,h0:760,h1:230,rough:1},{name:"north-far",a:[900,-4600],b:[-420,-5250],r0:320,r1:130,h0:70,h1:22,rough:.7}],Tg=(()=>{let t=[],e=(a,o,s,r)=>t.push({x:a,z:o,r:s,h:r});return e(-640,880,22,9),e(-610,840,12,4),e(-560,812,9,2.5),e(-680,930,30,16),e(-500,820,7,1.6),e(-450,800,6,1.2),e(-720,860,10,3),e(-395,790,8,.8),e(-330,760,5,.9),e(-290,742,4,.5),e(-330,-1120,14,4),e(-350,-1150,8,2),e(-300,-1090,7,1.5),e(-255,-1065,6,.8),e(-370,-1100,5,1),e(-220,-1040,4,.5),t})(),g0=(t,e,a)=>t<e?e:t>a?a:t,ct=(t,e,a)=>{let o=g0((a-t)/(e-t),0,1);return o*o*(3-2*o)},x0=(t,e,a)=>{let o=g0(.5+.5*(e-t)/a,0,1);return t*(1-o)+e*o+a*o*(1-o)},Rg=2.8,yu=.09,gu=[14,40],Ag=3,Mg=.03,Cg=1.8,kg=3,Su=.12,xu=Math.pow(2/3*Su*31,3),Lg=(t,e,a)=>-x0(-t,-e,a),Ao={s:NaN,fade:0,c1:0,a1:0,c2:0,a2:0};ks={on:!1,z:325,head:170,width:55,depth:12};zg=.6,v0=[.15,.45],_u=17,Pg=1,er=Math.PI*Pg/_u,Tu=t=>{let e=Math.sin(Math.PI*t);return(Math.sqrt(e*e+er*er)-er)/(Math.sqrt(1+er*er)-er)},Ng=(()=>{let t=0;for(let e=0;e<1e3;e++)t+=Tu((e+.5)/1e3);return t/1e3})();Ug={};ea=[-1e3,690],ko=[-1060,735];Au=Cs(ka.getTime()),w0=2.55,$e={...Ru(0,Au+w0),eye:1.7},Mu=Ru(-10,Au+.35)});import*as Lu from"./vendor/three-0.187.0/three.module.js";var ai,Vg,Fu,oi,Cu,qg,$g,jg,Kg,Lo,ku,Xg,b0,on,si,Du=he(()=>{ai=1/120,Vg=9.81,Fu=.7,oi=2.2,Cu=.015,qg=.025,$g=.01,jg=.004,Kg=.0025,Lo={rate0:.25,rate1:.7,lift0:.002,lift1:.005,nod0:9e-4,nod1:.004},ku=.035,Xg=.003,b0=t=>{let e=Math.min(1,Math.max(0,t));return e*e*(3-2*e)},on=(t,e,a,o)=>t+(e-t)*(1-Math.exp(-o/a)),si=class{constructor({onStep:e=null}={}){this.enabled=!0,this.onStep=e,this.speed=0,this.stride=.5,this.heelAge=1,this.heelSize=0,this.exertion=0,this.breath=0,this.lean=0,this.crouch=0,this.amount=0,this._acc=0,this.offset={up:0,right:0,pitch:0,roll:0}}advance(e,a){this._acc=Math.min(this._acc+e,.25);let o=Math.floor(this._acc/ai);this._acc-=o*ai;let s=a.x-a.vx*e,r=a.z-a.vz*e;for(let n=0;n<o;n++){let i=e>0?Math.min(1,((n+1)*ai+this._acc)/e):1;this._step(ai,a,s+(a.x-s)*i,r+(a.z-r)*i)}return this._pose(),this.offset}_step(e,a,o,s){let r=Math.hypot(a.vx,a.vz);this.speed=on(this.speed,a.fly?0:r,.12,e),this.amount=on(this.amount,a.fly||!this.enabled?0:1,.25,e),this.crouch=this.enabled?on(this.crouch,a.crouch&&!a.fly?1:0,.07,e):a.crouch&&!a.fly?1:0;let n=b0((this.speed-.8)/7);this.exertion=on(this.exertion,n,n>this.exertion?6:20,e),this.breath+=e*(Lo.rate0+(Lo.rate1-Lo.rate0)*this.exertion);let i=Lu.MathUtils.clamp(.5*Math.atan(this.speed*(a.turn||0)/Vg),-ku,ku);if(this.lean=on(this.lean,a.fly?0:i,.15,e),this.heelAge+=e,a.fly||this.speed<.05)return;let l=(1.6+.3*Math.min(this.speed,6))*(1-.3*this.crouch),c=Math.floor(this.stride);if(this.stride+=l*e,Math.floor(this.stride)!==c){this.heelAge=0,this.heelSize=Math.min(2,this.speed/oi);let h=Math.floor(this.stride)%2?1:-1;this.onStep?.({x:o+h*.1*(a.rightX??0),z:s+h*.1*(a.rightZ??0),foot:h,speed:this.speed,crouch:this.crouch})}}_pose(){let e=this.offset,a=this.amount;if(a<1e-4){e.up=e.right=e.pitch=e.roll=0;return}let o=this.speed,s=b0(o/oi),r=b0((o-oi)/(9-oi)),n=1-.4*this.crouch,i=2*Math.PI*(this.stride-.15*r),l=(Cu+(qg-Cu)*r)*s*n,c=-Math.sin(Math.PI*this.stride),h=$g*s*n*c,u=this.heelAge,d=this.heelSize*Math.exp(-u*22)*Math.sin(2*Math.PI*7*u),f=this.exertion,p=Math.sin(2*Math.PI*this.breath),m=(Lo.lift0+(Lo.lift1-Lo.lift0)*f)*p,v=(Lo.nod0+(Lo.nod1-Lo.nod0)*f)*p;e.up=a*(-l*Math.cos(i)-jg*d+m),e.right=a*h,e.pitch=a*(-Kg*d+v),e.roll=a*(this.lean+Xg*s*c)}}});import*as xo from"./vendor/three-0.187.0/three.module.js";function ni(t,e,a=new xo.Vector3){let o=t*ri,s=e*ri;return a.set(Math.cos(s)*Math.sin(o),Math.sin(s),-Math.cos(s)*Math.cos(o))}function Hu(t,e){let a=Qg,o=Pu;if(Fe(a,t)>=e)return a;if(Fe(o,t)<=e)return o;for(let s=0;s<40;s++){let r=.5*(a+o);Fe(r,t)<e?a=r:o=r}return Math.round(50*(a+o))/100}function y0(t,e){let a=tr[t];if(!a||a.fly)return a;if(t==="At the waterline")return{...a,x:Hu(a.z,e+Yg)};let o=Hu($e.z,e+w0);return a.x===$e.x&&a.z===$e.z?{...a,x:o}:{...a,x:Math.min(Pu,Math.max(a.x,o+Zg))}}var ri,tr,zu,Yg,Qg,Pu,Zg,ii,S0=he(()=>{Rt();Du();ri=Math.PI/180;tr={"West, into the sun":{x:$e.x,z:$e.z,yaw:248,pitch:1.5,fov:55,fly:!1},"North along the crescent":{x:$e.x,z:$e.z,yaw:325,pitch:1,fov:55,fly:!1},"South to the headland":{x:$e.x,z:$e.z,yaw:200,pitch:3,fov:55,fly:!1},"Behind: hills and rays":{x:26,z:0,yaw:62,pitch:12,fov:65,fly:!1},"Overhead rays":{x:$e.x,z:$e.z,yaw:236,pitch:55,fov:80,fly:!1},"At the waterline":{...Mu,yaw:255,pitch:-4,fov:55,fly:!1},"Aerial: the wave field":{x:450,y:650,z:-150,yaw:250,pitch:-38,fov:55,fly:!0}},zu=Object.fromEntries(Object.entries(tr).filter(([,t])=>!t.fly)),Yg=.35,Qg=-45,Pu=40,Zg=4;ii=class{constructor(e,a,{allowFly:o=!0,allowRun:s=!0,onStep:r=null}={}){this.allowFly=o,this.allowRun=s,this.camera=e,this.dom=a,this.yaw=248,this.pitch=1.5,this.fly=!1,this.eye=$e.eye,this.keys=new Set,this.speed=2.2,this.enabled=!0,this.sensitivity=.12,this.locked=!1,this.crouched=!1,this.moving=!1,this.feel=new si({onStep:l=>this.onStep?.(l)}),this.onStep=r;let n=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null;this._headMotion=null,this.feel.enabled=!n?.matches,this._applied=new xo.Vector3,this._shown=null,this._lastYaw=null,this._abort=new AbortController;let i=this._abort.signal;a.addEventListener("click",()=>{this.enabled&&!this.locked&&this.lock()},{signal:i}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===a,this.locked||this.keys.clear()},{signal:i}),document.addEventListener("mousemove",l=>{if(!this.locked)return;let c=this.sensitivity*e.fov/55;this.yaw+=l.movementX*c,this.pitch=xo.MathUtils.clamp(this.pitch-l.movementY*c,-85,85)},{signal:i}),a.addEventListener("wheel",l=>{this.enabled&&(e.fov=xo.MathUtils.clamp(e.fov*Math.exp(l.deltaY*.001),10,100),e.updateProjectionMatrix(),l.preventDefault())},{passive:!1,signal:i}),n?.addEventListener?.("change",()=>{this._headMotion==null&&(this.feel.enabled=!n.matches)},{signal:i}),addEventListener("keydown",l=>{!this.enabled||l.target.closest&&l.target.closest(".lil-gui")||(this.keys.add(l.code),l.code==="KeyF"&&this.allowFly&&this.setFly(!this.fly),l.code==="KeyC"&&!l.repeat&&!l.ctrlKey&&!l.metaKey&&(this.crouched=!this.crouched))},{signal:i}),addEventListener("keyup",l=>this.keys.delete(l.code),{signal:i}),addEventListener("blur",()=>this.keys.clear(),{signal:i})}get headMotion(){return this.feel.enabled}set headMotion(e){this._headMotion=e;let a=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;this.feel.enabled=e==null?!a:!!e}dispose(){this._abort.abort(),this.locked&&document.exitPointerLock()}lock(){let e=this.dom.requestPointerLock({unadjustedMovement:!0});e&&e.catch&&e.catch(()=>this.dom.requestPointerLock())}setFly(e){this.fly=e&&this.allowFly,e||(this.camera.position.y=Fe(this.camera.position.x,this.camera.position.z)+this.eye)}apply(e){let a=this.camera.position;this._shown=null,this._lastYaw=null,this.fly=!!e.fly&&this.allowFly,a.set(e.x,this.fly&&e.y!=null?e.y:Fe(e.x,e.z)+this.eye,e.z),this.yaw=e.yaw,this.pitch=e.pitch,e.fov&&(this.camera.fov=e.fov,this.camera.updateProjectionMatrix()),this.update(0)}update(e){let a=this.camera,o=a.position;this._shown&&o.equals(this._shown)&&o.sub(this._applied);let s=this.feel,r=ni(this.yaw,this.fly?this.pitch:0),n=new xo.Vector3(-r.z,0,r.x).normalize(),i=new xo.Vector3;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&i.add(r),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&i.sub(r),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&i.add(n),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&i.sub(n),this.fly&&this.keys.has("KeyE")&&(i.y+=1),this.fly&&this.keys.has("KeyQ")&&(i.y-=1);let l=o.x,c=o.z;if(this.moving=i.lengthSq()>0,this.moving){let f=this.allowRun&&(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")),p=this.fly?f?400:60:(f?9:this.speed)*(1-.55*s.crouch);o.addScaledVector(i.normalize(),p*e)}let h=this.yaw*ri,u=this._lastYaw==null||!(e>0)?0:xo.MathUtils.clamp((h-this._lastYaw)/e,-6,6);this._lastYaw=h;let d=s.advance(e,{vx:e>0?(o.x-l)/e:0,vz:e>0?(o.z-c)/e:0,turn:u,fly:this.fly,crouch:this.crouched,x:o.x,z:o.z,rightX:n.x,rightZ:n.z});this.fly?o.y=Math.max(o.y,Fe(o.x,o.z)+1):o.y=Fe(o.x,o.z)+this.eye-Fu*s.crouch,this._applied.set(n.x*d.right,d.up,n.z*d.right),o.add(this._applied),(this._shown??=new xo.Vector3).copy(o),a.up.set(0,1,0),a.lookAt(o.clone().add(ni(this.yaw,this.pitch+d.pitch/ri))),d.roll&&a.rotateZ(-d.roll)}}});function Nu(){let t=0,e=null,a=()=>performance.now()/1e3;return{now:()=>(e??a())-t,stop(){e==null&&(e=a())},resume(){e!=null&&(t+=a()-e,e=null)},get stopped(){return e!=null}}}var Xo,pt,sn=he(()=>{Xo=t=>t<0?0:t>1?1:t,pt=t=>(t=Xo(t),t*t*(3-2*t))});function ax(t){if(t.getElementById("sg-intro-style"))return;for(let[a,o,s]of[["preconnect","https://fonts.googleapis.com"],["preconnect","https://fonts.gstatic.com",!0],["stylesheet",Jg]]){let r=t.createElement("link");r.rel=a,r.href=o,s&&(r.crossOrigin=""),t.head.append(r)}let e=t.createElement("style");e.id="sg-intro-style",e.textContent=ex,t.head.append(e)}function Wu(t){let e=t.ownerDocument;ax(e);let a=e.createElement("div");return a.className="sgo",a.innerHTML=tx,t.append(a),{root:a,$:s=>a.querySelector("#sg-"+s)}}var Jg,ex,tx,Ou=he(()=>{Jg="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;700&family=IBM+Plex+Mono:wght@400;600&family=IBM+Plex+Sans:wght@400;600&display=swap",ex=`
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
`,tx=`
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
`});function ca(t){if(E0.has(t))return E0.get(t);let e=t>>4,a=t>>1&7,o=a===0?e?.08:0:.06+a*.134,s=e?.2:0,r=((e-1)*24-20)*Math.PI/180,n=s*Math.cos(r),i=s*Math.sin(r),l=f=>Math.round(255*Math.min(1,Math.max(0,f))),c=l(o+.956*n+.621*i),h=l(o-.272*n-.647*i),u=l(o-1.106*n+1.703*i),d=(255<<24|u<<16|h<<8|c)>>>0;return E0.set(t,d),d}function li(t){return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Iu(t,e){let a=t.disp={mode:0,chbas:224,colpf:_0.slice(),colbk:0,gr1:new Uint8Array(400),gr0:ar(24),tw:ar(4),cursor:null,bird:null};t.dirty=!0;function o(W,F,L){let G=W[F];for(let R=0;R<L.length&&2+R<40;R++)G[2+R]=L.charCodeAt(R)}function s(W){let F=W&128;return W&=127,(W<32?W+64:W<96?W-32:W)|F}function r(W,F,L){for(let G=0;G<L.length;G++){let R=W+G;R<20&&F<20&&(a.gr1[F*20+R]=s(L.charCodeAt(G)))}}function n(W,F){a.mode=0,a.gr0=ar(24),W.forEach((L,G)=>o(a.gr0,G,L)),a.cursor=F==null?null:{row:F,col:2}}function i(){a.bird=null,a.mode=1,a.gr1.fill(0),a.chbas=224,a.colpf=_0.slice(),a.colbk=0,a.tw=ar(4),a.cursor={row:0,col:2}}function l(){a.colpf=_0.slice(),a.colbk=0,a.chbas=224}let c=document.createElement("canvas");c.width=ma,c.height=Yo;let h=c.getContext("2d"),u=h.createImageData(ma,Yo),d=new Uint32Array(u.data.buffer),f=new Uint32Array(ma*Yo),p=new Uint32Array(ma*Yo),m=d,v=e.getContext("2d");function x(W,F,L,G,R){for(let z=F;z<F+G;z++){if(z<0||z>=Yo)continue;let _=z*ma;for(let E=W;E<W+L;E++)E>=0&&E<ma&&(m[_+E]=R)}}function g(W,F,L,G,R){let z=Bu[L];if(z)for(let _=0;_<8;_++){let E=z[_];if(!E)continue;let k=(F+_)*ma+W;for(let O=0;O<8;O++)if(E&128>>O)for(let K=0;K<R;K++)m[k+O*R+K]=G}}function w(W,F,L){let G=ca(a.colpf[2]),R=ca(a.colpf[2]&240|a.colpf[1]&14);x(Fo,F,320,L*8,G);for(let z=0;z<L;z++)for(let _=0;_<40;_++){let E=W[z][_];E!==32&&g(Fo+_*8,F+z*8,E,R,1)}a.cursor&&x(Fo+a.cursor.col*8,F+a.cursor.row*8,8,8,R)}t.waveT=0,t.waveL=1,t.wetMax=1,t.gpos=null,t.flapV=0,t.glideAmt=0,t.bobV=0;function y(W,F){t.waveL+=(Xo((10-t.waveT)/10)-t.waveL)*(1-Math.exp(-F*4)),t.wetMax=Math.max(t.waveL,t.wetMax-F*.08);let L=a.bird;if(!L)t.gpos=null;else{let R=Fo+L.c*16+16,z=Sa+L.r*8+4;t.gpos||(t.gpos={x:R,y:z,vx:0});let _=t.gpos,E=1-Math.exp(-F*1.4),k=_.x+(R-_.x)*E;F>0&&(_.vx+=((k-_.x)/F-_.vx)*.1),_.x=k,_.y+=(z-_.y)*E}let G=t.reduceMotion?0:W;t.glideAmt=Math.max(0,Math.sin(G*.5)),t.flapV=Math.sin(G*6.5)*(1-.85*t.glideAmt)+.15*t.glideAmt,t.bobV=Math.sin(G*6.5+1.4)*1.3*(1-t.glideAmt)}let b=li(1986),S=[130,132,132,134,134,150,150,152,152,152,154,154,154],M=[132,132,148,148,150,150,166,166,166,168,168,184,184,184],A=[24,26,28,28,28,26,26,24],T=W=>W===103?156:W<104?S[W>>3]:W<160?M[W-104>>2]:A[W-160>>2],C=Array.from({length:80},()=>{let W=106+Math.floor(b()*50);return{x:Math.floor(b()*158),y:W,len:1+Math.floor((W-104)/18),ph:b()*6.283,sp:.7+b()*1.1}}),B=Array.from({length:90},()=>({x:Math.floor(b()*192)-16,y:163+Math.floor(b()*29),c:b()<.5?20:30}));function H(W,F,L){let G=new Uint8Array(W*F),R=F-Math.max(2,Math.round(F*.28));for(let z=0;z<F;z++)for(let _=0;_<W;_++)for(let[E,k,O]of L){let K=(_-E)/O,ee=(z-k)/(O*1.65);if(K*K+ee*ee<=1){G[z*W+_]=z>=R?2:1;break}}return{w:W,h:F,m:G}}let $=[{c:H(34,16,[[6,12,4],[13,10,6],[21,10,6],[28,12,4.5]]),y:16,x0:30,sp:1.5},{c:H(24,11,[[5,8,3.5],[11,7,4.5],[18,8,4]]),y:42,x0:130,sp:.8},{c:H(44,18,[[6,13,4.5],[14,11,6.5],[24,12,7],[33,12,6],[39,14,4]]),y:62,x0:95,sp:1.1}];function U(W){let F=t.reduceMotion?0:W*.6,L=ca(14),G=ca(156),R=t.waveL,z=t.wetMax;x(0,0,ma,Sa,ca(S[0]));for(let k=0;k<192;k++)x(0,Sa+k,ma,1,ca(T(k)));x(0,Sa+192,ma,Yo-Sa-192,ca(A[A.length-1]));for(let k of B)x(Fo+k.x*2,Sa+k.y,2,1,ca(k.c));for(let k=-16;k<176;k++){let O=1.6*Math.sin(k*.09+F*.7)+Math.sin(k*.23-F*.9),K=Math.round(161+R*15+O),ee=Math.round(161+z*15+O*.6);for(let N=160;N<=Math.min(191,Math.max(K,ee));N++){let Y=N<K-1?N<165?168:170:N<=K?14:22;x(Fo+k*2,Sa+N,2,1,ca(Y))}}for(let k of C){let O=Math.sin(F*k.sp+k.ph);O>.6-.45*R&&x(Fo+k.x*2,Sa+k.y,k.len*2,1,O>.85?L:G)}for(let k=0;k<160;k++)Math.sin(k*1.7+F*2.1)+Math.sin(k*.53-F*1.3)>1.2-R*1.4&&x(Fo+k*2,Sa+156+k*7%3,2,1,L);let _=ca(14),E=ca(10);for(let k of $){let{w:O,h:K,m:ee}=k.c,N=192+O,Y=Math.floor(((k.x0-F*k.sp)%N+N)%N-O);for(let ne=0;ne<K;ne++)for(let me=0;me<O;me++){let xe=ee[ne*O+me];if(!xe)continue;let fe=(Y+me)*2;fe<0||fe>=ma||x(fe,Sa+k.y+ne,2,1,xe===1?_:E)}}V()}function P(W,F,L){W>=0&&W<ma&&F>=0&&F<Yo&&(m[F*ma+W]=L)}function X(W,F,L,G,R,z){let _=Math.max(Math.abs(L-W),Math.abs(G-F),1);for(let E=0;E<=_;E++){let k=Math.round(W+(L-W)*E/_),O=Math.round(F+(G-F)*E/_);P(k,O,R),z&&P(k,O+1,R)}}function V(){let W=t.gpos;if(!W)return;let F=Math.round(W.x),L=Math.round(W.y+t.bobV),G=t.flapV,R=ca(12),z=ca(4),_=ca(14);for(let E of[-1,1]){let k=F+E*7,O=Math.round(L-2-G*4),K=F+E*15,ee=Math.round(O+2-G*3);X(F+E*2,L,k,O,R,!0),X(k,O,K,ee,R,!1),X(F+E*12,Math.round(O+(ee-O)*.6),K,ee,z,!1)}x(F-3,L-1,7,3,_)}function q(W,F){if(W?U(F):m.fill(ca(a.colbk)),a.mode===1){let L=a.chbas===226?64:0;for(let G=0;G<20;G++)for(let R=0;R<20;R++){let z=a.gr1[G*20+R],_=L+(z&63),E=_<64?_+32:_<96?_-64:_;E!==32&&!(W&&(E===0||E===6||E===7||E===18))&&g(Fo+R*16,Sa+G*8,E,ca(a.colpf[z>>6]),2)}(!W||a.tw.some(G=>G.some(R=>R!==32)))&&w(a.tw,Sa+160,4)}else w(a.gr0,Sa,24)}let j=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];function Q(W){for(let F=0;F<Yo;F++){let L=Math.min(1,Math.abs(F-(Sa+104))/112)*.45,G=(F&3)*4;for(let R=0;R<ma;R++){let z=F*ma+R,_=j[G+(R>>1&3)]/16*.55+L,E=(W*1.25-_)*5;if(E<=0)d[z]=f[z];else if(E>=1)d[z]=p[z];else{let k=f[z],O=p[z],K=1-E,ee=(k&255)*K+(O&255)*E,N=(k>>8&255)*K+(O>>8&255)*E,Y=(k>>16&255)*K+(O>>16&255)*E;d[z]=(255<<24|Y<<16|N<<8|ee)>>>0}}}}function se(W,F){a.mode!==1||F<=0?(m=d,q(!1,W)):F>=1?(m=d,q(!0,W)):(m=f,q(!1,W),m=p,q(!0,W),Q(F),m=d),h.putImageData(u,0,0),v.imageSmoothingEnabled=!1,v.drawImage(c,0,0,768,480),v.fillStyle="rgba(0,0,0,0.26)";for(let L=1;L<480;L+=2)v.fillRect(0,L,768,1);t.dirty=!1}return{disp:a,putText:o,gr1Print:r,readyScreen:n,graphics1:i,resetColors:l,updateDynamics:y,render:se}}var Bu,rn,Gu,E0,ma,Yo,Fo,Sa,_0,ar,ci=he(()=>{sn();Bu={},rn=(t,e)=>Bu[t]=e.split(" ").map(a=>parseInt(a,16));rn(0,"00 36 7F 7F 3E 1C 08 00");rn(6,"03 07 0E 1C 38 70 E0 C0");rn(7,"C0 E0 70 38 1C 0E 07 03");rn(18,"00 00 00 FF FF 00 00 00");Gu={A:"00 18 3C 66 66 7E 66 00",B:"00 7C 66 7C 66 66 7C 00",C:"00 3C 66 60 60 66 3C 00",D:"00 78 6C 66 66 6C 78 00",E:"00 7E 60 7C 60 60 7E 00",F:"00 7E 60 7C 60 60 60 00",G:"00 3E 60 60 6E 66 3E 00",H:"00 66 66 7E 66 66 66 00",I:"00 7E 18 18 18 18 7E 00",J:"00 06 06 06 06 66 3C 00",K:"00 66 6C 78 78 6C 66 00",L:"00 60 60 60 60 60 7E 00",M:"00 63 77 7F 6B 63 63 00",N:"00 66 76 7E 7E 6E 66 00",O:"00 3C 66 66 66 66 3C 00",P:"00 7C 66 66 7C 60 60 00",Q:"00 3C 66 66 66 6C 36 00",R:"00 7C 66 66 7C 6C 66 00",S:"00 3C 60 3C 06 06 3C 00",T:"00 7E 18 18 18 18 18 00",U:"00 66 66 66 66 66 7E 00",V:"00 66 66 66 66 3C 18 00",W:"00 63 63 6B 7F 77 63 00",X:"00 66 66 3C 3C 66 66 00",Y:"00 66 66 3C 18 18 18 00",Z:"00 7E 0C 18 30 60 7E 00",0:"00 3C 66 6E 76 66 3C 00",1:"00 18 38 18 18 18 7E 00",2:"00 3C 66 0C 18 30 7E 00",3:"00 7E 0C 18 0C 66 3C 00",4:"00 0C 1C 3C 6C 7E 0C 00",5:"00 7E 60 7C 06 66 3C 00",6:"00 3C 60 7C 66 66 3C 00",7:"00 7E 06 0C 18 30 30 00",8:"00 3C 66 3C 66 66 3C 00",9:"00 3C 66 3E 06 0C 38 00",a:"00 00 3C 06 3E 66 3E 00",c:"00 00 3C 60 60 60 3C 00",e:"00 00 3C 66 7E 60 3C 00",h:"00 60 60 7C 66 66 66 00",n:"00 00 7C 66 66 66 66 00",o:"00 00 3C 66 66 66 3C 00",t:"00 18 7E 18 18 18 0E 00"};for(let t in Gu)rn(t.charCodeAt(0),Gu[t]);E0=new Map;ma=384,Yo=240,Fo=32,Sa=24,_0=[40,202,148,70],ar=t=>Array.from({length:t},()=>new Array(40).fill(32))});function Uu(t,e,a,o){let{disp:s}=e,r=new or,n=t.sndQ,i=new or,l=o("list"),c={};for(let[R,z]of T0){let _=document.createElement("span");_.className="ln";let E=document.createElement("b");E.textContent=R,_.append(E," "+z),l.append(_),c[R]=_}let h={T:0,ROW:0,COL:0,FLAG:0},u=0,d=!1,f=null,p=null,m=null,v=()=>1+Math.min(1,t.depth),x=R=>r.push({t:u,fn:R}),g=(R,z,_,E)=>n.push({t:u,ch:R,f:z&255,c:(_&14)<<4|E&15}),w=()=>Math.random(),y="\x07",b=!0;function*S(){if(yield[120,4.5],w()>.8){yield[120,2];for(let R=10;R>=5;R--)g(1,b?R:0,10,Math.floor(w()*10)),yield[120,8.5*v()];g(1,0,0,0),yield[120,4.5]}}function*M(){if(yield[175,4.5],w()>.8){yield[175,2];for(let R=10;R>=5;R--)g(1,R,10,8),yield[175,5.5*v()];g(1,0,0,0),yield[175,4.5]}}function*A(){let R=w()>.5;if(yield[300,4.5],R)return;yield[310,3.5];{let E=h.COL,k=h.ROW;x(()=>e.gr1Print(E,k,"  "))}yield[320,6];let z=Math.floor(w()*3)-1;yield[330,6.5];let _=Math.floor(w()*3)-1;yield[340,6.5],h.ROW+=z,yield[350,3],h.ROW===0&&(h.ROW=1),yield[360,3],h.ROW===20&&(h.ROW=19),yield[370,3],h.COL+=_,yield[380,3],h.COL===0&&(h.COL=1),yield[390,3],h.COL>18&&(h.COL=18),yield[400,3],yield[410,2]}function*T(){yield[200,2.5],yield*A(),yield[210,3.5];{let R=h.COL,z=h.ROW,_=h.FLAG;x(()=>{e.gr1Print(R,z,y.slice(_-1,_+1)),s.bird={c:R,r:z}})}yield[220,7],h.FLAG+=2,h.FLAG===5&&(h.FLAG=1),yield[230,5],yield[240,2]}function*C(){for(x(()=>e.readyScreen(["READY","RUN"],null)),yield[null,350],yield[10,4],yield[20,4],h.FLAG=1,h.ROW=10,h.COL=10,yield[30,6],x(e.graphics1),yield[40,40],x(()=>{s.chbas=226}),yield[40,4],yield[40,4],x(()=>{s.colpf[0]=0}),yield[50,4],x(()=>{s.colpf[1]=142}),yield[50,4],x(()=>e.gr1Print(0,0,"     the ocean")),yield[60,10];;){for(yield[70,7],yield[80,4],yield[90,3],h.T=0;h.T<=10;h.T++){g(0,h.T,8,4),yield[100,5],yield[110,2];for(let R=1;R<=50;R++)yield[110,1.8];yield*S(),yield[130,2.5],yield*T(),yield[140,3]}for(yield[150,3],h.T=10;h.T>=0;h.T--){g(0,h.T,8,4),yield[160,5],yield[170,2];for(let R=1;R<=50;R++)yield[170,1.8];yield*M(),yield[180,2];for(let R=1;R<=10;R++)yield[180,1.8];yield[185,2.5],yield*T(),yield[190,3]}yield[195,2]}}function B(){let R=f.next();if(R.done){d=!1;return}let[z,_]=R.value;z!==null&&z!==p&&(i.push({t:u,ln:z,v:{...h}}),p=z),u+=_/1e3*(1+1.2*Math.min(1,t.depth))}function H(){if(!d)return;let R=t.now();u<R-.5&&(u=R);let z=0;for(;d&&u<R+ox&&z++<2e4;)B()}let $=o("wL"),U=o("wT"),P=o("wR"),X=o("wC"),V=o("wF"),q=o("state");function j(R){m!==null&&c[m]&&(c[m].className="ln"),m=R?R.ln:null,R?(c[R.ln].className="ln on",t.waveT=R.v.T,$.textContent=R.ln,U.textContent=R.v.T,P.textContent=R.v.ROW,X.textContent=R.v.COL,V.textContent=R.v.FLAG):$.textContent=U.textContent=P.textContent=X.textContent=V.textContent="\u2013"}function Q(R){q.innerHTML="<strong></strong>",q.firstChild.textContent=R}function se(R){for(;r.peek()&&r.peek().t<=R;)r.shift().fn(),t.dirty=!0;let z=null;for(;i.peek()&&i.peek().t<=R;)z=i.shift();if(z&&j(z),!a.audioActive)for(;n.peek()&&n.peek().t<=R;)a.applySnd(n.shift())}function W(){r.clear(),n.clear(),i.clear(),a.silence(),h.T=0,h.ROW=0,h.COL=0,h.FLAG=0,f=C(),p=null,u=t.now()+.02,d=!0,j(null),Q("Running"),H()}function F(){if(!d)return;let R=t.now();se(R),d=!1,r.clear(),i.clear(),n.cutAfter(R);let z=m||10,_="STOPPED AT LINE "+z;s.mode===1&&t.depth>.5?e.readyScreen([_,"","READY"],null):s.mode===1?(s.tw=ar(4),e.putText(s.tw,0,_),e.putText(s.tw,2,"READY"),s.cursor=null):(e.putText(s.gr0,3,_),e.putText(s.gr0,5,"READY")),t.dirty=!0,c[z]&&(c[z].className="ln stop"),Q("Stopped at "+z)}function L(){d=!1,r.clear(),n.clear(),i.clear(),a.silence(),e.resetColors(),e.readyScreen(["READY"],1),t.dirty=!0,j(null),Q("Ready")}function G(R){b=R}return o("kRun").addEventListener("click",W),o("kBreak").addEventListener("click",F),o("kReset").addEventListener("click",L),{lineEls:c,pump:H,flush:se,run:W,setFix:G}}var ox,T0,or,R0=he(()=>{ci();ox=.35,T0=[[10,"DIM BIRD$(4)"],[20,'BIRD$="\u2572\u2571\u2500\u2500"'],[30,"FLAG=1:ROW=10:COL=10"],[40,"GRAPHICS 1:POKE 756,226:POKE 752,1"],[50,"SETCOLOR 0,0,0:SETCOLOR 1,8,14"],[60,'PRINT #6;"     the ocean"'],[70,"R=INT(RND(0)*11)"],[80,"POSITION 17,17"],[90,"FOR T=0 TO 10"],[100,"SOUND 0,T,8,4"],[110,"FOR A=1 TO 50:NEXT A"],[120,"IF RND(0)>0.8 THEN FOR D=10 TO 5 STEP -1:SOUND 1,0,10,INT(RND(0)*10):NEXT D:SOUND 1,0,0,0"],[130,"GOSUB 200"],[140,"NEXT T"],[150,"FOR T=10 TO 0 STEP -1"],[160,"SOUND 0,T,8,4"],[170,"FOR A=1 TO 50:NEXT A"],[175,"IF RND(0)>0.8 THEN FOR D=10 TO 5 STEP -1:SOUND 1,D,10,8:NEXT D:SOUND 1,0,0,0"],[180,"FOR H=1 TO 10:NEXT H"],[185,"GOSUB 200"],[190,"NEXT T"],[195,"GOTO 70"],[200,"GOSUB 300"],[210,"POSITION COL,ROW"],[220,"PRINT #6;BIRD$(FLAG,FLAG+1)"],[230,"FLAG=FLAG+2:IF FLAG=5 THEN FLAG=1"],[240,"RETURN"],[300,"IF RND(0)>0.5 THEN RETURN"],[310,"POSITION COL,ROW"],[320,'PRINT #6;"  "'],[330,"A=INT(RND(0)*3)-1"],[340,"B=INT(RND(0)*3)-1"],[350,"ROW=ROW+A"],[360,"IF ROW=0 THEN ROW=1"],[370,"IF ROW=20 THEN ROW=19"],[380,"COL=COL+B"],[390,"IF COL=0 THEN COL=1"],[400,"IF COL>18 THEN COL=18"],[410,"RETURN"]],or=class{constructor(){this.a=[],this.h=0}push(e){this.a.push(e)}peek(){return this.a[this.h]}shift(){let e=this.a[this.h++];return this.h>2048&&(this.a=this.a.slice(this.h),this.h=0),e}clear(){this.a=[],this.h=0}cutAfter(e){this.a=this.a.slice(this.h).filter(a=>a.t<=e),this.h=0}}});function qu(t,{button:e,label:a,external:o=!1}){let s=[0,1,2,3].map(()=>({f:0,c:0})),r=[0,1,2,3].map(()=>({clk:0,out:0})),n=!1,i=null,l=null,c=null,h=null,u=!1,d=!1,f=null,p=new Set,m=1,v=!1,x=null,g=0,w=0,y=0,b=-99,S=0;function M(){if(x||!u||y-b<S)return;b=y,S=5+Math.random()*8+6*t.aRich;let P=760+Math.random()*220,X=Math.random()<.5?1:Math.random()<.6?2:3,V=[],q=0,j=1+2.2*t.aDeep;for(let Q=0;Q<X;Q++){let se=(Q===0?.4+Math.random()*.15:.2+Math.random()*.08)*j;V.push({s:q,dur:se,f0:P*(Q?.94:1)}),q+=se+(.08+Math.random()*.05)*j}g=0,x=V}function A(P){P.ch===1&&!(s[1].c&15)&&P.c&15&&M(),s[P.ch].f=P.f,s[P.ch].c=P.c}function T(){s.forEach(P=>{P.f=0,P.c=0})}let C=2654435769;function B(){return C^=C<<13,C^=C>>>17,C^=C<<5,C&1}function H(P){let X=i.sampleRate,V=4,q=63921/(X*V),j=1/X,Q=1-Math.exp(-2*Math.PI*9e3/X),se=ye=>1-Math.exp(-j/ye),W=se(.7),F=se(.3),L=se(.08),G=se(2),R=se(1.5),z=1-Math.exp(-2*Math.PI*900/X),_=0,E=0,k=0,O=0,K=0,ee=0,N=0,Y=0,ne=0,me=0,xe=0,fe=0,Z=0,ae=0,ue=0,Le=0,ce=10,ge=!0,pe=A0[0].map((ye,ft)=>({f:Vu(ye),ph1:Math.random()*6.28,ph2:Math.random()*6.28,pan:ft%2?.75:.25})),_e=0,Oe=0,Je=0,Xe=0,dt=0,rt=Math.ceil(X*1.2),I=new Float32Array(rt),ve=new Float32Array(rt),de=0,be=0,Ce=0,D=0,J=0,ie=0,te=0,le=Math.floor(X*.47),Re=Math.floor(X*.71),ke=X/44100,Te=.87,qe=ye=>({b:new Float32Array(Math.floor(ye*ke)),i:0,f:0}),ze=ye=>({b:new Float32Array(Math.floor(ye*ke)),i:0}),Ye=[1116,1277,1422,1557].map(qe),Qe=[1139,1300,1445,1580].map(qe),bt=[556,441].map(ze),Ut=[579,464].map(ze),Ia=(ye,ft)=>{let yt=ye.b[ye.i];return ye.f=yt*.7+ye.f*.3,ye.b[ye.i]=ft+ye.f*Te,++ye.i>=ye.b.length&&(ye.i=0),yt},vo=(ye,ft)=>{let yt=ye.b[ye.i],Aa=-ft+yt;return ye.b[ye.i]=ft+yt*.5,++ye.i>=ye.b.length&&(ye.i=0),Aa};h=i.createScriptProcessor(2048,1,2),l=i.createGain(),l.gain.value=0,c=i.createGain(),c.gain.value=m;let so=t.sndQ;h.onaudioprocess=ye=>{let ft=ye.outputBuffer.getChannelData(0),yt=ye.outputBuffer.getChannelData(1),Aa=ft.length,fa=i.currentTime-t.now();f=f==null?fa:f*.95+fa*.05;let bs=i.outputLatency||i.baseLatency||.03,ys=(ye.playbackTime||i.currentTime)-f+bs;u=!0;let Ss=t.gullPan;for(let go=0;go<Aa;go++){let Ua=ys+go*j;for(y=Ua;so.peek()&&so.peek().t<=Ua;)A(so.shift());ee+=(t.aMix-ee)*L,N+=(t.aRich-N)*L,Y+=(t.aDeep-Y)*L,Te=.87+.08*Y;let at=Math.cos(ee*1.5708),ut=Math.sin(ee*1.5708),St=0,jt=0;if(at>.001){let kt=0;for(let ot=0;ot<V;ot++)for(let Ma=0;Ma<4;Ma++){let ro=s[Ma],Uo=ro.c&15;if(!Uo)continue;let Va=r[Ma],Vo=ro.f+1;for(Va.clk+=q;Va.clk>=Vo;)Va.clk-=Vo,ro.c>>4&2?Va.out^=1:Va.out=B();kt+=Va.out*Uo}_+=(kt/V/30-_)*Q;let ia=_-E+.996*k;E=_,k=ia,St+=ia*.9*at,jt+=ia*.9*at}if(ut>.001){let kt=s[0],ia=kt.c&15?1:0;K+=(ia-K)*F,ia&&(O+=((10-Math.min(10,kt.f))/10-O)*W);let ot=O,Ma=70+650*ot*ot,ro=Math.min(.8,6.2832*Ma/X),Uo=1.3/Math.sqrt(ro),Va=Math.random()*2-1,Vo=Math.random()*2-1;ne+=(Va-ne)*ro,me+=(ne-me)*ro,xe+=(Vo-xe)*ro,fe+=(xe-fe)*ro,Z+=(Va-Z)*z,ae+=(Vo-ae)*z,ue=.998*ue+.012*Va,Le=.998*Le+.012*Vo;let Dh=(.3+.7*ot)*K*Uo*.13,Hh=.07*ot*ot*ot*ot*K,zh=.6*K,e0=me*Dh+(Va-Z)*Hh+ue*zh,t0=fe*Dh+(Vo-ae)*Hh+Le*zh;if(ot<.5&&(ge=!0),ge&&ot>.85&&K>.5&&(ge=!1,ce=0),ce<4){ce+=j;let Vt=Math.min(1,ce/.45)*Math.exp(-Math.max(0,ce-.45)*1.1)*.22;e0+=(ne*Uo*.35+(Va-Z)*.25)*Vt,t0+=(xe*Uo*.35+(Vo-ae)*.25)*Vt}let a0=0;if(x){g+=j;let Vt=null;for(let oa of x)if(g>=oa.s&&g<oa.s+oa.dur){Vt=oa;break}if(Vt){let oa=(g-Vt.s)/Vt.dur,Qt=Vt.f0*(oa<.18?1+.32*oa/.18:1.32-.62*(oa-.18)/.82);Qt*=1+.02*Math.sin(43.98*g),w+=6.2832*Qt*j,w>6283.2&&(w-=6283.2);let qo=w,j1=Math.sin(qo)+.6*Math.sin(2*qo)+.42*Math.sin(3*qo)+.25*Math.sin(4*qo)+.12*Math.sin(5*qo),K1=Math.min(1,(g-Vt.s)/.015)*Math.pow(1-oa,.6);a0=(j1*(.7+.3*Math.sin(345.6*g))*.07+(Math.random()*2-1)*.012)*K1}else{let oa=x[x.length-1];g>oa.s+oa.dur&&(x=null)}}let Ph=(Math.max(-1,Math.min(1,Ss))+1)*.7854,o0=a0*Math.cos(Ph),s0=a0*Math.sin(Ph);te+=6.2832*.23*j;let Nh=Math.floor((1+Math.sin(te))*X*.003),q1=I[(de-le-Nh+2*rt)%rt],$1=ve[(de-Re-Nh+2*rt)%rt];++D>=3&&(D=0,be=q1,Ce=$1),J+=(be-J)*.3,ie+=(Ce-ie)*.3;let Wh=.5+.22*N+.2*Y;I[de]=o0*N+ie*Wh,ve[de]=s0*N+J*Wh,de=(de+1)%rt;let Oh=J*.7*N,Gh=ie*.7*N,Bh=0,Ih=0;if(N>.01){_e+=j,_e>10&&(_e=0,Oe=(Oe+1)%A0.length),Je+=(.75+.25*Math.sin(_e*.628)-Je)*R;for(let oa=0;oa<6;oa++){let Qt=pe[oa];Qt.f+=(Vu(A0[Oe][oa])-Qt.f)*G,Qt.ph1+=6.2832*Qt.f*1.003*j,Qt.ph2+=6.2832*Qt.f*.997*j,Qt.ph1>6283.2&&(Qt.ph1-=6283.2),Qt.ph2>6283.2&&(Qt.ph2-=6283.2);let qo=Math.sin(Qt.ph1)+Math.sin(Qt.ph2)+.25*Math.sin(Qt.ph1*2);Bh+=qo*(1-Qt.pan),Ih+=qo*Qt.pan}let Vt=.022*Je*N;Xe+=(Bh*Vt-Xe)*.08,dt+=(Ih*Vt-dt)*.08}let Uh=(Xe+dt)*.5+(o0+s0)*.9+(Oh+Gh)*.5+(e0+t0)*.04,Xn=0,Yn=0;for(let Vt of Ye)Xn+=Ia(Vt,Uh*.12);for(let Vt of Qe)Yn+=Ia(Vt,Uh*.12);for(let Vt of bt)Xn=vo(Vt,Xn);for(let Vt of Ut)Yn=vo(Vt,Yn);let Vh=.15+.65*N;St+=(e0+o0+Oh+Xe+Xn*Vh)*ut,jt+=(t0+s0+Gh+dt+Yn*Vh)*ut}ft[go]=Math.tanh(St),yt[go]=Math.tanh(jt)}},l.connect(c),c.connect(P),v||h.connect(l)}async function $(){if(d=!d,d&&!h)try{i=new(window.AudioContext||window.webkitAudioContext),n=!0,H(i.destination)}catch{d=!1,a.textContent="This browser blocked audio";return}if(i){if(d&&!v&&i.state!=="running")try{await i.resume()}catch{}l.gain.setTargetAtTime(d?1:0,i.currentTime,.02)}e.setAttribute("aria-pressed",d?"true":"false"),a.textContent=d?"Sound on":"Sound off"}function U(P){e.setAttribute("aria-pressed",P?"true":"false"),a.textContent=P==null?"Turn on sound":P?"Sound on":"Sound off"}return e.addEventListener("click",()=>{if(o)for(let P of p)P();else $()}),{applySnd:A,silence:T,get audioActive(){return u&&!v},get soundOn(){return d},onKey(P){return p.add(P),()=>p.delete(P)},setKeyState:U,attach(P,X=P.destination){h||(i=P,n=!1,H(X),l.gain.value=1,d=!0)},get output(){return c},setGain(P,X=0){if(m=P,!c)return;let V=i.currentTime;c.gain.cancelScheduledValues(V),X>0?(c.gain.setValueAtTime(c.gain.value,V),c.gain.linearRampToValueAtTime(P,V+X)):c.gain.setValueAtTime(P,V)},stop(){v||(v=!0,h&&h.disconnect(),i&&n&&i.suspend().catch(()=>{}))},resume(){v&&(v=!1,f=null,h&&h.connect(l),i&&n&&d&&i.resume().catch(()=>{}))}}}var Vu,A0,$u=he(()=>{Vu=t=>440*Math.pow(2,(t-69)/12),A0=[[50,57,62,66,69,73],[47,54,59,62,66,69],[43,50,55,59,62,66],[45,52,57,61,64,69]]});import*as Ae from"./vendor/three-0.187.0/three.module.js";function sx(t){let e;try{e=new Ae.WebGLRenderer({canvas:t,antialias:!1,powerPreference:"low-power",preserveDrawingBuffer:!0})}catch{return null}if(!e.getContext())return null;e.outputColorSpace=Ae.LinearSRGBColorSpace,e.setPixelRatio(1),e.setSize(96,72,!1);let a=new Ae.Scene,o=new Ae.PerspectiveCamera(nn,ln,.1,4e3),s={uTime:{value:0},uWave:{value:0},uLevel:{value:0},uWet:{value:0},uDetail:{value:0},uLevels:{value:4},uSmooth:{value:0},uDream:{value:0},uPx:{value:.1},uOp:{value:0},uSun:{value:rr.clone()}},r={uLevels:s.uLevels,uSmooth:s.uSmooth,uDream:s.uDream},n=new Ae.Mesh(new Ae.SphereGeometry(1500,32,16),new Ae.ShaderMaterial({uniforms:Object.assign({uSun:s.uSun},r),side:Ae.BackSide,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:sr+ju+"varying vec3 vDir; void main(){ vec3 d = normalize(vDir); vec3 c = d.y < 0.0 ? vec3(0.64,0.77,0.89) : skyCol(d); gl_FragColor = vec4(post(c), 1.0); }"}));n.renderOrder=-1,a.add(n);let i=new Ae.PlaneGeometry(2400,900,240,240);i.rotateX(-Math.PI/2);let l=new Ae.Mesh(i,new Ae.ShaderMaterial({uniforms:Object.assign({uSun:s.uSun,uTime:s.uTime,uWave:s.uWave,uLevel:s.uLevel,uDetail:s.uDetail},r),vertexShader:`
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
      }`,fragmentShader:sr+ju+M0+`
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
      }`}));l.position.set(-600,0,-447),a.add(l);let c=new Ae.PlaneGeometry(2400,1700,120,140);c.rotateX(-Math.PI/2);let h=new Ae.Mesh(c,l.material);h.position.set(-600,0,-1747),a.add(h);let u=new Ae.Mesh(new Ae.PlaneGeometry(310,16,1,1),new Ae.ShaderMaterial({uniforms:Object.assign({uSun:s.uSun,uWet:s.uWet,uDetail:s.uDetail,uLevel:s.uLevel,uTime:s.uTime},r),vertexShader:"varying vec3 vW; void main(){ vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp; }",fragmentShader:sr+M0+`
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
      }`}));u.rotation.x=-Math.PI/2-Math.atan(.067),u.position.set(95,8*.067,7),a.add(u);let d=(()=>{let H=(R,z)=>{let _=Math.imul(R,374761393)+Math.imul(z,668265263)|0;return _=Math.imul(_^_>>>13,1274126177),_^=_>>>16,(_>>>0)/4294967296},$=(R,z)=>{let _=Math.floor(R),E=Math.floor(z),k=R-_,O=z-E,K=k*k*(3-2*k),ee=O*O*(3-2*O),N=H(_,E),Y=H(_+1,E),ne=H(_,E+1),me=H(_+1,E+1);return N+(Y-N)*K+(ne-N)*ee+(N-Y-ne+me)*K*ee},U=(R,z)=>{let _=0,E=.5,k=1;for(let O=0;O<5;O++)_+=E*$(R*k,z*k),k*=2.03,E*=.5;return _/.97},q=new Float32Array(113373),j=new Float32Array(37791),Q=new Float32Array(37791),se=[];for(let R=0;R<=170;R++)for(let z=0;z<=220;z++){let _=24+1576*Math.pow(z/220,1.7),E=-_,k=(12*Math.sin(_*.018)+7*Math.sin(_*.047+1.1)+3.5*Math.sin(_*.11+2)+18*(U(_*.012,3.3)-.5))*(1+_/500)*pt((_-30)/120),O=Math.max(0,_-30),K=-1-O*(.6+.9*pt(O/1100))-k,ee=-30+460*Math.pow(R/170,1.4),N=K+ee,Y=pt((_-35)/250)*(55+160*pt((_-250)/700))*(1-pt((_-850)/700))+4*(1-pt((_-1450)/150)),ne=1-Math.abs(2*U(E*.006+11,N*.006)-1),me=Y*(.3*pt((ee+1)/16)+.7*(1-Math.exp(-Math.max(0,ee)/120)))*(.65+.7*U(E*.012,N*.012))*(.7+.5*ne),xe=(N+1)*.067,fe=1-pt((_-30)/60);me=me*(1-fe)+(xe+.2+2*pt(ee/25)*pt((_-24)/30))*fe;let Z=pt(-ee/8);me=me*(1-Z)-6*Z;let ae=R*221+z;q[ae*3]=E,q[ae*3+1]=me,q[ae*3+2]=N,j[ae]=me,Q[ae]=fe}for(let R=0;R<170;R++)for(let z=0;z<220;z++){let _=R*221+z,E=_+1,k=_+220+1,O=k+1;se.push(_,E,k,E,O,k)}let W=new Ae.BufferGeometry;W.setAttribute("position",new Ae.BufferAttribute(q,3)),W.setIndex(se),W.computeVertexNormals();let F=W.attributes.normal.array,L=new Float32Array(37791*3),G=(R,z,_)=>[R[0]+(z[0]-R[0])*_,R[1]+(z[1]-R[1])*_,R[2]+(z[2]-R[2])*_];for(let R=0;R<37791;R++){let z=q[R*3],_=q[R*3+2],E=j[R],k=1-F[R*3+1],O=G([.3,.35,.22],[.74,.63,.38],pt((U(z*.02+7,_*.02)-.42)/.22+E/320));O=G(O,[.46,.41,.36],pt((k-.3)/.25)),O=G(O,[.3,.28,.26],pt((3-E)/2.5)*(1-Q[R])),O=G(O,[.87,.77,.57],Q[R]*pt(((_+1)*.067+1.5-E)/1.2)),L[R*3]=O[0],L[R*3+1]=O[1],L[R*3+2]=O[2]}return W.setAttribute("aCol",new Ae.BufferAttribute(L,3)),new Ae.Mesh(W,new Ae.ShaderMaterial({uniforms:Object.assign({uSun:s.uSun,uLevel:s.uLevel,uTime:s.uTime},r),vertexShader:`attribute vec3 aCol; varying vec3 vW; varying vec3 vN; varying vec3 vC;
        void main(){ vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xyz; vN = normal; vC = aCol; gl_Position = projectionMatrix*viewMatrix*wp; }`,fragmentShader:sr+M0+`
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
        }`}))})();a.add(d);let f=H=>new Ae.ShaderMaterial({uniforms:Object.assign({map:{value:H}},r),transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:sr+"uniform sampler2D map; varying vec2 vUv; void main(){ vec4 t = texture2D(map, vUv); if (t.a < 0.02) discard; gl_FragColor = vec4(post(t.rgb), t.a); }"});function p(H){let $=document.createElement("canvas");$.width=256,$.height=128;let U=$.getContext("2d"),P=li(H);for(let q=0;q<36;q++){let j=36+P()*184,Q=1-Math.abs(j-128)/128,se=74-Q*30+P()*22,W=14+P()*30*Q+6,F=U.createRadialGradient(j,se,0,j,se,W);F.addColorStop(0,"rgba(255,255,255,0.95)"),F.addColorStop(.6,"rgba(255,255,255,0.6)"),F.addColorStop(1,"rgba(255,255,255,0)"),U.fillStyle=F,U.beginPath(),U.arc(j,se,W,0,6.283),U.fill()}U.globalCompositeOperation="source-atop";let X=U.createLinearGradient(0,40,0,112);X.addColorStop(0,"rgba(190,196,214,0)"),X.addColorStop(1,"rgba(160,166,196,0.85)"),U.fillStyle=X,U.fillRect(0,0,256,128);let V=new Ae.CanvasTexture($);return V.colorSpace=Ae.NoColorSpace,V}let m=[];[[110,-560,1,0],[170,-640,.7,420],[80,-520,1.3,900],[140,-700,.5,1250],[200,-600,.6,640]].forEach(([H,$,U,P],X)=>{let V=new Ae.Mesh(new Ae.PlaneGeometry(1,1),f(p(40+X)));V.scale.set(190-X*12,95-X*6,1),V.position.set(0,H,$),a.add(V),m.push({m:V,sp:U*4,x0:P})});let v=260,x=new Float32Array(v*3),g=new Float32Array(v),w=li(7);for(let H=0;H<v;H++)x[H*3]=w()*90-45,x[H*3+1]=w()*18,x[H*3+2]=6-w()*70,g[H]=w()*6.283;let y=new Ae.BufferGeometry;y.setAttribute("position",new Ae.Float32BufferAttribute(x,3)),y.setAttribute("aPh",new Ae.Float32BufferAttribute(g,1));let b=new Ae.Points(y,new Ae.ShaderMaterial({uniforms:{uTime:s.uTime,uOp:s.uOp,uPx:s.uPx},transparent:!0,depthWrite:!1,blending:Ae.AdditiveBlending,vertexShader:`uniform float uTime; uniform float uOp; uniform float uPx; attribute float aPh; varying float vA;
      void main(){ vec3 p = position; p.y = mod(p.y + uTime*0.25*(0.5 + fract(aPh)), 18.0); p.x += sin(uTime*0.2 + aPh)*1.5;
        vec4 mv = modelViewMatrix*vec4(p, 1.0); gl_PointSize = max(1.0, (140.0*uPx/-mv.z)*(0.6 + 0.4*sin(uTime*1.3 + aPh*3.0)));
        vA = uOp*(0.45 + 0.55*sin(uTime*0.9 + aPh*5.0)); gl_Position = projectionMatrix*mv; }`,fragmentShader:"varying float vA; void main(){ float a = smoothstep(0.5, 0.0, length(gl_PointCoord - 0.5))*max(vA, 0.0); gl_FragColor = vec4(vec3(1.0,0.92,0.98)*a, a); }"}));b.frustumCulled=!1,a.add(b);function S(H){let $=new Ae.BufferGeometry,U=[...H[0],...H[1],...H[2],...H[0],...H[2],...H[3]];return $.setAttribute("position",new Ae.Float32BufferAttribute(U,3)),$.computeVertexNormals(),$}let M=(H,$,U)=>new Ae.ShaderMaterial({side:Ae.DoubleSide,uniforms:Object.assign({uColor:{value:new Ae.Vector3(H,$,U)},uSun:s.uSun},r),vertexShader:"varying vec3 vN; void main(){ vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:sr+"uniform vec3 uColor; uniform vec3 uSun; varying vec3 vN; void main(){ float l = 0.6 + 0.45*abs(dot(normalize(vN), uSun)); gl_FragColor = vec4(post(uColor*l), 1.0); }"}),A=(H,$,U)=>new Ae.ShaderMaterial({side:Ae.DoubleSide,transparent:!0,depthWrite:!1,blending:Ae.AdditiveBlending,uniforms:{uColor:{value:new Ae.Vector3(H,$,U)},uA:{value:0}},vertexShader:"void main(){ gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"uniform vec3 uColor; uniform float uA; void main(){ gl_FragColor = vec4(uColor*uA, uA); }"});function T(H,$,U){let P=new Ae.Group,X=[],V=new Ae.Mesh(new Ae.SphereGeometry(1,12,8),U);V.scale.set(.16,.15,.55),P.add(V);let q=new Ae.Mesh(new Ae.SphereGeometry(1,10,8),U);q.scale.set(.12,.12,.14),q.position.set(0,.06,-.5),P.add(q),P.add(new Ae.Mesh(S([[-.1,0,.4],[.1,0,.4],[.14,0,.75],[-.14,0,.75]]),U));for(let j of[1,-1]){let Q=new Ae.Group;Q.scale.x=j,P.add(Q);let se=new Ae.Group;se.position.set(.1,.02,-.05),Q.add(se),se.add(new Ae.Mesh(S([[0,0,-.22],[0,0,.18],[.9,0,.14],[.9,0,-.2]]),H));let W=new Ae.Group;W.position.set(.9,0,0),se.add(W),W.add(new Ae.Mesh(S([[0,0,-.2],[0,0,.14],[.6,0,.08],[.62,0,-.14]]),H)),W.add(new Ae.Mesh(S([[.6,0,-.14],[.6,0,.08],[.95,0,-.02],[.98,0,-.08]]),$)),X.push({inner:se,outer:W})}return P.scale.setScalar(.5),a.add(P),{grp:P,wings:X}}let C=T(M(.84,.86,.9),M(.12,.12,.14),M(1,1,1)),B=[[.35,.9,1],[1,.4,.9],[.6,.5,1]].map((H,$)=>{let U=A(...H),P=T(U,U,U);return P.mat=U,P.delay=.45*($+1),P});return{r:e,scene:a,cam:o,sky:n,U:s,clouds:m,gull:C,ghosts:B,w:96,hist:[],v:new Ae.Vector3,d:new Ae.Vector3}}function Ku(t,e){t.grp.position.set(e.x,e.y,e.z),t.grp.rotation.set(.15,e.ry,e.rz);for(let a of t.wings)a.inner.rotation.z=e.flap*.55+.05,a.outer.rotation.z=e.flap*.35-.3*e.gl}function C0(t,e,a){t.position.set(Math.sin(e*.031)*5*a,2.2+a*(.9+.5*Math.sin(e*.047)),10+a),t.rotation.set(.0367-a*.03,a*(.5+.12*Math.sin(e*.023)),a*.07*Math.sin(e*.037),"YXZ"),t.updateMatrixWorld()}function Xu(t,e){let a=null;try{a=sx(e)}catch{a=null}if(!a)return null;let o=r=>t.reduceMotion?0:pt((r-.3)/.6);function s(r,n){let i=a,l=i.U,c=i.cam,h=Math.max(240,Math.min(1800,Math.round((e.clientWidth||640)*(window.devicePixelRatio||1)))),u=pt(n),d=16,f=Math.round(96*Math.pow(h/96,Math.round(u*d)/d));f!==i.w&&(i.w=f,i.r.setSize(f,Math.round(f*.75),!1),e.style.imageRendering=f<h*.7?"pixelated":"auto");let p=o(n);l.uLevels.value=4+60*n*n,l.uSmooth.value=pt((n-.55)/.4),l.uDetail.value=pt((n-.25)/.6),l.uDream.value=p,l.uOp.value=pt((n-.4)/.4),l.uPx.value=f/800,l.uTime.value=r,l.uWave.value=t.waveL,l.uLevel.value=-.05+.16*t.waveL,l.uWet.value=-.05+.16*t.wetMax,C0(c,r,p),i.sky.position.copy(c.position);for(let g of i.clouds)g.m.position.x=((g.x0+r*g.sp)%1600+1600)%1600-800,g.m.quaternion.copy(c.quaternion);let m=null,v=t.gpos;if(v){let g=i.v.set(v.x/384*2-1,1-(v.y+t.bobV)/240*2,.5).unproject(c),w=i.d.copy(g).sub(c.position).normalize(),y=12;for(w.y<0&&(y=Math.min(y,(c.position.y-.8)/-w.y)),m={t:r,x:c.position.x+w.x*y,y:c.position.y+w.y*y,z:c.position.z+w.z*y,ry:Math.max(-.9,Math.min(.9,-v.vx*.015)),rz:Math.max(-.6,Math.min(.6,-v.vx*.01)),flap:t.flapV,gl:t.glideAmt},i.gull.grp.visible=!0,Ku(i.gull,m),i.hist.push(m);i.hist.length&&i.hist[0].t<r-2;)i.hist.shift()}else i.gull.grp.visible=!1,i.hist.length=0;let x=pt((n-.45)/.4);for(let g of i.ghosts){let w=null;for(let y=i.hist.length-1;y>=0;y--)if(i.hist[y].t<=r-g.delay){w=i.hist[y];break}g.grp.visible=!!w&&x>0,g.grp.visible&&(Ku(g,w),g.mat.uniforms.uA.value=x*(.42-g.delay*.2))}i.r.render(i.scene,c)}return{renderGL:s,drift:o,camera:a.cam,renderer:a.r}}var sr,ju,M0,rr,nn,ln,Yu=he(()=>{sn();ci();sr=`
uniform float uLevels; uniform float uSmooth; uniform float uDream;
vec3 post(vec3 c){
  c = clamp(c, 0.0, 1.0);
  vec3 g = pow(c, vec3(0.85))*vec3(1.02,0.96,1.07) + vec3(0.035,0.015,0.06);
  c = mix(c, clamp(g, 0.0, 1.0), uDream);
  vec3 q = floor(c*uLevels + 0.5)/uLevels;
  return mix(q, c, uSmooth);
}`,ju=`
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
}`,M0="float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }",rr=new Ae.Vector3(-.2,.17,-.96).normalize(),nn=50,ln=4/3});function Ju(t,e,a,o,s){let r=[],n={};function i(b,S,M){let A={node:b,orig:b.textContent,alt:S,delay:M,state:0,anim:null,dirty:!1};return r.push(A),A}i(a("title"),"Strange Loop Over Ocean",0),i(a("eyebrow"),"1986 \u21C4 2026 \xB7 G\xF6del \xB7 Beer \xB7 Illich \xB7 Watts",.6),i(a("subText"),"A child typed forty lines into a machine and a coastline came back out. Now a machine is drawing that coastline back for the grown child. Each one fills in what the other left incomplete.",1.2),["Line","Tide","Self","Other","Loop"].forEach((b,S)=>i(e.querySelectorAll(".watch span")[S],b,1.8+S*.25)),i(a("listTitle"),"Listen",2.4),i(a("fixLabel"),"Line 120",2.6),i(a("fixOn"),"Mended",2.7),i(a("fixOff"),"As it was",2.8),T0.forEach(([b],S)=>{n[b]=i(o[b].lastChild," "+rx[b],3+S*.14)}),i(a("notesTitle"),"One line of thought",3.4),e.querySelectorAll(".notes .n").forEach((b,S)=>{let M=3.8+S*.7;i(b.querySelector("dt"),Zu[S][0],M),i(b.querySelector("dd"),Zu[S][1],M+.1)});let l=!1,c=0;function h(b){let S=t.dreamTarget&&t.depth>=1.9;S!==l&&(l=S,c=b,e.classList.toggle("dream",S));let M=l?1:0,A=b-c;for(let T of r){if(T.anim&&T.anim.target!==M&&(T.anim=null,T.dirty=!0),!T.anim&&(T.state!==M||T.dirty)&&(T.dirty||A>=(M?T.delay*4:T.delay*.15))){let P=T.node.textContent,X=M?T.alt:T.orig,V=Math.max(P.length,X.length),q=new Float32Array(V);for(let j=0;j<V;j++)q[j]=.12+.5*(j/V)+.38*Math.random();T.anim={t0:b,from:P,to:X,target:M,L:V,th:q,seed:Math.random()*997|0,quick:T.dirty}}if(!T.anim)continue;let C=T.anim,B=t.reduceMotion?0:C.target&&!C.quick?Math.min(7,2.5+C.to.length*.012):.8,H=B?(b-C.t0)/B:1;if(H>=1){T.node.textContent=C.target?T.alt:T.orig,T.state=C.target,T.anim=null,T.dirty=!1;continue}let $=Math.floor(b*6),U="";for(let P=0;P<C.L;P++){let X=C.th[P],V=C.to[P]||"",q=C.from[P]||"";if(H>=X)U+=V;else if(H>=X-.16){let j=V||q;U+=j===" "||j===""?j:Qu[(P*31+$*17+C.seed)%Qu.length]}else U+=q}T.node.textContent!==U&&(T.node.textContent=U)}}let u=()=>r.every(b=>!b.anim&&b.state===(l?1:0));function d(b){let S=" IF RND(0)>0.8 THEN FOR D=10 TO 5 STEP -1:SOUND 1,"+(b?"D":"0")+",10,INT(RND(0)*10):NEXT D:SOUND 1,0,0,0",M=n[120];M.orig=S,M.state===0&&!M.anim&&(M.node.textContent=S)}let f=a("bgsmear"),p=f.getContext("2d"),m=document.createElement("canvas"),v=m.getContext("2d"),x=e.querySelector(".tube"),g=0,w=-1;function y(b,S){g=l?Math.min(1,g+b/30):Math.max(0,g-b/3);let M=pt(g);if(t.aDeep=M,M!==w){w=M,e.style.setProperty("--sg-frameA",(1-M).toFixed(3));let se=M>.001?`radial-gradient(ellipse 50% 50% at 50% 50%, #000 ${(100-50*M).toFixed(1)}%, transparent 100%)`:"none";x.style.maskImage=se,x.style.webkitMaskImage=se,f.style.opacity=M.toFixed(3)}if(M<=.001)return;let A=e.getBoundingClientRect(),T=A.width||1,C=A.height||1,B=192,H=Math.max(64,Math.round(B*C/T));(f.width!==B||f.height!==H)&&(f.width=m.width=B,f.height=m.height=H);let $=x.getBoundingClientRect(),U=($.left-A.left)/T*B,P=($.top-A.top)/C*H,X=$.width/T*B,V=$.height/C*H,q=U+X/2,j=P+V/2;v.clearRect(0,0,B,H),v.drawImage(f,0,0),p.globalAlpha=1,p.fillStyle="#0d0f1f",p.fillRect(0,0,B,H);let Q=t.reduceMotion?1:1.03;if(p.globalAlpha=.965,p.drawImage(m,q-q*Q,j-j*Q,B*Q,H*Q),p.globalAlpha=1,S>0)try{p.drawImage(s,U,P,X,V)}catch{}}return{updateChrome:h,updateOuter:y,setLine120:d,textSettled:u,get chromeOn(){return l},get outer(){return g}}}var Qu,rx,Zu,ed=he(()=>{sn();R0();Qu="\u2571\u2572\u2500\u2502\u2588\u2593\u2592\u2591\u2665\u25C6\u25C7\u25CF\u25CB\u25E2\u25E3\u25E4\u25E5\u259A\u259E\u221E",rx={10:"DIM SELF$(\u221E)",20:'SELF$="\u2572\u2571\u2500\u2500"',30:"MEMORY=1:WONDER=10:YOU=10",40:"GRAPHICS \u221E:POKE CHILD,1986:POKE NOW,2026",50:"SETCOLOR SKY,DUSK:SETCOLOR GULL,LIGHT",60:'PRINT #6;"the ocean, remembering"',70:"R=INT(RND(0)*EVERYTHING)",80:"POSITION HERE,NOW",90:"FOR TIDE=0 TO 10",100:"SOUND 0,TIDE,ROAR,BREATH",110:"FOR A=1 TO 50:NEXT ATTENTION",120:"IF DOUBT>0.8 THEN ASK:LISTEN:NEXT QUESTION",130:"GOSUB OTHERS",140:"NEXT TIDE",150:"FOR TIDE=10 TO 0 STEP -LETTING GO",160:"SOUND SHORE,TIDE,8,4",170:"FOR A=1 TO 50:NEXT \u25C6",175:"IF WONDER>0.8 THEN CALL:ECHO:ECHO:ECHO\u2026",180:"FOR H=1 TO 10:NEXT HAND",185:"GOSUB 200",190:"NEXT TIDE",195:"GOTO 70: REM THERE IS NO LINE AFTER THIS",200:"GOSUB 300: REM EVERY SYSTEM HOLDS A SYSTEM",210:"POSITION SELF,OTHER",220:"PRINT #6;WAVE$(OF,OCEAN)",230:"LOOP=LOOP+2:IF LOOP=5 THEN PLAY",240:"RETURN, CHANGED",300:"IF DECIDABLE THEN RETURN",310:"GOSUB META: REM ONE LEVEL UP",320:'PRINT #6;"\u2665\u2665": REM ERASING IS ALSO A MARK',330:"A=CHOICES+1",340:"B=CHOICES+1",350:"SELF=SELF+OTHER",360:"IF TRUE AND NOT PROVABLE THEN ASK THE CHILD",370:"IF TOOL>HAND THEN GIVE IT BACK",380:"OTHER=OTHER+SELF",390:"IF NEED>CHOICE THEN UNLEARN",400:"IF WAVE<>OCEAN THEN LOOK AGAIN",410:"RETURN TO 10"},Zu=[["1 Incomplete","G\xF6del, 1931: any consistent system rich enough to count contains true statements it cannot prove, and it cannot prove its own consistency from the inside. Forty lines of BASIC never contained the Pacific. The truth of this program was always somewhere the program could not reach."],["2 Metasystem","Stafford Beer read G\xF6del as an engineering requirement. Whatever a system cannot decide about itself has to be decided one level up, by a metasystem speaking a richer language. In 1986 that level was an eight-year-old who heard noise and decided it was surf."],["3 Recursion","Beer\u2019s Viable System Model is recursive: every viable system contains viable systems and is contained in one. The loop at line 90 sits inside the loop at line 195, inside a child, inside a family, inside a coast. The model sits inside you as you read it, and you sit inside it."],["4 What it does","Beer\u2019s rule of thumb: the purpose of a system is what it does. The listing says SOUND 0,T,8,4. What it does is keep a beach in someone\u2019s head for forty years. Judge an AI the same way, by what it does to the people using it rather than what it says it is for."],["5 Watershed","Illich saw tools cross two watersheds. At the first they make people more capable. Past the second they make people need them, until the tool holds a radical monopoly and the old way of doing it yourself quietly disappears. Medicine, schooling, cars. Now, maybe, imagining."],["6 Convivial","Illich\u2019s alternative was the convivial tool: one anyone can pick up, as often or as seldom as they like, for purposes they choose. You could read every line of this listing and change one character of line 120. The question for any AI is whether it leaves the metasystem in your hands or quietly takes it."],["7 The wave","Alan Watts liked to say that you are something the whole universe is doing, the way a wave is something the whole ocean is doing. There is no last level above the metasystem, no place outside the loop to steer it from. The observer is more ocean."],["8 GOTO 70","Watts compared defining yourself to biting your own teeth. G\xF6del showed a system cannot close itself. Beer built around that gap, Illich warned about who might take it over, and Watts said the gap is where you live. Line 195 never exits. It does not need an exit. It needs someone to play it."]]});var td={};sa(td,{createIntro:()=>lx});import*as Da from"./vendor/three-0.187.0/three.module.js";function ix(t,e){if(t==="geographic")return Math.PI/2;let a=k0(rr,Math.PI/2);return Math.PI/2+(a-e)*Math.PI/180}function k0(t,e){let a=t.x*Math.cos(e)+t.z*Math.sin(e),o=-t.x*Math.sin(e)+t.z*Math.cos(e);return(Math.atan2(a,-o)*180/Math.PI+360)%360}function lx({container:t,morphSpeed:e=1,externalSound:a=!1,audio:o=null}={}){let{root:s,$:r}=Wu(t),n=Nu(),i={now:n.now,reduceMotion:!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches),sndQ:new or,depth:0,dreamTarget:!1,aMix:0,aRich:0,aDeep:0,gullPan:0},l=Math.max(.01,Number(e)||1);s.style.setProperty("--sg-speed",String(l));let c=r("gl"),h=r("scan"),u=s.querySelector(".tube"),d=Iu(i,r("scr")),f=qu(i,{button:r("kSound"),label:r("sLabel"),external:a||!!o});o&&f.attach(o.context,o.destination);let p=Xu(i,c),m=Uu(i,d,f,r),v=Ju(i,s,r,m.lineEls,c),x=p?2:1,g=r("memLabel"),w=r("memBar"),y="",b=!1;function S(){if(b)return;let ce=i.depth,ge=i.dreamTarget,pe;ce<=0?pe="As it ran":ce<1?pe=ge?"Remembering":"Fading":ce<1.12&&x>1?pe=ge?"As imagined in 1986":"Fading":ce<x?pe=ge?"Filling in":"Fading":pe=x>1?"As imagined now":"As imagined in 1986",pe!==y&&(y=pe,g.textContent=pe),w.style.width=(ce/2*100).toFixed(1)+"%"}let M=`color ${10/l}s ease,background-color ${10/l}s ease,border-color ${10/l}s ease`,A=2/3,T=0;function C(ce,ge){return clearTimeout(T),w.style.transition=ge>0?`${M},width ${ge}s ease-in-out`:"",w.offsetWidth,w.style.width=ce.toFixed(2)+"%",new Promise(pe=>{T=setTimeout(()=>{w.style.transition="",pe()},ge*1e3)})}let B={get held(){return b},get ratio(){return A},extend({ratio:ce=2/3,duration:ge=1.5}={}){return b=!0,A=Xo(ce),C(A*100,ge)},setProgress(ce,ge=0){return b=!0,C((A+(1-A)*Xo(ce))*100,ge)},setLabel(ce){b=!0,g.textContent=ce},reset({duration:ce=1.5}={}){return b?C(i.depth/2*100,ce).then(()=>{b=!1,y="",S()}):Promise.resolve()},elements:{bar:w,track:w.parentElement,label:g}},H=new Set,$=new Set,U="ran";function P(){return i.dreamTarget&&i.depth>=x&&(x<2||v.outer>=1)?"settled":v.chromeOn?"frameFading":!i.dreamTarget&&i.depth<=0&&v.outer<=0?"ran":"morphing"}function X(){let ce=P();if(ce!==U){U=ce;for(let ge of H)ge(ce)}}let V=i.now(),q=V,j=0,Q=0,se=0,W=0,F=!1;function L(){let ce=i.now(),ge=Math.min(.1,Math.max(0,ce-V));V=ce,q=ce,m.flush(ce);let pe=ge*l;Q+=pe,i.dreamTarget?i.depth=i.depth<1?Math.min(1,i.depth+pe/3):Math.min(x,i.depth+pe/60):i.depth=i.depth>1?Math.max(1,i.depth-pe/1.5):Math.max(0,i.depth-pe/2.5);let _e=i.depth;i.aMix=pt(Math.min(1,_e)),i.aRich=Xo((_e-1.12)/.88),d.updateDynamics(ce,ge),i.gullPan=i.gpos?(i.gpos.x-192)/170:0;let Oe=d.disp.mode===1,Je=Xo((_e-1.12)/.88);j=Je;let Xe=Oe&&p?pt((_e-1.12)/.1):0;Xe>0?(c.style.opacity=Xe.toFixed(3),p.renderGL(ce,Je)):c.style.opacity!=="0"&&(c.style.opacity="0"),h.style.opacity=(Xe*(1-pt((Je-.1)/.5))).toFixed(3),Xe<1&&(i.dirty||Oe&&_e>0)&&d.render(ce,Oe?pt(Math.min(1,_e)):0),S(),v.updateChrome(Q),v.updateOuter(pe,Xe),X(),se=requestAnimationFrame(L)}let G=r("vReal"),R=r("vDream");function z(ce){i.dreamTarget=ce,G.setAttribute("aria-pressed",ce?"false":"true"),R.setAttribute("aria-pressed",ce?"true":"false"),i.dirty=!0}let _=ce=>()=>{let ge=i.dreamTarget;if(z(ce),ge!==ce)for(let pe of $)pe(ce?"imagined":"ran")};G.addEventListener("click",_(!1)),R.addEventListener("click",_(!0));let E=r("fixOn"),k=r("fixOff");function O(ce){m.setFix(ce),E.setAttribute("aria-pressed",ce?"true":"false"),k.setAttribute("aria-pressed",ce?"false":"true"),v.setLine120(ce)}E.addEventListener("click",()=>O(!0)),k.addEventListener("click",()=>O(!1)),O(!0);let K=s.querySelector(".sgo-scroll"),ee=s.querySelector(".grid"),N=s.querySelector(".tv"),Y=16,ne=200;function me(){u.style.maxWidth="";let ce=s.getBoundingClientRect(),ge=u.getBoundingClientRect(),pe=N.getBoundingClientRect(),_e=ee.getBoundingClientRect().top-ce.top+K.scrollTop+(ge.top-pe.top),Oe=pe.bottom-ge.bottom,Je=Math.max(ne,(ce.height-_e-Oe-Y)*4/3);Je<ge.width&&(u.style.maxWidth=Je.toFixed(1)+"px")}let xe=new ResizeObserver(me);xe.observe(s),document.fonts&&document.fonts.ready.then(me),d.readyScreen(["READY"],1),d.render(i.now(),0),m.run();function fe(){W=setInterval(m.pump,15),V=i.now(),se=requestAnimationFrame(L)}fe();let Z=new Da.PerspectiveCamera(nn,ln,.1,4e3),ae=ce=>[ce.x,ce.y,ce.z];function ue({mapping:ce="sun",sunAzimuthDeg:ge=nx,targetDistance:pe=100}={}){C0(Z,q,p?p.drift(j):0);let _e=new Da.Vector3(0,0,-1).applyQuaternion(Z.quaternion),Oe=new Da.Vector3(0,1,0).applyQuaternion(Z.quaternion),Je=Z.position.clone().addScaledVector(_e,pe),Xe=ix(ce,ge),dt=new Da.Matrix4().makeRotationY(Xe),rt=new Da.Matrix4().makeTranslation(-hi.x,-hi.y,-hi.z).premultiply(dt),I=Z.position.clone().applyMatrix4(rt),ve=Je.clone().applyMatrix4(rt),de=_e.clone().transformDirection(dt),be=Oe.clone().transformDirection(dt),Ce=rr.clone().transformDirection(dt),D=new Da.Quaternion().setFromRotationMatrix(dt).multiply(Z.quaternion),J=180/Math.PI,ie=new Da.Vector3().crossVectors(de,new Da.Vector3(0,1,0)).normalize(),te=Math.asin(Math.max(-1,Math.min(1,-be.dot(ie))))*J;return{position:ae(Z.position),target:ae(Je),up:ae(Oe),quaternion:Z.quaternion.toArray(),fov:nn,aspect:ln,near:.1,far:4e3,sun:ae(rr),beach:{position:ae(I),target:ae(ve),up:ae(be),quaternion:D.toArray(),fov:nn,aspect:ln,yaw:k0(_e,Xe),pitch:Math.asin(de.y)*J,roll:te,sun:{direction:ae(Ce),azimuth:k0(rr,Xe),elevation:Math.asin(Ce.y)*J}},toBeach:{matrix:rt.toArray(),rotationY:Xe,atariOrigin:ae(hi),beachOrigin:[0,0,0],scale:1,mapping:ce}}}let Le={root:s,glCanvas:c,get view(){return i.dreamTarget?"imagined":"ran"},setView(ce){z(ce==="imagined")},onViewChange(ce){return $.add(ce),()=>$.delete(ce)},get phase(){return U},onPhase(ce){return H.add(ce),()=>H.delete(ce)},monitorRect(){return u.getBoundingClientRect()},cameraPose:ue,stop(){F||(F=!0,cancelAnimationFrame(se),clearInterval(W),se=W=0,n.stop(),f.stop())},resume(){F&&(F=!1,n.resume(),f.resume(),fe())},setPaused(ce){ce?Le.stop():Le.resume()},get stopped(){return F},get soundGain(){return f.output},setSoundGain(ce,ge=0){f.setGain(ce,ge)},onSoundKey(ce){return f.onKey(ce)},attachAudio(ce,ge){f.attach(ce,ge)},setSoundKeyState(ce){f.setKeyState(ce)},meter:B,chromeElements(){return[...s.querySelectorAll("[data-sg-part]")]},scroller:K,scrollToTop(){K.scrollTop=0},dispose(){Le.stop(),xe.disconnect(),p&&p.renderer.dispose(),s.remove()},_debug:{state:()=>({depth:i.depth,outer:v.outer,chromeOn:v.chromeOn,phase:U,t:q,p:j,textSettled:v.textSettled(),mt:Q}),setDepth(ce){i.depth=ce}}};return Le}var hi,nx,ad=he(()=>{sn();Ou();ci();R0();$u();Yu();ed();hi=new Da.Vector3(0,0,-1),nx=236});function sd(t){let e=cx;if(t<=e[0][0])return e[0][1];for(let a=1;a<e.length;a++){let[o,s]=e[a],[r,n]=e[a-1];if(t<=o)return n+(s-n)*(t-r)/(o-r)}return e[e.length-1][1]}function hx(t,e,a){if(t<=0)return 0;let o=1/e,s=t<=o?.07:.09,r=Math.exp(-((t-o)**2)/(2*s*s*o*o));return od*od*Math.pow(2*Math.PI,-4)*Math.pow(t,-5)*Math.exp(-1.25*Math.pow(o/t,4))*Math.pow(a,r)}function ux(t=Ea){let e=t.SAMPLES,a=t.DURATION,o=1/a,s=new Float64Array(e/2);for(let r of t.TRAINS){let n=new Float64Array(e/2),i=0;for(let c=1;c<e/2;c++)n[c]=hx(c*o,r.Tp,r.gamma),i+=n[c]*o;let l=r.Hs*r.Hs/16/i;for(let c=1;c<e/2;c++)s[c]+=n[c]*l}return{S:s,df:o}}function L0(t,e,a){let o=t.length;for(let s=1,r=0;s<o;s++){let n=o>>1;for(;r&n;n>>=1)r^=n;if(r^=n,s<r){let i=t[s];t[s]=t[r],t[r]=i,i=e[s],e[s]=e[r],e[r]=i}}for(let s=2;s<=o;s<<=1){let r=a*2*Math.PI/s,n=Math.cos(r),i=Math.sin(r);for(let l=0;l<o;l+=s){let c=1,h=0;for(let u=0;u<s/2;u++){let d=l+u,f=d+s/2,p=t[f]*c-e[f]*h,m=t[f]*h+e[f]*c;t[f]=t[d]-p,e[f]=e[d]-m,t[d]+=p,e[d]+=m;let v=c*n-h*i;h=c*i+h*n,c=v}}}}function dx(t=Ea){let e=t.SAMPLES,a=t.DURATION,{S:o,df:s}=ux(t),r=Be(t.SEED),n=()=>{let c=Math.max(r(),1e-12),h=r();return Math.sqrt(-2*Math.log(c))*Math.cos(2*Math.PI*h)},i=new Float64Array(e),l=new Float64Array(e);for(let c=1;c<e/2;c++){let h=Math.sqrt(o[c]*s);i[c]=h*n(),l[c]=h*n()}return L0(i,l,1),{re:i,im:l,dt:a/e}}function fx(t,e){let a=t.length,o=[];for(let l=0;l<a;l++){let c=t[l],h=t[(l+1)%a];c<0&&h>=0&&o.push(l+c/(c-h))}let s=[],r=[],n=[];for(let l=0;l<o.length;l++){let c=o[l],h=l+1<o.length?o[l+1]:o[0]+a,u=-1,d=-1/0,f=1/0;for(let w=Math.ceil(c);w<=Math.floor(h);w++){let y=t[w%a];y>d&&(d=y,u=w),y<f&&(f=y)}let p=t[(u-1+a)%a],m=d,v=t[(u+1)%a],x=p-2*m+v,g=x<0?Math.max(-.5,Math.min(.5,.5*(p-v)/x)):0;s.push(((u+g)*e+a*e)%(a*e)),r.push(d-f),n.push((h-c)*e)}let i=s.map((l,c)=>c).sort((l,c)=>s[l]-s[c]);return{t:i.map(l=>s[l]),H:i.map(l=>r[l]),Tz:i.map(l=>n[l])}}function px(t,e=Ea){let a=t.re.length,o=t.dt,s=new Float64Array(a),r=new Float64Array(a);for(let g=0;g<a;g++)s[g]=t.re[g]*t.re[g]+t.im[g]*t.im[g];L0(s,r,-1);let[n,i]=e.IG_BAND,l=1/(a*o);for(let g=0;g<a;g++){let w=Math.min(g,a-g)*l,y=w<n?0:w>i?Math.max(0,Math.cos(Math.min(1,(w-i)/i)*Math.PI*.5))**2:1;s[g]*=y/a,r[g]*=y/a}L0(s,r,1);let c=1-Math.exp(-o/e.IG_RESPONSE),h=0,u=new Float64Array(a);for(let g=0;g<2;g++)for(let w=0;w<a;w++)h+=(s[w]-h)*c,u[w]=h;let d=0;for(let g=0;g<a;g++)d+=u[g];d/=a;let f=0;for(let g=0;g<a;g++)u[g]-=d,f+=u[g]*u[g];let p=Math.sqrt(f/a)||1,m=Math.round(e.BIN/o),v=Math.round(a*o/e.BIN),x=new Float32Array(v);for(let g=0;g<v;g++)x[g]=u[g*m]/p;return x}function rd(t=Ea){let e=dx(t),a=fx(e.re,e.dt),o=px(e,t),s=t.DURATION,r=a.t.length,n=o.length,i=Math.max(r+1,n),l=new Float32Array(i*2*4),c=i*4,h=Math.round(t.BEAT_MEMORY/t.BIN),u=-1;for(let d=0;d<n;d++){let f=d*t.BIN;for(;u+1<r&&a.t[u+1]<=f;)u++;let p=-1/0;for(let m=0;m<=h;m++)p=Math.max(p,o[(d-m+n)%n]);l[c+d*4]=u,l[c+d*4+1]=o[d],l[c+d*4+2]=p}for(let d=0;d<r;d++){let f=Math.fround(a.t[d]),p=d+1<r?a.t[d+1]:a.t[0]+s,m=f/t.BIN,v=Math.floor(m),x=m-v;l[d*4]=f,l[d*4+1]=a.H[d],l[d*4+2]=p-a.t[d],l[d*4+3]=o[v%n]*(1-x)+o[(v+1)%n]*x}return{duration:s,count:r,bins:n,bin:t.BIN,width:i,table:l,waves:a,beat:o}}var Ea,wo,cx,od,ui=he(()=>{Jt();Ea={DURATION:4096,SAMPLES:65536,TRAINS:[{Hs:2.25,Tp:13,gamma:3.3},{Hs:.9,Tp:17,gamma:7}],TP:13,SEED:20261211,IG_BAND:[1/400,1/25],IG_RESPONSE:20,BEAT_MEMORY:150,BIN:1},wo=Math.sqrt(Ea.TRAINS.reduce((t,e)=>t+e.Hs*e.Hs,0)),cx=[[1,9],[wo,Ea.TP],[4.6,15]];od=9.81});function id(t,e,a){let o=st.ENTRAIN[0]+(st.ENTRAIN[1]-st.ENTRAIN[0])*a,s=.5*Math.max(Math.min((st.PLUME[0]+(st.PLUME[1]-st.PLUME[0])*a)*t,e),.01);return{V:o*t*t*t/(4*Math.max(e,.02)*s),tau:s/st.RISE}}function ld(t){let e=Math.min(Math.max(t,0),.999);return 2*e/(1-e)*st.BUBBLE/((1-st.ASYM)*1.5)}function ir(t,e,a){let o=nr((a-t)/(e-t),0,1);return o*o*(3-2*o)}function lr(t,e,a){let o=t.data,s=t.n-1;for(;s>0&&e<o[4*s+a];)s--;return 4*s}function Zo(t,e){let a=t.clock;if(!a)return e;let o=lr(a,e,0),s=a.data;return s[o+1]+(e-s[o])*s[o+3]}function cd(t,e){let a=t.clock;if(!a)return e;let o=lr(a,e,1),s=a.data;return s[o]+(e-s[o+1])*s[o+2]}function cr(t,e){let a=t.clock;if(!a)return 1;let o=Se.PERIOD_MEMORY,s=lr(a,e,0);return s===lr(a,e-o,0)?a.data[s+2]:o/(Zo(t,e)-Zo(t,e-o))}function di(t,e,a){let o=Math.floor((e+.5)/t.count),s=(e-o*t.count)*4,r=t.table;return a[0]=r[s]+o*t.duration,a[1]=r[s+1],a[2]=r[s+2],a[3]=r[s+3],a}function cn(t,e,a=[0,0,0,0]){di(t,e,a),a[1]*=t.energy??1;let o=t.clock;if(o){let s=a[0],r=lr(o,s,1),n=o.data;a[0]=n[r]+(s-n[r+1])*n[r+2],a[2]=r===lr(o,s+a[2],1)?a[2]*n[r+2]:cd(t,s+a[2])-a[0]}return a}function es(t,e){return cd(t,di(t,e,H0)[0])}function D0(t,e){let a=Math.floor((e+.5)/t.count);return t.table[(e-a*t.count)*4]+a*t.duration}function ts(t,e){return ud(t,Zo(t,e))}function hd(t,e,a){let o=t.clock?.lo??-1/0;if(e>=o)return ts(t,a-e);let s=a-o,r=Se.PERIOD_MEMORY,n=Zo(t,s);return ud(t,n+(o-e)*(n-Zo(t,s-r))/r)}function ud(t,e){let a=t.duration,o=Math.floor(e/a),s=e-o*a,r=Math.min(Math.floor(s/t.bin),t.bins-1),n=t.table[t.width*4+r*4],i=D0(t,n),l=D0(t,n+1);for(let c=0;c<2&&l<=s;c++)n++,i=l,l=D0(t,n+1);return o*t.count+n+(s-i)/(l-i)}function dd(t,e){let a=Zo(t,e),o=t.duration,r=(a-Math.floor(a/o)*o)/t.bin,n=Math.floor(r),i=r-n,l=t.table,c=t.width*4,h=c+n%t.bins*4,u=c+(n+1)%t.bins*4;return[l[h+1]*(1-i)+l[u+1]*i,l[h+2]*(1-i)+l[u+2]*i]}function pi(t,e,a){let o=Math.floor(a),s=a-o,r=di(t,o,H0)[1],n=di(t,o+1,H0)[1];return(r+(n-r)*s)*(t.energy??1)*(.88+.24*La(e/85,a,3.7))}function hn(t,e,a,o=1,s=1){return t+Math.sqrt(e*o)*s*(Qo.setup+Qo.beat*a)}function fd(t){return 1-ir(0,Se.SURF_DEPTH,t)}function nd(t){let e=t*Math.pow(1-Math.exp(-Math.pow(t,1.25)),-.4);return Math.tanh(e)*(1+2*e/Math.sinh(2*e))}function vx(t,e){if(e===1)return 1;let a=mx*t;return Math.sqrt(nd(a)/nd(a/(e*e)))}function N0(t,e,a,o,s,r=1){let n=Math.max(-o,.15),i=Math.max(s-o,.02);a*=vx(i,r);let l=a*n/i,c=Se.LEVELS,h=nr(l,c[0],c[c.length-1]),u=Ex(h),d=0,f=0;for(let p=0;p<c.length;p++)u[p]&&(d+=u[p]*t[p],f+=u[p]*e[p]);return{H:a*d*(1+(h/l-1)*nr(f,0,1)),beta:f}}function gx(t,e=1){return .5*Se.R2_C*Se.INC_C*Se.BEACH_SLOPE*Math.sqrt(Math.max(t,0)*fi)*e}function xx(t){let e=Se.SWASH_DUR*Math.max(t,Se.SWASH_MIN_T);return{tUp:Se.SWASH_PEAK*e,dur:e}}function wx(t,e){return 1+.6*(.65*La(t/2.7,e,51.3)+.35*La(t/.9,e,57.9)-.5)}function pd(t,e,a,o,s){let r=cn(t,s),n=cn(t,s+1)[3],i=pi(t,e,s),l=t.energy??1,c=cr(t,r[0]),h=cr(t,r[0]+r[2]),{tUp:u,dur:d}=xx(r[2]),f=-Se.SWASH_LOW*Qo.swash*Math.sqrt(a*l);return{m:s,t:r[0],H0:i,I:r[2],B0:hn(o,a,r[3],l,c),B1:hn(o,a,n,l,h),R:gx(i*a,c)*wx(e,s),lo:f*c,lo1:f*h,tUp:u,dur:d}}function W0(t,e){return t.B0+(t.B1-t.B0)*nr(e/t.I,0,1)}function md(t,e){return t.lo+(t.lo1-t.lo)*nr(e/t.I,0,1)}function mi(t,e){let a=W0(t,e),o=md(t,e);if(e<0||e>=t.dur)return a+o;if(e<t.tUp){let r=1-e/t.tUp;return a+o+(t.R-o)*(1-r*r)}let s=(e-t.tUp)/(t.dur-t.tUp);return a+t.R-(t.R-o)*Math.pow(s,1.6)}function vi(t){return W0(t,t.tUp)+t.R}function vd(t,e){let a=t.tUp;for(let o=0;o<2;o++){let s=Math.pow(nr((t.R-(e-W0(t,a)))/Math.max(t.R-md(t,a),.001),0,1),.625);a=t.tUp+s*(t.dur-t.tUp)}return a}function O0(t,e,a,o,s,r=1){let n=Math.min(Math.max(a/(Se.H0_MEAN*o),.5),1.6),i=La(t/30,e,21.7),l=ir(.34-.12*(n-1),.6,i)*Math.min(Math.max(.3+.6*n,0),1),c=10+24*La(t/80,e,33.1)+8*(n-1),h=(.02+.05*La(t/50,e,41.3))*Math.min(Math.max(a/Se.H0_MEAN,.5),1.6);return{amount:Math.min(l*s,1),lifetime:Math.max(c,8)*r,bandWidth:h}}function gd(t,e,a,o){let[s,r,n,i,l]=Se.SECTION,c=ir(un[0],un[1],o);if(c<=0)return 0;let h=t/s,u=Math.floor(h),d=fn,f=bx;for(let x=-2;x<=2;x++){let g=u+x;if(la(g,e,431)<G0)continue;let w=(g+.1+.8*la(g,e,401))*s,y=r+(n-r)*la(g,e,409),b=t-w;f=Math.min(f,i*la(g,e,419)+(Math.sqrt(b*b+d*d)-d)/y)}let p=f/l,m=p*p,v=f/Math.sqrt(Math.sqrt(1+m*m))-Se.SECTION[5];return c*(v>0?v*ir(Se.SECTION_DEPTH[0],Se.SECTION_DEPTH[1],a):v)}function bi(t,e,a=1){let o=t*a/Math.sqrt(Math.max(e,.03)/fi),[s,r]=Se.PLUNGE_XI;return ir(.75*s,1.25*s,o)*(1-ir(.75*r,1.25*r,o))}function Ex(t,e=Sx){let a=Se.LEVELS.length,o=Math.min(Math.max(Math.log(Math.max(t,1e-6)/Se.LEVEL_MIN)/yx,0),a-1);e.fill(0);let s=Math.min(Math.floor(o),a-2),r=o-s;return e[s]=1-r,e[s+1]=r,e}var Se,st,z0,$a,dn,P0,fi,F0,Qo,nr,Jo,H0,mx,gi,xi,wi,bx,un,G0,fn,yx,Sx,as=he(()=>{Jt();ui();Se={G:9.81,HS:wo,H0_MEAN:.627*wo,TP:Ea.TP,GAMMA_B:.62,GAMMA_S:.35,DISS_K:.12,LEVEL_MIN:.4,LEVEL_RATIO:Math.pow(20,1/7),BEACH_SLOPE:.09,SETUP_C:.35,INC_C:.75,IG_C:.06,R2_C:1.1,SURF_DEPTH:2.5,SWASH_LOW:.35,SWASH_PEAK:.36,SWASH_DUR:.92,SWASH_MIN_T:6,PLUNGE_XI:[.4,2],PLUNGE_FACE:1.8,SECTION:[16,1.2,3,.8,4,1.6],SECTION_DEPTH:[.04,.18],SECTION_HAND:.1,CURL:[1,2],SQUASH:[.12,.9,.38],PERIOD_MEMORY:Ea.IG_RESPONSE};Se.LEVELS=Array.from({length:8},(t,e)=>Se.LEVEL_MIN*Math.pow(Se.LEVEL_RATIO,e));st={ENTRAIN:[.12,.4],ROLLER_AREA:.9,VOID:[.3,.45],PLUME:[.5,1],RISE:.25,BUBBLE:.0017,ASYM:.85,YIELD:.015,LIFE:30,SURF_C:.78},z0=[.482,.94,1.511],$a=24,dn=70,P0=Array.from({length:$a},(t,e)=>dn*(e/($a-1))**2);fi=Se.G*Se.TP*Se.TP/(2*Math.PI),F0=Math.sqrt(Se.HS*fi),Qo={setup:Se.SETUP_C*Se.BEACH_SLOPE*F0,beat:Se.IG_C*F0/4,swash:Se.INC_C*Se.BEACH_SLOPE*F0,L0:fi},nr=(t,e,a)=>t<e?e:t>a?a:t;Jo=24;H0=[0,0,0,0];mx=(2*Math.PI/Ea.TP)**2/Se.G;gi=6,xi=12,wi=38.8,bx=9,un=[.15,.4],G0=.3,fn=3;yx=Math.log(Se.LEVEL_RATIO),Sx=new Float64Array(8)});function wd(t,e=_x){let a=42844e-9+1/(.157*(t+64.993)**2-91.296),o=1.541+.01998*t-952e-7*t*t,s=7.974-.07561*t+4724e-7*t*t;return a*(1+o*e+s*e*e)}function Tx(t,e){let a=o=>(846e-7+163e-8*o-335e-10*o*o)*(Math.max(t,0)+3.354-.062*o)**2;return a(e)/a(dr)}function yd(){return ja.t}function Sd(){return ja.c}function mn(t){let e=bd(Number.isFinite(Number(t))?Number(t):dr,hr.min,hr.max);e!==ja.t&&(ja.t=e,_d())}function vn(t){let e=bd(Number.isFinite(Number(t))?Number(t):pn,ur.min,ur.max);e!==ja.c&&(ja.c=e,_d())}function Ed(t){return I0.add(t),()=>I0.delete(t)}function _d(){ja.foam=null;for(let t of I0)t()}function Do(){if(!ja.foam){let t=ja.c,e=pn,a=ja.t,o=xd(t)/xd(e),s=o*(wd(a)/wd(dr));ja.foam={yield:st.YIELD*(t/(t+B0)/(e/(e+B0))),life:st.LIFE*s,persist:s,whitecapLife:s,whitecapCover:r=>o*Tx(r,a)}}return ja.foam}var dr,hr,pn,ur,B0,_x,xd,ja,I0,bd,fr=he(()=>{as();dr=12.3,hr={min:9,max:18,step:.1},pn=.4,ur={min:.1,max:1.5,step:.05},B0=.16,_x=.0335,xd=t=>1+Math.max(t,0)/B0;ja={t:dr,c:pn,foam:null},I0=new Set,bd=(t,e,a)=>Math.min(a,Math.max(e,t))});import*as Ho from"./vendor/three-0.187.0/three.module.js";function Ax(t){let e=Math.max(t,.05),a=no*V0/(e*e),o=3.5*(no/e)*Math.pow(a,-.33),s=.877*no/(2*Math.PI*e),r=Math.max(o,s),n=.0016*Math.sqrt(no*V0)*e/no,i=.21*e*e/no,l=Math.max(.076*Math.pow(Math.min(a,14300*1e3),-.22),.0081);return{lp:no/(2*Math.PI*r*r),hs:Math.min(n,i),wp:2*Math.PI*r,alpha:l}}function Cx(t){let e=Math.max(t,.2),a=no/(e*e),o=.84*Math.pow(Math.tanh(Math.pow(a*V0/22e3,.4)),-.75),s=a*o*o,r=U0(s),n=Math.sqrt((.8+.065*e)*.001)*e,i=Math.max(0,.01*(1+(n<=gn?1:3)*Math.log(n/gn))),l=.006*Math.sqrt(o),c=o<1?1.7:1.7+6*Math.log(o),h=.08*(1+4*Math.pow(o,-3)),u=p=>{let m=U0(p),v=Math.exp(-1.25*(s/p)**2),x=Math.pow(c,Math.exp(-((Math.sqrt(p/s)-1)**2)/(2*h*h))),g=v*x*Math.exp(-o/Math.sqrt(10)*(Math.sqrt(p/s)-1)),w=Math.exp(-.25*(p/Md-1)**2);return .5*l*(r/m)*g+.5*i*(gn/m)*w};return{mss:(p,m,v=()=>1)=>{let g=Math.log(p),w=(Math.log(m)-g)/48,y=0;for(let b=0;b<48;b++){let S=Math.exp(g+(b+.5)*w);y+=u(S)*v(S)*w}return y},spread:p=>{let m=U0(p);return Math.tanh(Math.log(2)/4+4*Math.pow(m/r,2.5)+.13*(n/gn)*Math.pow(gn/m,2.5))},kp:s}}function Rd(t,e){let a=Math.PI*(t-.5);for(let o=0;o<6;o++)a-=((a+Math.PI/2+.5*e*Math.sin(2*a))/Math.PI-t)*Math.PI/(1+e*Math.cos(2*a));return a}function bo(){return va.u10}function mr(t){va.u10=Math.max(0,Math.min(Number(t)||0,30)),Ti()}function Cd(t){if(!va.sea){let e=Be(4711),a=t*Math.PI/180,o=[];for(let r=0;r<bn;r++){let n=pr*Math.pow(Ei/pr,r/(bn-1)),i=e();for(let l=0;l<xn;l++){let c=r*xn+l;o.push({band:r,lam:n*Math.pow(wn,.5*(e()-.5)),q:(l+i)/xn%1,back:c%8===5})}}o.sort((r,n)=>n.lam-r.lam);let s=o.map(r=>{let n=2*Math.PI/r.lam;return new Ho.Vector4(n,0,Math.sqrt(no*n+.074/1e3*n*n*n),0)});va.sea={parts:o,base:a,uniforms:{uWindSea:{value:s},uWindSeaTail:{value:Array.from({length:zo+2>>1},()=>new Ho.Vector4)},uWindDir:{value:new Ho.Vector2(Math.sin(a),-Math.cos(a))},uWindParams:{value:new Ho.Vector4},uWhitecap:{value:new Ho.Vector4}}},Ti()}return va.sea.uniforms}function _i(t){if(!va.wave){let e=Be(1234),a=t*Math.PI/180,o=[];for(let r=0;r<q0;r++){let n=e();for(let i=0;i<Si;i++)o.push({band:r,at:e(),q:(i+n)/Si%1})}let s=o.map(()=>new Ho.Vector4(1,0,0,0));va.wave={parts:o,base:a,uniform:{value:s},chop:{value:new Ho.Vector4(2.5,0,0,0)}},Ti()}return{uWaveWind:va.wave.uniform,uWindChop:va.wave.chop}}function Ti(){let t=va.u10,e=io,a=Cx(t),o=Rx(t)/a.mss(.05,2e4);if(va.sea){let{parts:s,base:r,uniforms:n}=va.sea,i=n.uWindSea.value,l=new Array(zo),c=new Array(zo);s.forEach((x,g)=>{let w=pr*Math.pow(Ei/pr,x.band/(bn-1)),y=2*Math.PI/w,b=Math.hypot(i[g].x,i[g].y),S=o*a.mss(y/Math.sqrt(wn),y*Math.sqrt(wn))/xn*Mx(x.lam,t),M=Rd(x.q,a.spread(b)),A=r+M+(x.back?Math.PI:0);i[g].set(b*Math.sin(A),-b*Math.cos(A),i[g].z,Math.sqrt(2*S)),l[g]=S,c[g]=S*Math.cos(2*M)});let h=yi(1,2.2,t),u=Math.max(o*a.mss(Td,2e4)*h,4e-4),d=o*a.mss(Td,2e4,x=>.5*a.spread(x))*h,f=n.uWindSeaTail.value,p=x=>{let g=f[x>>1];x&1?(g.z=u,g.w=d):(g.x=u,g.y=d)};p(zo);for(let x=zo-1;x>=0;x--)u+=l[x],d+=c[x],p(x);let m=t<e?.3+.25*yi(.5,e,t):.55+.45*yi(4,7,t);n.uWindParams.value.set(.8,m,0,t);let v=.5*vt.BREAKER*Ax(t).lp/(2*vt.AXES[1]);n.uWhitecap.value.set(Math.min(Ad(t),vt.MEAN_AREA),v,vt.LIFE*Do().whitecapLife/vt.SHAPE,vt.DRIFT*t)}if(va.wave){let{parts:s,base:r,uniform:n,chop:i}=va.wave,l=pr*Math.sqrt(wn),c=2*Math.PI/a.kp,h=Math.max(1.15,Math.pow(1.5*c/l,1/q0));s.forEach((d,f)=>{let p=l*Math.pow(h,d.band),m=p*h,v=p*Math.pow(h,.25+.5*d.at),x=2*Math.PI/v,g=r+Rd(d.q,a.spread(x)),w=o*a.mss(2*Math.PI/m,2*Math.PI/p)/Si;n.value[f].set(x*Math.sin(g),-x*Math.cos(g),Math.sqrt(no*x),Math.min(Math.sqrt(2*w),.1)/x)});let u=4*Math.sqrt(n.value.reduce((d,f)=>d+.5*f.w*f.w,0));i.value.set(Math.max(.4/Math.max(u,.001),1),0,0,0)}}var bn,xn,zo,q0,Si,$0,io,pr,Ei,wn,Td,V0,no,Rx,j0,Ad,vt,yi,Mx,Md,gn,U0,va,os=he(()=>{Jt();fr();bn=16,xn=3,zo=bn*xn,q0=8,Si=3,$0=q0*Si,io=3,pr=2.4,Ei=.017,wn=Math.pow(pr/Ei,1/(bn-1)),Td=2*Math.PI/(Ei/Math.sqrt(wn)),V0=1e5,no=9.81,Rx=t=>.003+.00512*t,j0=t=>384e-8*Math.pow(Math.max(t,0),3.41),Ad=(t=va.u10)=>j0(t)*Do().whitecapCover(t),vt={AXES:[.2,.4],GROW:.1,FADE:.7,LIFE:3.5,BREAKER:.25,DRIFT:.03};{let t=vt.GROW,e=vt.FADE,a=o=>o-(1+e)*o*o/2+e*o*o*o/3;vt.SHAPE=t/2-(1+e)*t*t/3+e*t*t*t/4+a(1)-a(t)}vt.MEAN_AREA=Math.PI*vt.AXES[0]*vt.AXES[1]*vt.SHAPE;yi=(t,e,a)=>{let o=Math.min(Math.max((a-t)/(e-t),0),1);return o*o*(3-2*o)};Mx=(t,e)=>t<.3?yi(1,2.2,e):1,Md=370,gn=.23,U0=t=>Math.sqrt(no/t*(1+(t/Md)**2));va={u10:io,sea:null,wave:null,params:null};Ed(()=>Ti())});import*as nt from"./vendor/three-0.187.0/three.module.js";var kx,ss,kd,K0,Gt,lo=he(()=>{kx=1024,ss=`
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
`,kd=new nt.DataTexture(new Float32Array(4),1,1,nt.RGBAFormat,nt.FloatType);kd.needsUpdate=!0;K0=class{constructor(){this.uniform={value:kd},this.tables=[],this.texels=0,this.blocks=new Map,this.rt=null,this.width=0,this.height=0,this.layoutDirty=!0,this.staticDirty=!0}addTable(e){if(!(e instanceof Float32Array)||e.length%4)throw new Error("dataAtlas.addTable: RGBA Float32Array expected");let a=this.texels,o=e.length/4;return this.tables.push({data:e,base:a,texels:o}),this.texels+=o,this.layoutDirty=this.staticDirty=!0,a}block(e,a,o){let s=this.blocks.get(e);return s||(s={w:0,h:0,region:new nt.Vector4},this.blocks.set(e,s)),(s.w!==a||s.h!==o)&&(s.w=a,s.h=o,this.layoutDirty=!0),s.region}_layout(e){let a=Math.ceil(this.texels/e),o=0,s=0;for(let r of this.blocks.values())o+r.w>e&&(a+=s,o=0,s=0),r.region.set(o,a,r.w,r.h),o+=r.w,s=Math.max(s,r.h);return Math.max(1,a+s)}update(e){if(this.layoutDirty){let a=kx;for(let s of this.blocks.values())for(;a<s.w;)a*=2;a=Math.max(a,this.width);let o=this._layout(a);if(this.layoutDirty=!1,o>this.height||a!==this.width){let s=this.width===a?this.rt:null,r=this.height;s||this.rt?.dispose(),this.width=a,this.height=o+64,this.rt=new nt.WebGLRenderTarget(a,this.height,{type:nt.FloatType,format:nt.RGBAFormat,depthBuffer:!1,generateMipmaps:!1,minFilter:nt.NearestFilter,magFilter:nt.NearestFilter,wrapS:nt.ClampToEdgeWrapping,wrapT:nt.ClampToEdgeWrapping}),this.rt.texture.name="data-atlas",e.initRenderTarget(this.rt),s?(e.copyTextureToTexture(s.texture,this.rt.texture,new nt.Box2(new nt.Vector2(0,0),new nt.Vector2(a,r)),new nt.Vector2(0,0)),s.dispose()):this.staticDirty=!0,this.uniform.value=this.rt.texture}}if(this.staticDirty&&this.rt){let a=this.width,o=Math.ceil(this.texels/a);if(o){let s=new Float32Array(a*o*4);for(let n of this.tables)s.set(n.data,n.base*4);let r=new nt.DataTexture(s,a,o,nt.RGBAFormat,nt.FloatType);e.copyTextureToTexture(r,this.rt.texture,null,new nt.Vector2(0,0))}this.staticDirty=!1}}copy(e,a,o){this.update(e),e.copyTextureToTexture(a,this.rt.texture,new nt.Box2(new nt.Vector2(0,0),new nt.Vector2(o.z,o.w)),new nt.Vector2(o.x,o.y))}draw(e,a,o,s){this.update(e);let r=e.getRenderTarget();this.rt.viewport.set(s.x,s.y,s.z,s.w),this.rt.scissor.set(s.x,s.y,s.z,s.w),this.rt.scissorTest=!0,e.setRenderTarget(this.rt),e.render(a,o),e.setRenderTarget(r)}},Gt=new K0});import*as it from"./vendor/three-0.187.0/three.module.js";function Lx(t,e,a){let o=rs(-2.5,-1.2,a);return o<=0?0:o*.8*(.65*La(e/2.6,t/5,71.3)+.35*La(e/.9,t/1.7,77.9)-.5)}function Hx(t,e){let o=t*t/vr*e,s=o*Math.pow(1-Math.exp(-Math.pow(o,1.25)),-.4)/e;for(let r=0;r<3;r++){let n=Math.tanh(s*e),i=vr*s*n-t*t,l=vr*n+vr*s*e*(1-n*n);s-=i/l}return s}function X0(t,e=-1/0){let a=new Float32Array(4*Jo);return a.set([0,0,t,1/t]),{n:1,data:a,v:0,lo:e}}function gr(){return yn||(yn=new Sn),yn}var vr,Fx,Dx,Et,zx,Px,Nx,Wx,Ox,Gx,co,Ld,rs,Fd,Bx,Ix,yn,Sn,xr=he(()=>{Rt();Lt();as();os();fr();ui();ti();Jt();lo();vr=Se.G,Fx={wsw:65,wnw:110},Dx={period:13,dirDeg:Fx.wnw,cell:3,bounds:[-1500,-2400,300,1300],far:{cell:50,bounds:[-5e3,-16e3,6e3,16e3]},shoreStep:1,levels:[-2.4,.2,25],sampleStep:5,iterations:2,transportIterations:2};Et=20,zx=.5,Px=1,Nx=7,Wx=17,Ox=8*3600,Gx=.15/3600,co=(t,e,a)=>t<e?e:t>a?a:t,Ld=t=>{let e=new Uint16Array(t.length);for(let a=0;a<t.length;a++)e[a]=it.DataUtils.toHalfFloat(t[a]);return e},rs=(t,e,a)=>{let o=co((a-t)/(e-t),0,1);return o*o*(3-2*o)},Fd=100,Bx=.5,Ix=.25;yn=null;Sn=class t{constructor(e={}){let a=performance.now(),o={...Dx,...e};this.period=o.period;let s=rd();this.sea={duration:s.duration,count:s.count,bins:s.bins,bin:s.bin,width:s.width,table:s.table,energy:1,clock:X0(1)},this.epoch=o.epoch??ka.getTime(),this.tideMode="real",this.tideOffset=0,this.dirDeg=o.dirDeg,this.omega=2*Math.PI/o.period;let r=o.dirDeg*Math.PI/180;this.dir={x:Math.sin(r),z:-Math.cos(r)},this.c0=vr/this.omega,this.cg0=this.c0/2,this.cell=o.cell;let[n,i,l,c]=o.bounds;this.x0=n,this.z0=i,this.nx=Math.floor((l-n)/o.cell)+1,this.nz=Math.floor((c-i)/o.cell)+1,this.x1=n+(this.nx-1)*o.cell,this.z1=i+(this.nz-1)*o.cell;let h=1e-6;this.inflow={west:this.dir.x>h,east:this.dir.x<-h,north:this.dir.z>h,south:this.dir.z<-h},this.outflowZ=this.dir.z<-h?this.z0:this.dir.z>h?this.z1:null,this._solve(o);let u=performance.now();this._buildFar(o.far);let d=performance.now();this._buildShore(o),this._buildBeach(),this._buildShoreLevels(o.levels),this.timings={solve:u-a,far:d-u,shoreAndBeach:performance.now()-d},this.sea.clock.lo=this._seaWindow().lo,this.buildMs=performance.now()-a,yn||(yn=this)}_solve(e){let{nx:a,nz:o,cell:s,x0:r,z0:n,x1:i,z1:l,inflow:c}=this,h=a*o,u=new Float32Array(h),d=new Float32Array(h),f=new Float32Array(h),p=new Float32Array(h),m=new Uint8Array(h),v=new Float64Array(h).fill(1/0),x=this.dir,g=this.c0,w=this.cg0,y=this.omega,b=512,S=.05,M=200,A=new Float32Array(b),T=new Float32Array(b);for(let I=0;I<b;I++){let ve=S*Math.pow(M/S,I/(b-1)),de=Hx(y,ve),be=y/de,Ce=2*de*ve,D=.5*(1+(Ce>50?0:Ce/Math.sinh(Ce)));A[I]=be,T[I]=D*be}let C=Math.log(M/S),B=(I,ve)=>{let de=co(Math.log(Math.max(ve,S)/S)/C*(b-1),0,b-1.001),be=Math.floor(de),Ce=de-be;return I[be]+(I[be+1]-I[be])*Ce};this.ks6=Math.sqrt(w/B(T,6));let H={},$=.15;for(let I=0;I<o;I++){let ve=n+I*s,de=Ft.at(ve);for(let be=0;be<a;be++){let Ce=r+be*s,D=I*a+be;if(Ce-de>70){u[D]=10;continue}Nt(Ce,ve,H);let J=H.y;u[D]=J;let ie;if(J<-$)ie=-J;else if(J<=.2&&H.rock<.5)ie=$;else if(H.zone==="beach"&&H.rock<.3&&H.headland<.3&&J<3.5)ie=$;else continue;let te=B(A,ie)*Math.sqrt(1+.7*Math.exp(-ie/1.5)),le=B(T,ie),Re=Math.min(c.west?Ce-r:1/0,c.east?i-Ce:1/0,c.north?ve-n:1/0,c.south?l-ve:1/0),ke=rs(0,400,Re);te=g+(te-g)*ke,le=w+(le-w)*ke,d[D]=1/te,f[D]=le,p[D]=ie}}for(let I=0;I<o;I++)for(let ve=0;ve<a;ve++){if(!(c.west&&ve===0||c.east&&ve===a-1||c.north&&I===0||c.south&&I===o-1))continue;let de=I*a+ve;if(d[de]===0)continue;let be=r+ve*s,Ce=n+I*s;v[de]=(be*x.x+Ce*x.z)/g,m[de]=1}let U=[[1,1],[-1,1],[1,-1],[-1,-1]];for(let I=0;I<e.iterations;I++)for(let[ve,de]of U){let be=de>0?0:o-1,Ce=de>0?o:-1,D=ve>0?0:a-1,J=ve>0?a:-1;for(let ie=be;ie!==Ce;ie+=de){let te=ie*a;for(let le=D;le!==J;le+=ve){let Re=te+le,ke=d[Re];if(ke===0||m[Re])continue;let Te=Math.min(le>0?v[Re-1]:1/0,le<a-1?v[Re+1]:1/0),qe=Math.min(ie>0?v[Re-a]:1/0,ie<o-1?v[Re+a]:1/0),ze=ke*s,Ye,Qe=Te-qe;Qe>=ze||Qe<=-ze?Ye=Math.min(Te,qe)+ze:Ye=.5*(Te+qe+Math.sqrt(2*ze*ze-Qe*Qe)),Ye<v[Re]&&(v[Re]=Ye)}}}let P=new Float32Array(h),X=new Float32Array(h),V=I=>d[I]!==0&&v[I]<1/0;for(let I=0;I<o;I++)for(let ve=0;ve<a;ve++){let de=I*a+ve;if(!V(de))continue;let be=ve>0&&V(de-1),Ce=ve<a-1&&V(de+1),D=I>0&&V(de-a),J=I<o-1&&V(de+a);P[de]=be&&Ce?(v[de+1]-v[de-1])/(2*s):Ce?(v[de+1]-v[de])/s:be?(v[de]-v[de-1])/s:x.x/g,X[de]=D&&J?(v[de+a]-v[de-a])/(2*s):J?(v[de+a]-v[de])/s:D?(v[de]-v[de-a])/s:x.z/g}let q=Se.LEVELS.length,j=new Float32Array(h),Q=new Float32Array(h),se=new Float32Array(h*q),W=new Float32Array(h*q),F=new Float32Array(h),L=new Float32Array(h),G=-x.z,R=x.x;for(let I=0;I<h;I++){if(!V(I))continue;let ve=Math.hypot(P[I],X[I])||1;if(F[I]=f[I]*P[I]/ve,L[I]=f[I]*X[I]/ve,m[I]){let de=I%a,be=(I-de)/a;j[I]=1;for(let Ce=0;Ce<q;Ce++)se[I*q+Ce]=1;Q[I]=(r+de*s)*G+(n+be*s)*R}}let z=9,_=new Int32Array(4),E=new Float64Array(4),k=new Float64Array(q),O=new Float64Array(q),K=Se.DISS_K*s,ee=Se.GAMMA_B,N=Se.GAMMA_S,Y=Float64Array.from(Se.LEVELS,I=>1/(I*I)),ne=new Int32Array(h*4).fill(-1),me=new Float32Array(h*2);for(let I=0;I<h;I++){if(!V(I)||m[I]||!f[I])continue;let ve=I%a,de=(I-ve)/a,be=F[I]/f[I],Ce=L[I]/f[I];if(!be&&!Ce)continue;let D=Math.min(Math.sqrt(vr*N*p[I])/f[I],1);for(let J=0;J<2;J++){let ie=J?-1:1,te=be-ie*D*Ce,le=Ce+ie*D*be,Re,ke,Te;if(Math.abs(te)>=Math.abs(le)){let Ye=ve-Math.sign(te),Qe=-le/Math.abs(te),bt=de+Math.sign(Qe);if(Ye<0||Ye>=a)continue;Re=de*a+Ye,ke=bt>=0&&bt<o?bt*a+Ye:-1,Te=Math.abs(Qe)}else{let Ye=de-Math.sign(le),Qe=-te/Math.abs(le),bt=ve+Math.sign(Qe);if(Ye<0||Ye>=o)continue;Re=Ye*a+ve,ke=bt>=0&&bt<a?Ye*a+bt:-1,Te=Math.abs(Qe)}let qe=V(Re),ze=ke>=0&&V(ke);!qe&&!ze||(ze?qe||(Re=ke,Te=1):(ke=Re,Te=0),ne[I*4+J*2]=Re,ne[I*4+J*2+1]=ke,me[I*2+J]=Te)}}let xe=new Uint8Array(h);for(let I=0;I<e.transportIterations;I++)for(let[ve,de]of U){let be=de>0?0:o-1,Ce=de>0?o:-1,D=ve>0?0:a-1,J=ve>0?a:-1;for(let ie=be;ie!==Ce;ie+=de)for(let te=D;te!==J;te+=ve){let le=ie*a+te;if(m[le]||d[le]===0)continue;let Re=0,ke=0,Te=0;for(let at=0;at<4;at++){let ut,St,jt;if(at===0){if(te===0){Re+=Math.max(0,-F[le]);continue}ut=le-1,St=-1,jt=0}else if(at===1){if(te===a-1){Re+=Math.max(0,F[le]);continue}ut=le+1,St=1,jt=0}else if(at===2){if(ie===0){Re+=Math.max(0,-L[le]);continue}ut=le-a,St=-1,jt=1}else{if(ie===o-1){Re+=Math.max(0,L[le]);continue}ut=le+a,St=1,jt=1}let kt=jt===0?F[le]:L[le];if(d[ut]===0){let ot=St*kt;ot>0&&(Re+=ot);continue}let ia=St*.5*(kt+(jt===0?F[ut]:L[ut]));ia>0?Re+=ia:(_[Te]=ut,E[Te]=-ia,Te++,ke+=-ia)}let qe=le*q;if(ke<=0){j[le]=0,se.fill(0,qe,qe+q);continue}let ze=0,Ye=0;k.fill(0),O.fill(0);for(let at=0;at<Te;at++){let ut=_[at],St=E[at],jt=ut*q;ze+=j[ut]*St,Ye+=Q[ut]*St;for(let kt=0;kt<q;kt++)k[kt]+=se[jt+kt]*St,O[kt]+=W[jt+kt]*St}Q[le]=Ye/ke;let Qe=Re>1e-9?1/Re:0;j[le]=Qe?Math.min(z,ze*Qe):z;let bt=p[le],Ut=Math.exp(-K/bt),Ia=1/ke,vo=(ee*bt)**2,so=(N*bt)**2,ye=le*4,ft=le*2,yt=ne[ye],Aa=ne[ye+1],fa=ne[ye+2],bs=ne[ye+3],ys=yt>=0&&xe[yt]|xe[Aa]||fa>=0&&xe[fa]|xe[bs],Ss=me[ft],go=me[ft+1],Ua=0;for(let at=0;at<q;at++){let ut=Qe?Math.min(z,k[at]*Qe):z,St=O[at]*Ia;if(ys){let kt=yt>=0?W[yt*q+at]+(W[Aa*q+at]-W[yt*q+at])*Ss:0,ia=fa>=0?W[fa*q+at]+(W[bs*q+at]-W[fa*q+at])*go:0,ot=Math.max(kt,ia);ot>.5&&ot>St&&(St=ot)}let jt=vo*Y[at];if(ut>jt&&(ut=jt,St=1),St>.5){let kt=so*Y[at];ut>kt?ut=kt+(ut-kt)*Ut:St=0}se[qe+at]=ut,W[qe+at]=St,St>0&&(Ua=1)}xe[le]=Ua}}let fe=(I,ve,de)=>{let be=I;for(let Ce=0;Ce<de;Ce++){let D=new Float32Array(be.length);for(let J=0;J<o;J++)for(let ie=0;ie<a;ie++){let te=J*a+ie;if(V(te))for(let le=0;le<ve;le++){let Re=0,ke=0;for(let Te=-1;Te<=1;Te++)for(let qe=-1;qe<=1;qe++){let ze=ie+qe,Ye=J+Te;if(ze<0||Ye<0||ze>=a||Ye>=o)continue;let Qe=Ye*a+ze;if(!V(Qe))continue;let bt=(qe===0?2:1)*(Te===0?2:1);Re+=be[Qe*ve+le]*bt,ke+=bt}D[te*ve+le]=Re/ke}}be=D}return be};for(let I=0;I<h;I++)j[I]=Math.sqrt(j[I]);for(let I=0;I<se.length;I++)se[I]=Math.sqrt(se[I]);let Z=fe(j,1,2),ae=fe(se,q,1),ue=fe(W,q,1),Le=new Float32Array(h),ce=new Uint8Array(h);for(let I=0;I<h;I++)V(I)&&(Le[I]=v[I],ce[I]=1);let ge=6+2*q,pe=[[-1,0],[1,0],[0,-1],[0,1]],_e=new Float64Array(ge*4096);for(let I=0;I<4;I++){let ve=0;for(let de=0;de<o;de++)for(let be=0;be<a;be++){let Ce=de*a+be;if(ce[Ce])continue;let D=0;for(let[ie,te]of pe){let le=be+ie,Re=de+te;le>=0&&Re>=0&&le<a&&Re<o&&ce[Re*a+le]&&D++}if(!D)continue;if((ve+1)*ge>_e.length){let ie=new Float64Array(_e.length*2);ie.set(_e),_e=ie}let J=ve++*ge;_e.fill(0,J,J+ge),_e[J]=Ce;for(let[ie,te]of pe){let le=be+ie,Re=de+te;if(le<0||Re<0||le>=a||Re>=o)continue;let ke=Re*a+le;if(ce[ke]){_e[J+1]+=(Le[ke]-(P[ke]*ie+X[ke]*te)*s)/D,_e[J+2]+=P[ke]/D,_e[J+3]+=X[ke]/D,_e[J+4]+=Z[ke]/D,_e[J+5]+=Q[ke]/D;for(let Te=0;Te<q;Te++)_e[J+6+Te]+=ae[ke*q+Te]/D,_e[J+6+q+Te]+=ue[ke*q+Te]/D}}}for(let de=0;de<ve;de++){let be=de*ge,Ce=_e[be];Le[Ce]=_e[be+1],P[Ce]=_e[be+2],X[Ce]=_e[be+3],Z[Ce]=_e[be+4],Q[Ce]=_e[be+5];for(let D=0;D<q;D++)ae[Ce*q+D]=_e[be+6+D],ue[Ce*q+D]=_e[be+6+q+D];ce[Ce]=1}}for(let I=0;I<o;I++)for(let ve=0;ve<a;ve++){let de=I*a+ve;if(ce[de])continue;let be=r+ve*s,Ce=n+I*s;Le[de]=(be*x.x+Ce*x.z)/g,P[de]=x.x/g,X[de]=x.z/g,Z[de]=0,Q[de]=be*G+Ce*R}let Oe=new Float32Array(h);for(let I=0;I<o;I++){let ve=n+I*s,de=Ft.at(ve);for(let be=0;be<a;be++){let Ce=I*a+be;V(Ce)&&(Oe[Ce]=co(Math.max(-u[Ce],0)/Math.max(de-(r+be*s),2),0,.3))}}let Je=new Float32Array(h*4),Xe=new Float32Array(h*4),dt=new Float32Array(h*q),rt=new Float32Array(h*q);for(let I=0;I<h;I++){Je[I*4]=Le[I],Je[I*4+1]=P[I],Je[I*4+2]=X[I],Je[I*4+3]=u[I],Xe[I*4]=Z[I],Xe[I*4+1]=Q[I],Xe[I*4+2]=Oe[I];for(let ve=0;ve<q;ve++){let de=(ve<4?I*4:(h+I)*4)+(ve&3);dt[de]=ae[I*q+ve],rt[de]=ue[I*q+ve]}}this.dataA=Je,this.dataB=Xe;for(let I=0;I<dt.length;I++)dt[I]=it.DataUtils.fromHalfFloat(it.DataUtils.toHalfFloat(dt[I])),rt[I]=it.DataUtils.fromHalfFloat(it.DataUtils.toHalfFloat(rt[I]));this.dataC=dt,this.dataD=rt}_buildFar(e){let[a,o,s,r]=e.bounds,n=e.cell,i=Math.floor((s-a)/n)+1,l=Math.floor((r-o)/n)+1,c=new Float32Array(i*l*4),h={};for(let u=0;u<l;u++){let d=o+u*n,f=Ft.at(d);for(let p=0;p<i;p++){let m=a+p*n,v;m-f>200?v=50:v=Nt(m,d,h).y,c[(u*i+p)*4]=v}}this.far={x0:a,z0:o,cell:n,nx:i,nz:l,data:c}}sample(e,a,o={}){let{x0:s,z0:r,x1:n,z1:i,dir:l,c0:c}=this;if(o.KL||(o.KL=new Float64Array(8),o.BL=new Float64Array(8)),e>=s&&e<=n&&a>=r&&a<=i){this._bilin(e,a,o);let u=this.beach?this.beachGround(e,a):null;return u!==null&&(o.g+=(u-o.g)*this._beachW),o.T+=Lx(e,a,o.g),o}let h=this.groundFar(e,a);return this._outflowEdge(e,a,o)?(o.g=h,o):(o.g=h,o.T=(e*l.x+a*l.z)/c,o.gx=l.x/c,o.gz=l.z/c,o.K=1,o.Q=e*-l.z+a*l.x,o.S=0,o.KL.fill(1),o.BL.fill(0),o)}_outflowEdge(e,a,o){let{x0:s,x1:r,z0:n,nz:i,cell:l,dir:c,c0:h,outflowZ:u}=this;if(u===null)return!1;let d=(a-u)/c.z;if(!(d>0))return!1;let f=e-c.x*d;return f<s||f>r?!1:(this._bilin(f,u===n?n:n+(i-1.001)*l,o),o.T+=d/h,!0)}_bilin(e,a,o){let{x0:s,z0:r,cell:n,nx:i,nz:l}=this;o.KL||(o.KL=new Float64Array(8),o.BL=new Float64Array(8));let c=co((e-s)/n,0,i-1.0001),h=co((a-r)/n,0,l-1.0001),u=Math.floor(c),d=Math.floor(h),f=c-u,p=h-d,m=(d*i+u)*4,v=m+4,x=m+i*4,g=x+4,w=(1-f)*(1-p),y=f*(1-p),b=(1-f)*p,S=f*p,M=(B,H)=>B[m+H]*w+B[v+H]*y+B[x+H]*b+B[g+H]*S,A=this.dataA,T=this.dataB;o.T=M(A,0),o.gx=M(A,1),o.gz=M(A,2),o.g=M(A,3),o.K=M(T,0),o.Q=M(T,1),o.S=M(T,2);let C=i*l*4;for(let B=0;B<4;B++)o.KL[B]=M(this.dataC,B),o.BL[B]=M(this.dataD,B),o.KL[B+4]=M(this.dataC,C+B),o.BL[B+4]=M(this.dataD,C+B);return o}groundFar(e,a){let o=this.far,s=(e-o.x0)/o.cell,r=(a-o.z0)/o.cell;if(s<0||r<0||s>o.nx-1||r>o.nz-1)return-60;let n=Math.min(Math.floor(s),o.nx-2),i=Math.min(Math.floor(r),o.nz-2),l=s-n,c=r-i,h=o.data,u=o.nx,d=h[(i*u+n)*4],f=h[(i*u+n+1)*4],p=h[((i+1)*u+n)*4],m=h[((i+1)*u+n+1)*4];return(d*(1-l)+f*l)*(1-c)+(p*(1-l)+m*l)*c}_buildShore(e){let[a,o]=ko,s=a-20,r=o+20,n={},i=[],l=new Float32Array(Et*131072),c=0;for(let d=s;d<=r+1e-6;d+=e.sampleStep){let f=Ft.at(d);this.sample(f,d,n);let p=n.T,m=n.Q,v=c,x=f,g=d,w=null;for(let y=0;y<1500;y++){this.sample(x,g,n);let b=-n.g;if((c+1)*Et>l.length){let T=new Float32Array(l.length*2);T.set(l),l=T}let S=c++*Et;l[S]=x,l[S+1]=g,l[S+2]=b,l[S+3]=n.T;for(let T=0;T<8;T++)l[S+4+T]=n.KL[T],l[S+12+T]=n.BL[T];if(w===null&&b>=6&&(w=n.K/this.ks6),b>Wx&&y>40)break;let M=Math.hypot(n.gx,n.gz)||1,A=b>Nx?Px:zx;x-=n.gx/M*A,g-=n.gz/M*A}i.push({s:d,xs:f,Tshore:p,Q:m,Kr:Math.min(w??1,1.3),o:v,n:c-v})}this.profiles={s0:s,ds:e.sampleStep,rows:i,pk:l.slice(0,c*Et)};let h=Math.floor((r-s)/e.shoreStep)+1,u=new Float32Array(h*4);for(let d=0;d<h;d++){let f=s+d*e.shoreStep,p=Ft.at(f);this.sample(p,f,n);let m=co((f-s)/e.sampleStep,0,i.length-1.0001),v=Math.floor(m),x=m-v;u[d*4]=n.T,u[d*4+1]=n.Q,u[d*4+2]=i[v].Kr*(1-x)+i[v+1].Kr*x,u[d*4+3]=p}this.shoreTable={s0:s,ds:e.shoreStep,n:h,data:u},this.shoreSamples=[];for(let d=a;d<=o+1e-6;d+=e.sampleStep){let f=this._row(d),p=this._breaks(f,Se.H0_MEAN,0,0,0),m=p[0]||{brk:{x:f.xs,z:d},tBreak:f.Tshore};this.shoreSamples.push({s:d,shore:{x:f.xs,z:d},brk:m.brk,Tshore:f.Tshore,Tbreak:m.tBreak,Kr:f.Kr,Q:f.Q,breaks:p})}}_buildBeach(){let e=this.shoreTable,a=-60,o=.25,s=Math.round((44-a)/o)+1,r=e.n,n=new Float32Array(s*r*4);for(let i=0;i<r;i++){let l=e.s0+i*e.ds,c=Ft.at(l),h=Ft.d(l),u=Math.sqrt(1+h*h);for(let d=0;d<s;d++)n[(i*s+d)*4]=Fe(c+(a+d*o)*u,l)}this.beach={n0:a,dn:o,nn:s,rows:r,data:n}}beachGround(e,a){let o=this.shoreTable,s=this.beach,r=(a-o.s0)/o.ds;if(r<0||r>s.rows-1)return null;let n=Ft.at(a),i=Ft.d(a),l=((e-n)/Math.sqrt(1+i*i)-s.n0)/s.dn;if(l<0||l>s.nn-1)return null;let c=Math.min(Math.floor(r),s.rows-2),h=Math.min(Math.floor(l),s.nn-2),u=r-c,d=l-h,f=s.data,p=s.nn;this._beachW=rs(0,12,l)*rs(0,12,p-1-l)*rs(0,2,r)*rs(0,2,s.rows-1-r);let m=f[(c*p+h)*4],v=f[(c*p+h+1)*4],x=f[((c+1)*p+h)*4],g=f[((c+1)*p+h+1)*4];return(m*(1-d)+v*d)*(1-u)+(x*(1-d)+g*d)*u}_buildShoreLevels([e,a,o]){let s=this.shoreTable,r=this.beach,n=new Float32Array(s.n*(1+o)*4);n.set(s.data);let i={},l=-220;for(let c=0;c<s.n;c++){let h=s.s0+c*s.ds,u=Ft.at(h),d=Ft.d(h),f=Math.sqrt(1+d*d),p=w=>{if(w>=r.n0){let y=Math.min((w-r.n0)/r.dn,r.nn-1.0001),b=Math.floor(y),S=y-b;return r.data[(c*r.nn+b)*4]*(1-S)+r.data[(c*r.nn+b+1)*4]*S}return this._bilin(u+w*f,h,i).g},m=o-1,v=(r.nn-1)*r.dn+r.n0,x=p(v),g=(w,y)=>{let b=u+y*f,S=((1+w)*s.n+c)*4;n[S]=this.sample(b,h,i).T,n[S+1]=b};for(;m>=0&&x<e+m*a;)g(m--,v);for(let w=v;m>=0&&w>l;){let y=w>r.n0?r.dn:1;w-=y;let b=p(w);for(;m>=0&&b<e+m*a;){let S=e+m*a;g(m--,w+y*((S-b)/Math.max(x-b,1e-6)))}x=b}for(;m>=0;)g(m--,l)}s.data=n,s.levels={z0:e,dz:a,count:o}}_row(e){let a=this.profiles;return a.rows[co(Math.round((e-a.s0)/a.ds),0,a.rows.length-1)]}shoreAt(e){let a=this.shoreTable,o=co((e-a.s0)/a.ds,0,a.n-1.0001),s=Math.floor(o),r=o-s,n=a.data,i=l=>n[s*4+l]*(1-r)+n[s*4+4+l]*r;return[i(0),i(1),i(2),i(3)]}shoreAtLevel(e,a){let o=this.shoreTable,s=o.levels,r=o.data,n=co((e-o.s0)/o.ds,0,o.n-1.001),i=co((a-s.z0)/s.dz,0,s.count-1.001),l=Math.floor(n),c=Math.floor(i)+1,h=n-l,u=i-Math.floor(i),d=(f,p)=>r[(f*o.n+l)*4+p]*(1-h)+r[(f*o.n+l+1)*4+p]*h;return[d(c,0)*(1-u)+d(c+1,0)*u,d(c,1)*(1-u)+d(c+1,1)*u]}_taper(e){let a=this.shoreTable,o=a.s0,s=a.s0+(a.n-1)*a.ds,r=(n,i,l)=>{let c=co((l-n)/(i-n),0,1);return c*c*(3-2*c)};return r(o,o+20,e)*(1-r(s-20,s,e))}_breaks(e,a,o,s,r){let n=this.profiles.pk,i=e.n,l=[],c=this._brkKL||(this._brkKL=new Float64Array(8)),h=this._brkBL||(this._brkBL=new Float64Array(8)),u=this.sea,d=es(u,o),f=cr(u,d),p=this._brkScratch&&this._brkScratch.B.length>=i?this._brkScratch:this._brkScratch={B:new Float64Array(i*2),H:new Float64Array(i*2),h:new Float64Array(i*2)};for(let g=i-1;g>=0;g--){let w=(e.o+g)*Et,y=-n[w+2],b=n[w+1],S=s+this._taper(b)*Math.sqrt(this.shoreAt(b)[2])*fd(s-y)*hn(0,1,r,u.energy,f);for(let A=0;A<8;A++)c[A]=n[w+4+A],h[A]=n[w+12+A];let M=N0(c,h,a,y,S,f);p.B[g]=M.beta,p.H[g]=M.H,p.h[g]=S-y}let m=g=>n[(e.o+g)*Et+3],v=!0,x=i-1;for(let g=i-1;g>=0;g--){let w=(e.o+g)*Et,y=Math.max(n[w+2],0)/Math.max(Math.hypot(n[w]-n[e.o*Et],n[w+1]-n[e.o*Et+1]),2),b=m(g)-gd(e.Q,o,p.h[g],bi(y,p.H[g],f));for(;x>0&&m(x-1)<=b;)x--;let S=p.B[x],M=p.H[x];if(x>0&&m(x)<b){let T=(b-m(x))/Math.max(m(x-1)-m(x),1e-9);S+=(p.B[x-1]-S)*T,M+=(p.H[x-1]-M)*T}let A=b-m(g);if(Math.abs(A)>=.01){let T=rs(0,Se.SECTION_HAND,Math.sign(-A)*(p.B[g]-S));S=p.B[g]+(S-p.B[g])*T,M=p.H[g]+(M-p.H[g])*T}else S=p.B[g],M=p.H[g];if(v&&S>.5&&p.h[g]>.05){let T=(e.o+g)*Et,C=(e.o+x)*Et,B=Math.max(n[C+2],0)/Math.max(Math.hypot(n[C]-n[e.o*Et],n[C+1]-n[e.o*Et+1]),2);l.push({tBreak:n[T+3]+d,brk:{x:n[T],z:n[T+1]},Hb:M,depth:p.h[g],P:bi(B,M,f),from:{x:n[C],z:n[C+1],depth:p.h[x]}}),v=!1}else!v&&S<.3&&(v=!0)}return l}setClock(e,a=0){this.epoch=(typeof e=="number"?e:e.getTime())-1e3*a}setSwell(e,{immediate:a=!1}={}){let o=Math.max(Number(e)||wo,.1);this.sea.energy=o/wo,this._seaTarget=sd(o)/Ea.TP,(a||this._seaTick===void 0&&!this.deserialized)&&this._setSeaClock(X0(this._seaTarget,this.sea.clock.lo))}get swell(){return wo*(this.sea.energy??1)}get seaPeriod(){return Ea.TP*(this._seaTarget??1)}periodAt(e){return Ea.TP*cr(this.sea,e)}tickSea(e){let a=this._seaTick,o=Math.fround(this._seaTarget??1);this._seaTick=e;let s=this.sea.clock,r=s.data,n=this._seaWindow();if(a!==void 0&&e<a-1){(s.n>1||r[2]!==o)&&this._setSeaClock(X0(o,s.lo));return}let i=!1;for(;s.n>1&&r[4]<e-n.hi-Fd;)r.copyWithin(0,4,4*s.n),s.n--,i=!0;let l=4*(s.n-1),c=e-n.lo;if(r[l+2]!==o){if(s.n>1&&r[l]>c+Ix)r[l-2]===o?s.n--:(r[l+2]=o,r[l+3]=Math.fround(1/o)),i=!0;else if(s.n<Jo){let h=Math.fround(Math.max(c+Bx,s.n>1?r[l]+n.spacing:-1/0)),u=Math.fround(Zo(this.sea,h));r.set([h,u,o,Math.fround(1/o)],4*s.n),s.n++,i=!0}}i&&s.v++}_seaWindow(){if(this._seaWin)return this._seaWin;let e=1/0,a=-1/0;for(let o=0;o<this.dataA.length;o+=4){let s=this.dataA[o];s<e&&(e=s),s>a&&(a=s)}return this._seaWin={lo:e,hi:a,spacing:(a-e+Fd)/(Jo-2)}}getSeaClock(){let e=this.sea.clock;return{n:e.n,data:e.data.slice(),v:e.v,lo:e.lo}}setSeaClock(e){this._setSeaClock(e)}_setSeaClock(e){let a=this.sea.clock;a.data.set(e.data),a.n=e.n,a.lo=e.lo??a.lo,a.v=Math.max(a.v,e.v??0)+1}setTide(e=this.tideMode,a=this.tideOffset){this.tideMode=e==="fixed"?"fixed":"real",this.tideOffset=Number(a)||0}tide(e){return(this.tideMode==="fixed"?0:Cs(this.epoch+1e3*e))+this.tideOffset}seepLevel(e){let a=-1/0;for(let o=0;o<=Ox;o+=600)a=Math.max(a,this.tide(e-o)-Gx*o);return a}levelAt(e,a){let[o,,s]=this.shoreAt(e);return hn(this.tide(a),s,dd(this.sea,a-o)[0],this.sea.energy,cr(this.sea,a-o))}_since(e,a){return a-this.shoreAtLevel(e,this.levelAt(e,a))[0]}_arrival(e,a){let o=es(this.sea,a),s=this.shoreAt(e)[0]+o;for(let r=0;r<4;r++)s=this.shoreAtLevel(e,this.levelAt(e,s))[0]+o;return s}_swash(e,a,o){let[,s,r]=this.shoreAt(e);return pd(this.sea,s,r,this.tide(o),a)}crestInfo(e,a){let o=this._arrival(e,a),s=this._swash(e,a,o),r=this._row(e),n=r.s===e?s.H0:pi(this.sea,this.shoreAt(r.s)[1],a),i=r.s===e?o:this._arrival(r.s,a),l=this._breaks(r,n,a,this.tide(i),cn(this.sea,a)[3]),c=l[0]||{tBreak:o,brk:{x:this.shoreAtLevel(e,s.B0)[1],z:e},Hb:0,depth:0};return{s:e,m:a,H0:s.H0,Hb:c.Hb,breakDepth:c.depth,brk:c.brk,tBreak:c.tBreak,tShore:o,level:s.B0,runup:vi(s),backwash:s.B0+s.lo,swashUp:s.tUp,swashDur:s.dur,breaks:l,strandedFoam:O0(e,a,s.H0,this.sea.energy??1,this.beachFoamSupply(),Do().persist)}}crestOnRay(e,a,o,s={}){let r=this._row(e),n=this.profiles.pk,i=S=>n[(r.o+S)*Et+3],l=o-es(this.sea,a),c=0,h=r.n-1;if(r.n<2||l>i(0)||l<i(h))return null;for(;h-c>1;){let S=c+h>>1;i(S)>=l?c=S:h=S}let u=(r.o+c)*Et,d=(r.o+h)*Et,f=n[u+3]-n[d+3],p=f>0?(n[u+3]-l)/f:0;s.x=n[u]+(n[d]-n[u])*p,s.z=n[u+1]+(n[d+1]-n[u+1])*p;let m=Math.max(c-2,0),v=Math.min(h+2,r.n-1),x=(r.o+m)*Et,g=(r.o+v)*Et,w=n[x]-n[g],y=n[x+1]-n[g+1],b=Math.hypot(w,y)||1;return s.kx=w/b,s.kz=y/b,s.c=b/Math.max(n[x+3]-n[g+3],.001),s}crestAmplitude(e,a){let o=this._breaks(this._row(e),pi(this.sea,this.shoreAt(e)[1],a),a,this.tide(this._arrival(e,a)),cn(this.sea,a)[3]);return o.length?o[0].Hb:0}runup(e,a){return vi(this._swash(e,a,this._arrival(e,a)))}crestTime(e){return es(this.sea,e)}crestCountAt(e,a){return hd(this.sea,e,a)}crestIndexAt(e,a){return Math.floor(ts(this.sea,this._since(e,a)))}swashEdgeAt(e,a){let o=this._since(e,a),s=Math.floor(ts(this.sea,o)),r=this._swash(e,s,a),n=this._swash(e,s-1,a),i=mi(r,o-es(this.sea,s)),l=o-es(this.sea,s-1);return l<n.dur?Math.max(i,mi(n,l)):i}foamPopRate(e,a){let o=this._since(e,a),s=Math.floor(ts(this.sea,o)),r=-1/0,n=0,i=this.sea.energy??1,l=this.beachFoamSupply(),c=Do().persist;for(let h=0;h<xi;h++){let u=s-h,d=o-es(this.sea,u),f=this._swash(e,u,a);if(h>=gi&&(c<=1||d-f.tUp>wi*c))break;let p=vi(f),m=mi(f,d),v=O0(e,u,f.H0,i,l,c),x=Math.max(p-2*v.bandWidth,r),g=Math.max(p-.5*v.bandWidth,.5*(x+p));if(h<2&&d<f.dur&&g<m){r=Math.max(r,m);continue}if(v.amount>0&&p>x){let w=(d-vd(f,g))/v.lifetime;if(w>0&&w<1){let y=(p-x+.03)/Se.BEACH_SLOPE,b=720*.6*v.amount*y;n+=b*6*w*(1-w)/v.lifetime}}r=Math.max(r,d<f.tUp?m:p)}return n}carriedFoam(){let e=this.sea.energy??1,a=this._seaTarget??1,o=bo(),s=Do();if(e!==this._supE||a!==this._supS||o!==this._supU||s!==this._supW){if(!this._carryRef){let i={yield:st.YIELD,life:st.LIFE,whitecapLife:1,whitecapCover:()=>1};this._carryRef=this._breakFoamCarry(1,1,i),this._supRef=this._carryRef[0]+this._windFoamFlux(io,i)}let r=this._breakFoamCarry(e,a,s),n=this._windFoamFlux(o,s);for(let i=0;i<r.length;i++)r[i]+=n;this._carry=r,this._supply=r[0]/this._supRef,this._supE=e,this._supS=a,this._supU=o,this._supW=s}return this._carry}beachFoamSupply(){return this.carriedFoam(),this._supply}_breakFoamCarry(e,a,o){let s=this.profiles.pk,r=this.profiles.rows,n=$a,i=new Float64Array(8),l=new Float64Array(8),c=new Float32Array(n),h=0;for(let d=0;d<r.length;d+=2,h++){let f=r[d],p=f.o*Et,m=s[p+3],v=0,x=n-1,g=1/0,w=0;for(let y=f.n-1;y>=0;y--){let b=(f.o+y)*Et,S=s[b+2],M=m-s[b+3];if(y<f.n-1&&(v*=Math.exp(-(s[b+3]-s[b+Et+3])/o.life)),S>.02&&y>0){for(let C=0;C<8;C++)i[C]=s[b+4+C],l[C]=s[b+12+C];let A=Math.hypot(s[b]-s[b-Et],s[b+1]-s[b-Et+1]),T=S/Math.max(Math.hypot(s[b]-s[p],s[b+1]-s[p+1]),2);for(let C of z0){let B=N0(i,l,Se.H0_MEAN*e*C,-S,0,a),H=rs(.3,.7,B.beta);H>0&&(v+=H*id(B.H,S,bi(T,B.H,a)).V*A/z0.length)}}for(;x>=0&&P0[x]>=M;){let A=P0[x];c[x]+=g===1/0||g===M?v:w+(v-w)*(g-A)/(g-M),x--}g=M,w=v}for(;x>=0;x--)c[x]+=v}let u=o.yield/(h*Se.TP*a);for(let d=0;d<n;d++)c[d]*=u;return c}_windFoamFlux(e,a){let o=Math.min(j0(e)*a.whitecapCover(e),vt.MEAN_AREA),s=vt.GROW,r=vt.SHAPE/(s/2+(1-s)*(1-s)/2);return o/r*ld(r)*vt.SHAPE/(vt.LIFE*a.whitecapLife)*a.yield*a.life*vt.DRIFT*e}shoreTime(e){return this.shoreAt(e)[0]}serialize(){let e=this.profiles,a=this.shoreTable,o=e.pk.slice(),s=a.data.slice(),r=this.sea.table.slice(),n={v:3,period:this.period,dirDeg:this.dirDeg,omega:this.omega,dir:{...this.dir},c0:this.c0,cg0:this.cg0,profiles:{s0:e.s0,ds:e.ds,rows:e.rows,pk:o},shoreTable:{s0:a.s0,ds:a.ds,n:a.n,levels:{...a.levels},data:s},sea:{...this.sea,table:r,clock:this.getSeaClock()},seaTarget:this._seaTarget,epoch:this.epoch,tideMode:this.tideMode,tideOffset:this.tideOffset,shoreSamples:this.shoreSamples,timings:this.timings,buildMs:this.buildMs};return{data:n,transfer:[o.buffer,s.buffer,r.buffer,n.sea.clock.data.buffer]}}static deserialize(e){if(!e||e.v!==3)throw new Error("WaveField.deserialize: unknown format");let a=Object.create(t.prototype);return Object.assign(a,e),a._seaTarget=e.seaTarget,delete a.v,delete a.seaTarget,a.deserialized=!0,a}gpu(){if(this._gpu)return this._gpu;let e=(n,i,l,c)=>{let h=new n[0].constructor(n.reduce((d,f)=>d+f.length,0));n.forEach((d,f)=>h.set(d,f*d.length));let u=new it.DataArrayTexture(h,i,l,n.length);return u.format=it.RGBAFormat,u.type=c,u.minFilter=u.magFilter=it.NearestFilter,u.wrapS=u.wrapT=it.ClampToEdgeWrapping,u.generateMipmaps=!1,u.needsUpdate=!0,u},a=this.far,o=this.shoreTable,s=[[a.data,a.nx],[o.data,o.n],[this.sea.table,this.sea.width],[this.beach.data,this.beach.nn]],r=s.map(([n])=>Gt.addTable(n));return this._gpu={uniforms:{uWaveField:{value:e([this.dataA,this.dataB],this.nx,this.nz,it.FloatType)},uWaveLevels:{value:e([Ld(this.dataC),Ld(this.dataD)],this.nx,2*this.nz,it.HalfFloatType)},uWaveTableBase:{value:new it.Vector4(...r)},uWaveTableWidth:{value:new it.Vector4(...s.map(([,n])=>n))},uDataAtlas:Gt.uniform},shoreLevels:new it.Vector3(o.levels.z0,o.levels.dz,o.levels.count),seaGrid:new it.Vector4(this.sea.duration,this.sea.count,this.sea.bin,this.sea.bins),beachGrid:new it.Vector3(this.beach.n0,this.beach.dn,this.beach.nn),grid:new it.Vector4(this.x0,this.z0,this.cell,0),gridN:new it.Vector2(this.nx,this.nz),farGrid:new it.Vector4(a.x0,a.z0,a.cell,0),farN:new it.Vector2(a.nx,a.nz),shoreGrid:new it.Vector3(o.s0,o.ds,o.n),dir:new it.Vector4(this.dir.x,this.dir.z,1/this.c0,this.period)},this._gpu}}});function En(t,e){let a=new Float32Array(t);for(let o=0;o<t;o++)a[o]=e()+e()+e()-1.5;return a}function Y0(t,e){let a=En(t,e),o=new Float32Array(t),s=0,r=0,n=0,i=0,l=0,c=0,h=0;for(let u=0;u<t;u++){let d=a[u];s=.99886*s+d*.0555179,r=.99332*r+d*.0750759,n=.969*n+d*.153852,i=.8665*i+d*.3104856,l=.55*l+d*.5329522,c=-.7616*c-d*.016898,o[u]=s+r+n+i+l+c+h+d*.5362,h=d*.115926}return o}function qx(t,e,a){let o=En(t,e),s=new Float32Array(t),r=Math.exp(-2*Math.PI*20/a),n=0;for(let i=0;i<t;i++)n=r*n+o[i],s[i]=n;return s}function $x(t,e,a){let o=new Float32Array(t),s=En(t,e),r=Math.exp(-2*Math.PI*300/a),n=0,i=0,l=new Float32Array(t);for(let u=0;u<t;u++)n=r*n+(1-r)*(e()-.5),l[u]=Math.abs(n),i+=l[u];i/=t;for(let u=0;u<t;u++)o[u]=s[u]*(.35+.65*l[u]/i);Ri(o);let c=new Float32Array(t),h=2e4;for(let u=0;u+=Math.max(1,Math.round(-Math.log(1-e())/h*a)),!(u>=t);){let d=Math.max(-2.5,Math.min(2.5,(e()+e()+e()-1.5)*2)),f=.5+1.5*e();for(let p=0;p<6&&u+p<t;p++)c[u+p]+=d*Math.exp(-p/f)}Ri(c);for(let u=0;u<t;u++)o[u]=Math.sqrt(.75)*o[u]+.5*c[u];return o}function jx(t,e,a,o){let s=new Float32Array(t);for(let[r,n,i]of o){let l=Ri(r(t,e,a));for(let[h,u,d,f]of n)Dd(l,a,h,u,d,f);let c=Math.sqrt(i);for(let h=0;h<t;h++)s[h]+=c*l[h]}return s}function Dd(t,e,a,o,s,r=0){o=Math.min(o,.45*e);let n=2*Math.PI*o/e,i=Math.cos(n),l=Math.sin(n)/(2*s),c,h,u,d,f,p;if(a==="lowpass")h=1-i,c=u=h/2,d=1+l,f=-2*i,p=1-l;else if(a==="highpass")h=-(1+i),c=u=(1+i)/2,d=1+l,f=-2*i,p=1-l;else if(a==="bandpass")c=l,h=0,u=-l,d=1+l,f=-2*i,p=1-l;else{let w=Math.pow(10,r/40);c=1+l*w,h=-2*i,u=1-l*w,d=1+l/w,f=-2*i,p=1-l/w}c/=d,h/=d,u/=d,f/=d,p/=d;let m=0,v=0,x=0,g=0;for(let w=0;w<t.length;w++){let y=t[w],b=c*y+h*m+u*v-f*x-p*g;v=m,m=y,g=x,x=b,t[w]=b}return t}function Ri(t){let e=0;for(let o=0;o<t.length;o++)e+=t[o]*t[o];let a=1/Math.sqrt(e/t.length||1);for(let o=0;o<t.length;o++)t[o]*=a;return t}function Kx(t,e,a,o){let s=new Float32Array(a);for(let r=o;r<a;r++)s[r]=t[e+r];for(let r=0;r<o;r++){let n=Math.PI/2*(r/o);s[r]=t[e+r]*Math.sin(n)+t[e+a+r]*Math.cos(n)}return s}function Q0(t,e=1){let a={},o=0;for(let[s,r]of Object.entries(Xx)){let n=Be(e*7919+ ++o*104729),i=Math.round(r.secs*t),l=Math.round(Ux*t),c=Math.round(Vx*t),h=Ri(r.gen(c+i+l,n,t));for(let[u,d,f,p]of r.filters)Dd(h,t,u,d,f,p);a[s]=Kx(h,c,i,l)}return{sampleRate:t,data:a}}function Hd(t,e=1,a=null){let{sampleRate:o,data:s}=a||Q0(t.sampleRate,e),r={};for(let[n,i]of Object.entries(s)){let l=t.createBuffer(1,i.length,o);l.copyToChannel(i,0),r[n]=l}return r}var Ux,Vx,Xx,Z0=he(()=>{Jt();Ux=.12,Vx=.5;Xx={outer:{secs:18.7,filters:[],gen:(t,e,a)=>jx(t,e,a,[[Y0,[["highpass",35,.6],["peaking",160,.8,3],["lowpass",1300,.5]],.85],[En,[["highpass",1200,.6],["lowpass",5e3,.6]],.15]])},crash:{gen:Y0,secs:17.3,filters:[["highpass",45,.6],["peaking",250,.8,3],["lowpass",3400,.5]]},hiss:{gen:En,secs:13.1,filters:[["highpass",750,.6],["lowpass",8e3,.6]]},swash:{gen:Y0,secs:16.1,filters:[["bandpass",2300,.5]]},fizz:{gen:$x,secs:14.9,filters:[["highpass",2600,.6],["highpass",2600,.6],["lowpass",12e3,.6]]},roar:{gen:qx,secs:12.7,filters:[["lowpass",380,.5]]}}});function qd(t,e,a,o,s=t.sampleRate){let r=Math.round(a*s),n=Math.round(.1*s),i=t.createBuffer(e,r,s);for(let l=0;l<e;l++){let c=new Float32Array(r+n);o(c);let h=0;for(let f=0;f<r+n;f++)h+=c[f]*c[f];let u=1/Math.sqrt(h/(r+n)||1),d=i.getChannelData(l);for(let f=0;f<r;f++)d[f]=c[f]*u;for(let f=0;f<n;f++){let p=(f+.5)/n;d[f]=d[f]*Math.sin(.5*Math.PI*p)+c[r+f]*u*Math.cos(.5*Math.PI*p)}}return i}function gw(t,e){let a=0;for(let s=0;s<t.length;s++)a=.998*a+(e()-.5),t[s]=a;let o=0;for(let s=0;s<t.length;s++)o+=t[s];o/=t.length;for(let s=0;s<t.length;s++)t[s]-=o}function xw(t,e,a){let o=0;for(;;){o+=-Math.log(1-a())/250;let s=Math.floor(o*e);if(s>=t.length)break;let r=3e3+6e3*a(),n=(1e-4+3e-4*a())*e,i=.05+Math.pow(a(),4),l=a()<.5?-1:1,c=Math.min(t.length-s,Math.ceil(6*n));for(let h=0;h<c;h++)t[s+h]+=l*i*Math.sin(2*Math.PI*r*h/e)*Math.exp(-h/n)}}function $d(t,e,a,o,s){let r=t.sampleRate,n=Math.ceil(r*(.002+7*a)),i=t.createBuffer(1,n,r),l=i.getChannelData(0),c=.0015,h=s*a,u=0;for(let d=0;d<n;d++){let f=d/r,p=e*(1+o*(1-Math.exp(-f/h)));u+=2*Math.PI*p/r;let m=f<c?Math.sin(.5*Math.PI*f/c)**2:1,v=d>.85*n?.5+.5*Math.cos(Math.PI*(d-.85*n)/(.15*n)):1;l[d]=Math.sin(u)*m*Math.exp(-f/a)*v}return i}function ww(t,e){let a=t.sampleRate,o=Math.round(.6*a),s=t.createBuffer(2,o,a);for(let r=0;r<2;r++){let n=s.getChannelData(r),i=0,l=0;for(let c=0;c<o;c++){let h=c/a,u=e()+e()+e()-1.5;l+=.15*(u-l);let d=u-.6*i;i=u;let f=(h<.006?Math.sin(.5*Math.PI*h/.006)**2:1)*(.7*Math.exp(-h/.08)+.3*Math.exp(-h/.2))*(c>.9*o?(o-c)/(.1*o):1);n[c]=(.6*d+.6*l)*f}}return s}var zd,Pd,Yx,Qx,Zx,Jx,ew,Nd,tw,aw,Wd,ow,sw,rw,nw,Od,Gd,iw,Bd,Id,Ud,lw,cw,hw,uw,dw,fw,pw,mw,Vd,_n,vw,Ai,jd=he(()=>{Jt();zd=620,Pd=300,Yx=1.6,Qx=[.5176,.7071,1.9319],Zx=[.5412,1.3066],Jx=180,ew=4,Nd=.6,tw=1.25,aw=.15,Wd=[-.1,.12],ow=.03,sw=.07,rw=1600,nw=.05,Od=700,Gd=12e3,iw=.9,Bd=.12,Id=.3,Ud=.012,lw=15e-5,cw=.12,hw=.012,uw=.05,dw=.03,fw=.8,pw=.5,mw=28,Vd=.03,_n=(t,e,a)=>t<e?e:t>a?a:t,vw=(t,e,a)=>{let o=_n((a-t)/(e-t),0,1);return o*o*(3-2*o)},Ai=class{constructor(e,{input:a,output:o,seed:s=1,oneShots:r=!0,bed:n=!0}){this.ctx=e,this.oneShotsOn=r,this.bedOn=n,this.input=a,this.output=o,this.seed=s,this.rand=Be(s*7919+17>>>0);let i=l=>{let c=e.createGain();return c.gain.value=l,c};this.gClean=i(1),this.gAir=i(1),a.connect(this.gClean).connect(this.gAir).connect(o),this.built=!1,this.u=0,this.depth=-1,this.sub=!1,this.lastNow=null,this.pos=null,this.speed=0,this.vy=0,this.fc=-1,this.voiceEnds=[],this.lastSurface=-1e9,this.lastDive=-1e9,this.loops=null,this.idleSince=0,this.rumbleW=-1,this._buffers()}get status(){return{u:this.u,depth:this.depth,under:this.sub}}_build(){let e=this.ctx;this.built=!0;let a=(n=0)=>{let i=e.createGain();return i.gain.value=n,i},o=(n,i,l)=>{let c=e.createBiquadFilter();return c.type=n,c.frequency.value=i,c.Q.value=l,c};this.earLp=Zx.map(n=>o("lowpass",Gd,n)),this.gEar=a(0),this.input.connect(this.earLp[0]).connect(this.earLp[1]).connect(this.gEar).connect(this.gAir),this.shelf=o("lowshelf",Jx,.7),this.shelf.gain.value=ew,this.wetLp=Qx.map(n=>o("lowpass",zd,n));let s=a(tw*Nd);s.channelCount=1,s.channelCountMode="explicit",s.channelInterpretation="speakers";let r=a(aw*Nd);this.gWet=a(0),this.input.connect(this.shelf).connect(this.wetLp[0]).connect(this.wetLp[1]).connect(this.wetLp[2]),this.wetLp[2].connect(s).connect(this.gWet),this.wetLp[2].connect(r).connect(this.gWet),this.gWet.connect(this.output),this.gBed=a(0),this.bedOn&&this.gBed.connect(this.output),this.rumbleLp=o("lowpass",140,.7),this.gRumble=a(Ud),this.rumbleLp.connect(this.gRumble).connect(this.gBed),this.gCrackle=a(lw),this.gCrackle.connect(this.gBed),this.oneShots=a(1),this.oneShots.connect(this.output)}_buffers(){let e=this.ctx,a=e.sampleRate,o=Be(this.seed*104729+5>>>0);this.rumbleBuf=qd(e,1,7.3,s=>gw(s,o),8e3),this.crackleBuf=qd(e,1,3.7,s=>xw(s,a,o)),this.bubbles=[];for(let s=0;s<16;s++){let r=.0045*Math.pow(4,(s+o())/16),n=3.26/r,i=8+10*o();this.bubbles.push({buf:$d(e,n,i/(Math.PI*n),.25+.45*o(),.7+o()),amp:Math.sqrt(r/.008)})}this.drips=[];for(let s=0;s<5;s++){let r=1300+1300*o();this.drips.push({buf:$d(e,r,(6+4*o())/(Math.PI*r),.6+.9*o(),.5),amp:1})}this.splashBuf=ww(e,o)}_startLoops(e){if(this.loops)return;let a=this.ctx,o=(s,r)=>{let n=a.createBufferSource();return n.buffer=s,n.loop=!0,n.connect(r),n.start(e,this.rand()*s.duration),n};this.loops=[o(this.rumbleBuf,this.rumbleLp),o(this.crackleBuf,this.gCrackle)]}_stopLoops(e){if(this.loops){for(let a of this.loops)try{a.stop(e)}catch{}this.loops=null}}stop(){this._stopLoops(this.ctx.currentTime)}_glide(e,a,o,s){e.cancelScheduledValues(o),e.setTargetAtTime(a,o,s),(a===0||a===1)&&e.setValueAtTime(a,o+10*s)}_fade(e,a,o,s){e.cancelScheduledValues(o),e.setValueAtTime(e.value,o),e.linearRampToValueAtTime(a,o+s)}_voiceFree(e){let a=this.voiceEnds;for(let o=a.length-1;o>=0;o--)a[o]<=e&&a.splice(o,1);return a.length<mw}_play(e,a,o,s,r,n=this.oneShots){if(!this.oneShotsOn||!this._voiceFree(a))return;let i=this.ctx,l=i.createBufferSource();l.buffer=e.buf,l.playbackRate.value=s;let c=i.createGain();c.gain.value=o*e.amp;let h=c;if(r&&i.createStereoPanner){let u=i.createStereoPanner();u.pan.value=r,c.connect(u),h=u}l.connect(c),h.connect(n),l.start(a),this.voiceEnds.push(a+e.buf.duration/s)}_bubble(e,a,o=.5){let s=this.rand(),r=Math.min(this.bubbles.length-1,Math.floor(this.bubbles.length*Math.pow(s,1.6-1.2*o))),n=this.bubbles[this.bubbles.length-1-r];this._play(n,e,cw*a*Math.exp(.5*(this.rand()-.5)),.85+.35*this.rand(),.5*(this.rand()*2-1))}_splash(e,a,o){if(!this.oneShotsOn)return;let s=this.ctx.createBufferSource();s.buffer=this.splashBuf,s.playbackRate.value=.9+.2*this.rand();let r=this.ctx.createGain();r.gain.value=a,s.connect(r).connect(o),s.start(e)}update(e,a,o){let s=this.lastNow===null?0:_n(e-this.lastNow,0,.1);if(this.lastNow=e,this.pos&&s>0){let h=Math.hypot(a.px-this.pos[0],a.py-this.pos[1],a.pz-this.pos[2])/s,u=Math.min(1,s/.25);this.speed+=(Math.min(h,8)-this.speed)*u,this.vy+=((a.py-this.pos[1])/s-this.vy)*u}this.pos=this.pos||[0,0,0],this.pos[0]=a.px,this.pos[1]=a.py,this.pos[2]=a.pz;let r=this.u,n=o?.state,i=o?.surfaceAtCamera;if(i!=null&&Number.isFinite(i)&&(this.depth=i-a.py),!o||n==="air"||n==null?r=0:n==="under"?r=1:i!=null&&(r=vw(Wd[0],Wd[1],this.depth)),r>.001&&!this.built&&this._build(),!this.built)return;if(r<.001?r=0:r>.999&&(r=1),r!==this.u){let h=r>this.u?ow:sw;this._glide(this.gWet.gain,r,e,h),this._glide(this.gAir.gain,1-r,e,h),this.gBed.gain.cancelScheduledValues(e),this.gBed.gain.setTargetAtTime(r,e,2*h),this.u=r}r>0?(this.idleSince=e,this._startLoops(e)):this.loops&&e-this.idleSince>3&&this._stopLoops(e);let l=Math.max(0,this.depth),c=Pd+(zd-Pd)*Math.exp(-l/Yx);if(r>0&&Math.abs(c-this.fc)>.03*this.fc){for(let h of this.wetLp)h.frequency.setTargetAtTime(c,e,.2);this.fc=c}if(!this.sub&&r>=fw){this.sub=!0;for(let p of this.wetLp)p.frequency.cancelScheduledValues(e),p.frequency.setValueAtTime(rw,e),p.frequency.setTargetAtTime(c,e,nw);this.fc=c;for(let p of this.earLp)p.frequency.cancelScheduledValues(e),p.frequency.setValueAtTime(Od,e);this._fade(this.gClean.gain,0,e,.03),this._fade(this.gEar.gain,1,e,.03);let h=_n((e-this.lastSurface)/2,.25,1),u=_n(-this.vy/1.5,0,1),d=h*(.5+.5*u);this._splash(e+.005,uw*d,this.shelf);let f=Math.round(10+22*d);for(let p=0;p<f;p++)this._bubble(e+Vd+.35*-Math.log(1-.95*this.rand()),.6+.6*d,.7);this.lastDive=e}else if(this.sub&&r<=pw){this.sub=!1,this.lastSurface=e;for(let d of this.earLp)d.frequency.cancelScheduledValues(e),d.frequency.setValueAtTime(Od,e),d.frequency.exponentialRampToValueAtTime(Gd,e+iw);for(let[d,f]of[[this.gClean.gain,1],[this.gEar.gain,0]])d.cancelScheduledValues(e),d.setValueAtTime(d.value,e),d.setTargetAtTime(f,e+Bd,Id),d.setValueAtTime(f,e+Bd+10*Id);let h=_n((e-this.lastDive)/2,.3,1);this._splash(e+.01,dw*h,this.input);let u=Math.round(4+6*h);for(let d=0;d<u;d++){let f=e+.05+2.2*Math.pow(this.rand(),1.7);this._play(this.drips[Math.floor(this.rand()*this.drips.length)],f,hw*(.5+this.rand()),.9+.2*this.rand(),.6*(this.rand()*2-1),this.input)}}if(r>0&&s>0){let h=Math.exp(-(e-this.lastDive)/1.5),u=r*(1.5+3*this.speed+6*h)+20*r*(1-r),d=0;for(let f=u*s;f>0;f-=1)this.rand()<f&&d++;for(let f=0;f<d;f++)this._bubble(e+Vd+s*this.rand(),r*(.5+.5*this.rand()),r<.9?.3:.5)}if(r>0){let h=Ud*Math.exp(.45*(Ne(e*.07,3.1)+.6*Ne(e*.31,7.7)-.8)*2);Math.abs(h-this.rumbleW)>.03*this.rumbleW&&(this.gRumble.gain.setTargetAtTime(h,e,.5),this.rumbleW=h)}}}});function Li(t,e,a,o,s){let r=Fe(t,e),n=a==null?-1:a-r;if(n>.005)return{kind:"splash",depth:n};let i=-1/0;if(o?.swashEdgeAt)for(let l=0;l<4;l++)i=Math.max(i,o.swashEdgeAt(e,s-3*l));return{kind:r<i+.15||n>-.01?"wet":"dry",depth:n}}function Yd({speed:t=2.2,crouch:e=0},a){return bw*Math.min(2,Math.max(.4,t/2.2))*(1-.5*e)*Math.min(1,.5+.05/Math.max(a,.02))}function ac(t,e,a,o,s,r){let n=Math.floor(a*e),i=Math.min(t.length-n,Math.ceil(s*6*e));for(let l=0;l<i;l++){let c=l/e;t[n+l]+=r*Math.sin(Fi*o*c*(1-.3*c/(s*6)))*Math.exp(-c/s)*Math.min(1,c*600)}}function ns(t,e,a){let o=1-Math.exp(-Fi*a/e),s=0;for(let r=0;r<t.length;r++)s+=o*(t[r]-s),t[r]=s;return t}function ki(t,e,a){let o=Math.exp(-Fi*a/e),s=0,r=0;for(let n=0;n<t.length;n++)s=o*(s+t[n]-r),r=t[n],t[n]=s;return t}function ec(t,e,a,o,s,r,n){for(let i=0;i<r;i++){let l=o+s*Math.pow(a(),1.6),c=Math.floor(l*e),h=n*(.3+a())*(1-.6*(l-o)/s),u=Math.floor((4e-4+.0012*a())*e);for(let d=0;d<u&&c+d<t.length;d++)t[c+d]+=h*Ci(a)*Math.exp(-d/(.3*u))}}function oc(t,e,a=.9){let o=0;for(let r=0;r<t.length;r++)o=Math.max(o,Math.abs(t[r]));if(o>0)for(let r=0;r<t.length;r++)t[r]*=a/o;let s=Math.floor(.003*e);for(let r=0;r<s;r++)t[t.length-1-r]*=r/s;return t}function yw(t,e){let a=new Float32Array(Math.floor(tc*t)),o=new Float32Array(a.length),s=.005,r=.09+.04*e();ec(o,t,e,s,.07,260,1),ec(o,t,e,r,.09,220,.75),ki(o,t,1800),ns(o,t,6e3),ns(o,t,6e3);for(let n=0;n<a.length;n++)a[n]=o[n];return ac(a,t,s,70+20*e(),.014,.25),oc(a,t)}function Sw(t,e){let a=new Float32Array(Math.floor(tc*t)),o=.005;ac(a,t,o,85+25*e(),.018,.8);let s=new Float32Array(a.length),r=.12+.05*e(),n=r+.1+.05*e();for(let i=0;i<a.length;i++){let l=i/t,c=Math.exp(-((l-.05)**2)/(2*.03**2))+.6*Math.exp(-((l-n)**2)/(2*.012**2));s[i]=Ci(e)*c}ec(s,t,e,o,.05,40,.15),ki(s,t,180),ns(s,t,900),ns(s,t,1100);for(let i=0;i<a.length;i++)a[i]+=1.6*s[i];return oc(a,t)}function Ew(t,e,a){let o=new Float32Array(Math.floor(tc*t)),s=Math.min(1,a/.25),r=new Float32Array(o.length);for(let l=0;l<Math.floor(.03*t);l++)r[l]=Ci(e)*Math.exp(-l/(.006*t));ki(r,t,900),ns(r,t,5e3),ns(r,t,5e3);for(let l=0;l<o.length;l++)o[l]+=(.7-.3*s)*r[l];ac(o,t,.01,380-180*s,.02+.04*s,.35+.4*s);let n=Math.round(8+30*s);for(let l=0;l<n;l++){let c=.04+(.08+.25*s)*Math.pow(e(),.8),u=3260/(.8+2.2*e()),d=.006+.012*e(),f=(.15+.25*e())*(1-.5*(c-.04)/.33),p=Math.floor(c*t),m=Math.floor(d*6*t),v=0;for(let x=0;x<m&&p+x<o.length;x++){let g=x/t;v+=Fi*u*(1+.6*g/(d*6))/t,o[p+x]+=f*Math.sin(v)*Math.exp(-g/d)*Math.min(1,g*4e3)}}let i=new Float32Array(o.length);for(let l=0;l<o.length;l++){let c=l/t;i[l]=Ci(e)*Math.exp(-c/(.05+.1*s))*Math.min(1,c*200)}ki(i,t,2500),ns(i,t,8e3),ns(i,t,8e3);for(let l=0;l<o.length;l++)o[l]+=.25*i[l];return oc(o,t)}var Kd,tc,Xd,J0,bw,Mi,Fi,Ci,sc=he(()=>{Jt();Rt();Kd=6,tc=.45,Xd={dry:.18,wet:.14,splash:.18},J0=[.01,.03,.06,.1,.15,.25];bw=.012;Mi=class{constructor(e,a,{seed:o=1}={}){this.ctx=e,this.out=a,this.rand=Be(o*7919+13);let s=e.sampleRate;this.bank={dry:[...Array(Kd)].map((r,n)=>this._buffer(yw(s,Be(o*101+n)))),wet:[...Array(Kd)].map((r,n)=>this._buffer(Sw(s,Be(o*211+n)))),splash:J0.map((r,n)=>this._buffer(Ew(s,Be(o*307+n),r)))}}_buffer(e){let a=this.ctx.createBuffer(1,e.length,this.ctx.sampleRate);return a.copyToChannel(e,0),a}play({kind:e="dry",depth:a=0,speed:o=2.2,foot:s=1,crouch:r=0}={}){let n=this.ctx,i=this.bank[e]||this.bank.dry,l=this.rand,c;if(e==="splash"){let p=0;for(;p<J0.length-1&&J0[p+1]<=a;)p++;c=i[p]}else c=i[Math.floor(l()*i.length)];let h=n.createBufferSource();h.buffer=c,h.playbackRate.value=.92+.16*l();let u=n.createGain(),d=Math.min(2.2,Math.max(.35,o/2.2));u.gain.value=(Xd[e]??Xd.dry)*Math.pow(d,.7)*(1-.4*r)*(.8+.4*l());let f=h.connect(u);if(n.createStereoPanner){let p=n.createStereoPanner();p.pan.value=.12*s,f=f.connect(p)}f.connect(this.out),h.start(n.currentTime+.005),h.onended=()=>{h.disconnect(),u.disconnect()}}},Fi=2*Math.PI,Ci=t=>t()+t()+t()-1.5});function Xw(t){let e=Math.log(3e3/Math.max(t,1));if(e<=Rn[0][1])return 60;for(let a=1;a<Rn.length;a++)if(e<=Rn[a][1]){let[o,s]=Rn[a-1],[r,n]=Rn[a];return Math.exp(o+(r-o)*(e-s)/(n-s))}return 2e4}function An(t,e,a,o,s){let r=0,n=o,i=600;for(let l=0;l<s;l++){let c=t*n,h=e/i+a*7.13+l*3.71;r+=Ne(.8*c-.6*h,.6*c+.8*h+a*1.37)-.5,n*=sf,i/=sf}return r*2.5/Math.sqrt(s)}function c2(t,e,a,o,s=.02){let r=t._last||(t._last=[NaN,NaN,NaN]);Math.abs(e-r[0])+Math.abs(a-r[1])+Math.abs(o-r[2])<s||(r[0]=e,r[1]=a,r[2]=o,t.positionX?(t.positionX.value=e,t.positionY.value=a,t.positionZ.value=o):t.setPosition(e,a,o))}function h2(t,e){if(t.isObject3D){t.updateMatrixWorld();let a=t.matrixWorld.elements;e.px=a[12],e.py=a[13],e.pz=a[14];let o=-a[8],s=-a[9],r=-a[10],n=a[4],i=a[5],l=a[6],c=Math.hypot(o,s,r)||1,h=Math.hypot(n,i,l)||1;e.fx=o/c,e.fy=s/c,e.fz=r/c,e.ux=n/h,e.uy=i/h,e.uz=l/h}else{let a=(o,s)=>o?Array.isArray(o)?o:[o.x,o.y,o.z]:s;[e.px,e.py,e.pz]=a(t.position,[0,0,0]),[e.fx,e.fy,e.fz]=a(t.forward,[0,0,-1]),[e.ux,e.uy,e.uz]=a(t.up,[0,1,0])}return e}function u2(t,e){let o=new Float32Array(4097);for(let s=0;s<4097;s++){let r=s/4096*2-1,n=Math.abs(r);o[s]=Math.sign(r)*(n<=t?n:t+e*Math.tanh((n-t)/e))}return o}var _w,rc,Tw,Rw,Aw,Mw,Cw,Pi,lc,Qd,Zd,kw,Lw,wr,Fw,Dw,Hw,zw,Pw,br,Jd,Nw,Ww,Ow,Gw,_a,Bw,Iw,Uw,ho,nc,Vw,ef,Ls,Tn,qw,$w,jw,Kw,Rn,Yw,Qw,Zw,tf,Jw,af,of,Sr,e2,cf,t2,ha,is,sf,Hi,ic,a2,o2,s2,yr,Di,rf,r2,n2,i2,nf,l2,lf,zi,hf=he(()=>{Rt();as();Jt();Z0();jd();sc();_w=9.81,rc=.75,Tw=Se.H0_MEAN,Rw=.28,Aw=.005,Mw=30,Cw=15,Pi=15,lc=.45,Qd=6,Zd=10,kw=1/31,Lw=.07,wr=343,Fw=200,Dw=.6,Hw=.7,zw=45,Pw=45,br=3,Jd=60,Nw=.7,Ww=90,Ow=30,Gw=[{name:"outer",ta:.9,td:1.8,tau:4,floor:.2},{name:"inner",ta:.5,td:1.1,tau:3,floor:.3},{name:"shore",ta:.3,td:.5,tau:1.4,floor:0}],_a={outerCrash:.02,outerHiss:.011,innerCrash:.055,innerHiss:.024,shoreCrash:.08,shoreHiss:.08,swash:.04,fizz:.009,foam:.0015,roar:.004,slap:.015,whitecap:.043},Bw=[.3,.3,.3,.3],Iw=.6,Uw=40,ho={outer:0,innerCrash:1,innerHiss:2,shoreCrash:3,shoreHiss:4,swash:5,fizz:6},nc=[0,1,1,2,2,3,3],Vw=["outer","crash","hiss","crash","hiss","swash","fizz"],ef=["outer","inner","inner","shore","shore","swash",null],Ls=4,Tn=7,qw=[120,50,15,0],$w=[150,220,280,90],jw=120,Kw=[[63,.1],[125,.4],[250,1.1],[500,2],[1e3,3.7],[2e3,8.8],[4e3,28],[8e3,100],[16e3,340]],Rn=Kw.map(([t,e])=>[Math.log(t),Math.log(e)]);Yw=.05,Qw=.2,Zw=(t,e=0)=>{if(t<=Jd)return 1;let a=1-is(Yw,Qw,Math.abs(e)/t);return a>0?Math.pow(Jd/t,Nw*a):1},tf=[-1400,720],Jw=50,af=100,of=3,Sr=150,e2=Math.PI*Math.log(1+Sr*Sr/4),cf=t=>384e-8*Math.pow(Math.max(t,0),3.41),t2=cf(12),ha=(t,e,a)=>t<e?e:t>a?a:t,is=(t,e,a)=>{let o=ha((a-t)/(e-t),0,1);return o*o*(3-2*o)},sf=2.31;Hi=Pi/lc,ic=Hi/Pi,a2=t=>t<=Hi?t/Pi:ic+Math.log(t/Hi)/lc,o2=t=>t<=ic?t*Pi:Hi*Math.exp((t-ic)*lc),s2=["outer","inner","shore","swash","backwash","foam","roar","sea"],yr=24,Di=3,rf=.32,r2=.2,n2={outer:0,inner:-5.1,shore:-10.6,swash:-12.1,backwash:-15.2,foam:5.3,roar:0},i2=10,nf=6,l2=24,lf=4,zi=class{constructor(e,a={}){this.wf=e,this.opts=a,this.N=a.emitters||22,this.mix=Object.fromEntries(s2.map(o=>[o,(a.mix?.[o]??1)*Math.pow(10,(n2[o]??0)/20)])),this.volume=1,this.ctx=null,this.started=!1,this._prepareSamples(),this._layoutS=NaN,this.lastUpdateMs=0,this.state={pos:new Float32Array(this.N*Ls*3),amp:new Float32Array(this.N*Tn)},this._acc=new Float64Array(Tn),this._cen=new Float64Array(Ls*6),this.u10=of,this._coast=[];for(let o=tf[0];o<=tf[1];o+=Jw){let s=Co(o);this._coast.push(s.x,s.z)}this._coastRef=this._coastSum($e.x,Fe($e.x,$e.z)+$e.eye,$e.z)}setWindSpeed(e){this.u10=Math.max(0,Number(e)||0)}_coastSum(e,a,o){let s=this._coast,r=af*af,n=0;for(let i=0;i<s.length;i+=2){let l=s[i]-e,c=s[i+1]-o;n+=1/Math.max(l*l+a*a+c*c,r)}return n}_prepareSamples(){let e=[...this.wf.shoreSamples].sort((s,r)=>s.s-r.s),a=e.length,o=s=>Float64Array.from(e,s);this.smp={n:a,s:o(s=>s.s),sx:o(s=>s.shore.x),sz:o(s=>s.shore.z),bx:o(s=>s.brk.x),bz:o(s=>s.brk.z),Ts:o(s=>s.Tshore),Tb:o(s=>s.Tbreak)},this.sMin=Math.max(this.smp.s[0],ko[0]),this.sMax=Math.min(this.smp.s[a-1],ko[1]),this.grid=[];for(let s=this.sMin;s<=this.sMax+1e-6;s+=Qd)this.grid.push(this._sampleAt(s,{}));this._pf=0}_sampleAt(e,a){let o=this.smp,s=0,r=o.n-1;if(e<=o.s[0])r=1;else if(e>=o.s[r])s=r-1;else for(;r-s>1;){let u=s+r>>1;o.s[u]<=e?s=u:r=u}let n=ha((e-o.s[s])/(o.s[r]-o.s[s]||1),0,1),i=u=>u[s]+(u[r]-u[s])*n;a.s=e,a.shx=i(o.sx),a.shz=i(o.sz),a.bkx=i(o.bx),a.bkz=i(o.bz),a.Ts=i(o.Ts),a.Tb=i(o.Tb);let l=Co(e);a.nx=l.nx,a.nz=l.nz;let c=Math.ceil(Pw/br),h=c+Math.ceil(zw/br);a.face=new Float32Array(h+1),a.face0=c;for(let u=0;u<=h;u++){let d=(u-c)*br;a.face[u]=Fe(a.shx+a.nx*d,a.shz+a.nz*d)}return a.cache=new Array(yr).fill(null),a}_crest(e,a,o=!1){let s=(a%yr+yr)%yr,r=e.cache?.[s],n=this.wf.sea?.energy??1,i=this.wf.sea?.clock?.v??0;if(r&&r.m===a&&(r.E===n&&r.cv===i||o&&this._budget<=0))return r;if(o&&this._budget--<=0)return null;let l=this.wf,c=l.seaPeriod??l.period,h,u,d,f,p,m,v=0,x=0;if(l.crestInfo){let T=l.crestInfo(e.s,a);h=T.breaks?.length?T.breaks:[{tBreak:T.tBreak,brk:T.brk,Hb:T.Hb}],u=T.tShore,d=T.runup,f=T.swashUp,p=T.swashDur,m=T.H0,v=T.level??0,x=T.backwash??v}else{let T=l.crestTime?l.crestTime(a):a*c;h=[{tBreak:e.Tb+T,brk:{x:e.bkx,z:e.bkz},Hb:l.crestAmplitude(e.s,a)}],u=e.Ts+T,d=l.runup(e.s,a),f=.8*Math.sqrt(2*Math.max(d,.01)/_w)/kw,p=Math.min(3*f,.9*c),f=Math.min(f,.36*p)}let g=ha(m?m/Tw:(h[0].Hb||rc)/rc,.2,3),w=h.map(T=>{let C=Math.hypot(T.brk.x-e.shx,T.brk.z-e.shz),B=Math.max(0,T.Hb),H=ha(T.P??.5,0,1);return{t:Math.min(T.tBreak,u-.3),x:T.brk.x,z:T.brk.z,Hb:B,line:C>=Ww?0:C>=Ow?1:2,loud:Math.pow(B/rc,1.3)*Math.pow(g,1.1),ck:rf+(1-rf)*H,hk:1+r2*(1-H),dur:ha(Math.sqrt(g),.7,1.5),bright:ha(11e3/Math.pow(g,1.2)*(.8+.45*(1-H)),2500,16e3)}}).sort((T,C)=>T.t-C.t),y=ha(f,.5,.45*c),b=w[w.length-1],S;l.shoreAtLevel?S=(l.shoreAtLevel(e.s,v)[1]-e.shx)*e.nx:S=this._faceRun(e,v);let M=l.levelAt?(l.levelAt(e.s,u+3)-l.levelAt(e.s,u-3))/6:0,A={m:a,brk:w,tShore:u,level:v,low:x,rise:Math.max(.02,d-x),run0:S,wx:e.shx+e.nx*S,wz:e.shz+e.nz*S,surge:ha(1+.5*M/Aw,.7,1.8),Tu:y,Td:ha(p-y,.5,1.5*c-y),sz:g,collapse:b.line===2?0:.45*b.loud*b.ck,cdur:b.dur};return A.E=n,A.cv=i,e.cache&&(e.cache[s]=A),A}_faceRun(e,a){let o=e.face,s=o.length-1;if(a>=o[s])return(s-e.face0)*br;for(let r=s-1;r>=0;r--)if(o[r]<a)return(r-e.face0+(a-o[r])/Math.max(o[r+1]-o[r],1e-4))*br;return-e.face0*br}_bore(e,a,o,s,r,n,i){let l=e.brk,c=l[a],h=a+1<l.length?l[a+1]:null,u=Math.max(.5,(h?h.t:e.tShore)-c.t),d=o-c.t;if(i&&d-Math.max(0,Math.hypot(i.shx-s,i.shz-n)-Fw)/wr>u+3)return null;let f=h?h.x:e.wx,p=h?h.z:e.wz,m=.4,v=T=>1-Math.pow(1-ha(T/u,0,1),1.3),x=v(d),g=c.x+(f-c.x)*x,w=c.z+(p-c.z)*x;for(let T=0;T<2;T++){let C=o-c.t-Math.hypot(g-s,m-r,w-n)/wr;x=v(C),g=c.x+(f-c.x)*x,w=c.z+(p-c.z)*x,d=C}if(d<=0||d>u+3)return null;let y=Gw[c.line],b=y.ta*c.dur,S=y.td*c.dur,M=y.tau*c.dur,A=this._boreOut||(this._boreOut={});return A.crash=(d<b?is(0,b,d):Math.exp(-(d-b)/S))*c.loud*(c.ck??1),A.hiss=is(.1,.4+b,d)*(y.floor+(1-y.floor)*Math.exp(-d/M))*c.loud*(c.hk??1)*(d<u?1:Math.exp(-(d-u)/.8)),A.x=g,A.y=m,A.z=w,A.d=Math.hypot(g-s,m-r,w-n),A.tb=d,A}_swash(e,a,o){if(!(o>=0&&o<a.Tu+a.Td))return null;let s=Math.pow(a.rise/Rw,.8)*Math.pow(a.sz,.8)*a.surge,r=this._swashOut||(this._swashOut={}),n;if(o<a.Tu){let c=o/a.Tu;r.swash=s*is(0,.4,o)*Math.pow(.25+.75*(1-c),1.3),r.fizz=s*.5*is(.2,1.2,o),n=1-(1-c)*(1-c)}else{let c=(o-a.Tu)/a.Td;r.swash=s*.15*Math.exp(-(o-a.Tu)/1.5),r.fizz=s*(.5+1.2*Math.pow(c,.6))*Math.pow(1-c,.8),n=1-Math.pow(c,1.6)}let i=a.low+n*a.rise,l=this._faceRun(e,i);return r.x=e.shx+e.nx*l,r.z=e.shz+e.nz*l,r.y=i+.1,r}_layout(e){this._layoutS=e,this._pmQueue=[];let a=c=>Math.sign(c-e)*a2(Math.abs(c-e)),o=c=>e+Math.sign(c)*o2(Math.abs(c)),s=a(this.sMin),r=a(this.sMax),n=(r-s)/this.N,i=this.grid,l=c=>ha(Math.round((c-this.sMin)/Qd),0,i.length-1);for(let c=0;c<this.N;c++){let h=this.em[c],u=o(s+c*n),d=o(s+(c+1)*n),f=d-u;h.sc=o(s+(c+.5)*n);let p=ha(Math.round(Zd*120/Math.max(1,Math.abs(h.sc-e))),4,Zd),m=l(u),v=Math.max(m+1,l(d)),x=v-m,g=Math.max(1,Math.ceil(x/p));h.subs=[];for(let w=m+((x-1)%g>>1);w<v;w+=g)h.subs.push(i[w]);if(h.lsub=f/h.subs.length,this.opts.quality!=="low"){let w=Math.abs(h.sc-e);h.voices.forEach((y,b)=>{let S=w<$w[b]?"HRTF":"equalpower";y.p.panningModel!==S&&this._pmQueue.push([y.p,S])})}h.near=Math.abs(h.sc-e)<jw}}async start(){if(this.started){this.ctx.state==="suspended"&&!this._offline&&await this.ctx.resume();return}let e=this.ctx=this.opts.context||new AudioContext({latencyHint:"balanced"});this._offline=typeof OfflineAudioContext<"u"&&e instanceof OfflineAudioContext,this.started=!0;let a=Be((this.opts.seed??1)*31337),o=Hd(e,this.opts.seed??1,this.opts.voiceData),s=e.currentTime;this._sources=[];let r=m=>{let v=e.createBufferSource();return v.buffer=m,v.loop=!0,v.start(s,a()*m.duration),this._sources.push(v),v},n=(m,v,x)=>{let g=e.createBiquadFilter();return g.type=m,g.frequency.value=v,g.Q.value=x,g},i=(m=0)=>{let v=e.createGain();return v.gain.value=m,v},l=(...m)=>{for(let v=1;v<m.length;v++)m[v-1].connect(m[v]);return m[m.length-1]},c=()=>{let m=e.createPanner();return m.panningModel=this.opts.quality==="low"?"equalpower":"HRTF",m.distanceModel="linear",m.rolloffFactor=0,m.refDistance=1,m.maxDistance=1e5,m};this.bus=i(1),this.master=i(0);let h=e.createDynamicsCompressor();h.threshold.value=-14,h.knee.value=10,h.ratio.value=3,h.attack.value=.03,h.release.value=.4;let u=e.createWaveShaper();u.curve=u2(.6,.28),u.oversample="none";let d=l(this.bus,n("highpass",22,.7));l(this.master,h,u,this.opts.destination||e.destination),this.underwater=new Ai(e,{input:d,output:this.master,seed:this.opts.seed??1,...this.opts.underwater}),this.em=[];for(let m=0;m<this.N;m++){let v={subs:[],sc:0};v.voices=[...Array(Ls)].map(()=>{let x={lp:n("lowpass",Math.min(12e3,.45*e.sampleRate),.6),p:c(),pos:null,fc:-1};return l(x.lp,x.p,this.bus),x}),v.g=Vw.map((x,g)=>{let w=i();return l(r(o[x]),w,v.voices[nc[g]].lp),w}),v.last=new Float32Array(Tn).fill(-1),this.em.push(v)}let f=e.createChannelMerger(2);this.roarGs=[i(),i()],this.roarGs.forEach((m,v)=>{l(r(o.roar),m),m.connect(f,0,v)}),f.connect(this.bus),this._roar=[0,0];let p=e.createChannelMerger(2);this.seaGs=[0,1].map(m=>{let v=i(),x=i();return l(r(o.swash),n("lowpass",1400,.7),v),l(r(o.hiss),x),v.connect(p,0,m),x.connect(p,0,m),{slap:v,hiss:x,lastSlap:-1,lastHiss:-1}}),p.connect(this.bus),this._layout(ha($e.z,this.sMin,this.sMax));for(let[m,v]of this._pmQueue)m.panningModel=v;this._pmQueue=[],this.master.gain.setTargetAtTime(this._masterGain(),s,.4),!this._offline&&e.state==="suspended"&&await e.resume()}footstep(e,a){let o=Li(e.x,e.z,this._water?.surfaceAtCamera??null,this.wf,a);return!this.started||!this.ctx||(this._steps??=new Mi(this.ctx,this.bus,{seed:this.opts.seed??1}),this._steps.play({...e,...o})),o}setVolume(e){this.volume=Math.max(0,e),this.ctx&&this.master&&this.master.gain.setTargetAtTime(this._masterGain(),this.ctx.currentTime,.05)}async stop(){if(!this.started)return;let e=this.ctx;if(this.started=!1,!this._offline){this.master.gain.setTargetAtTime(0,e.currentTime,.08),await new Promise(a=>setTimeout(a,400));for(let a of this._sources)try{a.stop()}catch{}this.underwater?.stop(),this.opts.context||await e.close(),this.ctx=null}}_masterGain(){return this._E=this.wf.sea?.energy??1,this.volume*Dw*Math.pow(this._E,-Hw)}update(e,a,o){if(this.master&&this.ctx&&(this.wf.sea?.energy??1)!==this._E&&this.master.gain.setTargetAtTime(this._masterGain(),this.ctx.currentTime,2),!this.started||!this.ctx)return;let s=performance.now(),r=this.ctx,n=r.currentTime,i=this.wf;this._water=o;let l=h2(a,this._pose||(this._pose={}));this._setListener(l),this.underwater.update(n,l,o);let c=ha(l.pz,this.sMin,this.sMax);Math.abs(c-this._layoutS)<5||this._layout(c);for(let j=0;j<2&&this._pmQueue.length;j++){let[Q,se]=this._pmQueue.shift();Q.panningModel=se}let h=i.seaPeriod??i.period,u=l.px,d=l.py,f=l.pz,p=this._acc,m=this._cen,v=0,x=0,g=(j,Q,se,W,F,L,G)=>{p[j]+=Q;let R=nc[j]*6;m[R]+=Q,m[R+1]+=se*Q,m[R+2]+=W*Q,m[R+3]+=F*Q,m[R+4]+=L*Q,m[R+5]+=G*Q},w=0,y=(j,Q)=>w/Cw*(Mw/Math.max(j,3))**2*Zw(j,Q),b=Math.log(16e3);this._budget=i2-nf,this._prefetch(e),this._budget=Math.max(this._budget,0)+nf,this._frame=(this._frame||0)+1;for(let j=0;j<this.N;j++){let Q=this.em[j];if((this._frame+j)%(Q.near?2:4))continue;let se=Q.lastNow===void 0?1:1-Math.exp(-ha(n-Q.lastNow,0,.5)/.06);Q.lastNow=n,p.fill(0),m.fill(0),w=Q.lsub;for(let G of Q.subs){let R=1e-9*w;for(let _=0;_<Ls;_++){let E=qw[_],k=G.shx-G.nx*E,O=G.shz-G.nz*E;m[_*6]+=R,m[_*6+1]+=k*R,m[_*6+2]+=.4*R,m[_*6+3]+=O*R,m[_*6+4]+=Math.hypot(k-u,O-f)*R,m[_*6+5]+=b*R}let z=this._shoreCrest(G,e);if(z!==void 0)for(let _=z-Di;_<z+yr-Di-1;_++){let E=this._crest(G,_,!0);if(!E)continue;if(_>z&&E.brk[0].t>e)break;let k=E.brk;for(let K=0;K<k.length;K++){let ee=k[K];if(e<=ee.t)break;let N=this._bore(E,K,e,u,d,f,G);if(!N)continue;let{x:Y,y:ne,z:me,d:xe}=N,fe=y(xe,d-ne),Z=Math.log(ee.bright);ee.line===0?g(ho.outer,fe*((_a.outerCrash*N.crash)**2+(_a.outerHiss*N.hiss)**2),Y,ne,me,xe,Z):ee.line===1?(g(ho.innerCrash,fe*(_a.innerCrash*N.crash)**2,Y,ne,me,xe,Z),g(ho.innerHiss,fe*(_a.innerHiss*N.hiss)**2,Y,ne,me,xe,Z)):(g(ho.shoreCrash,fe*(_a.shoreCrash*N.crash)**2,Y,ne,me,xe,Z),g(ho.shoreHiss,fe*(_a.shoreHiss*N.hiss)**2,Y,ne,me,xe,Z)),K===0&&Math.abs(G.s-f)>250&&N.tb<h&&(v+=ee.loud*ee.loud*w,x+=w)}let O=e-E.tShore;if(E.collapse>0&&O>=0){let K=E.wx,ee=E.wz,N=E.level+.3,Y=Math.hypot(K-u,N-d,ee-f),ne=O-Y/wr;if(ne>=0&&ne<3){let me=.25*E.cdur,xe=(ne<me?is(0,me,ne):Math.exp(-(ne-me)/(.5*E.cdur)))*E.collapse,fe=is(.05,.4,ne)*Math.exp(-ne/(1.2*E.cdur))*E.collapse,Z=y(Y,d-N),ae=Math.log(12e3);g(ho.shoreCrash,Z*(_a.shoreCrash*xe)**2,K,N,ee,Y,ae),g(ho.shoreHiss,Z*(_a.shoreHiss*fe)**2,K,N,ee,Y,ae)}}if(O>=0){let K=null,ee=Math.hypot(E.wx-u,E.level-d,E.wz-f);if(O-ee/wr>=0&&(K=this._swash(G,E,O-ee/wr)),K&&(K=this._swash(G,E,O-Math.hypot(K.x-u,K.y-d,K.z-f)/wr)),K){let{x:N,y:Y,z:ne}=K,me=Math.hypot(N-u,Y-d,ne-f),xe=y(me,d-Y);g(ho.swash,xe*(_a.swash*K.swash)**2,N,Y,ne,me,b),g(ho.fizz,xe*(_a.fizz*K.fizz*this.mix.backwash)**2,N,Y,ne,me,b)}}}}if(Q.near&&i.foamPopRate&&this.mix.foam>0){let G=Q.subs[Q.subs.length>>1],R=i.foamPopRate(G.s,e),z=R>0&&G.mS!==void 0?this._crest(G,G.mS,!0):null;if(z){let _=z.low+.85*z.rise,E=Math.max(z.run0,this._faceRun(G,_)),k=G.shx+G.nx*E,O=G.shz+G.nz*E,K=_+.05,ee=Math.hypot(k-u,K-d,O-f);w=Q.lsub*Q.subs.length,g(ho.fizz,y(ee,d-K)*(R/Uw)*(_a.foam*this.mix.foam)**2,k,K,O,ee,b)}}let W=[];for(let G=0;G<Ls;G++)W.push(Math.exp(Bw[G]*An(e,Q.sc,G+1,.03,7)));let F=Math.exp(Iw*An(e,Q.sc,7,.2,5)),L=this.state;for(let G=0;G<Tn;G++){let R=Math.sqrt(p[G])*(ef[G]?this.mix[ef[G]]:1)*(G===ho.fizz?F:W[nc[G]]),z=Q.last[G];L.amp[j*Tn+G]=R,Math.abs(R-z)>1e-5+.015*z&&(Q.g[G].gain.setTargetAtTime(R,n,Lw),Q.last[G]=R)}for(let G=0;G<Ls;G++){let R=m[G*6],z=Q.voices[G],_=m[G*6+1]/R,E=m[G*6+2]/R,k=m[G*6+3]/R,O=z.pos||(z.pos=[_,E,k]);O[0]+=(_-O[0])*se,O[1]+=(E-O[1])*se,O[2]+=(k-O[2])*se,c2(z.p,O[0],O[1],O[2],.005*(m[G*6+4]/R));let K=Math.min(Xw(m[G*6+4]/R),Math.exp(m[G*6+5]/R),.45*r.sampleRate);Math.abs(K-z.fc)>.05*z.fc&&(z.lp.frequency.value=K,z.fc=K),L.pos.set(O,(j*Ls+G)*3)}}let S=x>0?Math.sqrt(v/x):1,M=Math.sqrt(this._coastSum(u,d,f)/this._coastRef);for(let j=0;j<2;j++){let Q=_a.roar*this.mix.roar*M*(.3+.9*S)*Math.exp(.35*An(e,j*300,11,.0015,6));(Math.abs(Q-this._roar[j])>.01*this._roar[j]||this._roar[j]===0)&&(this.roarGs[j].gain.setTargetAtTime(Q,n,2),this._roar[j]=Q)}let A=i.levelAt?i.levelAt(c,e):0,T=Co(c),C=i.shoreAtLevel?(i.shoreAtLevel(c,A)[1]-T.x)*T.nx:0,B=Math.abs(f-c),H=d-A,$=(u-T.x)*T.nx-C;B>0&&($=Fe(u,f)<A?-Sr:Math.max($,B));let U=Math.max(1,$>0?Math.hypot($,H):Math.abs(H)),X=(1-.5*is(-Sr,0,$))*Math.PI*Math.log(1+Sr*Sr/(U*U))/e2,V=this.u10,q=ha(.52*V,1,8);for(let j=0;j<2;j++){let Q=this.seaGs[j],se=_a.slap*this.mix.sea*Math.sqrt(Math.pow(V/of,3)*X)*Math.exp(.6*An(e,j*157,13+j,1/q,4)),W=_a.whitecap*this.mix.sea*Math.sqrt(cf(V)/t2*X)*Math.exp(.5*An(e,j*211,17+j,.3,4));Math.abs(se-Q.lastSlap)>1e-6+.02*Q.lastSlap&&(Q.slap.gain.setTargetAtTime(se,n,.15),Q.lastSlap=se),Math.abs(W-Q.lastHiss)>1e-6+.02*Q.lastHiss&&(Q.hiss.gain.setTargetAtTime(W,n,.15),Q.lastHiss=W)}this.lastUpdateMs=performance.now()-s}_shoreCrest(e,a){let o=this.wf,s=o.seaPeriod??o.period,r=e.mS,n=r===void 0?null:this._crest(e,r,!0);if(!n||a<n.tShore-2*s||a>n.tShore+4*s){if(o.crestIndexAt||o.crestCountAt){if(this._budget<lf)return e.mS=void 0;this._budget-=lf}r=o.crestIndexAt?o.crestIndexAt(e.s,a):Math.floor(o.crestCountAt?o.crestCountAt(e.Ts,a):(a-e.Ts)/s)}else if(a<n.tShore){for(let i;(i=this._crest(e,r-1,!0))&&i.tShore>a;)r--;this._crest(e,r-1,!0)&&r--}else for(let i;(i=this._crest(e,r+1,!0))&&i.tShore<=a;)r++;return e.mS=r}_prefetch(e){let a=this.grid,o=this.wf,s=o.seaPeriod??o.period;for(let r=0;r<l2&&this._budget>0;r++){let n=a[this._pf],i=this._shoreCrest(n,e);if(i===void 0)break;let l=!0;for(let c=i-Di;c<i+yr-Di-1;c++){let h=this._crest(n,c,!0);if(!h){l=!1;break}if(c>i&&h.brk[0].t>e+2)break}if(!l)break;this._pf=(this._pf+1)%a.length}}_setListener(e){let a=this.ctx.listener;a.positionX?(a.positionX.value=e.px,a.positionY.value=e.py,a.positionZ.value=e.pz,a.forwardX.value=e.fx,a.forwardY.value=e.fy,a.forwardZ.value=e.fz,a.upX.value=e.ux,a.upY.value=e.uy,a.upZ.value=e.uz):(a.setPosition(e.px,e.py,e.pz),a.setOrientation(e.fx,e.fy,e.fz,e.ux,e.uy,e.uz))}}});var Er,cc=he(()=>{Er={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});import{BufferGeometry as d2,Float32BufferAttribute as uf,OrthographicCamera as f2,Mesh as p2}from"./vendor/three-0.187.0/three.module.js";var Kt,m2,hc,v2,ta,uo=he(()=>{Kt=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},m2=new f2(-1,1,1,-1,0,1),hc=class extends d2{constructor(){super(),this.setAttribute("position",new uf([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new uf([0,2,0,0,2,0],2))}},v2=new hc,ta=class{constructor(e){this._mesh=new p2(v2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,m2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});import{ShaderMaterial as df,UniformsUtils as g2}from"./vendor/three-0.187.0/three.module.js";var _r,uc=he(()=>{uo();_r=class extends Kt{constructor(e,a="tDiffuse"){super(),this.textureID=a,this.uniforms=null,this.material=null,e instanceof df?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=g2.clone(e.uniforms),this.material=new df({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ta(this.material)}render(e,a,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var Mn,Ni,ff=he(()=>{uo();Mn=class extends Kt{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,o){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let n,i;this.inverse?(n=0,i=1):(n=1,i=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,n,4294967295),r.buffers.stencil.setClear(i),r.buffers.stencil.setLocked(!0),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ni=class extends Kt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});import{HalfFloatType as x2,NoBlending as w2,Timer as b2,Vector2 as pf,WebGLRenderTarget as y2}from"./vendor/three-0.187.0/three.module.js";var Wi,mf=he(()=>{cc();uc();ff();Wi=class{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){let o=e.getSize(new pf);this._width=o.width,this._height=o.height,a=new y2(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:x2}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _r(Er),this.copyPass.material.blending=w2,this.timer=new b2}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let a=this.renderer.getRenderTarget(),o=!1;for(let s=0,r=this.passes.length;s<r;s++){let n=this.passes[s];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,o),n.needsSwap){if(o){let i=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(i.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(i.EQUAL,1,4294967295)}this.swapBuffers()}Mn!==void 0&&(n instanceof Mn?o=!0:n instanceof Ni&&(o=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){let a=this.renderer.getSize(new pf);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;let o=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(o,s),this.renderTarget2.setSize(o,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(o,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});import{Color as S2}from"./vendor/three-0.187.0/three.module.js";var vf,gf=he(()=>{vf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new S2(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});import{AdditiveBlending as E2,Color as xf,HalfFloatType as dc,MeshBasicMaterial as _2,ShaderMaterial as Oi,UniformsUtils as wf,Vector2 as ls,Vector3 as Cn,WebGLRenderTarget as fc}from"./vendor/three-0.187.0/three.module.js";var Tr,bf=he(()=>{uo();cc();gf();Tr=class t extends Kt{constructor(e,a=1,o,s){super(),this.strength=a,this.radius=o,this.threshold=s,this.resolution=e!==void 0?new ls(e.x,e.y):new ls(256,256),this.clearColor=new xf(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new fc(r,n,{type:dc,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new fc(r,n,{type:dc,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new fc(r,n,{type:dc,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),n=Math.round(n/2)}let i=vf;this.highPassUniforms=wf.clone(i.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Oi({uniforms:this.highPassUniforms,vertexShader:i.vertexShader,fragmentShader:i.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ls(1/r,1/n),r=Math.round(r/2),n=Math.round(n/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=a,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Cn(1,1,1),new Cn(1,1,1),new Cn(1,1,1),new Cn(1,1,1),new Cn(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=wf.clone(Er.uniforms),this.blendMaterial=new Oi({uniforms:this.copyUniforms,vertexShader:Er.vertexShader,fragmentShader:Er.fragmentShader,premultipliedAlpha:!0,blending:E2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new xf,this._oldClearAlpha=1,this._basic=new _2,this._fsQuad=new ta(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,a){let o=Math.round(e/2),s=Math.round(a/2);this.renderTargetBright.setSize(o,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(o,s),this.renderTargetsVertical[r].setSize(o,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ls(1/o,1/s),o=Math.round(o/2),s=Math.round(s/2)}render(e,a,o,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let i=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=i.texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),i=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=n}_getSeparableBlurMaterial(e){let a=[],o=e/3;for(let n=0;n<e;n++)a.push(.39894*Math.exp(-.5*n*n/(o*o))/o);let s=[],r=[];for(let n=1;n<e;n+=2){let i=a[n],l=n+1<e?a[n+1]:0,c=i+l;s.push((n*i+(n+1)*l)/c),r.push(c)}return new Oi({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ls(.5,.5)},direction:{value:new ls(.5,.5)},centerWeight:{value:a[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Oi({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Tr.BlurDirectionX=new ls(1,0);Tr.BlurDirectionY=new ls(0,1)});var kn,yf=he(()=>{kn={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});import{ColorManagement as T2,RawShaderMaterial as R2,UniformsUtils as A2,LinearToneMapping as M2,ReinhardToneMapping as C2,CineonToneMapping as k2,AgXToneMapping as L2,ACESFilmicToneMapping as F2,NeutralToneMapping as D2,CustomToneMapping as H2,SRGBTransfer as z2}from"./vendor/three-0.187.0/three.module.js";var Gi,Sf=he(()=>{uo();yf();Gi=class extends Kt{constructor(){super(),this.isOutputPass=!0,this.uniforms=A2.clone(kn.uniforms),this.material=new R2({name:kn.name,uniforms:this.uniforms,vertexShader:kn.vertexShader,fragmentShader:kn.fragmentShader}),this._fsQuad=new ta(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},T2.getTransfer(this._outputColorSpace)===z2&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===M2?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===C2?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===k2?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===F2?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===L2?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===D2?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===H2&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});import*as ga from"./vendor/three-0.187.0/three.module.js";var Po,cs,Tf,Rf,P2,N2,W2,O2,Ef,_f,G2,B2,I2,U2,Bi,Af=he(()=>{uo();Lt();Po=64,cs=36,Tf=-16,Rf=32,P2=6400,N2=.3,W2=-2.5,O2=1,Ef=[3,5.5],_f=[.04,.12],G2=.75,B2=.25,I2=2.5,U2={uniforms:{tDiffuse:{value:null},uTexel:{value:new ga.Vector2}},vertexShader:`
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
      float v = clamp((acc / 16.0 - ${Tf.toFixed(1)}) / ${Rf.toFixed(1)}, 0.0, 1.0);
      // Two-byte fixed point in R (high) and G (low).
      float hi = floor(v * 255.0) / 255.0;
      float lo = fract(v * 255.0);
      gl_FragColor = vec4(hi, lo, 0.0, 1.0);
    }`},Bi=class extends Kt{constructor(e,a={}){super(),this.needsSwap=!1,this.renderer=e,this.enabled=!0,this.key=a.key??.11,this.compensation=a.compensation??0,this.tauUp=a.tauUp??1.2,this.tauDown=a.tauDown??.6,this.minExposure=.02,this.maxExposure=1e7,this.absExposure=null,this.follower=null,this.glare=0,this.adaptLuminance=1e3,this._readPre=1,this._lastSet=null,this.target=new ga.WebGLRenderTarget(Po,cs,{type:ga.UnsignedByteType,depthBuffer:!1}),this.quad=new ta(new ga.ShaderMaterial(U2)),this.pixels=new Uint8Array(Po*cs*4),this.weights=this._meterWeights(),this.average=null,this.pending=!1,this.frame=0,this.lastTime=performance.now()}_meterWeights(){let e=new Float32Array(Po*cs);for(let a=0;a<cs;a++)for(let o=0;o<Po;o++){let s=(o+.5)/Po-.5,r=(a+.5)/cs,n=Math.exp(-(s*s)/.18),i=r<.66?1:1-.7*(r-.66)/.34;e[a*Po+o]=n*i}return e}reset(){this.average=null,this.absExposure=null,this.follower=null}render(e,a,o){let s=performance.now(),r=Math.min(.25,(s-this.lastTime)/1e3);if(this.lastTime=s,!this.pending&&this.frame++%3===0){let n=this.quad.material;n.uniforms.tDiffuse.value=o.texture,n.uniforms.uTexel.value.set(1/Po,1/cs),e.setRenderTarget(this.target),this.quad.render(e),this.pending=!0;let i=oe.uPreExposure.value;e.readRenderTargetPixelsAsync(this.target,0,0,Po,cs,this.pixels).then(()=>{this._readPre=i,this._ingest()}).catch(()=>{}).finally(()=>{this.pending=!1})}if(this.average!=null){let n=oe.uPreExposure.value;(this.absExposure==null||e.toneMappingExposure!==this._lastSet)&&(this.absExposure=this.follower=e.toneMappingExposure*n);let i=this.average/this._readPre;this.adaptLuminance=i*P2;let l=ga.MathUtils.smoothstep(Math.log10(Math.max(this.adaptLuminance,1e-9)),W2,O2),c=this.key*ga.MathUtils.lerp(N2,1,l),h=2**(-G2*ga.MathUtils.smoothstep(this.glare,_f[0],_f[1])),u=ga.MathUtils.clamp(c*2**this.compensation*h/i,this.minExposure,this.maxExposure),d=this.absExposure,f=u>d?this.tauUp:this.tauDown,p=this._snap,m=p?1:1-Math.exp(-r/f);this._snap=!1,this.absExposure=Math.exp(Math.log(d)+(Math.log(u)-Math.log(d))*m);let v=p?1:1-Math.exp(-r/I2);this.follower=Math.exp(Math.log(this.follower)+(Math.log(this.absExposure)-Math.log(this.follower))*v);let x=B2*Math.min(0,Math.log(this.absExposure)-Math.log(this.follower)),g=ga.MathUtils.clamp(this.absExposure*Math.exp(x),this.minExposure,this.maxExposure);e.toneMappingExposure=this._lastSet=g/n}}_ingest(){let e=this.pixels,a=this.weights,o=new Float32Array(Po*cs);for(let u=0;u<o.length;u++)o[u]=(e[4*u]+e[4*u+1]/255)/255*Rf+Tf;let s=Float32Array.from(o).sort(),r=s[Math.floor(s.length*.97)],n=0,i=0;for(let u=0;u<o.length;u++){let d=Math.min(o[u],r);n+=d*a[u],i+=a[u]}let l=this.average==null,c=n/i;this.average=2**c;let h=0;for(let u=0;u<o.length;u++)h+=a[u]*ga.MathUtils.smoothstep(o[u]-c,Ef[0],Ef[1]);this.glare=h/i,l&&(this._snap=!0)}setSize(){}dispose(){this.target.dispose(),this.quad.dispose()}}});import*as Ui from"./vendor/three-0.187.0/three.module.js";var V2,q2,$2,j2,Ii,Mf=he(()=>{uo();V2=.65,q2=.5,$2=-2.5,j2={uniforms:{tDiffuse:{value:null},uStrength:{value:0}},vertexShader:`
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
    }`},Ii=class extends Kt{constructor(e){super(),this.autoExposure=e,this.quad=new ta(new Ui.ShaderMaterial(j2)),this.enabled=!1}update(){let e=Math.max(this.autoExposure.enabled?this.autoExposure.adaptLuminance:1e3,1e-9),a=V2*(1-Ui.MathUtils.smoothstep(Math.log10(e),$2,q2));this.quad.material.uniforms.uStrength.value=a,this.enabled=a>.003}render(e,a,o){this.quad.material.uniforms.tDiffuse.value=o.texture,e.setRenderTarget(this.renderToScreen?null:a),this.quad.render(e)}dispose(){this.quad.dispose(),this.quad.material.dispose()}}});import{Vector2 as K2}from"./vendor/three-0.187.0/three.module.js";var pc,Cf=he(()=>{pc={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new K2(1/1024,1/512)}},vertexShader:`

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

		}`}});import*as kf from"./vendor/three-0.187.0/three.module.js";function Y2(){let t=pc.fragmentShader,e=(a,o,s)=>{a.test(t)?t=t.replace(a,o):console.warn(`fxaa: FXAAShader changed; ${s} stays at three's default`)};return e(/float\s+_SubpixelBlending\s*=\s*[0-9.]+\s*;/,"uniform float _SubpixelBlending;","subpixel blending"),e(/#define EDGE_STEP_COUNT 6\s*#define EDGE_GUESS 8\.0\s*#define EDGE_STEPS [^\n]*/,`#define EDGE_STEP_COUNT 10
#define EDGE_GUESS 12.0
#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 4.0, 8.0`,"the edge search"),{name:"FXAA",uniforms:{tDiffuse:{value:null},resolution:{value:new kf.Vector2(1/1024,1/512)},_SubpixelBlending:{value:.5}},vertexShader:pc.vertexShader,fragmentShader:X2+t}}var X2,Vi,Lf=he(()=>{Cf();uc();X2=`
precision highp float;
precision highp int;
precision highp sampler2D;
`;Vi=class extends _r{constructor({subpixel:e=.5}={}){super(Y2()),this.material.name="fxaa",this.uniforms._SubpixelBlending&&(this.uniforms._SubpixelBlending.value=e)}get subpixel(){return this.uniforms._SubpixelBlending?.value??1}set subpixel(e){this.uniforms._SubpixelBlending&&(this.uniforms._SubpixelBlending.value=e)}setSize(e,a){this.uniforms.resolution.value.set(1/e,1/a)}}});function Ff(t){let e=Z2(t),a=new Map,o=(f,p)=>{a.has(f)||a.set(f,[]),a.get(f).push(p)},s=e.replace(/\\\r?\n/g," ").split(`
`),r=[];for(let f of s){let p=/^\s*#\s*define\s+([A-Za-z_]\w*)(\([^)]*\))?\s*(.*)$/.exec(f);p&&o(p[1],p[3]),/^\s*#/.test(f)||r.push(f)}let n=r.join(`
`),i=0,l=-1,c=null;for(let f=0;f<n.length;f++){let p=n[f];if(p==="{"){if(i===0){let m=n.slice(Math.max(0,f-400),f),v=/([A-Za-z_]\w*)\s*\([^(){};]*\)\s*$/.exec(m);c=v?v[1]:null,l=f}i++}else p==="}"&&(i--,i===0&&c&&(o(c,n.slice(l,f+1)),c=null))}let h=new Set(["main"]),u=["main"],d="";for(;u.length;)for(let f of a.get(u.pop())||[]){d+=`${f}
`;for(let p of f.match(/[A-Za-z_]\w*/g)||[])a.has(p)&&!h.has(p)&&(h.add(p),u.push(p))}return d}function J2(t,e,a,o){let s=a.program,r=t.getProgramParameter(s,t.ACTIVE_UNIFORMS),n=Ff(t.getShaderSource(a.vertexShader)||""),i=Ff(t.getShaderSource(a.fragmentShader)||""),l=[],c=0,h=0,u=0;for(let d=0;d<r;d++){let f=t.getActiveUniform(s,d),p=e.get(f.type);if(!p)continue;let m=f.name.replace(/\[0\]$/,""),v=m.split(".").pop().replace(/\[\d+\]/g,""),x=new RegExp(`\\b${v}\\b`),g=[];x.test(n)&&g.push("vertex"),(x.test(i)||!g.length)&&g.push("fragment"),l.push({name:m,type:p,size:f.size,stages:g}),u+=f.size,g.includes("vertex")&&(c+=f.size),g.includes("fragment")&&(h+=f.size)}return l.sort((d,f)=>d.name.localeCompare(f.name)),{name:o||a.name||"(unnamed)",id:a.id,total:u,vertex:c,fragment:h,samplers:l}}function Df(t,e=new Map,a=[]){let o=t.getContext(),s=new Map;for(let[l,c]of a){let h=c&&t.properties.get(c).programs;if(!h)continue;let u=`${l.name||l.type} / ${c.name||c.type}`;for(let d of h.values())s.has(d)||s.set(d,u)}let r=new Map;for(let l of Q2)o[l]!==void 0&&r.set(o[l],l);for(let l of t.info.programs)!l.program||e.has(l.cacheKey)||o.getProgramParameter(l.program,o.LINK_STATUS)&&e.set(l.cacheKey,J2(o,r,l,s.get(l)));let n=[...e.values()].sort((l,c)=>c.total-l.total||c.fragment-l.fragment||l.name.localeCompare(c.name)),i={total:0,vertex:0,fragment:0};for(let l of n)for(let c in i)i[c]=Math.max(i[c],l[c]);return{programs:n,max:i,limits:{fragment:o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),vertex:o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),combined:o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS)}}}var Q2,Z2,Hf=he(()=>{Q2=["SAMPLER_2D","SAMPLER_3D","SAMPLER_CUBE","SAMPLER_2D_SHADOW","SAMPLER_2D_ARRAY","SAMPLER_2D_ARRAY_SHADOW","SAMPLER_CUBE_SHADOW","INT_SAMPLER_2D","INT_SAMPLER_3D","INT_SAMPLER_CUBE","INT_SAMPLER_2D_ARRAY","UNSIGNED_INT_SAMPLER_2D","UNSIGNED_INT_SAMPLER_3D","UNSIGNED_INT_SAMPLER_CUBE","UNSIGNED_INT_SAMPLER_2D_ARRAY"],Z2=t=>t.replace(/\/\*[\s\S]*?\*\//g," ").replace(/\/\/[^\n]*/g,"")});var Dt,yo=he(()=>{Dt=`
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
`});var Ie,mc,Ha,Fs=he(()=>{yo();lo();as();Ie=t=>Number.isInteger(t)?t.toFixed(1):String(t),mc=Dt+ss+`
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
uniform vec4 uWaveClock[${Jo}];  // the sea clock's breakpoints (u_k, tau_k, s_k, 1 / s_k), oldest first (crest.js seaClock)
uniform vec4 uWaveFoamWater;      // the water's foam (waterCondition.js waterFoam): residual yield, residual lifetime (s), foam persistence over the default water's
uniform float uWaveFoamCarry[${$a}];   // residual foam flux the bores carry in (m^3 of air / s / m of beach) at travel times ${dn} (k / ${$a-1})^2 s from the waterline (WaveField.carriedFoam)
uniform vec2 uWaveClockN;         // breakpoints in use (>= 1), the travel time seaward of which the far rule applies (crestCountAt)

const float WV_PI = 3.14159265;
const float WV_G = ${Ie(Se.G)};
const float WV_HS = ${Ie(Se.HS)};
const float WV_H0_MEAN = ${Ie(Se.H0_MEAN)};
const float WV_L0 = ${Ie(Qo.L0)};
const float WV_GAMMA_B = ${Ie(Se.GAMMA_B)};
const float WV_GAMMA_S = ${Ie(Se.GAMMA_S)};
// Breaking levels: WV_LEVEL_MIN x ratio^i, i = 0..7 (crest.js WAVE.LEVELS).
const float WV_LEVEL_MIN = ${Ie(Se.LEVEL_MIN)};
const float WV_LEVEL_MAX = ${Ie(Se.LEVELS[7])};
const float WV_LEVEL_LOGR = ${Ie(Math.log(Se.LEVEL_RATIO))};
const float WV_PERIOD_MEMORY = ${Ie(Se.PERIOD_MEMORY)};
const float WV_SETUP = ${Ie(Qo.setup)};
const float WV_BEAT = ${Ie(Qo.beat)};
const float WV_RUNUP_INC = ${Ie(.5*Se.R2_C*Se.INC_C*Se.BEACH_SLOPE)};
const float WV_SWASH_LO = ${Ie(Se.SWASH_LOW*Qo.swash)};
const float WV_SURF_DEPTH = ${Ie(Se.SURF_DEPTH)};
const float WV_PEAK = ${Ie(Se.SWASH_PEAK)};
const float WV_DUR = ${Ie(Se.SWASH_DUR)};
const float WV_MIN_T = ${Ie(Se.SWASH_MIN_T)};
const vec2 WV_PLUNGE_XI = vec2(${Se.PLUNGE_XI.map(Ie).join(", ")});
const float WV_PLUNGE_FACE = ${Ie(Se.PLUNGE_FACE)};
const float WV_SEC_L = ${Ie(Se.SECTION[0])};
const vec4 WV_SEC = vec4(${Se.SECTION.slice(1,5).map(Ie).join(", ")});   // peel speeds, peak delay, longest delay
const vec2 WV_SEC_DEPTH = vec2(${Se.SECTION_DEPTH.map(Ie).join(", ")});
const float WV_SEC_EARLY = ${Ie(Se.SECTION[5])};
const float WV_SEC_HAND = ${Ie(Se.SECTION_HAND)};
const vec3 WV_SQUASH = vec3(${Se.SQUASH.map(Ie).join(", ")});
const float WV_BEACH_SLOPE = ${Ie(Se.BEACH_SLOPE)};
// Foam from breaking (crest.js FOAM): entrainment share and plume depth over
// H (spilling, plunging), bubble rise speed (m/s), reduced optical depth per
// m of air, residual-foam yield and lifetime (s; the water's condition's,
// uWaveFoamWater), surf water's beam attenuation (/m).
const vec2 WV_FOAM_ENTRAIN = vec2(${st.ENTRAIN.map(Ie).join(", ")});
const vec2 WV_FOAM_PLUME = vec2(${st.PLUME.map(Ie).join(", ")});
const float WV_FOAM_RISE = ${Ie(st.RISE)};
const float WV_FOAM_OPT = ${Ie((1-st.ASYM)*1.5/st.BUBBLE)};
#define WV_FOAM_YIELD uWaveFoamWater.x
#define WV_FOAM_LIFE uWaveFoamWater.y
// The stranded foam's crest window (crest.js STRAND_CRESTS).
const int WV_STRAND_CRESTS = ${gi};
const int WV_STRAND_CRESTS_MAX = ${xi};
const float WV_STRAND_LIFE_MAX = ${Ie(wi)};
const float WV_SURF_C = ${Ie(st.SURF_C)};
const vec2 WV_FOAM_VOID = vec2(${st.VOID.map(Ie).join(", ")}) * ${Ie(st.ROLLER_AREA)};   // roller void fraction x its area over H^2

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
  float sec = smoothstep(${Ie(un[0])}, ${Ie(un[1])}, P);
  if (sec <= 0.0) return 0.0;
  float f = Q / WV_SEC_L, i = floor(f), d = 9.0;
  for (int k = -2; k <= 2; k++) {
    int c = int(i) + k;
    if (hash3i(ivec3(c, int(m), 431)) < ${Ie(G0)}) continue;
    float peak = (float(c) + 0.1 + 0.8 * hash3i(ivec3(c, int(m), 401))) * WV_SEC_L;
    float v = mix(WV_SEC.x, WV_SEC.y, hash3i(ivec3(c, int(m), 409)));
    float dq = Q - peak;
    d = min(d, WV_SEC.z * hash3i(ivec3(c, int(m), 419)) + (sqrt(dq * dq + ${Ie(fn*fn)}) - ${Ie(fn)}) / v);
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
const float WV_X0_TP = ${Ie((2*Math.PI/Se.TP)**2/Se.G)};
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
// WaveField.carriedFoam, at travel times ${dn} (k / ${$a-1})^2 s.
float wv_carriedFoam(float tau) {
  float x = min(sqrt(max(tau, 0.0) / ${Ie(dn)}), 1.0) * ${Ie($a-1)};
  int i = int(min(floor(x), ${Ie($a-2)}));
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
`,Ha=mc+`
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
`});import*as hs from"./vendor/three-0.187.0/three.module.js";var vc,zf,Ka,So,Rr,qi,Pf,Nf,Wf,Of,us=he(()=>{yo();vc=`
precision highp float;
precision highp int;
precision highp sampler2D;
`,zf=new hs.DataTexture(new Float32Array(4),1,1,hs.RGBAFormat,hs.FloatType);zf.needsUpdate=!0;Ka={uRippleTex:{value:zf},uRippleTile:{value:new hs.Vector4(0,0,1,0)},uRippleFlow:{value:1}},So=`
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
`,Rr=`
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
`,qi=`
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
`,Pf=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Nf=t=>vc+t+`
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
`,Wf=vc+Dt+`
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
`,Of=vc+`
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
`});import*as Ta from"./vendor/three-0.187.0/three.module.js";function No(t){let e=t.gpu();zt.uWaveTableBase.value.copy(e.uniforms.uWaveTableBase.value),zt.uWaveTableWidth.value.copy(e.uniforms.uWaveTableWidth.value),zt.uWaveShoreGrid.value.copy(e.shoreGrid),zt.uWaveShoreLevels.value.copy(e.shoreLevels),zt.uWaveSeaGrid.value.copy(e.seaGrid),zt.uWaveReady.value=1}function ji(t,e){zt.uWaveTide.value.set(t.tide(e),t.seepLevel(e),t.sea.energy??1,t.beachFoamSupply()),zt.uWaveFoamCarry.value.set(t.carriedFoam());let a=Do();zt.uWaveFoamWater.value.set(a.yield,a.life,a.persist,0),t.tickSea(e);let o=t.sea.clock;if(Gf!==o||Bf!==o.v){let s=zt.uWaveClock.value;for(let r=0;r<o.n;r++)s[r].fromArray(o.data,4*r);zt.uWaveClockN.value.set(o.n,Number.isFinite(o.lo)?o.lo:-1e9),Gf=o,Bf=o.v}}function If(t,e=gr()){No(e);let a=t.attributes.position,o=a.count,s=new Float32Array(o).fill(-1),[r,n]=ko;for(let i=0;i<o;i++){let l=a.getX(i),c=a.getY(i),h=a.getZ(i);if(h<r-15||h>n+15||c<-8||c>8)continue;let u=e.shoreAt(h)[3];Math.abs(l-u)>150||(s[i]=e.shoreTime(h))}t.setAttribute("aShoreT",new Ta.BufferAttribute(s,1))}var Ln,$i,zt,Gf,Bf,Wo=he(()=>{Lt();Rt();Fs();as();xr();fr();us();lo();Ln=mc+`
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
`,$i=`#define WV_VERTEX
`+Ln,zt={uWaveTime:oe.uTime,uDataAtlas:Gt.uniform,uWaveTableBase:{value:new Ta.Vector4},uWaveTableWidth:{value:new Ta.Vector4},uWaveShoreGrid:{value:new Ta.Vector3(0,1,1)},uWaveShoreLevels:{value:new Ta.Vector3(0,1,1)},uWaveSeaGrid:{value:new Ta.Vector4(1,1,1,1)},uWaveTide:{value:new Ta.Vector4(0,0,1,1)},uWaveClock:{value:Array.from({length:Jo},()=>new Ta.Vector4(0,0,1,1))},uWaveClockN:{value:new Ta.Vector2(1,-1e9)},uWaveFoamCarry:{value:new Float32Array($a)},uWaveFoamWater:{value:new Ta.Vector4(st.YIELD,st.LIFE,1,0)},uWaveReady:{value:0},...Ka};Gf=null,Bf=-1});function Uf({cx:t,cz:e,bounds:a,nTheta:o,nR:s,s0:r,density:n}){let[i,l,c,h]=a,u=8192,d=new Float64Array(u+1);for(let b=0;b<u;b++){let S=(b+.5)/u*Ki,M=eb(Math.cos(S),Math.sin(S));d[b+1]=d[b]+n(M)}let f=d[u];for(let b=0;b<=u;b++)d[b]/=f;let p=new Float64Array(o),m=0;for(let b=0;b<o;b++){let S=b/o;for(;m<u-1&&d[m+1]<S;)m++;let M=(S-d[m])/Math.max(1e-12,d[m+1]-d[m]);p[b]=(m+M)/u*Ki}let v=new Float64Array(o),x=new Float64Array(o),g=new Float64Array(o),w=new Float64Array(o);for(let b=0;b<o;b++){let S=Math.cos(p[b]),M=Math.sin(p[b]);v[b]=S,x[b]=M;let A=1/0;S>1e-9?A=Math.min(A,(c-t)/S):S<-1e-9&&(A=Math.min(A,(i-t)/S)),M>1e-9?A=Math.min(A,(h-e)/M):M<-1e-9&&(A=Math.min(A,(l-e)/M)),g[b]=A;let T=Math.log(2*A/r)/s;for(let C=0;C<40;C++)T=Math.asinh(A*T/r)/s;w[b]=T}return{cx:t,cz:e,bounds:a,nTheta:o,nR:s,s0:r,phi:p,cos:v,sin:x,rmax:g,b:w,radius:(b,S)=>r/w[b]*Math.sinh(w[b]*S),cdf:d}}function eb(t,e){let a=Math.atan2(t,-e)*180/Math.PI;return a<0?a+360:a}function Vf(t,e,a,o,s,r){let{cx:n,cz:i,nTheta:l,nR:c,s0:h,b:u,cdf:d}=t,f=c+1,p=d.length-1,[m,v,x,g]=a,w=(x-m)/o,y=(g-v)/s,b=p/Ki,S=1/h;for(let M=0;M<s;M++){let A=v+(M+.5)*y-i,T=A*A;for(let C=0;C<o;C++){let B=m+(C+.5)*w-n,H=Math.sqrt(B*B+T),$=Math.atan2(A,B);$<0&&($+=Ki);let U=$*b,P=U>=p?p-1:U|0,X=(d[P]+(d[P+1]-d[P])*(U-P))*l,V=X|0,q=X-V;V>=l&&(V-=l);let j=V+1===l?0:V+1,Q=u[V],se=u[j],W=Math.asinh(H*Q*S)/Q,F=Math.asinh(H*se*S)/se;W>c&&(W=c),F>c&&(F=c);let L=W|0;L>c-1&&(L=c-1);let G=F|0;G>c-1&&(G=c-1);let R=V*f+L,z=j*f+G,_=e[R]+(e[R+1]-e[R])*(W-L),E=e[z]+(e[z+1]-e[z])*(F-G);r(M*o+C,_+(E-_)*q)}}}var Ki,qf=he(()=>{Ki=Math.PI*2});function Qi(t){let e=t.toward*Math.PI/180,a=t.kmh/3.6;return[a*Math.sin(e),-a*Math.cos(e)]}function $f(){let t=Ht,e=Math.sqrt((t.R_TOP-t.R_GROUND)*(t.R_TOP+t.R_GROUND));return`
#define PI 3.14159265358979
#define R_GROUND ${je(t.R_GROUND)}
#define R_TOP ${je(t.R_TOP)}
#define H_TOP_RHO ${je(e)}
#define RAY_SCA ${Xi(t.RAY_SCA)}
#define RAY_H ${je(t.RAY_H)}
#define MIE_SCA ${je(t.MIE_SCA)}
#define MIE_EXT ${je(t.MIE_EXT)}
#define MIE_H ${je(t.MIE_H)}
#define MIE_G ${je(t.MIE_G)}
#define OZONE_ABS ${Xi(t.OZONE_ABS)}
#define OZONE_C ${je(t.OZONE_C)}
#define OZONE_W ${je(t.OZONE_W)}
#define FOG_EXT ${Xi(gc())}
#define FOG_SCA ${Xi(gc().map(a=>a*t.FOG_ALBEDO))}
#define FOG_H ${je(t.FOG_H)}
#define FOG_W1 ${je(t.FOG_W1)}
#define FOG_ZI ${je(t.FOG_ZI)}
#define FOG_DZ ${je(t.FOG_DZ)}
#define FOG_G ${je(t.FOG_G)}
#define FOG_AUR_G ${je(t.FOG_AUR_G)}
#define FOG_AUR_W ${je(t.FOG_AUR_W)}
#define FOG_BACK_G ${je(t.FOG_BACK_G)}
#define FOG_BACK_W ${je(t.FOG_BACK_W)}
#define FOG_LAND ${je(t.FOG_LAND)}
#define SPRAY_EXT ${je(t.SPRAY_EXT)}
#define SPRAY_H ${je(t.SPRAY_H)}
#define GROUND_ALBEDO ${je(t.GROUND_ALBEDO)}
#define SUN_E ${je(t.SUN_ILLUMINANCE)}
#define SUN_RADIUS ${je(t.SUN_ANGULAR_RADIUS)}
#define CLOUD_EXT ${je(Ze.EXT)}
#define CLOUD_ALBEDO ${je(Ze.ALBEDO)}
#define CI_BASE ${je(Ze.CI_BASE)}
#define CI_TOP ${je(Ze.CI_TOP)}
#define CI_EXT ${je(Ze.CI_EXT)}
#define CLOUD_EVOLVE_DETAIL ${je(Ze.EVOLVE_DETAIL)}
#define SUN_EDGE_WANDER ${je(Yi.wander)}
#define CLOUD_OUTLINE_SLIDE ${je(Ze.BOIL/Ze.EVOLVE)}
#define CLOUD_BREATH_AMP ${je(Ze.BREATH_AMP)}
#define CLOUD_THIN ${je(Ze.THIN)}
#define CLOUD_RAG_VAR ${je(Ze.RAG_VAR)}
#define NUM_BANKS ${fo.length}
#define NUM_CIRRUS ${Hs.length}
`}function gc(){return[680,550,440].map(t=>Ht.FOG_EXT*(550/t)**Ht.FOG_ANGSTROM)}function tb(t){let e=Ht;return e.FOG_W1*Math.exp(-t/e.FOG_H)+(1-e.FOG_W1)/(1+Math.exp(Math.min((t-e.FOG_ZI)/e.FOG_DZ,60)))}function ab(t,e){let a=Ht,o=Math.exp(-t/a.RAY_H),s=Math.exp(-t/a.MIE_H),r=Math.max(0,1-Math.abs(t-a.OZONE_C)/a.OZONE_W),n=tb(t)*e,i=gc();return[0,1,2].map(l=>a.RAY_SCA[l]*o+a.MIE_EXT*s+a.OZONE_ABS[l]*r+i[l]*n)}function xc(t,e,a=1){let o=Ht,s=o.R_GROUND+t,r=(s*e)**2-t*(2*o.R_GROUND+t);if(e<0&&r>=0)return[0,0,0];let n=(o.R_TOP-s)*(o.R_TOP+s)+(s*e)**2,i=-s*e+Math.sqrt(Math.max(0,n)),l=2e3,c=[0,0,0];for(let h=0;h<l;h++){let u=h/l,d=(h+1)/l,f=i*u*u,p=i*d*d,m=.5*(f+p),v=Math.sqrt(m*m+2*s*e*m+s*s)-o.R_GROUND,x=ab(v,a);for(let g=0;g<3;g++)c[g]+=x[g]*(p-f)}return c.map(h=>Math.exp(-h))}var Ht,fo,Yi,Ds,Ze,Hs,je,Xi,Oo=he(()=>{Lt();Ht={R_GROUND:636e4,R_TOP:646e4,RAY_SCA:[5802e-9,13558e-9,331e-7],RAY_H:8e3,MIE_SCA:12e-6,MIE_EXT:13e-6,MIE_H:1200,MIE_G:.76,OZONE_ABS:[16e-7,175e-8,3e-7],OZONE_C:25e3,OZONE_W:15e3,FOG_EXT:2e-4,FOG_ANGSTROM:.4,FOG_ALBEDO:.97,FOG_H:90,FOG_W1:.35,FOG_ZI:800,FOG_DZ:150,FOG_G:.75,FOG_AUR_G:.95,FOG_AUR_W:.18,FOG_BACK_G:-.5,FOG_BACK_W:.1,MORNING_HAZE:.5,FOG_LAND:.4,HAZE_WIND:.035,SPRAY_WIND:.08,WIND_LOADING_RANGE:[.6,2.5],SPRAY_EXT:6e-4,SPRAY_H:28,SHAFT_GAIN:4,GROUND_ALBEDO:.08,SUN_ILLUMINANCE:tn,SUN_ANGULAR_RADIUS:.004654},fo=[{name:"sun",cx:-8034,cz:4137,len:3500,wid:4e3,angle:146,base:830,top:1050,coverage:.82,density:1,scale:1.2,seed:4,roll:236,stretch:3,rolls:1,flat:.85,ragged:.5,boil:1,sway:60,swayPeriod:1200,phase:.75},{name:"nw",type:"cumulus",cx:-18018,cz:-12628,len:9e3,wid:4e3,angle:215,base:750,top:3800,coverage:.8,density:1,scale:1,seed:1,roll:0,stretch:1,rolls:0,flat:0,ragged:1,boil:1.5,sway:500,swayPeriod:2400,phase:0},{name:"w",type:"cumulus",cx:-29940,cz:2093,len:8e3,wid:4e3,angle:176,base:800,top:4500,coverage:.8,density:1,scale:1.1,seed:3,roll:0,stretch:1,rolls:0,flat:0,ragged:1,boil:1.5,sway:500,swayPeriod:2700,phase:0},{name:"congestus",type:"cumulus",cx:-24432,cz:-8893,len:2600,wid:2200,angle:200,base:800,top:5e3,coverage:.95,density:1,scale:1.1,seed:9,roll:0,stretch:1,rolls:1,flat:0,ragged:.15,boil:1.5,sway:200,swayPeriod:2600,phase:0},{name:"humilis",type:"cumulus",cx:-10876,cz:-5071,len:6e3,wid:2500,angle:205,base:650,top:1500,coverage:.55,density:1,scale:.45,seed:7,roll:0,stretch:1,rolls:0,flat:0,ragged:1,boil:1.5,sway:300,swayPeriod:2e3,phase:0},{name:"sw",type:"cumulus",cx:-20944,cz:26792,len:7e3,wid:4e3,angle:128,base:800,top:4e3,coverage:.8,density:1,scale:1,seed:5,roll:0,stretch:1,rolls:0,flat:0,ragged:1,boil:1.5,sway:500,swayPeriod:3e3,phase:0},{name:"south",cx:-2500,cz:9500,len:6500,wid:2800,angle:120,base:380,top:700,coverage:.7,density:.7,scale:1.4,seed:2,roll:120,stretch:2,rolls:.2,flat:.8,ragged:1,boil:1,sway:400,swayPeriod:2e3}],Yi={offset:46,ragged:30,width:15,side:1,boil:3,wander:1},Ds={el0:6,el1:16,cover:.85,shaftGain:0},Ze={EXT:.045,ALBEDO:.985,WIND:{kmh:2.5,toward:65},U10_DEFAULT:3,CI_COUPLING:.15,EVOLVE_WIND:.25,EVOLVE_WIND_RANGE:[.8,1.8],EVOLVE:15e-5,EVOLVE_DETAIL:3.2,BREATH_AMP:.08,BREATH_PERIOD:600,THIN:2.5,RAG_VAR:.5,BOIL:4e-5,CI_BASE:8700,CI_TOP:9400,CI_EXT:6e-4,CI_WIND:{kmh:3,toward:80},CI_SWAY:2500,CI_SWAY_PERIOD:3600},Hs=[{az:160,dist:3e3,len:6e4,wid:6e3,angle:250,density:.45,hook:.15,bend:700,seg:14e3,veil:0,bars:0,look:1},{az:228,dist:25e3,len:11e3,wid:4500,angle:75,density:1,hook:.9,bend:1500,seg:9e3,veil:0,bars:0,look:1},{az:186,dist:3e4,len:1e4,wid:5e3,angle:62,density:.8,hook:.5,bend:1500,seg:9e3,veil:0,bars:0,look:1},{az:335,dist:27e3,len:14e3,wid:4e3,angle:48,density:.85,hook:.35,bend:1500,seg:9e3,veil:0,bars:0,look:1},{az:236,dist:55e3,len:22e3,wid:2e4,angle:236,density:.22,hook:0,bend:0,seg:3e4,veil:.85,bars:0,look:1},{az:72,dist:3e4,len:12e3,wid:4500,angle:30,density:.75,hook:.6,bend:1500,seg:9e3,veil:0,bars:0,look:1},{az:237,dist:67e3,len:17e3,wid:2e4,angle:236,density:1,hook:0,bend:0,seg:2e4,veil:0,bars:1,look:.4}];je=t=>{let e=Number(t).toPrecision(8);return e.includes(".")||e.includes("e")?e:e+".0"},Xi=t=>`vec3(${je(t[0])}, ${je(t[1])}, ${je(t[2])})`});var jf,Zi,wc,bc,yc=he(()=>{Oo();jf=fo.filter(t=>t.type!=="cumulus"),Zi=Math.min(...jf.map(t=>t.base))-60,wc=Math.max(...jf.map(t=>t.top))+60,bc=`
#define DOME_LOW 0.6
#define CU_WARP 300.0
#define ST_WARP 350.0
#define SE_WARP 60.0
#define LOW_MIN ${Zi.toFixed(1)}
#define LOW_MAX ${wc.toFixed(1)}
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
`});var za,zs=he(()=>{yc();Oo();za=`
#ifndef BEACH_CLOUD_SHADOW
#define BEACH_CLOUD_SHADOW
uniform sampler2D uCloudShadowMap;
uniform mat4 uCloudShadowMatrix;
float cloudShadow(vec3 worldPos) {
  vec4 c = uCloudShadowMatrix * vec4(worldPos, 1.0);
  vec4 od = texture(uCloudShadowMap, c.xy);
  float h = worldPos.y + dot(worldPos.xz, worldPos.xz) * ${(.5/Ht.R_GROUND).toExponential(6)};
  float f = (h - ${Zi.toFixed(1)}) * ${(3/(wc-Zi)).toExponential(6)};
  float o;
  if (f <= 0.0) o = od.r;
  else if (f < 1.0) o = mix(od.r, od.g, f);
  else if (f < 2.0) o = mix(od.g, od.b, f - 1.0);
  else if (f < 3.0) o = mix(od.b, od.a, f - 2.0);
  else o = od.a * clamp((${Ze.CI_TOP.toFixed(1)} - h) / ${(Ze.CI_TOP-Ze.CI_BASE).toFixed(1)}, 0.0, 1.0);
  vec2 e = smoothstep(vec2(0.0), vec2(0.05), c.xy) * smoothstep(vec2(1.0), vec2(0.95), c.xy);
  return exp(-o * e.x * e.y);
}
#endif
`});var Pa,Ps=he(()=>{Pa=`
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
`});import*as Ji from"./vendor/three-0.187.0/three.module.js";function Ra(t){Object.assign(t.uniforms,Xf);let e=Ji.ShaderChunk.shadowmap_pars_fragment,a=e.indexOf(`#if defined( SHADOWMAP_TYPE_PCF )

		float getShadow(`),o=a>=0?a:e.search(/#if defined\( SHADOWMAP_TYPE_PCF \)\s*float getShadow\(/),s=e.indexOf("#elif defined( SHADOWMAP_TYPE_VSM )",o);if(o<0||s<0)return;let r=e.slice(0,o)+`#if defined( SHADOWMAP_TYPE_PCF )
`+ob+`
`+e.slice(s);t.fragmentShader=t.fragmentShader.replace("#include <shadowmap_pars_fragment>",r)}function sb(t){if(!t||!t.shadow||!t.shadow.camera)return;let e=t.shadow.camera;Xf.uPCSSParams.value.set(e.far-e.near,e.right-e.left,0,1)}function el(t,e){(!Ar||!Ar.parent)&&(Ar=null,e.traverse(a=>{!Ar&&a.isDirectionalLight&&a.castShadow&&(Ar=a)})),sb(Ar)}var Xf,Kf,ob,Ar,Go=he(()=>{Xf={uPCSSParams:{value:new Ji.Vector4(1,1,0,0)}},Kf=Math.tan(.265*Math.PI/180),ob=`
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
  vec2 rs = vec2(max(DMAX * ${Kf.toFixed(6)} / mPerUV, 1.5 * texel.x));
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
  float w = max(2.0 * d * ${Kf.toFixed(6)} / mPerUV, 1.2 * texel.x);
  shadow = 0.0;
  for (int i = 0; i < 12; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, 12, phi) * 0.5 * w, shadowCoord.z));
  return mix(1.0, shadow / 12.0, shadowIntensity * gPCSSWeight);
}
`;Ar=null});import*as Mr from"./vendor/three-0.187.0/three.module.js";function Na(){return{uSunDir:oe.uSunDir,uCloudShadowMap:oe.uCloudShadowMap,uCloudShadowMatrix:oe.uCloudShadowMatrix,uHeightMap:oe.uHeightMap,uHeightBounds:oe.uHeightBounds}}function Oa(t,e=null){let a=Mr.ShaderChunk.lights_fragment_begin,o=a.indexOf("#if ( NUM_SUN_LIGHTS > 0 )"),s=a.indexOf("#if ( NUM_RECT_AREA_LIGHTS > 0 )"),r=a.slice(o,s).replace(/getDirectionalLightInfo\( directionalLight, directLight \);/,`$&
		directLight.color *= ${t};`).replace(/getSunLightInfo\( sunLight, directLight \);/,`$&
		directLight.color *= ${t};`);return e&&(r=r.replaceAll("RE_Direct( directLight, geometryPosition, geometryNormal,",`RE_Direct( directLight, geometryPosition, ${e},`)),a.slice(0,o)+r+a.slice(s)}function Fn({name:t,roughness:e=.8,side:a=Mr.FrontSide}={}){let o=new Mr.MeshStandardMaterial({color:16777215,roughness:e,metalness:0,side:a,vertexColors:!0});return o.name=t,o.onBeforeCompile=s=>{Object.assign(s.uniforms,Na()),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
${Wa}`).replace("#include <lights_fragment_begin>",`float propSun = cloudShadow(vSunWPos);
if (propSun > 0.0) propSun *= terrainShadow(vSunWPos, normalize(vSunWNrm) * (gl_FrontFacing ? 1.0 : -1.0), uSunDir);
${Oa("propSun")}`),Ra(s)},o.customProgramCacheKey=()=>`beach-sunlit-color-${a}-v2`,o}var Wa,Bo=he(()=>{Lt();zs();Ps();Go();Wa=`
#ifndef BEACH_SUN_DIR
#define BEACH_SUN_DIR
uniform vec3 uSunDir;
#endif
${za}
${Pa}
`});import*as Sc from"./vendor/three-0.187.0/three.module.js";var Yf,Cr,rb,mt,aa=he(()=>{Yf={SAND_DRY:"#C8B48E",SAND_WET:"#8A7A60",SAND_HEAVY:"#4A4440",SAND_PALE:"#D6C6A2",ROCK_GREY:"#9C948A",ROCK_WARM:"#B8A58C",ROCK_DARK:"#5A5550",LICHEN_O:"#C08A3E",LICHEN_B:"#2E2C2A",BLUFF:"#B08A5E",BLUFF_DARK:"#8A6644",BLUFF_PALE:"#C8A878",SCRUB:"#4A4E31",SAGE:"#616959",ICE_G:"#4B5D30",ICE_R:"#8A4436",SCRUB_OLIVE:"#5E5A34",SCRUB_BROWN:"#6A5236",SCRUB_GOLD:"#86704A",SCRUB_GREY:"#66684F",SCRUB_DARK:"#3A4128",GRASS_G1:"#3F5530",GRASS_G2:"#485B34",GRASS_GOLD:"#A28B5D",GRASS_TAN:"#95815D",CANYON:"#2F3E2A",DIRT:"#8E7656",ASPHALT:"#4A4A4C",LINE_Y:"#D8A830",LINE_W:"#E0E0D8",WRACK:"#3A3222",ALGAE:"#3E4A2E"},Cr=t=>new Sc.Color(Yf[t]),rb=t=>{let e=new Sc.Color(t);return`vec3(${e.r.toFixed(5)}, ${e.g.toFixed(5)}, ${e.b.toFixed(5)})`},mt=Object.entries(Yf).map(([t,e])=>`#define C_${t} ${rb(e)}`).join(`
`)});var Qf,kr,tl=he(()=>{Qf={SUN:.64,SKY:.72},kr=`
#define CANOPY_SUN ${Qf.SUN.toFixed(3)}
#define CANOPY_SKY ${Qf.SKY.toFixed(3)}
`});import*as xa from"./vendor/three-0.187.0/three.module.js";function ep(t){let e=Math.ceil((ea[1]-ea[0])/ds),a=Math.ceil((Ns[1]-Ns[0])/ds),o=new Float32Array(e*a),s=new Float32Array(e*a);for(let i of t){let[l,c]=i.a,[h,u]=i.b,d=i.y0+i.R-i.ground0,f=i.y1+i.R-i.ground1,p=Math.max(d,f)*6+i.R*3+.5,m=Math.min(c,u)-p,v=Math.max(c,u)+p,x=h-l,g=u-c,w=x*x+g*g,y=Math.sqrt(w);for(let b=Math.max(0,Math.floor((m-ea[0])/ds));b<=Math.min(e-1,Math.ceil((v-ea[0])/ds));b++){let S=ea[0]+(b+.5)*ds,M=Ft.at(S),A=Ft.d(S),T=1/Math.sqrt(1+A*A),C=Math.min(l,h)-p,B=Math.max(l,h)+p,H=(C-M)*T,$=(B-M)*T;for(let U=Math.max(0,Math.floor((H-Ns[0])/ds));U<=Math.min(a-1,Math.ceil(($-Ns[0])/ds));U++){let P=Ns[0]+(U+.5)*ds,V=M+P/T-l,q=S-c,j=(V*x+q*g)/w,Q=Math.min(1,Math.max(0,j)),se=V-x*Q,W=q-g*Q,F=Math.sqrt(se*se+W*W),L=d+(f-d)*Q;if(L<=.02)continue;let G=Math.max(0,-j,j-1)*y,R=Math.exp(-((G/(1.2*i.R+.1))**2)),z=Math.max(F-.75*i.R,.02),_=Math.atan2(L,z),E=.5*Math.sin(_)**2*R;F<.75*i.R&&(E=Math.max(E,.85*R));let k=b+U*e;o[k]=1-(1-o[k])*(1-E);let O=se*Zf[0]+W*Zf[1],K=Math.max(F-i.R,0),ee=O>0?.5*L*Math.exp(-K/(2.2*L+.2)):.3*L*Math.exp(-K/(.8*L+.1));s[k]=Math.max(s[k],ee*R*Math.min(1,F/(.6*i.R+.001)))}}}let r=new Uint8Array(e*a*2);for(let i=0;i<e*a;i++)r[i*2]=Math.round(Math.min(1,o[i])*255),r[i*2+1]=Math.round(Math.min(1,s[i]/Jf)*255);let n=new xa.DataTexture(r,e,a,xa.RGFormat,xa.UnsignedByteType);return n.minFilter=xa.LinearFilter,n.magFilter=xa.LinearFilter,n.generateMipmaps=!1,n.wrapS=n.wrapT=xa.ClampToEdgeWrapping,n.colorSpace=xa.NoColorSpace,n.needsUpdate=!0,Dn.uContactMap.value=n,n}var ds,Ns,Jf,Zf,Dn,al,ol=he(()=>{Rt();ds=.25,Ns=[0,64],Jf=.6,Zf=[Math.sin(70*Math.PI/180),-Math.cos(70*Math.PI/180)],Dn={uContactMap:{value:null},uContactBounds:{value:new xa.Vector4(ea[0],Ns[0],ea[1],Ns[1])}},al=`
#ifndef BEACH_CONTACT
#define BEACH_CONTACT
uniform sampler2D uContactMap;
uniform vec4 uContactBounds;
vec2 contactAt(float s, float n) {
  vec2 uv = vec2((s - uContactBounds.x) / (uContactBounds.z - uContactBounds.x),
                 (n - uContactBounds.y) / (uContactBounds.w - uContactBounds.y));
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return vec2(0.0);
  vec2 t = texture(uContactMap, uv).rg;
  return vec2(t.r, t.g * ${Jf.toFixed(2)});
}
#endif
`});import*as _t from"./vendor/three-0.187.0/three.module.js";function sp(t,e,a,o,s){let r=new _t.DataArrayTexture(new Uint8Array([t,e,a,o,t,e,a,o]),1,1,2);return r.wrapS=r.wrapT=_t.RepeatWrapping,r.colorSpace=s?_t.SRGBColorSpace:_t.NoColorSpace,r.needsUpdate=!0,r}function rp(t){let e=t.gpu();gt.uWaveBeachGrid.value.copy(e.beachGrid)}async function cb(t){let e=await fetch(t);if(!e.ok)throw new Error(`sand texture ${t}: HTTP ${e.status}`);let a=await createImageBitmap(await e.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),o=new OffscreenCanvas(a.width,a.height),s=o.getContext("2d",{willReadFrequently:!0});s.drawImage(a,0,0);let r=s.getImageData(0,0,a.width,a.height).data;return a.close?.(),{px:r,w:o.width,h:o.height}}function tp(t,e,a,o){let s=new _t.DataArrayTexture(t,e,e,2);return s.wrapS=s.wrapT=_t.RepeatWrapping,s.magFilter=_t.LinearFilter,s.minFilter=_t.LinearMipmapLinearFilter,s.generateMipmaps=!0,s.anisotropy=o,s.colorSpace=a?_t.SRGBColorSpace:_t.NoColorSpace,s.needsUpdate=!0,s}async function ap(t,e,a){let o=c=>new URL(`${t.file}_${c}_${e}.jpg`,a).href,[s,r,n,i]=await Promise.all(["diff","disp","nor_gl","rough"].map(c=>cb(o(c)))),l=s.w;for(let c of[r,n,i])if(c.w!==l||c.h!==l)throw new Error(`sand texture ${t.file}: map sizes differ`);return{diff:s,disp:r,nor:n,rough:i,n:l}}function op(t,e,a,o){let{diff:s,disp:r,nor:n,rough:i,n:l}=t,c=e*l*l*4;for(let h=0;h<l*l*4;h+=4)a[c+h]=s.px[h],a[c+h+1]=s.px[h+1],a[c+h+2]=s.px[h+2],a[c+h+3]=r.px[h],o[c+h]=n.px[h],o[c+h+1]=n.px[h+1],o[c+h+2]=i.px[h],o[c+h+3]=255}function np({quality:t="high",renderer:e=null,base:a=nb}={}){if(sl)return sl;let o=t==="low"?"1k":"2k",s=e?Math.min(8,e.capabilities.getMaxAnisotropy()):4,r=performance.now();return sl=Promise.all([ap(Hn.dry,o,a),ap(Hn.wet,o,a)]).then(([n,i])=>{let l=n.n;if(i.n!==l)throw new Error("sand textures: the dry and wet sets differ in size");let c=new Uint8Array(l*l*4*2),h=new Uint8Array(l*l*4*2);return op(n,0,c,h),op(i,1,c,h),gt.uSandA.value=tp(c,l,!0,s),gt.uSandB.value=tp(h,l,!1,s),gt.uSandTex.value.set(1,l,0,0),{bytes:Math.round(l*l*2*4*2*4/3),res:o,ms:performance.now()-r}}),sl}var nb,Hn,ib,lb,gt,sl,fs=he(()=>{nb=new URL("./assets/textures/sand/",import.meta.url).href,Hn={dry:{file:"sand_03",size:2,hScale:.042,hMean:.56,meanLin:[.1512,.1183,.0785]},wet:{file:"damp_beach_sand_02",size:1.87,hScale:.014,hMean:.505,meanLin:[.1096,.0928,.0611]}};ib=sp(128,128,128,128,!0),lb=sp(128,128,220,255,!1),gt={uSandA:{value:ib},uSandB:{value:lb},uSandTex:{value:new _t.Vector4(0,1,0,0)},uSandPatch:{value:new _t.Vector4(0,0,0,0)},uSandUnderwater:{value:-1e4},uSandWaterEnv:{value:null},uSandWaterTile:{value:new _t.Vector4(0,0,1,0)},uSandWaterLevel:{value:new _t.Vector2(-1e4,-1e4)},uSandWaterLensRegion:{value:new _t.Vector4},uSandWaterLensTile:{value:new _t.Vector4(0,0,1,0)},uWaveBeachGrid:{value:new _t.Vector3(0,0,0)}};sl=null});var rl,Ec=he(()=>{lo();rl=ss+`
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
`});function hb(){let t=Be(4242),e=[],a=(s,r,n)=>{let i=r[0]-s[0],l=r[1]-s[1],c=Math.hypot(i,l);e.push([[s[0],s[1],i/c,l/c],[c,n.stride,n.amp,n.wl],[t()*6.28,n.age,n.depth,t()<.5?0:1]])},o=[{n:27,z0:-110,z1:120,stride:.71,amp:.35,wl:11,age:.15,depth:.014},{n:33.5,z0:-90,z1:100,stride:.66,amp:.55,wl:8,age:.7,depth:.026},{n:38,z0:-70,z1:80,stride:.76,amp:.6,wl:13,age:.9,depth:.03}];for(let s of o){let r=t()<.5;for(let n=s.z0;n<s.z1;n+=40){let i=n,l=Math.min(n+40,s.z1),c=[Ft.at(i)+s.n,i],h=[Ft.at(l)+s.n,l];r&&([c,h]=[h,c]),a(c,h,s)}}for(let[s,r,n]of[[-17,6,.6],[8,-5,.4],[23,9,.85]])a([Ft.at(s)+41,s],[Ft.at(s+r)+24,s+r],{stride:.74,amp:.25,wl:9,age:n,depth:.024});return e}var ps,ip,Lr,_c,nl,il,Ws,ll,cl,hl,ul=he(()=>{Rt();Jt();fs();Fs();us();Ec();ps=t=>Number.isInteger(t)?t.toFixed(1):String(t),ip=t=>`vec3(${t.map(ps).join(", ")})`;Lr=hb(),_c=t=>`vec4[${Lr.length}](${Lr.map(e=>`vec4(${e[t].map(a=>ps(+a.toFixed(4))).join(", ")})`).join(", ")})`,nl=Hn.dry,il=Hn.wet,Ws=Ha+So+rl+`
#ifndef BEACH_SAND
#define BEACH_SAND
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
const float SD_DRY_SIZE = ${ps(nl.size)};
const float SD_DRY_H = ${ps(nl.hScale)};
const float SD_DRY_HMEAN = ${ps(nl.hMean)};
const vec3 SD_DRY_MEAN = ${ip(nl.meanLin)};
const float SD_WET_SIZE = ${ps(il.size)};
const float SD_WET_H = ${ps(il.hScale)};
const float SD_WET_HMEAN = ${ps(il.hMean)};
const vec3 SD_WET_MEAN = ${ip(il.meanLin)};
// The onshore wind blows toward azimuth 65 deg; ripple crests lie across it.
const vec2 SD_WIND = vec2(0.9063, -0.4226);
const int SD_NTRAIL = ${Lr.length};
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
const vec4 SD_TA[${Lr.length}] = ${_c(0)};
const vec4 SD_TB[${Lr.length}] = ${_c(1)};
const vec4 SD_TC[${Lr.length}] = ${_c(2)};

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
  float hd = c.swashTex < 0.999 ? sd_texH(uSandA, SD_DRY, xz, SD_DRY_SIZE, SD_DRY_H, SD_DRY_HMEAN, lod, 11) : 0.0;
  float hw = c.swashTex > 0.001 ? sd_texH(uSandA, SD_WET, xz, SD_WET_SIZE, SD_WET_H, SD_WET_HMEAN, lod, 23) : 0.0;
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
`,ll=t=>`
material.specularColor = vec3(${t});
material.specularColorBlended = vec3(${t});
material.specularF90 = clamp(${t} / 0.005, 0.0, 1.0);`,cl=(t,e,a)=>`
if (${t} > 0.001) radiance = mix(radiance, mirrorRadiance(${e}, ${a}, material.roughness), ${t});`,hl=`outgoingLight = min(outgoingLight, vec3(3.0e4));
#include <opaque_fragment>`});var Os,dl=he(()=>{lo();Os=ss+`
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
`});var fl,pl,Tc,Fr,Dr,Rc,lp,ml,vl,cp,gl,Hr=he(()=>{Fs();zs();Ps();zr();us();os();fl=t=>Number.isInteger(t)?t.toFixed(1):String(t),pl=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
`,Tc=`
#ifndef BEACH_WATER_COLUMN
#define BEACH_WATER_COLUMN
vec3 wv_columnSigma(float turb) { return vec3(0.45, 0.09, 0.12) + turb * vec3(0.35, 0.12, 0.16); }
vec3 wv_columnTau(float turb, float z, float cosT) { return exp(-wv_columnSigma(turb) * z * (1.0 / max(cosT, 0.25) + 1.2)); }
float wv_columnMean(vec3 tau) { return dot(tau, vec3(0.25, 0.45, 0.3)); }
#endif
`,Fr=`
uniform vec4 uWaveWind[${$0}];   // kx, kz, omega, amplitude (m)
uniform vec4 uWindChop;              // x: depth limit (the chop's height at most 0.4 x depth, as 1/m) (windRipples.js)
uniform vec4 uWindSea[${zo}];      // the wind sea (windRipples.js): kx, kz, omega, slope amplitude
uniform vec4 uWindSeaTail[${zo+2>>1}];   // components i.. and the capillary tail: slope variance, upwind minus crosswind (two entries per vec4)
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
  for (int i = 0; i < ${$0}; i++) {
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
  int n = uWindSeaTail[0].x > 0.0 ? ${zo} : 0;   // (a bound the compiler cannot see: one copy of the body)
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
`,Dr=`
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
`,Rc=`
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
`,lp=`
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
`,ml=pl+Ha+Fr+So+Dr+`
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
`,vl=pl+Ha+Fr+So+Rr+qi+Dr+Rc+lp+`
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
`,cp=pl+Ha+Fr+So+Rr+qi+Dr+Rc+lp+`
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
`,gl=pl+Tc+Ha+za+Pa+Os+Fr+So+Rr+Dr+`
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

${qi}
${Rc}

// The wind's whitecaps (windRipples.js WHITECAP): foam whiteness 0..1 at p,
// which the foam pattern draws as coverage. The sea is cut into cells along
// and across the wind (uWhitecap.y m), drifting with the surface. In each
// cell's slots of uWhitecap.z s (staggered per cell) a whitecap breaks with
// a probability set so that the mean coverage is uWhitecap.x = W(U10): an
// ellipse of semi-axes ${vt.AXES.join(" and ")} of the cell (along, across the wind) at
// a random place, whose foam grows over the first ${vt.GROW} of the slot and
// shrinks linearly to nothing by its end (a ragged edge that keeps its area
// on average), fading from a white stage A to the patchy foam of stage B
// (whiteness 1 - ${vt.FADE} age). Beyond the footprint fw (m) it is the mean.
float wv_whitecap(vec2 p, float t, float fw) {
  if (uWhitecap.x <= 0.0) return 0.0;
  vec2 wd = uWindDir, wn = vec2(-wd.y, wd.x);
  vec2 q = vec2(dot(p, wd) - uWhitecap.w * t, dot(p, wn)) / uWhitecap.y;
  ivec2 ic = ivec2(floor(q));
  vec2 fr = fract(q);
  float s = t / uWhitecap.z + hash3i(ivec3(ic, 601));
  float slot = floor(s), age = s - slot;
  float c = 0.0;
  if (hash3i(ivec3(ic.x * 7 + int(slot) * 131, ic.y, 607)) < uWhitecap.x / ${fl(vt.MEAN_AREA)}) {
    // Centre: anywhere the ragged ellipse stays inside its cell.
    vec2 ax = vec2(${vt.AXES.map(fl).join(", ")});
    vec2 o = 0.5 + (vec2(hash3i(ivec3(ic, int(slot) + 613)), hash3i(ivec3(ic, int(slot) + 617))) - 0.5) * (0.98 - 2.2 * ax);
    vec2 d = (fr - o) / ax;
    float r2 = dot(d, d) + 0.35 * (vnoise3(vec3(q * 4.0, slot)) - 0.5);
    float size = min(age / ${fl(vt.GROW)}, 1.0) * (1.0 - age);
    float e = 0.04 + fw / uWhitecap.y;
    c = (1.0 - smoothstep(size - e, size + e, r2)) * (1.0 - ${fl(vt.FADE)} * age);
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
`});import*as Pt from"./vendor/three-0.187.0/three.module.js";function db(t,e){let a=(t-1)/2,o=e*a,s=5;for(let i=0;i<50;i++)s=Math.asinh(ub*s/o);let r=o/s,n=new Float32Array(t);for(let i=0;i<t;i++)n[i]=r*Math.sinh(s*(i/a-1));return n}function fb(t,e){let a=db(t,e),o=new Float32Array(t*t*3),s=new Float32Array(t*t),r=c=>c<t-1?a[c+1]-a[c]:a[c]-a[c-1];for(let c=0;c<t;c++)for(let h=0;h<t;h++){let u=c*t+h;o[u*3]=a[h],o[u*3+2]=a[c],s[u]=Math.max(r(h),r(c))}let n=new Uint32Array((t-1)*(t-1)*6),i=0;for(let c=0;c<t-1;c++)for(let h=0;h<t-1;h++){let u=c*t+h,d=u+1,f=u+t,p=f+1;n[i++]=u,n[i++]=f,n[i++]=d,n[i++]=d,n[i++]=f,n[i++]=p}let l=new Pt.BufferGeometry;return l.setAttribute("position",new Pt.BufferAttribute(o,3)),l.setAttribute("aSpacing",new Pt.BufferAttribute(s,1)),l.setIndex(new Pt.BufferAttribute(n,1)),l}function wl(t,{quality:e="high",mirror:a=!1}={}){let[o,s]=xl[e]||xl.high,r=t.gpu();No(t);let n={...zt,...r.uniforms,uWaveGrid:{value:r.grid},uWaveGridN:{value:r.gridN},uWaveFarGrid:{value:r.farGrid},uWaveFarN:{value:r.farN},uWaveDir:{value:r.dir},uWaveBeachGrid:{value:r.beachGrid},..._i(Ze.WIND.toward),...Cd(Ze.WIND.toward),uOrigin:{value:new Pt.Vector2},uNearPatch:{value:new Pt.Vector4},uNearGridSp:{value:s},uWaveDebug:{value:0},uSunDir:oe.uSunDir,uSunColor:oe.uSunColor,uSkyCube:{value:null},uHasSky:{value:0},uSkyFlip:{value:1},uCloudShadowMap:oe.uCloudShadowMap,uCloudShadowMatrix:oe.uCloudShadowMatrix,uHeightMap:oe.uHeightMap,uHeightBounds:oe.uHeightBounds,uHasHeightMap:{value:0},...Gs,...Ka},i=new Pt.ShaderMaterial({name:"ocean",uniforms:n,vertexShader:ml,fragmentShader:gl,defines:a?{OCEAN_MIRROR:""}:{},transparent:!0,premultipliedAlpha:!0,blending:Pt.CustomBlending,blendSrc:Pt.OneFactor,blendDst:Pt.OneMinusSrcAlphaFactor,blendSrcAlpha:Pt.OneFactor,blendDstAlpha:Pt.ZeroFactor,depthWrite:!0}),l=new Pt.Mesh(fb(o,s),i);l.name="ocean",l.frustumCulled=!1;let c=s*2;return l.onBeforeRender=(h,u,d)=>{ji(t,oe.uTime.value),n.uOrigin.value.set(Math.round(d.position.x/c)*c,Math.round(d.position.z/c)*c);let f=oe.uSkyCube.value;n.uSkyCube.value=f,n.uHasSky.value=f?1:0,n.uSkyFlip.value=f&&f.isRenderTargetTexture?1:-1,n.uHasHeightMap.value=oe.uHeightMap.value?1:0},l}var xl,ub,hp,bl=he(()=>{Lt();Hr();os();Oo();os();Wo();zr();us();xl={low:[640,.5],medium:[1024,.4],high:[1536,.3]},ub=25e3,hp=t=>(xl[t]||xl.high)[1]});import*as De from"./vendor/three-0.187.0/three.module.js";function mb(t,e=2){let a=t.mesh.geometry,{nTheta:o,nR:s}=t.grid,r=s+1,n=[];for(let p=0;p<o;p+=e)n.push(p);let i=[];for(let p=0;p<=s;p+=e)i.push(p);i[i.length-1]!==s&&i.push(s);let l=new De.BufferGeometry;for(let p of Object.keys(a.attributes))l.setAttribute(p,a.attributes[p]);let c=n.length,h=i.length,u=new Uint32Array(c*(h-1)*6),d=0;for(let p=0;p<c;p++){let m=n[p]*r,v=n[(p+1)%c]*r;for(let x=0;x<h-1;x++){let g=m+i[x],w=m+i[x+1],y=v+i[x],b=v+i[x+1];u[d++]=g,u[d++]=y,u[d++]=w,u[d++]=w,u[d++]=y,u[d++]=b}}l.setIndex(new De.BufferAttribute(u,1)),l.boundingSphere=a.boundingSphere;let f=new De.Mesh(l,t.mesh.material);return f.name="terrain-reflection",f.frustumCulled=!1,f.receiveShadow=!0,f}function up(t,{scene:e,terrain:a=null,waveField:o=null,quality:s="high",planeY:r=.3,clipY:n=0,scale:i}={}){let l=i??(s==="low"?.33:.5),c=new De.WebGLRenderTarget(4,4,{type:De.HalfFloatType,generateMipmaps:!0,minFilter:De.LinearMipmapLinearFilter,magFilter:De.LinearFilter,depthTexture:new De.DepthTexture(4,4,De.UnsignedIntType)});c.texture.name="wet-reflection";let h=new De.PerspectiveCamera;h.layers.set(Ac);let u=[];if(a&&u.push(mb(a,s==="low"?4:2)),o){let S=wl(o,{quality:"low",mirror:!0});S.name="ocean-reflection",u.push(S)}for(let S of u)S.layers.set(Ac),e.add(S);let d=new De.Vector2,f=[new De.Plane(new De.Vector3(0,1,0),-n)],p=new De.Vector3,m=new De.Vector3,v=new De.Color,x=!0,g=new De.Mesh(new De.BufferGeometry().setAttribute("position",new De.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3)),new De.ShaderMaterial({name:"mirror-depth-pack",glslVersion:De.GLSL3,uniforms:{uDepth:{value:c.depthTexture},uSize:{value:new De.Vector2},uBlock:{value:new De.Vector4}},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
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
}`,depthTest:!1,depthWrite:!1,blending:De.NoBlending,toneMapped:!1}));g.frustumCulled=!1;let w=new De.OrthographicCamera(-1,1,1,-1,0,1),y=Gs,b={target:c,camera:h,proxies:u,planeY:r,clipY:n,lastMs:0,include(...S){for(let M of S)M.traverse(A=>A.layers.enable(Ac))},set enabled(S){x=S,S||(y.uMirrorParams.value.x=0)},get enabled(){return x},update(S,M,A,T=!0){if(!x||!T||A.position.y<b.planeY+.05){y.uMirrorParams.value.x=0;return}let C=performance.now();S.getDrawingBufferSize(d);let B=Math.max(16,Math.round(d.x*l)),H=Math.max(16,Math.round(d.y*l));(c.width!==B||c.height!==H)&&c.setSize(B,H),A.updateMatrixWorld(),h.position.copy(A.position),h.position.y=2*b.planeY-A.position.y,p.set(0,0,-1).transformDirection(A.matrixWorld),p.y=-p.y,m.set(0,1,0).transformDirection(A.matrixWorld),m.y=-m.y,h.up.copy(m),h.lookAt(h.position.x+p.x,h.position.y+p.y,h.position.z+p.z),h.fov=Math.min(150,2*Math.atan(Math.tan(A.fov*Math.PI/360)*1.15)*180/Math.PI),h.aspect=A.aspect,h.near=A.near,h.far=A.far,h.updateProjectionMatrix(),h.updateMatrixWorld(),f[0].constant=-b.clipY,y.uMirrorParams.value.x=0,y.uMirrorTex.value=Mc;let $=gt.uSandPatch.value.w;gt.uSandPatch.value.w=0,gt.uSandTex.value.z=1;let U=S.getRenderTarget(),P=S.shadowMap.autoUpdate,X=S.getClearAlpha(),V=S.clippingPlanes;S.clippingPlanes=f,S.getClearColor(v),S.shadowMap.autoUpdate=!1,S.setRenderTarget(c),S.setClearColor(0,0),S.clear(),S.render(M,h),S.setRenderTarget(U),S.clippingPlanes=V,S.setClearColor(v,X),S.shadowMap.autoUpdate=P,gt.uSandPatch.value.w=$,gt.uSandTex.value.z=0,y.uMirrorTex.value=c.texture,g.material.uniforms.uSize.value.set(B,H);let q=Gt.block("mirror-depth",Math.ceil(B/4),H);g.material.uniforms.uBlock.value.copy(q),Gt.draw(S,g,w,q),y.uMirrorDepth.value.set(q.x,q.y,B,H),y.uMirrorViewProj.value.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),y.uMirrorInvViewProj.value.copy(y.uMirrorViewProj.value).invert();let j=2*Math.tan(h.fov*Math.PI/360)/H;y.uMirrorParams.value.set(1,j,Math.floor(Math.log2(Math.max(B,H)))-1,y.uMirrorParams.value.w),b.lastMs=performance.now()-C},dispose(){c.dispose(),g.geometry.dispose(),g.material.dispose();for(let S of u)S.removeFromParent()}};return b}var Ac,Mc,pb,Gs,zr=he(()=>{Lt();bl();fs();lo();dl();Ac=5,Mc=new De.DataTexture(new Uint8Array([0,0,0,0]),1,1);Mc.needsUpdate=!0;pb={get x(){return oe.uSkyCube.value?1:0},get y(){let t=oe.uSkyCube.value;return t&&t.isRenderTargetTexture?1:-1},get z(){let t=oe.uSkyCube.value,e=t&&(t.image&&t.image.width||t.source&&t.source.data&&t.source.data[0]&&t.source.data[0].width);return e?Math.log2(e):6}},Gs={uMirrorTex:{value:Mc},uMirrorDepth:{value:new De.Vector4},uDataAtlas:Gt.uniform,uMirrorViewProj:{value:new De.Matrix4},uMirrorInvViewProj:{value:new De.Matrix4},uMirrorParams:{value:new De.Vector4(0,.003,6,2500)},uMirrorSky:oe.uSkyCube,uMirrorSkyInfo:{value:pb}}});var zn,Cc=he(()=>{zn=`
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
`});var Pn,dp,fp,pp,mp,vp,yl,gp,xp,wp,bp,yp,Sp=he(()=>{Pn=`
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
`,dp=`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`,fp=(t,e)=>`
${Pn}
${e}
${t}
uniform float uRelief;
layout(location = 0) out highp vec4 txOut;
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  txOut = vec4(txErosionInit(uv) * uRelief, 0.0, 0.0, 0.0);
}`,pp=(t,e,a)=>`
${Pn}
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
}`,mp=`
${Pn}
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
}`,vp=(t,e)=>`
${Pn}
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
}`,yl=`
${Pn}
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
`,gp=`
${yl}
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
}`,xp=`
${yl}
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
}`,wp=`
${yl}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec4 s = S(c);
  vec2 vel = txVel(c, s.y);
  vec2 from = (vec2(c) + 0.5 - vel * uDt) / vec2(R());
  s.z = txBilinear(uState, from).z;
  txOut = s;
}`,bp=`
${yl}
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
}`,yp=`
uniform highp sampler2D uTex;
layout(location = 0) out highp vec4 txOut;
void main() { txOut = textureLod(uTex, vec2(0.5), 16.0); }
`});import*as He from"./vendor/three-0.187.0/three.module.js";function gb(t,e,a,o){let s=new He.WebGLRenderTarget(t,e,{count:o,type:He.UnsignedByteType,format:He.RGBAFormat,depthBuffer:!1,minFilter:He.LinearMipmapLinearFilter,magFilter:He.LinearFilter,generateMipmaps:!0,wrapS:He.RepeatWrapping,wrapT:He.RepeatWrapping,anisotropy:a});return s.textures.forEach((r,n)=>{r.colorSpace=n===0?He.SRGBColorSpace:He.NoColorSpace}),s}async function Ep(t,e,{quality:a="high",progressive:o=!1,onSet:s=null,between:r=null}={}){let n=performance.now(),i=a==="low",l=t.capabilities.getMaxAnisotropy(),c=()=>new Promise(C=>typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>C()):setTimeout(C,0)),h=new po(mp,{uHeightTex:{value:null},uAoRadius:{value:.01},uCurvRadius:{value:.005}}),u=()=>({uState:{value:null},uFlux:{value:null},uTilt:{value:new He.Vector2},uDt:{value:0},uRain:{value:0},uCapacity:{value:0},uDissolve:{value:0},uDeposit:{value:0},uEvap:{value:0},uTalus:{value:0},uThermal:{value:0}}),d={flux:new po(gp,u()),water:new po(xp,u()),advect:new po(wp,u()),thermal:new po(bp,u())},f=new po(yp,{uTex:{value:null}}),p=[h,f,...Object.values(d)],m=0,v=async(C,B)=>{let H=performance.now(),$=new He.Scene;for(let U of C)$.add(U.mesh);B?t.compile($,Lc):await t.compileAsync($,Lc),m+=performance.now()-H},x=e.map(C=>{let B=C.glsl,H=C.erosion?Object.assign({},wb,C.erosion):null,$=new po(pp(kc(C.defines)+`
`+B,zn,!!H),H?{uErosion:{value:null},uRelief:{value:1}}:{}),U=H?new po(fp(kc(C.defines)+`
`+B,zn),{uRelief:{value:1}}):null,P=[{name:C.name,description:C.description,defines:{}},...C.variants||[]],X=P.map(V=>new po(vp(kc(Object.assign({},C.defines,V.defines,C.anisotropy?{TX_ANISO:1}:{}))+`
`+B,zn),{uHeightTex:{value:null},uAnalysisTex:{value:null},uAoStrength:{value:C.aoStrength??1}}));return{def:C,erosion:H,height:$,erosionInit:U,variants:P,surfaces:X,own:[$,...X,...U?[U]:[]]}}),g=[...p,...x.flatMap(C=>C.own)];if(o)await v(p,!0);else if(r)for(let C of g)await r(),await v([C],!1);else await v(g,!1);let w=new Map,y=(C,B,H)=>{let $=`${C}x${B}:${H}`;return w.has($)||w.set($,vb(C,B)),w.get($)},b=new He.WebGLRenderTarget(8,1,{type:He.FloatType,depthBuffer:!1}),S=new Float32Array(32),M=new Map;for(let{def:C,erosion:B,height:H,erosionInit:$,variants:U,surfaces:P,own:X}of x){o&&await c();let V=i?C.res.map(K=>Math.max(64,K>>1)):C.res,[q,j]=V,Q=m;o&&await v(X,!0);let se=m-Q,W=t.getRenderTarget(),F=t.autoClear;t.autoClear=!1;let L=(K,ee=q,N=j)=>{K.u.uRes.value.set(ee,N),K.u.uSize.value.set(C.size[0],C.size[1]),K.u.uHeightScale.value=C.heightScale},G=performance.now(),R=0,z=y(q,j,"h"),_=y(q,j,"a");if(B){let K=performance.now(),ee=B,N=Math.max(32,Math.round(q*ee.scale)),Y=Math.max(32,Math.round(j*ee.scale)),ne=[y(N,Y,"s0"),y(N,Y,"s1")],me=[y(N,Y,"f0"),y(N,Y,"f1")];for(let ae of me)t.setRenderTarget(ae),t.setClearColor(0,0),t.clear();L($,N,Y),$.u.uRelief.value=ee.relief,$.run(t,ne[0]);for(let ae of Object.values(d)){let ue=ae.u;ue.uRes.value.set(N,Y),ue.uDt.value=ee.dt,ue.uRain.value=ee.rain,ue.uCapacity.value=ee.capacity,ue.uDissolve.value=ee.dissolve,ue.uDeposit.value=ee.deposit,ue.uEvap.value=ee.evap,ue.uTalus.value=ee.talus,ue.uThermal.value=ee.thermal,ue.uTilt.value.set(ee.tilt[0],ee.tilt[1])}let xe=0,fe=0,Z=(ae,ue)=>{ae.u.uState.value=ne[xe].texture,ae.u.uFlux.value=me[fe].texture,ue?(ae.run(t,ne[1-xe]),xe=1-xe):(ae.run(t,me[1-fe]),fe=1-fe)};for(let ae=0;ae<ee.iterations;ae++)Z(d.flux,!1),Z(d.water,!0),Z(d.advect,!0),Z(d.thermal,!0);H.u.uErosion.value=ne[xe].texture,H.u.uRelief.value=ee.relief,R=performance.now()-K}L(H),H.run(t,z),L(h),h.u.uHeightTex.value=z.texture,h.u.uAoRadius.value=C.aoRadius??.01,h.u.uCurvRadius.value=C.curvRadius??(C.aoRadius??.01)*.5,h.run(t,_);let E=C.anisotropy?4:3,k=U.map((K,ee)=>{let N=gb(q,j,l,E),Y=P[ee];return L(Y),Y.u.uHeightTex.value=z.texture,Y.u.uAnalysisTex.value=_.texture,Y.run(t,N),{name:K.name,description:K.description,parent:ee?C.name:null,size:C.size.slice(),res:[q,j],heightScale:C.heightScale,tileable:C.tileable!==!1,A:N.textures[0],B:N.textures[1],C:N.textures[2],D:N.textures[3]||null,renderTarget:N,glint:Object.assign({},xb,C.glint),specularColor:C.specularColor||[1,1,1],mean:new He.Color,meanRough:0,meanAo:1,bakeMs:0,compileMs:0,erosionMs:R,bytes:q*j*4*E*4/3}});k.forEach((K,ee)=>{for(let N=0;N<2;N++)f.u.uTex.value=N?K.B:K.A,b.viewport.set(ee*2+N,0,1,1),f.run(t,b)}),t.readRenderTargetPixels(b,0,0,k.length*2,1,S);let O=performance.now()-G;k.forEach((K,ee)=>{K.mean.setRGB(S[ee*8],S[ee*8+1],S[ee*8+2]),K.meanAo=S[ee*8+3],K.meanRough=S[ee*8+6],K.bakeMs=O/k.length,K.compileMs=se/k.length,M.set(K.name,K)}),t.setRenderTarget(W),t.autoClear=F;for(let K of X)K.dispose();if(s)for(let K of k)s(K)}b.dispose();for(let C of w.values())C.dispose();for(let C of p)C.dispose();let A=performance.now()-n,T=0;for(let C of M.values())T+=C.bytes;return{sets:M,stats:{quality:a,progressive:o,compileMs:m,bakeMs:A-m,totalMs:A,bytes:T}}}var Sl,Lc,po,vb,xb,kc,wb,_p=he(()=>{Cc();Sp();Sl=null,Lc=new He.OrthographicCamera(-1,1,1,-1,0,1),po=class{constructor(e,a={},o={}){Sl||(Sl=new He.BufferGeometry,Sl.setAttribute("position",new He.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))),this.material=new He.ShaderMaterial({glslVersion:He.GLSL3,vertexShader:dp,fragmentShader:e,defines:o,uniforms:Object.assign({uRes:{value:new He.Vector2},uSize:{value:new He.Vector2},uHeightScale:{value:1}},a),depthTest:!1,depthWrite:!1,blending:He.NoBlending,toneMapped:!1}),this.mesh=new He.Mesh(Sl,this.material),this.mesh.frustumCulled=!1}get u(){return this.material.uniforms}run(e,a){e.setRenderTarget(a),e.render(this.mesh,Lc)}dispose(){this.material.dispose()}},vb=(t,e)=>new He.WebGLRenderTarget(t,e,{type:He.FloatType,format:He.RGBAFormat,depthBuffer:!1,minFilter:He.NearestFilter,magFilter:He.NearestFilter,generateMipmaps:!1,wrapS:He.RepeatWrapping,wrapT:He.RepeatWrapping});xb={facets:.6,spread:.35,tolerance:.03,coverage:.3,f0:.05},kc=(t={})=>Object.entries(t).map(([e,a])=>`#define ${e} ${a}`).join(`
`),wb={iterations:80,relief:24,dt:.05,rain:.02,capacity:1,dissolve:.3,deposit:.3,evap:.05,talus:.6,thermal:.1,tilt:[0,0],scale:1}});var Rp={};sa(Rp,{glslColor:()=>Ee});import*as Tp from"./vendor/three-0.187.0/three.module.js";function Ee(t){let e=new Tp.Color(t);return`vec3(${e.r.toFixed(5)}, ${e.g.toFixed(5)}, ${e.b.toFixed(5)})`}var Ga=he(()=>{});var Ap={};sa(Ap,{default:()=>yb});var bb,yb,Mp=he(()=>{aa();Ga();bb=`
${mt}
#define C_BINDER ${Ee("#454546")}
#define C_SEAL ${Ee("#1A1919")}
#define C_CHIP ${Ee("#7C7A76")}
#define C_CHIP_DARK ${Ee("#4A4846")}
#define C_CHIP_WARM ${Ee("#80766A")}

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
`,yb={name:"asphalt",description:"Aged chip-seal asphalt: embedded rounded stones, near-black binder, polished wheel path, longitudinal/transverse cracks, flat sealant overbands",size:[2,2],res:[1024,1024],heightScale:.006,aoRadius:.006,curvRadius:.003,aoStrength:.8,glsl:bb,glint:{facets:.15,spread:.3,tolerance:.03,coverage:.2,f0:.045}}});var Cp={};sa(Cp,{BLUFF_CREST_V:()=>Nn,BLUFF_UV_GLSL:()=>El,default:()=>Eb});var Nn,El,Sb,Eb,Fc=he(()=>{aa();Ga();Nn=.97,El=`
#ifndef TX_BLUFF_UV
#define TX_BLUFF_UV
// Bluff texture coordinates from distance along the bluff (m) and depth below
// the crest (m). Tile 4 m; topsoil band once at the crest, sediment repeats.
vec2 bluffUV(float alongM, float depthM) {
  float d = max(depthM, 0.0);
  const float zone = (${Nn.toFixed(2)} - 0.5) * 4.0;   // 1.88 m
  float v = d < zone ? ${Nn.toFixed(2)} - d / 4.0 : 0.5 - mod(d - zone, 2.0) / 4.0;
  return vec2(alongM / 4.0, v);
}
#endif
`,Sb=`
${mt}
#define C_TOPSOIL ${Ee("#4C3D30")}
#define C_TOPSOIL_D ${Ee("#33291F")}
#define C_BHOR ${Ee("#9C6A44")}
#define C_IRON ${Ee("#B8763E")}
#define C_SILT ${Ee("#C9B08A")}
#define C_MATRIX ${Ee("#A48C6C")}
#define C_ROOT ${Ee("#A88E6C")}
const float V_CREST = ${Nn.toFixed(2)};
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
    vec3 pc = k < 0.35 ? ${Ee("#A79E94")} : k < 0.6 ? ${Ee("#55514C")} : k < 0.72 ? ${Ee("#7E4A38")} : k < 0.93 ? ${Ee("#9C8668")} : ${Ee("#CFC8BC")};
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
`,Eb={name:"bluff",description:"Bluff sediment: bedded orange-tan terrace sands, cobble lens, rills; topsoil band once at the crest (bluffUV)",size:[4,4],res:[1024,1024],heightScale:.16,aoRadius:.06,curvRadius:.02,glsl:Sb}});var kp={};sa(kp,{WOOD_GLSL:()=>Wn});var Wn,_l=he(()=>{Wn=`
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
`});var Lp={};sa(Lp,{default:()=>Tb});var _b,Tb,Fp=he(()=>{aa();_l();Ga();_b=`
${mt}
#define C_SILVER ${Ee("#CDCBC5")}
#define C_SILVER_WARM ${Ee("#CAC6BD")}
#define C_SALT ${Ee("#E6E5E1")}
#define C_GROOVE ${Ee("#97928B")}
#define C_CHECK ${Ee("#3A332C")}
#define C_HOLE ${Ee("#241F1A")}
#define C_LINING ${Ee("#CFC8B8")}
#define C_DAMP ${Ee("#857868")}
${Wn}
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
`,Tb={name:"driftwood",description:"Bleached driftwood, side grain: latewood ridges, checks, borer holes, sand in crevices, salt-whitened highs",size:[1.6,.8],res:[1536,768],heightScale:.012,aoRadius:.008,curvRadius:.0025,anisotropy:!0,glint:{facets:.5,spread:.4,tolerance:.035,coverage:.25,f0:.045},glsl:_b,variants:[{name:"driftwood-damp",description:"Driftwood, damp underside: same relief, darker, wet sand, faint algae film",defines:{DAMP:1}}]}});var Dp={};sa(Dp,{default:()=>Ab});var Rb,Ab,Hp=he(()=>{aa();Ga();Rb=`
${mt}
#define C_GREY ${Ee("#B9B5AD")}
#define C_SAP ${Ee("#C2B8A4")}
#define C_HEART ${Ee("#A08268")}
#define C_CHECK ${Ee("#2E2822")}
#define C_ROT ${Ee("#6A584A")}
#define C_ROT_PALE ${Ee("#C4B9A3")}
#define C_ZONE ${Ee("#1C1714")}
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
`,Ab={name:"driftwood-end",description:"Driftwood end grain disc (not tileable): eccentric growth rings, radial and star checks, decay pockets with zone lines, sand in cracks",size:[.8,.8],res:[1024,1024],heightScale:.016,aoRadius:.008,curvRadius:.003,tileable:!1,glint:{coverage:.2},glsl:Rb}});var zp={};sa(zp,{default:()=>Cb});var Mb,Cb,Pp=he(()=>{aa();Ga();Mb=`
${mt}
#define C_PLAG ${Ee("#C8C6BE")}
#define C_QTZ ${Ee("#6E6F70")}
#define C_KFS ${Ee("#C6BBB0")}
#define C_MAFIC ${Ee("#1F1E1D")}
#define C_GRIME ${Ee("#77716A")}
#define C_CRUST ${Ee("#A9AC9A")}
#define C_BARNACLE ${Ee("#D6D2C6")}
#define C_VERRUCARIA ${Ee("#1B1B19")}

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
`,Cb={name:"granite",description:"Granodiorite: crystal speckle, joints, eroded rills and rounding, salt pits, orange and black lichen",size:[1,1],res:[1024,1024],heightScale:.05,aoRadius:.02,curvRadius:.01,defines:{FLOW_GAIN:"1.0"},erosion:{scale:.5,iterations:60,dt:.08,relief:24,capacity:2},glint:{facets:.8,spread:.3,tolerance:.03,coverage:.3,f0:.05},glsl:Mb,variants:[{name:"granite-wet",description:"Intertidal granodiorite: wet, algae film, black Verrucaria, barnacles",defines:{WET:1}}]}});var Np={};sa(Np,{default:()=>Lb});var kb,Lb,Wp=he(()=>{aa();Ga();kb=`
${mt}
#define C_STRAW ${Ee("#D6C79C")}
#define C_WEATHERED ${Ee("#9C8E72")}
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
`,Lb={name:"grass-blade",description:"Dry grass blade atlas: 8 blades (base v=0, tip v=1), veins, midrib; A.a = alpha",size:[.08,.5],res:[256,1024],heightScale:8e-4,aoRadius:5e-4,curvRadius:3e-4,aoStrength:0,tileable:!1,glsl:kb,anisotropy:!0}});var Op={};sa(Op,{default:()=>Db});var Fb,Db,Gp=he(()=>{aa();Ga();Fb=`
${mt}
#define C_LEAF_BASE ${Ee("#8E9A4C")}
#define C_GLAUCOUS ${Ee("#8A9C70")}
#define C_LEAF_LIGHT ${Ee("#9AB04C")}
#define C_DEAD ${Ee("#8C6E44")}
#define C_DEAD_D ${Ee("#5A4630")}
#define C_LITTER ${Ee("#3A3024")}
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
`,Db={name:"iceplant",description:"Ice plant mat (Carpobrotus): overlapping triangular finger leaves, red tips and stressed patches, dead leaves and litter beneath",size:[1,1],res:[1024,1024],heightScale:.05,aoRadius:.025,curvRadius:.004,glsl:Fb}});var Ip={};sa(Ip,{default:()=>Hb});var Bp,Hb,Up=he(()=>{Ga();aa();Bp=`
${mt}
#define C_KELP ${Ee("#4E3F1E")}
#define C_KELP_DARK ${Ee("#2C2414")}
#define C_KELP_EDGE ${Ee("#7A6A30")}
#define C_KELP_BLEACH ${Ee("#8E8256")}
#define C_SCUFF ${Ee("#8A7A58")}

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
`,Hb=[{name:"kelp",description:"Bull kelp blade strip: u along the blade, v across it (edges at v = 0/1); olive-brown, soft ruffled pale margins, bullate surface, drying patches",size:[1,.25],res:[1024,256],heightScale:.01,aoRadius:.006,curvRadius:.003,aoStrength:.6,glsl:Bp,anisotropy:!0,glint:{facets:.05,spread:.35,tolerance:.03,coverage:.2,f0:.045}},{name:"kelp-stipe",description:"Bull kelp stipe strip: u along the stipe, v around it (0.1 m); glossy dark brown, striations, scuffs, sand",size:[1,.1],res:[1024,128],heightScale:.002,aoRadius:.002,curvRadius:.001,aoStrength:.5,defines:{STIPE:1},glsl:Bp,anisotropy:!0,glint:{facets:.05,spread:.35,tolerance:.03,coverage:.2,f0:.045}}]});var Vp={};sa(Vp,{default:()=>Pb});var zb,Pb,qp=he(()=>{aa();_l();Ga();zb=`
${mt}
#define C_SILVER ${Ee("#BAB7B1")}
#define C_BROWN ${Ee("#9C8873")}
#define C_CHECK ${Ee("#2F2923")}
#define C_LICHEN_G ${Ee("#B2B8A2")}
#define C_LICHEN_Y ${Ee("#C9A23A")}
${Wn}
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
`,Pb={name:"post",description:"Weathered sawn post: flat-sawn cathedral grain, silvering, checks, crustose lichen, faint saw marks",size:[1,.5],res:[1024,512],heightScale:.008,aoRadius:.006,curvRadius:.002,anisotropy:!0,glsl:zb}});var $p={};sa($p,{default:()=>Wb});var Nb,Wb,jp=he(()=>{aa();Ga();Nb=`
${mt}
#define C_RED ${Ee("#8E5A43")}
#define C_RED_LIGHT ${Ee("#9E6849")}
#define C_SILVER ${Ee("#B6AFA6")}
#define C_FURROW ${Ee("#3E2A20")}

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
`,Wb={name:"redwood-root",description:"Redwood root wad / bark remnant: braided fibrous ridges weathered silver-grey, red-brown on furrow walls, abraded, broken and fraying crowns, sand in furrows",size:[1,.5],res:[1024,512],heightScale:.025,aoRadius:.012,curvRadius:.004,anisotropy:!0,glint:{coverage:.25},glsl:Nb}});var Xp={};sa(Xp,{default:()=>Ob});var Kp,Ob,Yp=he(()=>{aa();Ga();Kp=`
${mt}
#define C_QUARTZ ${Ee("#D2C29E")}
#define C_QUARTZ_IRON ${Ee("#C09A6A")}
#define C_FELD_PINK ${Ee("#DCC0A8")}
#define C_FELD_WHITE ${Ee("#E2DCCC")}
#define C_LITHIC ${Ee("#8E877C")}
#define C_MAGNETITE ${Ee("#2A2826")}
#define C_GARNET ${Ee("#8A3A34")}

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
`,Ob=[{name:"sand",description:"Coarse granitic sand grains 0.5-2 mm: quartz, feldspar, lithics, magnetite and garnet flecks",size:[.25,.25],res:[1024,1024],heightScale:.0015,aoRadius:.0012,curvRadius:4e-4,aoStrength:.8,glsl:Kp,glint:{facets:.12,spread:.35,tolerance:.03,coverage:.3,f0:.045}},{name:"sand-ripple",description:"Coarse sand on wave ripples (~9 cm), bifurcating crests, heavy minerals in the troughs; v across the crests",size:[1,1],res:[1024,1024],heightScale:.012,aoRadius:.012,curvRadius:.004,aoStrength:.7,defines:{RIPPLE:1},glsl:Kp,glint:{facets:.35,spread:.35,tolerance:.03,coverage:.3,f0:.045}}]});var Gb,Dc=he(()=>{Gb=qh({"./asphalt.js":()=>Promise.resolve().then(()=>(Mp(),Ap)),"./bluff.js":()=>Promise.resolve().then(()=>(Fc(),Cp)),"./driftwood.js":()=>Promise.resolve().then(()=>(Fp(),Lp)),"./driftwoodEnd.js":()=>Promise.resolve().then(()=>(Hp(),Dp)),"./granite.js":()=>Promise.resolve().then(()=>(Pp(),zp)),"./grass.js":()=>Promise.resolve().then(()=>(Wp(),Np)),"./iceplant.js":()=>Promise.resolve().then(()=>(Gp(),Op)),"./index.js":()=>Hc().then(()=>Qp),"./kelp.js":()=>Promise.resolve().then(()=>(Up(),Ip)),"./post.js":()=>Promise.resolve().then(()=>(qp(),Vp)),"./redwoodRoot.js":()=>Promise.resolve().then(()=>(jp(),$p)),"./sand.js":()=>Promise.resolve().then(()=>(Yp(),Xp)),"./util.js":()=>Promise.resolve().then(()=>(Ga(),Rp)),"./wood.glsl.js":()=>Promise.resolve().then(()=>(_l(),kp))})});var Qp={};sa(Qp,{SET_DEFS:()=>Pr,SET_LOAD_ERRORS:()=>Zp});var zc,Bb,Zp,Pr,Hc=he(async()=>{Dc();zc=["driftwood","driftwoodEnd","redwoodRoot","post","granite","bluff","iceplant","sand","asphalt","kelp","grass"],Bb=await Promise.allSettled(zc.map(t=>Gb(`./${t}.js`))),Zp=[],Pr=Bb.flatMap((t,e)=>t.status==="fulfilled"?[t.value.default].flat():(Zp.push({file:`${zc[e]}.js`,error:String(t.reason)}),console.error(`texture set module ${zc[e]}.js failed to load; its sets are skipped:`,t.reason),[]))});function Tl(t,e){return e?t.replace(/\bsampler2D (\w+)/g,"sampler2DArray $1, float $1Layer").replace(/\btexture(|Grad|Lod)\(@(\w+), /g,"txTex$1($2, $2Layer, ").replace(/@(\w+)/g,"$1, $1Layer"):t.replace(/@(\w+)/g,"$1")}var Ib,Jp,Ub,em,tm,Vb,Pc,Bs,Nc=he(()=>{Ib=`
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
`,Jp=`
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
`,Ub=`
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
`,em=`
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
`;tm=Ib+Tl(Jp,!1)+Tl(Jp,!0)+`#endif
`,Vb=Ub+Tl(em,!1)+Tl(em,!0)+`#endif
`,Pc=tm,Bs=tm+Vb});import*as Xa from"./vendor/three-0.187.0/three.module.js";function $b(t,e){if(!t)throw new Error(`${e}: no texture set (got ${t}); call it after bakeTextureSets() has resolved, with a name from TEXTURE_SET_NAMES`);for(let a of qb)if(t[a]==null)throw new Error(`${e}: texture set '${t.name??"?"}' has no '${a}'`);if(t.size.length!==2||t.res.length!==2)throw new Error(`${e}: texture set '${t.name}' needs size and res as [u, v]`)}function Wc(t,e,a={}){$b(e,"applyTextureSet");let o={mapping:"uv",uvMetres:null,vertexPars:"",repeat:[1,1],seed:null,rotation:0,tile:e.size[0],sharpness:4,displacement:0,pom:0,pomScale:1,normalScale:1,aoIntensity:1,aoDirect:.3,glints:1,grey:null,glintOnly:!1,glintNaive:!1},s={};for(let f of Object.keys(o))s[f]=a[f]??o[f];if(!Array.isArray(s.repeat)||s.repeat.length!==2)throw new Error(`applyTextureSet('${e.name}'): repeat must be [u, v], got ${JSON.stringify(a.repeat)}`);let r=s.mapping==="triplanar",n=!!t.isMeshPhysicalMaterial,i=n&&!!e.D&&!r;t.roughness=1,n&&(t.clearcoat=1,i&&(t.anisotropy=1)),t.defines=Object.assign(t.defines||{},{TX_ROT:s.rotation|0,...r?{TX_TRIPLANAR:""}:{},...s.displacement?{TX_DISPLACE:""}:{},...s.pom&&!r?{TX_POM:s.pom|0}:{},...e.D?{TX_HAS_D:""}:{},...s.glints>0?{TX_GLINTS:""}:{},...s.grey!=null?{TX_GREY:Number(s.grey).toFixed(4)}:{},...s.glintOnly?{TX_GLINT_ONLY:""}:{},...s.glintNaive?{TX_GLINT_NAIVE:""}:{},...s.seed==="attribute"?{TX_SEED_ATTR:""}:s.seed==="matrix"?{TX_SEED_MATRIX:""}:{}});let l=e.glint,c={txMapA:{value:e.A},txMapB:{value:e.B},txMapC:{value:e.C},txMapD:{value:e.D||e.C},txTile:{value:new Xa.Vector2(e.size[0],e.size[1])},txRes:{value:new Xa.Vector2(e.res[0],e.res[1])},txRepeat:{value:new Xa.Vector2(s.repeat[0],s.repeat[1])},txTriTile:{value:s.tile},txSharp:{value:s.sharpness},txDisp:{value:s.displacement*e.heightScale},txPomDepth:{value:s.pomScale*e.heightScale/e.size[0]},txNormalScale:{value:s.normalScale},txAo:{value:s.aoIntensity},txAoDirect:{value:s.aoDirect},txSpecColor:{value:new Xa.Color().fromArray(e.specularColor)},txGlintP:{value:new Xa.Vector4(l.facets,l.spread,l.tolerance,0)},txGlintK:{value:new Xa.Vector3(l.coverage,l.f0,s.glints)}},h=s.uvMetres?`(${s.uvMetres}) / txTile`:"uv * txRepeat";t.userData.txBase||(t.userData.txBase={onBeforeCompile:t.onBeforeCompile,key:t.customProgramCacheKey});let u=t.userData.txBase.onBeforeCompile,d=t.userData.txBase.key;return t.onBeforeCompile=(f,p)=>{u&&u.call(t,f,p),Object.assign(f.uniforms,c),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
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
${Pc}`).replace("#include <begin_vertex>",`#include <begin_vertex>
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
${Bs}`).replace("#include <map_fragment>",`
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
#include <aomap_fragment>`);m=m.replace("#include <lights_fragment_begin>",Xa.ShaderChunk.lights_fragment_begin),m=m.replace(/(getDirectionalLightInfo\( directionalLight, directLight \);[\s\S]*?RE_Direct\([^;]*\);)/,`$1
		#ifdef TX_GLINTS
		txGlintAcc += directLight.color * txGlintK.z * txGlint(txMapC, txGuv, txGdx, txGdy, txRes, txGF, directLight.direction, geometryViewDir, txGlintP, txGlintK.x, txGlintK.y);
		#endif`),m=m.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directSpecular += txGlintAcc;`),f.fragmentShader=m},t.customProgramCacheKey=()=>`${d?d.call(t):""}|tx-${s.mapping}-${s.uvMetres||"uv"}`,t.needsUpdate=!0,t.userData.txUniforms=c,t}var qb,am=he(()=>{Nc();qb=["A","B","C","size","res","heightScale","glint","specularColor"]});import*as om from"./vendor/three-0.187.0/three.module.js";async function Al(t,{quality:e="high",names:a=null,progressive:o=!1,between:s=null}={}){let r=i=>!a||a.includes(i.name)||(i.variants||[]).some(l=>a.includes(l.name)),n=Pr.filter(i=>r(i)&&!Rl.has(i.name)&&!Oc.has(i.name));if(n.length){for(let i of n)Oc.add(i.name);try{let{stats:i}=await Ep(t,n,{quality:e,progressive:o,between:s,onSet:l=>Rl.set(l.name,l)});jb=i}finally{for(let i of n)Oc.delete(i.name)}}return Rl}var Rl,Oc,jb,HT,Ml,Nr=he(async()=>{_p();await Hc();Cc();Nc();am();Fc();Rl=new Map,Oc=new Set,jb=null,HT=Pr.flatMap(t=>[t.name,...(t.variants||[]).map(e=>e.name)]);Ml=t=>Rl.get(t)||null});import*as It from"./vendor/three-0.187.0/three.module.js";function sm(t,e){let a=new It.DataArrayTexture(new Uint8Array(t.flatMap(o=>Xb[o.map])),1,1,t.length);return a.colorSpace=e?It.SRGBColorSpace:It.NoColorSpace,a.wrapS=a.wrapT=It.RepeatWrapping,a.needsUpdate=!0,a}function Ll(t){return`uniform float uTxOn;
`+[...new Set(t.map(a=>{if(!Cl[a])throw new Error(`worldTexGLSL: '${a}' is not a world texture array set`);return Cl[a].group}))].map(a=>`uniform sampler2DArray ${a.srgb}, ${a.linear};
`).join("")+t.map(a=>{let o=Cl[a],s=o.group;return`#define ${a}A ${s.srgb}, ${o.A}.0
`+["B","C","D"].map(r=>`#define ${a}${r} ${s.linear}, ${o[r]}.0
`).join("")+`uniform vec2 ${a}Size, ${a}Res;
uniform float ${a}HScale;
uniform vec3 ${a}Mean, ${a}GlintK;
uniform vec4 ${a}GlintP;`}).join(`
`)}function nm(t){Ic?t():Bc.push(t)}function Yb(t,e,a){let o=a.get(e[0].name),[s,r]=o.res,n=o[e[0].map],i=new It.DataArrayTexture(null,s,r,e.length);i.colorSpace=n.colorSpace,i.wrapS=n.wrapS,i.wrapT=n.wrapT,i.magFilter=n.magFilter,i.minFilter=n.minFilter,i.anisotropy=n.anisotropy,i.generateMipmaps=!0,i.mipmapsAutoUpdate=!1,i.source.dataReady=!1,i.needsUpdate=!0,t.initTexture(i);let l=Math.floor(Math.log2(Math.max(s,r)))+1,c=new It.Box2,h=new It.Vector3;return e.forEach(({name:u,map:d},f)=>{let p=a.get(u),m=p[d];if(p.res[0]!==s||p.res[1]!==r||m.colorSpace!==i.colorSpace)throw new Error(`world texture arrays: ${u}.${d} (${p.res.join("x")}, ${m.colorSpace}) does not match its array (${s}x${r}, ${i.colorSpace})`);for(let v=0;v<l;v++)c.min.set(0,0),c.max.set(Math.max(1,s>>v),Math.max(1,r>>v)),t.copyTextureToTexture(m,i,c,h.set(0,0,f),v,v)}),i}function rm(t){let e=Object.keys(ms).map(Ml);if(e.some(n=>!n))return!1;let a=new Map(e.map(n=>[n.name,n])),o=t.getRenderTarget(),s=t.getActiveCubeFace(),r=t.getActiveMipmapLevel();for(let n of kl){for(let[i,l]of[[n.srgb,n.srgbLayers],[n.linear,n.linearLayers]]){let c=Bt[i].value;Bt[i].value=Yb(t,l,a),c.dispose()}for(let{name:i}of n.srgbLayers){let l=a.get(i);l.renderTarget.dispose(),l.A=l.B=l.C=l.D=null}}for(t.setRenderTarget(o,s,r),Object.entries(ms).forEach(([n,i])=>{let l=a.get(n);Bt[`${i}Size`].value.set(l.size[0],l.size[1]),Bt[`${i}HScale`].value=l.heightScale,Bt[`${i}Mean`].value.copy(l.mean),l.res&&Bt[`${i}Res`].value.set(l.res[0],l.res[1]),l.glint&&(Bt[`${i}GlintP`].value.set(l.glint.facets,l.glint.spread,l.glint.tolerance,0),Bt[`${i}GlintK`].value.set(l.glint.coverage,l.glint.f0,1))}),Bt.uTxOn.value=1,Ic=!0;Bc.length;)Bc.shift()();return!0}function Fl(t){Ic||Gc||rm(t)||++Qb<Zb||(Gc=!0,Al(t,{names:Object.keys(ms)}).then(()=>{Gc=!1,rm(t)}).catch(e=>{console.error("world texture bake failed",e)}))}var ms,Kb,Xb,kl,Cl,Bt,Bc,Ic,Qb,Gc,Zb,Wr=he(async()=>{await Nr();ms={driftwood:"txWood","driftwood-damp":"txWoodDamp","driftwood-end":"txWoodEnd","redwood-root":"txRoot",post:"txPost",granite:"txGranite","granite-wet":"txGraniteWet",bluff:"txBluff",iceplant:"txIce"},Kb=Object.keys(ms).filter(t=>t!=="post"),Xb={A:[255,255,255,255],B:[128,128,255,128],C:[0,26,0,128],D:[255,128,0,0]},kl=[],Cl={};for(let t of Kb){let e=Pr.find(n=>n.name===t||(n.variants||[]).some(i=>i.name===t));if(!e)throw new Error(`world texture set '${t}' has no definition`);let a=`${e.res[0]}x${e.res[1]}`,o=kl.find(n=>n.key===a);o||kl.push(o={key:a,srgb:`txArr${a}Srgb`,linear:`txArr${a}Lin`,srgbLayers:[],linearLayers:[]});let s=(n,i)=>n.push({name:t,map:i})-1,r={group:o,A:s(o.srgbLayers,"A"),B:s(o.linearLayers,"B"),C:s(o.linearLayers,"C")};r.D=e.anisotropy?s(o.linearLayers,"D"):r.C,Cl[ms[t]]=r}Bt={uTxOn:{value:0}};for(let t of kl)Bt[t.srgb]={value:sm(t.srgbLayers,!0)},Bt[t.linear]={value:sm(t.linearLayers,!1)};for(let t of Object.values(ms))Bt[`${t}Res`]={value:new It.Vector2(1,1)},Bt[`${t}GlintP`]={value:new It.Vector4(1,.1,.1,0)},Bt[`${t}GlintK`]={value:new It.Vector3(0,.04,1)},Bt[`${t}Size`]={value:new It.Vector2(1,1)},Bt[`${t}HScale`]={value:0},Bt[`${t}Mean`]={value:new It.Color(.5,.5,.5)};Bc=[],Ic=!1;Qb=0,Gc=!1,Zb=120});import*as we from"./vendor/three-0.187.0/three.module.js";function um(){let t={type:we.HalfFloatType,format:we.RGBAFormat,colorSpace:we.NoColorSpace,minFilter:we.NearestFilter,magFilter:we.NearestFilter,generateMipmaps:!1,depthBuffer:!1},e=new we.WebGLRenderTarget(1,1,{...t,samples:4}),a=new we.WebGLRenderTarget(1,1,t),o=new we.WebGLRenderTarget(1,1,t),s={uGrassShadowPass:{value:new we.Vector4},uGrassEye:{value:new we.Vector3}},r=new we.ShaderMaterial({name:"grass-shadow-blur",uniforms:{tSrc:{value:null},uStep:{value:new we.Vector2},uMpp:{value:1},uPacked:{value:1}},vertexShader:`varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:ty,depthTest:!1,depthWrite:!1}),n=new ta(r),i=new we.ShaderMaterial({name:"grass-shadow-pack",glslVersion:we.GLSL3,uniforms:{tSrc:{value:o.texture},uSize:{value:new we.Vector2},uBlock:{value:new we.Vector4}},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D tSrc;
uniform ivec2 uSize;
uniform ivec4 uBlock;
out vec4 oP;
void main() {
  ivec2 b = ivec2(gl_FragCoord.xy) - uBlock.xy;
  vec4 a = texelFetch(tSrc, ivec2(2 * b.x, b.y), 0), c = texelFetch(tSrc, ivec2(min(2 * b.x + 1, uSize.x - 1), b.y), 0);
  oP = vec4(a.r, a.a, c.r, c.a);
}`,depthTest:!1,depthWrite:!1,blending:we.NoBlending,toneMapped:!1}),l=new we.Mesh(new we.BufferGeometry().setAttribute("position",new we.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3)),i);l.frustumCulled=!1;let c=new we.OrthographicCamera(-1,1,1,-1,0,1),h=new we.Scene;h.matrixWorldAutoUpdate=!1;let u=new Map,d=new we.Vector2,f=new we.Color,p=new Set;function m(S,M,A="grass-shadow"){return new we.ShaderMaterial({name:A,uniforms:{...S,uGrassShadowPass:s.uGrassShadowPass,uTime:oe.uTime,uSunDir:oe.uSunDir,uHeightMap:oe.uHeightMap,uHeightBounds:oe.uHeightBounds},defines:{GRASS_SHADOW:""},vertexShader:M,fragmentShader:lm,side:we.DoubleSide,depthTest:!1,depthWrite:!1,blending:we.CustomBlending,blendEquation:we.AddEquation,blendSrc:we.ZeroFactor,blendDst:we.OneMinusSrcColorFactor,blendEquationAlpha:we.MinEquation,blendSrcAlpha:we.OneFactor,blendDstAlpha:we.OneFactor})}function v(S,M,A,T,C){r.uniforms.tSrc.value=M.texture,r.uniforms.uStep.value.copy(T),r.uniforms.uPacked.value=C,S.setRenderTarget(A),n.render(S)}let x=new Map,g=(()=>{let S=oe.uHeightMap.value,M=oe.uHeightBounds.value;if(!S)return()=>0;let{data:A,width:T,height:C}=S.image,B=(H,$)=>we.DataUtils.fromHalfFloat(A[Math.min(C-1,Math.max(0,$))*T+Math.min(T-1,Math.max(0,H))]);return(H,$)=>{let U=(H-M.x)/(M.z-M.x)*T-.5,P=($-M.y)/(M.w-M.y)*C-.5,X=Math.floor(U),V=Math.floor(P),q=U-X,j=P-V;return(B(X,V)*(1-q)+B(X+1,V)*q)*(1-j)+(B(X,V+1)*(1-q)+B(X+1,V+1)*q)*j}}),w=new we.Sphere;function y(S,{range:M=Jb,maxAlong:A=40}={}){let T=g();S.updateMatrixWorld(!0);let C=S.geometry;if(S.isInstancedMesh){let $=new Float32Array(S.count),U=new we.Matrix4,P=new we.Vector3;for(let X=0;X<S.count;X++)S.getMatrixAt(X,U),P.setFromMatrixPosition(U).applyMatrix4(S.matrixWorld),$[X]=Fe(P.x,P.z)-T(P.x,P.z);C.setAttribute("aContactAnchor",new we.InstancedBufferAttribute($,1))}else{let $=C.attributes.position,U=new Float32Array($.count),P=new we.Vector3;for(let X=0;X<$.count;X++)P.fromBufferAttribute($,X).applyMatrix4(S.matrixWorld),U[X]=Fe(P.x,P.z)-T(P.x,P.z);C.setAttribute("aContactAnchor",new we.BufferAttribute(U,1))}let B=new we.ShaderMaterial({name:"contact-shadow",uniforms:{uContact:{value:new we.Vector4(M?M[0]:0,M?M[1]:0,A,0)},uGrassEye:s.uGrassEye,uSunDir:oe.uSunDir,uHeightMap:oe.uHeightMap,uHeightBounds:oe.uHeightBounds},vertexShader:ey,fragmentShader:lm,side:we.DoubleSide,depthTest:!1,depthWrite:!1,blending:we.CustomBlending,blendEquation:we.AddEquation,blendSrc:we.ZeroFactor,blendDst:we.OneMinusSrcColorFactor,blendEquationAlpha:we.MinEquation,blendSrcAlpha:we.OneFactor,blendDstAlpha:we.OneFactor}),H;S.isInstancedMesh?(H=new we.InstancedMesh(C,B,S.count),H.instanceMatrix=S.instanceMatrix):H=new we.Mesh(C,B),H.matrixAutoUpdate=!1,H.matrixWorld.copy(S.matrixWorld),H.frustumCulled=!1,H.name=`${S.name}-shadow`,h.add(H),M||(S.castShadow=!1),C.boundingSphere||C.computeBoundingSphere(),x.set(S,{proxy:H,range:M})}let b=new we.Vector2;return{target:o,makeMaterial:m,addContact:y,range:Vc,render(S,M,A){S.getDrawingBufferSize(d);let T=Math.max(1,Math.ceil(d.x/2)),C=Math.max(1,Math.ceil(d.y/2));if(e.width!==T||e.height!==C)for(let V of[e,a,o])V.setSize(T,C);let B=2*Math.tan(M.fov*Math.PI/360)/C;s.uGrassShadowPass.value.x=B,s.uGrassEye.value.copy(M.position);for(let[V,q]of x){let j=V.visible&&(!V.parent||V.parent.visible);j&&q.range&&(w.copy(V.isInstancedMesh&&V.boundingSphere?V.boundingSphere:V.geometry.boundingSphere).applyMatrix4(V.matrixWorld),j=w.distanceToPoint(M.position)<q.range[1]),q.proxy.visible=j,V.isInstancedMesh&&(q.proxy.count=V.count)}r.uniforms.uMpp.value=B;let H=Math.max(.02,oe.uSunDir.value.y)/Math.max(.05,Math.hypot(oe.uSunDir.value.x,oe.uSunDir.value.z));Ya.uGrassShadowFar.value.x=1-.14*Math.min(1.5,Math.max(.25,.09/H));let $=new Set;for(let V of A){let q=u.get(V);q||(q=new we.InstancedMesh(V.geometry,V.material.userData.shadow,V.count),q.instanceMatrix=V.instanceMatrix,q.matrixAutoUpdate=!1,q.boundingSphere=V.boundingSphere.clone(),q.boundingSphere.radius+=Dl,u.set(V,q),h.add(q)),q.count=V.count,$.add(V)}for(let V of p)$.has(V)||(h.remove(u.get(V)),u.delete(V));p=$;let U=S.getRenderTarget(),P=S.getClearAlpha();S.getClearColor(f),S.setRenderTarget(e),S.setClearColor(16777215,1),S.clear(!0,!1,!1),S.render(h,M),v(S,e,a,b.set(1/T,0),1),v(S,a,o,b.set(0,1/C),0);let X=Gt.block("grass-shadow",Math.ceil(T/2),C);i.uniforms.uSize.value.set(T,C),i.uniforms.uBlock.value.copy(X),Gt.draw(S,l,c,X),S.setRenderTarget(U),S.setClearColor(f,P),Ya.uGrassShadow.value.set(X.x,X.y,T,C),Ya.uGrassShadowView.value.set(1/d.x,1/d.y,1,4)},enable(S){Ya.uGrassShadowView.value.z=S?1:0}}}var Vc,Gn,Dl,On,Uc,im,Hl,Jb,Ya,vs,cm,hm,ey,lm,ty,Or=he(()=>{uo();Lt();Ps();Rt();lo();Vc=[26,38],Gn=2e3,Dl=16,On=256,Uc=6,im=[40,52],Hl=`gPCSSWeight = smoothstep(${im[0].toFixed(1)}, ${im[1].toFixed(1)}, vViewPosition.z);`,Jb=[44,56],Ya={uGrassShadow:{value:new we.Vector4(0,0,1,1)},uDataAtlas:Gt.uniform,uGrassShadowView:{value:new we.Vector4(1,1,0,4)},uGrassShadowFar:{value:new we.Vector4(1,Vc[0]-4,Vc[1],0)}},vs=ss+`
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
    float sd = s.y * ${Gn.toFixed(1)};
    float off = s.y < 0.999 ? max(smoothstep(tolF, 2.0 * tolF, sd - depth), smoothstep(tolB, 2.0 * tolB, depth - sd)) : 1.0;
    sum += w * mix(s.x, 1.0, off);
  }
  // Beyond the blades' casting range, a grass canopy takes their mean shade.
  float far = mix(1.0, uGrassShadowFar.x, canopy * smoothstep(uGrassShadowFar.y, uGrassShadowFar.z, depth));
  return max(sum, 0.15) * far;
}
#endif
`,cm=Pa,hm=`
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
  float along = clamp(above / max(rate, 0.01), 0.0, ${Dl.toFixed(1)});
  float dh = g0.y - terrainHeightAt(g0.xz);
  for (int i = 0; i < 2; i++) {
    vec2 q = P.xz - L.xz * along;
    float f = P.y - L.y * along - terrainHeightAt(q) - dh;
    vec2 e = vec2(0.5, 0.0);
    vec2 grad = vec2(terrainHeightAt(q + e.xy) - terrainHeightAt(q - e.xy), terrainHeightAt(q + e.yx) - terrainHeightAt(q - e.yx));
    float df = -L.y + dot(grad, L.xz);
    along = clamp(along - f / min(df, -0.01), 0.0, ${Dl.toFixed(1)});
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
  vShadowOp = coverage * fade * lodW * (1.0 - smoothstep(uGrassCast.x, uGrassCast.y, dist)) * (1.0 - smoothstep(11.0, ${Dl.toFixed(1)}, along));
  vShadowDepth = depth;
  vShadowAlong = along;
  gl_Position = projectionMatrix * viewMatrix * vec4(Pg, 1.0);
}
`,ey=`
uniform vec3 uSunDir;
uniform vec3 uGrassEye;
uniform vec4 uContact;           // fade start, end (m from the camera; 0: never), longest shadow (m)
attribute float aContactAnchor;  // exact ground height minus the heightmap's, where it stands
varying float vShadowOp;
varying float vShadowDepth;
varying float vShadowAlong;
${Pa}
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
`,lm=`
varying float vShadowOp;
varying float vShadowDepth;
varying float vShadowAlong;
void main() {
  // A faded-out shadow leaves no depth either.
  if (vShadowOp < 0.004) discard;
  float op = min(vShadowOp, 1.0);
  gl_FragColor = vec4(op, op * vShadowAlong / ${On.toFixed(1)}, 1.0, clamp(vShadowDepth / ${Gn.toFixed(1)}, 0.0, 0.998));
}
`,ty=`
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
    depth = cov > 0.02 ? (s.a - (1.0 - cov)) / cov * ${Gn.toFixed(1)} : 0.0;
    return cov > 0.02;
  }
  depth = s.a * ${Gn.toFixed(1)};
  return s.a < 0.999;
}
float along(vec4 s) {
  // (A faint shadow's ratio is ill-conditioned: ease it to a typical 3 m.)
  float d = 1.0 - s.r;
  float a = uPacked > 0.5 ? (1.0 - s.g) / max(d, 1e-3) * ${On.toFixed(1)} : s.g * ${On.toFixed(1)};
  return mix(3.0, clamp(a, 0.0, ${On.toFixed(1)}), smoothstep(0.02, 0.1, d));
}
void main() {
  vec4 c = texture(tSrc, vUv);
  float cDepth;
  bool cIn = shadowDepth(c, cDepth);
  float dark = 0.0, wSum = 0.0, sAlong = 0.0, sDepth = 0.0;
  for (int i = -${Uc}; i <= ${Uc}; i++) {
    vec4 s = texture(tSrc, vUv + uStep * float(i));
    float d = 1.0 - s.r, depth;
    if (!shadowDepth(s, depth) || d <= 0.0) continue;
    // Not across a depth step (blade against hill), but along the ground,
    // whose depth changes fast from pixel to pixel at a grazing view.
    if (cIn && abs(depth - cDepth) > 0.5 + 0.12 * cDepth) continue;
    // The penumbra of the sun's disc, 0.93 cm wide per metre of d (a
    // Gaussian of a quarter of that, plus a touch), in texels.
    float a = along(s);
    float sigma = clamp((0.0023 * a + 0.002) / (depth * uMpp), 0.35, ${(Uc/2).toFixed(1)});
    float x = float(i);
    float g = exp(-x * x / (2.0 * sigma * sigma)) / max(1.0, 2.5066 * sigma);
    dark += d * g;
    sAlong += d * g * a; sDepth += d * g * depth; wSum += d * g;
  }
  // Distance down the ray and depth: the means of what spread here.
  gl_FragColor = wSum > 1e-4 ? vec4(1.0 - min(dark, 0.95), sAlong / wSum / ${On.toFixed(1)}, 0.0, min(sDepth / wSum / ${Gn.toFixed(1)}, 0.998)) : vec4(1.0);
}
`});function ay(t,e){let a=Ne(t*.9+5.3,e*.9+5.3),o=Ne(t*.9+1.7,e*.9+1.7);return Zt(t+.8*(a-.5),e+.8*(o-.5),3)}function ry(t,e,a){if(a.headland>.2||a.rock>.05||a.canyon>.55)return[0,0];let o=a.n-a.crestN,s=sy(e,o);if(s<=0)return[1,0];let r=s*oy(t,e);return[1-r,r]}function ny(t,e,a,o,s){let r=1/Math.sqrt(1+o*o+s*s);if(r<.74)return null;let n=Math.abs(a.roadDist),i=1-wa(5,6.5,n)*(1-wa(16,24,n))*wa(.95,.8,r);if(i<.05)return null;let l=Bn(s*1.5),c=Bn((-s*.7+o*.5)*1.5),h=Bn(.08+.6*(Zt(t/380,e/380,3)-.5)*2+.18*c-.3*l-.5*a.canyon),u=Zt(t/41,e/41,3),d=wa(.45,.8,h),f=Ne(t/60,e/60),p=.98+.12*(Ne(t/9,e/9)-.5),m=C=>{let B=Eo.GRASS_G1[C]+(Eo.GRASS_G2[C]-Eo.GRASS_G1[C])*u,H=Eo.GRASS_GOLD[C]+(Eo.GRASS_TAN[C]-Eo.GRASS_GOLD[C])*f;return(B+(H-B)*d)*p},v=1-wa(60,260,a.y),x=.55*Zt(t/45+5,e/45+5,4)+.5*a.canyon+.22*l-.18*c+.12*v+.25*(Zt(t/11+3,e/11+3,2)-.5)*v+qc*wa(8,30,a.roadDist),g=wa(.5,.6,x);i*=1-.75*g;let w=m("r"),y=m("g"),b=m("b");w+=(Eo.SCRUB.r*.9-w)*g*.6,y+=(Eo.SCRUB.g*.9-y)*g*.6,b+=(Eo.SCRUB.b*.9-b)*g*.6;let S=a.n-a.crestN,M=a.roadDist<-6?wa(2,6,S):0,A=Bn(1.6*a.canyon+.7*M+.2*l-.25*c+.35*(Zt(t/25+9,e/25,2)-.5)),T=1-wa(1,18,S);return{weight:i,dryness:h,moisture:A,exposure:T,scrub:g,r:w,g:y,b}}var Eo,qc,Bn,wa,oy,sy,dm,zl,$c=he(()=>{Jt();Rt();aa();Eo={};for(let t of["GRASS_G1","GRASS_G2","GRASS_GOLD","GRASS_TAN","SCRUB"])Eo[t]=Cr(t);qc=.3,Bn=t=>t<0?0:t>1?1:t,wa=(t,e,a)=>{let o=Bn((a-t)/(e-t));return o*o*(3-2*o)};oy=(t,e)=>wa(.38,.52,ay(t/5+2,e/5+2)),sy=(t,e)=>1-wa(1,6+4*Ne(t/12,2),e);dm=["y","nCrest","road","cover","ice","weight","dryness","moisture","exposure","scrub","r","g","b","straw","hx","hz"],zl=class{constructor(e,a,o,s){this.x0=e,this.z0=a,this.n=s,this.res=o/s;let r=s+1,n=r*r;for(let l of dm)this[l]=new Float32Array(n);let i={};for(let l=0;l<r;l++)for(let c=0;c<r;c++){let h=e+c*this.res,u=a+l*this.res,d=l*r+c;Nt(h,u,i),this.y[d]=i.y,this.nCrest[d]=i.n-i.crestN,this.road[d]=i.roadDist,[this.cover[d],this.ice[d]]=ry(h,u,i),this.straw[d]=Zt(h/14+4,u/14,2)}for(let l=0;l<r;l++)for(let c=0;c<r;c++){let h=l*r+c,u=Math.max(0,c-1),d=Math.min(s,c+1),f=Math.max(0,l-1),p=Math.min(s,l+1),m=(this.y[l*r+d]-this.y[l*r+u])/((d-u)*this.res),v=(this.y[p*r+c]-this.y[f*r+c])/((p-f)*this.res);this.hx[h]=m,this.hz[h]=v;let x=e+c*this.res,g=a+l*this.res;Nt(x,g,i);let w=ny(x,g,i,m,v);w&&(this.weight[h]=w.weight,this.dryness[h]=w.dryness,this.moisture[h]=w.moisture,this.exposure[h]=w.exposure,this.scrub[h]=w.scrub,this.r[h]=w.r,this.g[h]=w.g,this.b[h]=w.b)}}sample(e,a,o){let s=this.n+1,r=Math.min(this.n-1e-6,Math.max(0,(e-this.x0)/this.res)),n=Math.min(this.n-1e-6,Math.max(0,(a-this.z0)/this.res)),i=r|0,l=n|0,c=r-i,h=n-l,u=l*s+i,d=(1-c)*(1-h),f=c*(1-h),p=(1-c)*h,m=c*h;for(let v of dm){let x=this[v];o[v]=x[u]*d+x[u+1]*f+x[u+s]*p+x[u+s+1]*m}return o}}});import*as pm from"./vendor/three-0.187.0/three.module.js";function mm(){let t=new pm.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});return t.name="terrain",t.userData.debug={value:0},t.onBeforeCompile=e=>{Object.assign(e.uniforms,zt,Na(),Dn,gt,Gs,Bt,Ya,{uTime:oe.uTime,uTerrainDebug:t.userData.debug}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${iy}`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${ly}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${cy}`).replace("#include <color_fragment>",`#include <color_fragment>
terrainSurface();
diffuseColor.rgb = gAlbedo;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gRough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(gNrmW, 0.0)).xyz);").replace("#include <lights_fragment_begin>",`${Hl}
${Oa("gSunVis","gDirN")}`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
${t.userData.debug.value?hy:""}`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
${ll("gF0")}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
${cl("gMirrorW","vWPos","gNrmW")}`).replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= gSkyVis;
reflectedLight.indirectSpecular *= mix(gSkyVis, 1.0, gMirrorW);`).replace("#include <opaque_fragment>",hl),Ra(e)},t.customProgramCacheKey=()=>`beach-terrain-v7${t.userData.debug.value?"-debug":""}`,t}var fm,iy,ly,cy,hy,vm=he(async()=>{Lt();yo();Wo();Bo();aa();Rt();tl();ol();Go();ul();fs();dl();zr();await Nr();await Wr();Or();$c();fm={tone:.82,shade:.8},iy=`
attribute vec4 aGeo0;
attribute vec4 aGeo1;
attribute float aShoreT;
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vGeo0;
varying vec4 vGeo1;
varying float vShoreT;
`,ly=`
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vWNrm = normalize(mat3(modelMatrix) * objectNormal);
vGeo0 = aGeo0;
vGeo1 = aGeo1;
vShoreT = aShoreT;
`,cy=`
${mt}
uniform int uTerrainDebug;
${kr}
${al}
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vGeo0;
varying vec4 vGeo1;
varying float vShoreT;
${Dt}
${Wa}
${vs}
${Bs}
${El}
${Ll(["txGranite","txGraniteWet","txBluff","txIce"])}
${Ln}
${Ws}
${Os}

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
  float wSmooth = smoothstep(2.5, 6.0, 0.02 * length(P.xz - vec2(${$e.x.toFixed(2)}, ${$e.z.toFixed(2)})));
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
      + ${qc.toFixed(2)} * smoothstep(8.0, 30.0, roadD);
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
    aggC = mix(aggC, vec3(dot(aggC, vec3(0.3, 0.55, 0.15))), 0.15) * ${fm.tone.toFixed(3)} * mix(0.55, 1.25, crown);
    scrubC = mix(scrubC, aggC, mounds);
    landCanopy *= 1.0 - 0.8 * mounds;
    scrubShade = mix(1.0, mix(0.55, 1.0, crown) * ${fm.shade.toFixed(3)}, mounds);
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
`,hy=`
if (uTerrainDebug == 1) gl_FragColor = vec4(vec3(gSunVis), 1.0);
if (uTerrainDebug == 2) gl_FragColor = vec4(vec3(gSkyVis), 1.0);
if (uTerrainDebug == 3) gl_FragColor = vec4(gAlbedo, 1.0);
if (uTerrainDebug == 4) gl_FragColor = vec4(gNrmW * 0.5 + 0.5, 1.0);
if (uTerrainDebug == 5) gl_FragColor = vec4(reflectedLight.directDiffuse / max(diffuseColor.rgb, vec3(0.02)), 1.0);
if (uTerrainDebug == 6) gl_FragColor = vec4(reflectedLight.indirectDiffuse / max(diffuseColor.rgb, vec3(0.02)), 1.0);
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
if (uTerrainDebug == 7) gl_FragColor = vec4(vec3(getShadow(directionalShadowMap[0], directionalLightShadows[0].shadowMapSize, directionalLightShadows[0].shadowIntensity, directionalLightShadows[0].shadowBias, directionalLightShadows[0].shadowRadius, vDirectionalShadowCoord[0])), 1.0);
#endif
`});import*as Is from"./vendor/three-0.187.0/three.module.js";function Gr(t,e){let a=t.attributes.position.count,o=new Float32Array(a*3);for(let s=0;s<a;s++)o[s*3]=e.r,o[s*3+1]=e.g,o[s*3+2]=e.b;return t.setAttribute("color",new Is.BufferAttribute(o,3)),t}function jc(t){let e=0,a=0;for(let c of t)e+=c.attributes.position.count,a+=c.index?c.index.count:c.attributes.position.count;let o=new Float32Array(e*3),s=new Float32Array(e*3),r=new Uint32Array(a),n=0,i=0;for(let c of t){let h=c.attributes.position,u=c.attributes.color;for(let d=0;d<h.count;d++)o[(n+d)*3]=h.getX(d),o[(n+d)*3+1]=h.getY(d),o[(n+d)*3+2]=h.getZ(d),s[(n+d)*3]=u.getX(d),s[(n+d)*3+1]=u.getY(d),s[(n+d)*3+2]=u.getZ(d);if(c.index)for(let d=0;d<c.index.count;d++)r[i++]=n+c.index.getX(d);else for(let d=0;d<h.count;d++)r[i++]=n+d;n+=h.count}let l=new Is.BufferGeometry;return l.setAttribute("position",new Is.BufferAttribute(o,3)),l.setAttribute("color",new Is.BufferAttribute(s,3)),l.setIndex(new Is.BufferAttribute(r,1)),l}var Kc=he(()=>{});import*as At from"./vendor/three-0.187.0/three.module.js";function Xc(t,e,a,o,s,r,n,i,l){let c=new At.IcosahedronGeometry(1,2),h=c.attributes.position;for(let u=0;u<h.count;u++){let d=h.getX(u),f=h.getY(u),p=h.getZ(u),m=.8+.4*Ne(d*2.3+i,p*2.3+f*1.7);h.setXYZ(u,e+d*s*m,a+f*r*m,o+p*n*m)}return Gr(c,l)}function Pl(t,e,a,o,s,r,n,i,l){let c=Math.hypot(o-t,s-e,r-a),h=new At.CylinderGeometry(i,n,c,7,1,!0);h.translate(0,c/2,0);let u=new At.Vector3(o-t,s-e,r-a).normalize();return h.applyQuaternion(new At.Quaternion().setFromUnitVectors(new At.Vector3(0,1,0),u)),h.translate(t,e,a),Gr(h,l)}function uy(t){let e=Be(t*17+3),a=new At.Color("#4A3C30"),o=[],s=.25+.2*e(),r=2+Math.floor(e()*2),n=[];for(let c=0;c<r;c++){let h=e()*xm,u=4+2.5*e(),d=Math.cos(h)*1.5+s*u+1.5,f=Math.sin(h)*2.5;o.push(Pl(0,-.5,0,d*.5,u*.6,f*.5,.45,.3,a)),o.push(Pl(d*.5,u*.6,f*.5,d,u,f,.3,.15,a)),n.push([d,u,f])}let i=9+Math.floor(e()*5);for(let c=0;c<i;c++){let[h,u,d]=n[c%n.length],f=e(),p=h+(f-.35)*7,m=d+(e()-.5)*7,v=u+.5+2.2*e()-.08*Math.abs(m-d)*2+.25*(p-h),x=.75+.35*e(),g=new At.Color("#2F3E2A").multiplyScalar(x);o.push(Xc(e,p,v,m,2.2+1.6*e(),.9+.7*e(),2+1.5*e(),t+c,g))}let l=jc(o);return l.computeVertexNormals(),l}function dy(t){let e=Be(t*29+11),a=[],o=new At.Color("#3E3228");if(t%2===0){let r=22+12*e();a.push(Pl(0,-1,0,0,r,0,.9,.2,o));for(let n=0;n<7;n++){let i=r*(.3+.1*n),l=(1-i/r)*4.5+.8;a.push(Xc(e,e()-.5,i,e()-.5,l,r*.09,l,t+n,new At.Color("#26331F").multiplyScalar(.8+.3*e())))}}else{a.push(Pl(0,-1,0,.5,4,0,.6,.35,o));for(let r=0;r<6;r++)a.push(Xc(e,(e()-.5)*7,6+3*e(),(e()-.5)*7,3+2*e(),2.2+e(),3+2*e(),t+r,new At.Color("#34422A").multiplyScalar(.75+.35*e())))}let s=jc(a);return s.computeVertexNormals(),s}function gm(t,e,a,o,s){let r=[],n=new At.Matrix4,i=new At.Quaternion,l=new At.Vector3,c=new At.Vector3,h=t.map(()=>[]);return a.forEach((u,d)=>h[d%t.length].push(u)),t.forEach((u,d)=>{let f=h[d];if(!f.length)return;let p=new At.InstancedMesh(u,e,f.length);f.forEach((m,v)=>{i.setFromAxisAngle(new At.Vector3(0,1,0),m.yaw??s()*xm),l.setScalar(m.scale),c.set(m.x,m.y,m.z),n.compose(c,i,l),p.setMatrixAt(v,n)}),p.name=o,p.castShadow=!0,p.receiveShadow=!0,p.computeBoundingSphere(),r.push(p)}),r}function wm({seed:t=3}={}){let e=Be(t),a=new At.Group;a.name="trees";let o={},s=[],r=[[-1180,60,9],[-1020,90,7],[-870,40,5],[-1300,120,6],[-200,50,4],[-120,70,3]];for(let[l,c,h]of r)for(let u=0;u<h;u++){let d=l+(e()-.5)*70,f=c+(e()-.5)*40,p=100;for(let m=0;m<4;m++)Nt(p,d,o),p+=f-o.roadDist;Nt(p,d,o),!(o.headland>.3||Math.abs(o.roadDist)<9)&&s.push({x:p,y:o.y,z:d,scale:.8+.5*e(),yaw:(e()-.5)*.5})}let n=Fn({name:"cypress",roughness:.9});a.add(...gm([0,1,2].map(uy),n,s,"cypress",e));let i=[];for(let l=0;l<6e4&&i.length<900;l++){let c=60+e()*2600,h=-2200+e()*3600;if(Nt(c,h,o),o.canyon<.6||o.roadDist<25||o.y<15||o.y>520||o.headland>.2||e()>(o.canyon-.55)*2.5)continue;let u=o.y,d=0;for(let[f,p]of[[70,0],[-70,0],[0,70],[0,-70]])d+=Nt(c+f,h+p,{}).y;d/4-u<6||i.push({x:c,y:u,z:h,scale:.7+.6*e()})}return a.add(...gm([0,1,2,3].map(dy),n,i,"canyon-trees",e)),a.userData.counts={cypress:s.length,canyon:i.length},a}var xm,bm=he(()=>{Jt();Rt();Kc();Bo();xm=Math.PI*2});import*as Tt from"./vendor/three-0.187.0/three.module.js";function fy(){let t=Fn({name:"post",roughness:.9});return t.color.set("#8E877C"),nm(()=>{Wc(t,Ml("post"),{uvMetres:"vec2(uv.y * 1.1, uv.x * 0.16)",seed:"matrix",rotation:1}),t.color.set(16777215)}),t}function py(t){let e=Be(t*13+1),a=new Tt.BoxGeometry(.15,1.1,.15,1,10,1).translate(0,.45,0),o=a.attributes.position,s=1,r=[(e()-.5)*.12,(e()-.5)*.12];for(let n=0;n<o.count;n++){let i=o.getX(n),l=o.getY(n),c=o.getZ(n),h=(l+.1)*.04;i+=.006*Math.sin(l*5+1.3),c+=.006*Math.cos(l*4),[i,c]=[i*Math.cos(h)-c*Math.sin(h),i*Math.sin(h)+c*Math.cos(h)],l>s-1e-4&&(l+=r[0]*i/.075*.25+r[1]*c/.075*.25+.008*Math.sin(i*70+c*40)),o.setXYZ(n,i,l,c)}return Gr(a,new Tt.Color(1,1,1)),a.computeVertexNormals(),a}function my(t,e,a){let o=100;for(let s=0;s<5;s++)Nt(o,t,a),o+=e-a.roadDist;return o}function ym({seed:t=5}={}){let e=Be(t),a={},o=new Tt.Group;o.name="roadside";let s=[];for(let u=380;u<1010;u+=2.6)s.push([u,-5.4]);for(let u=-48;u<44;u+=2.2)s.push([u,-10.5]);let r=new Tt.InstancedMesh(py(t),fy(),s.length),n=new Tt.Matrix4,i=new Tt.Quaternion,l=new Tt.Vector3(1,1,1),c=new Tt.Vector3,h=[];if(s.forEach(([u,d],f)=>{let p=my(u,d,a),m=Fe(p,u);i.setFromAxisAngle(new Tt.Vector3(0,1,0),(e()-.5)*.3),l.set(1,.85+.3*e(),1),c.set(p,m,u),n.compose(c,i,l),r.setMatrixAt(f,n),u>590&&d===-5.4&&h.push(new Tt.Vector3(p+.12,m+.72,u))}),r.name="road-posts",r.castShadow=r.receiveShadow=!0,r.computeBoundingSphere(),o.add(r),h.length>1){let u=[],d=[],f=[[0,.17],[.05,.11],[0,.05],[.05,-.01],[0,-.07]];for(let g of h)for(let[w,y]of f)u.push(g.x-w,g.y+y,g.z);let p=f.length;for(let g=0;g<h.length-1;g++)for(let w=0;w<p-1;w++){let y=g*p+w,b=y+1,S=y+p,M=S+1;d.push(y,b,S,b,M,S)}let m=new Tt.BufferGeometry;m.setAttribute("position",new Tt.Float32BufferAttribute(u,3)),m.setIndex(d),Gr(m,new Tt.Color("#A4A6A2")),m.computeVertexNormals();let v=Fn({name:"guardrail",roughness:.45,side:Tt.DoubleSide}),x=new Tt.Mesh(m,v);x.name="guardrail",x.castShadow=x.receiveShadow=!0,o.add(x)}return o}var Sm=he(async()=>{Jt();Rt();Kc();Bo();await Nr();await Wr()});import*as Wt from"./vendor/three-0.187.0/three.module.js";function xy(t){let e=Be(t),a=new Io;for(let o=0;o<6;o++){let[s,r,n]=Za(e,.12);a.strip({rx:s,rz:r,len:.14+.14*e(),a0:.2+.5*e(),bend:.4*e(),az:n+(e()-.5),w:.012,segs:2,part:ua.CARPET,rand:e()})}return a.geometry()}function _m(t,{stalks:e,segs:a,heads:o,widthMul:s}){let r=Be(t),n=new Io;for(let i=0;i<e;i++){let[l,c]=Za(r,.14),h=r()<.28,u=.4+.4*r(),d=r()*Qa,f=r(),p=h?.8+.6*r():.05+.3*r(),m=n.strip({rx:l,rz:c,len:u,a0:p,bend:.15+.45*r(),az:d,w:.0013*s,segs:a,part:ua.STRAW,rand:f,profile:"stem"});if(o&&r()<.6){let v=r()<.55,x=v?3+Math.floor(r()*3):2+Math.floor(r()*3);for(let g=0;g<x;g++){let w=v?r()*Qa:d+(r()-.5)*1.2;n.strip({rx:l,rz:c,y0:Math.max(.02,m[1]-.02*g),len:v?.02+.012*r():.03+.02*r(),a0:v?2.3+.5*r():1.6+.6*r(),bend:.2,az:w,w:v?.0028:.002,segs:2,profile:"spindle",part:ua.HEAD,rand:r(),t0:.95,t1:1});let y=6,b=n.pos,S=b.length;for(let M=S-y*3;M<S;M+=3)b[M]+=m[0]-l,b[M+2]+=m[2]-c}}}for(let i=0;i<Math.ceil(e/2);i++){let[l,c,h]=Za(r,.12);n.strip({rx:l,rz:c,len:.1+.12*r(),a0:.6+.5*r(),bend:.6,az:h,w:.002*s,segs:Math.max(1,a-2),part:ua.STRAW,rand:r(),fold:s>1?0:.8})}return n.geometry()}function Tm(t,{leaves:e,skirt:a,panicles:o,segs:s,widthMul:r}){let n=Be(t),i=new Io;for(let l=0;l<e;l++){let[c,h,u]=Za(n,.2);i.strip({rx:c,rz:h,len:.55+.45*n(),a0:.15+.45*n(),bend:.8+.9*n(),az:u+(n()-.5)*.8,w:(.005+.002*n())*r,segs:s,part:ua.REED,rand:n(),fold:r>1?0:.9})}for(let l=0;l<a;l++){let[c,h,u]=Za(n,.24);i.strip({rx:c,rz:h,len:.4+.3*n(),a0:1+.45*n(),bend:.4,az:u,w:.005*r,segs:Math.max(1,s-1),part:ua.REED_DEAD,rand:n(),fold:r>1?0:.6})}for(let l=0;l<o;l++){let[c,h]=Za(n,.12);i.strip({rx:c,rz:h,len:.95+.4*n(),a0:.05+.2*n(),bend:.15+.3*n(),az:n()*Qa,w:.0018*r,segs:s,part:ua.PANICLE,rand:n(),profile:"panicle"})}return i.geometry()}function wy(t){let e=Be(t),a=new Io;for(let o=0;o<14;o++){let[s,r,n]=Za(e,.07);a.strip({rx:s,rz:r,len:.18+.15*e(),a0:.2+.5*e(),bend:.6+.5*e(),az:n,w:.0016,segs:3,part:ua.NEEDLE,rand:e(),fold:1.2})}for(let o=0;o<4;o++){let[s,r]=Za(e,.05),n=e()*Qa,i=a.strip({rx:s,rz:r,len:.32+.16*e(),a0:.1+.25*e(),bend:.3+.3*e(),az:n,w:.0011,segs:3,part:ua.NEEDLE,rand:e(),profile:"stem"});for(let l=0;l<4;l++){a.strip({rx:s,rz:r,y0:i[1],len:.08+.05*e(),a0:.9+.8*e(),bend:.8,az:n+(e()-.5)*2,w:8e-4,segs:2,part:ua.AWN,rand:e(),profile:"stem",t0:.9,t1:1});let c=a.pos,h=c.length;for(let u=h-18;u<h;u+=3)c[u]+=i[0]-s,c[u+2]+=i[2]-r}}return a.geometry()}function by(t){let e=Be(t),a=new Io;for(let o=0;o<22;o++){let[s,r,n]=Za(e,.08);a.strip({rx:s,rz:r,len:.08+.12*e(),a0:.1+.6*e(),bend:.3+.5*e(),az:n,w:.0013,segs:2,part:ua.FESCUE,rand:e()})}return a.geometry()}function yy(t){let e=Be(t),a=new Io;for(let o=0;o<16;o++){let[s,r,n]=Za(e,.13);a.strip({rx:s,rz:r,len:.05+.04*e(),a0:.9+.5*e(),bend:-.5-.4*e(),az:n+(e()-.5)*1.5,w:.0045,segs:2,part:ua.ICE,rand:e(),profile:"stem",fold:1.6})}return a.geometry()}function Rm(t,{seg:e,rings:a,cards:o=0}){let s=Be(t),r=Array.from({length:7},()=>{let M=s()*Qa,A=.15+s()*1.1;return[Math.cos(M)*Math.cos(A),Math.sin(A),Math.sin(M)*Math.cos(A),.1+.14*s()]}),n=(M,A,T)=>{let C=1+.2*(La(M*3.5+5,A*3.5,T*3.5)-.5)+.1*(La(M*8+9,A*8,T*8)-.5);for(let[B,H,$,U]of r)C+=U*Math.exp(-((M-B)**2+(A-H)**2+(T-$)**2)*5);return C},i=[],l=[],c=[],h=[],u=[],d=[],f=(M,A,T,C,B=0,H=0,$=0)=>{i.push(M,A,T),l.push(C,ua.SCRUB,s(),0),c.push(0,0),h.push(0,0,-1),u.push(B,H,$)},p=.78;for(let M=0;M<e;M++){let A=M/e*Qa;f(Math.cos(A)*1.04,-.12,Math.sin(A)*1.04,0)}for(let M=0;M<a;M++){let A=M/a*Math.PI*.5;for(let T=0;T<e;T++){let C=(T+.5*M)/e*Qa,B=Math.cos(A)*Math.cos(C),H=Math.sin(A),$=Math.cos(A)*Math.sin(C),U=n(B,H,$);f(B*U,H*U*p,$*U,Math.max(0,H*U*p))}}{let M=n(0,1,0);f(0,M*p,0,M*p)}let m=a+1;for(let M=0;M<m-1;M++)for(let A=0;A<e;A++){let T=M*e+A,C=M*e+(A+1)%e,B=T+e,H=C+e;d.push(T,B,C,C,B,H)}let v=m*e,x=(m-1)*e;for(let M=0;M<e;M++)d.push(x+M,v,x+(M+1)%e);let g=i.length/3,w=[];for(let M=0;M<o;M++){let A=s()*Qa,T=Math.sqrt(s())*.97+.03,C=Math.sqrt(1-T*T),B=C*Math.cos(A),H=C*Math.sin(A),$=n(B,T,H)*(.93+.05*s()),U=B*$,P=T*$*p,X=H*$,V=new Wt.Vector3(B,T/p,H).normalize(),q=new Wt.Vector3(-H,0,B).normalize();q.lengthSq()<.5&&q.set(1,0,0);let j=new Wt.Vector3().crossVectors(V,q),Q=s()*Qa,W=q.clone().multiplyScalar(Math.cos(Q)).addScaledVector(j,Math.sin(Q)).clone().multiplyScalar(.4+.6*s()).addScaledVector(V,.25+.6*s()).add(new Wt.Vector3(s()-.5,s()-.5,s()-.5).multiplyScalar(.5)).normalize(),F=new Wt.Vector3().crossVectors(W,V);F.lengthSq()<1e-4&&F.copy(q),F.normalize().applyAxisAngle(W,(s()-.5)*1.2);let L=.28+.16*s(),G=L,R=i.length/3,z=Math.max(0,P);for(let[_,E]of[[0,0],[1,0],[0,1],[1,1]]){let k=new Wt.Vector3(U,P,X).addScaledVector(W,(E-.15)*L).addScaledVector(F,(_-.5)*G);f(k.x,k.y,k.z,z+E*L*W.y,_,E,1),w.push(V)}d.push(R,R+1,R+2,R+1,R+3,R+2)}let y=0;for(let M=0;M<l.length;M+=4)y=Math.max(y,l[M]);for(let M=0;M<l.length;M+=4)l[M]=Math.min(1,l[M]/y);let b=new Wt.BufferGeometry;b.setAttribute("position",new Wt.Float32BufferAttribute(i,3)),b.setAttribute("aBlade",new Wt.Float32BufferAttribute(l,4)),b.setAttribute("aRoot",new Wt.Float32BufferAttribute(c,2)),b.setAttribute("aSide",new Wt.Float32BufferAttribute(h,3)),b.setAttribute("aCard",new Wt.Float32BufferAttribute(u,3)),b.setIndex(d),b.computeVertexNormals();let S=b.attributes.normal.array;return w.forEach((M,A)=>{let T=(g+A)*3;S[T]=M.x,S[T+1]=M.y,S[T+2]=M.z}),b}function Sy(t){let e=Be(t),a=new Io;for(let s=0;s<46;s++){let[r,n,i]=Za(e,.3);a.strip({rx:r,rz:n,len:.9+.6*e(),a0:.25+.5*e(),bend:1.2+.9*e(),az:i+(e()-.5)*.6,w:.006,segs:4,part:ua.REED,rand:e(),fold:.7})}let o=6+Math.floor(e()*4);for(let s=0;s<o;s++){let[r,n]=Za(e,.15),i=e()*Qa,l=a.strip({rx:r,rz:n,len:1.9+.8*e(),a0:.03+.12*e(),bend:.08+.1*e(),az:i,w:.004,segs:4,part:ua.HEAD,rand:e(),profile:"stem"}),c=e();for(let h=0;h<5;h++){let u=a.pos.length;a.strip({rx:r,rz:n,y0:l[1]-.1,len:.38+.15*c,a0:.04+.1*e(),bend:.06,az:i+h*Qa/5,w:.022,segs:3,part:ua.PLUME,rand:c,profile:"spindle"});for(let d=u;d<a.pos.length;d+=3)a.pos[d]+=l[0]-r,a.pos[d+2]+=l[2]-n}}return a.geometry()}function Am(t,e="high"){let a=e!=="low";return{tuft:xy(t+9),strawNear:_m(t+2,{stalks:5,segs:a?4:3,heads:!0,widthMul:1}),strawFar:_m(t+3,{stalks:4,segs:2,heads:!1,widthMul:2.2}),reedNear:Tm(t+4,{leaves:a?26:20,skirt:10,panicles:5,segs:a?4:3,widthMul:1}),reedFar:Tm(t+5,{leaves:12,skirt:4,panicles:2,segs:2,widthMul:1.8}),needle:wy(t+6),fescue:by(t+7),ice:yy(t+8),scrubNear:Rm(t+10,{seg:a?14:10,rings:a?6:4,cards:a?340:200}),scrubFar:Rm(t+10,{seg:9,rings:3}),pampas:Sy(t+11)}}var Qa,ua,Yc,vy,gy,gs,Em,Qc,Io,Za,Zc=he(()=>{Jt();Qa=Math.PI*2,ua={CARPET:0,STRAW:1,HEAD:2,REED:3,REED_DEAD:4,PANICLE:5,NEEDLE:6,AWN:7,FESCUE:8,ICE:9,SCRUB:10,PLUME:11},Yc=[["#86A84E","#9AB45C"],["#A8946C","#948263"],["#B0A07A","#9C8C6A"],["#506048","#5E6A55"],["#8E8068","#7A6E5A"],["#9C8870","#8C7870"],["#52573F","#5E5E45"],["#A68474","#8E7268"],["#425235","#4E5A3A"],["#45572C","#506232"],["#000000","#000000"],["#CFC3AA","#C2B196"]],vy=[.4,1,1.1,.55,.35,1.2,.9,1.4,.5,.05,.05,.8],gy=[1,.45,.6,.8,.35,.5,.7,.6,.9,.5,.15,.55],gs=Yc.length,Em=t=>{let e=new Wt.Color(t);return`vec3(${e.r.toFixed(5)}, ${e.g.toFixed(5)}, ${e.b.toFixed(5)})`},Qc=`
const vec3 PART_A[${gs}] = vec3[${gs}](${Yc.map(t=>Em(t[0])).join(", ")});
const vec3 PART_B[${gs}] = vec3[${gs}](${Yc.map(t=>Em(t[1])).join(", ")});
const float PART_STIFF[${gs}] = float[${gs}](${vy.map(t=>t.toFixed(2)).join(", ")});
const float PART_TRANS[${gs}] = float[${gs}](${gy.map(t=>t.toFixed(2)).join(", ")});
`,Io=class{constructor(){this.pos=[],this.blade=[],this.root=[],this.side=[],this.idx=[]}strip(e){let{rx:a,rz:o,len:s,a0:r,bend:n,az:i,w:l,segs:c,part:h,rand:u}=e,d=e.profile||"leaf",f=e.t0??0,p=e.t1??1,m=Math.cos(i),v=Math.sin(i),x=-v,g=m,w=a,y=e.y0??0,b=o,S=this.pos.length/3,M=[];for(let C=0;C<=c;C++){let B=C/c,H=r+n*(B+.5/c);M.push([w,y,b,B,H]);let $=s/c;w+=Math.sin(H)*m*$,b+=Math.sin(H)*v*$,y=Math.max(.01,y+Math.cos(H)*$)}let A=e.fold||0,T=A?3:2;for(let[C,B,H,$,U]of M){let P;$>=1?P=0:d==="stem"?P=l:d==="spindle"?P=l*Math.sin(Math.PI*$):d==="panicle"?P=$<.62?l:l*(1+3.2*Math.sin(Math.PI*Math.min(1,($-.62)/.38))*(1.15-$)):P=l*Math.pow(1-$,.65)+4e-4;let X=f+(p-f)*$;if(this.pos.push(C-x*P,B,H-g*P),this.side.push(-x,-g,P),A){let V=Math.sin(U)*m,q=Math.cos(U),j=Math.sin(U)*v,Q=-g*q,se=g*V-x*j,W=x*q,F=P*A;this.pos.push(C+Q*F,B+se*F,H+W*F),this.side.push(x,g,-1)}this.pos.push(C+x*P,B,H+g*P),this.side.push(x,g,P);for(let V=0;V<T;V++)this.blade.push(X,h,u,l),this.root.push(a,o)}for(let C=0;C<c;C++){let B=S+C*T;for(let H=0;H<T-1;H++){let $=B+H,U=$+1,P=$+T,X=P+1;this.idx.push($,U,P,U,X,P)}}return M[M.length-1]}geometry(){let e=new Wt.BufferGeometry;return e.setAttribute("position",new Wt.Float32BufferAttribute(this.pos,3)),e.setAttribute("aBlade",new Wt.Float32BufferAttribute(this.blade,4)),e.setAttribute("aRoot",new Wt.Float32BufferAttribute(this.root,2)),e.setAttribute("aSide",new Wt.Float32BufferAttribute(this.side,3)),e.setIndex(this.idx),e.computeVertexNormals(),e}},Za=(t,e)=>{let a=t()*Qa,o=e*Math.sqrt(t());return[Math.cos(a)*o,Math.sin(a)*o,a]}});import*as tt from"./vendor/three-0.187.0/three.module.js";function Cm(t){return{...t,...eh,uTime:oe.uTime,uGrassEye:Jc,uGrassEyeVel:Lm}}function sh(t,{density:e,lod:a,widen:o=1.5,shadows:s=null,cast:r=[26,38],bush:n=!1}){let i=new tt.MeshStandardMaterial({color:16777215,roughness:n?.9:.75,metalness:0,side:n?tt.FrontSide:tt.DoubleSide});i.name=t,n&&(i.defines={GRASS_BUSH:""},i.side=tt.DoubleSide);let l={uGrassDensity:{value:new tt.Vector4(e.d0,e.floor,e.reach[0],e.reach[1])},uGrassLod:{value:new tt.Vector4(a?a.band[0]:0,a?a.band[1]:1,a?a.mode==="far"?2:1:0,o)},uGrassCast:{value:new tt.Vector2(r[0],r[1])}};return i.userData.lod=l.uGrassLod,s&&(i.userData.shadow=s.makeMaterial(Cm(l),Ty)),i.onBeforeCompile=c=>{Object.assign(c.uniforms,Na(),Cm(l),Ya,{uSunColor:oe.uSunColor,uScrubPaint:_y}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
${Dm}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${Hm}`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
${Ry}`).replace("#include <color_fragment>",`#include <color_fragment>
${n?Ay:My}`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(roughness, 1.0, gGrassFar);").replace("#include <normal_fragment_maps>",n?`#include <normal_fragment_maps>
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
}`).replace("#include <lights_fragment_begin>",Oa("gGrassSun","gGrassDirN")).replace("#include <aomap_fragment>",`#include <aomap_fragment>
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
}`),Ra(c)},i.customProgramCacheKey=()=>n?"beach-grass-bush-v5":"beach-grass-v12",i}function Pm(t){let e=performance.now()/1e3,a=Math.min(.25,e-Mm);if(a>1e-4){let o=Ey.subVectors(t,Jc.value);o.length()>5?o.set(0,0,0):o.divideScalar(a),Lm.value.lerp(o,1-Math.exp(-a/.25)).clampLength(0,8)}Mm=e,Jc.value.copy(t)}function Nm(){let t=new tt.WebGLRenderTarget(km,km,{type:tt.UnsignedByteType,format:tt.RGBAFormat,colorSpace:tt.NoColorSpace,minFilter:tt.LinearFilter,magFilter:tt.LinearFilter,generateMipmaps:!1,depthBuffer:!1}),e=new tt.ShaderMaterial({name:"grass-sun-bake",uniforms:{uBounds:{value:new tt.Vector4},uSun:{value:new tt.Vector3},uHeightMap:oe.uHeightMap,uHeightBounds:oe.uHeightBounds},vertexShader:`varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:Cy,depthTest:!1,depthWrite:!1}),a=new ta(e),o=new tt.Vector3(0,-2,0),s=new tt.Vector2(1e9,1e9);return{update(r,n){let i=oe.uSunDir.value,l=Math.max(Math.abs(n.x-s.x),Math.abs(n.z-s.y))>In/4;if(!l&&o.y>-1.5&&i.angleTo(o)<.005)return;l&&s.set(Math.round(n.x/64)*64,Math.round(n.z/64)*64),o.copy(i);let c=e.uniforms.uBounds.value.set(s.x-In/2,s.y-In/2,s.x+In/2,s.y+In/2);e.uniforms.uSun.value.copy(i);let h=r.getRenderTarget();r.setRenderTarget(t),a.render(r),r.setRenderTarget(h),eh.uGrassSunMap.value=t.texture,eh.uGrassSunBounds.value.copy(c)},invalidate(){o.set(0,-2,0)}}}var th,Jc,Lm,Ey,Mm,Fm,ah,eh,_y,oh,Dm,Hm,Ty,Ry,zm,Ay,My,km,In,Cy,rh=he(()=>{uo();Lt();yo();Rt();aa();Bo();tl();Go();Ps();Zc();Or();th={value:new tt.Vector3($e.x,0,$e.z)},Jc=th,Lm={value:new tt.Vector3},Ey=new tt.Vector3,Mm=0,Fm=new tt.DataTexture(new Uint8Array([255,255,255,255]),1,1);Fm.needsUpdate=!0;ah={uGrassSunMap:{value:Fm},uGrassSunBounds:{value:new tt.Vector4(-1,-1,1,1)}},eh=ah,_y={value:Cr("SCRUB").clone().multiplyScalar(.95)},oh=`
#ifndef BEACH_GRASS_GUST
#define BEACH_GRASS_GUST
const vec3 GRASS_WIND = vec3(0.9397, 0.0, -0.3420);
float grassGust(vec2 xz, float time) {
  vec2 gp = (xz - GRASS_WIND.xz * time * 4.5) / 14.0;
  return vnoise2(gp) * 0.65 + vnoise2(gp * 2.3 + 7.1) * 0.35;
}
#endif
`,Dm=`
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
${oh}
${Qc}
`,Hm=`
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
${hm}
#endif
}
`,Ty=`
${Dm}
${cm}
void main() {
  vec3 transformed = vec3(position);
${Hm}
}
`,Ry=`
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
${Wa}
${vs}
${Qc}
${kr}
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
`,zm=`
if (vGrassLod.x < 0.999 || vGrassLod.y > 0.5) {
  const float BAYER[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
  ivec2 bp = ivec2(gl_FragCoord.xy) & 3;
  float thr = fract((BAYER[bp.y * 4 + bp.x] + 0.5) / 16.0 + vGrassBlade.w * 7.31);
  if ((vGrassLod.y > 0.5) == (thr < vGrassLod.x)) discard;
}
`,Ay=`
{
${zm}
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
`,My=`
{
${zm}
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
`;km=512,In=1024,Cy=`
precision highp float;
precision highp int;
precision highp sampler2D;
${Pa}
uniform vec4 uBounds;
uniform vec3 uSun;
varying vec2 vUv;
void main() {
  vec2 xz = mix(uBounds.xy, uBounds.zw, vUv);
  float v = terrainShadow(vec3(xz.x, terrainHeightAt(xz), xz.y), vec3(0.0, 1.0, 0.0), uSun);
  gl_FragColor = vec4(v, v, v, 1.0);
}
`});import*as ba from"./vendor/three-0.187.0/three.module.js";function Im({groundAt:t}){let e=(qt+1)*(qt+1),a=new Uint32Array(qt*qt*6);for(let d=0,f=0;d<qt;d++)for(let p=0;p<qt;p++){let m=d*(qt+1)+p,v=m+1,x=m+qt+1,g=x+1;a[f++]=m,a[f++]=x,a[f++]=v,a[f++]=v,a[f++]=x,a[f++]=g}let o=new ba.BufferAttribute(a,1),s=new ba.InstancedBufferAttribute(Float32Array.from({length:nh},(d,f)=>f/(nh-1)),1),r=new ba.MeshStandardMaterial({color:16777215,roughness:.85,metalness:0,transparent:!0,depthWrite:!0});r.name="grass-shell",r.onBeforeCompile=d=>{Object.assign(d.uniforms,Na(),ah,Ya,{uTime:oe.uTime,uGrassEye:th,uSunColor:oe.uSunColor}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
${Fy}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${Dy}`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
${Hy}`).replace("#include <color_fragment>",`#include <color_fragment>
${zy}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
}`).replace("#include <lights_fragment_begin>",Oa("gShellSun","gShellDirN")).replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectDiffuse *= mix(1.0, CANOPY_SKY, gShellCanopy) * mix(0.6, 1.0, vShell.z);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{
  // A little light through the blades toward the low sun.
  vec3 V = normalize(cameraPosition - vShellW);
  float fwd = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 6.0);
  totalEmissiveRadiance += uSunColor * gShellAlb * vec3(0.7, 1.0, 0.55) * (0.15 + 0.6 * fwd) * vShell.z * 0.2 * gShellSun / PI;
}`),Ra(d)},r.customProgramCacheKey=()=>"beach-grass-shell-v1";let n=new ba.Mesh(new ba.InstancedBufferGeometry,r);n.name="grass-shell",n.frustumCulled=!1,n.receiveShadow=!0,n.visible=!1,n.renderOrder=1;let i=null,l=null,c={};function h(d,f){i={cx:d,cz:f,row:0,pos:new Float32Array(e*3),nrm:new Float32Array(e*3),shell:new Float32Array(e*4),col:new Float32Array(e*3)}}function u(d){let f=i,p=f.cx-lh,m=f.cz-lh;for(;f.row<=qt;f.row++){if(performance.now()>d)return!1;let w=m+f.row*Us;for(let y=0;y<=qt;y++){let b=p+y*Us,S=f.row*(qt+1)+y;f.pos[S*3]=b,f.pos[S*3+1]=Fe(b,w),f.pos[S*3+2]=w,t(b,w,c);let M=Gm(5.6,6.6,Math.abs(c.road))*Gm(.4,1.2,c.nCrest),A=Bm(M*c.cover*Math.min(1,c.weight/.6)*(1-.5*c.scrub));f.shell[S*4]=A,f.shell[S*4+1]=(1-.45*c.exposure)*(.85+.35*c.moisture),f.col[S*3]=c.r,f.col[S*3+1]=c.g,f.col[S*3+2]=c.b}}let v=f.pos;for(let w=0;w<=qt;w++)for(let y=0;y<=qt;y++){let b=w*(qt+1)+y,S=w*(qt+1)+Math.max(0,y-1),M=w*(qt+1)+Math.min(qt,y+1),A=Math.max(0,w-1)*(qt+1)+y,T=Math.min(qt,w+1)*(qt+1)+y,C=(v[M*3+1]-v[S*3+1])/(v[M*3]-v[S*3]),B=(v[T*3+1]-v[A*3+1])/(v[T*3+2]-v[A*3+2]),H=1/Math.hypot(C,1,B);f.nrm[b*3]=-C*H,f.nrm[b*3+1]=H,f.nrm[b*3+2]=-B*H}let x=new ba.InstancedBufferGeometry;x.setIndex(o),x.setAttribute("position",new ba.BufferAttribute(f.pos,3)),x.setAttribute("normal",new ba.BufferAttribute(f.nrm,3)),x.setAttribute("aShell",new ba.BufferAttribute(f.shell,4)),x.setAttribute("aShellCol",new ba.BufferAttribute(f.col,3)),x.setAttribute("aLayer",s),x.instanceCount=nh;let g=n.geometry;return n.geometry=x,g.deleteAttribute("aLayer"),g.setIndex(null),g.dispose(),n.visible=!0,l=[f.cx,f.cz],i=null,!0}return{mesh:n,update(d,f=Ly){let p=d.position;if(p.y-Fe(p.x,p.z)>ih[1]){n.visible=!1;return}n.visible=!!l,(!l||Math.max(Math.abs(p.x-l[0]),Math.abs(p.z-l[1]))>Wm)&&(!i||Math.max(Math.abs(p.x-i.cx),Math.abs(p.z-i.cz))>Wm)&&h(Math.round(p.x/Us)*Us,Math.round(p.z/Us)*Us),i&&u(l?performance.now()+f:1/0)},pending:()=>i?1:0}}var nh,ky,ih,lh,Us,qt,Wm,Ly,Om,Bm,Gm,Fy,Dy,Hy,zy,Um=he(()=>{Lt();Rt();yo();Bo();tl();Go();rh();Or();nh=12,ky=.15,ih=[26,38],lh=54,Us=.5,qt=Math.round(2*lh/Us),Wm=12,Ly=3,Om=.017,Bm=t=>t<0?0:t>1?1:t,Gm=(t,e,a)=>{let o=Bm((a-t)/(e-t));return o*o*(3-2*o)},Fy=`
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
${oh}
`,Dy=`
{
  float h = aLayer;
  float H = ${ky.toFixed(3)} * aShell.y * aShell.x;
  float dist = length(position - uGrassEye);
  float fade = 1.0 - smoothstep(${ih[0].toFixed(1)}, ${ih[1].toFixed(1)}, dist);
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
`,Hy=`
uniform vec3 uSunColor;
varying vec3 vShellW;
varying vec2 vShellP;
varying vec4 vShell;
varying vec3 vShellCol;
${Dt}
${Wa}
${vs}
${kr}
float gShellSun;
vec3 gShellDirN;
float gShellCanopy;
vec3 gShellAlb;
`,zy=`
{
  float cover = vShell.x, h = vShell.z;
  if (cover <= 0.003) discard;
  // The blade field: one blade per cell, of random length (clumped by a
  // low noise), tapering to its tip.
  vec2 cp = mat2(0.866, 0.5, -0.5, 0.866) * vShellP / ${Om.toFixed(4)};
  vec2 ci = floor(cp), f = cp - ci;
  ivec2 ii = ivec2(ci);
  float rb = hash2i(ii);
  vec2 ctr = vec2(0.22 + 0.56 * hash3i(ivec3(ii, 7)), 0.22 + 0.56 * hash3i(ivec3(ii, 11)));
  float clump = vnoise2(vShellP * 3.1) * 0.6 + vnoise2(vShellP * 0.8 + 3.0) * 0.4;
  float len = (0.35 + 0.65 * rb) * mix(0.55, 1.15, clump);
  float rad = 0.55 * max(0.0, 1.0 - h / len);
  float foot = length(fwidth(vShellP)) / ${Om.toFixed(4)};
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
`});import*as xt from"./vendor/three-0.187.0/three.module.js";function qm({quality:t="high",seed:e=9}={}){let a=performance.now(),o=t==="low",s=Object.entries(Ny).map(([_,E],k)=>({id:_,k,...E,rho0:E.rho0*(o?.45:1),reach:o?E.reach.map(O=>O*.75):E.reach})),r=Am(e,t),n=["position","normal","aBlade","aRoot","aSide","aCard"],i=um(),l={};for(let _ of s){let E={density:{d0:_.d0,floor:_.floor,reach:_.reach},widen:_.widen,shadows:_.casts?i:null,cast:_.cast,bush:!!_.bush};_.lod&&_.lod.geos.forEach((k,O)=>{l[`${_.id}:${k}`]=sh(`grass-${k}`,{...E,lod:{band:_.lod.band,mode:O?"far":"near"}})});for(let k of _.geos||[])l[`${_.id}:${k}`]=sh(`grass-${k}`,{...E,lod:_.fadeIn?{band:_.fadeIn,mode:"far"}:null})}let c=(_,E)=>l[`${_.id}:${E}`],h=new xt.Group;h.name="grass";let u=Nm(),d=new Map,f=(_,E,k)=>{let O=`${_}:${E},${k}`,K=d.get(O);return K||d.set(O,K={grid:new zl(E*_,k*_,_,Oy),users:0,size:_,tx:E,tz:k}),K},p=Im({groundAt:(_,E,k)=>f(32,Math.floor(_/32),Math.floor(E/32)).grid.sample(_,E,k)});h.add(p.mesh);let m=s.map(()=>new Map),v={tiles:0,meshes:0,buildMs:0,built:0},x=[],g=null,w=new xt.Vector3(1e9,0,0),y=new xt.Vector3,b=new xt.Vector3,S=new xt.Frustum,M=new xt.Matrix4,A=new xt.Sphere,T=!0;function C(_){for(let E of _.meshes){h.remove(E);for(let k of n)E.geometry.getAttribute(k)&&E.geometry.deleteAttribute(k);E.geometry.setIndex(null),E.geometry.dispose()}v.meshes-=_.meshes.length,_.meshes=[]}function B(_,E,k){C(k);let O=k.hasGrid&&d.get(`${_.tile}:${E}`);O&&--O.users<=0&&d.delete(`${_.tile}:${E}`),m[_.k].delete(E),v.tiles--}function H(_,E,k){let O=_.tile,K=_.rho0*O*O;return{sp:_,tile:E,level:k,size:O,nMax:K,n:Math.ceil(K*k),i:0,r:Be(la(E.tx,E.tz,_.k*7919+e)*4294967296),grid:null,out:{},s:{}}}function $(_,E){let{sp:k,tile:O,size:K,r:ee,out:N,s:Y}=_;if(!_.grid){let fe=f(K,O.tx,O.tz);if(O.hasGrid||(fe.users++,O.hasGrid=!0),_.grid=fe.grid,performance.now()>E)return!1}let ne=O.tx*K,me=O.tz*K,xe=k.cover==="ice";for(;_.i<_.n;_.i++){if((_.i&127)===0&&performance.now()>E)return!1;let fe=ne+ee()*K,Z=me+ee()*K,ae=(_.i+.5)/_.nMax,ue=ee()*Py,Le=ee(),ce=ee();if(_.grid.sample(fe,Z,Y),Math.abs(Y.road)<6||Y.nCrest<(xe?.3:.4)||ce>(xe?Y.ice:k.gate?k.gate(Y):Y.cover*Y.weight))continue;let ge=k.pick(Y,ee,fe,Z);if(!ge)continue;let pe=N[ge.geo]||=[],[_e,Oe,Je]=ge.col||[Y.r,Y.g,Y.b];pe.push(fe,Fe(fe,Z)-.02,Z,ue,ge.sx,ge.sy,Y.hx,Y.hz,Y.exposure,Le,_e,Oe,Je,ae)}return Q(_),!0}let U=new xt.Matrix4,P=new xt.Quaternion,X=new xt.Vector3,V=new xt.Vector3,q=new xt.Vector3(0,1,0),j=14;function Q(_){let{sp:E,tile:k,out:O}=_;C(k),k.level=_.level;let K=0;for(let[ee,N]of Object.entries(O)){let Y=N.length/j;K+=Y;let ne=new Float32Array(Y*16),me=new Float32Array(Y*4),xe=new Float32Array(Y*4),fe=1/0,Z=-1/0;for(let ge=0;ge<Y;ge++){let pe=ge*j;P.setFromAxisAngle(q,N[pe+3]),X.set(N[pe+4],N[pe+5],N[pe+4]),V.set(N[pe],N[pe+1],N[pe+2]),U.compose(V,P,X).toArray(ne,ge*16),me.set([N[pe+6],N[pe+7],N[pe+8],N[pe+9]],ge*4),xe.set([N[pe+10],N[pe+11],N[pe+12],N[pe+13]],ge*4),fe=Math.min(fe,N[pe+1]),Z=Math.max(Z,N[pe+1])}let ae=new xt.InstancedBufferAttribute(ne,16),ue=new xt.InstancedBufferAttribute(me,4),Le=new xt.InstancedBufferAttribute(xe,4),ce=E.lod&&ee===E.id?E.lod.geos:[ee];for(let ge of ce){let pe=r[ge],_e=new xt.BufferGeometry;for(let Xe of n)pe.getAttribute(Xe)&&_e.setAttribute(Xe,pe.getAttribute(Xe));_e.setIndex(pe.index),_e.setAttribute("aInst",ue),_e.setAttribute("aInstCol",Le);let Oe=new xt.InstancedMesh(_e,c(E,ge),Y);Oe.instanceMatrix=ae;let Je=E.tile/2;Oe.boundingSphere=new xt.Sphere(new xt.Vector3(k.tx*E.tile+Je,(fe+Z)/2,k.tz*E.tile+Je),Je*Math.SQRT2+(Z-fe)/2+2.5),Oe.receiveShadow=!0,Oe.name=`grass-${ge}`,Oe.userData.lod=E.lod?E.lod.geos.indexOf(ge):-1,Oe.userData.casts=!!E.casts,Oe.userData.tile=k,Oe.userData.sp=E,h.add(Oe),k.meshes.push(Oe)}}v.meshes+=k.meshes.length,v.built++,k.count=K,se(E,k)}function se(_,E){if(!_.lod)return;let[k,O]=F(_,E);for(let K of E.meshes)K.visible=K.userData.lod===0?k<_.lod.band[1]+2:O>_.lod.band[0]-2}let W=0;function F(_,E){let k=E.tx*_.tile,O=E.tz*_.tile,K=k+_.tile,ee=O+_.tile,N=Math.max(k-w.x,0,w.x-K),Y=Math.max(O-w.z,0,w.z-ee),ne=Math.max(Math.abs(w.x-k),Math.abs(w.x-K)),me=Math.max(Math.abs(w.z-O),Math.abs(w.z-ee));return[Math.hypot(N,Y,W),Math.hypot(ne,me,W)]}function L(_){w.copy(_.position),W=Math.max(0,w.y-Fe(w.x,w.z)-3),_.getWorldDirection(y),M.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),S.setFromProjectionMatrix(M),x=[];for(let E of s){let k=E.tile,O=E.reach[1],K=Math.floor((w.x-O)/k),ee=Math.floor((w.x+O)/k),N=Math.floor((w.z-O)/k),Y=Math.floor((w.z+O)/k),ne=m[E.k],me=new Set;for(let xe=N;xe<=Y;xe++)for(let fe=K;fe<=ee;fe++){let Z=`${fe},${xe}`,ae=ne.get(Z)||{tx:fe,tz:xe,level:0,meshes:[]},[ue]=F(E,ae);if(ue>O)continue;A.center.set(fe*k+k/2,Fe(fe*k+k/2,xe*k+k/2),xe*k+k/2),A.radius=k*.75+40;let Le=S.intersectsSphere(A);if(E.inView&&!Le&&ue>k&&!ne.has(Z))continue;me.add(Z);let ce=By(E,Math.max(0,ue-8)),ge=Wy.find(pe=>pe>=ce-1e-6)??1;ne.has(Z)||(ne.set(Z,ae),v.tiles++),se(E,ae),ae.level<ge&&x.push({sp:E,tile:ae,level:ge,prio:ue+(Le?0:1e3)})}for(let[xe,fe]of ne)me.has(xe)||F(E,fe)[0]>O+k*.5&&B(E,xe,fe)}for(let[E,k]of d){if(k.users>0)continue;let O=(k.tx+.5)*k.size,K=(k.tz+.5)*k.size;Math.hypot(O-w.x,K-w.z)>150&&d.delete(E)}x.sort((E,k)=>E.prio-k.prio),g&&!m[g.sp.k].has(`${g.tile.tx},${g.tile.tz}`)&&(g=null),g&&(x=x.filter(E=>E.tile!==g.tile))}function G(_,E){Pm(E.position),u.update(_,E.position),(T||E.position.distanceTo(w)>2||E.getWorldDirection(b).dot(y)<.995)&&L(E);let k=performance.now();for(;g||x.length;){if(!g){let K=x.shift();if(K.tile.level>=K.level)continue;g=H(K.sp,K.tile,K.level),g.inView=K.prio<1e3}let O=T&&g.inView?1/0:k+Gy;if(!$(g,O))break;g=null}p.update(E),v.buildMs+=performance.now()-k,T=!1}let R=[];function z(_,E){if(R.length=0,h.userData.castShadows!==!1)for(let k of h.children)!k.visible||!k.userData.casts||!k.count||F(k.userData.sp,k.userData.tile)[0]<(k.userData.sp.cast||i.range)[1]&&R.push(k);i.render(_,E,R)}return h.userData.update=G,h.userData.renderShadows=z,h.userData.addContact=(_,E)=>i.addContact(_,E),h.userData.shadowsOff=()=>i.enable(!1),h.userData.shadowTarget=i.target,h.userData.pending=()=>x.length+(g?1:0)+p.pending(),h.userData.invalidate=()=>u.invalidate(),h.userData.stats=v,h.userData.counts=()=>{let _={};for(let E of h.children)E.visible&&E.isInstancedMesh&&(_[E.name]=(_[E.name]||0)+E.count);return _},v.setupMs=performance.now()-a,h}var Py,Vm,Un,Ny,Wy,Oy,Gy,By,$m=he(()=>{Jt();Rt();aa();Zc();$c();rh();Or();Um();Py=Math.PI*2,Vm=t=>t<0?0:t>1?1:t,Un=["SCRUB_OLIVE","SCRUB_BROWN","SCRUB_GOLD","SCRUB_GREY","SCRUB_DARK"].map(Cr),Ny={sod:{tile:32,rho0:2.5,d0:18,floor:.3,reach:[35,50],widen:1.5,geos:["fescue"],pick:(t,e)=>e()>.35+.65*t.exposure?null:{geo:"fescue",sx:1.1+.5*e(),sy:(1-.45*t.exposure)*(.7+.4*e())}},ice:{tile:32,rho0:18,d0:15,floor:.3,reach:[22,32],widen:1.4,geos:["ice"],cover:"ice",pick:(t,e)=>({geo:"ice",sx:.9+.5*e(),sy:(1-.3*t.exposure)*(.8+.4*e())})},tuft:{tile:128,rho0:.6,d0:60,floor:.25,reach:[420,520],fadeIn:[26,44],widen:2,geos:["tuft"],inView:!0,pick:(t,e)=>({geo:"tuft",sx:1+.4*e(),sy:1.1*(1-.4*t.exposure)*(.8+.5*t.moisture)})},straw:{tile:64,rho0:3,d0:40,floor:.2,reach:[200,260],widen:3,casts:!0,lod:{geos:["strawNear","strawFar"],band:[35,60]},pick:(t,e)=>{let a=wa(.2,.5,t.dryness+.45*(t.straw-.5));return e()>a*(1-.6*t.moisture)?null:{geo:"straw",sx:1,sy:(1-.5*t.exposure)*(1+.25*t.moisture)*(.8+.4*e())}}},reed:{tile:64,rho0:1.2,d0:120,floor:.35,reach:[270,340],widen:1.5,casts:!0,lod:{geos:["reedNear","reedFar"],band:[25,45]},pick:(t,e)=>{if(e()>Vm(-.08+1.15*t.moisture)*(1-.35*t.exposure))return null;let a=1.3*(.75+.5*e())*(1-.35*t.exposure)*(1+.25*t.moisture);return{geo:"reed",sx:a*(.9+.3*e()),sy:a}}},native:{tile:64,rho0:1.8,d0:45,floor:.3,reach:[140,180],widen:1.5,casts:!0,geos:["needle","fescue"],pick:(t,e)=>{let a=.15+.85*t.exposure,o=.35*Vm(1-1.5*t.moisture)*(1-t.exposure),s=e()*1.2;return s<a?{geo:"fescue",sx:1.2*(.9+.4*e()),sy:1.2*(1-.4*t.exposure)*(.8+.4*e())}:s<a+o?{geo:"needle",sx:1.6*(.9+.3*e()),sy:1.5*(.8+.4*e())}:null}},scrub:{tile:64,rho0:.55,d0:160,floor:.38,reach:[380,470],widen:1.35,inView:!0,casts:!0,cast:[32,46],bush:!0,lod:{geos:["scrubNear","scrubFar"],band:[16,32]},gate:t=>t.cover*t.scrub*wa(6,10,t.road),pick:(t,e)=>{let a=e()<.04+.3*t.moisture,o=e(),s=a?Un[4].clone():Un[0].clone().lerp(Un[1],o).lerp(Un[2],Math.max(0,t.dryness-.3)*e()).lerp(Un[3],.35*e());s.multiplyScalar(.85+.3*e());let r=a?1+.6*e():.55+1*e()**1.5;return{geo:"scrub",sx:r,sy:(a?1.1:.62+.15/r)*r*(.8+.4*e())*(1-.3*t.exposure),col:[s.r,s.g,s.b]}}},pampas:{tile:64,rho0:.06,d0:200,floor:.5,reach:[260,320],widen:1,casts:!0,geos:["pampas"],gate:t=>t.cover,pick:(t,e,a,o)=>{let s=Math.abs(t.road);return s<6.3||s>10||Ne(a/45,o/45+7)<.55?null:{geo:"pampas",sx:.9+.3*e(),sy:.9+.25*e()}}}},Wy=[.2,.35,.55,.8,1],Oy=16,Gy=4,By=(t,e)=>{let a=e/t.d0;return Math.max(t.floor,1/(1+a*a))*(1-wa(t.reach[0],t.reach[1],e))}});import*as Mt from"./vendor/three-0.187.0/three.module.js";function Iy(t){let e=Math.min(1,Math.max(0,(t-218)/16)),a=Math.min(1,Math.max(0,(t-322)/16)),o=r=>r*r*(3-2*r);return 1-.72*(o(e)*(1-o(a)))}function Km({quality:t="high"}={}){let e=jm[t]||jm.high,a=performance.now(),o=Uf({cx:$e.x,cz:$e.z,bounds:ch,nTheta:e.nTheta,nR:e.nR,s0:e.s0,density:Iy}),{nTheta:s,nR:r}=o,n=r+1,i=s*n,l=new Float32Array(i*3),c=new Float32Array(i),h=new Float32Array(i*4),u=new Float32Array(i*4),d={};for(let W=0;W<s;W++){let F=o.cos[W],L=o.sin[W];for(let G=0;G<=r;G++){let R=o.radius(W,G),z=o.cx+F*R,_=o.cz+L*R;Nt(z,_,d);let E=W*n+G;l[E*3]=z,l[E*3+1]=d.y,l[E*3+2]=_,c[E]=d.y,h[E*4]=d.n-d.toeN,h[E*4+1]=d.n-d.crestN,h[E*4+2]=d.roadDist,h[E*4+3]=d.n,u[E*4]=d.headland,u[E*4+1]=d.rock,u[E*4+2]=d.canyon,u[E*4+3]=d.bluffH}}let f=performance.now(),p=new Float32Array(i*3);for(let W=0;W<s;W++){let F=(W+1)%s*n,L=(W-1+s)%s*n,G=W*n;for(let R=1;R<=r;R++){let z=G+R,_=G+Math.min(r,R+1),E=G+R-1,k=l[_*3]-l[E*3],O=l[_*3+1]-l[E*3+1],K=l[_*3+2]-l[E*3+2],ee=F+R,N=L+R,Y=l[ee*3]-l[N*3],ne=l[ee*3+1]-l[N*3+1],me=l[ee*3+2]-l[N*3+2],xe=ne*K-me*O,fe=me*k-Y*K,Z=Y*O-ne*k;fe<0&&(xe=-xe,fe=-fe,Z=-Z);let ae=Math.hypot(xe,fe,Z)||1;p[z*3]=xe/ae,p[z*3+1]=fe/ae,p[z*3+2]=Z/ae}}{let F=o.cx,L=o.cz,G=(Fe(F+.25,L)-Fe(F-.25,L))/(2*.25),R=(Fe(F,L+.25)-Fe(F,L-.25))/(2*.25),z=Math.hypot(G,1,R);for(let _=0;_<s;_++){let E=_*n;p[E*3]=-G/z,p[E*3+1]=1/z,p[E*3+2]=-R/z}}let m=new Uint32Array(s*r*6),v=0;for(let W=0;W<s;W++){let F=W*n,L=(W+1)%s*n;for(let G=0;G<r;G++){let R=F+G,z=F+G+1,_=L+G,E=L+G+1;m[v++]=R,m[v++]=_,m[v++]=z,m[v++]=z,m[v++]=_,m[v++]=E}}let x=new Mt.BufferGeometry;x.setAttribute("position",new Mt.BufferAttribute(l,3)),x.setAttribute("normal",new Mt.BufferAttribute(p,3)),x.setAttribute("aGeo0",new Mt.BufferAttribute(h,4)),x.setAttribute("aGeo1",new Mt.BufferAttribute(u,4)),x.setIndex(new Mt.BufferAttribute(m,1)),x.computeBoundingSphere();let g=performance.now();If(x);let w=performance.now(),[y,b,S,M]=ch,A=e.mapW,T=e.mapH,C=new Uint16Array(A*T);Vf(o,c,ch,A,T,(W,F)=>{C[W]=Vy(F)});let B=new Mt.DataTexture(C,A,T,Mt.RedFormat,Mt.HalfFloatType);B.minFilter=Mt.LinearFilter,B.magFilter=Mt.LinearFilter,B.wrapS=B.wrapT=Mt.ClampToEdgeWrapping,B.generateMipmaps=!1,B.colorSpace=Mt.NoColorSpace,B.needsUpdate=!0;let H=new Mt.Vector4(y,b,S,M);oe.uHeightMap.value=B,oe.uHeightBounds.value.copy(H);let $=performance.now(),U=new Mt.Mesh(x,mm());U.name="terrain",U.receiveShadow=!0,U.castShadow=!1,U.frustumCulled=!1,U.onBeforeRender=(W,F)=>{el(W,F),Fl(W)};let P=performance.now(),X=wm(),V=ym(),q=performance.now(),j=qm({quality:t}),Q=performance.now();U.add(X,V,j),X.traverse(W=>{W.isMesh&&j.userData.addContact(W,{range:null,maxAlong:320})}),V.traverse(W=>{W.isMesh&&W.castShadow&&j.userData.addContact(W)});let se={vertices:i,triangles:m.length/3,sampleMs:f-a,meshMs:g-f,shoreMs:w-g,heightMapMs:$-w,propsMs:q-P,grassMs:Q-q,totalMs:$-a+(Q-P),trees:X.userData.counts,grass:j.userData.stats};return{mesh:U,heightMap:B,bounds:H,grid:o,stats:se,grass:j}}function Vy(t){Xm[0]=t;let e=Uy[0],a=e>>>16&32768,o=(e>>>23&255)-112;return o<=0?a:o>30?a|31744:a|(o<<10)+((e&8388607)+4096>>>13)}var ch,jm,Xm,Uy,Ym=he(async()=>{Lt();Rt();Wo();qf();await vm();bm();await Sm();$m();Go();await Wr();ch=[-3500,-7e3,6e3,13e3],jm={high:{nTheta:2048,nR:511,s0:.4,mapW:2048,mapH:4096},low:{nTheta:1024,nR:255,s0:.6,mapW:1024,mapH:2048}};Xm=new Float32Array(1),Uy=new Uint32Array(Xm.buffer)});import*as wt from"./vendor/three-0.187.0/three.module.js";function Nl(t,e,a,o,s,r,n){let i=[],l=s/r;for(let c=0;c<=r;c++)i.push([e,a,o]),o+=(t()-.5)*.6+n,e+=Math.cos(o)*l,a+=Math.sin(o)*l;return i}function $y(t,e,a,o,s,r){let n=a.length-1,i=8,l=t.pos.length/3;for(let h=0;h<=n;h++){let u=h/n,d=.008+.012*Math.pow(u,1.3),[f,p,m]=a[h],v=-Math.sin(m),x=Math.cos(m),g=o.stipe.clone().lerp(o.stipeTop,u),w=d*.85+.001+r(f,p)*.6;for(let y=0;y<=i;y++){let b=y/i*Vs,S=Math.cos(b)*d,M=Math.sin(b)*d*.85,A=M<-d*.3&&e()<s?g.clone().lerp(Qm,.6):g;t.v(f+v*S,w+M,p+x*S,A,0)}}let c=i+1;for(let h=0;h<n;h++)for(let u=0;u<i;u++){let d=l+h*c+u,f=d+1,p=d+c,m=p+1;t.idx.push(d,f,p,f,m,p)}}function jy(t,e,a,o,s,r,n){let i=new wt.SphereGeometry(r,12,8);i.scale(1.5,.85,1),i.rotateY(-s),i.translate(e,a+r*.6,o);let l=i.attributes.position,c=t.pos.length/3;for(let h=0;h<l.count;h++)t.v(l.getX(h),l.getY(h),l.getZ(h),n.bulb,.3);for(let h=0;h<i.index.count;h++)t.idx.push(c+i.index.getX(h))}function hh(t,e,a,o,s,r,n,i,l,c,h){let u=a.length-1,d=t.pos.length/3,f=e()*Vs,p=30+25*e(),m=e()*Vs,v=3+4*e();for(let x=0;x<=u;x++){let g=x/u,[w,y,b]=a[x],S=-Math.sin(b),M=Math.cos(b),A=o(g)/2,T=i*Math.max(0,Math.sin(g*v+m))**2,C=i*.6*Math.sin(g*v*.7+m),B=.003+r+n(w,y)+T,H=g*p,$=l*Math.sin(H+f),U=l*Math.sin(H*1.13+f+1.7),P=e()<h?s.clone().lerp(Qm,.5):s;t.v(w-S*A,B+Math.max(0,$)-C*A*4,y-M*A,P,c),t.v(w,B+l*.15,y,P,c),t.v(w+S*A,B+Math.max(0,U)+C*A*4,y+M*A,P,c)}for(let x=0;x<u;x++){let g=d+x*3;t.idx.push(g,g+3,g+1,g+1,g+3,g+4,g+1,g+4,g+2,g+2,g+4,g+5)}}function Ky(t,e){let a=Be(t*37+11),o=new uh,s=0,r=[],n=(h,u)=>{let d=0;for(let[f,p,m,v]of r)d=Math.max(d,v*Math.exp(-(((h-f)**2+(u-p)**2)/(m*m))));return d},i=1+Math.floor(a()*2.6),l=[];for(let h=0;h<i;h++){let u=(a()-.5)*.8,d=(a()-.5)*.8;r.push([u+(a()-.5)*.3,d+(a()-.5)*.3,.35+.35*a(),.1+.18*a()]),l.push([u,d])}for(let[h,u]of l){let d=2.5+3.5*a(),f=Nl(a,h,u,a()*Vs,d,40,(a()-.5)*.3).reverse().map(([v,x,g])=>[v,x,g+Math.PI]);$y(o,a,f,e,.35,n);let p=f[f.length-1][2],m=14+Math.floor(a()*12);for(let v=0;v<m;v++){let x=1+2*a(),g=.1+.1*a(),w=p+(a()-.5)*3,y=Nl(a,h+Math.cos(w)*.05,u+Math.sin(w)*.05,w,x,22,(a()-.5)*.35);s+=.004,hh(o,a,y,b=>g*(.3+.7*Math.sin(Math.PI*Math.min(1,.15+b*.95))),e.blade[v%3],s,n,.02+.06*a(),.008+.016*a(),1,.25)}jy(o,h,n(h,u)+s,u,p,.04+.025*a(),e)}for(let h=0;h<3;h++){let u=Nl(a,a()-.5,a()-.5,a()*Vs,1+1.5*a(),18,(a()-.5)*.3);s+=.003,hh(o,a,u,()=>.016,e.boa,s,n,.03,.003,.4,.3)}let c=4+Math.floor(a()*5);for(let h=0;h<c;h++){let u=Nl(a,(a()-.5)*1.5,(a()-.5)*1.5,a()*Vs,.5+.8*a(),10,(a()-.5)*.4);s+=.002,hh(o,a,u,()=>.006,e.eel,s,n,.01,.002,1,.2)}return o.geometry()}function Xy(t){let e=new wt.MeshPhysicalMaterial({color:16777215,vertexColors:!0,side:wt.DoubleSide,metalness:0,roughness:t?.5:.75,clearcoat:t?.6:.15,clearcoatRoughness:t?.16:.4});e.name=t?"kelp-fresh":"kelp-dry";let a=t?1:.25;return e.onBeforeCompile=o=>{Object.assign(o.uniforms,Na(),{uSunColor:oe.uSunColor}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
${Wa}
float gKelpSun;`).replace("#include <color_fragment>",`#include <color_fragment>
gKelpSun = cloudShadow(vKelpWPos) * terrainShadow(vKelpWPos, vec3(0.0, 1.0, 0.0), uSunDir);`).replace("#include <lights_fragment_begin>",Oa("gKelpSun")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{
  // Thin blades glow amber when the low sun shines through them.
  vec3 V = normalize(cameraPosition - vKelpWPos);
  float fwd = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 4.0);
  totalEmissiveRadiance += uSunColor * diffuseColor.rgb * vec3(1.0, 0.85, 0.45) * vThin * (0.12 + 0.5 * fwd) * ${a.toFixed(2)} * 0.5 * gKelpSun / PI;
}`),Ra(o)},e.customProgramCacheKey=()=>`beach-kelp-${t?"f":"d"}-v4`,e}function Yy(t){let e=Co(t);return{x:e.x,nx:e.nx,nz:e.nz}}function Zm({seed:t=1}={}){let e=new wt.Group;e.name="kelp-wrack";let a=Be(t*211+3),o=[];for(let h=0;h<26;h++){let u=h===0?$e.z-7:a()<.5?$e.z+(a()-.5)*420:ea[0]+40+a()*(ea[1]-ea[0]-80);o.push({z:u,count:2+Math.floor(a()*4)})}let s={fresh:[],dry:[]};for(let h of o)for(let u=0;u<h.count;u++){let d=a()<.55,f=h.z+(a()-.5)*5,p=Yy(f),m=d?1.45+.3*a():1.75+.35*a(),v=4;for(let x=0;x<80&&!(Fe(p.x+p.nx*v,f+p.nz*v)>m);x++)v+=.5;v+=(a()-.5)*1.5,s[d?"fresh":"dry"].push({x:p.x+p.nx*v,z:f+p.nz*v,yaw:a()*Vs,sc:.8+.4*a()})}let r=new wt.Matrix4,n=new wt.Quaternion,i=new wt.Vector3,l=new wt.Vector3,c=new wt.Vector3(0,1,0);for(let[h,u]of Object.entries(s)){let d=h==="fresh",f=Xy(d),p=[0,1,2,3].map(m=>Ky(t*10+m+(d?0:50),qy[h]));p.forEach((m,v)=>{let x=u.filter((w,y)=>y%p.length===v);if(!x.length)return;let g=new wt.InstancedMesh(m,f,x.length);x.forEach((w,y)=>{let b=Fe(w.x,w.z),S=Fe(w.x+.5,w.z)-Fe(w.x-.5,w.z),M=Fe(w.x,w.z+.5)-Fe(w.x,w.z-.5);n.setFromUnitVectors(c,new wt.Vector3(-S,1,-M).normalize()),n.multiply(new wt.Quaternion().setFromAxisAngle(c,w.yaw)),i.set(w.sc,1,w.sc),l.set(w.x,b,w.z),g.setMatrixAt(y,r.compose(l,n,i))}),g.name=`kelp-${h}`,g.castShadow=!0,g.receiveShadow=!0,g.computeBoundingSphere(),e.add(g)})}return e}var Vs,na,qy,Qm,uh,Jm=he(()=>{Lt();Jt();Rt();Bo();Go();Vs=Math.PI*2,na=t=>new wt.Color(t),qy={fresh:{stipe:na("#3E3018"),stipeTop:na("#56421E"),bulb:na("#634C24"),blade:[na("#5A4620"),na("#6A5224"),na("#4E3E1C")],boa:na("#33281A"),eel:na("#4E5228")},dry:{stipe:na("#33281A"),stipeTop:na("#3E3020"),bulb:na("#4A3A22"),blade:[na("#2E2416"),na("#3A2C18"),na("#2A2014")],boa:na("#241C12"),eel:na("#4A4630")}},Qm=na("#B8A27A"),uh=class{constructor(){this.pos=[],this.col=[],this.thin=[],this.idx=[]}v(e,a,o,s,r){return this.pos.push(e,a,o),this.col.push(s.r,s.g,s.b),this.thin.push(r),this.pos.length/3-1}geometry(){let e=new wt.BufferGeometry;return e.setAttribute("position",new wt.Float32BufferAttribute(this.pos,3)),e.setAttribute("color",new wt.Float32BufferAttribute(this.col,3)),e.setAttribute("aThin",new wt.Float32BufferAttribute(this.thin,1)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}}});import*as We from"./vendor/three-0.187.0/three.module.js";function sv(t){let e=Math.abs(t.y)<.9?new We.Vector3(0,1,0):new We.Vector3(1,0,0),a=new We.Vector3().crossVectors(t,e).normalize(),o=new We.Vector3().crossVectors(a,t).normalize();return[a,o]}function dh(t,e){let{nu:a,nt:o,length:s,seed:r}=e,n=e.kind??$s.WOOD,i=t.count,l=new We.Vector3,c=new We.Vector3,h=null,u=null,d=[],f=e.unitWrap?1:Math.max(1,Math.round(js*e.radius(.5,0)/Qy[n]));for(let v=0;v<=a;v++){let x=v/a;e.centre(x,l),e.tangent(x,c),h?(h.addScaledVector(c,-h.dot(c)).normalize(),u.crossVectors(h,c).normalize()):[h,u]=sv(c),d.push([h.clone(),u.clone()]);let g=x*s,w=e.plate?-1:e.tipOnly?(s-g)*4:Math.min(g,s-g);for(let y=0;y<=o;y++){let b=y/o*js,S=e.radius(x,b);qs.copy(l).addScaledVector(h,Math.cos(b)*S).addScaledVector(u,Math.sin(b)*S),t.vert(qs,g,b*e.radius(x,0),r,w,[y/o*f,0,0,n])}}let p=o+1;for(let v=0;v<a;v++)for(let x=0;x<o;x++){let g=i+v*p+x,w=g+1,y=g+p,b=y+1;t.idx.push(g,y,w,w,y,b)}let m=(v,x)=>{e.centre(v,l),e.tangent(v,c);let g=Math.round(v*a),w=i+g*p,[y,b]=d[g],S=e.radius(v,0),M=n===$s.ROOT?n:$s.END;ev.copy(l).addScaledVector(c,(x?1:-1)*-.25*S);let A=t.vert(ev,v*s,0,r,0,[0,0,0,M]),T=t.count;for(let C=0;C<=o;C++){let B=(w+C)*3;qs.set(t.pos[B],t.pos[B+1],t.pos[B+2]);let H=qs.x-l.x,$=qs.y-l.y,U=qs.z-l.z,P=(H*y.x+$*y.y+U*y.z)/(2*S),X=(H*b.x+$*b.y+U*b.z)/(2*S);t.vert(qs,v*s,0,r,0,[0,P,X,M])}for(let C=0;C<o;C++)x?t.idx.push(A,T+C+1,T+C):t.idx.push(A,T+C,T+C+1)};e.capStart&&m(0,!1),e.capEnd&&m(1,!0)}function rv(t,{p0:e,dir:a,L:o,R:s,seed:r,taper:n,bow:i,rootWad:l,unitWrap:c=!1}){let h=Be(r*7919+13),[u,d]=sv(a),f=i*o,p=h()*js,m=[],v=Math.floor(o/1.8*h());for(let A=0;A<v;A++)m.push([.1+.8*h(),h()*js,.18+.25*h()]);let x=h()*100,g=l?1.2:.25*h(),w=(A,T)=>{let C=1-(1-n)*Math.pow(A,1.3);C*=1+g*Math.exp(-(A*o)/(1.6*s+.3)),C*=1+.1*Math.cos(2*T+3*Ne(A*o*.3+x,1))+.08*(Ne(A*o*.8+x,T*1.6)-.5)+.06*(Ne(A*o*3+x,T*3)-.5);for(let[B,H,$]of m){let U=(A-B)*o/s,P=Math.atan2(Math.sin(T-H),Math.cos(T-H));C+=$*Math.exp(-(U*U)*2.5-P*P*6)}return A>.97&&(C*=1-.25*Ne(T*3+x,5)),s*C},y=(A,T)=>T.copy(e).addScaledVector(a,A*o).addScaledVector(u,f*Math.sin(Math.PI*A)*Math.cos(p)).addScaledVector(d,f*Math.sin(Math.PI*A)*Math.sin(p)),b=(A,T)=>{let C=new We.Vector3,B=new We.Vector3;return y(Math.max(0,A-.01),C),y(Math.min(1,A+.01),B),T.subVectors(B,C).normalize()},S=Math.min(48,Math.max(10,Math.round(o/.3))),M=s>.35?18:14;dh(t,{nu:S,nt:M,length:o,seed:r,centre:y,tangent:b,radius:w,capStart:!l,capEnd:!0,unitWrap:c}),l&&Zy(t,{p0:e,dir:a,R:s,seed:r,r:h,e1:u,e2:d})}function Zy(t,{p0:e,dir:a,R:o,seed:s,r,e1:n,e2:i}){let l=o*(2.6+.8*r())+.3,c=o*2,h=r()*50;dh(t,{nu:6,nt:30,length:c,seed:s+.11,plate:!0,kind:$s.ROOT,centre:(p,m)=>m.copy(e).addScaledVector(a,(p-.7)*c),tangent:(p,m)=>m.copy(a),radius:(p,m)=>l*(.6+.5*Ne(m*2.2+h,p*2)+.25*Ne(m*6+h,p*4+2)+.1*Ne(m*15+h,p*6))*(.45+.55*Math.sin(Math.PI*Math.min(1,.25+p*1.1)*.62+.3)),capStart:!0,capEnd:!1});let u=26+Math.floor(r()*12),d=1.3*o+.5,f=(p,m,v,x,g,w,y)=>{let b=r()*js,S=[];for(let A=0;A<=8;A++){let T=A/8;S.push(p.clone().addScaledVector(m,v*T).addScaledVector(a,-v*g*T*T*.5).addScaledVector(n,.12*v*Math.sin(T*5+b)*T).addScaledVector(i,.12*v*Math.cos(T*4+b)*T))}let M=new We.CatmullRomCurve3(S);if(dh(t,{nu:9,nt:y?5:7,length:v,seed:w,centre:(A,T)=>T.copy(M.getPoint(A)),tangent:(A,T)=>T.copy(M.getTangent(A)),radius:A=>x*Math.pow(1-.9*A,1.4)+.01,capStart:!1,capEnd:!0,tipOnly:!0,kind:$s.ROOT}),!y){let A=1+Math.floor(r()*3);for(let T=0;T<A;T++){let C=.35+.5*r(),B=M.getPoint(C),H=M.getTangent(C),U=new We.Vector3().crossVectors(H,a).normalize().multiplyScalar(r()<.5?1:-1).addScaledVector(H,.8).normalize();f(B,U,v*(.3+.3*r()),x*(.35+.2*r())*(1-.8*C),g*.5,w+.5+T,1)}}};for(let p=0;p<u;p++){let m=p/u*js+r()*.4,v=new We.Vector3().addScaledVector(n,Math.cos(m)).addScaledVector(i,Math.sin(m)).addScaledVector(a,(r()-.6)*.5).normalize(),x=e.clone().addScaledVector(v,l*(.3+.5*r())).addScaledVector(a,-.45*c);f(x,v,d*(.4+.6*r()),o*(.18+.22*r()),.2+.6*r(),s+p*.37,0)}}function nv(t){let e=Co(t);return{x:e.x,z:t,nx:e.nx,nz:e.nz,tx:-e.nz,tz:e.nx}}function Jy(t){let e=Math.exp(-((t/140)**2)),a=Math.exp(-(((t+165)/35)**2)),o=Math.exp(-(((t-520)/70)**2)),s=Math.exp(-(((t+820)/90)**2));return .06+.22*e+.45*a+.12*o+.1*s}function iv(t,e,a,o){let s=(h,u,d)=>{let f=d[0]-u[0],p=d[1]-u[1],m=Math.max(0,Math.min(1,((h[0]-u[0])*f+(h[1]-u[1])*p)/(f*f+p*p||1)));return Math.hypot(h[0]-u[0]-f*m,h[1]-u[1]-p*m)},r=(h,u,d)=>(u[0]-h[0])*(d[1]-h[1])-(u[1]-h[1])*(d[0]-h[0]),n=r(t,e,a),i=r(t,e,o),l=r(a,o,t),c=r(a,o,e);return n*i<0&&l*c<0?0:Math.min(s(t,a,o),s(e,a,o),s(a,t,e),s(o,t,e))}function e3(t=1){let e=Be(t),a=[],o={},s=ea[0]+25;for(;s<ea[1]-15;){s+=-Math.log(1-e())/Jy(s);let r=nv(s);Nt(r.x+r.nx*10,s,o);let n=o.toeN;if(n<6)continue;let i=3+12*Math.pow(e(),2),l=Math.min(1.2,Math.max(.3,.22+i*.05+(e()-.3)*.3)),c=l/2,h=i>6&&l>.6&&e()<.3,u=n-1-c-Math.min(n*.45,12)*Math.pow(e(),1.7),d=(e()-.5)*.7;e()<.18&&(d=(e()<.5?1:-1)*(.9+.6*e()));let f=Math.cos(d),p=Math.sin(d),m=r.tx*f+r.nx*p,v=r.tz*f+r.nz*p,x=r.x+r.nx*u,g=s+r.nz*u,w=[x-m*i/2,g-v*i/2],y=[x+m*i/2,g+v*i/2],b=Nt(w[0],w[1],{}),S=Nt(y[0],y[1],{});if(b.n>b.toeN-.3-c||S.n>S.toeN-.3-c||b.n<8||S.n<8)continue;let M=null,A=!1;for(let T of a){let C=iv(w,y,T.a,T.b);if(C<c+T.R+.1)if(!M&&C===0&&e()<.65&&!T.support)M=T;else{A=!0;break}}A||a.push({a:w,b:y,L:i,R:c,rootWad:h,support:M,seed:a.length+1,taper:.55+.3*e(),bow:.01+.03*e()})}return a}function tv(t,e){let{a,b:o,L:s,R:r}=e,n=[a,o].map(([f,p])=>Fe(f,p)),i=n[0]+r*.55,l=n[1]+r*.55*(1-.3),c=0;for(let f=1;f<8;f++){let p=f/8,m=Fe(a[0]+(o[0]-a[0])*p,a[1]+(o[1]-a[1])*p)+r*.5*(1-.3*p);c=Math.max(c,m-(i+(l-i)*p))}if(i+=c,l+=c,e.support){let f=e.support,p=av(a,o,f.a,f.b),m=f.y0+(f.y1-f.y0)*av(f.a,f.b,a,o)+f.R*.85+r;if(p<.5){let v=(m-l)/Math.max(.15,1-p);i=l+v}else{let v=(m-i)/Math.max(.15,p);l=i+v}}e.y0=i,e.y1=l,e.ground0=n[0],e.ground1=n[1];let h=new We.Vector3(a[0],i,a[1]),u=new We.Vector3(o[0]-a[0],l-i,o[1]-a[1]),d=u.length();u.divideScalar(d),rv(t,{p0:h,dir:u,L:d,R:r,seed:e.seed,taper:e.taper,bow:e.bow,rootWad:e.rootWad})}function av(t,e,a,o){let s=e[0]-t[0],r=e[1]-t[1],n=o[0]-a[0],i=o[1]-a[1],l=s*i-r*n;return Math.abs(l)<1e-9?.5:Math.max(0,Math.min(1,((a[0]-t[0])*i-(a[1]-t[1])*n)/l))}function a3(){return Oa("gWoodSun").replace(/(getDirectionalLightInfo\( directionalLight, directLight \);[\s\S]*?RE_Direct\([^;]*\);)/,`$1
		if (gWoodRough >= 0.0 && gWoodKind < 0.5) gWoodGlint += directLight.color * txGlint(txWoodC, gWoodUV, gWoodDx, gWoodDy, txWoodRes, gWoodTBN, directLight.direction, geometryViewDir, txWoodGlintP, txWoodGlintK.x, txWoodGlintK.y);`)}function ov({instanced:t,grounded:e=!1}){let a=new We.MeshPhysicalMaterial({color:16777215,roughness:.85,metalness:0,clearcoat:1,clearcoatRoughness:.2,anisotropy:1,sheen:1,sheenRoughness:.45,sheenColor:new We.Color(.8,.8,.76)});return a.name=t?"driftwood-instanced":"driftwood",a.onBeforeCompile=o=>{Object.assign(o.uniforms,Na(),Bt),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
${t3}`).replace("#include <normal_fragment_begin>",`#define vUv gWoodUV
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
#endif`).replace("#include <lights_fragment_begin>",a3()).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
}`),Ra(o)},a.defines={},e&&(a.defines.WOOD_GROUNDED=""),a.customProgramCacheKey=()=>`beach-driftwood-${t?"i":"s"}${e?"c":""}-v4`,a}function o3(t){let e=new Wl;return rv(e,{p0:new We.Vector3(0,0,0),dir:new We.Vector3(1,0,0),L:1,R:1,seed:1e3+t,taper:.5,bow:.04,rootWad:!1,unitWrap:!0}),e.geometry()}function lv({seed:t=1}={}){let e=new We.Group;e.name="driftwood";let a=e3(t),o=new Wl;for(let m of a)m.support||tv(o,m);for(let m of a)m.support&&tv(o,m);let s=o.geometry();{let m=s.attributes.position,v=new Float32Array(m.count);for(let x=0;x<m.count;x++)v[x]=m.getY(x)-Fe(m.getX(x),m.getZ(x));s.setAttribute("aGround",new We.BufferAttribute(v,1))}ep(a);let r=new We.Mesh(s,ov({instanced:!1,grounded:!0}));r.name="driftwood-logs",r.castShadow=r.receiveShadow=!0,r.onBeforeRender=(m,v)=>{el(m,v),Fl(m)},e.add(r);let n=Be(t*101+5),i=[0,1,2,3].map(o3),l=ov({instanced:!0}),c=160,h=new We.Matrix4,u=new We.Quaternion,d=new We.Vector3,f=new We.Vector3,p=new We.Euler;for(let m of i){let v=new We.InstancedMesh(m,l,c);for(let x=0;x<c;x++){let g,w;if(n()<.6&&a.length){let U=a[Math.floor(n()*a.length)],P=n();g=U.a[0]+(U.b[0]-U.a[0])*P+(n()-.5)*5,w=U.a[1]+(U.b[1]-U.a[1])*P+(n()-.5)*5}else{w=ea[0]+30+n()*(ea[1]-ea[0]-60),n()<.5&&(w=$e.z+(n()-.5)*300);let U=nv(w),P=Nt(U.x+U.nx*10,w,{}),X=P.toeN-.5-Math.min(P.toeN*.6,16)*n();g=U.x+U.nx*X,w=w+U.nz*X}let y=Nt(g,w,{});if(y.n>y.toeN-.3||y.n<6){h.makeScale(0,0,0),v.setMatrixAt(x,h);continue}let b=.4+2.6*Math.pow(n(),1.5),S=.02+.07*Math.pow(n(),1.5)+b*.01,M=n()*js,A=g-Math.cos(M)*b/2,T=w+Math.sin(M)*b/2,C=g+Math.cos(M)*b/2,B=w-Math.sin(M)*b/2;if(a.some(U=>iv([A,T],[C,B],U.a,U.b)<U.R*1.6+S)){h.makeScale(0,0,0),v.setMatrixAt(x,h);continue}let H=Fe(A,T),$=Fe(C,B);p.set(0,M,Math.atan2($-H,b),"YZX"),u.setFromEuler(p),d.set(b,S,S),f.set(A,H+S*.4,T),h.compose(f,u,d),v.setMatrixAt(x,h)}v.name="driftwood-sticks",v.castShadow=v.receiveShadow=!0,v.computeBoundingSphere(),e.add(v)}return e.add(Zm({seed:t})),e.userData.logs=a.map(({a:m,b:v,L:x,R:g,rootWad:w,y0:y,y1:b})=>({a:m,b:v,L:x,R:g,rootWad:w,y0:y,y1:b})),e}var js,Vn,$s,Qy,Wl,qs,ev,t3,cv=he(async()=>{Jt();yo();Rt();Bo();Jm();ol();Go();await Nr();await Wr();js=Math.PI*2,Vn=t=>{let e=new We.Color(t);return`vec3(${e.r.toFixed(5)}, ${e.g.toFixed(5)}, ${e.b.toFixed(5)})`},$s={WOOD:0,END:1,ROOT:2},Qy={[$s.WOOD]:.8,[$s.ROOT]:.5},Wl=class{constructor(){this.pos=[],this.log=[],this.tex=[],this.idx=[]}get count(){return this.pos.length/3}vert(e,a,o,s,r,n=[0,0,0,0]){return this.pos.push(e.x,e.y,e.z),this.log.push(a,o,s,r),this.tex.push(n[0],n[1],n[2],n[3]),this.count-1}geometry(){let e=new We.BufferGeometry;return e.setAttribute("position",new We.Float32BufferAttribute(this.pos,3)),e.setAttribute("aLog",new We.Float32BufferAttribute(this.log,4)),e.setAttribute("aTex",new We.Float32BufferAttribute(this.tex,4)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}},qs=new We.Vector3,ev=new We.Vector3;t3=`
#define C_SILVER ${Vn("#A8A29A")}
#define C_SILVER_WARM ${Vn("#B4A994")}
#define C_WOOD_DARK ${Vn("#6E665C")}
#define C_WOOD_BROWN ${Vn("#7A6650")}
#define C_SAND_STAIN ${Vn("#A89676")}
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vLog;
varying vec4 vTex;
varying float vGround;
${Dt}
${Wa}
${Bs}
${Ll(["txWood","txWoodDamp","txWoodEnd","txRoot"])}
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
`});import*as Ct from"./vendor/three-0.187.0/three.module.js";function l3(t,e){let a=Math.round(2*e/t)+1,o=new Float32Array(a*a*3);for(let i=0;i<a;i++)for(let l=0;l<a;l++){let c=(i*a+l)*3;o[c]=(l-(a-1)/2)*t,o[c+2]=(i-(a-1)/2)*t}let s=new Uint32Array((a-1)*(a-1)*6),r=0;for(let i=0;i<a-1;i++)for(let l=0;l<a-1;l++){let c=i*a+l,h=c+1,u=c+a,d=u+1;s[r++]=c,s[r++]=u,s[r++]=h,s[r++]=h,s[r++]=u,s[r++]=d}let n=new Ct.BufferGeometry;return n.setAttribute("position",new Ct.BufferAttribute(o,3)),n.setIndex(new Ct.BufferAttribute(s,1)),n}function c3(t,e){let a=Math.round(2*e/t),o=[];for(let r=0;r<a;r++)for(let n=0;n<a;n++){let i=(n-a/2+.5)*t,l=(r-a/2+.5)*t;Math.hypot(i,l)<=e+t&&o.push(i,0,l)}let s=new Ct.BufferGeometry;return s.setAttribute("position",new Ct.Float32BufferAttribute(o,3)),s}function pv(t,{quality:e="high",shed:a=!0}={}){let o=hv[e]||hv.high;No(t);let s=t.gpu(),r={...zt,...s.uniforms,uWaveGrid:{value:s.grid},uWaveGridN:{value:s.gridN},uWaveFarGrid:{value:s.farGrid},uWaveFarN:{value:s.farN},uWaveDir:{value:s.dir},uWaveBeachGrid:{value:s.beachGrid},uSunDir:oe.uSunDir,uSunColor:oe.uSunColor,uSkyCube:{value:null},uHasSky:{value:0},uSkyFlip:{value:1},uCloudShadowMap:oe.uCloudShadowMap,uCloudShadowMatrix:oe.uCloudShadowMatrix,uHeightMap:oe.uHeightMap,uHeightBounds:oe.uHeightBounds,uHasHeightMap:{value:0}},n=new Ct.Group;n.name="foam-3d";let i=[],[l,c,h,u]=o.blob,d=(v,x,g)=>{let w={...r,uGrid:{value:new Ct.Vector4(0,0,v,x)},uRing:{value:g}},y=new Ct.Mesh(l3(v,x),new Ct.ShaderMaterial({name:"foam-blobs",uniforms:w,vertexShader:s3,fragmentShader:r3}));y.frustumCulled=!1,n.add(y),i.push({u:w,spacing:v,key:"uGrid"})};l&&d(l,c,new Ct.Vector3(0,c-.15,u)),d(h,u,new Ct.Vector3(l?c-.45:0,u-.1,u));let f=null;if(a&&o.shed[0]){f={...r,...gt,uShed:{value:new Ct.Vector4(0,0,o.shed[0],o.shed[1])},uProjScale:{value:500}};let v=new Ct.Points(c3(o.shed[0],o.shed[1]),new Ct.ShaderMaterial({name:"foam-shed-bubbles",uniforms:f,vertexShader:n3,fragmentShader:i3}));v.frustumCulled=!1,n.add(v),i.push({u:f,spacing:o.shed[0],key:"uShed"})}let p=new Ct.Vector2,m=(v,x,g)=>{for(let y of i){let b=y.u[y.key].value;b.x=Math.round(g.position.x/y.spacing)*y.spacing,b.y=Math.round(g.position.z/y.spacing)*y.spacing}if(f){let y=v.getRenderTarget();f.uProjScale.value=.5*(y?y.height:v.getDrawingBufferSize(p).y)*g.projectionMatrix.elements[5]}let w=oe.uSkyCube.value;r.uSkyCube.value=w,r.uHasSky.value=w?1:0,r.uSkyFlip.value=w&&w.isRenderTargetTexture?1:-1,r.uHasHeightMap.value=oe.uHeightMap.value?1:0};return n.children[0].onBeforeRender=m,n.update=()=>{},n}var hv,uv,dv,fv,s3,r3,n3,i3,mv=he(()=>{Lt();Fs();Wo();zs();Ps();ul();fs();aa();hv={low:{blob:[0,0,.07,9],shed:[0,0]},medium:{blob:[.025,4,.06,10],shed:[.03,3]},high:{blob:[.02,4,.05,11],shed:[.025,3.5]}},uv=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
`,dv=uv+Ha+$i+za+Pa+`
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
`,fv=uv+`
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
`,s3=dv+`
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
`,r3=fv+`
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
`,n3=dv+`
#define SAND_VERTEX
#ifndef C_SAND_DRY
${mt}
#endif
`+Ws+`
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
`,i3=fv+`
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
`});var Ja,ya,fh,vv,gv,xv,wv,bv,yv,Sv=he(()=>{Fs();yo();zs();Ps();as();Ja={JET:[.35,.55],RISE:[.45,.35],THICK:[.12,.22],ABSORB:"vec3(0.55, 0.085, 0.12)",SCATTER:8,OPAQUE:20,EXTINCT:2.5,BODY:2.5,GLOW:3},ya=t=>Number.isInteger(t)?t.toFixed(1):String(t),fh=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
`,vv=Ha+za+Pa+`
attribute vec4 iA0, iA1, iA2, iB0, iB1, iB2;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uHasHeightMap;
uniform float uProjScale;    // pixels per metre at clip w = 1

const float BR_G = ${ya(9.81)};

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
  l.Te = mix(${ya(Se.CURL[0])}, ${ya(Se.CURL[1])}, l.P) * l.H / max(l.c, 0.5) * (0.8 + 0.4 * n);
  l.v = vec2(mix(${ya(Ja.JET[0])}, ${ya(Ja.JET[1])}, l.P) * l.c * (0.8 + 0.4 * n),
             mix(${ya(Ja.RISE[0])}, ${ya(Ja.RISE[1])}, l.P) * sqrt(BR_G * l.H));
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
`,gv=fh+`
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
`,xv=fh+vv+`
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
  const float FOAM_T = ${ya(.5*st.PLUME[1]/st.RISE)};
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
  if (fl <= 1.0) th = l.H * mix(${ya(Ja.THICK[0])}, ${ya(Ja.THICK[1])}, l.P) * (1.0 - 0.65 * fl);
  vLip = vec4(l.a, l.phi - tau, fl, th);
  vWorld = P;
  vLight = vec4(br_sun(P), l.P);
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.0);
  // Fade out where the lip is under a couple of pixels tall, and at the
  // crest, where the sheet leaves the wave's own surface.
  float px = l.H * uProjScale / max(gl_Position.w, 1e-3);
  vMisc = vec2(smoothstep(0.8, 2.5, px) * (tNew > 0.0 ? 1.0 : smoothstep(0.0, 0.12, fl)) * step(0.005, tOld - tNew), l.H);
}
`,wv=gv+Dt+`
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
  vec3 sigA = ${Ja.ABSORB} * (1.0 + turb);
  float behind = smoothstep(-0.05, 0.25, -NdL);          // sun on the other side of the sheet
  // Path of the sun's ray in the water: through the sheet, and for a low sun
  // behind the wave through the crest it comes over.
  // The low sun reaches the middle of the falling curtain through the crest
  // behind it, so the curtain is dark and green-tinted; it reaches the lip's
  // top edge and its thinning tip almost directly, so those glow amber.
  float path = th / max(abs(NdL), 0.2) + behind * ${ya(Ja.BODY)} * vMisc.y * smoothstep(0.05, 0.45, fl) * (1.0 - smoothstep(0.7, 1.0, fl));
  vec3 trans = exp(-(sigA + ${ya(Ja.EXTINCT)}) * path);
  float scat = 1.0 - exp(-${ya(Ja.SCATTER)} * th / NdV);
  // Sand and bubbles scatter all colours alike: part of the light keeps the sun's colour.
  // Ripples on the jet focus the light it passes into streaks along the flight.
  float streak = 0.5 + vnoise3(vec3(vLip.x * 2.2, vLip.y * 6.0, 7.0));
  vec3 glow = sun * mix(trans, vec3(dot(trans, vec3(0.3, 0.5, 0.2))), 0.3) * br_hg(dot(-V, L), 0.75) * scat * mix(0.35, 1.0, behind) * streak * ${ya(Ja.GLOW)};
  vec3 Rrs = vec3(0.0070, 0.0165, 0.0135);
  vec3 tauV = exp(-(sigA + ${ya(Ja.OPAQUE)}) * th / NdV);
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
`,bv=fh+vv+`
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
`,yv=gv+`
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
`});import*as Ue from"./vendor/three-0.187.0/three.module.js";function u3(t){let e=Math.sqrt(t/Se.G);return 1.2*Se.CURL[1]*t/1.5+2.5*e+Math.max(.5*st.PLUME[1]*t/st.RISE,1.35*Math.sqrt(t/.3))}function Tv(t,{quality:e="high"}={}){let a=Ev[e]||Ev.high;No(t);let o=t.gpu(),s={...zt,...o.uniforms,uWaveGrid:{value:o.grid},uWaveGridN:{value:o.gridN},uWaveFarGrid:{value:o.farGrid},uWaveFarN:{value:o.farN},uWaveDir:{value:o.dir},uWaveBeachGrid:{value:o.beachGrid},uSunDir:oe.uSunDir,uSunColor:oe.uSunColor,uSkyCube:{value:null},uHasSky:{value:0},uSkyFlip:{value:1},uCloudShadowMap:oe.uCloudShadowMap,uCloudShadowMatrix:oe.uCloudShadowMatrix,uHeightMap:oe.uHeightMap,uHeightBounds:oe.uHeightBounds,uHasHeightMap:{value:0},uProjScale:{value:500}},r=["iA0","iA1","iA2","iB0","iB1","iB2"],n=r.map(()=>new Ue.InstancedBufferAttribute(new Float32Array(a.seg*4),4).setUsage(Ue.DynamicDrawUsage)),i=new Ue.InstancedBufferGeometry;{let L=a.along+1,G=a.rows+1,R=new Float32Array(L*G*2);for(let _=0;_<G;_++)for(let E=0;E<L;E++)R[(_*L+E)*2]=E/a.along,R[(_*L+E)*2+1]=_/a.rows;let z=[];for(let _=0;_<a.rows;_++)for(let E=0;E<a.along;E++){let k=_*L+E,O=k+1,K=k+L,ee=K+1;z.push(k,K,O,O,K,ee)}i.setAttribute("position",new Ue.BufferAttribute(new Float32Array(L*G*3),3)),i.setAttribute("aSheet",new Ue.BufferAttribute(R,2)),i.setIndex(z)}let l=new Ue.InstancedBufferGeometry;{let L=new Float32Array(a.drops*4),G=2654435769,R=()=>(G^=G<<13,G^=G>>>17,G^=G<<5,(G>>>0)/4294967296);for(let z=0;z<a.drops;z++)L[z*4]=R(),L[z*4+1]=R(),L[z*4+2]=R(),L[z*4+3]=R();l.setAttribute("position",new Ue.BufferAttribute(new Float32Array(a.drops*3),3)),l.setAttribute("aDrop",new Ue.BufferAttribute(L,4))}r.forEach((L,G)=>{i.setAttribute(L,n[G]),l.setAttribute(L,n[G])}),i.instanceCount=l.instanceCount=0;let c={uniforms:s,transparent:!0,premultipliedAlpha:!0,depthWrite:!1},h=new Ue.ShaderMaterial({name:"breaker-lips",vertexShader:xv,fragmentShader:wv,side:Ue.DoubleSide,...c}),u=new Ue.ShaderMaterial({name:"breaker-spray",vertexShader:bv,fragmentShader:yv,...c});h.blending=u.blending=Ue.CustomBlending;for(let L of[h,u])L.blendSrc=Ue.OneFactor,L.blendDst=Ue.OneMinusSrcAlphaFactor,L.blendSrcAlpha=Ue.OneFactor,L.blendDstAlpha=Ue.OneMinusSrcAlphaFactor;let d=new Ue.Mesh(i,h),f=new Ue.Points(l,u);d.name="breaker-lips",f.name="breaker-spray",d.renderOrder=2,f.renderOrder=3;for(let L of[d,f])L.frustumCulled=!1;let p=new Ue.Group;p.name="breakers",p.add(d,f),p.visible=!1;let m=new Ue.Vector2;d.onBeforeRender=(L,G,R)=>{let z=L.getRenderTarget();s.uProjScale.value=.5*(z?z.height:L.getDrawingBufferSize(m).y)*R.projectionMatrix.elements[5];let _=oe.uSkyCube.value;s.uSkyCube.value=_,s.uHasSky.value=_?1:0,s.uSkyFlip.value=_&&_.isRenderTargetTexture?1:-1,s.uHasHeightMap.value=oe.uHeightMap.value?1:0};let v=t,x=v.sea,g=v.profiles,w=g.rows,y=w.map(()=>new Map),b="",S=0,M=0,A=1.5;function T(L,G){return v.crestInfo(w[L].s,G).breaks.map(R=>({m:G,tB:R.tBreak,x:R.brk.x,z:R.brk.z,H:R.Hb,P:R.P,end:R.tBreak+u3(R.Hb)}))}function C(){let L=performance.now()+A;for(let G=0;G<w.length;G++){let R=(M+G)%w.length;for(let[z,_]of y[R])if(_.gen!==S){if(performance.now()>L){M=R;return}_.ev=T(R,z),_.gen=S}}}let B={},H=w.map(L=>g.pk[L.o*Et+3]),$=w.map(L=>g.pk[(L.o+L.n-1)*Et+3]);function U(L,G){let R=y[L].get(G);if(R)return R.ev;let z=T(L,G);return y[L].set(G,{ev:z,gen:S}),z}let P=n.map(L=>L.array),X=new Ue.Frustum,V=new Ue.Matrix4,q=new Ue.Sphere(new Ue.Vector3,g.ds+7),j=0,Q=[],se=[];function W(L,G,R,z,_){let E=L*4,k=G*3;P[k][E]=z.x,P[k][E+1]=z.z,P[k][E+2]=R.tB,P[k][E+3]=R.H,P[k+1][E]=z.kx,P[k+1][E+1]=z.kz,P[k+1][E+2]=z.c,P[k+1][E+3]=R.P,P[k+2][E]=R.m,P[k+2][E+1]=_,P[k+2][E+2]=0,P[k+2][E+3]=0}function F(L,G){let R=-L.kz,z=L.kx;return z*G<0&&(R=-R,z=-z),{x:L.x+R*g.ds,z:L.z+z*g.ds,kx:L.kx,kz:L.kz,c:L.c}}return p.enabled=!0,p.update=(L,G)=>{if(!p.enabled){j=0,p.visible=!1;return}let R=`${v.epoch}|${v.tideMode}|${v.tideOffset}|${v.sea.energy}|${v.sea.clock.v}`;R!==b&&(b=R,S++),C();let z=G.position.x,_=G.position.z;G.updateMatrixWorld(),X.setFromProjectionMatrix(V.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse)),q.center.y=v.tide(L),Q.length=0;for(let E=0;E<w.length;E++){let k=w[E];if(Math.abs(k.s-_)>ph||Math.abs(k.xs-z)>ph+250){y[E].size&&y[E].clear();continue}let O=Math.floor(ts(x,L-8-H[E])),K=Math.floor(ts(x,L+_v-$[E]))+1;for(let N of y[E].keys())N<O&&y[E].delete(N);let ee=[];for(let N=O;N<=K;N++)for(let Y of U(E,N)){if(L<Y.tB-_v||L>Y.end)continue;let ne=Math.hypot(Y.x-z,Y.z-_);if(ne>Math.min(ph,150*Math.sqrt(Y.H/.1)))continue;let me=v.crestOnRay(k.s,N,L,{});me&&(q.center.x=me.x,q.center.z=me.z,X.intersectsSphere(q)&&ee.push({e:Y,pc:me,d:ne,left:!1}))}Q.push({ri:E,here:ee})}se.length=0;for(let E=0;E<Q.length;E++){let k=Q[E],O=Q[E+1]&&Q[E+1].ri===k.ri+1?Q[E+1]:null;for(let K of k.here){let ee=null,N=h3;if(O)for(let Y of O.here){if(Y.e.m!==K.e.m)continue;let ne=Math.hypot(Y.e.x-K.e.x,Y.e.z-K.e.z);ne<N&&(N=ne,ee=Y)}ee&&(ee.left=!0),(L>=K.e.tB||ee&&L>=ee.e.tB)&&se.push({a:K,b:ee,d:Math.min(K.d,ee?ee.d:K.d)})}}for(let E of Q)for(let k of E.here)!k.left&&L>=k.e.tB&&se.push({a:null,b:k,d:k.d});se.sort((E,k)=>E.d-k.d),j=Math.min(se.length,a.seg);for(let E=0;E<j;E++){let{a:k,b:O}=se[E];k&&O?(W(E,0,k.e,k.pc,1),W(E,1,O.e,O.pc,1)):k?(W(E,0,k.e,k.pc,1),W(E,1,k.e,F(k.pc,1),0)):(W(E,0,O.e,F(O.pc,-1),0),W(E,1,O.e,O.pc,1))}for(let E of n)E.clearUpdateRanges(),E.addUpdateRange(0,j*4),E.needsUpdate=!0;i.instanceCount=l.instanceCount=j,p.visible=j>0},p.programs=L=>[[new Ue.Mesh(i,h),L,null],[new Ue.Points(l,u),L,null]],Object.defineProperty(p,"count",{get:()=>j}),p}var Ev,_v,h3,ph,Rv=he(()=>{Lt();as();Wo();xr();Sv();Ev={low:{seg:48,along:3,rows:10,drops:12},medium:{seg:72,along:4,rows:14,drops:24},high:{seg:96,along:5,rows:18,drops:96}},_v=1.5,h3=20,ph=650});import*as Pe from"./vendor/three-0.187.0/three.module.js";function kv(t,e,{quality:a="high"}={}){let{n:o,dx:s,env:r}=Av[a]||Av.high,n=o*s,l={type:t.extensions.has("OES_texture_float_linear")?Pe.FloatType:Pe.HalfFloatType,format:Pe.RGFormat,minFilter:Pe.LinearFilter,magFilter:Pe.LinearFilter,wrapS:Pe.ClampToEdgeWrapping,wrapT:Pe.ClampToEdgeWrapping,depthBuffer:!1,generateMipmaps:!1},c=[new Pe.WebGLRenderTarget(o,o,l),new Pe.WebGLRenderTarget(o,o,l)],h=new Pe.WebGLRenderTarget(r,r,{count:2,type:Pe.HalfFloatType,minFilter:Pe.LinearFilter,magFilter:Pe.LinearFilter,depthBuffer:!1}),u=new Pe.WebGLRenderTarget(o,o,{type:Pe.HalfFloatType,minFilter:Pe.LinearMipmapLinearFilter,magFilter:Pe.LinearFilter,generateMipmaps:!0,depthBuffer:!1});u.texture.name="ripples";let d=e.gpu(),f=new Pe.Vector4(0,0,n,s),p={value:0},m=(W,F)=>new Pe.ShaderMaterial({glslVersion:Pe.GLSL3,vertexShader:Pf,fragmentShader:W,uniforms:F,depthTest:!1,depthWrite:!1,toneMapped:!1});No(e);let v=m(Nf(Ha+Fr+Rr),{...zt,uWaveTime:p,uRpTile:{value:f},uRpSpacing:{value:hp(a)},..._i(Ze.WIND.toward),...d.uniforms,uWaveGrid:{value:d.grid},uWaveGridN:{value:d.gridN},uWaveFarGrid:{value:d.farGrid},uWaveFarN:{value:d.farN},uWaveDir:{value:d.dir},uWaveBeachGrid:{value:d.beachGrid}});v.name="ripples-env";let x={uState:{value:null},uEnvA:{value:h.textures[0]},uEnvB:{value:h.textures[1]},uRpTile:{value:f},uRpStep:{value:new Pe.Vector4},uRpGain:{value:Cv.clone()},uRpParams:{value:f3.clone()},uRpBody:{value:new Pe.Vector4},uRpSteps:{value:[0,1,2,3].map(()=>new Pe.Vector4)}},g=m(Wf,x);g.name="ripples-step";let w={uState:{value:null},uEnvA:{value:h.textures[0]},uRpTile:{value:f}},y=m(Of,w);y.name="ripples-out";let b=new Pe.Mesh(new Pe.PlaneGeometry(2,2),v);b.frustumCulled=!1;let S=new Pe.Scene;S.add(b);let M=new Pe.OrthographicCamera(-1,1,1,-1,0,1),A=(W,F)=>{b.material=W,t.setRenderTarget(F),t.render(S,M)},T=new Pe.Color,[C,B]=ko,H=0,$=0,U=0,P=!0,X=0,V=0,q=!0,j=[],Q=(W,F)=>{if(F<C-20||F>B+20)return!1;let L=e.shoreAt(F)[3];return W<L+22&&W+n>L-150},se={target:u,env:h.textures[1],envMargin:h.textures[0],tile:f,body:x.uRpBody.value,gain:x.uRpGain.value,params:x.uRpParams.value,lastMs:0,active:!1,steps:0,step(W,F,L=.012){j.length>=4&&j.shift(),j.push([W,F,L])},get enabled(){return q},set enabled(W){q=W,W||(Ka.uRippleTile.value.w=0,P=!0)},update(W,F,L){let G=performance.now(),R=Ka.uRippleTile.value,z=F.position,_=z.x,E=z.z,k=Math.round(_/s)-o/2,O=Math.round(E/s)-o/2,K=z.y,ee=bo();if(x.uRpGain.value.w=Cv.w*(ee/io)*Math.min(Math.max((ee-1)/1.2,0),1),se.active=q&&K<30&&(Q(k*s,E)||K<e.tide(L)+3),!se.active){R.w=0,P=!0,X=L,se.steps=0,j.length=0,se.lastMs=performance.now()-G;return}let N=k-$,Y=O-U;$=k,U=O,f.set($*s,U*s,n,s);let ne=L-X;X=L;let me,xe,fe=W.getRenderTarget();if(P||ne<0||ne>.5||Math.abs(N)>=o/2||Math.abs(Y)>=o/2){W.getClearColor(T);let ue=W.getClearAlpha();W.setClearColor(0,0);for(let Le of c)W.setRenderTarget(Le),W.clear(!0,!1,!1);W.setClearColor(T,ue),P=!1,V=0,N=Y=0,me=Mv,xe=L-(Mv-1)*Br}else V+=ne,me=Math.min(Math.floor(V/Br),mh),V=me===mh?0:V-me*Br,xe=L-(me-1)*Br;let Z=me>mh;p.value=Z?xe:L,A(v,h);let ae=x.uRpSteps.value;for(let ue=0;ue<me;ue++){let Le=xe+ue*Br;Z&&ue>0&&ue%d3===0&&(p.value=Le,A(v,h));for(let ce=0;ce<4;ce++){let ge=j[ce];ge?ae[ce].set(ge[0],ge[1],0,ge[2]):ae[ce].set(0,0,0,0)}j.length=0,x.uState.value=c[H].texture,x.uRpStep.value.set(Br,Le,ue===0?N:0,ue===0?Y:0),H^=1,A(g,c[H])}me===0&&(N||Y)&&(x.uState.value=c[H].texture,x.uRpStep.value.set(0,L,N,Y),H^=1,A(g,c[H])),w.uState.value=c[H].texture,A(y,u),W.setRenderTarget(fe),Ka.uRippleTex.value=u.texture,R.set($*s,U*s,n,1-Pe.MathUtils.smoothstep(K,12,30)),se.steps=me,se.lastMs=performance.now()-G},dispose(){for(let W of[...c,h,u])W.dispose();for(let W of[v,g,y])W.dispose();b.geometry.dispose(),Ka.uRippleTile.value.w=0}};return se}var Av,Br,mh,Mv,d3,Cv,f3,Lv=he(()=>{Rt();Fs();Hr();bl();os();Oo();Wo();us();Av={high:{n:1024,dx:.035,env:192},medium:{n:768,dx:.045,env:160},low:{n:512,dx:.06,env:128}},Br=1/60,mh=3,Mv=60,d3=10,Cv=new Pe.Vector4(6,12,6,1.4),f3=new Pe.Vector4(12e-7,.0012,0,40)});import*as ht from"./vendor/three-0.187.0/three.module.js";function b3(t,e){let a=(t-1)/2,o=e*a,s=5;for(let i=0;i<50;i++)s=Math.asinh(p3*s/o);let r=o/s,n=new Float32Array(t);for(let i=0;i<t;i++)n[i]=r*Math.sinh(s*(i/a-1));return{v:n,A:r}}function y3(t,e){let{v:a,A:o}=b3(t,e),s=new Float32Array(t*t*3),r=new Float32Array(t*t);for(let l=0;l<t;l++)for(let c=0;c<t;c++){let h=l*t+c;s[h*3]=a[c],s[h*3+2]=a[l];let u=Math.max(Math.abs(a[c]),Math.abs(a[l]))/o;r[h]=e*Math.sqrt(1+u*u)}let n=[];for(let l=0;l<t-1;l++)for(let c=0;c<t-1;c++){let h=Math.max(a[c],Math.min(0,a[c+1])),u=Math.max(a[l],Math.min(0,a[l+1]));if(Math.hypot(h,u)>m3)continue;let d=l*t+c,f=d+1,p=d+t,m=p+1;n.push(d,p,f,f,p,m)}let i=new ht.BufferGeometry;return i.setAttribute("position",new ht.BufferAttribute(s,3)),i.setAttribute("aSpacing",new ht.BufferAttribute(r,1)),i.setIndex(new ht.BufferAttribute(new Uint32Array(n),1)),{geometry:i,A:o}}function Hv(t,e,{quality:a="high"}={}){let[o,s]=Fv[a]||Fv.high,{geometry:r,A:n}=y3(o,s),i=e.material.uniforms,l={uNearOrigin:{value:new ht.Vector2},uNearWarp:{value:new ht.Vector2(s,n)},uNearLensTile:{value:new ht.Vector4(0,0,Ur,0)}},c=new ht.ShaderMaterial({name:"ocean-near",uniforms:{...i,...l},vertexShader:vl,fragmentShader:gl,defines:{OCEAN_NEAR:""},transparent:e.material.transparent,premultipliedAlpha:!0,blending:e.material.blending,blendSrc:e.material.blendSrc,blendDst:e.material.blendDst,blendSrcAlpha:e.material.blendSrcAlpha,blendDstAlpha:e.material.blendDstAlpha,depthWrite:!0}),h=new ht.Mesh(r,c);h.name="ocean-near",h.frustumCulled=!1,h.visible=!1,h.renderOrder=e.renderOrder-1,h.onBeforeRender=(...y)=>e.onBeforeRender(...y);let u=new ht.WebGLRenderTarget(Ir,Ir,{type:ht.FloatType,format:ht.RGBAFormat,minFilter:ht.NearestFilter,magFilter:ht.NearestFilter,depthBuffer:!1,generateMipmaps:!1});u.texture.name="ocean-near-lens";let d=Gt.block("near-lens",Ir,Ir),f=new ht.ShaderMaterial({name:"ocean-near-lens",uniforms:{...i,...l},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:cp,depthTest:!1,depthWrite:!1,toneMapped:!1}),p=new ht.BufferGeometry;p.setAttribute("position",new ht.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));let m=new ht.Mesh(p,f);m.frustumCulled=!1;let v=new ht.OrthographicCamera(-1,1,1,-1,0,1),x=i.uNearPatch.value,g=2*s,w={mesh:h,geometry:r,uniforms:l,lensRegion:d,lensTile:l.uNearLensTile.value,enabled:!0,get active(){return x.w>.5},get weight(){return x.z},update(y,b){let S=y.position,M=S.y-b,A=w.enabled?Dv(x3,w3,M)*(1-Dv(g3,v3,M)):0;if(x.set(S.x,S.z,A,A>0?1:0),h.visible=A>0,l.uNearLensTile.value.w=0,A<=0)return;l.uNearOrigin.value.set(Math.round(S.x/g)*g,Math.round(S.z/g)*g),l.uNearLensTile.value.set((Math.round(S.x/Ur)-Ir/2)*Ur,(Math.round(S.z/Ur)-Ir/2)*Ur,Ur,1);let T=t.getRenderTarget();t.setRenderTarget(u),t.render(m,v),t.setRenderTarget(T),Gt.copy(t,u.texture,d)},programs:()=>[[m,v,null]],dispose(){u.dispose(),r.dispose(),p.dispose(),c.dispose(),f.dispose()}};return w}var Fv,p3,m3,Ir,Ur,v3,g3,x3,w3,Dv,zv=he(()=>{Hr();lo();Fv={high:[257,.025],medium:[193,.035],low:[129,.05]},p3=7.5,m3=7.2,Ir=128,Ur=.0125,v3=1.2,g3=.6,x3=-6,w3=-4,Dv=(t,e,a)=>{let o=Math.min(Math.max((a-t)/(e-t),0),1);return o*o*(3-2*o)}});var eo,Vr,vh,Pv,S3,Nv,Wv,_o,Ov,Gv,Bv,gh,Iv,Uv,Vv,qv,$v,jv,Kv=he(()=>{us();zs();yo();Hr();Ec();eo=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
`,Vr=rl+`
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
`,vh=`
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
`,Pv=`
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
`,S3=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Nv=eo+Dt+`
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
`,Wv=eo+Dt+So+Pv+`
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
`,_o=S3,Ov=eo+vh+`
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
`,Gv=eo+za+Vr+vh+`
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
`,Bv=eo+Tc+Vr+`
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
`,gh=eo+Dt+za+So+Vr+Pv+Dr+`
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
`,Iv=eo+Vr+vh+`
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
`,Uv=eo+Vr+`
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
`,Vv=eo+`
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
`,qv=eo+Dt+`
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
`,$v=eo+`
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
`,jv=eo+Vr+`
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
`});import*as re from"./vendor/three-0.187.0/three.module.js";function xs(t){let e=new re.Mesh(Yv,t);return e.frustumCulled=!1,e}function yh(t,e,a,o){let s=Math.hypot(e,1,a),r=-e/s,n=1/s,i=-a/s,l=-t.x,c=-t.y,h=-t.z,u=1/qr,d=r*l+n*c+i*h,f=1-u*u*(1-d*d),p=u*d+Math.sqrt(Math.max(f,0)),m=u*l-p*r,v=u*c-p*n,x=u*h-p*i;return o[0]=m/-v,o[1]=x/-v,o}function Qv({renderer:t,scene:e,camera:a,ocean:o,near:s,ripples:r,waveField:n,sceneTarget:i,land:l,quality:c="high"}){let h=Xv[c]||Xv.high,u={uUwC:{value:xh.c.clone()},uUwB:{value:xh.b.clone()},uUwKd:{value:xh.kd.clone()},uUwSun:{value:new re.Vector3},uUwSunDir:{value:new re.Vector3(0,-1,0)},uUwLevel:{value:0},uUwGradMax:{value:T3},uUwTide:{value:0},uUwEnv:{value:r.env},uUwEnvTile:{value:new re.Vector4(0,0,1,0)},uUwLensRegion:{value:s.lensRegion},uUwLensTile:{value:s.lensTile},uDataAtlas:Gt.uniform,uSkyCube:oe.uSkyCube,uSkyFlip:{value:1},uUwSkyLod:{value:6},uUwCurvTile:{value:new re.Vector4(0,0,Ol,Ol/h.curv)},uUwFocusA:{value:new re.Vector4(1,0,0,1)},uUwFocusO:{value:new re.Vector2}},d=new re.WebGLRenderTarget(512,512,{type:re.HalfFloatType,minFilter:re.LinearMipmapLinearFilter,magFilter:re.LinearFilter,wrapS:re.RepeatWrapping,wrapT:re.RepeatWrapping,generateMipmaps:!0,depthBuffer:!1});d.texture.name="underwater-wave-patch",u.uUwPatch={value:d.texture},u.uUwPatchSize={value:4},u.uUwWindDir={value:Ze.WIND.toward*Math.PI/180};let f=1,p=.25;u.uUwCausticGain={value:f},u.uUwSlopeGain={value:p},u.uUwNear={value:.3};let m=new re.ShaderMaterial({name:"underwater-wave-patch",vertexShader:_o,fragmentShader:Nv,uniforms:u,depthTest:!1,depthWrite:!1,toneMapped:!1}),v=xs(m),x=!1,g=new re.WebGLRenderTarget(h.curv,h.curv,{type:re.HalfFloatType,minFilter:re.LinearMipmapLinearFilter,magFilter:re.LinearFilter,generateMipmaps:!0,depthBuffer:!1});g.texture.name="underwater-curvature",u.uUwCurv={value:g.texture};let w=o.material.uniforms,y=new re.ShaderMaterial({name:"underwater-curvature",vertexShader:_o,fragmentShader:Wv,uniforms:{...u,...Ka,uWaveTime:w.uWaveTime},depthTest:!1,depthWrite:!1,toneMapped:!1}),b=xs(y),S=new re.WebGLRenderTarget(32,1,{type:re.FloatType,depthBuffer:!1});u.uUwFocusMean={value:S.texture};let M=new re.ShaderMaterial({name:"underwater-focus-mean",vertexShader:_o,fragmentShader:Ov,uniforms:u,depthTest:!1,depthWrite:!1,toneMapped:!1}),A=xs(M),T=new re.WebGLRenderTarget(128,1,{type:re.FloatType,depthBuffer:!1});u.uUwHorizon={value:T.texture};let C=new re.ShaderMaterial({name:"underwater-horizon",vertexShader:_o,fragmentShader:$v,uniforms:{uHeightMap:oe.uHeightMap,uHeightBounds:oe.uHeightBounds,uCamPos:{value:new re.Vector3},uUwLevel:u.uUwLevel},depthTest:!1,depthWrite:!1,toneMapped:!1}),B=xs(C),H=new re.Vector3(1e9,0,0),$=new re.WebGLRenderTarget(1,1,{type:re.FloatType,depthBuffer:!1}),U=new re.ShaderMaterial({name:"underwater-probe",vertexShader:_o,fragmentShader:jv,uniforms:{...u,uCamPos:{value:new re.Vector3},uReach:{value:.45}},depthTest:!1,depthWrite:!1,toneMapped:!1}),P=xs(U),X=new Float32Array(4),V={pending:!1,valid:!1,c:0,lo:0,hi:0,at:new re.Vector3(1e9,0,0)},q=new re.ShaderMaterial({name:"ocean-under",vertexShader:ml,fragmentShader:gh,uniforms:{...w,...u},defines:{OCEAN_UNDER:""},side:re.BackSide}),j=new re.Mesh(o.geometry,q);j.name="ocean-under",j.frustumCulled=!1,j.visible=!1,j.onBeforeRender=(...te)=>o.onBeforeRender(...te),e.add(j);let Q=new re.ShaderMaterial({name:"ocean-near-under",vertexShader:vl,fragmentShader:gh,uniforms:{...w,...s.uniforms,...u},defines:{OCEAN_UNDER:"",OCEAN_NEAR:""},side:re.BackSide}),se=new re.Mesh(s.geometry,Q);se.name="ocean-near-under",se.frustumCulled=!1,se.visible=!1,se.onBeforeRender=(...te)=>o.onBeforeRender(...te),e.add(se);let W=new re.WebGLRenderTarget(1,1,{depthTexture:new re.DepthTexture(1,1,re.FloatType)});W.depthTexture.format=re.DepthFormat;let F=new re.Vector2(1,1),L={...u,tDepth:{value:W.depthTexture},uProjInv:{value:new re.Matrix4},uCamWorld:{value:new re.Matrix4},uSunDir:oe.uSunDir,uSunColor:oe.uSunColor,uCloudShadowMap:oe.uCloudShadowMap,uCloudShadowMatrix:oe.uCloudShadowMatrix,uRes:{value:F},uFarOk:{value:0},uUwEnvMargin:{value:r.envMargin},uCamPos:{value:new re.Vector3}},G=new re.ShaderMaterial({name:"underwater-caustics",vertexShader:_o,fragmentShader:Gv,uniforms:L,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:re.CustomBlending,blendEquation:re.AddEquation,blendSrc:re.DstColorFactor,blendDst:re.ZeroFactor,blendSrcAlpha:re.ZeroFactor,blendDstAlpha:re.OneFactor}),R=xs(G);R.name="underwater-caustics",R.renderOrder=-1e6,R.visible=!1;let z=!1,_=te=>{let le=te.getRenderTarget();le!==i||z||(te.copyTextureToTexture(i.depthTexture,W.depthTexture),te.setRenderTarget(le),z=!0)};R.onBeforeRender=_,e.add(R);let E=new re.ShaderMaterial({name:"underwater-column-tint",vertexShader:_o,fragmentShader:Bv,uniforms:{...u,tDepth:L.tDepth,uProjInv:L.uProjInv,uCamWorld:L.uCamWorld,uCamPos:L.uCamPos,uRes:L.uRes},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:re.CustomBlending,blendEquation:re.AddEquation,blendSrc:re.DstColorFactor,blendDst:re.ZeroFactor,blendSrcAlpha:re.ZeroFactor,blendDstAlpha:re.OneFactor}),k=xs(E);k.name="underwater-column-tint",k.renderOrder=-2e6,k.onBeforeRender=_,e.add(k);let O=new re.ShaderMaterial({name:"underwater-composite",vertexShader:_o,fragmentShader:Iv,uniforms:{...u,tColor:{value:null},tDepth:{value:null},uProjInv:L.uProjInv,uCamWorld:L.uCamWorld,uCamPos:{value:new re.Vector3},uNear:{value:.3},uFar:{value:1e3},uSubmerged:{value:0},uShafts:{value:1.4}},depthTest:!1,depthWrite:!1,toneMapped:!1,blending:re.CustomBlending,blendEquation:re.AddEquation,blendSrc:re.OneFactor,blendDst:re.OneMinusSrcAlphaFactor,blendSrcAlpha:re.OneFactor,blendDstAlpha:re.OneMinusSrcAlphaFactor}),K=xs(O),ee=new re.BufferGeometry;{let te=h.particles,le=new Float32Array(te*4),Re=625341585,ke=()=>(Re^=Re<<13,Re^=Re>>>17,Re^=Re<<5,(Re>>>0)/4294967296);for(let Te=0;Te<te*4;Te++)le[Te]=ke();for(let Te=0;Te<te;Te++)le[Te*4+3]=Math.pow(le[Te*4+3],3);ee.setAttribute("aSeed",new re.BufferAttribute(le,4)),ee.setAttribute("position",new re.BufferAttribute(new Float32Array(te*3),3))}let N=new re.ShaderMaterial({name:"underwater-particles",vertexShader:Uv,fragmentShader:Vv,uniforms:{...u,tDepth:O.uniforms.tDepth,uRes:{value:new re.Vector2(1,1)},uNear:O.uniforms.uNear,uFar:O.uniforms.uFar,uTime:{value:0},uBox:{value:7},uSway:{value:new re.Vector2},uSwayW:{value:.6}},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:re.CustomBlending,blendEquation:re.AddEquation,blendSrc:re.OneFactor,blendDst:re.OneFactor}),Y=new re.Points(ee,N);Y.frustumCulled=!1;let ne=new re.Scene;ne.add(Y);let me=new re.ShaderMaterial({name:"underwater-lens",vertexShader:_o,fragmentShader:qv,uniforms:{tDiffuse:{value:null},uAge:{value:0},uSeed:{value:1},uAspect:{value:new re.Vector2(1,1)},uDrops:{value:Array.from({length:bh},()=>new re.Vector4)},uTrails:{value:Array.from({length:bh},()=>new re.Vector4)}},depthTest:!1,depthWrite:!1,toneMapped:!1});class xe extends Kt{constructor(){super(),this.enabled=!1,this.quad=new ta(me)}render(le,Re,ke){me.uniforms.tDiffuse.value=ke.texture,me.uniforms.uAspect.value.set(ke.width/ke.height,1),le.setRenderTarget(this.renderToScreen?null:Re),this.quad.render(le)}dispose(){this.quad.dispose()}}let fe=new xe,Z=Array.from({length:bh},()=>({x:0,y:0,r:0,a:0,vx:0,vy:0,hold:0,grow:0,tx:0,ty:0,ta:0})),ae=1,ue=()=>(ae=ae*16807%2147483647,ae/2147483647),Le=new re.Quaternion,ce=new re.Quaternion,ge=new re.Vector3,pe=new re.Vector3,_e=new re.Vector3,Oe={x:0,y:0},Je=te=>{ae=1+Math.floor(Math.random()*1e6);for(let le of Z)le.x=ue()*te,le.y=ue(),le.r=.012+.035*ue()*ue(),le.a=1,le.vx=le.vy=0,le.hold=.2+1*ue(),le.grow=.006*ue(),le.tx=le.x,le.ty=le.y,le.ta=0},Xe=(te,le,Re)=>{ge.set(0,-1,0).applyQuaternion(ce.copy(a.quaternion).invert());let ke=Math.hypot(ge.x,ge.y)||1,Te=ge.x/ke,qe=ge.y/ke;ce.copy(Le).invert().multiply(a.quaternion);let ze=2*Math.acos(Math.min(1,Math.abs(ce.w))),Ye=ze>1e-6?1/Math.sin(ze/2):0,Qe=a.fov*Math.PI/180,bt=te>0?ce.y*Ye*ze/te/Qe:0,Ut=te>0?ce.x*Ye*ze/te/Qe:0;pe.copy(a.position).sub(_e).applyQuaternion(ce.copy(a.quaternion).invert());let Ia=te>0?pe.x/te:0,vo=1-Math.exp(-te/.4);Oe.x+=(.15*bt-.02*Ia-Oe.x)*vo,Oe.y+=(-.15*Ut-Oe.y)*vo;for(let ye of Z){if(ye.a<=0)continue;ye.r+=ye.grow*te,ye.hold-=te;let ft=ye.hold<=0&&ye.r>.017,yt=ft?.08+3*(ye.r-.017):0;ft&&ye.ta<=0&&(ye.tx=ye.x,ye.ty=ye.y),ye.vx+=(Te*yt-ye.vx)*Math.min(1,te*6),ye.vy+=(qe*yt-ye.vy)*Math.min(1,te*6),ye.x+=(ye.vx+Oe.x)*te,ye.y+=(ye.vy+Oe.y)*te,ft&&(ye.ta=Math.min(1,ye.ta+te*2),ye.r-=.004*yt*te*10,ue()<te*.8&&(ye.hold=.3+ue(),ye.grow=.002*ue())),ye.ta=Math.max(0,ye.ta-te*(ft?0:.35));let Aa=.0022*(1+2*Math.min(Re,1));ye.r-=Aa*te,ye.r<.006&&(ye.a=Math.max(0,ye.a-te*2)),(ye.y<-.1||ye.x<-.1||ye.x>le+.1||ye.y>1.1)&&(ye.a=0)}let so=me.uniforms;Z.forEach((ye,ft)=>{so.uDrops.value[ft].set(ye.x,ye.y,Math.max(ye.r,.004),ye.a),so.uTrails.value[ft].set(ye.tx,ye.ty,Math.max(ye.r*.35,.003),ye.ta*ye.a)})},dt=new re.Vector3,rt=new re.Vector3,I=[0,0],ve=[0,0],de=[],be=0,Ce=!1,D=wh,J=null,ie={state:"air",enabled:!0,caustics:!0,get shafts(){return O.uniforms.uShafts.value},set shafts(te){O.uniforms.uShafts.value=te},particles:!0,lensPass:fe,surfaceAtCamera:null,get cameraUnder(){return Ce},get lensAge(){return D},uniforms:u,materials:{surface:q,caustics:G,composite:O,particles:N,curvature:y},setSize(te,le){W.setSize(te,le),t.initRenderTarget(W),F.set(te,le),N.uniforms.uRes.value.set(te,le)},beforeRipples(te){let le=a.position;if(te>0){let Te=Math.hypot(le.x-dt.x,le.z-dt.z)/te;be+=(Math.min(Te,5)-be)*Math.min(1,te*4)}dt.copy(le);let Re=ie.surfaceAtCamera,ke=ie.enabled&&Re!=null&&le.y-1.6<Re&&le.y+.15>Re;r.body.set(le.x,le.z,.22,ke?1.5+6*be:0)},update(te,le){let Re=bo(),ke=Math.sqrt(Re/io)*Math.min(Math.max((Re-1)/1.2,0),1);u.uUwCausticGain.value=f*ke,u.uUwSlopeGain.value=p*ke;let Te=a.position,qe=r.active,ze=r.tile;u.uUwEnvTile.value.set(ze.x,ze.y,ze.z,qe?1:0);let Ye=_s+(R3-_s)*s.weight;a.near!==Ye&&(a.near=Ye,a.updateProjectionMatrix()),u.uUwNear.value=a.near;let Qe=n.tide(te),bt=V.valid&&V.at.distanceTo(Te)<.3,Ut;if(!ie.enabled)Ut="air";else if(!qe)Ut=Te.y>Qe+3?"air":"mixed";else if(!V.valid||V.at.distanceTo(Te)>3)Ut=Te.y>Qe+3?"air":"mixed";else{let ot=_3+.5*V.at.distanceTo(Te);Ut=Te.y>V.hi+ot?"air":Te.y<V.lo-ot?"under":"mixed"}ie.state=Ut,ie.surfaceAtCamera=qe?V.valid?V.c:null:Qe,u.uUwLevel.value=n.levelAt(Te.z,te),u.uUwTide.value=Qe;let Ia=bt||!qe,vo=Ia&&Te.y<ie.surfaceAtCamera,so=Te.distanceTo(rt)>1;rt.copy(Te);let ye=a.aspect||1;so?D=wh:Ce&&!vo&&Ia&&(D=0,me.uniforms.uSeed.value=1+Math.floor(Math.random()*1e3),Je(ye)),(Ia||so)&&(Ce=vo),D+=le,fe.enabled=ie.enabled&&D<wh&&!Ce,me.uniforms.uAge.value=D,fe.enabled&&Xe(le,ye,be),Le.copy(a.quaternion),_e.copy(Te);let ft=oe.uSunDir.value,yt=Math.max(ft.y,0),Aa=Math.sqrt(1-yt*yt)/qr,fa=Math.sqrt(1-Aa*Aa),bs=0;if(yt>1e-4){let ot=(yt-qr*fa)/(yt+qr*fa),Ma=(qr*yt-fa)/(qr*yt+fa);bs=1-.5*(ot*ot+Ma*Ma)}let ys=oe.uSunColor.value,Ss=bs*yt/fa;u.uUwSun.value.set(ys.r*Ss,ys.g*Ss,ys.b*Ss);let go=Math.hypot(ft.x,ft.z)||1;u.uUwSunDir.value.set(-ft.x/go*Aa,-fa,-ft.z/go*Aa);let Ua=.001;yh(ft,0,0,I),u.uUwFocusO.value.set(-I[0],-I[1]);let at=u.uUwFocusA.value;yh(ft,Ua,0,ve),at.x=(ve[0]-I[0])/Ua,at.y=(ve[1]-I[1])/Ua,yh(ft,0,Ua,ve),at.z=(ve[0]-I[0])/Ua,at.w=(ve[1]-I[1])/Ua;let ut=oe.uSkyCube.value,St=ut&&(ut.image&&ut.image.width||ut.width);u.uUwSkyLod.value=St?Math.max(Math.log2(St)-2,0):0,u.uSkyFlip.value=ut&&ut.isRenderTargetTexture?1:-1,gt.uSandUnderwater.value=ie.enabled&&Ce&&Ut!=="air"?ie.surfaceAtCamera??Qe:-1e4,gt.uSandWaterEnv.value=r.env,gt.uSandWaterTile.value.copy(u.uUwEnvTile.value),gt.uSandWaterLensRegion.value.copy(s.lensRegion),gt.uSandWaterLensTile.value.copy(s.lensTile),ie.enabled?gt.uSandWaterLevel.value.set(u.uUwLevel.value,Qe):gt.uSandWaterLevel.value.set(-1e4,-1e4),ie.enabled||(gt.uSandWaterTile.value.w=gt.uSandWaterLensTile.value.w=0);let jt=ie.enabled&&ie.caustics&&(qe&&Ka.uRippleTile.value.w>0&&Te.y-Qe<30||Ut!=="air");if(R.visible=jt,k.visible=ie.enabled&&Ut==="air",z=!1,L.uFarOk.value=Ut==="air"?0:1,j.visible=Ut!=="air",se.visible=j.visible&&s.active,jt||Ut!=="air"){let ot=Ol/h.curv,Ma=Te.x,ro=Te.z;u.uUwCurvTile.value.set((Math.round(Ma/ot)-h.curv/2)*ot,(Math.round(ro/ot)-h.curv/2)*ot,Ol,ot);let Uo=t.getRenderTarget();x||(t.setRenderTarget(d),t.render(v,Ba),x=!0),t.setRenderTarget(g),t.render(b,Ba),t.setRenderTarget(S),t.render(A,Ba),Ut!=="air"&&oe.uHeightMap.value&&H.distanceTo(Te)>2&&(C.uniforms.uCamPos.value.copy(Te),H.copy(Te),t.setRenderTarget(T),t.render(B,Ba)),t.setRenderTarget(Uo)}if(qe&&ie.enabled&&Te.y<Qe+3&&!V.pending){U.uniforms.uCamPos.value.copy(Te);let ot=t.getRenderTarget();t.setRenderTarget($),t.render(P,Ba),t.setRenderTarget(ot),V.pending=!0;let Ma=Te.clone();t.readRenderTargetPixelsAsync($,0,0,1,1,X).then(()=>{V.valid=X[3]>.5,V.c=X[0],V.lo=X[1],V.hi=X[2],V.at.copy(Ma)}).catch(()=>{}).finally(()=>{V.pending=!1})}else qe||(V.valid=!1);let kt=N.uniforms;kt.uTime.value=te;let ia=n.dirDeg*Math.PI/180;kt.uSway.value.set(Math.sin(ia)*.25,-Math.cos(ia)*.25)},beginFrame(){if(ie.state==="under"){de.length=0;for(let te of l)te.visible&&(te.visible=!1,de.push(te));J=a.far,a.far=E3,a.updateProjectionMatrix()}},endFrame(){for(let te of de)te.visible=!0;de.length=0,J!=null&&(a.far=J,a.updateProjectionMatrix(),J=null)},composite(te,le,Re){if(ie.state==="air")return;let ke=O.uniforms;a.updateMatrixWorld(),ke.tColor.value=le.texture,ke.tDepth.value=le.depthTexture,ke.uCamPos.value.setFromMatrixPosition(a.matrixWorld),ke.uNear.value=a.near,ke.uFar.value=a.far,ke.uSubmerged.value=ie.state==="under"?1:0;let Te=te.getRenderTarget(),qe=te.autoClear;te.autoClear=!1,te.setRenderTarget(Re),te.render(K,Ba),ie.particles&&te.render(ne,a),te.setRenderTarget(Te),te.autoClear=qe},invalidate(){x=!1,H.set(1e9,0,0)},setCamera(){a.updateMatrixWorld(),L.uProjInv.value.copy(a.projectionMatrixInverse),L.uCamWorld.value.copy(a.matrixWorld),L.uCamPos.value.setFromMatrixPosition(a.matrixWorld)},programs(){return[[j,a,e],[se,a,e],[R,a,e],[k,a,e],[v,Ba,null],[b,Ba,null],[A,Ba,null],[B,Ba,null],[P,Ba,null],[K,Ba,null],[Y,a,ne],[fe.quad._mesh,Ba,null]]},dispose(){for(let te of[d,g,S,T,$,W])te.dispose();for(let te of[E,m,y,M,C,U,q,Q,G,O,N,me])te.dispose();ee.dispose(),e.remove(j,se,R,k)}};return ie}var qr,xh,Xv,Ol,E3,_3,wh,bh,T3,R3,Yv,Ba,Zv=he(()=>{uo();Lt();Hr();us();os();Oo();fs();lo();Kv();qr=1.333,xh={c:new re.Vector3(.95,.64,.74),b:new re.Vector3(.42,.42,.4),kd:new re.Vector3(.6,.2,.28)},Xv={high:{curv:1024,particles:5e3},medium:{curv:768,particles:3500},low:{curv:512,particles:2e3}},Ol=28,E3=60,_3=.3,wh=7,bh=18,T3=6,R3=.1,Yv=new re.BufferGeometry;Yv.setAttribute("position",new re.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));Ba=new re.OrthographicCamera(-1,1,1,-1,0,1)});var Ks,Sh=he(()=>{Oo();Ks=`
${$f()}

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
`});import*as ao from"./vendor/three-0.187.0/three.module.js";function M3(){return Gl||(Gl=new ao.BufferGeometry,Gl.setAttribute("position",new ao.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))),Gl}var A3,Gl,to,Bl=he(()=>{A3=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Gl=null;to=class{constructor(e,a,{defines:o={},blending:s=ao.NoBlending}={}){this.material=new ao.ShaderMaterial({vertexShader:A3,fragmentShader:e,uniforms:a,defines:o,depthTest:!1,depthWrite:!1,blending:s,toneMapped:!1}),this.mesh=new ao.Mesh(M3(),this.material),this.mesh.frustumCulled=!1,this.camera=new ao.OrthographicCamera(-1,1,1,-1,0,1)}get uniforms(){return this.material.uniforms}render(e,a,o=0){let s=e.getRenderTarget(),r=e.getActiveCubeFace(),n=e.getActiveMipmapLevel(),i=e.autoClear;e.autoClear=!1,e.setRenderTarget(a,o),e.render(this.mesh,this.camera),e.setRenderTarget(s,r,n),e.autoClear=i}dispose(){this.material.dispose()}}});import*as oo from"./vendor/three-0.187.0/three.module.js";function Jv(t,e){return new oo.WebGLRenderTarget(t,e,{type:oo.FloatType,format:oo.RGBAFormat,depthBuffer:!1,minFilter:oo.LinearFilter,magFilter:oo.LinearFilter,wrapS:oo.ClampToEdgeWrapping,wrapT:oo.ClampToEdgeWrapping,generateMipmaps:!1})}function e1(t){let e=Jv(256,128),a=Jv(32,32),o=new to(C3,{});o.render(t,e);let s=new to(k3,{uTransLUT:{value:e.texture}});return s.render(t,a),o.dispose(),s.dispose(),{trans:e,ms:a}}var C3,k3,t1=he(()=>{Sh();Bl();C3=`
${Ks}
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
}`,k3=`
${Ks}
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
}`});import*as Xt from"./vendor/three-0.187.0/three.module.js";function a1(t,e,a){let o=new Xt.WebGL3DRenderTarget(e,e,e,{format:Xt.RGBAFormat,type:Xt.UnsignedByteType,depthBuffer:!1}),s=o.texture;s.wrapS=s.wrapT=s.wrapR=Xt.RepeatWrapping,s.minFilter=s.magFilter=Xt.LinearFilter,s.generateMipmaps=!1;let r=new to(a,{uLayer:{value:0},uSize:{value:e}});for(let n=0;n<e;n++)r.uniforms.uLayer.value=n,r.render(t,o,n);return r.dispose(),o}function o1(t){let e=a1(t,128,L3),a=a1(t,32,F3),o=new Xt.WebGLRenderTarget(512,512,{format:Xt.RGBAFormat,type:Xt.UnsignedByteType,depthBuffer:!1,wrapS:Xt.RepeatWrapping,wrapT:Xt.RepeatWrapping,minFilter:Xt.LinearMipmapLinearFilter,magFilter:Xt.LinearFilter,generateMipmaps:!0}),s=new to(D3,{uSize:{value:512}});return s.render(t,o),s.dispose(),{shape:e,detail:a,flat:o}}var Eh,L3,F3,D3,s1=he(()=>{Bl();Eh=`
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
`,L3=`
${Eh}
uniform float uLayer, uSize;
void main() {
  vec3 p = vec3(gl_FragCoord.xy, uLayer + 0.5) / uSize;
  float perlin = perlinFbm(p, 4, 11, 4) * 0.5 + 0.5;
  float w0 = worleyFbm(p, 4, 21);
  // Perlin-Worley (Schneider 2015): perlin remapped from [w-1, 1] to [0, 1],
  // billowy cells with smooth interiors.
  float pw = clamp((perlin - (w0 - 1.0)) / (2.0 - w0), 0.0, 1.0);
  gl_FragColor = vec4(pw, w0, worleyFbm(p, 8, 31), worleyFbm(p, 16, 41));
}`,F3=`
${Eh}
uniform float uLayer, uSize;
void main() {
  vec3 p = vec3(gl_FragCoord.xy, uLayer + 0.5) / uSize;
  gl_FragColor = vec4(worleyFbm(p, 3, 51), worleyFbm(p, 6, 61), worleyFbm(p, 12, 71), 1.0);
}`,D3=`
${Eh}
uniform float uSize;
float fbm2(vec2 p, int period, int seed) {
  // A thin slab of 3D gradient noise: tileable in x and y.
  return perlinFbm(vec3(p, 0.37), period, seed, 5) * 0.5 + 0.5;
}
void main() {
  vec2 p = gl_FragCoord.xy / uSize;
  gl_FragColor = vec4(fbm2(p, 4, 81), fbm2(p, 8, 91), fbm2(p, 16, 101), fbm2(p, 32, 111));
}`});import*as Ot from"./vendor/three-0.187.0/three.module.js";function Th(){return Ul?Ht.SUN_ILLUMINANCE/398107*_h(Math.min(Ul.phaseAngle,150)):0}function W3(t,e){let o=(280.46061837+360.98564736629*(t.getTime()/864e5+24405875e-1-2451545)+e.lon)%360*$r,s=Math.sin(o),r=Math.cos(o),n=Math.sin(e.lat*$r),i=Math.cos(e.lat*$r);Rh.value.set(-s,r,0,i*r,i*s,n,n*r,n*s,-i)}function Vl(t,e=ra){let a=eu(t,e.lat,e.lon);Ul=a,i1=t,W3(t,e),oe.uMoonDir.value.fromArray(a.dir).normalize(),oe.uMoonSunDir.value.fromArray(a.sunDir).normalize();let[o,s,r]=a.frame;oe.uMoonFrame.value.set(o[0],s[0],r[0],o[1],s[1],r[1],o[2],s[2],r[2]);let n=a.phaseAngle*$r,i=_h(Math.min(a.phaseAngle,150))/N3(Math.min(n,150*$r)),l=H3*(z3/a.distanceKm)**2*P3(Math.PI-n);return oe.uMoonPhase.value.set(a.illumination,n,a.angularRadius,l/i),oe.uMoonRadiance.value=Ht.SUN_ILLUMINANCE*r1*i/Il,oe.uMoonMean.value=Ht.SUN_ILLUMINANCE*r1*_h(Math.min(a.phaseAngle,150)),a}async function h1(t,e=new URL("./assets/textures/moon/moon_albedo_1k.jpg",import.meta.url).href){let a=await fetch(e);if(!a.ok)throw new Error(`moon texture ${e}: HTTP ${a.status}`);let o=await createImageBitmap(await a.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),s=new OffscreenCanvas(o.width,o.height),r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(o,0,0);let n=r.getImageData(0,0,o.width,o.height).data;o.close?.();let i=new Ot.DataTexture(n,s.width,s.height,Ot.RGBAFormat,Ot.UnsignedByteType);return i.colorSpace=Ot.SRGBColorSpace,i.wrapS=Ot.RepeatWrapping,i.wrapT=Ot.ClampToEdgeWrapping,i.magFilter=Ot.LinearFilter,i.minFilter=Ot.LinearMipmapLinearFilter,i.generateMipmaps=!0,i.needsUpdate=!0,t.value=i,i}function u1(){let t=Math.round(255*(Il<=.0031308?Il*12.92:1.055*Il**.4166666666666667-.055)),e=new Ot.DataTexture(new Uint8Array([t,t,t,255]),1,1,Ot.RGBAFormat,Ot.UnsignedByteType);return e.colorSpace=Ot.SRGBColorSpace,e.needsUpdate=!0,e}var $r,r1,Il,H3,z3,P3,N3,_h,n1,Ul,i1,l1,c1,Rh,d1,ql=he(()=>{Lt();Js();Oo();$r=Math.PI/180,r1=1/398107/(Math.PI*(.259*$r)**2),Il=.3969,H3=.367,z3=6371,P3=t=>(Math.sin(t)+(Math.PI-t)*Math.cos(t))/Math.PI,N3=t=>t<1e-4?1:1-Math.sin(t/2)*Math.tan(t/2)*Math.log(1/Math.tan(t/4)),_h=t=>10**(-.4*(.026*t+4e-9*t**4)),n1=[1.124,.986,.769],Ul=null,i1=null,l1=()=>Ul,c1=()=>i1;Rh={value:new Ot.Matrix3};d1=`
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
`});var f1,p1=he(()=>{f1=`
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
`});var m1,v1,g1,x1=he(()=>{Sh();ql();yc();zs();p1();m1=`
#define NIGHT
${Ks}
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
}`,v1=`
${Ks}
#define CLOUD_NO_WARP
${bc}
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
}`,g1=`
${Ks}
${bc}
${za}
${d1}
${f1}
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
}`});import*as Me from"./vendor/three-0.187.0/three.module.js";function $3(t){if(t>=$n[0][0])return $n[0][1];for(let e=1;e<$n.length;e++){let[a,o]=$n[e],[s,r]=$n[e-1];if(t>=a)return 10**Me.MathUtils.lerp(Math.log10(o),Math.log10(r),(t-a)/(s-a))}return E1}var w1,qn,b1,y1,O3,G3,$l,S1,B3,I3,$n,E1,U3,V3,q3,j3,K3,X3,jl,_1=he(()=>{Lt();Js();Rt();Oo();t1();s1();Bl();x1();ql();w1={high:{near:64,far:12,cloud:128,light:6,shadowW:1024,shadowH:512,shadowSteps:48,shadowStrips:4,cube:256,cubeNear:16,cubeFar:8,cubeCloud:64},reference:{near:512,far:256,cloud:256,light:6,shadowW:1024,shadowH:512,shadowSteps:48,shadowStrips:1,cube:64,cubeNear:64,cubeFar:32,cubeCloud:64},low:{near:32,far:8,cloud:64,light:4,shadowW:512,shadowH:256,shadowSteps:24,shadowStrips:2,cube:128,cubeNear:10,cubeFar:6,cubeCloud:40}},qn=24e3,b1=-2600,y1=4200,O3=24e3,G3=8,$l=Math.PI/180,S1=-4,B3=2,I3=-20,$n=[[5,9e3],[2,2400],[0,730],[-1,400],[-2,220],[-3,100],[-4,40],[-5,15],[-6,3.4],[-7,1.2],[-8,.42],[-9,.14],[-10,.05],[-11,.018],[-12,.008],[-14,.002],[-16,8e-4],[-18,5e-4]],E1=5e-4,U3=400,V3=1e6,q3=128e3/Ht.SUN_ILLUMINANCE;j3=12e3,K3=8,X3=(()=>{let t=ka.getTime(),e=t+3*36e5;for(let a=0;a<40;a++){let o=.5*(t+e);Ro(new Date(o),ra.lat,ra.lon).elevation>0?t=o:e=o}return Ro(new Date(t),ra.lat,ra.lon).azimuth})(),jl=class{constructor(e,{quality:a="high"}={}){this.q=w1[a]||w1.high;let o=this.q;this.luts=e1(e),this.noise=o1(e);let s=fo.length;this.common={uSunDir:oe.uSunDir,uTransLUT:{value:this.luts.trans.texture},uMsLUT:{value:this.luts.ms.texture},uShapeTex:{value:this.noise.shape.texture},uDetailTex:{value:this.noise.detail.texture},uFlatTex:{value:this.noise.flat.texture},uBankA:{value:Array.from({length:s},()=>new Me.Vector4)},uBankB:{value:Array.from({length:s},()=>new Me.Vector4)},uBankC:{value:Array.from({length:s},()=>new Me.Vector4)},uBankD:{value:Array.from({length:s},()=>new Me.Vector4)},uBankFlat:{value:fo.map(i=>i.flat)},uBankRagged:{value:fo.map(i=>i.ragged)},uBankCumulus:{value:fo.map(i=>i.type==="cumulus"?1:0)},uBankPuff:{value:fo.map(()=>0)},uHighSun:{value:0},uBankE:{value:Array.from({length:s},()=>new Me.Vector4)},uSunEdgeA:{value:new Me.Vector4},uSunEdgeB:{value:new Me.Vector4},uWindOffset:{value:new Me.Vector3},uCirrusOffset:{value:new Me.Vector2},uCiA:{value:Hs.map(()=>new Me.Vector4)},uCiB:{value:Hs.map(()=>new Me.Vector4)},uCiC:{value:Hs.map(()=>new Me.Vector4)},uCiLook:{value:Hs.map(i=>i.look)},uCloudBreath:{value:0},uKeyE:{value:new Me.Vector3},uTwi:{value:new Me.Vector4},uPre:oe.uPreExposure,uHazeScale:{value:1},uSprayScale:{value:1}},this._u10=Ze.U10_DEFAULT,this._motion={t0:0,low:[0,0],ci:[0,0],evo:0},this._updateClouds(0),this.ambientRT=new Me.WebGLRenderTarget(4,1,{type:Me.FloatType,depthBuffer:!1,minFilter:Me.NearestFilter,magFilter:Me.NearestFilter,generateMipmaps:!1}),this.ambientPass=new to(m1,{...this.common}),this.shadowRT=new Me.WebGLRenderTarget(o.shadowW,o.shadowH,{type:Me.HalfFloatType,depthBuffer:!1,minFilter:Me.LinearFilter,magFilter:Me.LinearFilter,wrapS:Me.ClampToEdgeWrapping,wrapT:Me.ClampToEdgeWrapping,generateMipmaps:!1}),this.shadowPass=new to(v1,{...this.common,uMapOrigin:{value:new Me.Vector3},uMapU:{value:new Me.Vector3},uMapV:{value:new Me.Vector3},uMapRange:{value:new Me.Vector4(-qn,qn,b1,y1)},uMapSize:{value:new Me.Vector2(o.shadowW,o.shadowH)}},{defines:{SHADOW_STEPS:o.shadowSteps}}),oe.uCloudShadowMap.value=this.shadowRT.texture,this._shadowStrip=0,this._shadowDirty=!0,this._shaftGainBase=Ht.SHAFT_GAIN,this._shaftGain={value:Ht.SHAFT_GAIN},this._sun=oe.uSunDir.value.clone(),this._keyIsSun={value:1},this._night={value:0},this._hiKey=0,l1()||Vl(ka),this._moonTex={value:u1()},this.moonLoaded=h1(this._moonTex).catch(i=>console.warn("moon texture",i));let r=()=>({...this.common,uCloudShadowMap:oe.uCloudShadowMap,uCloudShadowMatrix:oe.uCloudShadowMatrix,uHeightMap:oe.uHeightMap,uHeightBounds:oe.uHeightBounds,uHasHeightMap:{value:0},uAmbientTex:{value:this.ambientRT.texture},tColor:{value:null},tDepth:{value:null},uProjInv:{value:new Me.Matrix4},uCamWorld:{value:new Me.Matrix4},uCamPos:{value:new Me.Vector3},uNear:{value:.3},uFar:{value:6e4},uPixelAngle:{value:.001},uShaftGain:this._shaftGain,uMoonDir:oe.uMoonDir,uMoonSunDir:oe.uMoonSunDir,uMoonPhase:oe.uMoonPhase,uMoonFrame:oe.uMoonFrame,uMoonRadiance:oe.uMoonRadiance,uMoonMean:oe.uMoonMean,uMoonTex:this._moonTex,uKeyIsSun:this._keyIsSun,uExposure:{value:1},uEqFrame:Rh}),n=(i,l)=>[0,1].map(c=>new to(g1,i,{defines:c?{...l,NIGHT:1}:l}));this._composites=n(r(),{NEAR_STEPS:o.near,FAR_STEPS:o.far,CLOUD_STEPS:o.cloud,LIGHT_STEPS:o.light}),this._skyPasses=n(r(),{SKY_CUBE:1,NEAR_STEPS:o.cubeNear,FAR_STEPS:o.cubeFar,CLOUD_STEPS:o.cubeCloud,LIGHT_STEPS:4}),this.cubeRT=new Me.WebGLCubeRenderTarget(o.cube,{type:Me.HalfFloatType,generateMipmaps:!0,minFilter:Me.LinearMipmapLinearFilter,magFilter:Me.LinearFilter}),this.cubeCam=new Me.CubeCamera(1,10,this.cubeRT),this.cubeCam.coordinateSystem=e.coordinateSystem,this.cubeCam.updateCoordinateSystem(),this.cubePos=new Me.Vector3,this.pmrem=new Me.PMREMGenerator(e),this.pmremRT=null,this._cubeFrame=0,this._cubeInit=!1,oe.uSkyCube.value=this.cubeRT.texture,this.setSun(oe.uSunDir.value)}get envMap(){return this.pmremRT?this.pmremRT.texture:null}get composite(){return this._composites[this._night.value]}get skyPass(){return this._skyPasses[this._night.value]}programs(){return[...this._composites,...this._skyPasses].map(e=>[e.mesh,e.camera,null])}get shaftGain(){return this._shaftGainBase}set shaftGain(e){this._shaftGainBase=e,this._applyShaftGain()}_applyShaftGain(){this._shaftGain.value=this._shaftGainBase*(1+(Ds.shaftGain-1)*this._hiKey)}setSun(e,{progressive:a=!1}={}){e&&this._sun.copy(e).normalize();let o=this._sun,s=oe.uMoonDir.value,r=Math.asin(Me.MathUtils.clamp(o.y,-1,1))/$l,n=Math.asin(Me.MathUtils.clamp(s.y,-1,1))/$l,i=r>S1,l=oe.uSunDir.value.copy(i?o:s).normalize(),c=i?1:Me.MathUtils.smoothstep(S1-r,0,B3),h=Th()*c,u=i?[Ht.SUN_ILLUMINANCE,Ht.SUN_ILLUMINANCE,Ht.SUN_ILLUMINANCE]:n1.map(P=>P*h),d=c1(),f=1;if(d){let P=((d.getTime()/36e5+ra.lon/15)%24+24)%24,X=Me.MathUtils.smoothstep,V=P>=22?X(P,22,30):P<6?X(P+24,22,30):P<8.5?1:1-X(P,8.5,11.5);f=1+Ht.MORNING_HAZE*V}let p=this._loading();f*=p.haze,this.common.uHazeScale.value=f,this.common.uSprayScale.value=p.spray;let m=xc(0,l.y,1.3*f),v=n>0?xc(0,s.y,1.3*f)[1]:0,x=$3(r)+Th()*q3*v*Math.max(s.y,0)+E1,g=Me.MathUtils.clamp(U3/x,1,V3);oe.uPreExposure.value=g,oe.uSunColor.value.setRGB(u[0]*m[0]*g,u[1]*m[1]*g,u[2]*m[2]*g),this.common.uKeyE.value.set(u[0]*g,u[1]*g,u[2]*g);let w=!i&&r>I3?Ht.SUN_ILLUMINANCE*g:0;this.common.uTwi.value.set(o.x,o.y,o.z,w),this._keyIsSun.value=i?1:0,this._night.value=r<1?1:0,this._mapU=new Me.Vector3().crossVectors(l,new Me.Vector3(0,1,0)),this._mapU.lengthSq()<1e-8&&this._mapU.set(1,0,0),this._mapU.normalize(),this._mapV=new Me.Vector3().crossVectors(this._mapU,l).normalize();let y=Yi,b=(Math.atan2(o.x,-o.z)/$l+360)%360,S=r>0&&b>=180,M=(S?b:X3)*$l,A=!S&&r>0?j3*Me.MathUtils.smoothstep(r,0,K3):0,T=Math.cos(M),C=Math.sin(M);this.common.uSunEdgeA.value.set($e.x,$e.z,T*y.side,C*y.side),this.common.uSunEdgeB.value.set(y.offset-A,y.ragged,0,y.width);let B=Me.MathUtils.smoothstep(r,Ds.el0,Ds.el1);this.common.uHighSun.value=B;let H=i?r:n;this._hiKey=Me.MathUtils.smoothstep(H,Ds.el0,Ds.el1);let $=O3*Math.max(l.y,0)*this._hiKey;this.shadowPass.uniforms.uMapRange.value.z=b1-$,this.shadowPass.uniforms.uMapRange.value.w=y1+$,fo.forEach((P,X)=>{this.common.uBankPuff.value[X]=P.type==="cumulus"?0:B*(P.puff??1)}),this._applyShaftGain();let U=this._sunChanged&&!this._cubeKeep;this._cubeKeep=a&&this._cubeInit&&!U&&this._keyWasSun===i,this._keyWasSun=i,this._sunChanged=!0,this._shadowDirty=!0}get windSpeed(){return this._u10}setWindSpeed(e){let a=Math.max(0,Number(e)||0);if(a===this._u10)return;let o=oe.uTime.value,s=this._motion,r=this._rates();s.low=[s.low[0]+r.low[0]*(o-s.t0),s.low[1]+r.low[1]*(o-s.t0)],s.ci=[s.ci[0]+r.ci[0]*(o-s.t0),s.ci[1]+r.ci[1]*(o-s.t0)],s.evo+=r.evo*(o-s.t0),s.t0=o,this._u10=a,this._updateClouds(o),this.setSun(null,{progressive:!0})}_rates(){let e=this._u10/Ze.U10_DEFAULT,[a,o]=Qi(Ze.WIND),[s,r]=Qi(Ze.CI_WIND),n=1+Ze.CI_COUPLING*(e-1),[i,l]=Ze.EVOLVE_WIND_RANGE;return{low:[a*e,o*e],ci:[s*n,r*n],evo:Me.MathUtils.clamp(1+Ze.EVOLVE_WIND*(e-1),i,l)}}_loading(){let e=this._u10-Ze.U10_DEFAULT,[a,o]=Ht.WIND_LOADING_RANGE;return{haze:Me.MathUtils.clamp(1+Ht.HAZE_WIND*e,a,o),spray:Me.MathUtils.clamp(1+Ht.SPRAY_WIND*e,a,o)}}_updateClouds(e){let a=this.common,o=this._motion,s=this._rates(),r=e-o.t0,n=o.low[0]+s.low[0]*r,i=o.low[1]+s.low[1]*r,l=o.evo+s.evo*r;a.uWindOffset.value.set(n,0,i);let[c,h]=Qi(Ze.CI_WIND);a.uCirrusOffset.value.set(o.ci[0]+s.ci[0]*r,o.ci[1]+s.ci[1]*r),a.uCloudBreath.value=2*Math.PI*e/Ze.BREATH_PERIOD%(2*Math.PI*10);let u=Math.PI/180,d=Math.hypot(c,h),f=Ze.CI_SWAY*Math.sin(2*Math.PI*e/Ze.CI_SWAY_PERIOD)/d;Hs.forEach((p,m)=>{a.uCiA.value[m].set(Math.sin(p.az*u)*p.dist+c*f,-Math.cos(p.az*u)*p.dist+h*f,p.len,p.wid),a.uCiB.value[m].set(Math.sin(p.angle*u),-Math.cos(p.angle*u),p.density,p.hook),a.uCiC.value[m].set(p.bend,p.seg,p.veil,p.bars*(1-a.uHighSun.value))}),fo.forEach((p,m)=>{let v=p.angle*u,x=p.roll*u,g=Math.sin(x),w=-Math.cos(x),y=p.sway*Math.sin(2*Math.PI*e/p.swayPeriod+m),b=n,S=i;if(p.type!=="cumulus"&&p.rolls>0){let M=n*g+i*w;b=g*M,S=w*M}a.uBankA.value[m].set(p.cx-w*y,p.cz+g*y,p.len,p.wid),a.uBankB.value[m].set(Math.sin(v),-Math.cos(v),p.base,p.top),a.uBankC.value[m].set(p.coverage*(1+(Ds.cover-1)*a.uBankPuff.value[m]),p.density,p.scale,p.seed),a.uBankD.value[m].set(g,w,p.stretch,p.rolls),a.uBankE.value[m].set(-b,-S,Ze.EVOLVE*p.boil*l,p.phase??0)}),a.uSunEdgeB.value.z=Yi.boil*Ze.BOIL*e}_placeShadowMap(e){let a=this.q,o=this.shadowPass.uniforms.uMapRange.value,s=2*qn/a.shadowW,r=(o.w-o.z)/a.shadowH,n=e.position,i=new Me.Vector3(n.x,0,n.z),l=Math.round(i.dot(this._mapU)/s)*s,c=Math.round(i.dot(this._mapV)/r)*r,h=oe.uSunDir.value,u=i.dot(h),d=new Me.Vector3().addScaledVector(this._mapU,l).addScaledVector(this._mapV,c).addScaledVector(h,u);this._mapCentre=i;let f=this.shadowPass.uniforms;f.uMapOrigin.value.copy(d),f.uMapU.value.copy(this._mapU),f.uMapV.value.copy(this._mapV);let p=1/(2*qn),m=1/(o.w-o.z),v=this._mapU,x=this._mapV,g=-d.dot(v)*p+.5,w=(-d.dot(x)-o.z)*m;oe.uCloudShadowMatrix.value.set(v.x*p,v.y*p,v.z*p,g,x.x*m,x.y*m,x.z*m,w,0,0,0,0,0,0,0,1)}update(e,a,o){let s=oe.uTime.value;this._updateClouds(s),this._sunChanged&&(this.ambientPass.render(e,this.ambientRT),this._sunChanged=!1,this._cubeKeep||(this._cubeInit=!1),this._cubeKeep=!1);let r=this.q;if((!this._mapCentre||Math.hypot(a.position.x-this._mapCentre.x,a.position.z-this._mapCentre.z)>qn*.25)&&(this._shadowDirty=!0),this._shadowDirty)this._placeShadowMap(a),this._renderShadow(e,0,r.shadowH),this._shadowDirty=!1,this._shadowStrip=0;else{let n=Math.ceil(r.shadowH/r.shadowStrips),i=this._shadowStrip*n;this._renderShadow(e,i,Math.min(n,r.shadowH-i)),this._shadowStrip=(this._shadowStrip+1)%r.shadowStrips}if(this._cubeInit){let n=this._cubeFrame++%G3;n===0&&this.cubePos.copy(a.position),n<6&&this._renderCubeFace(e,n),n===6&&this._updatePMREM()}else{this.cubePos.copy(a.position);for(let n=0;n<6;n++)this._renderCubeFace(e,n);this._updatePMREM(),this._cubeInit=!0,this._cubeFrame=0}}_renderShadow(e,a,o){let s=this.shadowRT;s.scissor.set(0,a,s.width,o),s.scissorTest=!0,this.shadowPass.render(e,s),s.scissorTest=!1}_renderCubeFace(e,a){let o=this.cubeCam.children[a];this.cubeCam.position.set(0,0,0),this.cubeCam.updateMatrixWorld(!0);let s=this.skyPass.uniforms;s.uProjInv.value.copy(o.projectionMatrixInverse),s.uCamWorld.value.copy(o.matrixWorld),s.uCamPos.value.copy(this.cubePos),s.uPixelAngle.value=Math.PI/2/this.q.cube,s.uHasHeightMap.value=oe.uHeightMap.value?1:0;let r=this.cubeRT.texture;r.mipmapsAutoUpdate=a===5,this.skyPass.render(e,this.cubeRT,a),r.mipmapsAutoUpdate=!0}_updatePMREM(){this.pmremRT=this.pmrem.fromCubemap(this.cubeRT.texture,this.pmremRT)}render(e,a,o,s,r){let n=this.composite.uniforms;s.updateMatrixWorld(),n.tColor.value=a,n.tDepth.value=o,n.uProjInv.value.copy(s.projectionMatrixInverse),n.uCamWorld.value.copy(s.matrixWorld),n.uCamPos.value.setFromMatrixPosition(s.matrixWorld),n.uNear.value=s.near,n.uFar.value=s.far;let i=e.getDrawingBufferSize(new Me.Vector2),l=r?r.height:i.y;n.uPixelAngle.value=s.fov*Math.PI/180/l,n.uHasHeightMap.value=oe.uHeightMap.value?1:0,n.uExposure.value=e.toneMappingExposure,this.composite.render(e,r)}dispose(){for(let e of[this.luts.trans,this.luts.ms,this.noise.shape,this.noise.detail,this.noise.flat,this.ambientRT,this.shadowRT,this.cubeRT,this.pmremRT])e?.dispose();this._moonTex.value?.dispose();for(let e of[this.ambientPass,this.shadowPass,...this._composites,...this._skyPasses])e.dispose();this.pmrem.dispose()}}});import*as Ke from"./vendor/three-0.187.0/three.module.js";function Q3({s0:t,sR:e,R:a}){let o=(e-t)/a,s=[0];for(let r=1;;r++){let n=t/o*(Math.exp(o*r)-1);if(n>=a){s.push(a);break}s.push(n)}return s}function Z3(t,{nTheta:e,sectors:a},o){let s=e/a,r=s+1,n=o.length,i=new Float32Array(r*n*3),l=new Float32Array(r*n),c=2*Math.PI/e;for(let x=0;x<r;x++){let g=(t*s+x)*c,w=Math.cos(g),y=Math.sin(g);for(let b=0;b<n;b++){let S=o[b],M=x*n+b;i[M*3]=w*S,i[M*3+2]=y*S;let A=b<n-1?o[b+1]-S:S-o[b-1];l[M]=Math.max(A,S*c)}}let h=new Uint32Array((r-1)*(n-1)*6),u=0;for(let x=0;x<r-1;x++)for(let g=0;g<n-1;g++){let w=x*n+g,y=w+1,b=w+n,S=b+1;h[u++]=w,h[u++]=b,h[u++]=y,h[u++]=y,h[u++]=b,h[u++]=S}let d=new Ke.BufferGeometry;d.setAttribute("position",new Ke.BufferAttribute(i,3)),d.setAttribute("aSpacing",new Ke.BufferAttribute(l,1)),d.setIndex(new Ke.BufferAttribute(h,1));let f=o[n-1],p=(t+.5)*s*c,m=new Ke.Vector3(Math.cos(p)*f*.5,0,Math.sin(p)*f*.5),v=0;for(let x=0;x<r*n;x++)v=Math.max(v,Math.hypot(i[x*3]-m.x,i[x*3+2]-m.z));return d.boundingSphere=new Ke.Sphere(m,Math.hypot(v,5)),d}function R1({terrain:t,quality:e="high"}={}){let a=T1[e]||T1.high;rp(gr());let o=Q3(a),s=a.R,r=a.R-1,n=new Ke.WebGLArrayRenderTarget(jn,jn,3,{type:Ke.FloatType,format:Ke.RGBAFormat,minFilter:Ke.NearestFilter,magFilter:Ke.NearestFilter,generateMipmaps:!1,depthBuffer:!0}),i={value:0},l=new Ke.Scene,c=new Ke.Mesh(t.mesh.geometry,new Ke.RawShaderMaterial({vertexShader:J3,fragmentShader:eS,glslVersion:Ke.GLSL3,uniforms:{uLayer:i}}));c.frustumCulled=!1,l.add(c);let h=jn*Xs/2,u=new Ke.OrthographicCamera(-h,h,h,-h,1,5e3);u.up.set(0,0,-1);let d=new Ke.Vector2(NaN,NaN),f={uClip:{value:n.texture},uClipRect:{value:new Ke.Vector4(0,0,Xs,jn)},uPatchV:{value:new Ke.Vector4(0,0,0,s)},uSandDebug:{value:0}},p=new Ke.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});p.name="sand-patch",p.onBeforeCompile=y=>{Object.assign(y.uniforms,zt,Na(),Dn,gt,Gs,Ya,f),y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
${tS}`).replace("#include <beginnormal_vertex>",aS).replace("#include <begin_vertex>",oS),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
${sS}`).replace("#include <color_fragment>",`#include <color_fragment>
${rS}`).replace("#include <roughnessmap_fragment>","float roughnessFactor = so.rough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(so.N, 0.0)).xyz);").replace("#include <lights_fragment_begin>",`${Hl}
${Oa("gSunVis")}`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
${ll("gF0")}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
${cl("gMirrorW","vWPos","so.N")}`).replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= gSkyVis;
reflectedLight.indirectSpecular *= mix(gSkyVis, 1.0, gMirrorW);`).replace("#include <opaque_fragment>",hl).replace("#include <dithering_fragment>",`#include <dithering_fragment>
${f.uSandDebug.value?nS:""}`),Ra(y)},p.customProgramCacheKey=()=>`beach-sand-patch-v2${f.uSandDebug.value?"-debug":""}`;let m=new Ke.Group;m.name="sand-patch";let v=[];for(let y=0;y<a.sectors;y++){let b=new Ke.Mesh(Z3(y,a,o),p);b.receiveShadow=!0,b.castShadow=!1,b.matrixAutoUpdate=!1,v.push(b),m.add(b)}let x=v.reduce((y,b)=>y+b.geometry.attributes.position.count,0);function g(y,b,S){u.position.set(b,2500,S),u.lookAt(b,0,S),u.updateMatrixWorld();let M=y.getRenderTarget(),A=y.shadowMap.autoUpdate;y.shadowMap.autoUpdate=!1;for(let T=0;T<3;T++)i.value=T,y.setRenderTarget(n,T),y.clear(),y.render(l,u);y.setRenderTarget(M),y.shadowMap.autoUpdate=A,d.set(b,S),f.uClipRect.value.set(b-h,S+h,Xs,jn)}let w={object:m,material:p,rings:o.length,vertices:x,radius:r,debug:f.uSandDebug,enabled:!0,invalidate(){d.set(NaN,NaN)},update(y,b){let S=b.position,M=Fe(S.x,S.z),A=w.enabled&&S.y-M<40;if(m.visible=A,gt.uSandPatch.value.w=A?1:0,!A)return;let T=Math.round(S.x/Kl)*Kl,C=Math.round(S.z/Kl)*Kl;Math.hypot(T-d.x,C-d.y)<Y3||g(y,Math.round(T/Xs)*Xs,Math.round(C/Xs)*Xs);for(let B of v)B.position.set(T,M,C),B.updateMatrix();f.uPatchV.value.set(T,M,C,s),gt.uSandPatch.value.set(T,C,r,1)},dispose(){n.dispose(),c.material.dispose();for(let y of v)y.geometry.dispose();p.dispose()}};return w}var T1,jn,Xs,Y3,Kl,J3,eS,tS,aS,oS,sS,rS,nS,A1=he(()=>{yo();aa();Wo();Bo();ol();Go();Or();Rt();ul();fs();xr();dl();zr();T1={high:{nTheta:512,sectors:16,s0:.02,sR:.3,R:36},low:{nTheta:512,sectors:16,s0:.025,sR:.35,R:26}},jn=384,Xs=.25,Y3=4,Kl=.05;J3=`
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
}`,eS=`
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
}`,tS=`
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
${mt}
#endif
${Ws}
${$i}
vec4 sp_bilin(int layer, ivec2 i, vec2 f) {
  return mix(mix(texelFetch(uClip, ivec3(i, layer), 0), texelFetch(uClip, ivec3(i + ivec2(1, 0), layer), 0), f.x),
             mix(texelFetch(uClip, ivec3(i + ivec2(0, 1), layer), 0), texelFetch(uClip, ivec3(i + ivec2(1, 1), layer), 0), f.x), f.y);
}
`,aS=`
vec2 spXZ = uPatchV.xz + position.xz;
vec2 spF = clamp(vec2(spXZ.x - uClipRect.x, uClipRect.y - spXZ.y) / uClipRect.z - 0.5, vec2(0.0), vec2(uClipRect.w - 1.001));
ivec2 spI = ivec2(floor(spF));
vec2 spT = spF - floor(spF);
vec4 spC0 = sp_bilin(0, spI, spT);
vec4 spG0 = sp_bilin(1, spI, spT);
vec4 spG1 = sp_bilin(2, spI, spT);
vec3 spNb = normalize(vec3(spC0.y, sqrt(max(1.0 - spC0.y * spC0.y - spC0.z * spC0.z, 0.0)), spC0.z));
vec3 objectNormal = spNb;
`,oS=`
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
`,sS=`
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vGeo0;
varying vec4 vGeo1;
varying float vShoreT;
varying float vBaseY;
uniform int uSandDebug;
${Dt}
#ifndef C_SAND_DRY
${mt}
#endif
${Wa}
${vs}
${Ln}
${Ws}
${Os}
${al}
float gSunVis; float gSkyVis; float gMirrorW; float gF0;
`,rS=`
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
`,nS=`
if (uSandDebug == 1) gl_FragColor = vec4(vec3(gSunVis), 1.0);
if (uSandDebug == 2) gl_FragColor = vec4(so.albedo, 1.0);
if (uSandDebug == 3) gl_FragColor = vec4(so.N * 0.5 + 0.5, 1.0);
if (uSandDebug == 4) gl_FragColor = vec4(so.water, so.mirror, so.wet, 1.0);
if (uSandDebug == 5) gl_FragColor = vec4(vec3(0.5 + so.h * 40.0), 1.0);
if (uSandDebug == 6) gl_FragColor = vec4(mirrorRadiance(vWPos, so.N, so.rough), 1.0);
if (uSandDebug == 7) gl_FragColor = vec4(mirrorRadiance(vWPos, vec3(0.0, 1.0, 0.0), 0.05), 1.0);
`});import*as Ve from"./vendor/three-0.187.0/three.module.js";async function M1(t){let{canvas:e,quality:a="high",onProgress:o=()=>{},tick:s=lS,heavy:r=async()=>{},sliceGap:n=0}=t,i=t.width,l=t.height;Eu(!!t.canyon);let c=[],h=performance.now(),u="boot",d=Z=>{let ae=performance.now();c.push([u,Math.round(ae-h)]),t.log?.(`${u} done (${Math.round(ae-h)} ms); ${Z}`),u=Z,h=ae},f=new Ve.WebGLRenderer({canvas:e,antialias:!1,powerPreference:"high-performance"});f.setPixelRatio(t.pixelRatio??1),f.setSize(i,l,!1),f.shadowMap.enabled=!0,f.shadowMap.type=Ve.PCFShadowMap;let p={toneCurve:Xl[t.toneCurve]?t.toneCurve:"Neutral",minutesBeforeSunset:t.minutesBeforeSunset??35};f.toneMapping=Xl[p.toneCurve],f.toneMappingExposure=t.exposure??.5;let m=new Ve.Scene,v=new Ve.PerspectiveCamera(55,i/l,_s,Zn),x=ka.getTime()+35*6e4,g=new Ve.Vector3,w=Z=>{let ae=new Date(x-Z*6e4),ue=Ro(ae,ra.lat,ra.lon);return Jh(ue.elevation,ue.azimuth,g),oe.uSunDir.value.copy(g),Vl(ae),ue};w(p.minutesBeforeSunset);let y=50,b=null,S=-1/0;o("Building the sky\u2026",.02),await s(),await r(),d("sky");let M=new jl(f,{quality:a});M.setSun(g);let A=jr(n).then(r).then(()=>Al(f,{quality:a,names:Object.keys(ms),progressive:t.progressiveBake??!0,between:()=>jr(n).then(r)})).then(()=>t.log?.("texture sets baked"),Z=>console.warn("texture bake",Z));o("Shaping the coast\u2026",.08),await s(),d("terrain");let T=Km({quality:a});m.add(T.mesh);let C=lv();m.add(C),C.traverse(Z=>{Z.isMesh&&Z.castShadow&&T.grass.userData.addContact(Z)});let B=np({quality:a,renderer:f,...t.sandBase?{base:t.sandBase}:{}}).catch(Z=>console.warn("sand textures",Z));d("driftwood+sand");let H=R1({terrain:T,quality:a});m.add(H.object),o("Solving wave refraction\u2026",.5),await s(),d("waves+ocean");let $=gr(),U=wl($,{quality:a});m.add(U),Gt.update(f);let P=pv($,{quality:a});m.add(P);let X=Tv($,{quality:a});m.add(X);let V=kv(f,$,{quality:a}),q=Hv(f,U,{quality:a});m.add(q.mesh);let j=new Ve.DirectionalLight(16777215,1);j.castShadow=!0,j.shadow.mapSize.set(4096,4096);let Q=j.shadow.camera;Q.left=-100,Q.right=100,Q.top=100,Q.bottom=-100,Q.near=1,Q.far=3e3,j.shadow.bias=0,j.shadow.normalBias=.04,m.add(j,j.target);let se=up(f,{scene:m,terrain:T,waveField:$,quality:a});se.include(C,j);let W=new Ve.Vector3,F=new Ve.Vector3,L=new Ve.Vector3,G=()=>{let Z=oe.uSunColor.value,ae=Math.max(Z.r,Z.g,Z.b,1e-6);j.color.setRGB(Z.r/ae,Z.g/ae,Z.b/ae),j.intensity=ae;let ue=(Q.right-Q.left)/j.shadow.mapSize.x;L.copy(oe.uSunDir.value).negate(),W.crossVectors(L,Ve.Object3D.DEFAULT_UP).normalize(),F.crossVectors(W,L);let Le=v.position,ce=Math.round(Le.dot(W)/ue)*ue,ge=Math.round(Le.dot(F)/ue)*ue;j.target.position.copy(W).multiplyScalar(ce).addScaledVector(F,ge).addScaledVector(L,Le.dot(L)),j.position.copy(j.target.position).addScaledVector(oe.uSunDir.value,1500)};o("Setting up the lens\u2026",.62),d("reflection+post");let R=new Wi(f);R.setPixelRatio(f.getPixelRatio());let z=new Ah(m,v,M);R.addPass(z);let _=Qv({renderer:f,scene:m,camera:v,ocean:U,near:q,ripples:V,waveField:$,quality:a,sceneTarget:z.target,land:[...T.mesh.children,C,U,q.mesh,P,X]});_.caustics=t.caustics??!0,z.underwater=_,R.addPass(_.lensPass);let E=new Bi(f,{compensation:t.ev??0});E.enabled=t.eyeAdaptation??!0,R.addPass(E);let k=new Ii(E);R.addPass(k);let O=new Tr(new Ve.Vector2(i,l),.35,.6,18),K=1500;O.materialHighPassFilter.fragmentShader=O.materialHighPassFilter.fragmentShader.replace("varying vec2 vUv;",`varying vec2 vUv;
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
      gl_FragColor = mix( outputColor, texel * min( 1.0, cap / max( v, 1e-6 ) ), alpha );`),O.highPassUniforms.uTexel={value:new Ve.Vector2(1/i,1/l)},O.highPassUniforms.uSunUv={value:new Ve.Vector4};let ee=new Ve.Vector3,N=()=>{ee.copy(oe.uSunDir.value).multiplyScalar(1e4).add(v.position).project(v);let Z=ee.z<1&&Math.abs(ee.x)<1.5&&Math.abs(ee.y)<1.5,ae=f.getPixelRatio()*l/(v.fov*Math.PI/180);O.highPassUniforms.uSunUv.value.set(ee.x*.5+.5,ee.y*.5+.5,Math.max(12,.035*ae),Z?1:0)};R.addPass(O),R.addPass(new Gi);let Y=new Vi;Y.enabled=t.antialias??!0,R.addPass(Y);let ne=t.time??0;oe.uTime.value=ne,$.setClock(x-p.minutesBeforeSunset*6e4,ne);let me=new Map,xe=[],fe={renderer:f,scene:m,camera:v,atmosphere:M,waveField:$,terrain:T,driftwood:C,ocean:U,nearPatch:q,foamBubbles:P,breakers:X,ripples:V,sand:H,wetReflection:se,underwater:_,composer:R,autoExposure:E,bloom:O,fxaa:Y,sun:j,shared:oe,startup:c,stage:d,paused:!!t.paused,get time(){return ne},set time(Z){ne=Z,oe.uTime.value=Z},get toneCurve(){return p.toneCurve},set toneCurve(Z){Xl[Z]&&(p.toneCurve=Z,f.toneMapping=Xl[Z])},get antialias(){return Y.enabled},set antialias(Z){Y.enabled=!!Z},get swellHeight(){return $.swell},set swellHeight(Z){$.setSwell(Z)},get windSpeed(){return bo()},set windSpeed(Z){mr(Z),M.setWindSpeed?.(bo())},get seaTemp(){return yd()},set seaTemp(Z){mn(Z)},get surfactant(){return Sd()},set surfactant(Z){vn(Z)},get minutesBeforeSunset(){return p.minutesBeforeSunset},set minutesBeforeSunset(Z){p.minutesBeforeSunset=Z,b=Z},texturesReady:Promise.all([A,B,M.moonLoaded]),setSize(Z,ae,ue=f.getPixelRatio()){i=Z,l=ae,ue!==f.getPixelRatio()&&(f.setPixelRatio(ue),R.setPixelRatio(ue)),f.setSize(Z,ae,!1),R.setSize(Z,ae),O.highPassUniforms.uTexel.value.set(1/(Z*f.getPixelRatio()),1/(ae*f.getPixelRatio())),_.setSize(z.target.width,z.target.height),v.aspect=Z/ae,v.updateProjectionMatrix()},frame(Z){if(Gt.update(f),fe.paused||(ne+=Z),oe.uTime.value=ne,b!==null&&performance.now()-S>=y){w(b),M.setSun(g,{progressive:!0});let ue=x-b*6e4;Math.abs(ue-1e3*ne-$.epoch)>5e3&&$.setClock(ue,ne),b=null,S=performance.now()}ji($,ne);let ae=$.tide(ne);se.planeY=.3+ae,se.clipY=ae,M.update(f,v,Z),m.environment=M.envMap,G(),T.grass.userData.update(f,v),H.update(f,v),_.beforeRipples(Z),V.update(f,v,ne),q.update(v,_.surfaceAtCamera??$.levelAt(v.position.z,ne)),_.update(ne,Z),X.update(ne,v),se.update(f,m,v,_.state!=="under"),_.beginFrame(),_.setCamera(),N(),k.update(),T.grass.visible&&T.grass.userData.renderShadows(f,v);try{R.render(Z)}finally{T.grass.userData.shadowsOff(),_.endFrame()}},samplerAudit(){let Z=[...xe];return m.traverse(ae=>{for(let ue of[].concat(ae.material||[]))Z.push([ae,ue])}),Df(f,me,Z)},async gpuIdle(){let Z=f.getContext(),ae=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);if(ae){for(Z.flush();Z.clientWaitSync(ae,0,0)===Z.TIMEOUT_EXPIRED;)await new Promise(ue=>setTimeout(ue,4));Z.deleteSync(ae)}},async compileAll({log:Z=null}={}){let ae=[],ue=f.render,Le=f.readRenderTargetPixelsAsync,ce=f.toneMappingExposure,ge=fe.paused;f.render=(I,ve)=>{let de=[];I.traverse(be=>{(be.isMesh||be.isPoints||be.isLine||be.isSprite)&&de.push([be,be.material])}),ae.push({s:I,c:ve,items:de,screen:f.getRenderTarget()===null,clipping:f.clippingPlanes.slice(),local:f.localClippingEnabled})},f.readRenderTargetPixelsAsync=()=>Promise.reject(new Error("dry run")),fe.paused=!0;try{fe.frame(0)}finally{f.render=ue,f.readRenderTargetPixelsAsync=Le,fe.paused=ge}for(let[I,ve,de]of _.programs())ae.push({s:de||I,c:ve,items:[[I,I.material]],screen:!1,clipping:[],local:!1});for(let[I,ve,de]of q.programs())ae.push({s:de||I,c:ve,items:[[I,I.material]],screen:!1,clipping:[],local:!1});for(let[I,ve,de]of M.programs())ae.push({s:de||I,c:ve,items:[[I,I.material]],screen:!1,clipping:[],local:!1});for(let[I,ve,de]of X.programs(v))ae.push({s:de||I,c:ve,items:[[I,I.material]],screen:!1,clipping:[],local:!1});let pe=new Ve.WebGLRenderTarget(1,1),_e=f.getRenderTarget(),Oe=f.clippingPlanes,Je=f.localClippingEnabled,Xe=new Set,dt=I=>{Array.isArray(I)?I.forEach(dt):I&&I.isTexture&&!I.isRenderTargetTexture&&(I.image||I.source?.data)&&Xe.add(I)},rt=new Set;for(let{s:I,c:ve,items:de,screen:be,clipping:Ce,local:D}of ae)for(let[J,ie]of de){xe.push([J,ie]);for(let Te of[].concat(ie||[]))if(!rt.has(Te)){rt.add(Te);for(let qe of Object.values(Te))dt(qe);for(let qe of Object.values(Te.uniforms||{}))dt(qe&&qe.value)}await r();let te=f.info.programs.length,le=performance.now();f.setRenderTarget(be?null:pe),f.clippingPlanes=Ce,f.localClippingEnabled=D;let Re=J.material;J.material=ie;let ke=f.compileAsync(J,ve,I.isScene?I:null);J.material=Re,await ke,f.info.programs.length>te&&(Z?.(`program ${J.name||J.material?.name||J.material?.type||J.type}: ${(performance.now()-le).toFixed(0)} ms`),await jr(n)),await s()}f.setRenderTarget(_e),f.clippingPlanes=Oe,f.localClippingEnabled=Je,pe.dispose();for(let I of Xe){await r();let ve=performance.now();f.initTexture(I),await fe.gpuIdle();let de=performance.now()-ve;de>8&&await jr(n),Z&&de>8&&Z(`texture ${I.name||(I.image?`${I.image.width}x${I.image.height}${I.image.depth?`x${I.image.depth}`:""}`:"?")}: ${de.toFixed(0)} ms`)}return M.setSun(g),H.invalidate(),T.grass.userData.invalidate(),_.invalidate(),f.toneMappingExposure=ce,E.reset(),f.info.programs.length},async compileUnderwater(){for(let[Z,ae,ue]of _.programs())await r(),await f.compileAsync(Z,ae,ue),await jr(n)},async prepare({warmFrames:Z=4,onProgress:ae=o,log:ue=null}={}){ae("Baking textures\u2026",.7),d("textures"),await fe.texturesReady,await fe.gpuIdle(),ae("Compiling shaders\u2026",.8),d("compile");let Le=await fe.compileAll({log:ue});ae("Warming up\u2026",.92),d(`warm (${Le} programs precompiled)`);let ce=fe.paused;fe.paused=!0;for(let ge=0;ge<Z;ge++){await r();let pe=performance.now();fe.frame(0),await fe.gpuIdle(),ue?.(`warm frame ${ge}: ${(performance.now()-pe).toFixed(0)} ms, ${f.info.programs.length} programs`),await jr(n)}return fe.paused=ce,d("ready"),ae("",1),{programs:f.info.programs.length,startup:c}},dispose(){f.setAnimationLoop(null),R.dispose?.(),f.dispose(),f.forceContextLoss?.()}};return fe.setSize(i,l),fe}var Xl,iS,Ah,lS,jr,C1=he(async()=>{mf();uo();bf();Sf();Af();Mf();Lf();Hf();lo();Lt();Js();await Ym();await cv();xr();Wo();bl();fr();mv();Rv();Rt();Lv();zv();Zv();_1();ql();A1();fs();zr();await Nr();await Wr();Xl={AgX:Ve.AgXToneMapping,ACES:Ve.ACESFilmicToneMapping,Neutral:Ve.NeutralToneMapping},iS=[new Ve.Plane(new Ve.Vector3(0,1,0),1e9)],Ah=class extends Kt{constructor(e,a,o){super(),this.scene=e,this.camera=a,this.atmosphere=o,this.underwater=null,this.target=new Ve.WebGLRenderTarget(1,1,{type:Ve.HalfFloatType,depthTexture:new Ve.DepthTexture(1,1,Ve.FloatType)}),this.target.depthTexture.format=Ve.DepthFormat}setSize(e,a){this.target.setSize(e,a)}render(e,a){e.setRenderTarget(this.target),e.setClearColor(0,0),e.clear();let o=e.clippingPlanes;e.clippingPlanes=iS,e.render(this.scene,this.camera),e.clippingPlanes=o;let s=this.renderToScreen?null:a,r=this.underwater;(!r||r.state!=="under")&&this.atmosphere.render(e,this.target.texture,this.target.depthTexture,this.camera,s),r?.composite(e,this.target,s)}dispose(){this.target.dispose()}},lS=()=>new Promise(t=>setTimeout(t,0)),jr=t=>new Promise(e=>setTimeout(e,t))});var k1={};sa(k1,{createBeachRunner:()=>uS});function uS({post:t,close:e=()=>{}}){let a=null,o="warm",s=!1,r=null,n=null,i={},l=!1,c=!0,h=[],u=()=>c&&!l?Promise.resolve():new Promise(A=>h.push(A)),d=()=>performance.timeOrigin+performance.now();function f(){if(!a||!r)return;let A=a.camera;A.position.fromArray(r.p),A.quaternion.fromArray(r.q);let T=r.aspect??a.renderer.domElement.width/a.renderer.domElement.height;(A.fov!==r.fov||A.aspect!==T)&&(A.fov=r.fov,A.aspect=T,A.updateProjectionMatrix()),A.updateMatrixWorld()}function p(A,T){if(!a){i[A]=T;return}switch(A){case"minutesBeforeSunset":a.minutesBeforeSunset=T;break;case"toneCurve":a.toneCurve=T;break;case"eyeAdaptation":a.autoExposure.enabled=T;break;case"compensation":a.autoExposure.compensation=T;break;case"exposure":a.renderer.toneMappingExposure=T;break;case"bloom":a.bloom.strength=T;break;case"antialias":a.antialias=T;break;case"paused":a.paused=T;break;case"time":a.time=T;break;case"tideMode":a.waveField.setTide(T,a.waveField.tideOffset);break;case"tideOffset":a.waveField.setTide(a.waveField.tideMode,T);break;case"swellHeight":a.swellHeight=T;break;case"windSpeed":a.windSpeed=T;break;case"seaTemp":a.seaTemp=T;break;case"surfactant":a.surfactant=T;break;default:console.warn(`beach: unknown setting ${A}`)}}let m=0,v=null;function x(){v&&(v.mode==="full"?cancelAnimationFrame(v.id):clearTimeout(v.id),v=null)}function g(){v||!s||l||o==="off"||o==="warm"&&!c||(v=o==="full"?{mode:o,id:requestAnimationFrame(y)}:{mode:o,id:setTimeout(y,1e3/cS)})}let w=-1;function y(){if(v=null,!s||l||o==="off")return;let A=performance.now(),T=Math.min(o==="full"?.1:.5,(A-m)/1e3);m=A,f(),b?.begin(),a.frame(T),b?.end(),t({type:"frame",t:a.time,at:d(),exposure:a.renderer.toneMappingExposure,paused:a.paused,ms:performance.now()-A,gpuMs:b?.last??null,water:a.underwater.surfaceAtCamera,view:a.underwater.state});let C=a.waveField.sea.clock;C.v!==w&&(w=C.v,t({type:"seaClock",clock:a.waveField.getSeaClock()})),g()}let b=null;function S(A){let T=A.getExtension("EXT_disjoint_timer_query_webgl2");if(!T)return null;let C=[],B=null;return{last:null,begin(){B=A.createQuery(),A.beginQuery(T.TIME_ELAPSED_EXT,B)},end(){for(A.endQuery(T.TIME_ELAPSED_EXT),C.push(B);C.length&&A.getQueryParameter(C[0],A.QUERY_RESULT_AVAILABLE);){let H=C.shift();A.getParameter(T.GPU_DISJOINT_EXT)||(this.last=A.getQueryParameter(H,A.QUERY_RESULT)/1e6),A.deleteQuery(H)}}}}async function M(A){let T=performance.now(),C=A.options||{},B=C.debug?P=>t({type:"log",text:`${(performance.timeOrigin+performance.now()).toFixed(0)} ${P}`}):null;if(a=await M1({canvas:A.canvas,width:A.width,height:A.height,pixelRatio:A.pixelRatio,quality:A.quality,...C,log:B,heavy:u,sliceGap:C.sliceGap??100,progressiveBake:!1,onProgress:(P,X)=>{B?.(P),t({type:"progress",label:P,fraction:X*.9})}}),l)return;for(let[P,X]of Object.entries(i))p(P,X);n&&a.setSize(n.width,n.height,n.pixelRatio);let H=a.waveField.serialize();t({type:"waveField",data:H.data},H.transfer),f();let $=await a.prepare({onProgress:(P,X)=>{B?.(P),t({type:"progress",label:P,fraction:X*.9})},log:B});if(l)return;let U=Q0(hS,1);t({type:"voiceData",sampleRate:U.sampleRate,data:U.data},Object.values(U.data).map(P=>P.buffer)),C.gpuTiming&&(b=S(a.renderer.getContext())),s=!0,t({type:"progress",label:"",fraction:1}),t({type:"ready",ms:performance.now()-T,programs:$.programs,startup:$.startup}),m=performance.now(),g()}return function(T){switch(T.type){case"init":M(T).catch(C=>{console.error(C),t({type:"error",message:String(C&&C.stack||C)})});break;case"pose":r=T;break;case"size":n=T,a&&a.setSize(T.width,T.height,T.pixelRatio);break;case"running":{if(T.mode===o)break;o=T.mode,x(),g();break}case"time":p("time",T.t);break;case"step":a?.ripples.step(T.x,T.z,T.dip);break;case"samplerAudit":t({type:"samplerAudit",id:T.id,result:a?a.samplerAudit():null});break;case"set":p(T.key,T.value);break;case"heavy":if(c=!!T.on,c)for(let C of h.splice(0))C();o==="warm"&&(x(),g());break;case"dispose":l=!0,x(),a?.dispose(),e();break;default:console.warn(`beach: unknown message ${T.type}`)}}}var cS,hS,L1=he(async()=>{await C1();Z0();cS=3,hS=48e3});var z1={};sa(z1,{SUN_TIME_RANGE:()=>Kn,createBeachHost:()=>pS,sunAt:()=>Fh,workerSupported:()=>H1});import*as ws from"./vendor/three-0.187.0/three.module.js";function Fh(t){let e=new Date(Yl-t*6e4),a=Ro(e,ra.lat,ra.lon);return{minutesBeforeSunset:t,date:e,label:dS.format(e),elevation:a.elevation,azimuth:a.azimuth}}function H1(){if(typeof Worker>"u"||typeof OffscreenCanvas>"u"||typeof HTMLCanvasElement>"u"||!HTMLCanvasElement.prototype.transferControlToOffscreen)return!1;let t=!1;try{let e=URL.createObjectURL(new Blob([""],{type:"text/javascript"}));new Worker(e,{get type(){return t=!0,"module"}}).terminate(),URL.revokeObjectURL(e)}catch{return!1}return t}function pS(t){let e=t.canvas,a=t.quality||"high",o=!!t.allowFly,s=!!t.allowRun,r=o?tr:zu,n={...t.options||{},...t.sandBase?{sandBase:String(t.sandBase)}:{}};n.canyon==null&&typeof location<"u"&&(n.canyon=new URLSearchParams(location.search).get("canyon")==="1");let i={width:t.width||e.clientWidth||innerWidth,height:t.height||e.clientHeight||innerHeight,pixelRatio:t.pixelRatio??Math.min(devicePixelRatio,a==="low"?1:1.5)},l={minutesBeforeSunset:n.minutesBeforeSunset??35,toneCurve:n.toneCurve||"Neutral",eyeAdaptation:n.eyeAdaptation??!0,compensation:n.ev??0,bloom:.35,antialias:n.antialias??!0,paused:!!n.paused,tideMode:"real",tideOffset:0,swellHeight:n.swellHeight??wo,windSpeed:n.windSpeed??io,seaTemp:n.seaTemp??dr,surfactant:n.surfactant??pn},c="warm",h=t.heavyWorkAllowed??!0,u={t:n.time??0,at:kh(),paused:!!n.paused,exposure:n.exposure??.5,frameMs:0},d=null,f=!1,p=!1,m=null,v=null,x=null,g=null,w=null,y=new Set,b=new Set,S=[],M,A,T=new Promise((D,J)=>{M=D,A=J});T.catch(()=>{});let C=null,B=new Map,H=0;function $(D){switch(D.type){case"progress":for(let J of y)J({label:D.label,fraction:D.fraction});break;case"log":console.log(`beach: ${D.text}`);break;case"waveField":m=D.data,v=null;break;case"seaClock":g=D.clock,v?.setSeaClock(D.clock);break;case"voiceData":x={sampleRate:D.sampleRate,data:D.data};break;case"samplerAudit":B.get(D.id)?.(D.result),B.delete(D.id);break;case"ready":f=!0,C={mode:w.mode,ms:D.ms,programs:D.programs,startup:D.startup},M(C);break;case"frame":{u.t=D.t,u.at=D.at,u.paused=D.paused,u.exposure=D.exposure,u.frameMs=D.ms,fe.surfaceAtCamera=D.water??null,fe.state=D.view??null;for(let ie of b)ie(D);let J=S;S=[];for(let ie of J)ie(D);break}case"error":!f&&w.mode==="worker"?V(D.message):(console.error("beach:",D.message),f||A(new Error(D.message)));break;default:break}}function U(){let D=t.workerUrl||new URL("./beachWorker.js",import.meta.url),J=new Worker(D,{type:"module",name:"beach"});J.onmessage=te=>$(te.data),J.onerror=te=>{te.preventDefault?.(),f?console.error("beach worker:",te.message):V(te.message||"worker failed to load")};let ie=e.transferControlToOffscreen();w={mode:"worker",send:(te,le)=>J.postMessage(te,le||[]),close:()=>J.terminate()},w.send({type:"init",canvas:ie,...i,quality:a,options:n},[ie])}async function P(){let{createBeachRunner:D}=await L1().then(()=>k1);if(p)return;let J=D({post:ie=>$(ie)});w={mode:"main",send:ie=>J(ie),close:()=>{}},w.send({type:"init",canvas:e,...i,quality:a,options:n})}function X(){w.send({type:"heavy",on:h});for(let[D,J]of Object.entries(l))w.send({type:"set",key:D,value:J});d&&w.send(d),w.send({type:"running",mode:c})}function V(D){if(p||w?.mode==="main")return;console.warn(`beach: worker unavailable (${D}); running on the page's thread`),w?.close(),w={mode:"main",send:()=>{},close:()=>{}};let J=e.cloneNode(!1);e.replaceWith(J),e=J,G(),P().then(X).catch(ie=>A(ie))}let q=new ws.PerspectiveCamera(55,i.width/i.height,_s,Zn),j=null,Q=null,se=!1,W="West, into the sun",F=t.headMotion??null;function L(D){let J=be.getTime(),ie=ne?Y.footstep(D,J):Li(D.x,D.z,fe.surfaceAtCamera,v,J);ie.kind==="splash"&&w?.send({type:"step",x:D.x,z:D.z,dip:Yd(D,ie.depth)})}function G(){let D=Q;Q=new ii(q,e,{allowFly:o,allowRun:s}),D&&(Q.yaw=D.yaw,Q.pitch=D.pitch,Q.fly=D.fly,Q.eye=D.eye,Q.crouched=D.crouched,D.dispose()),Q.headMotion=F,Q.onStep=L,Q.enabled=se}G(),Q.apply(r[W]);function R(){let D=new ws.Vector3(0,0,-1).applyQuaternion(q.quaternion);return{yaw:(Math.atan2(D.x,-D.z)*F1%360+360)%360,pitch:Math.asin(ws.MathUtils.clamp(D.y,-1,1))*F1}}function z(){let{yaw:D,pitch:J}=R();Q.yaw=D,Q.pitch=J}function _(D=!1){q.updateMatrixWorld();let J=q.position.toArray(),ie=q.quaternion.toArray();!D&&d&&d.fov===q.fov&&d.aspect===j&&J.every((te,le)=>te===d.p[le])&&ie.every((te,le)=>te===d.q[le])||(d={type:"pose",p:J,q:ie,fov:q.fov,aspect:j},w?.send(d))}let E=()=>Yl-l.minutesBeforeSunset*6e4;function k(D){return r[D]?(W=D,Q.apply(y0(D,Cs(E()))||r[D]),K.walked=!1,_(),!0):!1}let O=.4,K={on:!1,walked:!1};function ee(D){let J=y0(W,Cs(E()));if(!J||J.fly)return;let ie=q.position,te=1-Math.exp(-D/O),le=ie.x+(J.x-ie.x)*te,Re=ie.z+(J.z-ie.z)*te;Math.abs(le-ie.x)+Math.abs(Re-ie.z)<1e-5||(ie.set(le,Fe(le,Re)+Q.eye,Re),q.updateMatrixWorld())}let N={enable(){se||(z(),Q.keys.clear(),se=Q.enabled=!0,ve())},disable(){se=Q.enabled=!1,Q.keys.clear(),document.pointerLockElement===e&&document.exitPointerLock(),ve()},lock(){se&&Q.lock()},get enabled(){return se},get fly(){return Q.fly},setFly(D){Q.setFly(D)},applyPreset:k,get view(){return Q}},Y=null,ne=!1,me=.8,xe=null,fe={surfaceAtCamera:null,state:null},Z={start(D,J){return ne?Promise.resolve():(xe??=(async()=>{await T,Y||(v??=Sn.deserialize(m),ae&&v.setClock(ae.when,ae.t),v.setTide(l.tideMode,l.tideOffset),v.setSwell(l.swellHeight),g&&v.setSeaClock(g),Y=new zi(v,{...D?{context:D}:{},...J?{destination:J}:{},voiceData:x}),Y.setWindSpeed?.(l.windSpeed),mr(l.windSpeed),mn(l.seaTemp),vn(l.surfactant)),await Y.start(),ne=!0,Z.setVolume(me),ve()})().finally(()=>{xe=null}),xe)},setVolume(D,J=0){if(me=Math.max(0,D),!Y||!Y.master)return;Y.volume=me;let ie=Y.master.gain,te=Y.ctx.currentTime;ie.cancelScheduledValues(te),ie.setValueAtTime(ie.value,te),J>0?ie.linearRampToValueAtTime(me,te+J):ie.setTargetAtTime(me,te,.05)},async stop(){ne=!1,ve(),Y&&await Y.stop()},get volume(){return me},get started(){return ne},get surf(){return Y}},ae=null,ue=(D,J)=>{l[D]=J,w?.send({type:"set",key:D,value:J}),D==="minutesBeforeSunset"&&(ae={when:Yl-J*6e4,t:be.getTime()},v?.setClock(ae.when,ae.t)),(D==="tideMode"||D==="tideOffset")&&v?.setTide(l.tideMode,l.tideOffset),D==="swellHeight"&&v?.setSwell(J),D==="windSpeed"&&(Y?.setWindSpeed?.(J),mr(J)),D==="seaTemp"&&mn(J),D==="surfactant"&&vn(J)},Le=null,ce=-1/0,ge=new Set,pe=(D,J,ie)=>Math.min(ie,Math.max(J,Number(D))),_e={preset:{label:"View",type:"choice",options:()=>Object.keys(r),get:()=>W,set:D=>k(D)},minutesBeforeSunset:{label:"Time of day",type:"range",...Kn,unit:"minutes before sunset",get:()=>l.minutesBeforeSunset,set:D=>ue("minutesBeforeSunset",Math.round(pe(D,Kn.min,Kn.max)*10)/10)},eyeAdaptation:{label:"Eye adaptation",type:"toggle",get:()=>l.eyeAdaptation,set:D=>ue("eyeAdaptation",!!D)},exposureComp:{label:"Exposure comp.",type:"range",min:-3,max:3,step:.1,unit:"EV",get:()=>l.compensation,set:D=>ue("compensation",pe(D,-3,3))},toneCurve:{label:"Tone curve",type:"choice",options:()=>D1,get:()=>l.toneCurve,set:D=>D1.includes(D)&&ue("toneCurve",D)},bloom:{label:"Bloom",type:"range",min:0,max:1.5,step:.01,get:()=>l.bloom,set:D=>ue("bloom",pe(D,0,1.5))},antialias:{label:"Antialiasing",type:"toggle",get:()=>l.antialias,set:D=>ue("antialias",!!D)},headMotion:{label:"Head motion",type:"toggle",get:()=>Q.headMotion,set:D=>{F=!!D,Q.headMotion=F}},volume:{label:"Volume",type:"range",min:0,max:1,step:.01,get:()=>me,set:D=>Z.setVolume(pe(D,0,1),.1)},sound:{label:"Sound",type:"toggle",available:()=>!!Le,get:()=>Le?!!Le.get():!1,set:D=>Le?.set(!!D)},paused:{label:"Pause",type:"toggle",get:()=>l.paused,set:D=>ue("paused",!!D)},tideMode:{label:"Tide",type:"choice",options:()=>["real","fixed"],get:()=>l.tideMode,set:D=>ue("tideMode",D==="fixed"?"fixed":"real")},tideOffset:{label:"Tide offset",type:"range",min:-1.5,max:1.5,step:.05,unit:"m",get:()=>l.tideOffset,set:D=>ue("tideOffset",pe(D,-1.5,1.5))},swellHeight:{label:"Swell",group:"Sea state",type:"range",...Mh,unit:"m",get:()=>l.swellHeight,set:D=>ue("swellHeight",Math.round(pe(D,Mh.min,Mh.max)*100)/100)},windSpeed:{label:"Wind",group:"Sea state",type:"range",...Ch,unit:"m/s",get:()=>l.windSpeed,set:D=>ue("windSpeed",Math.round(pe(D,Ch.min,Ch.max)*10)/10)},seaTemp:{label:"Water temperature",group:"Sea state",type:"range",...hr,unit:"\xB0C",get:()=>l.seaTemp,set:D=>ue("seaTemp",Math.round(pe(D,hr.min,hr.max)*10)/10)},surfactant:{label:"Surfactant",group:"Sea state",type:"range",...ur,unit:"mg/L Triton X-100 eq.",get:()=>l.surfactant,set:D=>ue("surfactant",Math.round(pe(D,ur.min,ur.max)*100)/100)}},Oe=()=>Object.keys(_e).filter(D=>!_e[D].available||_e[D].available()),Je=()=>Object.fromEntries(Oe().map(D=>[D,_e[D].get()])),Xe=D=>{if(!D.length)return;let J=Je();for(let ie of ge)ie(J,D)},dt={schema(){return Oe().map(D=>{let{get:J,set:ie,available:te,options:le,...Re}=_e[D];return{id:D,...Re,...le?{options:le()}:{},value:J()}})},get(D){return D===void 0?Je():_e[D]?.get()},set(D,J){let ie=typeof D=="string"?{[D]:J}:D||{},te=[];for(let[le,Re]of Object.entries(ie)){let ke=_e[le];if(!ke||ke.available&&!ke.available())continue;let Te=ke.get();ke.set(Re),ke.get()!==Te&&te.push(le)}Xe(te)},onChange(D){return ge.add(D),()=>ge.delete(D)},bindSound(D){Le=D,Xe(["sound"])},notify(D=["sound"]){Xe(D)}},rt=0,I=0;function ve(){let D=!p&&(se||ne)&&c==="full";D&&!rt&&(I=performance.now(),rt=requestAnimationFrame(de)),!D&&rt&&(cancelAnimationFrame(rt),rt=0)}function de(D){rt=requestAnimationFrame(de);let J=Math.min(.1,(D-I)/1e3);I=D,se&&(K.on&&!K.walked&&ee(J),Q.update(J),Q.moving&&(K.walked=!0),_()),ne&&Y.update(be.getTime(),q,fe)}let be={ready:T,get canvas(){return e},get mode(){return w?.mode??null},get isReady(){return f},get info(){return C},onProgress(D){return y.add(D),()=>y.delete(D)},onFrame(D){return b.add(D),()=>b.delete(D)},whenRendered(){return new Promise(D=>S.push(D))},samplerAudit(){let D=++H;return new Promise(J=>{B.set(D,J),w?.send({type:"samplerAudit",id:D})})},setCamera({position:D,yaw:J,pitch:ie,fov:te,aspect:le}={}){if(D&&q.position.copy(Lh(D)),J!=null||ie!=null){let Re=R();q.lookAt(q.position.clone().add(ni(J??Re.yaw,ie??Re.pitch)))}te&&(q.fov=te,q.updateProjectionMatrix()),le!==void 0&&(j=le),z(),_()},setCameraLookAt({position:D,target:J,fov:ie,aspect:te}={}){D&&q.position.copy(Lh(D)),J&&q.lookAt(Lh(J)),ie&&(q.fov=ie,q.updateProjectionMatrix()),te!==void 0&&(j=te),z(),_()},getCameraPose(){return{position:q.position.toArray(),...R(),fov:q.fov}},getCamera(){return Promise.resolve(be.getCameraPose())},camera:q,presets:Object.keys(r),applyPreset(D){k(D)&&Xe(["preset"])},settings:dt,sunAt:Fh,sunTimeRange:Kn,setRunning(D,{warm:J=!0}={}){c=D?"full":J?"warm":"off",w?.send({type:"running",mode:c}),ve()},get running(){return c},setHeavyWorkAllowed(D){h=!!D,w?.send({type:"heavy",on:h})},setSize(D,J,ie=i.pixelRatio){i={width:D,height:J,pixelRatio:ie},q.aspect=D/J,q.updateProjectionMatrix(),w?.send({type:"size",...i})},setSceneTime(D){ue("minutesBeforeSunset",(Yl-D)/6e4);let J=performance.now();J-ce>200&&(ce=J,Xe(["minutesBeforeSunset"]))},getSceneTime:E,setFollowTide(D){K.on=!!D,K.walked=!1},get followingTide(){return K.on&&!K.walked},setTime(D){u.t=D,u.at=kh(),w?.send({type:"time",t:D})},getTime(){return u.paused||c!=="full"?u.t:u.t+Math.min(.25,(kh()-u.at)/1e3)},get exposure(){return u.exposure},setExposure(D){u.exposure=D,w?.send({type:"set",key:"exposure",value:D})},controls:N,audio:Z,dispose(){p||(p=!0,ve(),w?.send({type:"dispose"}),setTimeout(()=>w?.close(),100),Q.dispose(),Z.stop(),A(new Error("disposed")))}};if(_(!0),t.mode?t.mode==="worker":H1())try{U(),X()}catch(D){V(D.message)}else P().then(X).catch(D=>A(D));return be}var Mh,Ch,F1,kh,Lh,Yl,D1,dS,fS,Kn,P1=he(()=>{Lt();Js();S0();Rt();ti();xr();ui();os();fr();hf();sc();Mh={min:1,max:4.6,step:.05},Ch={min:0,max:15,step:.1},F1=180/Math.PI,kh=()=>performance.timeOrigin+performance.now(),Lh=t=>Array.isArray(t)?new ws.Vector3().fromArray(t):new ws.Vector3(t.x,t.y,t.z),Yl=ka.getTime()+35*6e4,D1=["AgX","ACES","Neutral"],dS=new Intl.DateTimeFormat("en-US",{timeZone:"America/Los_Angeles",hour:"numeric",minute:"2-digit"});fS=(()=>{let t=0,e=-90;for(let a=0;a<=600;a+=1){let o=Fh(a).elevation;o>e&&(e=o,t=a)}return t})(),Kn={min:-1080,max:fS,step:1}});var $o=t=>t<0?0:t>1?1:t,qa=(t,e,a)=>t+(e-t)*a,Yr=t=>(t=$o(t),t*t*(3-2*t)),Qr=t=>(t=$o(t),t*t*t*(t*(t*6-15)+10)),$h=t=>.5-.5*Math.cos(Math.PI*$o(t));function jh(){let t=new Set,e=0,a=performance.now(),o=null,s=null,r=[],n="boot";function i(l){let c=l-a;a=l,r.push([Math.round(c*10)/10,n,Math.round(l)]),r.length>2e4&&r.splice(0,5e3),o||(e+=Math.min(.1,c/1e3));for(let h of[...t])h(e);requestAnimationFrame(i)}return requestAnimationFrame(i),{get t(){return e},get held(){return!!o},frames:r,setLabel(l){n=l},onTick(l){return t.add(l),()=>t.delete(l)},holdAt(l,c){return new Promise(h=>{s={stage:l,k:c,resolve:h}})},release(){o=null},checkHold(l,c){if(s&&s.stage===l&&c>=s.k){let h=s;return s=null,o=h,h.resolve({stage:l,k:h.k}),h.k}return c},anim(l,c,h){return new Promise(u=>{let d=e,f=-1,p=this.onTick(m=>{if(o){f>=0&&h(f);return}let v=c>0?$o((m-d)/c):1;v=this.checkHold(l,v),f=v,h(v),v>=1&&!o&&(p(),u())})})},wait(l){return this.anim("wait",l,()=>{})}}}var Qs=Math.PI/180;function Kh(t,e,a,o,s,r=s){let n=qa(e.x,0,t),i=qa(e.y,0,t),l=qa(e.x+e.width,a,t),c=qa(e.y+e.height,o,t),h=l-n,u=c-i,d=(n+l)/2,f=(i+c)/2,p=qa(s,r,t),m=2*Math.atan(Math.tan(p*Qs/2)*o/u)/Qs;return{clip:{top:i,right:a-l,bottom:o-c,left:n},width:h,height:u,tx:d-a/2,ty:f-o/2,centre:{x:d,y:f},fov:m}}function Zr(t,e){let a=t*Qs,o=e*Qs;return[Math.cos(o)*Math.sin(a),Math.sin(o),-Math.cos(o)*Math.cos(a)]}function Qn(t){let e=Math.hypot(t[0],t[1],t[2])||1;return{yaw:(Math.atan2(t[0],-t[2])/Qs%360+360)%360,pitch:Math.asin(t[1]/e)/Qs}}function Xh({position:t,target:e,fov:a}){let o=[e[0]-t[0],e[1]-t[1],e[2]-t[2]];return{position:[...t],...Qn(o),fov:a}}function r0(t,e,a){let o=((e.yaw-t.yaw)%360+540)%360-180;return{position:t.position.map((s,r)=>qa(s,e.position[r],a)),yaw:t.yaw+o*a,pitch:qa(t.pitch,e.pitch,a),fov:qa(t.fov,e.fov,a)}}function Zs(t,e=100){let a=Zr(t.yaw,t.pitch);return{position:t.position,target:t.position.map((o,s)=>o+a[s]*e),fov:t.fov}}var Y1=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],Jr=3,en=4*Jr,Q1=(()=>{let t=document.createElement("canvas");t.width=t.height=en;let e=t.getContext("2d"),a=[];for(let o=0;o<=16;o++){e.clearRect(0,0,en,en),e.fillStyle="#000";for(let s=0;s<16;s++)Y1[s]>=o&&e.fillRect((s&3)*Jr,(s>>2)*Jr,Jr,Jr);a.push(`url(${t.toDataURL()})`)}return a})();function n0(t,e){let a=t.filter(Boolean).map(s=>{let r=s.getBoundingClientRect(),n=Math.max(r.left-e.x,0,e.x-r.right),i=Math.max(r.top-e.y,0,e.y-r.bottom);s.style.removeProperty("filter");let l=getComputedStyle(s).filter;return{el:s,dist:Math.hypot(n,i),shown:-1,baseFilter:l&&l!=="none"?l+" ":""}}),o=Math.max(1,...a.map(s=>s.dist));for(let s of a)s.delay=.4*s.dist/o;return{set(s){for(let r of a){let n=Yr($o((s-r.delay)/.6)),i=Math.round(n*16),l=n<=0?-2:i*1e3+Math.round(n*100);if(l===r.shown)continue;r.shown=l;let c=r.el.style;if(n<=0){c.removeProperty("mask-image"),c.removeProperty("-webkit-mask-image"),c.removeProperty("filter"),c.removeProperty("visibility"),c.removeProperty("mask-size"),c.removeProperty("-webkit-mask-size"),c.removeProperty("mask-repeat"),c.removeProperty("-webkit-mask-repeat");continue}if(i>=16){c.visibility="hidden";continue}c.removeProperty("visibility"),c.maskImage=c.webkitMaskImage=Q1[i],c.maskSize=c.webkitMaskSize=`${en}px ${en}px`,c.maskRepeat=c.webkitMaskRepeat="repeat",c.filter=`${r.baseFilter}blur(${(n*3).toFixed(2)}px)`}}}}Js();Lt();Lt();var tu=ka,Ts=6e4,og=1440*Ts,h0=-480*Ts,au=30,sg=60,Rs=t=>((t+h0)/Ts%1440+1440)%1440;function ou(){if(tu)return tu.getTime();let t=new Date(Date.now()+h0);return Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate(),16,21)-h0}function su({now:t=null}={}){let e=Date.now(),a=null;if(t&&/^\d{1,2}:\d{2}$/.test(t)){let[u,d]=t.split(":").map(Number);a=u*60+d}let o=()=>{if(a!=null)return(a+(Date.now()-e)/Ts)%1440;let u=new Date;return u.getHours()*60+u.getMinutes()+u.getSeconds()/60+u.getMilliseconds()/Ts},s="fixed",r=ou(),n=0,i=null,l=(u,d)=>u+((d-Rs(u))%1440+1440)%1440*Ts,c=(u,d)=>{let f=((d-Rs(u))%1440+1440)%1440;return f>720&&(f-=1440),u+f*Ts},h=u=>{s="running",r=u,n=u-Date.now(),i=null};return{tick(){if(s==="lapse"){let u=Math.min(1,(performance.now()-i.t0)/(i.seconds*1e3)),d=i.to+(Date.now()-i.wall0);r=i.from+(d-i.from)*$h(u),u>=1&&h(d)}else s==="running"&&(r=Date.now()+n);return r},get ms(){return r},get mode(){return s},get live(){if(s!=="running")return!1;let u=Math.abs(Rs(r)-o());return Math.min(u,1440-u)<.5},visitorMinute:o,reset(){s="fixed",r=ou(),i=null},startLapse(){let u=r,d=l(u,o()),f=(d-u)/og;if(f*1440<1)return h(d),0;let p=au+(sg-au)*f;return s="lapse",i={from:u,to:d,seconds:p,t0:performance.now(),wall0:Date.now()},p},jumpTo(u){h(c(r,u))},now(){h(c(r,o()))}}}var nu=t=>Ro(new Date(t),ra.lat,ra.lon).elevation;function rg(t){let e=t-Rs(t)*6e4,a=s=>nu(e+s*6e4)>0,o=(s,r)=>{for(let n=0;n<20;n++){let i=.5*(s+r);a(i)===a(s)?s=i:r=i}return .5*(s+r)};return{rise:o(0,720),set:o(720,1439)}}var u0={"West, into the sun":"WEST","North along the crescent":"NORTH","South to the headland":"SOUTH","Behind: hills and rays":"BEHIND","Overhead rays":"RAYS","At the waterline":"SHORE"},d0=["Neutral","AgX","ACES"],ng=t=>{let e=Math.floor(t/60)%24,a=Math.floor(t%60);return{h12:(e+11)%12+1,mm:String(a).padStart(2,"0"),ampm:e<12?"AM":"PM"}},ig=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`;function pa(t,e={},a=""){let o=document.createElement(t);for(let[s,r]of Object.entries(e))o.setAttribute(s,r);return a&&(o.innerHTML=a),o}var ru=(t,e={},a="k")=>pa("button",{type:"button",class:a,...e},`<span class="k-top">${t}</span>`);function iu({settings:t,presets:e=Object.keys(u0),sound:a,clock:o,onOpenChange:s}){let r=pa("aside",{class:"drawer",id:"ch3-drawer","aria-label":"Scene controls","aria-hidden":"true"});r.inert=!0;let n=pa("div",{class:"plate"});n.innerHTML=`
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
    <button type="button" class="k k-now" aria-label="Back to your time of day, in real time" aria-pressed="false"><span class="k-top">NOW</span></button>`;let i=n.querySelector(".dial"),l=n.querySelector(".dial-sun"),c=n.querySelector(".dial-hand"),h=n.querySelector(".dial-night"),u=n.querySelector(".dial-horizon"),d=n.querySelector(".dial-ticks"),f=n.querySelector(".k-now"),p=n.querySelector(".t-num"),m=n.querySelector(".t-ampm"),v=n.querySelector(".plate-sub"),x=100,g=100,w=82,y=N=>(N-720)/1440*2*Math.PI,b=(N,Y=w)=>[x+Y*Math.sin(y(N)),g-Y*Math.cos(y(N))];for(let N=0;N<24;N++){let Y=N%6===0,[ne,me]=b(N*60,w-(Y?9:5)),[xe,fe]=b(N*60,w+1);if(d.insertAdjacentHTML("beforeend",`<line class="${Y?"major":""}" x1="${ne.toFixed(1)}" y1="${me.toFixed(1)}" x2="${xe.toFixed(1)}" y2="${fe.toFixed(1)}"/>`),Y){let[Z,ae]=b(N*60,w-20);d.insertAdjacentHTML("beforeend",`<text x="${Z.toFixed(1)}" y="${(ae+3.5).toFixed(1)}">${(N+11)%12+1}</text>`)}}let S=null;function M(N){let Y=Math.floor((N-288e5)/864e5);if(Y===S)return;S=Y;let{rise:ne,set:me}=rg(N),[xe,fe]=b(me),[Z,ae]=b(ne),ue=(ne+1440-me)%1440>720?1:0;h.setAttribute("d",`M ${xe.toFixed(2)} ${fe.toFixed(2)} A ${w} ${w} 0 ${ue} 1 ${Z.toFixed(2)} ${ae.toFixed(2)} Z`),u.setAttribute("x1",xe.toFixed(2)),u.setAttribute("y1",fe.toFixed(2)),u.setAttribute("x2",Z.toFixed(2)),u.setAttribute("y2",ae.toFixed(2))}function A(){let N=o.ms,Y=Rs(N);M(N);let[ne,me]=b(Y);l.setAttribute("transform",`translate(${ne.toFixed(2)} ${me.toFixed(2)})`);let[xe,fe]=b(Y,w-14);c.setAttribute("x2",xe.toFixed(2)),c.setAttribute("y2",fe.toFixed(2));let Z=nu(N);l.classList.toggle("below",Z<0);let ae=ng(Y);p.textContent=`${ae.h12}:${ae.mm}`,m.textContent=ae.ampm;let ue;if(o.mode==="lapse")ue="TIME-LAPSE";else if(o.live)ue="LIVE";else if(o.mode==="fixed")ue="AS IT WAS";else{let Le=Y-o.visitorMinute();Le=(Le%1440+1440)%1440,Le>720&&(Le-=1440),ue=`${Le>=0?"+":"\u2212"}${ig(Math.abs(Le))}`}v.textContent=`SUN ${Z.toFixed(1)}\xB0 \xB7 ${ue}`,f.setAttribute("aria-pressed",String(o.live)),i.setAttribute("aria-valuenow",String(Math.floor(Y))),i.setAttribute("aria-valuetext",`${ae.h12}:${ae.mm} ${ae.ampm}, sun ${Z.toFixed(0)} degrees ${Z>=0?"up":"below the horizon"}${o.live?", your time":""}`)}let T=N=>{o.jumpTo((N%1440+1440)%1440),A()},C=N=>{let Y=i.getBoundingClientRect(),ne=(N.clientX-Y.left)/Y.width*200-x,me=g-(N.clientY-Y.top)/Y.height*200;return 720+Math.atan2(ne,me)/(2*Math.PI)*1440};i.addEventListener("pointerdown",N=>{i.setPointerCapture(N.pointerId),i.classList.add("drag"),T(C(N))}),i.addEventListener("pointermove",N=>{i.hasPointerCapture(N.pointerId)&&T(C(N))}),i.addEventListener("pointerup",()=>i.classList.remove("drag")),i.addEventListener("keydown",N=>{let Y={ArrowRight:15,ArrowUp:15,ArrowLeft:-15,ArrowDown:-15,PageUp:60,PageDown:-60}[N.key];Y?(T(Rs(o.ms)+Y),N.preventDefault()):N.key==="Home"&&(o.now(),A(),N.preventDefault())}),f.addEventListener("click",()=>{o.now(),A()});let B=pa("div",{class:"panel views",role:"group","aria-label":"View"});B.append(pa("div",{class:"panel-label","aria-hidden":"true"},"VIEW"));let H=pa("div",{class:"view-grid"});B.append(H);let $=new Map;for(let N of e.filter(Y=>u0[Y])){let Y=ru(u0[N]||N.toUpperCase(),{"aria-label":N,"aria-pressed":"false",title:N});Y.addEventListener("click",()=>t.set({preset:N})),$.set(N,Y),H.append(Y)}let U=pa("div",{class:"panel slots"}),P=pa("div",{class:"panel sea",role:"group","aria-label":"Sea state"});P.append(pa("div",{class:"panel-label","aria-hidden":"true"},"SEA STATE"));let X=pa("div",{class:"sea-slots"});P.append(X);let V=(N,Y,ne,me,xe,fe,Z=U)=>{let ae=`slot-${N}`,ue=pa("div",{class:"slot"});ue.innerHTML=`<label for="${ae}">${Y}</label><input id="${ae}" type="range" min="${ne}" max="${me}" step="${xe}"><output for="${ae}"></output>`;let Le=ue.querySelector("input"),ce=ue.querySelector("output");return Le.addEventListener("input",()=>{ce.textContent=fe(Number(Le.value)),t.set({[N]:Number(Le.value)})}),Z.append(ue),{set(ge){Le.value=String(ge),ce.textContent=fe(ge)}}},q={exposureComp:V("exposureComp","EXPOSURE",-3,3,.1,N=>`${N>0?"+":N<0?"\u2212":""}${Math.abs(N).toFixed(1)} EV`),bloom:V("bloom","BLOOM",0,1.5,.01,N=>N.toFixed(2)),volume:V("volume","VOLUME",0,1,.01,N=>`${Math.round(N*100)}`),swellHeight:V("swellHeight","SWELL",1,4.6,.01,N=>`${N.toFixed(2)} M`,X),windSpeed:V("windSpeed","WIND",0,15,.1,N=>`${N.toFixed(0)} M/S`,X)},j=ru("HEAD MOTION",{class:"k k-head","aria-label":"Head motion while walking","aria-pressed":"false"});j.addEventListener("click",()=>t.set({headMotion:!t.get().headMotion})),t.get().headMotion!=null&&U.append(j);let Q=pa("div",{class:"console-col",role:"group","aria-label":"Switches"}),se=(N,Y,ne,me,xe)=>{let fe=pa("button",{type:"button",class:`ck ${N}`,"aria-label":me},`<span class="k-top"><b>${Y}</b><small></small></span>`);return fe.querySelector("small").textContent=ne,fe.addEventListener("click",xe),Q.append(fe),{b:fe,sub:Z=>{fe.querySelector("small").textContent=Z}}},W=se("ck-reset","PAUSE","RUNNING","Pause the waves",()=>t.set({paused:!t.get().paused})),F=se("ck-option","OPTION","NEUTRAL","Tone curve",()=>{let N=t.get().toneCurve;t.set({toneCurve:d0[(d0.indexOf(N)+1)%d0.length]})}),L=se("ck-select","SELECT","EYE ON","Eye adaptation",()=>t.set({eyeAdaptation:!t.get().eyeAdaptation})),G=se("ck-start","START","SOUND OFF","Sound",()=>a.set(!a.get())),R=pa("div",{class:"lower"});R.append(U,Q);let z=pa("div",{class:"case"});z.append(n,B,R,P),r.append(z),document.body.append(r),r.addEventListener("keydown",N=>{N.stopPropagation(),N.key==="Escape"&&ee.close()}),r.addEventListener("keyup",N=>N.stopPropagation());function _(N){if(N){for(let Y of Object.keys(q))N[Y]!=null&&document.activeElement?.id!==`slot-${Y}`&&q[Y].set(N[Y]);for(let[Y,ne]of $)ne.setAttribute("aria-pressed",String(N.preset===Y));W.b.setAttribute("aria-pressed",String(!!N.paused)),W.sub(N.paused?"PAUSED":"RUNNING"),F.sub(String(N.toneCurve||"Neutral").toUpperCase()),L.b.setAttribute("aria-pressed",String(!!N.eyeAdaptation)),L.sub(N.eyeAdaptation?"EYE ON":"EYE OFF"),j.setAttribute("aria-pressed",String(!!N.headMotion))}}function E(){let N=a.get();G.b.setAttribute("aria-pressed",String(N)),G.sub(N?"SOUND ON":"SOUND OFF")}t.onChange?.(_),A();let k=0,O=()=>{A(),k=requestAnimationFrame(O)},K=!1,ee={get isOpen(){return K},setOpen(N){K=N,r.classList.toggle("open",N),r.inert=!N,r.setAttribute("aria-hidden",String(!N)),N?(_(t.get()),E(),k||O()):k&&(cancelAnimationFrame(k),k=0),s?.(N)},close(){ee.setOpen(!1)},syncSound:E,root:r};return ee}function lu({settings:t,presets:e,sound:a,clock:o,onReturn:s}){let r=document.createElement("div");r.className="ch3",r.innerHTML=`
    <button type="button" class="k ch3-reveal" aria-expanded="false" aria-controls="ch3-drawer" title="Scene controls"><span class="k-top">CONTROLS</span></button>
    <p class="ch3-hint" aria-hidden="true">Click the view to look around \xB7 WASD to walk \xB7 C to crouch \xB7 Esc frees the mouse</p>
    <button type="button" class="k ch3-space" aria-label="Return to chapter one, as it ran"><span class="k-top">AS IT RAN</span></button>`,document.body.appendChild(r);let n=r.querySelector(".ch3-reveal"),i=r.querySelector(".ch3-space"),l=r.querySelector(".ch3-hint"),c=null,h=iu({settings:t,presets:e,sound:a,clock:o,onOpenChange:u=>{n.setAttribute("aria-expanded",String(u)),n.classList.toggle("latched",u),u&&l.classList.remove("on")}});return n.addEventListener("click",u=>{u.stopPropagation(),h.setOpen(!h.isOpen)}),i.addEventListener("click",u=>{u.stopPropagation(),!i.disabled&&(i.disabled=!0,s())}),{show(){r.classList.add("on"),i.disabled=!1,l.classList.add("on"),clearTimeout(c),c=setTimeout(()=>l.classList.remove("on"),7e3)},hide(){r.classList.remove("on"),l.classList.remove("on"),h.close()},dismissHint(){l.classList.remove("on")},syncSound(){h.syncSound()},drawer:h,elements:{root:r,reveal:n,space:i,hint:l}}}var cu=[[50,57,61,64,66],[47,54,57,62,64],[43,50,54,59,61],[45,52,59,62,66],[50,57,62,64,69],[40,47,54,57,62],[43,50,57,59,66],[45,52,57,61,64]],f0=10,lg=4.5,cg=7,hg=t=>440*Math.pow(2,(t-69)/12);function ug(t,e,a){let o=Math.round(t.sampleRate*e),s=t.createBuffer(2,o,t.sampleRate);for(let r=0;r<2;r++){let n=s.getChannelData(r),i=0;for(let l=0;l<o;l++){let c=l/o,h=.25+.7*c;i=i*h+(Math.random()*2-1)*(1-h),n[l]=i*Math.pow(1-c,a)*2.2}}return s}function hu(t,e=t.destination){let a=t.createGain();a.gain.value=0,a.connect(e);let o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=900,o.Q.value=.9;let s=t.createOscillator(),r=t.createOscillator(),n=t.createGain(),i=t.createGain();s.frequency.value=.031,r.frequency.value=.0127,n.gain.value=420,i.gain.value=260,s.connect(n).connect(o.frequency),r.connect(i).connect(o.frequency),s.start(),r.start();let l=t.createWaveShaper(),c=new Float32Array(1024);for(let B=0;B<1024;B++){let H=B/511.5-1;c[B]=Math.tanh(1.6*H)/Math.tanh(1.6)}l.curve=c;let h=t.createGain();h.gain.value=.5,h.connect(l).connect(o);let u=t.createGain();u.gain.value=.55;let d=t.createConvolver();d.buffer=ug(t,7,2.6);let f=t.createGain();f.gain.value=.75;let p=t.createDelay(2),m=t.createDelay(2);p.delayTime.value=.62,m.delayTime.value=.93;let v=t.createGain();v.gain.value=.42;let x=t.createBiquadFilter();x.type="lowpass",x.frequency.value=1800;let g=t.createChannelMerger(2),w=t.createGain();w.gain.value=.22,o.connect(u).connect(a),o.connect(d).connect(f).connect(a),o.connect(w).connect(p),p.connect(m).connect(x).connect(v).connect(p),p.connect(g,0,0),m.connect(g,0,1),g.connect(a);let y=[],b=null,S=0,M=!1,A=0;function T(B,H){let $=H+f0+cg;for(let U=0;U<B.length;U++){let P=hg(B[U]),X=t.createGain(),V=t.createStereoPanner();V.pan.value=(U/(B.length-1)-.5)*1.1;let q=.1*(1-U*.09);X.gain.setValueAtTime(0,H),X.gain.linearRampToValueAtTime(q,H+lg),X.gain.setValueAtTime(q,H+f0),X.gain.linearRampToValueAtTime(0,$),X.connect(V).connect(h);let j=t.createOscillator(),Q=t.createGain();j.frequency.value=.15+Math.random()*.2,Q.gain.value=3+Math.random()*3,j.connect(Q);let se=[["sawtooth",P,-9,.5],["sawtooth",P,8,.5],["triangle",P/2,0,.9]],W=[j];for(let[L,G,R,z]of se){let _=t.createOscillator();_.type=L,_.frequency.value=G,_.detune.value=R+(Math.random()-.5)*4,Q.connect(_.detune);let E=t.createGain();E.gain.value=z,_.connect(E).connect(X),W.push(_)}for(let L of W)L.start(H),L.stop($+.1);let F={oscs:W,g:X};y.push(F),W[1].onended=()=>{X.disconnect();let L=y.indexOf(F);L>=0&&y.splice(L,1)}}}function C(){M&&(T(cu[S%cu.length],t.currentTime+.05),S++,b=setTimeout(C,f0*1e3))}return{output:a,get playing(){return M},start(B=.9,H=6){let $=t.currentTime;a.gain.cancelScheduledValues($),a.gain.setValueAtTime(a.gain.value,$),a.gain.linearRampToValueAtTime(B,$+H),A++,M||(M=!0,C())},stop(B=6){let H=t.currentTime;a.gain.cancelScheduledValues(H),a.gain.setValueAtTime(a.gain.value,H),a.gain.linearRampToValueAtTime(0,H+B),M=!1,clearTimeout(b);let $=++A;setTimeout(()=>{if($===A)for(let U of[...y])for(let P of U.oscs)try{P.stop()}catch{}},B*1e3+100)}}}var p0=Math.PI/180,dg=Zr(240,5);function uu(t,e,a,o,s=0){let r=o.position,n=[o.target[0]-r[0],o.target[1]-r[1],o.target[2]-r[2]],i=Math.hypot(...n);n.forEach((w,y)=>{n[y]=w/i});let l=[-n[2],0,n[0]],c=Math.hypot(...l);l.forEach((w,y)=>{l[y]=w/c});let h=[l[1]*n[2]-l[2]*n[1],l[2]*n[0]-l[0]*n[2],l[0]*n[1]-l[1]*n[0]],u=Math.tan(o.fov*p0/2),d=e/a,f=w=>{let y=w[0]*n[0]+w[1]*n[1]+w[2]*n[2];if(y<=0)return null;let b=(w[0]*l[0]+w[1]*l[1]+w[2]*l[2])/y,S=(w[0]*h[0]+w[1]*h[1]+w[2]*h[2])/y;return[e/2+b/(u*d)*e/2,a/2-S/u*a/2]},{pitch:p}=Qn(n),m=a/2+Math.tan(p*p0)/u*a/2,v=t.createLinearGradient(0,0,0,Math.max(1,m));v.addColorStop(0,s?"#1b2a55":"#2c4f86"),v.addColorStop(1,"#f0b679"),t.fillStyle=v,t.fillRect(0,0,e,a);let x=t.createLinearGradient(0,m,0,a);x.addColorStop(0,"#9a7a5c"),x.addColorStop(.5,"#25384d"),x.addColorStop(1,"#c9a77a"),t.fillStyle=x,t.fillRect(0,m,e,a-m);let g=f(dg);if(g){let w=Math.max(3,.5*p0/u*a/2*2),y=t.createRadialGradient(g[0],g[1],0,g[0],g[1],w*12);y.addColorStop(0,"#fff6dc"),y.addColorStop(.08,"#ffd89a"),y.addColorStop(1,"#ffd89a00"),t.fillStyle=y,t.fillRect(g[0]-w*12,g[1]-w*12,w*24,w*24)}t.fillStyle="#2a1d10";for(let w=-40;w<=60;w+=10)for(let y=-60;y<=60;y+=10){let b=f([w-r[0],0-r[1],y-r[2]]),S=f([w-r[0],2-r[1],y-r[2]]);b&&S&&w>5&&t.fillRect(b[0]-1.5,S[1],3,b[1]-S[1])}}function du({container:t,speed:e=1}){t.innerHTML=`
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
    </div>`;let a=t.querySelector(".mi-gl"),o=t.querySelector(".mi-tube"),s=a.getContext("2d"),r=[],n=[],i="ran",l="ran",c=0,h=!0,u=0,d=performance.now(),f=g=>{if(g!==l){l=g;for(let w of n)w(g)}},p=t.querySelectorAll(".mi-seg button"),m=g=>{i=g,p.forEach(w=>w.setAttribute("aria-pressed",String(w.dataset.v===g)))};p.forEach(g=>g.addEventListener("click",()=>{if(g.dataset.v!==i){m(g.dataset.v);for(let w of r)w(i)}}));let v=()=>{let g=238+3*Math.sin(u*.023),w=2,y=[12,3.4,4],b=Zr(g,w);return{position:y,target:y.map((S,M)=>S+b[M]*100),fov:50}};function x(g){let w=Math.min(.1,(g-d)/1e3)*e;d=g,h&&(u+=w,i==="imagined"?c=Math.min(2,c+w/8):c=Math.max(0,c-w/3),f(i==="imagined"?c<1?"morphing":c<2?"frameFading":"settled":c>0?"morphing":"ran"),document.documentElement.classList.toggle("mock-dream",c>1),c>0?(uu(s,a.width,a.height,v(),1),s.fillStyle=`rgba(0,0,0,${(1-Math.min(1,c)).toFixed(3)})`,s.fillRect(0,0,a.width,a.height)):(s.fillStyle="#000",s.fillRect(0,0,a.width,a.height),s.fillStyle="#d9a23d",s.font="28px monospace",s.fillText("READY",40,60),s.fillText("   the ocean",40,380))),requestAnimationFrame(x)}return requestAnimationFrame(x),{get view(){return i},setView(g){g!==i&&m(g)},onViewChange(g){r.push(g)},onPhase(g){n.push(g)},monitorRect(){let g=o.getBoundingClientRect();return{x:g.left,y:g.top,width:g.width,height:g.height}},glCanvas:a,cameraPose(){let g=v();return{position:g.position,target:g.target,fov:50,aspect:4/3,beach:g}},stop(){h=!1},resume(){h=!0,d=performance.now()},soundGain:null,chromeElements(){return[...t.querySelectorAll(".mi-chrome")]}}}function fu({canvas:t}){let e=t.getContext("2d"),a={position:[26,4.2,0],target:[0,4,-40],fov:55},o=!1,s=1,r=1,n=0,i=[],l=[],c=0,h=new Promise(m=>{let v=()=>{c=Math.min(1,c+.25);for(let x of l)x(c,"mock");c>=1?m():setTimeout(v,500)};setTimeout(v,500)}),u=()=>{uu(e,s,r,a),n++;let m=i;i=[],m.forEach(v=>v())};(function m(){o&&u(),requestAnimationFrame(m)})();let d=!1,f=[],p={minutesBeforeSunset:35,exposureComp:0,eyeAdaptation:!0,toneCurve:"Neutral",bloom:.35,volume:.8,paused:!1,fly:!1,headMotion:!0,preset:"West, into the sun"};return{ready:h,onProgress(m){l.push(m)},setCamera({position:m,yaw:v,pitch:x,fov:g}){let w=Zr(v,x);a={position:m,target:m.map((y,b)=>y+w[b]*100),fov:g}},setCameraLookAt(m){a={...m}},setSceneTime(m){p.minutesBeforeSunset=(Date.UTC(2026,11,22,0,56)-m)/6e4},setFollowTide(){},async getCamera(){return{position:a.position,...Qn(a.target.map((m,v)=>m-a.position[v])),fov:a.fov}},setRunning(m){o=m},setSize(m,v,x=1){s=t.width=Math.round(m*x),r=t.height=Math.round(v*x)},setTime(){},getTime(){return 0},whenRendered(){return new Promise(m=>i.push(m))},controls:{enable(){d=!0},disable(){d=!1},get enabled(){return d}},audio:{async start(){},setVolume(){}},presets:["West, into the sun","North along the crescent","South to the headland","Behind: hills and rays","Overhead rays","At the waterline","Aerial: the wave field"],settings:{get(){return{...p}},set(m){Object.assign(p,m);for(let v of f)v({...p})},onChange(m){f.push(m)}},dispose(){}}}S0();Rt();var Xr=new URLSearchParams(location.search),O1=(t,e)=>Xr.has(t)&&Xr.get(t)!==""?Number(Xr.get(t)):e,G1=Math.max(.01,O1("speed",1)),B1=Xr.get("mock")||"",mS=Xr.get("now"),I1=Xr.get("quality")||"high",N1=Math.min(devicePixelRatio||1,O1("dpr",I1==="low"?1:1.5)),da={rescale:1.6,wait:60/G1,full:.8,warm:.5,crossfade:2.5,open:4.5,ease:7,easeBack:4.5,close:4,fadeOut:2,unwind:1.5},Ql={base:2/3,hold:.97},Zl={wait:"Going down to the water",full:"As it is",unwind:"Fading",back:"As imagined now"},Ys=tr["West, into the sun"],W1=document.getElementById("intro"),mo=document.getElementById("beach-layer"),Jl=document.getElementById("wait");async function vS(){if(!/intro|all/.test(B1))try{return(await Promise.resolve().then(()=>(ad(),td))).createIntro}catch(t){console.warn("intro: using the mock",t)}return du}async function gS(){if(!/beach|all/.test(B1))try{return(await Promise.resolve().then(()=>(P1(),z1))).createBeachHost}catch(t){console.warn("beach host: using the mock",t)}return fu}var $t=jh(),Yt="boot",U1=[],V1=null;function Kr(t){Yt=t,V1?.(t),$t.setLabel(t),document.documentElement.dataset.chapter=t;for(let e of U1.splice(0))e(t)}var xS=t=>new Promise(e=>{let a=()=>Yt===t?e():U1.push(a);a()});async function wS(){let[t,e]=await Promise.all([vS(),gS()]),a=t({container:W1,morphSpeed:G1,externalSound:!0}),o=e({canvas:document.getElementById("beach"),quality:I1,pixelRatio:N1}),s=()=>o.canvas||document.getElementById("beach");V1=F=>o.setHeavyWorkAllowed?.(F==="ran"||F==="settled"),Kr("ran");let r=!1,n=0,i=()=>o.setSize(innerWidth,innerHeight,N1);addEventListener("resize",i),i(),o.setRunning(!1),o.onProgress?.(F=>{n=typeof F=="number"?F:F.fraction,Jl.style.setProperty("--p",String(n))});let l=[];o.onFrame?.(F=>{l.push([F.at,F.ms,Yt]),l.length>2e4&&l.splice(0,5e3)}),o.ready.then(()=>{r=!0,Jl.classList.remove("on")},F=>{console.error("beach failed to build",F),window.__error=String(F)});let c=()=>o.whenRendered?o.whenRendered():o.onFrame?new Promise(F=>{let L=o.onFrame(()=>{L(),F()})}):Promise.resolve(),h=async()=>o.getCamera?o.getCamera():o.getCameraPose?.(),u={ctx:null,master:null,surfBus:null,pads:null,on:!1,surfStarted:!1,surfLevel:0},d=(F,L)=>{u.surfLevel=F,u.surfBus&&f(u.surfBus.gain,F,L)},f=(F,L,G)=>{let R=u.ctx.currentTime;F.cancelScheduledValues(R),F.setValueAtTime(F.value,R),F.linearRampToValueAtTime(L,R+Math.max(.01,G))},p=(F,L)=>{a.setSoundGain&&a.setSoundGain(F,L)},m=()=>{if(u.ctx)return u.ctx.state!=="running"&&u.ctx.resume().catch(()=>{}),!0;try{let F=new AudioContext({latencyHint:"playback"});return u.ctx=F,u.master=F.createGain(),u.master.gain.value=0,u.master.connect(F.destination),u.surfBus=F.createGain(),u.surfBus.gain.value=0,u.surfBus.connect(u.master),u.pads=hu(F,u.master),a.attachAudio?.(F,u.master),!0}catch(F){return console.warn("audio",F),!1}},v=async()=>{if(!(u.surfStarted||!r)){u.surfStarted=!0;try{await o.audio.start(u.ctx,u.surfBus)}catch(F){u.surfStarted=!1,console.warn("surf audio",F)}}};function x(){if(!u.ctx)return;let F=a.view==="imagined";switch(Yt){case"ran":case"morphing":case"settled":F?(p(0,6),u.on&&u.pads.start(.9,8)):(p(1,3),u.pads.stop(4)),d(0,2);break;case"handoff":p(0,3),u.pads.stop(25),u.surfLevel=1,u.on&&(v(),d(1,12));break;case"beach":u.surfLevel=1,u.on&&(v(),d(1,4));break;case"returning":u.pads.stop(2),d(0,5),p(1,8);break}}function g(F){F&&!m()||(u.on=F,u.ctx&&f(u.master.gain,F?1:0,.35),!F&&u.pads&&u.pads.stop(.4),a.setSoundKeyState?.(F),j.syncSound(),F&&x())}a.onSoundKey?.(()=>g(!u.on)),a.onViewChange(()=>{(Yt==="ran"||Yt==="morphing"||Yt==="settled")&&x()}),a.onPhase(F=>{if(Yt==="handoff"||Yt==="beach"||Yt==="returning"){Yt==="returning"&&F==="ran"&&se?.();return}let L=F==="settled"?"settled":F==="ran"?"ran":"morphing";L!==Yt&&(Kr(L),L==="settled"&&b())});let w=a.meter,y=null;function b(){if(y||!w){w||$t.wait(da.full).then(()=>{Yt==="settled"&&a.view==="imagined"&&X()});return}w.setLabel(Zl.wait),w.extend({ratio:Ql.base,duration:da.rescale});let F=$t.t,L=0,G=-1,R=F,z=!1;r||Jl.classList.add("on"),y=$t.onTick(_=>{let E=_-R;if(R=_,Yt!=="settled"||a.view!=="imagined"){S();return}let k=_-F-da.rescale;if(k<0||z)return;let O=$o(k/da.wait);r||(O=Math.min(O,(Ql.hold-Ql.base)/(1-Ql.base))),L=Math.min(O,L+E*1.5),(L-G>=.002||L>=1)&&(G=L,w.setProgress(L)),L>=1&&(z=!0,w.setLabel(Zl.full),y(),y=null,$t.wait(da.full).then(()=>{Yt==="settled"&&a.view==="imagined"?X():S()}))})}function S(){typeof y=="function"&&y(),y=null,Jl.classList.remove("on"),w?.reset({duration:.6})}let M=null,A=18;function T(F){let L=innerWidth,G=innerHeight,R=a.monitorRect(),z=Kh(F,R,L,G,M.fovMon,M.fovMon),_=z.clip;if(mo.style.clipPath=F>=1?"none":`inset(${_.top}px ${_.right}px ${_.bottom}px ${_.left}px round ${(A*(1-F)).toFixed(1)}px)`,s().style.transform=F>=1?"none":`translate(${z.tx.toFixed(1)}px, ${z.ty.toFixed(1)}px)`,F>=1)mo.style.maskImage=mo.style.webkitMaskImage="none";else{let E=qa(1,1.6,F),k=qa(50,92,F);mo.style.maskImage=mo.style.webkitMaskImage=`radial-gradient(ellipse ${(z.width/2*E).toFixed(1)}px ${(z.height/2*E).toFixed(1)}px at ${z.centre.x.toFixed(1)}px ${z.centre.y.toFixed(1)}px, #000 ${k.toFixed(1)}%, transparent 100%)`}return z}let C=F=>{let L=Fe(F.position[0],F.position[2])+1.2;return F.position[1]<L&&(F.position[1]=L),F},B=()=>({position:[Ys.x,Fe(Ys.x,Ys.z)+$e.eye,Ys.z],yaw:Ys.yaw,pitch:Ys.pitch,fov:Ys.fov}),H=()=>{let F=a.cameraPose(),L=F.beach||F;return Xh({position:L.position,target:L.target,fov:L.fov??F.fov})},$=()=>a.chromeElements().filter(F=>F.dataset?.sgPart!=="background"),U=()=>{let F=a.monitorRect();return{x:F.x+F.width/2,y:F.y+F.height/2}},P=F=>{W1.inert=F};async function X(){Kr("handoff"),P(!0),x();let F=a.monitorRect();(F.y<0||F.y+F.height>innerHeight)&&(a.scrollToTop?.(),await $t.wait(.3));let L=H();M={fovMon:L.fov};let G=T(0);o.setCameraLookAt(Zs({...L,fov:G.fov})),o.setRunning(!0),await Promise.race([Promise.all([c(),$t.wait(da.warm)]),$t.wait(3)]),mo.classList.add("shown"),await $t.anim("crossfade",da.crossfade,_=>{T(0),mo.style.opacity=Yr(_).toFixed(3)}),a.stop();let R=n0($(),U());await $t.anim("open",da.open,_=>{let E=T(Qr(_));o.setCameraLookAt(Zs({...L,fov:E.fov})),R.set(_)});let z=B();await $t.anim("ease",da.ease,_=>{o.setCameraLookAt(Zs(C(r0(L,z,Qr(_)))))}),o.setCamera(z),Q()}let V=su({now:mS}),q=-1/0;$t.onTick(()=>{if(Yt!=="beach"&&Yt!=="returning")return;let F=V.tick(),L=performance.now();(V.mode==="lapse"||L-q>2e3||Math.abs(F-o.getSceneTime?.())>6e4)&&(q=L,o.setSceneTime?.(F))});let j=lu({settings:o.settings,presets:o.presets,sound:{get:()=>u.on,set:F=>g(F)},clock:V,onReturn:()=>W()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement&&j.dismissHint()});function Q(){Kr("beach"),mo.classList.add("live"),o.controls.enable(),o.setFollowTide?.(!0),V.startLapse(),j.show(),x()}let se=null;async function W(){if(Yt!=="beach")return;Kr("returning"),j.hide(),o.controls.disable(),document.pointerLockElement&&document.exitPointerLock(),mo.classList.remove("live"),x();let F=await Promise.resolve(h()).catch(()=>null)||B(),L=H();M={fovMon:L.fov},await $t.anim("easeBack",da.easeBack,z=>{o.setCameraLookAt(Zs(C(r0(F,L,Qr(z)))))});let G=n0($(),U());await $t.anim("close",da.close,z=>{let _=T(Qr(1-z));o.setCameraLookAt(Zs({...L,fov:_.fov})),G.set(1-z)}),a.resume(),await $t.anim("fadeOut",da.fadeOut,z=>{T(0),mo.style.opacity=(1-Yr(z)).toFixed(3)}),G.set(0),mo.classList.remove("shown"),o.setRunning(!1),o.setFollowTide?.(!1),V.reset(),o.setSceneTime?.(V.ms),w?.held&&(w.setLabel(Zl.unwind),w.setProgress(0,da.unwind),await $t.wait(da.unwind),w.setLabel(Zl.back),await w.reset({duration:da.rescale}));let R=new Promise(z=>{se=z});a.setView("ran"),x(),await R,se=null,P(!1),Kr("ran")}window.__chapters={intro:a,beach:o,clock:$t,T:da,sound:u,sceneClock:V,get state(){return Yt},get beachReady(){return r},get progress(){return n},whenState:xS,holdAt:(F,L)=>$t.holdAt(F,L),release:()=>$t.release(),samplerAudit:()=>o.samplerAudit(),beachJank(F=0){let L={},G=null;for(let[_,,E]of l){if(_<F){G=_;continue}G!=null&&(L[E]||=[]).push(_-G),G=_}let R=_=>{let E=[..._].sort((O,K)=>O-K),k=O=>E[Math.min(E.length-1,Math.floor(O*E.length))];return{frames:E.length,median:+k(.5).toFixed(1),p95:+k(.95).toFixed(1),p99:+k(.99).toFixed(1),max:+E[E.length-1].toFixed(1),over33:E.filter(O=>O>33.4).length,over50:E.filter(O=>O>50).length}},z={};for(let _ in L)z[_]=R(L[_]);return z},jank(F=0){let L={},G=$t.frames.slice(F);for(let[_,E]of G)(L[E]||=[]).push(_);let R=_=>{let E=[..._].sort((O,K)=>O-K),k=O=>E[Math.min(E.length-1,Math.floor(O*E.length))];return{frames:E.length,median:k(.5),p95:k(.95),p99:k(.99),max:E[E.length-1],over33:E.filter(O=>O>33.4).length,over50:E.filter(O=>O>50).length}},z={};for(let _ in L)z[_]=R(L[_]);return z.all=R(G.map(_=>_[0])),z.long=G.filter(_=>_[0]>100),z}},window.__ready=!0}wS().catch(t=>{console.error(t),window.__error=String(t&&t.stack||t)});
