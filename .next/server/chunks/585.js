exports.id=585,exports.ids=[585],exports.modules={7617:(e,t,i)=>{Promise.resolve().then(i.bind(i,5467)),Promise.resolve().then(i.bind(i,5765)),Promise.resolve().then(i.bind(i,3057)),Promise.resolve().then(i.bind(i,2787)),Promise.resolve().then(i.t.bind(i,9113,23))},6688:(e,t,i)=>{Promise.resolve().then(i.t.bind(i,5391,23)),Promise.resolve().then(i.t.bind(i,1480,23)),Promise.resolve().then(i.t.bind(i,6087,23)),Promise.resolve().then(i.t.bind(i,1723,23)),Promise.resolve().then(i.t.bind(i,1127,23)),Promise.resolve().then(i.t.bind(i,4663,23))},5467:(e,t,i)=>{"use strict";function n(){return null}i.d(t,{PerformanceMonitor:()=>n}),i(8398)},5765:(e,t,i)=>{"use strict";i.d(t,{default:()=>m});var n=i(8799),o=i(8398),r=i(4864),a=i(8816),s=i(1073),l=i(9710);i(2364);let c=e=>{let t=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);return t?[Number.parseInt(t[1],16)/255,Number.parseInt(t[2],16)/255,Number.parseInt(t[3],16)/255]:[1,.5,.2]},u=`#version 300 es
precision highp float;
in vec2 position;
in vec2 uv;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`,d=`#version 300 es
precision highp float;
uniform vec2 iResolution;
uniform float iTime;
uniform vec3 uCustomColor;
uniform float uUseCustomColor;
uniform float uSpeed;
uniform float uDirection;
uniform float uScale;
uniform float uOpacity;
uniform vec2 uMouse;
uniform float uMouseInteractive;
out vec4 fragColor;

void mainImage(out vec4 o, vec2 C) {
  vec2 center = iResolution.xy * 0.5;
  C = (C - center) / uScale + center;
  
  vec2 mouseOffset = (uMouse - center) * 0.0002;
  C += mouseOffset * length(C - center) * step(0.5, uMouseInteractive);
  
  float i, d, z, T = iTime * uSpeed * uDirection;
  vec3 O, p, S;

  for (vec2 r = iResolution.xy, Q; ++i < 60.; O += o.w/d*o.xyz) {
    p = z*normalize(vec3(C-.5*r,r.y)); 
    p.z -= 4.; 
    S = p;
    d = p.y-T;
    
    p.x += .4*(1.+p.y)*sin(d + p.x*0.1)*cos(.34*d + p.x*0.05); 
    Q = p.xz *= mat2(cos(p.y+vec4(0,11,33,0)-T)); 
    z+= d = abs(sqrt(length(Q*Q)) - .25*(5.+S.y))/3.+8e-4; 
    o = 1.+sin(S.y+p.z*.5+S.z-length(S-p)+vec4(2,1,0,8));
  }
  
  o.xyz = tanh(O/1e4);
}

bool finite1(float x){ return !(isnan(x) || isinf(x)); }
vec3 sanitize(vec3 c){
  return vec3(
    finite1(c.r) ? c.r : 0.0,
    finite1(c.g) ? c.g : 0.0,
    finite1(c.b) ? c.b : 0.0
  );
}

void main() {
  vec4 o = vec4(0.0);
  mainImage(o, gl_FragCoord.xy);
  vec3 rgb = sanitize(o.rgb);
  
  float intensity = (rgb.r + rgb.g + rgb.b) / 3.0;
  vec3 customColor = intensity * uCustomColor;
  vec3 finalColor = mix(rgb, customColor, step(0.5, uUseCustomColor));
  
  float alpha = length(rgb) * uOpacity;
  fragColor = vec4(finalColor, alpha);
}`,m=({color:e="#ffffff",speed:t=1,direction:i="forward",scale:m=1,opacity:g=1,mouseInteractive:f=!0})=>{let v=(0,o.useRef)(null),p=(0,o.useRef)({x:0,y:0});return(0,o.useEffect)(()=>{let n;if(!v.current)return;let o=/iPad|iPhone|iPod/.test(navigator.userAgent),h=window.innerWidth<768,w=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches??!1,x=navigator?.connection?.saveData===!0;if(w||x)return;let y=e?1:0,b=e?c(e):[1,1,1],C="reverse"===i?-1:1,j=new r.T({webgl:2,alpha:!0,antialias:!1,dpr:Math.max(.5,Math.min(window.devicePixelRatio||1,h?1:2)*(o||h?.5:1))}),S=j.gl,z=S.canvas;z.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;",v.current.appendChild(z);let P=new a.C(S),k=new s.$(S,{vertex:u,fragment:d,uniforms:{iTime:{value:0},iResolution:{value:new Float32Array([1,1])},uCustomColor:{value:new Float32Array(b)},uUseCustomColor:{value:y},uSpeed:{value:t*(h?.3:.4)},uDirection:{value:C},uScale:{value:h?1.2*m:m},uOpacity:{value:Math.min(.8,g)},uMouse:{value:new Float32Array([0,0])},uMouseInteractive:{value:o?0:f?1:0}}}),M=new l.K(S,{geometry:P,program:k}),R=e=>{if(o||!f)return;let t=v.current.getBoundingClientRect();p.current.x=e.clientX-t.left,p.current.y=e.clientY-t.top;let i=k.uniforms.uMouse.value;i[0]=p.current.x,i[1]=p.current.y};!o&&f&&v.current.addEventListener("mousemove",R);let O=()=>{clearTimeout(n),n=window.setTimeout(()=>{let e=v.current.getBoundingClientRect(),t=Math.max(1,Math.floor(e.width)),i=Math.max(1,Math.floor(e.height));j.setSize(t,i);let n=k.uniforms.iResolution.value;n[0]=S.drawingBufferWidth,n[1]=S.drawingBufferHeight},50)},E=new ResizeObserver(O);E.observe(v.current),O();let F=0,L=0,T=!0,A=h?50:33,I=performance.now(),D=e=>{if(T){if(e-L>=A){let t=(e-I)*.001;if("pingpong"===i){let e=Math.sin(.5*t)*C;k.uniforms.uDirection.value=e}k.uniforms.iTime.value=t,j.render({scene:M}),L=e}F=requestAnimationFrame(D)}};F=requestAnimationFrame(D);let N=()=>{let e="hidden"===document.visibilityState;e&&T?(T=!1,cancelAnimationFrame(F)):e||T||(T=!0,L=0,F=requestAnimationFrame(D))};return document.addEventListener("visibilitychange",N),()=>{document.removeEventListener("visibilitychange",N),T=!1,cancelAnimationFrame(F),E.disconnect(),clearTimeout(n),!o&&f&&v.current&&v.current.removeEventListener("mousemove",R);try{v.current?.removeChild(z)}catch{}}},[e,t,i,m,g,f]),n.jsx("div",{ref:v,className:"plasma-container relative w-full h-full pointer-events-none"})}},1844:(e,t,i)=>{"use strict";i.r(t),i.d(t,{default:()=>v,metadata:()=>f});var n=i(372),o=i(6883),r=i.n(o);i(4521);var a=i(5968),s=i(9859);(0,s.createProxy)(String.raw`C:\Users\Randika\Documents\nextjs\zeeloop\components\plasma.tsx#Plasma`);let l=(0,s.createProxy)(String.raw`C:\Users\Randika\Documents\nextjs\zeeloop\components\plasma.tsx#default`);var c=i(8621),u=i(4301),d=i(3028);let m=(0,s.createProxy)(String.raw`C:\Users\Randika\Documents\nextjs\zeeloop\components\performance-monitor.tsx#PerformanceMonitor`);(0,s.createProxy)(String.raw`C:\Users\Randika\Documents\nextjs\zeeloop\components\performance-monitor.tsx#reportWebVitals`);var g=i(1499);let f={title:{default:g.cg.tagline,template:`%s | ${g.cg.name}`},description:g.cg.description,keywords:["software development","web development","mobile apps","AI solutions","automation","cloud hosting","digital transformation","enterprise software"],authors:[{name:g.cg.name,url:g.cg.url}],creator:g.cg.name,publisher:g.cg.name,formatDetection:{email:!1,address:!1,telephone:!1},metadataBase:new URL(g.cg.url),alternates:{canonical:"/"},openGraph:{type:"website",locale:"en_US",url:g.cg.url,title:g.cg.tagline,description:g.cg.description,siteName:g.cg.name,images:[{url:"/og-image.jpg",width:1200,height:630,alt:g.cg.tagline}]},twitter:{card:"summary_large_image",title:g.cg.tagline,description:g.cg.description,images:["/og-image.jpg"]},robots:{index:!0,follow:!0,googleBot:{index:!0,follow:!0,"max-video-preview":-1,"max-image-preview":"large","max-snippet":-1}},verification:{google:"your-google-verification-code"}};function v({children:e}){return(0,n.jsxs)("html",{lang:"en",className:r().className,children:[(0,n.jsxs)("head",{children:[n.jsx("meta",{name:"viewport",content:"width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover"}),n.jsx("link",{rel:"preload",href:"/fonts/Inter.woff2",as:"font",type:"font/woff2",crossOrigin:"anonymous",fetchPriority:"high"}),n.jsx(a.default,{id:"dynamic-favicon",strategy:"beforeInteractive",children:`
            function updateFavicon() {
              const darkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
              const faviconHref = darkMode ? '/icons/zeeloop-white.svg' : '/icons/favicon-dark.svg';
              let link = document.querySelector("link[rel~='icon']");
              if (!link) {
                link = document.createElement('link');
                link.rel = 'icon';
                document.getElementsByTagName('head')[0].appendChild(link);
              }
              link.href = faviconHref;
            }
            updateFavicon();
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', updateFavicon);
          `}),n.jsx(a.default,{id:"gtm-script",strategy:"lazyOnload",children:`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-NFLHXXGK');`}),n.jsx(a.default,{src:"https://www.googletagmanager.com/gtag/js?id=G-W6LV22900R",strategy:"lazyOnload"}),n.jsx(a.default,{id:"gtag-init",strategy:"lazyOnload",children:`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-W6LV22900R');
          `})]}),(0,n.jsxs)("body",{children:[(0,n.jsxs)(c.Suspense,{fallback:null,children:[n.jsx("div",{className:"fixed inset-0 z-0 bg-[#1A1F3A]",children:n.jsx(l,{color:"#183092",speed:.8,direction:"forward",scale:1.5,opacity:.4,mouseInteractive:!0})}),n.jsx("div",{className:"relative z-10",children:e})]}),n.jsx(m,{}),n.jsx(u.c,{}),n.jsx(d.c,{})]})]})}},1499:(e,t,i)=>{"use strict";i.d(t,{cg:()=>n,oc:()=>o});let n={name:"ZEELOOP",tagline:"Engineering Smart Digital Solutions",description:"From startups to enterprises, ZEELOOP delivers software engineering that's fast, reliable, and built to scale your business.",url:"https://zeeloop.com",whatsapp:"https://wa.link/rc25na"},o=[{title:"Web & Mobile",description:"Full-stack development",icon:"Code"},{title:"AI Solutions",description:"Intelligent automation",icon:"Brain"},{title:"Automation",description:"Workflow optimization",icon:"Cog"},{title:"Security",description:"Enterprise-grade",icon:"Shield"},{title:"Scalability",description:"Built to grow",icon:"Rocket"}]},4521:()=>{},2364:()=>{}};