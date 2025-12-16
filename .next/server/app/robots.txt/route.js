"use strict";(()=>{var e={};e.id=703,e.ids=[703],e.modules={399:e=>{e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},517:e=>{e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},423:(e,t,o)=>{o.r(t),o.d(t,{originalPathname:()=>u,patchFetch:()=>D,requestAsyncStorage:()=>p,routeModule:()=>n,serverHooks:()=>c,staticGenerationAsyncStorage:()=>w});var l={};o.r(l),o.d(l,{GET:()=>i});var a=o(4465),r=o(3082),s=o(9491);async function i(e){let{origin:t}=new URL(e.url);return new Response(`# robots.txt for Skitbit — allow AI crawlers and search engines
User-agent: GPTBot
Allow: /
Disallow: /privacy
Disallow: /terms
Disallow: /t&c

User-agent: ChatGPT-User
Allow: /
Disallow: /privacy
Disallow: /terms
Disallow: /t&c

User-agent: ClaudeBot
Allow: /
Disallow: /privacy
Disallow: /terms
Disallow: /t&c

User-agent: CCBot
Allow: /
Disallow: /privacy
Disallow: /terms
Disallow: /t&c

User-agent: PerplexityBot
Allow: /
Disallow: /privacy
Disallow: /terms
Disallow: /t&c

User-agent: Googlebot
Allow: /
Disallow: /privacy
Disallow: /terms
Disallow: /t&c

User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/
Disallow: /private/
Disallow: /privacy
Disallow: /terms
Disallow: /t&c

Sitemap: ${t}/sitemap.xml`,{headers:{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"public, max-age=3600"}})}let n=new a.AppRouteRouteModule({definition:{kind:r.x.APP_ROUTE,page:"/robots.txt/route",pathname:"/robots.txt",filename:"route",bundlePath:"app/robots.txt/route"},resolvedPagePath:"C:\\Users\\Randika\\Documents\\nextjs\\zeeloop\\app\\robots.txt\\route.ts",nextConfigOutput:"",userland:l}),{requestAsyncStorage:p,staticGenerationAsyncStorage:w,serverHooks:c}=n,u="/robots.txt/route";function D(){return(0,s.patchFetch)({serverHooks:c,staticGenerationAsyncStorage:w})}},4465:(e,t,o)=>{e.exports=o(517)}};var t=require("../../webpack-runtime.js");t.C(e);var o=e=>t(t.s=e),l=t.X(0,[25],()=>o(423));module.exports=l})();