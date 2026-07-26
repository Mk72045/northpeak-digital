const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/services-pwl0GWa1.js","assets/icons-BB59QXBt.js","assets/rolldown-runtime-Bh1tDfsg.js","assets/react-vendor-BtIPfUN6.js","assets/whyChoose-Ca4rsf-b.js","assets/pricing-BcefyhxZ.js","assets/contact-DUlP7703.js","assets/footer-GT4EPmCi.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{f as t,t as n}from"./icons-BB59QXBt.js";import{n as r,t as i}from"./react-vendor-BtIPfUN6.js";import{a,i as o,n as s,r as c,t as l}from"./router-DavCxGMN.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var u=e(t(),1),d=r(),f=i(),p=({children:e,className:t=``})=>(0,f.jsx)(`div`,{className:`mx-auto max-w-7xl px-6 ${t}`,children:e}),m=()=>(0,f.jsx)(`p`,{className:`inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600`,children:`Welcome to NorthPeak Digital`}),h=({children:e,href:t,type:n=`button`,onClick:r,className:i=``,ariaLabel:a})=>{let o=`
    rounded-lg
    bg-blue-600
    px-5
    py-2
    max-[512px]:px-3
    max-[512px]:py-2
    font-medium
    text-white
    transition
    duration-300
    hover:bg-blue-700
    focus:outline-none
    focus:ring-2
    focus:ring-blue-500
    focus:ring-offset-2
    ${i}
  `;return t?(0,f.jsx)(`a`,{href:t,onClick:r,"aria-label":a,className:o,children:e}):(0,f.jsx)(`button`,{type:n,onClick:r,"aria-label":a,className:o,children:e})},g=()=>(0,f.jsxs)(`div`,{className:`mt-8 flex flex-wrap justify-center gap-4 lg:justify-start`,children:[(0,f.jsx)(h,{href:`#contact`,children:`Get Started`}),(0,f.jsx)(`a`,{href:`#services`,className:`rounded-lg border border-blue-600 px-6 py-2.5 font-medium text-blue-600 transition hover:bg-blue-50`,children:`Our Services`})]}),_=()=>(0,f.jsxs)(`div`,{className:`flex-1 text-center lg:text-left`,children:[(0,f.jsx)(m,{}),(0,f.jsx)(`h1`,{className:`mt-6 text-5xl font-bold leading-tight text-slate-900 lg:text-6xl`,children:`We Build Modern Websites That Grow Your Business`}),(0,f.jsx)(`p`,{className:`mt-6 text-lg leading-8 text-gray-600`,children:`We help startups and businesses create beautiful, fast and responsive websites using modern web technologies.`}),(0,f.jsx)(g,{})]}),v=()=>(0,f.jsx)(`div`,{className:`flex flex-1 justify-center`,children:(0,f.jsxs)(`picture`,{children:[(0,f.jsx)(`source`,{media:`(max-width: 768px)`,srcSet:`/hero-mobile.webp`}),(0,f.jsx)(`img`,{src:`/hero.webp`,alt:`Developer working on a laptop`,width:`800`,height:`533`,loading:`eager`,decoding:`async`,fetchPriority:`high`,className:`\r
            aspect-[800/533]\r
            h-auto\r
            w-full\r
            max-w-md\r
            rounded-3xl\r
            shadow-xl\r
            md:max-w-xl\r
          `})]})}),y=()=>(0,f.jsx)(`section`,{id:`hero`,className:`bg-slate-50 py-16 lg:flex lg:min-h-[90vh] lg:items-center`,children:(0,f.jsxs)(p,{className:` flex flex-col  items-center  gap-10 lg:flex-row lg:gap-20 `,children:[(0,f.jsx)(_,{}),(0,f.jsx)(v,{})]})}),b=(0,u.lazy)(()=>a(()=>import(`./services-pwl0GWa1.js`),__vite__mapDeps([0,1,2,3]))),x=(0,u.lazy)(()=>a(()=>import(`./whyChoose-Ca4rsf-b.js`),__vite__mapDeps([4,3,2,1]))),S=(0,u.lazy)(()=>a(()=>import(`./pricing-BcefyhxZ.js`),__vite__mapDeps([5,3,2,1]))),C=(0,u.lazy)(()=>a(()=>import(`./contact-DUlP7703.js`),__vite__mapDeps([6,2,1,3])));function w(){return(0,f.jsxs)(`div`,{children:[(0,f.jsx)(y,{}),(0,f.jsxs)(u.Suspense,{fallback:null,children:[(0,f.jsx)(b,{}),(0,f.jsx)(x,{}),(0,f.jsx)(S,{}),(0,f.jsx)(C,{})]})]})}var T=[{id:1,title:`Home`,href:`#hero`},{id:2,title:`Services`,href:`#services`},{id:3,title:`Pricing`,href:`#pricing`},{id:4,title:`Contact`,href:`#contact`}],E=()=>(0,f.jsx)(`ul`,{className:`hidden items-center gap-8 lg:flex`,children:T.map(e=>(0,f.jsx)(`li`,{children:(0,f.jsx)(`a`,{href:e.href,"aria-label":e.title,className:`\r
              font-medium\r
              text-gray-700\r
              transition\r
              duration-300\r
              hover:text-blue-600\r
              focus:outline-none\r
              focus:ring-2\r
              focus:ring-blue-500\r
              focus:ring-offset-2\r
              rounded\r
            `,children:e.title})},e.id))}),D=({toggleMenu:e})=>(0,f.jsx)(`button`,{type:`button`,onClick:e,"aria-label":`Open menu`,className:`\r
        text-2xl\r
        text-gray-700\r
        lg:hidden\r
        rounded\r
        focus:outline-none\r
        focus:ring-2\r
        focus:ring-blue-500\r
      `,children:(0,f.jsx)(n,{"aria-hidden":`true`})}),O=({menuOpen:e,closeMenu:t})=>(0,f.jsxs)(`aside`,{className:`
        fixed
        top-0
        left-0
        h-screen
        w-72
        bg-white
        shadow-xl
        z-50
        transform
        transition-transform
        duration-300
        lg:hidden

        ${e?`translate-x-0`:`-translate-x-full`}
      `,children:[(0,f.jsxs)(`div`,{className:`flex items-center justify-between border-b px-6 py-4`,children:[(0,f.jsx)(`h2`,{className:`text-2xl font-bold text-blue-600`,children:`NorthPeak`}),(0,f.jsx)(`button`,{onClick:t,className:`block px-6 py-4 hover:bg-gray-100 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded `,"aria-label":`Close navigation menu`,type:`button`,children:`×`})]}),(0,f.jsx)(`div`,{"aria-label":`Mobile Navigation`,children:(0,f.jsx)(`ul`,{className:`mt-5`,children:T.map(e=>(0,f.jsx)(`li`,{children:(0,f.jsx)(`a`,{href:e.href,onClick:t,className:`\r
                block\r
                px-6\r
                py-4\r
                hover:bg-gray-100\r
                hover:text-blue-600\r
              `,"aria-label":e.title,children:e.title})},e.id))})})]}),k=()=>(0,f.jsx)(`a`,{href:`#hero`,"aria-label":`NorthPeak Digital - Go to Hero section`,className:`\r
        text-2xl\r
        min-[512px]:text-3xl\r
        font-bold\r
        text-blue-600\r
        rounded\r
        focus:outline-none\r
        focus:ring-2\r
        focus:ring-blue-500\r
        focus:ring-offset-2\r
      `,children:`NorthPeak`}),A=()=>{let[e,t]=(0,u.useState)(!1),n=(0,u.useRef)(null),r=()=>{t(e=>!e)},i=()=>{t(!1)};return(0,u.useEffect)(()=>{let e=e=>{n.current&&!n.current.contains(e.target)&&i()};return document.addEventListener(`mousedown`,e),()=>{document.removeEventListener(`mousedown`,e)}},[]),{menuOpen:e,toggleMenu:r,closeMenu:i,navbarRef:n}},j=()=>{let{menuOpen:e,toggleMenu:t,closeMenu:n,navbarRef:r}=A();return(0,f.jsxs)(`header`,{ref:r,className:`sticky top-0 z-50 border-b bg-white/95 backdrop-blur`,children:[(0,f.jsxs)(`nav`,{className:`mx-auto flex max-w-7xl items-center justify-between px-6 py-4 max-[420px]:px-3`,children:[(0,f.jsx)(k,{}),(0,f.jsx)(E,{}),(0,f.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,f.jsx)(`div`,{className:`max-[512px]:text-sm `,children:(0,f.jsx)(h,{href:`#contact`,children:`Get Started`})}),(0,f.jsx)(D,{toggleMenu:t})]})]}),(0,f.jsx)(O,{menuOpen:e,closeMenu:n})]})},M=(0,u.lazy)(()=>a(()=>import(`./footer-GT4EPmCi.js`),__vite__mapDeps([7,1,2,3]))),N=()=>(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(j,{}),(0,f.jsx)(`main`,{className:`min-h-screen`,children:(0,f.jsx)(s,{})}),(0,f.jsx)(u.Suspense,{fallback:null,children:(0,f.jsx)(M,{})})]}),P=()=>(0,f.jsx)(o,{children:(0,f.jsx)(c,{element:(0,f.jsx)(N,{}),children:(0,f.jsx)(c,{index:!0,element:(0,f.jsx)(w,{})})})});function F(){return(0,f.jsx)(P,{})}(0,d.createRoot)(document.getElementById(`root`)).render((0,f.jsx)(u.StrictMode,{children:(0,f.jsx)(l,{children:(0,f.jsx)(F,{})})}));export{p as n,h as t};