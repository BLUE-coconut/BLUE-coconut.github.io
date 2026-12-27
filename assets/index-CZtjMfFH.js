(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&o(s)}).observe(document,{childList:!0,subtree:!0});function n(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(i){if(i.ep)return;i.ep=!0;const r=n(i);fetch(i.href,r)}})();/**
* @vue/shared v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**//*! #__NO_SIDE_EFFECTS__ */function xo(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const ce={},Ft=[],tt=()=>{},gs=()=>!1,Ln=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),_o=e=>e.startsWith("onUpdate:"),ke=Object.assign,yo=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},hs=Object.prototype.hasOwnProperty,Z=(e,t)=>hs.call(e,t),j=Array.isArray,zt=e=>On(e)==="[object Map]",ji=e=>On(e)==="[object Set]",N=e=>typeof e=="function",ve=e=>typeof e=="string",yt=e=>typeof e=="symbol",ue=e=>e!==null&&typeof e=="object",Ni=e=>(ue(e)||N(e))&&N(e.then)&&N(e.catch),Ki=Object.prototype.toString,On=e=>Ki.call(e),fs=e=>On(e).slice(8,-1),Ui=e=>On(e)==="[object Object]",wo=e=>ve(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Xt=xo(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Fn=e=>{const t=Object.create(null);return n=>t[n]||(t[n]=e(n))},ms=/-(\w)/g,Ve=Fn(e=>e.replace(ms,(t,n)=>n?n.toUpperCase():"")),bs=/\B([A-Z])/g,wt=Fn(e=>e.replace(bs,"-$1").toLowerCase()),zn=Fn(e=>e.charAt(0).toUpperCase()+e.slice(1)),Gn=Fn(e=>e?`on${zn(e)}`:""),bt=(e,t)=>!Object.is(e,t),qn=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},ro=(e,t,n,o=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:o,value:n})},vs=e=>{const t=parseFloat(e);return isNaN(t)?e:t};let qo;const Dn=()=>qo||(qo=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function pn(e){if(j(e)){const t={};for(let n=0;n<e.length;n++){const o=e[n],i=ve(o)?ws(o):pn(o);if(i)for(const r in i)t[r]=i[r]}return t}else if(ve(e)||ue(e))return e}const xs=/;(?![^(]*\))/g,_s=/:([^]+)/,ys=/\/\*[^]*?\*\//g;function ws(e){const t={};return e.replace(ys,"").split(xs).forEach(n=>{if(n){const o=n.split(_s);o.length>1&&(t[o[0].trim()]=o[1].trim())}}),t}function Ct(e){let t="";if(ve(e))t=e;else if(j(e))for(let n=0;n<e.length;n++){const o=Ct(e[n]);o&&(t+=o+" ")}else if(ue(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const Cs="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",ks=xo(Cs);function Gi(e){return!!e||e===""}const qi=e=>!!(e&&e.__v_isRef===!0),W=e=>ve(e)?e:e==null?"":j(e)||ue(e)&&(e.toString===Ki||!N(e.toString))?qi(e)?W(e.value):JSON.stringify(e,Wi,2):String(e),Wi=(e,t)=>qi(t)?Wi(e,t.value):zt(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[o,i],r)=>(n[Wn(o,r)+" =>"]=i,n),{})}:ji(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>Wn(n))}:yt(t)?Wn(t):ue(t)&&!j(t)&&!Ui(t)?String(t):t,Wn=(e,t="")=>{var n;return yt(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ee;class Xi{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=Ee,!t&&Ee&&(this.index=(Ee.scopes||(Ee.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].pause();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].resume();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].resume()}}run(t){if(this._active){const n=Ee;try{return Ee=this,t()}finally{Ee=n}}}on(){++this._on===1&&(this.prevScope=Ee,Ee=this)}off(){this._on>0&&--this._on===0&&(Ee=this.prevScope,this.prevScope=void 0)}stop(t){if(this._active){this._active=!1;let n,o;for(n=0,o=this.effects.length;n<o;n++)this.effects[n].stop();for(this.effects.length=0,n=0,o=this.cleanups.length;n<o;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,o=this.scopes.length;n<o;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const i=this.parent.scopes.pop();i&&i!==this&&(this.parent.scopes[this.index]=i,i.index=this.index)}this.parent=void 0}}}function Ss(e){return new Xi(e)}function As(){return Ee}let ae;const Xn=new WeakSet;class Qi{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Ee&&Ee.active&&Ee.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Xn.has(this)&&(Xn.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Yi(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Wo(this),Zi(this);const t=ae,n=Ue;ae=this,Ue=!0;try{return this.fn()}finally{er(this),ae=t,Ue=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)So(t);this.deps=this.depsTail=void 0,Wo(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Xn.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){so(this)&&this.run()}get dirty(){return so(this)}}let Ji=0,Qt,Jt;function Yi(e,t=!1){if(e.flags|=8,t){e.next=Jt,Jt=e;return}e.next=Qt,Qt=e}function Co(){Ji++}function ko(){if(--Ji>0)return;if(Jt){let t=Jt;for(Jt=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;Qt;){let t=Qt;for(Qt=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(o){e||(e=o)}t=n}}if(e)throw e}function Zi(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function er(e){let t,n=e.depsTail,o=n;for(;o;){const i=o.prevDep;o.version===-1?(o===n&&(n=i),So(o),Ps(o)):t=o,o.dep.activeLink=o.prevActiveLink,o.prevActiveLink=void 0,o=i}e.deps=t,e.depsTail=n}function so(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(tr(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function tr(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===rn)||(e.globalVersion=rn,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!so(e))))return;e.flags|=2;const t=e.dep,n=ae,o=Ue;ae=e,Ue=!0;try{Zi(e);const i=e.fn(e._value);(t.version===0||bt(i,e._value))&&(e.flags|=128,e._value=i,t.version++)}catch(i){throw t.version++,i}finally{ae=n,Ue=o,er(e),e.flags&=-3}}function So(e,t=!1){const{dep:n,prevSub:o,nextSub:i}=e;if(o&&(o.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=o,e.nextSub=void 0),n.subs===e&&(n.subs=o,!o&&n.computed)){n.computed.flags&=-5;for(let r=n.computed.deps;r;r=r.nextDep)So(r,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Ps(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let Ue=!0;const nr=[];function at(){nr.push(Ue),Ue=!1}function ct(){const e=nr.pop();Ue=e===void 0?!0:e}function Wo(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=ae;ae=void 0;try{t()}finally{ae=n}}}let rn=0;class Ms{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Ao{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!ae||!Ue||ae===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==ae)n=this.activeLink=new Ms(ae,this),ae.deps?(n.prevDep=ae.depsTail,ae.depsTail.nextDep=n,ae.depsTail=n):ae.deps=ae.depsTail=n,or(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const o=n.nextDep;o.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=o),n.prevDep=ae.depsTail,n.nextDep=void 0,ae.depsTail.nextDep=n,ae.depsTail=n,ae.deps===n&&(ae.deps=o)}return n}trigger(t){this.version++,rn++,this.notify(t)}notify(t){Co();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{ko()}}}function or(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let o=t.deps;o;o=o.nextDep)or(o)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const Cn=new WeakMap,Pt=Symbol(""),lo=Symbol(""),sn=Symbol("");function we(e,t,n){if(Ue&&ae){let o=Cn.get(e);o||Cn.set(e,o=new Map);let i=o.get(n);i||(o.set(n,i=new Ao),i.map=o,i.key=n),i.track()}}function lt(e,t,n,o,i,r){const s=Cn.get(e);if(!s){rn++;return}const l=a=>{a&&a.trigger()};if(Co(),t==="clear")s.forEach(l);else{const a=j(e),p=a&&wo(n);if(a&&n==="length"){const c=Number(o);s.forEach((u,h)=>{(h==="length"||h===sn||!yt(h)&&h>=c)&&l(u)})}else switch((n!==void 0||s.has(void 0))&&l(s.get(n)),p&&l(s.get(sn)),t){case"add":a?p&&l(s.get("length")):(l(s.get(Pt)),zt(e)&&l(s.get(lo)));break;case"delete":a||(l(s.get(Pt)),zt(e)&&l(s.get(lo)));break;case"set":zt(e)&&l(s.get(Pt));break}}ko()}function Ts(e,t){const n=Cn.get(e);return n&&n.get(t)}function Et(e){const t=Q(e);return t===e?t:(we(t,"iterate",sn),Be(e)?t:t.map(_e))}function Hn(e){return we(e=Q(e),"iterate",sn),e}const Rs={__proto__:null,[Symbol.iterator](){return Qn(this,Symbol.iterator,_e)},concat(...e){return Et(this).concat(...e.map(t=>j(t)?Et(t):t))},entries(){return Qn(this,"entries",e=>(e[1]=_e(e[1]),e))},every(e,t){return it(this,"every",e,t,void 0,arguments)},filter(e,t){return it(this,"filter",e,t,n=>n.map(_e),arguments)},find(e,t){return it(this,"find",e,t,_e,arguments)},findIndex(e,t){return it(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return it(this,"findLast",e,t,_e,arguments)},findLastIndex(e,t){return it(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return it(this,"forEach",e,t,void 0,arguments)},includes(...e){return Jn(this,"includes",e)},indexOf(...e){return Jn(this,"indexOf",e)},join(e){return Et(this).join(e)},lastIndexOf(...e){return Jn(this,"lastIndexOf",e)},map(e,t){return it(this,"map",e,t,void 0,arguments)},pop(){return Ut(this,"pop")},push(...e){return Ut(this,"push",e)},reduce(e,...t){return Xo(this,"reduce",e,t)},reduceRight(e,...t){return Xo(this,"reduceRight",e,t)},shift(){return Ut(this,"shift")},some(e,t){return it(this,"some",e,t,void 0,arguments)},splice(...e){return Ut(this,"splice",e)},toReversed(){return Et(this).toReversed()},toSorted(e){return Et(this).toSorted(e)},toSpliced(...e){return Et(this).toSpliced(...e)},unshift(...e){return Ut(this,"unshift",e)},values(){return Qn(this,"values",_e)}};function Qn(e,t,n){const o=Hn(e),i=o[t]();return o!==e&&!Be(e)&&(i._next=i.next,i.next=()=>{const r=i._next();return r.value&&(r.value=n(r.value)),r}),i}const Is=Array.prototype;function it(e,t,n,o,i,r){const s=Hn(e),l=s!==e&&!Be(e),a=s[t];if(a!==Is[t]){const u=a.apply(e,r);return l?_e(u):u}let p=n;s!==e&&(l?p=function(u,h){return n.call(this,_e(u),h,e)}:n.length>2&&(p=function(u,h){return n.call(this,u,h,e)}));const c=a.call(s,p,o);return l&&i?i(c):c}function Xo(e,t,n,o){const i=Hn(e);let r=n;return i!==e&&(Be(e)?n.length>3&&(r=function(s,l,a){return n.call(this,s,l,a,e)}):r=function(s,l,a){return n.call(this,s,_e(l),a,e)}),i[t](r,...o)}function Jn(e,t,n){const o=Q(e);we(o,"iterate",sn);const i=o[t](...n);return(i===-1||i===!1)&&To(n[0])?(n[0]=Q(n[0]),o[t](...n)):i}function Ut(e,t,n=[]){at(),Co();const o=Q(e)[t].apply(e,n);return ko(),ct(),o}const Es=xo("__proto__,__v_isRef,__isVue"),ir=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(yt));function Ls(e){yt(e)||(e=String(e));const t=Q(this);return we(t,"has",e),t.hasOwnProperty(e)}class rr{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,o){if(n==="__v_skip")return t.__v_skip;const i=this._isReadonly,r=this._isShallow;if(n==="__v_isReactive")return!i;if(n==="__v_isReadonly")return i;if(n==="__v_isShallow")return r;if(n==="__v_raw")return o===(i?r?Ns:cr:r?ar:lr).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(o)?t:void 0;const s=j(t);if(!i){let a;if(s&&(a=Rs[n]))return a;if(n==="hasOwnProperty")return Ls}const l=Reflect.get(t,n,xe(t)?t:o);return(yt(n)?ir.has(n):Es(n))||(i||we(t,"get",n),r)?l:xe(l)?s&&wo(n)?l:l.value:ue(l)?i?ur(l):$n(l):l}}class sr extends rr{constructor(t=!1){super(!1,t)}set(t,n,o,i){let r=t[n];if(!this._isShallow){const a=xt(r);if(!Be(o)&&!xt(o)&&(r=Q(r),o=Q(o)),!j(t)&&xe(r)&&!xe(o))return a?!1:(r.value=o,!0)}const s=j(t)&&wo(n)?Number(n)<t.length:Z(t,n),l=Reflect.set(t,n,o,xe(t)?t:i);return t===Q(i)&&(s?bt(o,r)&&lt(t,"set",n,o):lt(t,"add",n,o)),l}deleteProperty(t,n){const o=Z(t,n);t[n];const i=Reflect.deleteProperty(t,n);return i&&o&&lt(t,"delete",n,void 0),i}has(t,n){const o=Reflect.has(t,n);return(!yt(n)||!ir.has(n))&&we(t,"has",n),o}ownKeys(t){return we(t,"iterate",j(t)?"length":Pt),Reflect.ownKeys(t)}}class Os extends rr{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const Fs=new sr,zs=new Os,Ds=new sr(!0);const ao=e=>e,mn=e=>Reflect.getPrototypeOf(e);function Hs(e,t,n){return function(...o){const i=this.__v_raw,r=Q(i),s=zt(r),l=e==="entries"||e===Symbol.iterator&&s,a=e==="keys"&&s,p=i[e](...o),c=n?ao:t?kn:_e;return!t&&we(r,"iterate",a?lo:Pt),{next(){const{value:u,done:h}=p.next();return h?{value:u,done:h}:{value:l?[c(u[0]),c(u[1])]:c(u),done:h}},[Symbol.iterator](){return this}}}}function bn(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function $s(e,t){const n={get(i){const r=this.__v_raw,s=Q(r),l=Q(i);e||(bt(i,l)&&we(s,"get",i),we(s,"get",l));const{has:a}=mn(s),p=t?ao:e?kn:_e;if(a.call(s,i))return p(r.get(i));if(a.call(s,l))return p(r.get(l));r!==s&&r.get(i)},get size(){const i=this.__v_raw;return!e&&we(Q(i),"iterate",Pt),Reflect.get(i,"size",i)},has(i){const r=this.__v_raw,s=Q(r),l=Q(i);return e||(bt(i,l)&&we(s,"has",i),we(s,"has",l)),i===l?r.has(i):r.has(i)||r.has(l)},forEach(i,r){const s=this,l=s.__v_raw,a=Q(l),p=t?ao:e?kn:_e;return!e&&we(a,"iterate",Pt),l.forEach((c,u)=>i.call(r,p(c),p(u),s))}};return ke(n,e?{add:bn("add"),set:bn("set"),delete:bn("delete"),clear:bn("clear")}:{add(i){!t&&!Be(i)&&!xt(i)&&(i=Q(i));const r=Q(this);return mn(r).has.call(r,i)||(r.add(i),lt(r,"add",i,i)),this},set(i,r){!t&&!Be(r)&&!xt(r)&&(r=Q(r));const s=Q(this),{has:l,get:a}=mn(s);let p=l.call(s,i);p||(i=Q(i),p=l.call(s,i));const c=a.call(s,i);return s.set(i,r),p?bt(r,c)&&lt(s,"set",i,r):lt(s,"add",i,r),this},delete(i){const r=Q(this),{has:s,get:l}=mn(r);let a=s.call(r,i);a||(i=Q(i),a=s.call(r,i)),l&&l.call(r,i);const p=r.delete(i);return a&&lt(r,"delete",i,void 0),p},clear(){const i=Q(this),r=i.size!==0,s=i.clear();return r&&lt(i,"clear",void 0,void 0),s}}),["keys","values","entries",Symbol.iterator].forEach(i=>{n[i]=Hs(i,e,t)}),n}function Po(e,t){const n=$s(e,t);return(o,i,r)=>i==="__v_isReactive"?!e:i==="__v_isReadonly"?e:i==="__v_raw"?o:Reflect.get(Z(n,i)&&i in o?n:o,i,r)}const Bs={get:Po(!1,!1)},Vs={get:Po(!1,!0)},js={get:Po(!0,!1)};const lr=new WeakMap,ar=new WeakMap,cr=new WeakMap,Ns=new WeakMap;function Ks(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Us(e){return e.__v_skip||!Object.isExtensible(e)?0:Ks(fs(e))}function $n(e){return xt(e)?e:Mo(e,!1,Fs,Bs,lr)}function dr(e){return Mo(e,!1,Ds,Vs,ar)}function ur(e){return Mo(e,!0,zs,js,cr)}function Mo(e,t,n,o,i){if(!ue(e)||e.__v_raw&&!(t&&e.__v_isReactive))return e;const r=Us(e);if(r===0)return e;const s=i.get(e);if(s)return s;const l=new Proxy(e,r===2?o:n);return i.set(e,l),l}function Dt(e){return xt(e)?Dt(e.__v_raw):!!(e&&e.__v_isReactive)}function xt(e){return!!(e&&e.__v_isReadonly)}function Be(e){return!!(e&&e.__v_isShallow)}function To(e){return e?!!e.__v_raw:!1}function Q(e){const t=e&&e.__v_raw;return t?Q(t):e}function pr(e){return!Z(e,"__v_skip")&&Object.isExtensible(e)&&ro(e,"__v_skip",!0),e}const _e=e=>ue(e)?$n(e):e,kn=e=>ue(e)?ur(e):e;function xe(e){return e?e.__v_isRef===!0:!1}function he(e){return gr(e,!1)}function Gs(e){return gr(e,!0)}function gr(e,t){return xe(e)?e:new qs(e,t)}class qs{constructor(t,n){this.dep=new Ao,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:Q(t),this._value=n?t:_e(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,o=this.__v_isShallow||Be(t)||xt(t);t=o?t:Q(t),bt(t,n)&&(this._rawValue=t,this._value=o?t:_e(t),this.dep.trigger())}}function G(e){return xe(e)?e.value:e}const Ws={get:(e,t,n)=>t==="__v_raw"?e:G(Reflect.get(e,t,n)),set:(e,t,n,o)=>{const i=e[t];return xe(i)&&!xe(n)?(i.value=n,!0):Reflect.set(e,t,n,o)}};function hr(e){return Dt(e)?e:new Proxy(e,Ws)}class Xs{constructor(t,n,o){this._object=t,this._key=n,this._defaultValue=o,this.__v_isRef=!0,this._value=void 0}get value(){const t=this._object[this._key];return this._value=t===void 0?this._defaultValue:t}set value(t){this._object[this._key]=t}get dep(){return Ts(Q(this._object),this._key)}}class Qs{constructor(t){this._getter=t,this.__v_isRef=!0,this.__v_isReadonly=!0,this._value=void 0}get value(){return this._value=this._getter()}}function Qo(e,t,n){return xe(e)?e:N(e)?new Qs(e):ue(e)&&arguments.length>1?Js(e,t,n):he(e)}function Js(e,t,n){const o=e[t];return xe(o)?o:new Xs(e,t,n)}class Ys{constructor(t,n,o){this.fn=t,this.setter=n,this._value=void 0,this.dep=new Ao(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=rn-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=o}notify(){if(this.flags|=16,!(this.flags&8)&&ae!==this)return Yi(this,!0),!0}get value(){const t=this.dep.track();return tr(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function Zs(e,t,n=!1){let o,i;return N(e)?o=e:(o=e.get,i=e.set),new Ys(o,i,n)}const vn={},Sn=new WeakMap;let At;function el(e,t=!1,n=At){if(n){let o=Sn.get(n);o||Sn.set(n,o=[]),o.push(e)}}function tl(e,t,n=ce){const{immediate:o,deep:i,once:r,scheduler:s,augmentJob:l,call:a}=n,p=L=>i?L:Be(L)||i===!1||i===0?mt(L,1):mt(L);let c,u,h,f,w=!1,k=!1;if(xe(e)?(u=()=>e.value,w=Be(e)):Dt(e)?(u=()=>p(e),w=!0):j(e)?(k=!0,w=e.some(L=>Dt(L)||Be(L)),u=()=>e.map(L=>{if(xe(L))return L.value;if(Dt(L))return p(L);if(N(L))return a?a(L,2):L()})):N(e)?t?u=a?()=>a(e,2):e:u=()=>{if(h){at();try{h()}finally{ct()}}const L=At;At=c;try{return a?a(e,3,[f]):e(f)}finally{At=L}}:u=tt,t&&i){const L=u,ee=i===!0?1/0:i;u=()=>mt(L(),ee)}const z=As(),O=()=>{c.stop(),z&&z.active&&yo(z.effects,c)};if(r&&t){const L=t;t=(...ee)=>{L(...ee),O()}}let E=k?new Array(e.length).fill(vn):vn;const B=L=>{if(!(!(c.flags&1)||!c.dirty&&!L))if(t){const ee=c.run();if(i||w||(k?ee.some((ge,oe)=>bt(ge,E[oe])):bt(ee,E))){h&&h();const ge=At;At=c;try{const oe=[ee,E===vn?void 0:k&&E[0]===vn?[]:E,f];E=ee,a?a(t,3,oe):t(...oe)}finally{At=ge}}}else c.run()};return l&&l(B),c=new Qi(u),c.scheduler=s?()=>s(B,!1):B,f=L=>el(L,!1,c),h=c.onStop=()=>{const L=Sn.get(c);if(L){if(a)a(L,4);else for(const ee of L)ee();Sn.delete(c)}},t?o?B(!0):E=c.run():s?s(B.bind(null,!0),!0):c.run(),O.pause=c.pause.bind(c),O.resume=c.resume.bind(c),O.stop=O,O}function mt(e,t=1/0,n){if(t<=0||!ue(e)||e.__v_skip||(n=n||new Set,n.has(e)))return e;if(n.add(e),t--,xe(e))mt(e.value,t,n);else if(j(e))for(let o=0;o<e.length;o++)mt(e[o],t,n);else if(ji(e)||zt(e))e.forEach(o=>{mt(o,t,n)});else if(Ui(e)){for(const o in e)mt(e[o],t,n);for(const o of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,o)&&mt(e[o],t,n)}return e}/**
* @vue/runtime-core v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function gn(e,t,n,o){try{return o?e(...o):e()}catch(i){Bn(i,t,n)}}function nt(e,t,n,o){if(N(e)){const i=gn(e,t,n,o);return i&&Ni(i)&&i.catch(r=>{Bn(r,t,n)}),i}if(j(e)){const i=[];for(let r=0;r<e.length;r++)i.push(nt(e[r],t,n,o));return i}}function Bn(e,t,n,o=!0){const i=t?t.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:s}=t&&t.appContext.config||ce;if(t){let l=t.parent;const a=t.proxy,p=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){const c=l.ec;if(c){for(let u=0;u<c.length;u++)if(c[u](e,a,p)===!1)return}l=l.parent}if(r){at(),gn(r,null,10,[e,a,p]),ct();return}}nl(e,n,i,o,s)}function nl(e,t,n,o=!0,i=!1){if(i)throw e;console.error(e)}const Ae=[];let Ze=-1;const Ht=[];let gt=null,Lt=0;const fr=Promise.resolve();let An=null;function Ro(e){const t=An||fr;return e?t.then(this?e.bind(this):e):t}function ol(e){let t=Ze+1,n=Ae.length;for(;t<n;){const o=t+n>>>1,i=Ae[o],r=ln(i);r<e||r===e&&i.flags&2?t=o+1:n=o}return t}function Io(e){if(!(e.flags&1)){const t=ln(e),n=Ae[Ae.length-1];!n||!(e.flags&2)&&t>=ln(n)?Ae.push(e):Ae.splice(ol(t),0,e),e.flags|=1,mr()}}function mr(){An||(An=fr.then(vr))}function il(e){j(e)?Ht.push(...e):gt&&e.id===-1?gt.splice(Lt+1,0,e):e.flags&1||(Ht.push(e),e.flags|=1),mr()}function Jo(e,t,n=Ze+1){for(;n<Ae.length;n++){const o=Ae[n];if(o&&o.flags&2){if(e&&o.id!==e.uid)continue;Ae.splice(n,1),n--,o.flags&4&&(o.flags&=-2),o(),o.flags&4||(o.flags&=-2)}}}function br(e){if(Ht.length){const t=[...new Set(Ht)].sort((n,o)=>ln(n)-ln(o));if(Ht.length=0,gt){gt.push(...t);return}for(gt=t,Lt=0;Lt<gt.length;Lt++){const n=gt[Lt];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}gt=null,Lt=0}}const ln=e=>e.id==null?e.flags&2?-1:1/0:e.id;function vr(e){try{for(Ze=0;Ze<Ae.length;Ze++){const t=Ae[Ze];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),gn(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;Ze<Ae.length;Ze++){const t=Ae[Ze];t&&(t.flags&=-2)}Ze=-1,Ae.length=0,br(),An=null,(Ae.length||Ht.length)&&vr()}}let Ke=null,xr=null;function Pn(e){const t=Ke;return Ke=e,xr=e&&e.type.__scopeId||null,t}function De(e,t=Ke,n){if(!t||e._n)return e;const o=(...i)=>{o._d&&li(-1);const r=Pn(t);let s;try{s=e(...i)}finally{Pn(r),o._d&&li(1)}return s};return o._n=!0,o._c=!0,o._d=!0,o}function kt(e,t,n,o){const i=e.dirs,r=t&&t.dirs;for(let s=0;s<i.length;s++){const l=i[s];r&&(l.oldValue=r[s].value);let a=l.dir[o];a&&(at(),nt(a,n,8,[e.el,l,e,t]),ct())}}const rl=Symbol("_vte"),sl=e=>e.__isTeleport;function Eo(e,t){e.shapeFlag&6&&e.component?(e.transition=t,Eo(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}/*! #__NO_SIDE_EFFECTS__ */function ye(e,t){return N(e)?ke({name:e.name},t,{setup:e}):e}function _r(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Yt(e,t,n,o,i=!1){if(j(e)){e.forEach((w,k)=>Yt(w,t&&(j(t)?t[k]:t),n,o,i));return}if(Zt(o)&&!i){o.shapeFlag&512&&o.type.__asyncResolved&&o.component.subTree.component&&Yt(e,t,n,o.component.subTree);return}const r=o.shapeFlag&4?Ho(o.component):o.el,s=i?null:r,{i:l,r:a}=e,p=t&&t.r,c=l.refs===ce?l.refs={}:l.refs,u=l.setupState,h=Q(u),f=u===ce?()=>!1:w=>Z(h,w);if(p!=null&&p!==a&&(ve(p)?(c[p]=null,f(p)&&(u[p]=null)):xe(p)&&(p.value=null)),N(a))gn(a,l,12,[s,c]);else{const w=ve(a),k=xe(a);if(w||k){const z=()=>{if(e.f){const O=w?f(a)?u[a]:c[a]:a.value;i?j(O)&&yo(O,r):j(O)?O.includes(r)||O.push(r):w?(c[a]=[r],f(a)&&(u[a]=c[a])):(a.value=[r],e.k&&(c[e.k]=a.value))}else w?(c[a]=s,f(a)&&(u[a]=s)):k&&(a.value=s,e.k&&(c[e.k]=s))};s?(z.id=-1,Oe(z,n)):z()}}}Dn().requestIdleCallback;Dn().cancelIdleCallback;const Zt=e=>!!e.type.__asyncLoader,yr=e=>e.type.__isKeepAlive;function ll(e,t){wr(e,"a",t)}function al(e,t){wr(e,"da",t)}function wr(e,t,n=Ce){const o=e.__wdc||(e.__wdc=()=>{let i=n;for(;i;){if(i.isDeactivated)return;i=i.parent}return e()});if(Vn(t,o,n),n){let i=n.parent;for(;i&&i.parent;)yr(i.parent.vnode)&&cl(o,t,n,i),i=i.parent}}function cl(e,t,n,o){const i=Vn(t,e,o,!0);Oo(()=>{yo(o[t],i)},n)}function Vn(e,t,n=Ce,o=!1){if(n){const i=n[e]||(n[e]=[]),r=t.__weh||(t.__weh=(...s)=>{at();const l=hn(n),a=nt(t,n,e,s);return l(),ct(),a});return o?i.unshift(r):i.push(r),r}}const dt=e=>(t,n=Ce)=>{(!cn||e==="sp")&&Vn(e,(...o)=>t(...o),n)},dl=dt("bm"),Lo=dt("m"),ul=dt("bu"),pl=dt("u"),Cr=dt("bum"),Oo=dt("um"),gl=dt("sp"),hl=dt("rtg"),fl=dt("rtc");function ml(e,t=Ce){Vn("ec",e,t)}const bl="components";function Tt(e,t){return xl(bl,e,!0,t)||e}const vl=Symbol.for("v-ndc");function xl(e,t,n=!0,o=!1){const i=Ke||Ce;if(i){const r=i.type;{const l=sa(r,!1);if(l&&(l===t||l===Ve(t)||l===zn(Ve(t))))return r}const s=Yo(i[e]||r[e],t)||Yo(i.appContext[e],t);return!s&&o?r:s}}function Yo(e,t){return e&&(e[t]||e[Ve(t)]||e[zn(Ve(t))])}function Mt(e,t,n,o){let i;const r=n,s=j(e);if(s||ve(e)){const l=s&&Dt(e);let a=!1,p=!1;l&&(a=!Be(e),p=xt(e),e=Hn(e)),i=new Array(e.length);for(let c=0,u=e.length;c<u;c++)i[c]=t(a?p?kn(_e(e[c])):_e(e[c]):e[c],c,void 0,r)}else if(typeof e=="number"){i=new Array(e);for(let l=0;l<e;l++)i[l]=t(l+1,l,void 0,r)}else if(ue(e))if(e[Symbol.iterator])i=Array.from(e,(l,a)=>t(l,a,void 0,r));else{const l=Object.keys(e);i=new Array(l.length);for(let a=0,p=l.length;a<p;a++){const c=l[a];i[a]=t(e[c],c,a,r)}}else i=[];return i}const co=e=>e?Kr(e)?Ho(e):co(e.parent):null,en=ke(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>co(e.parent),$root:e=>co(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Sr(e),$forceUpdate:e=>e.f||(e.f=()=>{Io(e.update)}),$nextTick:e=>e.n||(e.n=Ro.bind(e.proxy)),$watch:e=>Bl.bind(e)}),Yn=(e,t)=>e!==ce&&!e.__isScriptSetup&&Z(e,t),_l={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:o,data:i,props:r,accessCache:s,type:l,appContext:a}=e;let p;if(t[0]!=="$"){const f=s[t];if(f!==void 0)switch(f){case 1:return o[t];case 2:return i[t];case 4:return n[t];case 3:return r[t]}else{if(Yn(o,t))return s[t]=1,o[t];if(i!==ce&&Z(i,t))return s[t]=2,i[t];if((p=e.propsOptions[0])&&Z(p,t))return s[t]=3,r[t];if(n!==ce&&Z(n,t))return s[t]=4,n[t];uo&&(s[t]=0)}}const c=en[t];let u,h;if(c)return t==="$attrs"&&we(e.attrs,"get",""),c(e);if((u=l.__cssModules)&&(u=u[t]))return u;if(n!==ce&&Z(n,t))return s[t]=4,n[t];if(h=a.config.globalProperties,Z(h,t))return h[t]},set({_:e},t,n){const{data:o,setupState:i,ctx:r}=e;return Yn(i,t)?(i[t]=n,!0):o!==ce&&Z(o,t)?(o[t]=n,!0):Z(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(r[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:o,appContext:i,propsOptions:r}},s){let l;return!!n[s]||e!==ce&&Z(e,s)||Yn(t,s)||(l=r[0])&&Z(l,s)||Z(o,s)||Z(en,s)||Z(i.config.globalProperties,s)},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:Z(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function Zo(e){return j(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}let uo=!0;function yl(e){const t=Sr(e),n=e.proxy,o=e.ctx;uo=!1,t.beforeCreate&&ei(t.beforeCreate,e,"bc");const{data:i,computed:r,methods:s,watch:l,provide:a,inject:p,created:c,beforeMount:u,mounted:h,beforeUpdate:f,updated:w,activated:k,deactivated:z,beforeDestroy:O,beforeUnmount:E,destroyed:B,unmounted:L,render:ee,renderTracked:ge,renderTriggered:oe,errorCaptured:He,serverPrefetch:je,expose:Me,inheritAttrs:Ne,components:U,directives:K,filters:re}=t;if(p&&wl(p,o,null),s)for(const X in s){const J=s[X];N(J)&&(o[X]=J.bind(n))}if(i){const X=i.call(n,n);ue(X)&&(e.data=$n(X))}if(uo=!0,r)for(const X in r){const J=r[X],ot=N(J)?J.bind(n,n):N(J.get)?J.get.bind(n,n):tt,ut=!N(J)&&N(J.set)?J.set.bind(n):tt,We=be({get:ot,set:ut});Object.defineProperty(o,X,{enumerable:!0,configurable:!0,get:()=>We.value,set:Te=>We.value=Te})}if(l)for(const X in l)kr(l[X],o,n,X);if(a){const X=N(a)?a.call(n):a;Reflect.ownKeys(X).forEach(J=>{xn(J,X[J])})}c&&ei(c,e,"c");function ie(X,J){j(J)?J.forEach(ot=>X(ot.bind(n))):J&&X(J.bind(n))}if(ie(dl,u),ie(Lo,h),ie(ul,f),ie(pl,w),ie(ll,k),ie(al,z),ie(ml,He),ie(fl,ge),ie(hl,oe),ie(Cr,E),ie(Oo,L),ie(gl,je),j(Me))if(Me.length){const X=e.exposed||(e.exposed={});Me.forEach(J=>{Object.defineProperty(X,J,{get:()=>n[J],set:ot=>n[J]=ot,enumerable:!0})})}else e.exposed||(e.exposed={});ee&&e.render===tt&&(e.render=ee),Ne!=null&&(e.inheritAttrs=Ne),U&&(e.components=U),K&&(e.directives=K),je&&_r(e)}function wl(e,t,n=tt){j(e)&&(e=po(e));for(const o in e){const i=e[o];let r;ue(i)?"default"in i?r=Ge(i.from||o,i.default,!0):r=Ge(i.from||o):r=Ge(i),xe(r)?Object.defineProperty(t,o,{enumerable:!0,configurable:!0,get:()=>r.value,set:s=>r.value=s}):t[o]=r}}function ei(e,t,n){nt(j(e)?e.map(o=>o.bind(t.proxy)):e.bind(t.proxy),t,n)}function kr(e,t,n,o){let i=o.includes(".")?Hr(n,o):()=>n[o];if(ve(e)){const r=t[e];N(r)&&vt(i,r)}else if(N(e))vt(i,e.bind(n));else if(ue(e))if(j(e))e.forEach(r=>kr(r,t,n,o));else{const r=N(e.handler)?e.handler.bind(n):t[e.handler];N(r)&&vt(i,r,e)}}function Sr(e){const t=e.type,{mixins:n,extends:o}=t,{mixins:i,optionsCache:r,config:{optionMergeStrategies:s}}=e.appContext,l=r.get(t);let a;return l?a=l:!i.length&&!n&&!o?a=t:(a={},i.length&&i.forEach(p=>Mn(a,p,s,!0)),Mn(a,t,s)),ue(t)&&r.set(t,a),a}function Mn(e,t,n,o=!1){const{mixins:i,extends:r}=t;r&&Mn(e,r,n,!0),i&&i.forEach(s=>Mn(e,s,n,!0));for(const s in t)if(!(o&&s==="expose")){const l=Cl[s]||n&&n[s];e[s]=l?l(e[s],t[s]):t[s]}return e}const Cl={data:ti,props:ni,emits:ni,methods:Wt,computed:Wt,beforeCreate:Se,created:Se,beforeMount:Se,mounted:Se,beforeUpdate:Se,updated:Se,beforeDestroy:Se,beforeUnmount:Se,destroyed:Se,unmounted:Se,activated:Se,deactivated:Se,errorCaptured:Se,serverPrefetch:Se,components:Wt,directives:Wt,watch:Sl,provide:ti,inject:kl};function ti(e,t){return t?e?function(){return ke(N(e)?e.call(this,this):e,N(t)?t.call(this,this):t)}:t:e}function kl(e,t){return Wt(po(e),po(t))}function po(e){if(j(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function Se(e,t){return e?[...new Set([].concat(e,t))]:t}function Wt(e,t){return e?ke(Object.create(null),e,t):t}function ni(e,t){return e?j(e)&&j(t)?[...new Set([...e,...t])]:ke(Object.create(null),Zo(e),Zo(t??{})):t}function Sl(e,t){if(!e)return t;if(!t)return e;const n=ke(Object.create(null),e);for(const o in t)n[o]=Se(e[o],t[o]);return n}function Ar(){return{app:null,config:{isNativeTag:gs,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Al=0;function Pl(e,t){return function(o,i=null){N(o)||(o=ke({},o)),i!=null&&!ue(i)&&(i=null);const r=Ar(),s=new WeakSet,l=[];let a=!1;const p=r.app={_uid:Al++,_component:o,_props:i,_container:null,_context:r,_instance:null,version:aa,get config(){return r.config},set config(c){},use(c,...u){return s.has(c)||(c&&N(c.install)?(s.add(c),c.install(p,...u)):N(c)&&(s.add(c),c(p,...u))),p},mixin(c){return r.mixins.includes(c)||r.mixins.push(c),p},component(c,u){return u?(r.components[c]=u,p):r.components[c]},directive(c,u){return u?(r.directives[c]=u,p):r.directives[c]},mount(c,u,h){if(!a){const f=p._ceVNode||ne(o,i);return f.appContext=r,h===!0?h="svg":h===!1&&(h=void 0),e(f,c,h),a=!0,p._container=c,c.__vue_app__=p,Ho(f.component)}},onUnmount(c){l.push(c)},unmount(){a&&(nt(l,p._instance,16),e(null,p._container),delete p._container.__vue_app__)},provide(c,u){return r.provides[c]=u,p},runWithContext(c){const u=$t;$t=p;try{return c()}finally{$t=u}}};return p}}let $t=null;function xn(e,t){if(Ce){let n=Ce.provides;const o=Ce.parent&&Ce.parent.provides;o===n&&(n=Ce.provides=Object.create(o)),n[e]=t}}function Ge(e,t,n=!1){const o=ta();if(o||$t){let i=$t?$t._context.provides:o?o.parent==null||o.ce?o.vnode.appContext&&o.vnode.appContext.provides:o.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&N(t)?t.call(o&&o.proxy):t}}const Pr={},Mr=()=>Object.create(Pr),Tr=e=>Object.getPrototypeOf(e)===Pr;function Ml(e,t,n,o=!1){const i={},r=Mr();e.propsDefaults=Object.create(null),Rr(e,t,i,r);for(const s in e.propsOptions[0])s in i||(i[s]=void 0);n?e.props=o?i:dr(i):e.type.props?e.props=i:e.props=r,e.attrs=r}function Tl(e,t,n,o){const{props:i,attrs:r,vnode:{patchFlag:s}}=e,l=Q(i),[a]=e.propsOptions;let p=!1;if((o||s>0)&&!(s&16)){if(s&8){const c=e.vnode.dynamicProps;for(let u=0;u<c.length;u++){let h=c[u];if(jn(e.emitsOptions,h))continue;const f=t[h];if(a)if(Z(r,h))f!==r[h]&&(r[h]=f,p=!0);else{const w=Ve(h);i[w]=go(a,l,w,f,e,!1)}else f!==r[h]&&(r[h]=f,p=!0)}}}else{Rr(e,t,i,r)&&(p=!0);let c;for(const u in l)(!t||!Z(t,u)&&((c=wt(u))===u||!Z(t,c)))&&(a?n&&(n[u]!==void 0||n[c]!==void 0)&&(i[u]=go(a,l,u,void 0,e,!0)):delete i[u]);if(r!==l)for(const u in r)(!t||!Z(t,u))&&(delete r[u],p=!0)}p&&lt(e.attrs,"set","")}function Rr(e,t,n,o){const[i,r]=e.propsOptions;let s=!1,l;if(t)for(let a in t){if(Xt(a))continue;const p=t[a];let c;i&&Z(i,c=Ve(a))?!r||!r.includes(c)?n[c]=p:(l||(l={}))[c]=p:jn(e.emitsOptions,a)||(!(a in o)||p!==o[a])&&(o[a]=p,s=!0)}if(r){const a=Q(n),p=l||ce;for(let c=0;c<r.length;c++){const u=r[c];n[u]=go(i,a,u,p[u],e,!Z(p,u))}}return s}function go(e,t,n,o,i,r){const s=e[n];if(s!=null){const l=Z(s,"default");if(l&&o===void 0){const a=s.default;if(s.type!==Function&&!s.skipFactory&&N(a)){const{propsDefaults:p}=i;if(n in p)o=p[n];else{const c=hn(i);o=p[n]=a.call(null,t),c()}}else o=a;i.ce&&i.ce._setProp(n,o)}s[0]&&(r&&!l?o=!1:s[1]&&(o===""||o===wt(n))&&(o=!0))}return o}const Rl=new WeakMap;function Ir(e,t,n=!1){const o=n?Rl:t.propsCache,i=o.get(e);if(i)return i;const r=e.props,s={},l=[];let a=!1;if(!N(e)){const c=u=>{a=!0;const[h,f]=Ir(u,t,!0);ke(s,h),f&&l.push(...f)};!n&&t.mixins.length&&t.mixins.forEach(c),e.extends&&c(e.extends),e.mixins&&e.mixins.forEach(c)}if(!r&&!a)return ue(e)&&o.set(e,Ft),Ft;if(j(r))for(let c=0;c<r.length;c++){const u=Ve(r[c]);oi(u)&&(s[u]=ce)}else if(r)for(const c in r){const u=Ve(c);if(oi(u)){const h=r[c],f=s[u]=j(h)||N(h)?{type:h}:ke({},h),w=f.type;let k=!1,z=!0;if(j(w))for(let O=0;O<w.length;++O){const E=w[O],B=N(E)&&E.name;if(B==="Boolean"){k=!0;break}else B==="String"&&(z=!1)}else k=N(w)&&w.name==="Boolean";f[0]=k,f[1]=z,(k||Z(f,"default"))&&l.push(u)}}const p=[s,l];return ue(e)&&o.set(e,p),p}function oi(e){return e[0]!=="$"&&!Xt(e)}const Fo=e=>e==="_"||e==="__"||e==="_ctx"||e==="$stable",zo=e=>j(e)?e.map(et):[et(e)],Il=(e,t,n)=>{if(t._n)return t;const o=De((...i)=>zo(t(...i)),n);return o._c=!1,o},Er=(e,t,n)=>{const o=e._ctx;for(const i in e){if(Fo(i))continue;const r=e[i];if(N(r))t[i]=Il(i,r,o);else if(r!=null){const s=zo(r);t[i]=()=>s}}},Lr=(e,t)=>{const n=zo(t);e.slots.default=()=>n},Or=(e,t,n)=>{for(const o in t)(n||!Fo(o))&&(e[o]=t[o])},El=(e,t,n)=>{const o=e.slots=Mr();if(e.vnode.shapeFlag&32){const i=t.__;i&&ro(o,"__",i,!0);const r=t._;r?(Or(o,t,n),n&&ro(o,"_",r,!0)):Er(t,o)}else t&&Lr(e,t)},Ll=(e,t,n)=>{const{vnode:o,slots:i}=e;let r=!0,s=ce;if(o.shapeFlag&32){const l=t._;l?n&&l===1?r=!1:Or(i,t,n):(r=!t.$stable,Er(t,i)),s=t}else t&&(Lr(e,t),s={default:1});if(r)for(const l in i)!Fo(l)&&s[l]==null&&delete i[l]},Oe=ql;function Ol(e){return Fl(e)}function Fl(e,t){const n=Dn();n.__VUE__=!0;const{insert:o,remove:i,patchProp:r,createElement:s,createText:l,createComment:a,setText:p,setElementText:c,parentNode:u,nextSibling:h,setScopeId:f=tt,insertStaticContent:w}=e,k=(d,g,m,b=null,_=null,x=null,P=void 0,A=null,C=!!g.dynamicChildren)=>{if(d===g)return;d&&!Gt(d,g)&&(b=v(d),Te(d,_,x,!0),d=null),g.patchFlag===-2&&(C=!1,g.dynamicChildren=null);const{type:y,ref:H,shapeFlag:T}=g;switch(y){case Nn:z(d,g,m,b);break;case _t:O(d,g,m,b);break;case _n:d==null&&E(g,m,b,P);break;case de:U(d,g,m,b,_,x,P,A,C);break;default:T&1?ee(d,g,m,b,_,x,P,A,C):T&6?K(d,g,m,b,_,x,P,A,C):(T&64||T&128)&&y.process(d,g,m,b,_,x,P,A,C,F)}H!=null&&_?Yt(H,d&&d.ref,x,g||d,!g):H==null&&d&&d.ref!=null&&Yt(d.ref,null,x,d,!0)},z=(d,g,m,b)=>{if(d==null)o(g.el=l(g.children),m,b);else{const _=g.el=d.el;g.children!==d.children&&p(_,g.children)}},O=(d,g,m,b)=>{d==null?o(g.el=a(g.children||""),m,b):g.el=d.el},E=(d,g,m,b)=>{[d.el,d.anchor]=w(d.children,g,m,b,d.el,d.anchor)},B=({el:d,anchor:g},m,b)=>{let _;for(;d&&d!==g;)_=h(d),o(d,m,b),d=_;o(g,m,b)},L=({el:d,anchor:g})=>{let m;for(;d&&d!==g;)m=h(d),i(d),d=m;i(g)},ee=(d,g,m,b,_,x,P,A,C)=>{g.type==="svg"?P="svg":g.type==="math"&&(P="mathml"),d==null?ge(g,m,b,_,x,P,A,C):je(d,g,_,x,P,A,C)},ge=(d,g,m,b,_,x,P,A)=>{let C,y;const{props:H,shapeFlag:T,transition:D,dirs:V}=d;if(C=d.el=s(d.type,x,H&&H.is,H),T&8?c(C,d.children):T&16&&He(d.children,C,null,b,_,Zn(d,x),P,A),V&&kt(d,null,b,"created"),oe(C,d,d.scopeId,P,b),H){for(const le in H)le!=="value"&&!Xt(le)&&r(C,le,null,H[le],x,b);"value"in H&&r(C,"value",null,H.value,x),(y=H.onVnodeBeforeMount)&&Ye(y,b,d)}V&&kt(d,null,b,"beforeMount");const q=zl(_,D);q&&D.beforeEnter(C),o(C,g,m),((y=H&&H.onVnodeMounted)||q||V)&&Oe(()=>{y&&Ye(y,b,d),q&&D.enter(C),V&&kt(d,null,b,"mounted")},_)},oe=(d,g,m,b,_)=>{if(m&&f(d,m),b)for(let x=0;x<b.length;x++)f(d,b[x]);if(_){let x=_.subTree;if(g===x||Br(x.type)&&(x.ssContent===g||x.ssFallback===g)){const P=_.vnode;oe(d,P,P.scopeId,P.slotScopeIds,_.parent)}}},He=(d,g,m,b,_,x,P,A,C=0)=>{for(let y=C;y<d.length;y++){const H=d[y]=A?ht(d[y]):et(d[y]);k(null,H,g,m,b,_,x,P,A)}},je=(d,g,m,b,_,x,P)=>{const A=g.el=d.el;let{patchFlag:C,dynamicChildren:y,dirs:H}=g;C|=d.patchFlag&16;const T=d.props||ce,D=g.props||ce;let V;if(m&&St(m,!1),(V=D.onVnodeBeforeUpdate)&&Ye(V,m,g,d),H&&kt(g,d,m,"beforeUpdate"),m&&St(m,!0),(T.innerHTML&&D.innerHTML==null||T.textContent&&D.textContent==null)&&c(A,""),y?Me(d.dynamicChildren,y,A,m,b,Zn(g,_),x):P||J(d,g,A,null,m,b,Zn(g,_),x,!1),C>0){if(C&16)Ne(A,T,D,m,_);else if(C&2&&T.class!==D.class&&r(A,"class",null,D.class,_),C&4&&r(A,"style",T.style,D.style,_),C&8){const q=g.dynamicProps;for(let le=0;le<q.length;le++){const te=q[le],Re=T[te],Ie=D[te];(Ie!==Re||te==="value")&&r(A,te,Re,Ie,_,m)}}C&1&&d.children!==g.children&&c(A,g.children)}else!P&&y==null&&Ne(A,T,D,m,_);((V=D.onVnodeUpdated)||H)&&Oe(()=>{V&&Ye(V,m,g,d),H&&kt(g,d,m,"updated")},b)},Me=(d,g,m,b,_,x,P)=>{for(let A=0;A<g.length;A++){const C=d[A],y=g[A],H=C.el&&(C.type===de||!Gt(C,y)||C.shapeFlag&198)?u(C.el):m;k(C,y,H,null,b,_,x,P,!0)}},Ne=(d,g,m,b,_)=>{if(g!==m){if(g!==ce)for(const x in g)!Xt(x)&&!(x in m)&&r(d,x,g[x],null,_,b);for(const x in m){if(Xt(x))continue;const P=m[x],A=g[x];P!==A&&x!=="value"&&r(d,x,A,P,_,b)}"value"in m&&r(d,"value",g.value,m.value,_)}},U=(d,g,m,b,_,x,P,A,C)=>{const y=g.el=d?d.el:l(""),H=g.anchor=d?d.anchor:l("");let{patchFlag:T,dynamicChildren:D,slotScopeIds:V}=g;V&&(A=A?A.concat(V):V),d==null?(o(y,m,b),o(H,m,b),He(g.children||[],m,H,_,x,P,A,C)):T>0&&T&64&&D&&d.dynamicChildren?(Me(d.dynamicChildren,D,m,_,x,P,A),(g.key!=null||_&&g===_.subTree)&&Fr(d,g,!0)):J(d,g,m,H,_,x,P,A,C)},K=(d,g,m,b,_,x,P,A,C)=>{g.slotScopeIds=A,d==null?g.shapeFlag&512?_.ctx.activate(g,m,b,P,C):re(g,m,b,_,x,P,C):me(d,g,C)},re=(d,g,m,b,_,x,P)=>{const A=d.component=ea(d,b,_);if(yr(d)&&(A.ctx.renderer=F),na(A,!1,P),A.asyncDep){if(_&&_.registerDep(A,ie,P),!d.el){const C=A.subTree=ne(_t);O(null,C,g,m),d.placeholder=C.el}}else ie(A,d,g,m,_,x,P)},me=(d,g,m)=>{const b=g.component=d.component;if(Ul(d,g,m))if(b.asyncDep&&!b.asyncResolved){X(b,g,m);return}else b.next=g,b.update();else g.el=d.el,b.vnode=g},ie=(d,g,m,b,_,x,P)=>{const A=()=>{if(d.isMounted){let{next:T,bu:D,u:V,parent:q,vnode:le}=d;{const Qe=zr(d);if(Qe){T&&(T.el=le.el,X(d,T,P)),Qe.asyncDep.then(()=>{d.isUnmounted||A()});return}}let te=T,Re;St(d,!1),T?(T.el=le.el,X(d,T,P)):T=le,D&&qn(D),(Re=T.props&&T.props.onVnodeBeforeUpdate)&&Ye(Re,q,T,le),St(d,!0);const Ie=ri(d),Xe=d.subTree;d.subTree=Ie,k(Xe,Ie,u(Xe.el),v(Xe),d,_,x),T.el=Ie.el,te===null&&Gl(d,Ie.el),V&&Oe(V,_),(Re=T.props&&T.props.onVnodeUpdated)&&Oe(()=>Ye(Re,q,T,le),_)}else{let T;const{el:D,props:V}=g,{bm:q,m:le,parent:te,root:Re,type:Ie}=d,Xe=Zt(g);St(d,!1),q&&qn(q),!Xe&&(T=V&&V.onVnodeBeforeMount)&&Ye(T,te,g),St(d,!0);{Re.ce&&Re.ce._def.shadowRoot!==!1&&Re.ce._injectChildStyle(Ie);const Qe=d.subTree=ri(d);k(null,Qe,m,b,d,_,x),g.el=Qe.el}if(le&&Oe(le,_),!Xe&&(T=V&&V.onVnodeMounted)){const Qe=g;Oe(()=>Ye(T,te,Qe),_)}(g.shapeFlag&256||te&&Zt(te.vnode)&&te.vnode.shapeFlag&256)&&d.a&&Oe(d.a,_),d.isMounted=!0,g=m=b=null}};d.scope.on();const C=d.effect=new Qi(A);d.scope.off();const y=d.update=C.run.bind(C),H=d.job=C.runIfDirty.bind(C);H.i=d,H.id=d.uid,C.scheduler=()=>Io(H),St(d,!0),y()},X=(d,g,m)=>{g.component=d;const b=d.vnode.props;d.vnode=g,d.next=null,Tl(d,g.props,b,m),Ll(d,g.children,m),at(),Jo(d),ct()},J=(d,g,m,b,_,x,P,A,C=!1)=>{const y=d&&d.children,H=d?d.shapeFlag:0,T=g.children,{patchFlag:D,shapeFlag:V}=g;if(D>0){if(D&128){ut(y,T,m,b,_,x,P,A,C);return}else if(D&256){ot(y,T,m,b,_,x,P,A,C);return}}V&8?(H&16&&$e(y,_,x),T!==y&&c(m,T)):H&16?V&16?ut(y,T,m,b,_,x,P,A,C):$e(y,_,x,!0):(H&8&&c(m,""),V&16&&He(T,m,b,_,x,P,A,C))},ot=(d,g,m,b,_,x,P,A,C)=>{d=d||Ft,g=g||Ft;const y=d.length,H=g.length,T=Math.min(y,H);let D;for(D=0;D<T;D++){const V=g[D]=C?ht(g[D]):et(g[D]);k(d[D],V,m,null,_,x,P,A,C)}y>H?$e(d,_,x,!0,!1,T):He(g,m,b,_,x,P,A,C,T)},ut=(d,g,m,b,_,x,P,A,C)=>{let y=0;const H=g.length;let T=d.length-1,D=H-1;for(;y<=T&&y<=D;){const V=d[y],q=g[y]=C?ht(g[y]):et(g[y]);if(Gt(V,q))k(V,q,m,null,_,x,P,A,C);else break;y++}for(;y<=T&&y<=D;){const V=d[T],q=g[D]=C?ht(g[D]):et(g[D]);if(Gt(V,q))k(V,q,m,null,_,x,P,A,C);else break;T--,D--}if(y>T){if(y<=D){const V=D+1,q=V<H?g[V].el:b;for(;y<=D;)k(null,g[y]=C?ht(g[y]):et(g[y]),m,q,_,x,P,A,C),y++}}else if(y>D)for(;y<=T;)Te(d[y],_,x,!0),y++;else{const V=y,q=y,le=new Map;for(y=q;y<=D;y++){const Le=g[y]=C?ht(g[y]):et(g[y]);Le.key!=null&&le.set(Le.key,y)}let te,Re=0;const Ie=D-q+1;let Xe=!1,Qe=0;const Kt=new Array(Ie);for(y=0;y<Ie;y++)Kt[y]=0;for(y=V;y<=T;y++){const Le=d[y];if(Re>=Ie){Te(Le,_,x,!0);continue}let Je;if(Le.key!=null)Je=le.get(Le.key);else for(te=q;te<=D;te++)if(Kt[te-q]===0&&Gt(Le,g[te])){Je=te;break}Je===void 0?Te(Le,_,x,!0):(Kt[Je-q]=y+1,Je>=Qe?Qe=Je:Xe=!0,k(Le,g[Je],m,null,_,x,P,A,C),Re++)}const Ko=Xe?Dl(Kt):Ft;for(te=Ko.length-1,y=Ie-1;y>=0;y--){const Le=q+y,Je=g[Le],Uo=g[Le+1],Go=Le+1<H?Uo.el||Uo.placeholder:b;Kt[y]===0?k(null,Je,m,Go,_,x,P,A,C):Xe&&(te<0||y!==Ko[te]?We(Je,m,Go,2):te--)}}},We=(d,g,m,b,_=null)=>{const{el:x,type:P,transition:A,children:C,shapeFlag:y}=d;if(y&6){We(d.component.subTree,g,m,b);return}if(y&128){d.suspense.move(g,m,b);return}if(y&64){P.move(d,g,m,F);return}if(P===de){o(x,g,m);for(let T=0;T<C.length;T++)We(C[T],g,m,b);o(d.anchor,g,m);return}if(P===_n){B(d,g,m);return}if(b!==2&&y&1&&A)if(b===0)A.beforeEnter(x),o(x,g,m),Oe(()=>A.enter(x),_);else{const{leave:T,delayLeave:D,afterLeave:V}=A,q=()=>{d.ctx.isUnmounted?i(x):o(x,g,m)},le=()=>{T(x,()=>{q(),V&&V()})};D?D(x,q,le):le()}else o(x,g,m)},Te=(d,g,m,b=!1,_=!1)=>{const{type:x,props:P,ref:A,children:C,dynamicChildren:y,shapeFlag:H,patchFlag:T,dirs:D,cacheIndex:V}=d;if(T===-2&&(_=!1),A!=null&&(at(),Yt(A,null,m,d,!0),ct()),V!=null&&(g.renderCache[V]=void 0),H&256){g.ctx.deactivate(d);return}const q=H&1&&D,le=!Zt(d);let te;if(le&&(te=P&&P.onVnodeBeforeUnmount)&&Ye(te,g,d),H&6)fn(d.component,m,b);else{if(H&128){d.suspense.unmount(m,b);return}q&&kt(d,null,g,"beforeUnmount"),H&64?d.type.remove(d,g,m,F,b):y&&!y.hasOnce&&(x!==de||T>0&&T&64)?$e(y,g,m,!1,!0):(x===de&&T&384||!_&&H&16)&&$e(C,g,m),b&&Rt(d)}(le&&(te=P&&P.onVnodeUnmounted)||q)&&Oe(()=>{te&&Ye(te,g,d),q&&kt(d,null,g,"unmounted")},m)},Rt=d=>{const{type:g,el:m,anchor:b,transition:_}=d;if(g===de){It(m,b);return}if(g===_n){L(d);return}const x=()=>{i(m),_&&!_.persisted&&_.afterLeave&&_.afterLeave()};if(d.shapeFlag&1&&_&&!_.persisted){const{leave:P,delayLeave:A}=_,C=()=>P(m,x);A?A(d.el,x,C):C()}else x()},It=(d,g)=>{let m;for(;d!==g;)m=h(d),i(d),d=m;i(g)},fn=(d,g,m)=>{const{bum:b,scope:_,job:x,subTree:P,um:A,m:C,a:y,parent:H,slots:{__:T}}=d;ii(C),ii(y),b&&qn(b),H&&j(T)&&T.forEach(D=>{H.renderCache[D]=void 0}),_.stop(),x&&(x.flags|=8,Te(P,d,g,m)),A&&Oe(A,g),Oe(()=>{d.isUnmounted=!0},g),g&&g.pendingBranch&&!g.isUnmounted&&d.asyncDep&&!d.asyncResolved&&d.suspenseId===g.pendingId&&(g.deps--,g.deps===0&&g.resolve())},$e=(d,g,m,b=!1,_=!1,x=0)=>{for(let P=x;P<d.length;P++)Te(d[P],g,m,b,_)},v=d=>{if(d.shapeFlag&6)return v(d.component.subTree);if(d.shapeFlag&128)return d.suspense.next();const g=h(d.anchor||d.el),m=g&&g[rl];return m?h(m):g};let R=!1;const M=(d,g,m)=>{d==null?g._vnode&&Te(g._vnode,null,null,!0):k(g._vnode||null,d,g,null,null,null,m),g._vnode=d,R||(R=!0,Jo(),br(),R=!1)},F={p:k,um:Te,m:We,r:Rt,mt:re,mc:He,pc:J,pbc:Me,n:v,o:e};return{render:M,hydrate:void 0,createApp:Pl(M)}}function Zn({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function St({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function zl(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Fr(e,t,n=!1){const o=e.children,i=t.children;if(j(o)&&j(i))for(let r=0;r<o.length;r++){const s=o[r];let l=i[r];l.shapeFlag&1&&!l.dynamicChildren&&((l.patchFlag<=0||l.patchFlag===32)&&(l=i[r]=ht(i[r]),l.el=s.el),!n&&l.patchFlag!==-2&&Fr(s,l)),l.type===Nn&&(l.el=s.el),l.type===_t&&!l.el&&(l.el=s.el)}}function Dl(e){const t=e.slice(),n=[0];let o,i,r,s,l;const a=e.length;for(o=0;o<a;o++){const p=e[o];if(p!==0){if(i=n[n.length-1],e[i]<p){t[o]=i,n.push(o);continue}for(r=0,s=n.length-1;r<s;)l=r+s>>1,e[n[l]]<p?r=l+1:s=l;p<e[n[r]]&&(r>0&&(t[o]=n[r-1]),n[r]=o)}}for(r=n.length,s=n[r-1];r-- >0;)n[r]=s,s=t[s];return n}function zr(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:zr(t)}function ii(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}const Hl=Symbol.for("v-scx"),$l=()=>Ge(Hl);function vt(e,t,n){return Dr(e,t,n)}function Dr(e,t,n=ce){const{immediate:o,deep:i,flush:r,once:s}=n,l=ke({},n),a=t&&o||!t&&r!=="post";let p;if(cn){if(r==="sync"){const f=$l();p=f.__watcherHandles||(f.__watcherHandles=[])}else if(!a){const f=()=>{};return f.stop=tt,f.resume=tt,f.pause=tt,f}}const c=Ce;l.call=(f,w,k)=>nt(f,c,w,k);let u=!1;r==="post"?l.scheduler=f=>{Oe(f,c&&c.suspense)}:r!=="sync"&&(u=!0,l.scheduler=(f,w)=>{w?f():Io(f)}),l.augmentJob=f=>{t&&(f.flags|=4),u&&(f.flags|=2,c&&(f.id=c.uid,f.i=c))};const h=tl(e,t,l);return cn&&(p?p.push(h):a&&h()),h}function Bl(e,t,n){const o=this.proxy,i=ve(e)?e.includes(".")?Hr(o,e):()=>o[e]:e.bind(o,o);let r;N(t)?r=t:(r=t.handler,n=t);const s=hn(this),l=Dr(i,r.bind(o),n);return s(),l}function Hr(e,t){const n=t.split(".");return()=>{let o=e;for(let i=0;i<n.length&&o;i++)o=o[n[i]];return o}}const Vl=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${Ve(t)}Modifiers`]||e[`${wt(t)}Modifiers`];function jl(e,t,...n){if(e.isUnmounted)return;const o=e.vnode.props||ce;let i=n;const r=t.startsWith("update:"),s=r&&Vl(o,t.slice(7));s&&(s.trim&&(i=n.map(c=>ve(c)?c.trim():c)),s.number&&(i=n.map(vs)));let l,a=o[l=Gn(t)]||o[l=Gn(Ve(t))];!a&&r&&(a=o[l=Gn(wt(t))]),a&&nt(a,e,6,i);const p=o[l+"Once"];if(p){if(!e.emitted)e.emitted={};else if(e.emitted[l])return;e.emitted[l]=!0,nt(p,e,6,i)}}function $r(e,t,n=!1){const o=t.emitsCache,i=o.get(e);if(i!==void 0)return i;const r=e.emits;let s={},l=!1;if(!N(e)){const a=p=>{const c=$r(p,t,!0);c&&(l=!0,ke(s,c))};!n&&t.mixins.length&&t.mixins.forEach(a),e.extends&&a(e.extends),e.mixins&&e.mixins.forEach(a)}return!r&&!l?(ue(e)&&o.set(e,null),null):(j(r)?r.forEach(a=>s[a]=null):ke(s,r),ue(e)&&o.set(e,s),s)}function jn(e,t){return!e||!Ln(t)?!1:(t=t.slice(2).replace(/Once$/,""),Z(e,t[0].toLowerCase()+t.slice(1))||Z(e,wt(t))||Z(e,t))}function ri(e){const{type:t,vnode:n,proxy:o,withProxy:i,propsOptions:[r],slots:s,attrs:l,emit:a,render:p,renderCache:c,props:u,data:h,setupState:f,ctx:w,inheritAttrs:k}=e,z=Pn(e);let O,E;try{if(n.shapeFlag&4){const L=i||o,ee=L;O=et(p.call(ee,L,c,u,f,h,w)),E=l}else{const L=t;O=et(L.length>1?L(u,{attrs:l,slots:s,emit:a}):L(u,null)),E=t.props?l:Nl(l)}}catch(L){tn.length=0,Bn(L,e,1),O=ne(_t)}let B=O;if(E&&k!==!1){const L=Object.keys(E),{shapeFlag:ee}=B;L.length&&ee&7&&(r&&L.some(_o)&&(E=Kl(E,r)),B=Vt(B,E,!1,!0))}return n.dirs&&(B=Vt(B,null,!1,!0),B.dirs=B.dirs?B.dirs.concat(n.dirs):n.dirs),n.transition&&Eo(B,n.transition),O=B,Pn(z),O}const Nl=e=>{let t;for(const n in e)(n==="class"||n==="style"||Ln(n))&&((t||(t={}))[n]=e[n]);return t},Kl=(e,t)=>{const n={};for(const o in e)(!_o(o)||!(o.slice(9)in t))&&(n[o]=e[o]);return n};function Ul(e,t,n){const{props:o,children:i,component:r}=e,{props:s,children:l,patchFlag:a}=t,p=r.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&a>=0){if(a&1024)return!0;if(a&16)return o?si(o,s,p):!!s;if(a&8){const c=t.dynamicProps;for(let u=0;u<c.length;u++){const h=c[u];if(s[h]!==o[h]&&!jn(p,h))return!0}}}else return(i||l)&&(!l||!l.$stable)?!0:o===s?!1:o?s?si(o,s,p):!0:!!s;return!1}function si(e,t,n){const o=Object.keys(t);if(o.length!==Object.keys(e).length)return!0;for(let i=0;i<o.length;i++){const r=o[i];if(t[r]!==e[r]&&!jn(n,r))return!0}return!1}function Gl({vnode:e,parent:t},n){for(;t;){const o=t.subTree;if(o.suspense&&o.suspense.activeBranch===e&&(o.el=e.el),o===e)(e=t.vnode).el=n,t=t.parent;else break}}const Br=e=>e.__isSuspense;function ql(e,t){t&&t.pendingBranch?j(e)?t.effects.push(...e):t.effects.push(e):il(e)}const de=Symbol.for("v-fgt"),Nn=Symbol.for("v-txt"),_t=Symbol.for("v-cmt"),_n=Symbol.for("v-stc"),tn=[];let Fe=null;function I(e=!1){tn.push(Fe=e?null:[])}function Wl(){tn.pop(),Fe=tn[tn.length-1]||null}let an=1;function li(e,t=!1){an+=e,e<0&&Fe&&t&&(Fe.hasOnce=!0)}function Vr(e){return e.dynamicChildren=an>0?Fe||Ft:null,Wl(),an>0&&Fe&&Fe.push(e),e}function $(e,t,n,o,i,r){return Vr(S(e,t,n,o,i,r,!0))}function ze(e,t,n,o,i){return Vr(ne(e,t,n,o,i,!0))}function Tn(e){return e?e.__v_isVNode===!0:!1}function Gt(e,t){return e.type===t.type&&e.key===t.key}const jr=({key:e})=>e??null,yn=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?ve(e)||xe(e)||N(e)?{i:Ke,r:e,k:t,f:!!n}:e:null);function S(e,t=null,n=null,o=0,i=null,r=e===de?0:1,s=!1,l=!1){const a={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&jr(t),ref:t&&yn(t),scopeId:xr,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:o,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:Ke};return l?(Do(a,n),r&128&&e.normalize(a)):n&&(a.shapeFlag|=ve(n)?8:16),an>0&&!s&&Fe&&(a.patchFlag>0||r&6)&&a.patchFlag!==32&&Fe.push(a),a}const ne=Xl;function Xl(e,t=null,n=null,o=0,i=null,r=!1){if((!e||e===vl)&&(e=_t),Tn(e)){const l=Vt(e,t,!0);return n&&Do(l,n),an>0&&!r&&Fe&&(l.shapeFlag&6?Fe[Fe.indexOf(e)]=l:Fe.push(l)),l.patchFlag=-2,l}if(la(e)&&(e=e.__vccOpts),t){t=Ql(t);let{class:l,style:a}=t;l&&!ve(l)&&(t.class=Ct(l)),ue(a)&&(To(a)&&!j(a)&&(a=ke({},a)),t.style=pn(a))}const s=ve(e)?1:Br(e)?128:sl(e)?64:ue(e)?4:N(e)?2:0;return S(e,t,n,o,i,s,r,!0)}function Ql(e){return e?To(e)||Tr(e)?ke({},e):e:null}function Vt(e,t,n=!1,o=!1){const{props:i,ref:r,patchFlag:s,children:l,transition:a}=e,p=t?Jl(i||{},t):i,c={__v_isVNode:!0,__v_skip:!0,type:e.type,props:p,key:p&&jr(p),ref:t&&t.ref?n&&r?j(r)?r.concat(yn(t)):[r,yn(t)]:yn(t):r,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:l,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==de?s===-1?16:s|16:s,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:a,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Vt(e.ssContent),ssFallback:e.ssFallback&&Vt(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return a&&o&&Eo(c,a.clone(c)),c}function pe(e=" ",t=0){return ne(Nn,null,e,t)}function Nr(e,t){const n=ne(_n,null,e);return n.staticCount=t,n}function fe(e="",t=!1){return t?(I(),ze(_t,null,e)):ne(_t,null,e)}function et(e){return e==null||typeof e=="boolean"?ne(_t):j(e)?ne(de,null,e.slice()):Tn(e)?ht(e):ne(Nn,null,String(e))}function ht(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Vt(e)}function Do(e,t){let n=0;const{shapeFlag:o}=e;if(t==null)t=null;else if(j(t))n=16;else if(typeof t=="object")if(o&65){const i=t.default;i&&(i._c&&(i._d=!1),Do(e,i()),i._c&&(i._d=!0));return}else{n=32;const i=t._;!i&&!Tr(t)?t._ctx=Ke:i===3&&Ke&&(Ke.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else N(t)?(t={default:t,_ctx:Ke},n=32):(t=String(t),o&64?(n=16,t=[pe(t)]):n=8);e.children=t,e.shapeFlag|=n}function Jl(...e){const t={};for(let n=0;n<e.length;n++){const o=e[n];for(const i in o)if(i==="class")t.class!==o.class&&(t.class=Ct([t.class,o.class]));else if(i==="style")t.style=pn([t.style,o.style]);else if(Ln(i)){const r=t[i],s=o[i];s&&r!==s&&!(j(r)&&r.includes(s))&&(t[i]=r?[].concat(r,s):s)}else i!==""&&(t[i]=o[i])}return t}function Ye(e,t,n,o=null){nt(e,t,7,[n,o])}const Yl=Ar();let Zl=0;function ea(e,t,n){const o=e.type,i=(t?t.appContext:e.appContext)||Yl,r={uid:Zl++,vnode:e,type:o,parent:t,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Xi(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(i.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Ir(o,i),emitsOptions:$r(o,i),emit:null,emitted:null,propsDefaults:ce,inheritAttrs:o.inheritAttrs,ctx:ce,data:ce,props:ce,attrs:ce,slots:ce,refs:ce,setupState:ce,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=t?t.root:r,r.emit=jl.bind(null,r),e.ce&&e.ce(r),r}let Ce=null;const ta=()=>Ce||Ke;let Rn,ho;{const e=Dn(),t=(n,o)=>{let i;return(i=e[n])||(i=e[n]=[]),i.push(o),r=>{i.length>1?i.forEach(s=>s(r)):i[0](r)}};Rn=t("__VUE_INSTANCE_SETTERS__",n=>Ce=n),ho=t("__VUE_SSR_SETTERS__",n=>cn=n)}const hn=e=>{const t=Ce;return Rn(e),e.scope.on(),()=>{e.scope.off(),Rn(t)}},ai=()=>{Ce&&Ce.scope.off(),Rn(null)};function Kr(e){return e.vnode.shapeFlag&4}let cn=!1;function na(e,t=!1,n=!1){t&&ho(t);const{props:o,children:i}=e.vnode,r=Kr(e);Ml(e,o,r,t),El(e,i,n||t);const s=r?oa(e,t):void 0;return t&&ho(!1),s}function oa(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,_l);const{setup:o}=n;if(o){at();const i=e.setupContext=o.length>1?ra(e):null,r=hn(e),s=gn(o,e,0,[e.props,i]),l=Ni(s);if(ct(),r(),(l||e.sp)&&!Zt(e)&&_r(e),l){if(s.then(ai,ai),t)return s.then(a=>{ci(e,a)}).catch(a=>{Bn(a,e,0)});e.asyncDep=s}else ci(e,s)}else Ur(e)}function ci(e,t,n){N(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:ue(t)&&(e.setupState=hr(t)),Ur(e)}function Ur(e,t,n){const o=e.type;e.render||(e.render=o.render||tt);{const i=hn(e);at();try{yl(e)}finally{ct(),i()}}}const ia={get(e,t){return we(e,"get",""),e[t]}};function ra(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,ia),slots:e.slots,emit:e.emit,expose:t}}function Ho(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(hr(pr(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in en)return en[n](e)},has(t,n){return n in t||n in en}})):e.proxy}function sa(e,t=!0){return N(e)?e.displayName||e.name:e.name||t&&e.__name}function la(e){return N(e)&&"__vccOpts"in e}const be=(e,t)=>Zs(e,t,cn);function Gr(e,t,n){const o=arguments.length;return o===2?ue(t)&&!j(t)?Tn(t)?ne(e,null,[t]):ne(e,t):ne(e,null,t):(o>3?n=Array.prototype.slice.call(arguments,2):o===3&&Tn(n)&&(n=[n]),ne(e,t,n))}const aa="3.5.18";/**
* @vue/runtime-dom v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let fo;const di=typeof window<"u"&&window.trustedTypes;if(di)try{fo=di.createPolicy("vue",{createHTML:e=>e})}catch{}const qr=fo?e=>fo.createHTML(e):e=>e,ca="http://www.w3.org/2000/svg",da="http://www.w3.org/1998/Math/MathML",st=typeof document<"u"?document:null,ui=st&&st.createElement("template"),ua={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,o)=>{const i=t==="svg"?st.createElementNS(ca,e):t==="mathml"?st.createElementNS(da,e):n?st.createElement(e,{is:n}):st.createElement(e);return e==="select"&&o&&o.multiple!=null&&i.setAttribute("multiple",o.multiple),i},createText:e=>st.createTextNode(e),createComment:e=>st.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>st.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,o,i,r){const s=n?n.previousSibling:t.lastChild;if(i&&(i===r||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),!(i===r||!(i=i.nextSibling)););else{ui.innerHTML=qr(o==="svg"?`<svg>${e}</svg>`:o==="mathml"?`<math>${e}</math>`:e);const l=ui.content;if(o==="svg"||o==="mathml"){const a=l.firstChild;for(;a.firstChild;)l.appendChild(a.firstChild);l.removeChild(a)}t.insertBefore(l,n)}return[s?s.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},pa=Symbol("_vtc");function ga(e,t,n){const o=e[pa];o&&(t=(t?[t,...o]:[...o]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const pi=Symbol("_vod"),ha=Symbol("_vsh"),fa=Symbol(""),ma=/(^|;)\s*display\s*:/;function ba(e,t,n){const o=e.style,i=ve(n);let r=!1;if(n&&!i){if(t)if(ve(t))for(const s of t.split(";")){const l=s.slice(0,s.indexOf(":")).trim();n[l]==null&&wn(o,l,"")}else for(const s in t)n[s]==null&&wn(o,s,"");for(const s in n)s==="display"&&(r=!0),wn(o,s,n[s])}else if(i){if(t!==n){const s=o[fa];s&&(n+=";"+s),o.cssText=n,r=ma.test(n)}}else t&&e.removeAttribute("style");pi in e&&(e[pi]=r?o.display:"",e[ha]&&(o.display="none"))}const gi=/\s*!important$/;function wn(e,t,n){if(j(n))n.forEach(o=>wn(e,t,o));else if(n==null&&(n=""),t.startsWith("--"))e.setProperty(t,n);else{const o=va(e,t);gi.test(n)?e.setProperty(wt(o),n.replace(gi,""),"important"):e[o]=n}}const hi=["Webkit","Moz","ms"],eo={};function va(e,t){const n=eo[t];if(n)return n;let o=Ve(t);if(o!=="filter"&&o in e)return eo[t]=o;o=zn(o);for(let i=0;i<hi.length;i++){const r=hi[i]+o;if(r in e)return eo[t]=r}return t}const fi="http://www.w3.org/1999/xlink";function mi(e,t,n,o,i,r=ks(t)){o&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(fi,t.slice(6,t.length)):e.setAttributeNS(fi,t,n):n==null||r&&!Gi(n)?e.removeAttribute(t):e.setAttribute(t,r?"":yt(n)?String(n):n)}function bi(e,t,n,o,i){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?qr(n):n);return}const r=e.tagName;if(t==="value"&&r!=="PROGRESS"&&!r.includes("-")){const l=r==="OPTION"?e.getAttribute("value")||"":e.value,a=n==null?e.type==="checkbox"?"on":"":String(n);(l!==a||!("_value"in e))&&(e.value=a),n==null&&e.removeAttribute(t),e._value=n;return}let s=!1;if(n===""||n==null){const l=typeof e[t];l==="boolean"?n=Gi(n):n==null&&l==="string"?(n="",s=!0):l==="number"&&(n=0,s=!0)}try{e[t]=n}catch{}s&&e.removeAttribute(i||t)}function xa(e,t,n,o){e.addEventListener(t,n,o)}function _a(e,t,n,o){e.removeEventListener(t,n,o)}const vi=Symbol("_vei");function ya(e,t,n,o,i=null){const r=e[vi]||(e[vi]={}),s=r[t];if(o&&s)s.value=o;else{const[l,a]=wa(t);if(o){const p=r[t]=Sa(o,i);xa(e,l,p,a)}else s&&(_a(e,l,s,a),r[t]=void 0)}}const xi=/(?:Once|Passive|Capture)$/;function wa(e){let t;if(xi.test(e)){t={};let o;for(;o=e.match(xi);)e=e.slice(0,e.length-o[0].length),t[o[0].toLowerCase()]=!0}return[e[2]===":"?e.slice(3):wt(e.slice(2)),t]}let to=0;const Ca=Promise.resolve(),ka=()=>to||(Ca.then(()=>to=0),to=Date.now());function Sa(e,t){const n=o=>{if(!o._vts)o._vts=Date.now();else if(o._vts<=n.attached)return;nt(Aa(o,n.value),t,5,[o])};return n.value=e,n.attached=ka(),n}function Aa(e,t){if(j(t)){const n=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0},t.map(o=>i=>!i._stopped&&o&&o(i))}else return t}const _i=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Pa=(e,t,n,o,i,r)=>{const s=i==="svg";t==="class"?ga(e,o,s):t==="style"?ba(e,n,o):Ln(t)?_o(t)||ya(e,t,n,o,r):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):Ma(e,t,o,s))?(bi(e,t,o),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&mi(e,t,o,s,r,t!=="value")):e._isVueCE&&(/[A-Z]/.test(t)||!ve(o))?bi(e,Ve(t),o,r,t):(t==="true-value"?e._trueValue=o:t==="false-value"&&(e._falseValue=o),mi(e,t,o,s))};function Ma(e,t,n,o){if(o)return!!(t==="innerHTML"||t==="textContent"||t in e&&_i(t)&&N(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const i=e.tagName;if(i==="IMG"||i==="VIDEO"||i==="CANVAS"||i==="SOURCE")return!1}return _i(t)&&ve(n)?!1:t in e}const Ta=["ctrl","shift","alt","meta"],Ra={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>Ta.some(n=>e[`${n}Key`]&&!t.includes(n))},Bt=(e,t)=>{const n=e._withMods||(e._withMods={}),o=t.join(".");return n[o]||(n[o]=(i,...r)=>{for(let s=0;s<t.length;s++){const l=Ra[t[s]];if(l&&l(i,t))return}return e(i,...r)})},Ia={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},In=(e,t)=>{const n=e._withKeys||(e._withKeys={}),o=t.join(".");return n[o]||(n[o]=i=>{if(!("key"in i))return;const r=wt(i.key);if(t.some(s=>s===r||Ia[s]===r))return e(i)})},Ea=ke({patchProp:Pa},ua);let yi;function La(){return yi||(yi=Ol(Ea))}const Oa=(...e)=>{const t=La().createApp(...e),{mount:n}=t;return t.mount=o=>{const i=za(o);if(!i)return;const r=t._component;!N(r)&&!r.render&&!r.template&&(r.template=i.innerHTML),i.nodeType===1&&(i.textContent="");const s=n(i,!1,Fa(i));return i instanceof Element&&(i.removeAttribute("v-cloak"),i.setAttribute("data-v-app","")),s},t};function Fa(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function za(e){return ve(e)?document.querySelector(e):e}/*!
 * pinia v3.0.3
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */const Da=Symbol();var wi;(function(e){e.direct="direct",e.patchObject="patch object",e.patchFunction="patch function"})(wi||(wi={}));function Ha(){const e=Ss(!0),t=e.run(()=>he({}));let n=[],o=[];const i=pr({install(r){i._a=r,r.provide(Da,i),r.config.globalProperties.$pinia=i,o.forEach(s=>n.push(s)),o=[]},use(r){return this._a?n.push(r):o.push(r),this},_p:n,_a:null,_e:e,_s:new Map,state:t});return i}/*!
  * vue-router v4.5.1
  * (c) 2025 Eduardo San Martin Morote
  * @license MIT
  */const Ot=typeof document<"u";function Wr(e){return typeof e=="object"||"displayName"in e||"props"in e||"__vccOpts"in e}function $a(e){return e.__esModule||e[Symbol.toStringTag]==="Module"||e.default&&Wr(e.default)}const Y=Object.assign;function no(e,t){const n={};for(const o in t){const i=t[o];n[o]=qe(i)?i.map(e):e(i)}return n}const nn=()=>{},qe=Array.isArray,Xr=/#/g,Ba=/&/g,Va=/\//g,ja=/=/g,Na=/\?/g,Qr=/\+/g,Ka=/%5B/g,Ua=/%5D/g,Jr=/%5E/g,Ga=/%60/g,Yr=/%7B/g,qa=/%7C/g,Zr=/%7D/g,Wa=/%20/g;function $o(e){return encodeURI(""+e).replace(qa,"|").replace(Ka,"[").replace(Ua,"]")}function Xa(e){return $o(e).replace(Yr,"{").replace(Zr,"}").replace(Jr,"^")}function mo(e){return $o(e).replace(Qr,"%2B").replace(Wa,"+").replace(Xr,"%23").replace(Ba,"%26").replace(Ga,"`").replace(Yr,"{").replace(Zr,"}").replace(Jr,"^")}function Qa(e){return mo(e).replace(ja,"%3D")}function Ja(e){return $o(e).replace(Xr,"%23").replace(Na,"%3F")}function Ya(e){return e==null?"":Ja(e).replace(Va,"%2F")}function dn(e){try{return decodeURIComponent(""+e)}catch{}return""+e}const Za=/\/$/,ec=e=>e.replace(Za,"");function oo(e,t,n="/"){let o,i={},r="",s="";const l=t.indexOf("#");let a=t.indexOf("?");return l<a&&l>=0&&(a=-1),a>-1&&(o=t.slice(0,a),r=t.slice(a+1,l>-1?l:t.length),i=e(r)),l>-1&&(o=o||t.slice(0,l),s=t.slice(l,t.length)),o=ic(o??t,n),{fullPath:o+(r&&"?")+r+s,path:o,query:i,hash:dn(s)}}function tc(e,t){const n=t.query?e(t.query):"";return t.path+(n&&"?")+n+(t.hash||"")}function Ci(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||"/"}function nc(e,t,n){const o=t.matched.length-1,i=n.matched.length-1;return o>-1&&o===i&&jt(t.matched[o],n.matched[i])&&es(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}function jt(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function es(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(const n in e)if(!oc(e[n],t[n]))return!1;return!0}function oc(e,t){return qe(e)?ki(e,t):qe(t)?ki(t,e):e===t}function ki(e,t){return qe(t)?e.length===t.length&&e.every((n,o)=>n===t[o]):e.length===1&&e[0]===t}function ic(e,t){if(e.startsWith("/"))return e;if(!e)return t;const n=t.split("/"),o=e.split("/"),i=o[o.length-1];(i===".."||i===".")&&o.push("");let r=n.length-1,s,l;for(s=0;s<o.length;s++)if(l=o[s],l!==".")if(l==="..")r>1&&r--;else break;return n.slice(0,r).join("/")+"/"+o.slice(s).join("/")}const pt={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};var un;(function(e){e.pop="pop",e.push="push"})(un||(un={}));var on;(function(e){e.back="back",e.forward="forward",e.unknown=""})(on||(on={}));function rc(e){if(!e)if(Ot){const t=document.querySelector("base");e=t&&t.getAttribute("href")||"/",e=e.replace(/^\w+:\/\/[^\/]+/,"")}else e="/";return e[0]!=="/"&&e[0]!=="#"&&(e="/"+e),ec(e)}const sc=/^[^#]+#/;function lc(e,t){return e.replace(sc,"#")+t}function ac(e,t){const n=document.documentElement.getBoundingClientRect(),o=e.getBoundingClientRect();return{behavior:t.behavior,left:o.left-n.left-(t.left||0),top:o.top-n.top-(t.top||0)}}const Kn=()=>({left:window.scrollX,top:window.scrollY});function cc(e){let t;if("el"in e){const n=e.el,o=typeof n=="string"&&n.startsWith("#"),i=typeof n=="string"?o?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!i)return;t=ac(i,e)}else t=e;"scrollBehavior"in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left!=null?t.left:window.scrollX,t.top!=null?t.top:window.scrollY)}function Si(e,t){return(history.state?history.state.position-t:-1)+e}const bo=new Map;function dc(e,t){bo.set(e,t)}function uc(e){const t=bo.get(e);return bo.delete(e),t}let pc=()=>location.protocol+"//"+location.host;function ts(e,t){const{pathname:n,search:o,hash:i}=t,r=e.indexOf("#");if(r>-1){let l=i.includes(e.slice(r))?e.slice(r).length:1,a=i.slice(l);return a[0]!=="/"&&(a="/"+a),Ci(a,"")}return Ci(n,e)+o+i}function gc(e,t,n,o){let i=[],r=[],s=null;const l=({state:h})=>{const f=ts(e,location),w=n.value,k=t.value;let z=0;if(h){if(n.value=f,t.value=h,s&&s===w){s=null;return}z=k?h.position-k.position:0}else o(f);i.forEach(O=>{O(n.value,w,{delta:z,type:un.pop,direction:z?z>0?on.forward:on.back:on.unknown})})};function a(){s=n.value}function p(h){i.push(h);const f=()=>{const w=i.indexOf(h);w>-1&&i.splice(w,1)};return r.push(f),f}function c(){const{history:h}=window;h.state&&h.replaceState(Y({},h.state,{scroll:Kn()}),"")}function u(){for(const h of r)h();r=[],window.removeEventListener("popstate",l),window.removeEventListener("beforeunload",c)}return window.addEventListener("popstate",l),window.addEventListener("beforeunload",c,{passive:!0}),{pauseListeners:a,listen:p,destroy:u}}function Ai(e,t,n,o=!1,i=!1){return{back:e,current:t,forward:n,replaced:o,position:window.history.length,scroll:i?Kn():null}}function hc(e){const{history:t,location:n}=window,o={value:ts(e,n)},i={value:t.state};i.value||r(o.value,{back:null,current:o.value,forward:null,position:t.length-1,replaced:!0,scroll:null},!0);function r(a,p,c){const u=e.indexOf("#"),h=u>-1?(n.host&&document.querySelector("base")?e:e.slice(u))+a:pc()+e+a;try{t[c?"replaceState":"pushState"](p,"",h),i.value=p}catch(f){console.error(f),n[c?"replace":"assign"](h)}}function s(a,p){const c=Y({},t.state,Ai(i.value.back,a,i.value.forward,!0),p,{position:i.value.position});r(a,c,!0),o.value=a}function l(a,p){const c=Y({},i.value,t.state,{forward:a,scroll:Kn()});r(c.current,c,!0);const u=Y({},Ai(o.value,a,null),{position:c.position+1},p);r(a,u,!1),o.value=a}return{location:o,state:i,push:l,replace:s}}function fc(e){e=rc(e);const t=hc(e),n=gc(e,t.state,t.location,t.replace);function o(r,s=!0){s||n.pauseListeners(),history.go(r)}const i=Y({location:"",base:e,go:o,createHref:lc.bind(null,e)},t,n);return Object.defineProperty(i,"location",{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(i,"state",{enumerable:!0,get:()=>t.state.value}),i}function mc(e){return typeof e=="string"||e&&typeof e=="object"}function ns(e){return typeof e=="string"||typeof e=="symbol"}const os=Symbol("");var Pi;(function(e){e[e.aborted=4]="aborted",e[e.cancelled=8]="cancelled",e[e.duplicated=16]="duplicated"})(Pi||(Pi={}));function Nt(e,t){return Y(new Error,{type:e,[os]:!0},t)}function rt(e,t){return e instanceof Error&&os in e&&(t==null||!!(e.type&t))}const Mi="[^/]+?",bc={sensitive:!1,strict:!1,start:!0,end:!0},vc=/[.+*?^${}()[\]/\\]/g;function xc(e,t){const n=Y({},bc,t),o=[];let i=n.start?"^":"";const r=[];for(const p of e){const c=p.length?[]:[90];n.strict&&!p.length&&(i+="/");for(let u=0;u<p.length;u++){const h=p[u];let f=40+(n.sensitive?.25:0);if(h.type===0)u||(i+="/"),i+=h.value.replace(vc,"\\$&"),f+=40;else if(h.type===1){const{value:w,repeatable:k,optional:z,regexp:O}=h;r.push({name:w,repeatable:k,optional:z});const E=O||Mi;if(E!==Mi){f+=10;try{new RegExp(`(${E})`)}catch(L){throw new Error(`Invalid custom RegExp for param "${w}" (${E}): `+L.message)}}let B=k?`((?:${E})(?:/(?:${E}))*)`:`(${E})`;u||(B=z&&p.length<2?`(?:/${B})`:"/"+B),z&&(B+="?"),i+=B,f+=20,z&&(f+=-8),k&&(f+=-20),E===".*"&&(f+=-50)}c.push(f)}o.push(c)}if(n.strict&&n.end){const p=o.length-1;o[p][o[p].length-1]+=.7000000000000001}n.strict||(i+="/?"),n.end?i+="$":n.strict&&!i.endsWith("/")&&(i+="(?:/|$)");const s=new RegExp(i,n.sensitive?"":"i");function l(p){const c=p.match(s),u={};if(!c)return null;for(let h=1;h<c.length;h++){const f=c[h]||"",w=r[h-1];u[w.name]=f&&w.repeatable?f.split("/"):f}return u}function a(p){let c="",u=!1;for(const h of e){(!u||!c.endsWith("/"))&&(c+="/"),u=!1;for(const f of h)if(f.type===0)c+=f.value;else if(f.type===1){const{value:w,repeatable:k,optional:z}=f,O=w in p?p[w]:"";if(qe(O)&&!k)throw new Error(`Provided param "${w}" is an array but it is not repeatable (* or + modifiers)`);const E=qe(O)?O.join("/"):O;if(!E)if(z)h.length<2&&(c.endsWith("/")?c=c.slice(0,-1):u=!0);else throw new Error(`Missing required param "${w}"`);c+=E}}return c||"/"}return{re:s,score:o,keys:r,parse:l,stringify:a}}function _c(e,t){let n=0;for(;n<e.length&&n<t.length;){const o=t[n]-e[n];if(o)return o;n++}return e.length<t.length?e.length===1&&e[0]===80?-1:1:e.length>t.length?t.length===1&&t[0]===80?1:-1:0}function is(e,t){let n=0;const o=e.score,i=t.score;for(;n<o.length&&n<i.length;){const r=_c(o[n],i[n]);if(r)return r;n++}if(Math.abs(i.length-o.length)===1){if(Ti(o))return 1;if(Ti(i))return-1}return i.length-o.length}function Ti(e){const t=e[e.length-1];return e.length>0&&t[t.length-1]<0}const yc={type:0,value:""},wc=/[a-zA-Z0-9_]/;function Cc(e){if(!e)return[[]];if(e==="/")return[[yc]];if(!e.startsWith("/"))throw new Error(`Invalid path "${e}"`);function t(f){throw new Error(`ERR (${n})/"${p}": ${f}`)}let n=0,o=n;const i=[];let r;function s(){r&&i.push(r),r=[]}let l=0,a,p="",c="";function u(){p&&(n===0?r.push({type:0,value:p}):n===1||n===2||n===3?(r.length>1&&(a==="*"||a==="+")&&t(`A repeatable param (${p}) must be alone in its segment. eg: '/:ids+.`),r.push({type:1,value:p,regexp:c,repeatable:a==="*"||a==="+",optional:a==="*"||a==="?"})):t("Invalid state to consume buffer"),p="")}function h(){p+=a}for(;l<e.length;){if(a=e[l++],a==="\\"&&n!==2){o=n,n=4;continue}switch(n){case 0:a==="/"?(p&&u(),s()):a===":"?(u(),n=1):h();break;case 4:h(),n=o;break;case 1:a==="("?n=2:wc.test(a)?h():(u(),n=0,a!=="*"&&a!=="?"&&a!=="+"&&l--);break;case 2:a===")"?c[c.length-1]=="\\"?c=c.slice(0,-1)+a:n=3:c+=a;break;case 3:u(),n=0,a!=="*"&&a!=="?"&&a!=="+"&&l--,c="";break;default:t("Unknown state");break}}return n===2&&t(`Unfinished custom RegExp for param "${p}"`),u(),s(),i}function kc(e,t,n){const o=xc(Cc(e.path),n),i=Y(o,{record:e,parent:t,children:[],alias:[]});return t&&!i.record.aliasOf==!t.record.aliasOf&&t.children.push(i),i}function Sc(e,t){const n=[],o=new Map;t=Li({strict:!1,end:!0,sensitive:!1},t);function i(u){return o.get(u)}function r(u,h,f){const w=!f,k=Ii(u);k.aliasOf=f&&f.record;const z=Li(t,u),O=[k];if("alias"in u){const L=typeof u.alias=="string"?[u.alias]:u.alias;for(const ee of L)O.push(Ii(Y({},k,{components:f?f.record.components:k.components,path:ee,aliasOf:f?f.record:k})))}let E,B;for(const L of O){const{path:ee}=L;if(h&&ee[0]!=="/"){const ge=h.record.path,oe=ge[ge.length-1]==="/"?"":"/";L.path=h.record.path+(ee&&oe+ee)}if(E=kc(L,h,z),f?f.alias.push(E):(B=B||E,B!==E&&B.alias.push(E),w&&u.name&&!Ei(E)&&s(u.name)),rs(E)&&a(E),k.children){const ge=k.children;for(let oe=0;oe<ge.length;oe++)r(ge[oe],E,f&&f.children[oe])}f=f||E}return B?()=>{s(B)}:nn}function s(u){if(ns(u)){const h=o.get(u);h&&(o.delete(u),n.splice(n.indexOf(h),1),h.children.forEach(s),h.alias.forEach(s))}else{const h=n.indexOf(u);h>-1&&(n.splice(h,1),u.record.name&&o.delete(u.record.name),u.children.forEach(s),u.alias.forEach(s))}}function l(){return n}function a(u){const h=Mc(u,n);n.splice(h,0,u),u.record.name&&!Ei(u)&&o.set(u.record.name,u)}function p(u,h){let f,w={},k,z;if("name"in u&&u.name){if(f=o.get(u.name),!f)throw Nt(1,{location:u});z=f.record.name,w=Y(Ri(h.params,f.keys.filter(B=>!B.optional).concat(f.parent?f.parent.keys.filter(B=>B.optional):[]).map(B=>B.name)),u.params&&Ri(u.params,f.keys.map(B=>B.name))),k=f.stringify(w)}else if(u.path!=null)k=u.path,f=n.find(B=>B.re.test(k)),f&&(w=f.parse(k),z=f.record.name);else{if(f=h.name?o.get(h.name):n.find(B=>B.re.test(h.path)),!f)throw Nt(1,{location:u,currentLocation:h});z=f.record.name,w=Y({},h.params,u.params),k=f.stringify(w)}const O=[];let E=f;for(;E;)O.unshift(E.record),E=E.parent;return{name:z,path:k,params:w,matched:O,meta:Pc(O)}}e.forEach(u=>r(u));function c(){n.length=0,o.clear()}return{addRoute:r,resolve:p,removeRoute:s,clearRoutes:c,getRoutes:l,getRecordMatcher:i}}function Ri(e,t){const n={};for(const o of t)o in e&&(n[o]=e[o]);return n}function Ii(e){const t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:Ac(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,"mods",{value:{}}),t}function Ac(e){const t={},n=e.props||!1;if("component"in e)t.default=n;else for(const o in e.components)t[o]=typeof n=="object"?n[o]:n;return t}function Ei(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function Pc(e){return e.reduce((t,n)=>Y(t,n.meta),{})}function Li(e,t){const n={};for(const o in e)n[o]=o in t?t[o]:e[o];return n}function Mc(e,t){let n=0,o=t.length;for(;n!==o;){const r=n+o>>1;is(e,t[r])<0?o=r:n=r+1}const i=Tc(e);return i&&(o=t.lastIndexOf(i,o-1)),o}function Tc(e){let t=e;for(;t=t.parent;)if(rs(t)&&is(e,t)===0)return t}function rs({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function Rc(e){const t={};if(e===""||e==="?")return t;const o=(e[0]==="?"?e.slice(1):e).split("&");for(let i=0;i<o.length;++i){const r=o[i].replace(Qr," "),s=r.indexOf("="),l=dn(s<0?r:r.slice(0,s)),a=s<0?null:dn(r.slice(s+1));if(l in t){let p=t[l];qe(p)||(p=t[l]=[p]),p.push(a)}else t[l]=a}return t}function Oi(e){let t="";for(let n in e){const o=e[n];if(n=Qa(n),o==null){o!==void 0&&(t+=(t.length?"&":"")+n);continue}(qe(o)?o.map(r=>r&&mo(r)):[o&&mo(o)]).forEach(r=>{r!==void 0&&(t+=(t.length?"&":"")+n,r!=null&&(t+="="+r))})}return t}function Ic(e){const t={};for(const n in e){const o=e[n];o!==void 0&&(t[n]=qe(o)?o.map(i=>i==null?null:""+i):o==null?o:""+o)}return t}const Ec=Symbol(""),Fi=Symbol(""),Un=Symbol(""),Bo=Symbol(""),vo=Symbol("");function qt(){let e=[];function t(o){return e.push(o),()=>{const i=e.indexOf(o);i>-1&&e.splice(i,1)}}function n(){e=[]}return{add:t,list:()=>e.slice(),reset:n}}function ft(e,t,n,o,i,r=s=>s()){const s=o&&(o.enterCallbacks[i]=o.enterCallbacks[i]||[]);return()=>new Promise((l,a)=>{const p=h=>{h===!1?a(Nt(4,{from:n,to:t})):h instanceof Error?a(h):mc(h)?a(Nt(2,{from:t,to:h})):(s&&o.enterCallbacks[i]===s&&typeof h=="function"&&s.push(h),l())},c=r(()=>e.call(o&&o.instances[i],t,n,p));let u=Promise.resolve(c);e.length<3&&(u=u.then(p)),u.catch(h=>a(h))})}function io(e,t,n,o,i=r=>r()){const r=[];for(const s of e)for(const l in s.components){let a=s.components[l];if(!(t!=="beforeRouteEnter"&&!s.instances[l]))if(Wr(a)){const c=(a.__vccOpts||a)[t];c&&r.push(ft(c,n,o,s,l,i))}else{let p=a();r.push(()=>p.then(c=>{if(!c)throw new Error(`Couldn't resolve component "${l}" at "${s.path}"`);const u=$a(c)?c.default:c;s.mods[l]=c,s.components[l]=u;const f=(u.__vccOpts||u)[t];return f&&ft(f,n,o,s,l,i)()}))}}return r}function zi(e){const t=Ge(Un),n=Ge(Bo),o=be(()=>{const a=G(e.to);return t.resolve(a)}),i=be(()=>{const{matched:a}=o.value,{length:p}=a,c=a[p-1],u=n.matched;if(!c||!u.length)return-1;const h=u.findIndex(jt.bind(null,c));if(h>-1)return h;const f=Di(a[p-2]);return p>1&&Di(c)===f&&u[u.length-1].path!==f?u.findIndex(jt.bind(null,a[p-2])):h}),r=be(()=>i.value>-1&&Dc(n.params,o.value.params)),s=be(()=>i.value>-1&&i.value===n.matched.length-1&&es(n.params,o.value.params));function l(a={}){if(zc(a)){const p=t[G(e.replace)?"replace":"push"](G(e.to)).catch(nn);return e.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>p),p}return Promise.resolve()}return{route:o,href:be(()=>o.value.href),isActive:r,isExactActive:s,navigate:l}}function Lc(e){return e.length===1?e[0]:e}const Oc=ye({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:zi,setup(e,{slots:t}){const n=$n(zi(e)),{options:o}=Ge(Un),i=be(()=>({[Hi(e.activeClass,o.linkActiveClass,"router-link-active")]:n.isActive,[Hi(e.exactActiveClass,o.linkExactActiveClass,"router-link-exact-active")]:n.isExactActive}));return()=>{const r=t.default&&Lc(t.default(n));return e.custom?r:Gr("a",{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:i.value},r)}}}),Fc=Oc;function zc(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){const t=e.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(t))return}return e.preventDefault&&e.preventDefault(),!0}}function Dc(e,t){for(const n in t){const o=t[n],i=e[n];if(typeof o=="string"){if(o!==i)return!1}else if(!qe(i)||i.length!==o.length||o.some((r,s)=>r!==i[s]))return!1}return!0}function Di(e){return e?e.aliasOf?e.aliasOf.path:e.path:""}const Hi=(e,t,n)=>e??t??n,Hc=ye({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(e,{attrs:t,slots:n}){const o=Ge(vo),i=be(()=>e.route||o.value),r=Ge(Fi,0),s=be(()=>{let p=G(r);const{matched:c}=i.value;let u;for(;(u=c[p])&&!u.components;)p++;return p}),l=be(()=>i.value.matched[s.value]);xn(Fi,be(()=>s.value+1)),xn(Ec,l),xn(vo,i);const a=he();return vt(()=>[a.value,l.value,e.name],([p,c,u],[h,f,w])=>{c&&(c.instances[u]=p,f&&f!==c&&p&&p===h&&(c.leaveGuards.size||(c.leaveGuards=f.leaveGuards),c.updateGuards.size||(c.updateGuards=f.updateGuards))),p&&c&&(!f||!jt(c,f)||!h)&&(c.enterCallbacks[u]||[]).forEach(k=>k(p))},{flush:"post"}),()=>{const p=i.value,c=e.name,u=l.value,h=u&&u.components[c];if(!h)return $i(n.default,{Component:h,route:p});const f=u.props[c],w=f?f===!0?p.params:typeof f=="function"?f(p):f:null,z=Gr(h,Y({},w,t,{onVnodeUnmounted:O=>{O.component.isUnmounted&&(u.instances[c]=null)},ref:a}));return $i(n.default,{Component:z,route:p})||z}}});function $i(e,t){if(!e)return null;const n=e(t);return n.length===1?n[0]:n}const $c=Hc;function Bc(e){const t=Sc(e.routes,e),n=e.parseQuery||Rc,o=e.stringifyQuery||Oi,i=e.history,r=qt(),s=qt(),l=qt(),a=Gs(pt);let p=pt;Ot&&e.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const c=no.bind(null,v=>""+v),u=no.bind(null,Ya),h=no.bind(null,dn);function f(v,R){let M,F;return ns(v)?(M=t.getRecordMatcher(v),F=R):F=v,t.addRoute(F,M)}function w(v){const R=t.getRecordMatcher(v);R&&t.removeRoute(R)}function k(){return t.getRoutes().map(v=>v.record)}function z(v){return!!t.getRecordMatcher(v)}function O(v,R){if(R=Y({},R||a.value),typeof v=="string"){const m=oo(n,v,R.path),b=t.resolve({path:m.path},R),_=i.createHref(m.fullPath);return Y(m,b,{params:h(b.params),hash:dn(m.hash),redirectedFrom:void 0,href:_})}let M;if(v.path!=null)M=Y({},v,{path:oo(n,v.path,R.path).path});else{const m=Y({},v.params);for(const b in m)m[b]==null&&delete m[b];M=Y({},v,{params:u(m)}),R.params=u(R.params)}const F=t.resolve(M,R),se=v.hash||"";F.params=c(h(F.params));const d=tc(o,Y({},v,{hash:Xa(se),path:F.path})),g=i.createHref(d);return Y({fullPath:d,hash:se,query:o===Oi?Ic(v.query):v.query||{}},F,{redirectedFrom:void 0,href:g})}function E(v){return typeof v=="string"?oo(n,v,a.value.path):Y({},v)}function B(v,R){if(p!==v)return Nt(8,{from:R,to:v})}function L(v){return oe(v)}function ee(v){return L(Y(E(v),{replace:!0}))}function ge(v){const R=v.matched[v.matched.length-1];if(R&&R.redirect){const{redirect:M}=R;let F=typeof M=="function"?M(v):M;return typeof F=="string"&&(F=F.includes("?")||F.includes("#")?F=E(F):{path:F},F.params={}),Y({query:v.query,hash:v.hash,params:F.path!=null?{}:v.params},F)}}function oe(v,R){const M=p=O(v),F=a.value,se=v.state,d=v.force,g=v.replace===!0,m=ge(M);if(m)return oe(Y(E(m),{state:typeof m=="object"?Y({},se,m.state):se,force:d,replace:g}),R||M);const b=M;b.redirectedFrom=R;let _;return!d&&nc(o,F,M)&&(_=Nt(16,{to:b,from:F}),We(F,F,!0,!1)),(_?Promise.resolve(_):Me(b,F)).catch(x=>rt(x)?rt(x,2)?x:ut(x):J(x,b,F)).then(x=>{if(x){if(rt(x,2))return oe(Y({replace:g},E(x.to),{state:typeof x.to=="object"?Y({},se,x.to.state):se,force:d}),R||b)}else x=U(b,F,!0,g,se);return Ne(b,F,x),x})}function He(v,R){const M=B(v,R);return M?Promise.reject(M):Promise.resolve()}function je(v){const R=It.values().next().value;return R&&typeof R.runWithContext=="function"?R.runWithContext(v):v()}function Me(v,R){let M;const[F,se,d]=Vc(v,R);M=io(F.reverse(),"beforeRouteLeave",v,R);for(const m of F)m.leaveGuards.forEach(b=>{M.push(ft(b,v,R))});const g=He.bind(null,v,R);return M.push(g),$e(M).then(()=>{M=[];for(const m of r.list())M.push(ft(m,v,R));return M.push(g),$e(M)}).then(()=>{M=io(se,"beforeRouteUpdate",v,R);for(const m of se)m.updateGuards.forEach(b=>{M.push(ft(b,v,R))});return M.push(g),$e(M)}).then(()=>{M=[];for(const m of d)if(m.beforeEnter)if(qe(m.beforeEnter))for(const b of m.beforeEnter)M.push(ft(b,v,R));else M.push(ft(m.beforeEnter,v,R));return M.push(g),$e(M)}).then(()=>(v.matched.forEach(m=>m.enterCallbacks={}),M=io(d,"beforeRouteEnter",v,R,je),M.push(g),$e(M))).then(()=>{M=[];for(const m of s.list())M.push(ft(m,v,R));return M.push(g),$e(M)}).catch(m=>rt(m,8)?m:Promise.reject(m))}function Ne(v,R,M){l.list().forEach(F=>je(()=>F(v,R,M)))}function U(v,R,M,F,se){const d=B(v,R);if(d)return d;const g=R===pt,m=Ot?history.state:{};M&&(F||g?i.replace(v.fullPath,Y({scroll:g&&m&&m.scroll},se)):i.push(v.fullPath,se)),a.value=v,We(v,R,M,g),ut()}let K;function re(){K||(K=i.listen((v,R,M)=>{if(!fn.listening)return;const F=O(v),se=ge(F);if(se){oe(Y(se,{replace:!0,force:!0}),F).catch(nn);return}p=F;const d=a.value;Ot&&dc(Si(d.fullPath,M.delta),Kn()),Me(F,d).catch(g=>rt(g,12)?g:rt(g,2)?(oe(Y(E(g.to),{force:!0}),F).then(m=>{rt(m,20)&&!M.delta&&M.type===un.pop&&i.go(-1,!1)}).catch(nn),Promise.reject()):(M.delta&&i.go(-M.delta,!1),J(g,F,d))).then(g=>{g=g||U(F,d,!1),g&&(M.delta&&!rt(g,8)?i.go(-M.delta,!1):M.type===un.pop&&rt(g,20)&&i.go(-1,!1)),Ne(F,d,g)}).catch(nn)}))}let me=qt(),ie=qt(),X;function J(v,R,M){ut(v);const F=ie.list();return F.length?F.forEach(se=>se(v,R,M)):console.error(v),Promise.reject(v)}function ot(){return X&&a.value!==pt?Promise.resolve():new Promise((v,R)=>{me.add([v,R])})}function ut(v){return X||(X=!v,re(),me.list().forEach(([R,M])=>v?M(v):R()),me.reset()),v}function We(v,R,M,F){const{scrollBehavior:se}=e;if(!Ot||!se)return Promise.resolve();const d=!M&&uc(Si(v.fullPath,0))||(F||!M)&&history.state&&history.state.scroll||null;return Ro().then(()=>se(v,R,d)).then(g=>g&&cc(g)).catch(g=>J(g,v,R))}const Te=v=>i.go(v);let Rt;const It=new Set,fn={currentRoute:a,listening:!0,addRoute:f,removeRoute:w,clearRoutes:t.clearRoutes,hasRoute:z,getRoutes:k,resolve:O,options:e,push:L,replace:ee,go:Te,back:()=>Te(-1),forward:()=>Te(1),beforeEach:r.add,beforeResolve:s.add,afterEach:l.add,onError:ie.add,isReady:ot,install(v){const R=this;v.component("RouterLink",Fc),v.component("RouterView",$c),v.config.globalProperties.$router=R,Object.defineProperty(v.config.globalProperties,"$route",{enumerable:!0,get:()=>G(a)}),Ot&&!Rt&&a.value===pt&&(Rt=!0,L(i.location).catch(se=>{}));const M={};for(const se in pt)Object.defineProperty(M,se,{get:()=>a.value[se],enumerable:!0});v.provide(Un,R),v.provide(Bo,dr(M)),v.provide(vo,a);const F=v.unmount;It.add(v),v.unmount=function(){It.delete(v),It.size<1&&(p=pt,K&&K(),K=null,a.value=pt,Rt=!1,X=!1),F()}}};function $e(v){return v.reduce((R,M)=>R.then(()=>je(M)),Promise.resolve())}return fn}function Vc(e,t){const n=[],o=[],i=[],r=Math.max(t.matched.length,e.matched.length);for(let s=0;s<r;s++){const l=t.matched[s];l&&(e.matched.find(p=>jt(p,l))?o.push(l):n.push(l));const a=e.matched[s];a&&(t.matched.find(p=>jt(p,a))||i.push(a))}return[n,o,i]}function Vo(){return Ge(Un)}function ss(e){return Ge(Bo)}const jc={class:"journal-header"},Nc={"aria-label":"Main navigation",class:"tabs-container"},Kc=ye({__name:"AppHeader",setup(e){const t=ss(),n=[{path:"/",label:"Home"},{path:"/biography",label:"Resume"},{path:"/project",label:"Projects"},{path:"/blog",label:"Blogs"},{path:"/album",label:"Album"}],o=i=>i==="/"?t.path==="/":t.path===i||t.path.startsWith(i+"/");return(i,r)=>{const s=Tt("router-link");return I(),$("header",jc,[ne(s,{class:"journal-brand",to:o("/blog")?"/blog":"/"},{default:De(()=>[r[0]||(r[0]=S("span",null,"Blue",-1)),pe(W(o("/blog")?"AI应用思考笔记":"个人网站"),1)]),_:1,__:[0]},8,["to"]),S("nav",Nc,[(I(),$(de,null,Mt(n,l=>ne(s,{key:l.path,to:l.path,class:Ct({active:o(l.path)}),"aria-current":o(l.path)?"page":void 0},{default:De(()=>[pe(W(l.label),1)]),_:2},1032,["to","class","aria-current"])),64))])])}}}),Pe=(e,t)=>{const n=e.__vccOpts||e;for(const[o,i]of t)n[o]=i;return n},Uc=Pe(Kc,[["__scopeId","data-v-90320a9f"]]),Gc={class:"app-layout"},qc={class:"main-content"},Wc=ye({__name:"AppLayout",setup(e){return(t,n)=>{const o=Tt("router-view");return I(),$("div",Gc,[ne(Uc),S("main",qc,[ne(o)])])}}}),Xc=Pe(Wc,[["__scopeId","data-v-fa499c5c"]]),Qc=ye({__name:"App",setup(e){return(t,n)=>(I(),ze(Xc))}}),Jc="/images/myphoto.jpg",Yc="/images/portrait.webp",Zc="/icons/email.png",ed="/icons/github.png",td="/icons/gitee.png",nd="/icons/feishu.png",od="/images/west-lake.webp",id={},rd=Yc+" 900w",sd={class:"page-shell profile-card"};function ld(e,t){return I(),$("div",sd,t[0]||(t[0]=[Nr('<section class="profile" data-v-f0db47d7><div class="identity" data-v-f0db47d7><p class="eyebrow" data-v-f0db47d7>AI Research Student <span data-v-f0db47d7>·</span> ENFJ</p><h1 class="head page-title" data-v-f0db47d7>HaoLan <em data-v-f0db47d7>He</em> <span lang="zh" data-v-f0db47d7>何昊蓝</span></h1><div class="schools" data-v-f0db47d7><a href="https://www.cs.zju.edu.cn/" rel="noopener" target="_blank" data-v-f0db47d7>Zhejiang University <span data-v-f0db47d7>浙江大学</span> ↗</a><a href="https://www.cst.zju.edu.cn/" rel="noopener" target="_blank" data-v-f0db47d7>College of Software <span data-v-f0db47d7>软件学院</span> ↗</a></div></div><div class="sidebar-image" data-v-f0db47d7><img src="'+Jc+'" srcset="'+rd+'" sizes="(max-width: 700px) 36vw, 290px" width="3840" height="5760" alt="何昊蓝" data-v-f0db47d7></div><div class="introduction" data-v-f0db47d7><p data-v-f0db47d7> I graduated from Hangzhou Dianzi University with a degree in Intelligent Science and Technology, ranking <b data-v-f0db47d7>#1</b> in my major and securing a recommended place at Zhejiang University. </p><p data-v-f0db47d7> Currently, I am a graduate student in Artificial Intelligence at the <b data-v-f0db47d7>College of Software, Zhejiang University</b>. My research focuses on <b data-v-f0db47d7>AI Agent</b> and <b data-v-f0db47d7>HCI</b>, with additional interests in <b data-v-f0db47d7>CV</b> and <b data-v-f0db47d7>AR&amp;VR</b>. </p><div class="contacts" data-v-f0db47d7><a href="mailto:haolanhe@hdu.edu.cn" data-v-f0db47d7><img src="'+Zc+'" alt="" data-v-f0db47d7>haolanhe@hdu.edu.cn</a><a href="https://github.com/BLUE-coconut" data-v-f0db47d7><img src="'+ed+'" alt="" data-v-f0db47d7>GitHub</a><a href="https://gitee.com/bluecoconut" data-v-f0db47d7><img src="'+td+'" alt="" data-v-f0db47d7>Gitee</a><button disabled title="Feishu contact unavailable" aria-label="Feishu contact unavailable" data-v-f0db47d7><img src="'+nd+'" alt="" data-v-f0db47d7>Feishu </button></div></div></section><section class="outlook" data-v-f0db47d7><p data-v-f0db47d7> I always aspire to <q data-v-f0db47d7>build valuable, warm products and technologies that truly serve people.</q></p><img src="'+od+'" width="2172" height="724" alt="杭州西湖蓝色版画" data-v-f0db47d7></section><address data-v-f0db47d7><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" data-v-f0db47d7><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" data-v-f0db47d7></path><circle cx="12" cy="10" r="3" data-v-f0db47d7></circle></svg><span data-v-f0db47d7><span lang="zh-CN" data-v-f0db47d7>浙江大学西溪校区 · 艺术与考古图像数据实验室</span><br data-v-f0db47d7> Xixi Campus, Zhejiang University, 148 Tianmushan Road, Xihu District, Hangzhou 310028, China </span></address>',3)]))}const ad=Pe(id,[["render",ld],["__scopeId","data-v-f0db47d7"]]),cd={},dd={class:"page-shell resume"};function ud(e,t){return I(),$("div",dd,t[0]||(t[0]=[Nr('<header class="page-heading" data-v-e761e1ab><div data-v-e761e1ab><p class="eyebrow" data-v-e761e1ab>Curriculum Vitae</p><h1 class="page-title" data-v-e761e1ab>Haolan <em data-v-e761e1ab>He</em> <span data-v-e761e1ab>何昊蓝</span></h1></div><address data-v-e761e1ab><a href="mailto:haolanhe@hdu.edu.cn" data-v-e761e1ab>haolanhe@hdu.edu.cn ↗</a><p data-v-e761e1ab> Hangzhou Dianzi University, No.1158, the 2nd Street in Baiyang Street, Hangzhou Economic Development Zone, Hangzhou, China </p></address></header><div class="resume__columns" data-v-e761e1ab><div class="resume__main" data-v-e761e1ab><section class="resume__section resume__summary" data-v-e761e1ab><div class="resume__content" data-v-e761e1ab><div class="resume__section-title" data-v-e761e1ab><span class="section-number" data-v-e761e1ab>01</span><h2 data-v-e761e1ab>Professional Summary</h2></div><div class="other" data-v-e761e1ab><div class="other-info" data-v-e761e1ab><p data-v-e761e1ab> Computer science learner and resercher. Researching interests include artificial intellegence, computer vision and human computer interaction. </p></div></div></div></section><section class="resume__section resume__summary" data-v-e761e1ab><div class="resume__content" data-v-e761e1ab><div class="resume__section-title" data-v-e761e1ab><span class="section-number" data-v-e761e1ab>02</span><h2 data-v-e761e1ab>Education</h2></div><div class="xp-item" data-v-e761e1ab><div class="xp-job" data-v-e761e1ab>HangzhouDianzi University, Zhuoyue Honors College</div><span data-v-e761e1ab>Undergraduate</span><div class="xp-date" data-v-e761e1ab>Sept. 2021 – June 2025</div><div class="xp-detail" data-v-e761e1ab><ul data-v-e761e1ab><li data-v-e761e1ab>Major: Intelligent science and technology</li><li data-v-e761e1ab>GPA: 4.79/5.0</li><li data-v-e761e1ab>Rank: 1/114</li></ul></div></div><div class="xp-item" data-v-e761e1ab><div class="xp-job" data-v-e761e1ab>Zhejiang University</div><span data-v-e761e1ab>Master</span><div class="xp-date" data-v-e761e1ab>Pre-admission for Recommended Exemption</div><div class="xp-detail" data-v-e761e1ab><ul data-v-e761e1ab><li data-v-e761e1ab>Major: Artificial intellegence</li></ul></div></div></div></section><section class="resume__section resume__experience" data-v-e761e1ab><div class="resume__content" data-v-e761e1ab><div class="resume__section-title" data-v-e761e1ab><span class="section-number" data-v-e761e1ab>03</span><h2 data-v-e761e1ab>Researches</h2></div><div class="xp-item" data-v-e761e1ab><div class="xp-job" data-v-e761e1ab> Interactive Fusion and Correlation Network for Three-Modal Images Few-Shot Semantic Segmentation </div><div class="xp-detail" data-v-e761e1ab><b data-v-e761e1ab>Haolan He</b>; Xianguo Dong; Xiaofei Zhou; Bo Wang; Jiyong Zhang; <ul data-v-e761e1ab><li data-v-e761e1ab> Published in IEEE Signal Processing Letters, 2024 [<a href="https://ieeexplore.ieee.org/document/10669915/authors#authors" data-v-e761e1ab>Paper</a>] [<a href="https://github.com/BLUE-coconut/Fewshot-VDT" data-v-e761e1ab>Code</a>] </li></ul></div></div><div class="xp-item" data-v-e761e1ab><div class="xp-job" data-v-e761e1ab> Efficient Object Detection Based on Multimodal Remote Sensing Images <small data-v-e761e1ab>, &quot;Xinmiao&quot; Talents Plan of Zhejiang Province</small></div><div class="xp-detail" data-v-e761e1ab><b data-v-e761e1ab>Project Leader</b><div class="xp-date" data-v-e761e1ab>ongoing</div></div></div></div></section><section class="resume__section resume__experience" data-v-e761e1ab><div class="resume__content" data-v-e761e1ab><div class="resume__section-title" data-v-e761e1ab><span class="section-number" data-v-e761e1ab>04</span><h2 data-v-e761e1ab>Scholarships &amp; Awards</h2></div><div class="xp-item" data-v-e761e1ab><ul data-v-e761e1ab><li class="list-item" data-v-e761e1ab> National Scholarships, <span class="date" data-v-e761e1ab>2024</span></li><li class="list-item" data-v-e761e1ab> Zhejiang Provincial Government Scholarship, <span class="date" data-v-e761e1ab>2023</span></li><li class="list-item" data-v-e761e1ab> Zhejiang Provincial Government Scholarship, <span class="date" data-v-e761e1ab>2022</span></li><li class="list-item" data-v-e761e1ab> Outstanding Individual of the 19th Asian Games, <span class="date" data-v-e761e1ab>2024</span></li></ul></div></div></section></div><div class="resume__side" data-v-e761e1ab><section class="resume__section resume__skills" data-v-e761e1ab><div class="resume__content" data-v-e761e1ab><div class="resume__section-title" data-v-e761e1ab><span class="section-number" data-v-e761e1ab>05</span><h2 data-v-e761e1ab>Skills</h2></div><div class="resume__text" data-v-e761e1ab><div class="extra" data-v-e761e1ab><div class="extra-info" data-v-e761e1ab>Python</div><div class="extra-details" data-v-e761e1ab><div class="extra-details__progress" style="width:95%;" data-v-e761e1ab></div></div></div><div class="extra" data-v-e761e1ab><div class="extra-info" data-v-e761e1ab>Deeplearning<br data-v-e761e1ab><small data-v-e761e1ab>ML · DL · CV · NLP</small></div><div class="extra-details" data-v-e761e1ab><div class="extra-details__progress" style="width:80%;" data-v-e761e1ab></div></div></div><div class="extra" data-v-e761e1ab><div class="extra-info" data-v-e761e1ab> AI framework<br data-v-e761e1ab><small data-v-e761e1ab>Pytorch · Tensflow · Mindspore · Paddle</small></div><div class="extra-details" data-v-e761e1ab><div class="extra-details__progress" style="width:75%;" data-v-e761e1ab></div></div></div><div class="extra" data-v-e761e1ab><div class="extra-info" data-v-e761e1ab>HTML</div><div class="extra-details" data-v-e761e1ab><div class="extra-details__progress" style="width:90%;" data-v-e761e1ab></div></div></div><div class="extra" data-v-e761e1ab><div class="extra-info" data-v-e761e1ab>CSS</div><div class="extra-details" data-v-e761e1ab><div class="extra-details__progress" style="width:75%;" data-v-e761e1ab></div></div></div><div class="extra" data-v-e761e1ab><div class="extra-info" data-v-e761e1ab>JavaScript<br data-v-e761e1ab><small data-v-e761e1ab>React · Vue</small></div><div class="extra-details" data-v-e761e1ab><div class="extra-details__progress" style="width:50%;" data-v-e761e1ab></div></div></div><div class="extra" data-v-e761e1ab><div class="extra-info" data-v-e761e1ab>IOS Development</div><div class="extra-details" data-v-e761e1ab><div class="extra-details__progress" style="width:15%;" data-v-e761e1ab></div></div></div></div></div></section><section class="resume__section resume__languages" data-v-e761e1ab><div class="resume__content" data-v-e761e1ab><div class="resume__section-title" data-v-e761e1ab><span class="section-number" data-v-e761e1ab>06</span><h2 data-v-e761e1ab>Languages</h2></div><div class="extra" data-v-e761e1ab><div class="extra-info" data-v-e761e1ab>Chinese <small data-v-e761e1ab>(native)</small></div><div class="extra-details" data-v-e761e1ab><div class="extra-details__progress" style="width:100%;" data-v-e761e1ab></div></div></div><div class="extra" data-v-e761e1ab><div class="extra-info" data-v-e761e1ab>English <small data-v-e761e1ab>(IELTS 7.5)</small></div><div class="extra-details" data-v-e761e1ab><div class="extra-details__progress" style="width:80%;" data-v-e761e1ab></div></div></div></div></section></div></div>',2)]))}const pd=Pe(cd,[["render",ud],["__scopeId","data-v-e761e1ab"]]),ls=[{id:"ai-app",name:"AI 应用干货",icon:"✨",color:"#3498db",order:1,description:"Claude Code 高阶技巧、Agent Team 实操与日常 AI 提效记录"},{id:"llm-agent",name:"LLM & Agent",icon:"🧠",color:"#9b59b6",order:2,description:"RAG、MCP、KV Cache、Harness 等大模型与 Agent 底层原理"},{id:"rl",name:"强化学习",icon:"🎯",color:"#16a085",order:3,description:"MDP、策略分类、马尔可夫过程等强化学习核心概念"},{id:"dev-basics",name:"各类开发&计算机基础",icon:"💻",color:"#e67e22",order:4,description:"Dart、Flutter、Unity XR 等工程实践笔记"},{id:"english",name:"英语学习",icon:"📚",color:"#e74c3c",order:5,description:"雅思备考经验与英语学习方法论"}],En=[{id:"codex-tips",categoryId:"ai-app",column:"AI Workflows",issue:"02",title:"长周期项目中的8个codex实用技巧",highlight:"codex",description:"这篇文章分享我在这类项目里常用的 8 个 Codex 技巧，从项目文件的整理、方案讨论和会话管理，讲到怎么把汇报 PPT 的制作流程写成 Skill，以及最近在用的 Demo 剪辑和配音方法。",coverImage:"/images/blog/codex-tips/cover.webp",updateTime:"2026-12-27",readTime:"12 min",tags:["Codex","工作流","Skill"],htmlPath:"./ai-app/codex-tips.html"},{id:"claude-code-tips",illustration:0,categoryId:"ai-app",title:"Claude Code 高阶实用技巧",description:"/rewind、/rename、/statusline、/compact、/stats 等 6 个让 Claude Code 日常体验明显提升的高阶技巧。",coverImage:"/images/blog/claude-code-tips.png",updateTime:"2026-06-29",readTime:"12 min",tags:["Claude Code","AI 提效","工作流"],htmlPath:"./ai-app/claude-code-tips.html"},{id:"agent-team",illustration:3,categoryId:"ai-app",title:"Agent Team 使用实录",description:"OpenClaw SubAgent、Claude Agent Team、claude-code-bridge 三种多 Agent 协作方案实操对比。",coverImage:"/images/blog/agent-team.png",updateTime:"2026-03-08",readTime:"15 min",tags:["SubAgent","Agent Team","ccb"],htmlPath:"./ai-app/agent-team.html"},{id:"skydive",categoryId:"llm-agent",column:"Human-AI Interaction",issue:"01",title:"从自主执行到实时协作，Skydive 改变了什么？",highlight:"Skydive",description:"我整理一批资料时，可以把任务交给 Agent，等它做完再检查。可要是我正填着一份表，只想让它帮忙补几项，就得看着它填到哪儿，才能接着往下做。",coverImage:"/images/blog/skydive/cover.webp",updateTime:"2026-12-20",readTime:"8 min",tags:["Skydive","GUI Agent","人机交互"],htmlPath:"./llm-agent/skydive.html"},{id:"rag-concepts",illustration:7,categoryId:"llm-agent",title:"RAG 基本概念",description:"RAG 理论、数据爬取与预处理、向量存储与检索、RAG 链构造与测试优化的完整笔记。",coverImage:"/images/blog/rag-concepts.png",updateTime:"2025-09-20",readTime:"25 min",tags:["RAG","Embedding","向量检索"],htmlPath:"./llm-agent/rag-concepts.html"},{id:"mcp-cli-skill-plugin",illustration:2,categoryId:"llm-agent",title:"MCP & CLI & Skill & Plugin 概念原理辨析",description:"Claude Code 能力组合的四种机制：MCP、CLI、Skill、Plugin 的概念、原理与对比。",coverImage:"/images/blog/mcpcliskillplugin.png",updateTime:"2026-04-15",readTime:"18 min",tags:["MCP","Skill","Plugin"],htmlPath:"./llm-agent/mcp-cli-skill-plugin.html"},{id:"kv-cache",illustration:1,categoryId:"llm-agent",title:"缓存命中率 & KV Cache",description:"KV Cache（机制层）、Prefix Cache（工程层）、缓存命中率（指标层）三个层次的概念辨析。",coverImage:"/images/blog/kvcache.jpg",updateTime:"2026-05-15",readTime:"22 min",tags:["KV Cache","Prefix Cache","成本优化"],htmlPath:"./llm-agent/kv-cache.html"},{id:"harness-intro",illustration:4,categoryId:"llm-agent",title:"Harness 导论：从 LLM 到 Agent Harness",description:"从 Prompt Engineering 到 Context Engineering 再到 Harness Engineering 的方法论演进。",coverImage:"/images/blog/Harness.png",updateTime:"2026-02-20",readTime:"20 min",tags:["Harness","Agent","工程化"],htmlPath:"./llm-agent/harness-intro.html"},{id:"rl-basics",illustration:6,categoryId:"rl",title:"强化学习基础概念与分类",description:"强化学习定义、智能体要素、与监督学习的区别，以及 Model-Free / On-Policy / Policy-Based 等分类。",coverImage:"/images/blog/RL.png",updateTime:"2025-09-28",readTime:"18 min",tags:["MDP","策略","价值函数"],htmlPath:"./reinforcement-learning/rl-basics.html"},{id:"markov-process",illustration:5,categoryId:"rl",title:"马尔可夫过程",description:"从马尔可夫性到马尔可夫链、奖励过程，再到马尔可夫决策过程（MDP）的完整数学框架。",coverImage:"/images/blog/markov-process.png",updateTime:"2025-09-30",readTime:"16 min",tags:["MDP","Bellman","价值函数"],htmlPath:"./reinforcement-learning/markov-process.html"},{id:"dart",illustration:9,categoryId:"dev-basics",title:"Dart 语言核心要点",description:"Dart 变量定义（var / dynamic / final / const）、异步编程（Future / async / await）的核心要点。",coverImage:"/images/blog/Dart.jpg",updateTime:"2025-08-18",readTime:"15 min",tags:["Dart","异步编程","Flutter"],htmlPath:"./dev-basics/dart.html"},{id:"flutter",illustration:8,categoryId:"dev-basics",title:"Flutter 跨平台开发笔记",description:"Widget 四棵树、状态管理、路由管理、Key 原理、Provider 状态共享等 Flutter 核心模块。",coverImage:"/images/blog/Flutter.png",updateTime:"2025-08-25",readTime:"22 min",tags:["Flutter","Widget","Provider"],htmlPath:"./dev-basics/flutter.html"},{id:"unity-xr",illustration:10,categoryId:"dev-basics",title:"Unity XR 开发笔记",description:"XRI（XR Interaction Toolkit）、Input System、物理模拟的 Unity XR 开发核心模块笔记。",coverImage:"/images/blog/unity-xr.png",updateTime:"2025-04-25",readTime:"15 min",tags:["Unity","OpenXR","XRI"],htmlPath:"./dev-basics/unity-xr.html"},{id:"ielts",illustration:11,categoryId:"english",title:"雅思备考经验分享",description:"听力、阅读、写作、口语四科的备考方法与应试技巧总结。",coverImage:"/images/blog/IELTS.jpg",updateTime:"2023-04-25",readTime:"12 min",tags:["IELTS","English","备考"],htmlPath:"./english/ielts.html"}];function as(e){return ls.find(t=>t.id===e)}function jo(e){return e.column??as(e.categoryId)?.name}function cs(e){return En.filter(t=>t.categoryId===e).sort((t,n)=>n.updateTime.localeCompare(t.updateTime))}function gd(){return[...En].sort((e,t)=>t.updateTime.localeCompare(e.updateTime))}function hd(e,t){const n=cs(e),o=n.findIndex(i=>i.id===t);return{prev:o>0?n[o-1]:null,next:o>=0&&o<n.length-1?n[o+1]:null}}const fd={class:"journal-title"},md=ye({__name:"JournalTitle",props:{post:{}},setup(e){const t=e,n=be(()=>t.post.title.split(t.post.highlight??""));return(o,i)=>(I(),$("h1",fd,[o.post.highlight&&n.value.length===2?(I(),$(de,{key:0},[S("span",null,W(n.value[0]),1),S("em",{class:Ct({"before-han":new RegExp("^\\p{Script=Han}","u").test(n.value[1]??"")})},W(o.post.highlight),3),pe(W(n.value[1]),1)],64)):(I(),$(de,{key:1},[pe(W(o.post.title),1)],64))]))}}),ds=Pe(md,[["__scopeId","data-v-91e8f849"]]),bd={class:"post-meta"},vd={key:0},xd=["datetime"],_d={key:1},yd={key:1},wd={class:"entry-foot"},Cd={class:"column-tag"},kd={class:"read"},Sd=["src"],Ad=ye({__name:"BlogCard",props:{post:{},featured:{type:Boolean}},setup(e){return(t,n)=>{const o=Tt("router-link");return I(),ze(o,{class:Ct(["entry",{featured:t.featured}]),to:`/blog/${t.post.categoryId}/${t.post.id}`},{default:De(()=>[S("div",bd,[t.featured?(I(),$("strong",vd,"最新文章")):fe("",!0),S("time",{datetime:t.post.updateTime},W(t.post.updateTime.replace(/-/g,".")),9,xd),t.post.readTime?(I(),$("span",_d,W(t.post.readTime),1)):fe("",!0)]),t.featured?(I(),ze(ds,{key:0,post:t.post},null,8,["post"])):(I(),$("h2",yd,W(t.post.title),1)),S("p",null,W(t.post.description),1),S("div",wd,[S("span",Cd,W(G(jo)(t.post)),1),S("span",kd,[t.featured?(I(),$(de,{key:0},[pe("阅读全文")],64)):fe("",!0),n[0]||(n[0]=S("svg",{width:"24",height:"16",viewBox:"0 0 24 16","aria-hidden":"true"},[S("path",{d:"M1 8H22M15 1l7 7-7 7",fill:"none",stroke:"currentColor","stroke-width":"1.6"})],-1))])]),t.post.illustration!=null?(I(),$("div",{key:2,class:"art spot",style:pn({backgroundPosition:`${t.post.illustration%4*100/3}% ${Math.floor(t.post.illustration/4)*50}%`}),"aria-hidden":"true"},null,4)):t.post.coverImage?(I(),$("img",{key:3,class:"art",src:t.post.coverImage,alt:""},null,8,Sd)):fe("",!0)]),_:1},8,["class","to"])}}}),Bi=Pe(Ad,[["__scopeId","data-v-65ea7f74"]]),Pd={class:"blog-page"},Md={class:"archive-bar"},Td={"aria-label":"文章分类",class:"topics"},Rd={class:"search"},Id=["value"],Ed={class:"archive","aria-label":"文章列表"},Ld={key:1,class:"empty",role:"status"},Od=ye({__name:"BlogView",props:{categoryId:{}},setup(e){const t=e,n=ss(),o=Vo(),i=[...ls].sort((c,u)=>c.order-u.order),r=be(()=>String(n.query.q??""));function s(c){const u=c.target.value;o.replace({query:{...n.query,q:u||void 0}})}const l=be(()=>{const c=t.categoryId?cs(t.categoryId):gd(),u=r.value.trim().toLowerCase();return c.filter(h=>[h.title,h.description,jo(h),...h.tags??[]].join(" ").toLowerCase().includes(u))}),a=be(()=>!t.categoryId&&!r.value.trim()?l.value[0]:void 0),p=be(()=>a.value?l.value.slice(1):l.value);return(c,u)=>{const h=Tt("router-link");return I(),$("div",Pd,[a.value?(I(),ze(Bi,{key:0,post:a.value,featured:""},null,8,["post"])):fe("",!0),S("div",Md,[S("nav",Td,[ne(h,{to:"/blog"},{default:De(()=>u[0]||(u[0]=[pe("全部文章",-1)])),_:1,__:[0]}),(I(!0),$(de,null,Mt(G(i),f=>(I(),ze(h,{key:f.id,to:`/blog/${f.id}`},{default:De(()=>[pe(W(f.name),1)]),_:2},1032,["to"]))),128))]),S("label",Rd,[u[1]||(u[1]=S("svg",{width:"19",height:"19",viewBox:"0 0 20 20",fill:"none",stroke:"currentColor","stroke-width":"1.6","aria-hidden":"true"},[S("circle",{cx:"8",cy:"8",r:"6.25"}),S("path",{d:"m13 13 5 5"})],-1)),S("input",{type:"search","aria-label":"搜索文章",placeholder:"搜索文章",value:r.value,onInput:s},null,40,Id)])]),S("section",Ed,[(I(!0),$(de,null,Mt(p.value,f=>(I(),ze(Bi,{key:f.id,post:f},null,8,["post"]))),128))]),!p.value.length&&!a.value?(I(),$("p",Ld,[u[3]||(u[3]=pe(" 没有找到匹配的文章。",-1)),ne(h,{to:"/blog"},{default:De(()=>u[2]||(u[2]=[pe("查看全部文章 →",-1)])),_:1,__:[2]})])):fe("",!0)])}}}),us=Pe(Od,[["__scopeId","data-v-ab167805"]]),Fd=ye({__name:"BlogCategoryView",props:{categoryId:{}},setup(e){return(t,n)=>(I(),ze(us,{"category-id":t.categoryId},null,8,["category-id"]))}}),zd=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Agent Team 使用实录</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body {
      font-family: 'Century Gothic', -apple-system, BlinkMacSystemFont, sans-serif;
      max-width: 760px;
      margin: 40px auto;
      padding: 24px;
      line-height: 1.8;
      color: #2c3e50;
      background: #fff;
    }
    h1 { font-size: 32px; margin-bottom: 16px; color: #2c3e50; line-height: 1.3; }
    h2 {
      font-size: 26px; font-weight: 700;
      margin: 48px 0 16px;
      padding-left: 14px;
      border-left: 4px solid #3498db;
      scroll-margin-top: 24px;
    }
    h3 {
      font-size: 20px; font-weight: 600;
      margin: 32px 0 12px;
      color: #2c3e50;
      scroll-margin-top: 24px;
    }
    p { margin: 16px 0; }
    a { color: #3498db; }
    code {
      background: rgba(52, 152, 219, 0.08);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 0.9em;
      color: #2980b9;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre {
      background: #1e293b; color: #e2e8f0;
      padding: 16px 20px;
      border-radius: 12px;
      overflow-x: auto;
      font-size: 14px; line-height: 1.6;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre code { background: none; color: inherit; padding: 0; font-size: 13px; }
    blockquote {
      border-left: 3px solid #3498db;
      padding: 8px 16px;
      margin: 20px 0;
      color: #7f8c8d;
      background: #f8fafc;
      border-radius: 0 8px 8px 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
      font-size: 14px;
    }
    th, td {
      border: 1px solid #e5e5e5;
      padding: 8px 12px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #fafafa;
      font-weight: 600;
    }
    ul, ol { padding-left: 1.6em; margin: 16px 0; }
    li { margin: 4px 0; }
    .lead {
      font-size: 17px;
      color: #7f8c8d;
      margin-bottom: 28px;
    }
    @media (max-width: 768px) {
      body { padding: 16px; margin: 20px auto; font-size: 15px; }
      h1 { font-size: 26px; }
      h2 { font-size: 22px; }
      h3 { font-size: 18px; }
    }
  </style>
</head>
<body>
  <article>
    <p class="lead">
      本文是我近一段时间对 SubAgent、Claude Agent Team、claude-code-bridge 三种「多 Agent 协作」方案的实操记录与总结，
      包含各类 AI CLI 的使用经验、MEMORY.md 配置范式，以及一些踩坑后的建议。
    </p>

    <h2 id="openclaw-subagent">一、OpenClaw SubAgent</h2>
    <p>
      闲暇之余我也开始养龙虾。最让人难受的是，<strong>小龙虾遇到复杂问题时，往往要干等很久才收到回复</strong>。
      针对这个问题这两天我进行了一些探索，最终探出一套<strong>简单好用的方法——使用 SubAgent</strong>。
    </p>
    <img src="/images/blog/feishu/Mrb3b2QP7ogivnxd0a4cPowSnuf.png" alt="OpenClaw 主 Agent 阻塞问题示例">
    <img src="/images/blog/feishu/HMcBbsWExof5ZaxLTOEcrXG2nof.png" alt="OpenClaw SubAgent 分发任务示例">
    <p>
      在复杂任务中，OpenClaw 长时间不回复的根因是 OpenClaw <strong>主 Agent</strong> 在复杂任务中自行进行检索、指令运行、文件编写等工作的时候，
      默认的设置是它得到检索或者运行结论后才会进行消息回复，而<strong>在此过程中它忙于处理手头上的检索或者运行任务，是处于「阻塞」的状态</strong>，
      即使你跟他发送新消息也无法回复。
    </p>
    <p>
      所以解决复杂任务长时间不回复的关键在于<strong>把检索、指令运行、文件编写等这些具体的执行任务下发给 SubAgent</strong>，
      主 Agent 只需接受信息进行规划并下发任务即可，<strong>在 SubAgent 执行任务的过程中，主 Agent 还可以继续向你汇报进度以及回复你的问题</strong>。
    </p>
    <p>
      此外，我还做了一些流程上的优化，要求它<strong>先分辨是简单提问还是复杂任务</strong>。若为复杂任务，
      则需要<strong>先进行实施规划（包括拆分子任务）并征求我的意见</strong>，当我批准后<strong>将任务分配给 SubAgent</strong>，
      并且在「开始」、「任务过程中（有阶段性成果或者达到设定的时间间隔）」、「完成」时<strong>向我汇报任务进展</strong>。
    </p>
    <blockquote>
      <p>需要实现上述功能，只需将规则梳理好<strong>写到 OpenClaw 的 MEMORY.md 文档中</strong>作为它的长期记忆即可，非常简单。</p>
    </blockquote>

    <h2 id="claude-agent-team">二、Claude Agent Team</h2>
    <p>
      Claude 团队在今年年初发布的一款实验产品——Claude Agent Team，当时技术圈讨论的很多，尤其是它的架构想法很不错。
    </p>
    <img src="/images/blog/feishu/L5bbbLb0Fo3ScAxJ9a0cdKGDnNd.png" alt="Claude Agent Team 架构示意图">
    <p>
      简而言之，原本 SubAgent 的架构，<strong>所有 SubAgent 只能和 main agent 通讯</strong>，
      相当于几个干活的员工只跟上级汇报，员工之间无法沟通。而新的 Agent Team 则是把 SubAgent 升级成 teammate，
      它们不再只是各自干活，<strong>teammate agent 之间也能相互交流，并且共享一个 task list</strong>。
    </p>
    <p>
      我在过年放假时，就尝试配置和使用。<strong>总体来说，我觉得架构想法很好，但还有待优化。</strong>
    </p>
    <p>
      主要原因是 Claude Agent Team 暂时没提供不同模型配置的功能（可能最近有三方工具支持，我没留意），
      这导致如果使用 Claude 模型，效果是很棒，但花费也会很高，不太划算。为了节省成本，使用国产模型则效果不尽人意，
      这种 teamwork 的模式反而加重了上下文的复杂度，整个 Agent Team 协作得很乱，需要设定 Rule 进行约束。
    </p>

    <h2 id="ccb">三、Tmux + claude-code-bridge</h2>
    <p>
      在 GitHub 上有个很不错的开源工具 <a href="#">claude-code-bridge</a>（简称 ccb），
      让 Claude Code 能够调用 Codex、Gemini、OpenCode 等进行分工开发。
      相比 Claude Agent Team 它的缺点是 main agent 目前只能是 Claude（即只能 Claude 单向询问/请求其他 CLI），
      且其他 CLI 之间无法通讯（类似 SubAgent 那套方式），但好处在于不同 CLI 里配置不同模型进行开发，可以博采众长。
    </p>

    <h3 id="ccb-experience">我对于各 AI CLI 的使用经验如下：</h3>
    <img src="/images/blog/feishu/DCG5b6sjWoobkBx57mXcRGaonYc.png" alt="claude-code-bridge 协作示意">
    <ul>
      <li><strong>Codex</strong> 擅长分析，我一般用作<strong>代码审查和方案规划与分工</strong></li>
      <li><strong>Gemini</strong> 擅长<strong>前端开发</strong>，负责复杂的前端 UI 优化问题</li>
      <li>一般开发任务，<strong>优先</strong>使用 OpenCode 中接入<strong>MiniMax</strong>（性价比高，降低整体开销）</li>
      <li><strong>Claude</strong> 开发能力全面，适合解决复杂问题，作为<strong>兜底</strong>。当上述模型解决不了时，进行<strong>问题分析和修复</strong></li>
      <li>在完成一项重大修改或者遇到难以解决的问题时，可以要求各 AI CLI 都全面分析整个项目，针对存在的问题现象给出原因分析和解决方案，整合各 CLI 的分析进行下一步规划</li>
    </ul>

    <h2 id="recommendations">四、其他建议</h2>

    <h3 id="recommendations-models">1) 关于 coding 模型的推荐</h3>
    <ul>
      <li>我认为目前最好用且较耐用的是 Codex，可以找朋友两个人一起开个 Business 会员。最近开始限制用量了，略微有点不够用。我最近用的比较狠，差不多两三个项目同步开发在用，以及 OpenClaw 主模型也是接的 Codex，一周的配额差不多 6 天用完了。</li>
      <li>Claude 会员不建议自己开，封号风险较大。最好是找国内中转平台购买 token，没啥缺点就是烧钱。</li>
      <li>Gemini 可以某鱼买个一年学生号，先用着，Gemini 在前端类的开发中跟前两者差不多，但有些后端或者复杂架构、性能的问题它解决不了。</li>
      <li>国产模型里面我用的比较多 MiniMax，在我的开发场景（Python、Flutter、Web 应用）中整体表现不错，速度也快，个人觉得是国内性价比 Top2 以内吧。</li>
    </ul>

    <h3 id="recommendations-openclaw">2) 关于 OpenClaw 的使用</h3>
    <p>
      因为没个人主机，我是部署在腾讯云服务器上，之前搞活动服务器一年才 79¥。
    </p>
    <p>
      我的配置是主模型用 OpenAI-Codex（要配置 proxy），SubAgent 使用 MiniMax（也可以选用其他模型），
      需要注意 SubAgent 的并发数，建议同时并行不超过 3 个同一 Provider 的 SubAgent（也在 MEMORY.md 规则里进行约束），
      否则容易触发限流，导致 OpenClaw 的 cooldown（不是模型服务商的问题，而是 OpenClaw 设定的机制）。
    </p>

    <h3 id="memory-md">3) MEMORY.md 范式</h3>
    <p>我在 AGENTS.md 中的设定如下：</p>
    <pre><code># MEMORY.md - Your LongTerm Memory

## Main Rules

Before doing anything in Main Session (direct chat with your human):

1. First determine whether the task is **simple** or **complex** based on the rules in **Scope of Application**.
   - **Complex tasks** are long-running, exploratory, or multi-step.
   - **Simple tasks** can be completed quickly and safely in the main session.

2. Always provide an **opening report before execution**, including the objective, approach, task breakdown, risks, and acceptance criteria.
   - For complex tasks, wait for user confirmation before starting.

3. Use **sub-agent-first orchestration** for any complex task, including search/research, local tool execution, development/coding/debugging, environment setup, build/run/deploy, and other multi-step workflows.
   - Only handle tasks directly in the main session when they are simple and can finish quickly.
   - The main agent is responsible for requirement clarification, task decomposition, quality control, progress reporting, and final delivery.

4. Decompose complex work into **independent subtasks** that do not interfere with each other (for example, no overlapping file changes and no conflicting dependencies).
   - Use clear task definitions with **goal, constraints, and verifiable acceptance criteria**.
   - During execution, provide progress updates at **start**, **milestone**, and **completion**.
   - For long tasks, report periodically based on sub-agent status (roughly every 2-3 minutes or on major state changes), instead of waiting until everything is finished.

5. Prefer **MiniMax** by default for routine development, small changes, and stable implementation.
   - Escalate to **OpenAI Codex** only when MiniMax cannot solve the issue, or when the task involves complex errors, architectural conflicts, or system/environment dependency problems.
   - At any given time, run no more than **1 Codex sub-agent** and no more than **3 MiniMax sub-agents** in parallel.

6. Do not perform potentially risky actions without explicit user approval.
   - This includes installing or uninstalling software, changing environment configuration, deleting files, committing code, pushing changes, or any other external or destructive action.
   - By default, first show the proposed changes or plan, then wait for approval before executing.

7. When handling a complicated task, find and use relevant skills in \`skills\` whenever applicable.

---

## Scope of Application

The following should generally be treated as **complex tasks** and executed through sub-agents with staged reporting:

- **Search and research tasks**: web research, solution comparison, technical evaluation, document reading and summarization
- **Local tool execution tasks**: multi-command troubleshooting, environment inspection, log analysis, script-based batch processing
- **Development tasks**: coding, refactoring, debugging, testing, code review, PR preparation
- **Engineering execution tasks**: installation, configuration, build, startup, deployment, integration, regression validation
- **Other complex tasks**: any task expected to take more than 2 minutes or involve 3 or more major steps

Only tasks that are **simple and can be completed quickly** may be handled directly by the main agent.

---

## Reporting Format

Every progress update should follow this format:

- **Status**: running / blocked / done
- **Completed**: 1-3 completed items
- **Current**: what is being worked on now
- **ETA**: estimated remaining time
- **SubAgent**: basic information about the sub-agent, including which model is being used
- **Need you**: only fill this in when a user decision is required</code></pre>

    <h2 id="summary">小结</h2>
    <p>
      三种 Agent 协作方案各有取舍：
    </p>
    <table>
      <thead>
        <tr><th>方案</th><th>优势</th><th>劣势</th></tr>
      </thead>
      <tbody>
        <tr>
          <td>SubAgent</td>
          <td>架构简单，MEMORY.md 即可配置，资源开销低</td>
          <td>SubAgent 之间无法通信，全部依赖主 Agent 中转</td>
        </tr>
        <tr>
          <td>Claude Agent Team</td>
          <td>teammate 共享 task list、可互通讯</td>
          <td>模型选择受限于 Claude，成本高；国产模型协作混乱</td>
        </tr>
        <tr>
          <td>claude-code-bridge</td>
          <td>可接入不同模型 CLI（Codex / Gemini / OpenCode），按场景分工</td>
          <td>main agent 只能是 Claude，CLI 之间不通讯</td>
        </tr>
      </tbody>
    </table>
    <p>
      综合下来，<strong>个人开发者最实用的是 SubAgent + claude-code-bridge 组合</strong>：
      主 Agent 用 Claude 做规划，子任务按「代码审查→Codex，前端→Gemini，日常开发→MiniMax」分流，
      既兼顾效果又把成本压在可控范围。
    </p>
  </article>
</body>
</html>`,Dd=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Claude Code 高阶实用技巧</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body {
      font-family: 'Century Gothic', -apple-system, BlinkMacSystemFont, sans-serif;
      max-width: 760px;
      margin: 40px auto;
      padding: 24px;
      line-height: 1.8;
      color: #2c3e50;
      background: #fff;
    }
    h1 { font-size: 32px; margin-bottom: 16px; color: #2c3e50; line-height: 1.3; }
    h2 {
      font-size: 26px; font-weight: 700;
      margin: 48px 0 16px;
      padding-left: 14px;
      border-left: 4px solid #3498db;
      scroll-margin-top: 24px;
    }
    h3 {
      font-size: 20px; font-weight: 600;
      margin: 32px 0 12px;
      color: #2c3e50;
      scroll-margin-top: 24px;
    }
    p { margin: 16px 0; }
    a { color: #3498db; }
    code {
      background: rgba(52, 152, 219, 0.08);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 0.9em;
      color: #2980b9;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre {
      background: #1e293b; color: #e2e8f0;
      padding: 16px 20px;
      border-radius: 12px;
      overflow-x: auto;
      font-size: 14px; line-height: 1.6;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre code { background: none; color: inherit; padding: 0; }
    blockquote {
      border-left: 3px solid #3498db;
      padding: 8px 16px;
      margin: 20px 0;
      color: #7f8c8d;
      background: #f8fafc;
      border-radius: 0 8px 8px 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
      font-size: 14px;
    }
    th, td {
      border: 1px solid #e5e5e5;
      padding: 8px 12px;
      text-align: left;
    }
    th {
      background: #fafafa;
      font-weight: 600;
    }
    ul, ol { padding-left: 1.6em; margin: 16px 0; }
    li { margin: 4px 0; }
    .lead {
      font-size: 17px;
      color: #7f8c8d;
      margin-bottom: 28px;
    }
    @media (max-width: 768px) {
      body { padding: 16px; margin: 20px auto; font-size: 15px; }
      h1 { font-size: 26px; }
      h2 { font-size: 22px; }
      h3 { font-size: 18px; }
    }
  </style>
</head>
<body>
  <article>
    <p class="lead">
      Claude Code 不只是「写代码的 ChatGPT」——它内置了一套成熟的会话管理、上下文控制、可观测性能力。
      本文整理 6 个让日常体验明显提升的高阶技巧：撤销、重命名、洞察、状态栏、压缩、配额。
    </p>

    <h2 id="rewind">一、撤销对话与代码（/rewind）</h2>
    <p>
      写到一半发现「刚才那个改动方向错了」——以前只能 <code>git checkout</code>，
      现在 Claude Code 自带会话级时光机。
    </p>

    <h3 id="rewind-trigger">触发方式（任选其一）</h3>
    <ul>
      <li>连按两次 <code>Esc</code>（最快）</li>
      <li>输入 <code>/rewind</code>（别名 <code>/checkpoint</code>、<code>/undo</code>）</li>
    </ul>
    <p>
      打开一个可滚动菜单，列出会话中你的每一条消息作为 checkpoint，选中后有四种回退方式：
    </p>
    <table>
      <thead>
        <tr><th>选项</th><th>行为</th></tr>
      </thead>
      <tbody>
        <tr><td>Restore code and conversation</td><td>对话和代码都回到该点</td></tr>
        <tr><td>Restore conversation</td><td>只回退对话，代码保留</td></tr>
        <tr><td>Restore code</td><td>只回退代码，对话保留</td></tr>
        <tr><td>Summarize from here</td><td>从该点起，把后续消息压缩成摘要（保留上文完整）</td></tr>
      </tbody>
    </table>

    <h3 id="rewind-pitfalls">重要陷阱</h3>
    <ul>
      <li>只追踪 Claude 用编辑工具改的文件。<strong>Bash 命令改动的文件（rm、mv、脚本生成）不会被追踪</strong>——这种场景仍要靠 git</li>
      <li>Checkpoint 默认 30 天后自动清理（可在 settings 里改）</li>
      <li>Checkpoint ≠ Git。它是会话内的本地撤销，不是版本控制；离开会话后，git 才是唯一靠谱的历史</li>
    </ul>

    <h2 id="rename">二、会话重命名（/rename）</h2>
    <p>
      默认 session 在 <code>/resume</code> 里只有 UUID 和首条消息预览，多了之后完全分不清谁是谁。
      <code>/rename</code> 命令能够自行定义会话名称，可以将一些重要会话进行标识，方便后续 <code>/resume</code> 时快速找到。
    </p>
    <img src="/images/blog/feishu/XtIDbG0RQoAUMjxkQShc9guHnUf.png" alt="/rename 会话重命名示例">

    <h3 id="rename-usage">用法</h3>
    <pre><code># 会话中
/rename                     # 不带参数：基于内容自动生成
/rename feishu-doc-refactor # 显式指定名字

# 启动时
claude -n "feishu-doc-refactor"
claude --name "feishu-doc-refactor"</code></pre>

    <h3 id="rename-locations">显示位置</h3>
    <ul>
      <li>prompt bar 顶端</li>
      <li><code>/resume</code> 选择器列表（在选择器中按 <code>R</code> 也能快速重命名）</li>
      <li>statusline JSON 字段 <code>session_name</code>（可被自定义状态栏脚本读取）</li>
    </ul>
    <blockquote>
      <p>小技巧：重要的会话记得 <code>/rename</code>，方便后续定位找到要继续的对话。</p>
    </blockquote>

    <h2 id="insights">三、会话洞察（/insights）</h2>
    <p>这是个相对冷门但很有意思的功能：让 Claude 分析你最近的使用习惯。</p>

    <h3 id="insights-trigger">触发</h3>
    <pre><code>/insights</code></pre>

    <h3 id="insights-content">做什么</h3>
    <p>
      扫描本地最近 30 天的会话历史，生成一份<strong>交互式 HTML 报告</strong>，
      会放在 <code>~/.claude/usage-data/report.html</code>（若没有自动跳转，可手动打开），自动在浏览器打开。
      报告内容大致有：
    </p>
    <ul>
      <li>你最常处理的项目区域</li>
      <li>高频交互模式</li>
      <li>「摩擦点」——比如某类指令反复需要 3-5 轮纠正才能达到目的</li>
      <li>建议：把重复出现的指令沉淀进 CLAUDE.md</li>
    </ul>
    <img src="/images/blog/feishu/DCnWbczxOoWIdDxWeTgcEjyOn8c.png" alt="/insights 报告示例">
    <blockquote>
      <p>纯本地处理，不上传任何数据。每月/每季度回顾一次，能发现自己没意识到的习惯，进而沉淀成 CLAUDE.md 或 skills。</p>
    </blockquote>

    <h2 id="statusline">四、自定义状态栏（/statusline）</h2>
    <p>
      可自定义终端对话输入框下方的状态栏所陈列的信息，例如 token 用量、当前模型、上下文用量等。
    </p>

    <h3 id="statusline-quick">最快配置：自然语言让 Claude Code 自行生成</h3>
    <pre><code>/statusline show model name, context usage percentage, git branch, and total cost</code></pre>
    <p>Claude 会自动写一个脚本并更新 <code>~/.claude/settings.json</code>。</p>

    <h3 id="statusline-manual">手动配置</h3>
    <p>在 <code>~/.claude/settings.json</code> 里加：</p>
    <pre><code>{
  "statusLine": {
    "type": "command",
    "command": "~/.claude/statusline.sh",
    "padding": 2,
    "refreshInterval": 5
  }
}</code></pre>

    <h3 id="statusline-fields">脚本能拿到的关键 JSON 字段</h3>
    <table>
      <thead>
        <tr><th>字段</th><th>含义</th></tr>
      </thead>
      <tbody>
        <tr><td><code>model.display_name</code></td><td>当前模型名</td></tr>
        <tr><td><code>cwd</code> / <code>workspace.project_dir</code></td><td>当前目录</td></tr>
        <tr><td><code>cost.total_cost_usd</code></td><td>累计花费</td></tr>
        <tr><td><code>context_window.used_percentage</code></td><td>上下文已用百分比（看是否该 /compact 的关键指标）</td></tr>
        <tr><td><code>rate_limits.five_hour.used_percentage</code></td><td>5 小时配额使用率</td></tr>
        <tr><td><code>session_id</code> / <code>session_name</code></td><td>会话 ID 和你 /rename 设置的名字</td></tr>
      </tbody>
    </table>
    <blockquote>
      <p>状态栏脚本会在每条新消息后跑一次，避免里面调慢命令。git 之类的输出建议加缓存。</p>
    </blockquote>

    <h2 id="compact">五、上下文压缩（/compact）</h2>
    <p><code>/compact</code> 和 <code>/clear</code> 经常被混用，但行为完全不同。</p>
    <table>
      <thead>
        <tr><th>命令</th><th>对话历史</th><th>代码改动</th><th>适用场景</th></tr>
      </thead>
      <tbody>
        <tr><td><code>/clear</code></td><td><strong>完全清空</strong>重开</td><td>不动</td><td>任务彻底切换、和当前没有上下文关联</td></tr>
        <tr><td><code>/compact [指令]</code></td><td><strong>压缩成摘要</strong>保留要点</td><td>不动</td><td>同一任务继续做，但上下文已经吃紧</td></tr>
      </tbody>
    </table>

    <h3 id="compact-manual">手动用法</h3>
    <pre><code>/compact 重点保留架构决策和未完成的 TODO，可以丢弃中间调试细节</code></pre>
    <p>带参数会指导摘要的侧重点，不带参数走默认策略。</p>
    <blockquote>
      <p>上下文用到约 <strong>83.5%</strong> 时（剩约 33K tokens 缓冲区）会自动 compact。</p>
    </blockquote>

    <h3 id="compact-best-practice">最佳实践</h3>
    <ul>
      <li>别等自动触发——质量会明显下滑。<strong>养成在 ~60% 主动 /compact 的习惯</strong>（看状态栏百分比）</li>
      <li>关键规则放在 CLAUDE.md，不要只口头告诉 Claude——<code>/compact</code> 后口头指令可能丢失，但 CLAUDE.md 永远在</li>
      <li>单文件过大时频繁 compact 会引发 thrashing，这种情况下 <code>/clear</code> 更干脆</li>
    </ul>

    <h2 id="stats">六、查看用量与配额（/stats）</h2>
    <p><code>/stats</code> 查看 Claude Code 近期活动统计：</p>
    <img src="/images/blog/feishu/BhlGbcItNodRmJx7wfacVjxbnVd.png" alt="/stats 用量统计示例">
    <ul>
      <li><strong>所用对话</strong>累计成本（API 计费用户看 USD 数字；订阅用户看不到具体金额）</li>
      <li><strong>5 小时配额</strong>已用百分比 + 下次重置时间</li>
      <li><strong>7 天配额</strong>已用百分比（订阅用户最重要的指标）</li>
      <li><strong>活动统计</strong>：消息数、各模型的 token 分布、工具调用次数</li>
    </ul>
    <blockquote>
      <p>输入 <code>r</code> 可切换统计的时间段</p>
    </blockquote>

    <h2 id="summary">小结</h2>
    <p>
      Claude Code 的这些「隐形功能」反映出一个核心设计哲学：<strong>把可观测性和可回滚性做进工具本身</strong>。
      习惯使用 <code>/rewind</code>、<code>/rename</code>、<code>/statusline</code>、<code>/compact</code> 这四条之后，
      日常开发的「摩擦成本」会明显降低——尤其是复杂长任务场景。
    </p>
    <p>
      最后，把重复指令沉淀进 CLAUDE.md、每季度跑一次 <code>/insights</code> 复盘自己的工作流，
      是真正能让 Claude Code 从「能用的工具」变成「值得托付的工具」的两个关键习惯。
    </p>
  </article>
</body>
</html>`,Hd=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>长周期项目中的8个codex实用技巧</title></head><body>
<p class="drop">我平时用 Codex 做的合作课题大多周期比较长，除了日常的研究和开发，还要定期汇报进展、整理项目材料。每轮汇报之后，具体的需求和分工也会有些调整。</p><p>这篇文章分享我在这类项目里常用的 8 个 Codex 技巧，从项目文件的整理、方案讨论和会话管理，讲到怎么把汇报 PPT 的制作流程写成 Skill，以及最近在用的 Demo 剪辑和配音方法。</p><p class="note"><em>桌面端操作基于 ChatGPT 26.1218.51550（2026 年 12 月 22 日发布）。</em></p><h2 id="section-01">一、项目组织与任务规划</h2><h3 id="section-02"><span class="number">01</span>　按任务和汇报日期归档</h3><p>做合作项目时，数据分析、实验设计和应用开发往往会穿插进行，同一项工作也可能有多个阶段的汇报。所以我习惯先按任务建目录，再按汇报日期整理每次的阶段性成果、汇报材料和会议记录。</p><p>这样一来，一方面后面汇总项目材料时便于自己查到每一阶段的工作进展和相关文档；另一方面，也可便于让 Codex 参考历史的汇报材料和会议记录，了解当时的进展和会上提出的修改意见。</p><p><img alt="按任务和汇报日期归档的 Finder 目录示例" height="992" src="/images/blog/codex-tips/01.png" width="1586"/></p><p class="accent">开会时我一般用 AI 听记，会后把转录文档放进当次汇报的 <code>会议记录</code> 文件夹。多人参会时，我有时会在转录里标注每位发言人在项目中的角色，方便 Codex 结合各自的分工理解他们提出的需求和反馈。</p><h3 id="section-03"><span class="number">02</span>　先定方案和大纲</h3><p>我发现身边不少朋友用 Codex 做项目时，习惯一次性提一系列要求，让它先做一版，等看到结果再逐项提修改意见。这样来回改几轮，有时新提的要求满足了，之前已经调好的地方也跟着变了。</p><p>以应用开发为例，我一般先让 Codex 参考上次的会议反馈和现有代码，写一版开发方案。哪些需求理解得不对、哪些地方我希望保留原来的设计，都在讨论方案时提出来。为了避免需求分散在好几轮对话里，我会让 Codex 把讨论结果更新到同一份 <code>本轮方案.md</code> 中，方案所有内容都确认无误后再让 Codex 按这份方案开发。</p><p>做汇报 PPT 时，我通常先自己列个提纲，确定这次要讲哪几件事、按什么顺序讲，再和 Codex 一起精简内容，细化到每一页。下面是按我平时写大纲的习惯整理的模板：</p><pre><code class="language-markdown"># [课题名称]｜[日期] 阶段汇报

本次汇报重点：[希望大家了解的进展，或需要一起讨论的问题]

## 一、[章节标题]

### 第 [页码] 页｜[页面标题]

核心观点：[用一句话概括这一页想说明什么]

正文
- [要点一及对应的做法或实验结果]
- [要点二及对应的对比或分析]

配图
- [图名或素材路径]：[图中需要读者关注的部分]

排版备注（可选）
- [参考模板中的哪一页，图文如何排列，需要突出什么]
</code></pre><p class="accent">我一般会在大纲里把每页要讲的内容、用到的图和大致的排版都定下来，再让 Codex 开始做 PPT。相比反复修改已经排好版的 PPT，直接改大纲花的时间更少，消耗的 token 也少得多。</p><h3 id="section-04"><span class="number">03</span>　推理档位与执行模式选择</h3><p>我平时用 GPT-6.3 Astra，推理档位默认选 <strong>High</strong>，大部分任务用这个档位就够了。</p><table>
<thead>
<tr>
<th>档位</th>
<th>我通常用来做什么</th>
</tr>
</thead>
<tbody>
<tr>
<td>Medium</td>
<td>修改局部文案、调整页面间距等一眼就能检查结果的工作</td>
</tr>
<tr>
<td>High</td>
<td>日常开发、整理会议反馈、撰写汇报大纲</td>
</tr>
<tr>
<td>Max</td>
<td>梳理研究思路、推敲实验设计、比较技术方案</td>
</tr>
<tr>
<td>Ultra</td>
<td>并行处理几项相互独立的任务，例如查资料、审代码和检查测试覆盖情况</td>
</tr>
</tbody>
</table><p>这里很多人有个误区认为Ultra是思考能力最强的，<a href="https://learn.chatgpt.com/docs/agent-configuration/subagents">Ultra 其实并非思考深度更高一级，而是加入了主动调用子代理的能力</a>，能并行一些子任务（例如资料检索、代码审查等）但token消耗量会明显增加，除了明确方案的大型项目外个人并不建议用Ultra。对于复杂的思路梳理、idea构思的任务上，我一般也只用到 Max。</p><p>对于 Codex 最新的 <a href="https://learn.chatgpt.com/docs/long-running-work">Persistent</a> 模式我还没在实际合作项目里用过。之前我试过用 <code>/goal</code>，让 Codex 按照已经讨论好的方案自行完成后续开发。实际用下来，整个过程耗时比较长，token 消耗也比较大。而研究性的项目通常很多细节需要在实现的过程中逐步敲定，其任务性质本身与goal模式的设计意图并不匹配。所以对于 <a href="https://learn.chatgpt.com/docs/long-running-work">Persistent</a> 模式，目前我只会在两种情况下考虑用它，一种是方案明确、能通过自动化测试验收的工程任务，另一种是我想单独测测模型能独立做到什么程度。</p><h2 id="section-05">二、会话与版本管理</h2><h3 id="section-06"><span class="number">04</span>　用 <code>/side</code> 处理临时任务</h3><p>主会话还在执行任务时，如果临时想讨论某个细节，或者让 Codex 帮忙启动项目、清理历史数据，可以在输入框里敲 <code>/side</code>发起<a href="https://learn.chatgpt.com/docs/reference/slash-commands">侧边对话</a>，或者通过快捷键（Mac 上的快捷键是 <code>⌘ + ⌥ + S</code>，Windows 上是 <code>Ctrl + Alt + S</code>），这样的好处是临时的一些对话内容不会污染主会话的核心任务上下文。</p><section class="inset" data-inset="26"><section class="copy-side"><p><img alt="" height="382" src="/images/blog/codex-tips/02.png" width="1820"/></p><p>点击主会话右上角的“摘要”，就能查看之前的侧边聊天记录。</p></section><section class="media-side"><p><img alt="" height="1116" src="/images/blog/codex-tips/03.png" width="744"/></p></section></section><h3 id="section-07"><span class="number">05</span>　Chat 和 Codex 的会话分支与引用</h3><p>Codex 和 ChatGPT 合并到同一个桌面应用后，除了<a href="https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits">共享使用额度</a>，会话管理也有了一些变化。</p><section class="inset" data-inset="30"><section class="copy-side"><p>以前点开 Codex 回答下方的 <code>…</code>，可以选择分支到新聊天，也可以在当前工作空间新建会话。前段时间更新桌面端后，我在这里找了半天，发现只剩下「分支到新聊天」了。</p></section><section class="media-side"><p><img alt="历史回答下的分支到新聊天" height="224" src="/images/blog/codex-tips/04.png" width="580"/></p></section></section><p>试了一下才发现，<strong>分支会沿用原会话的类型</strong>。在 Codex 里点「分支到新聊天」，默认就会在当前工作空间新建一个 Codex 会话，能接着用本地项目文件。在 Chat 里点，分出来的还是 Chat 会话。这个版本还不能从 Chat 直接分支到 Codex，也不能从 Codex 分支到 Chat。</p><p>在 Codex 里还有一个分支入口。在输入框里敲 <code>/</code>，选择「创建聊天分支」，就能看到下图中的「在当前工作空间中基于此聊天创建分支」。</p><p><img alt="输入斜杠后依次选择创建聊天分支和当前工作空间" height="1448" src="/images/blog/codex-tips/05.png" width="1874"/></p><p>如果想让 Codex 接着做 Chat 里讨论好的方案，可以新开一个 Codex 会话，输入 <code>@</code>，选中之前的 Chat 会话。反过来，在 Chat 里用 <code>@</code> 就搜不到 Codex 会话了。</p><p>Chat 无法直接读取或修改电脑本地的文件，且其聊天记录会同步到云端。对于讨论想法、写方案的场景下用 Chat 模式还挺方便的，在电脑上聊到一半的内容能在手机上查看和继续讨论。而我在本地项目里开的 Codex 会话则不会出现在云端的聊天列表里。</p><p>拿写博客来说，我可以先在 Chat 里讨论选题、写稿、改稿。定稿后，再到本地博客目录下开一个 Codex 会话，用 <code>@</code> 引用刚才写稿的那条会话，让 Codex 按个人网站、公众号、知乎和小红书各自的格式排版，把稿件和配图分平台整理到博客目录里。</p><h3 id="section-08"><span class="number">06</span>　用 <code>@</code> 跨会话核对改动</h3><p>实际项目中使用 Codex 时，我通常在同一个会话里讨论方案、写代码和跑测试。准备阶段汇报时，再从这个会话分支出去做 PPT，前面讨论过的方案和实现细节就不用重新交代一遍了。</p><p>这样一来，做 PPT 的同时我还可以在原来的开发会话中继续调整代码。如果改动涉及汇报内容，在汇报会话里输入 <code>@</code>，选中原来的开发会话，就可以让 Codex 参考分支之后的修改，同步更新 PPT 中的相关内容。</p><p class="note">为了方便查找，我一般会按日期和用途给会话命名，比如 <code>1222开发</code> 和 <code>1222汇报</code>。</p><h3 id="section-09">代码、文档和 PPT 的版本管理</h3><p>项目代码用 Git 做版本管理。两个 Codex 会话如果共用一个工作目录，访问的就是同一份项目文件。一个会话写代码、另一个做 PPT 时，这样很方便。如果两边要同时尝试不同的代码实现，可以分别建 Git 分支，再用 <code>git worktree</code> 把两个分支的代码放到不同的工作目录里。</p><p>写项目材料、做 PPT 时，我觉得 Codex 内置<a href="https://learn.chatgpt.com/docs/space/pages">文档</a>和<a href="https://help.openai.com/en/articles/20001605-creating-and-collaborating-on-slides-in-chatgpt">幻灯片</a>的批注功能挺好用。看到哪里需要调整，直接在对应的段落或页面上留批注，等看完以后再让 Codex 一起改。</p><p class="accent">如果涉及大篇幅调整，我一般会让 Codex 根据批注<strong>另建一份副本来改</strong>，这样也方便和原稿对照。这篇博客前后几轮的修改就是这么做的。</p><h2 id="section-10">三、长期可复用工作流的沉淀</h2><h3 id="section-11"><span class="number">07</span>　以 PPT 修改为例，将经验沉淀为 Skill</h3><p>我觉得最值得整理成 Skill 的，是每次做同一类任务时都得和 Codex 重复交代的要求。比如同一个课题每次汇报的内容都在变，但项目组的 PPT 模板、材料的写法和排版要求基本是固定的。</p><p>项目刚开始的前一两次汇报，我会先把项目组的模板和自己列的提纲交给 Codex，跟它一起把内容梳理好，再让它按模板做出第一版 PPT。</p><p>拿到第一版之后，内容怎么组织、页面怎么排，通常还要和 Codex 来回调整几次，最后我自己也会手动改一些细节。</p><p>等这份 PPT 改到满意以后，我会让 Codex 回顾从讨论大纲到制作 PPT 的整个过程，结合我在会话里提过的修改要求和最后手动调整的地方，把下次还会用到的做法整理成项目专用的 <a href="https://learn.chatgpt.com/docs/skills-and-plugins">PPT 制作 Skill</a>。</p><p><img alt="汇报 Skill 目录与通用化后的幻灯片模板" height="918" src="/images/blog/codex-tips/06.png" width="2608"/></p><p>图中 <code>assets/</code> 放的是项目模板和样式参考，<code>references/</code> 里按用途整理了制作流程、版式和写作要求。其中 <code>layout-catalog.md</code> 记录页面布局，<code>writing-guide.md</code> 记录项目材料的写作规范。</p><p class="accent">后面再做汇报，只要讨论好这次的内容大纲，就可以直接让 Codex 调用这份 Skill 制作 PPT。</p><h2 id="section-12">四、Demo 录制与剪辑</h2><h3 id="section-13"><span class="number">08</span>　HyperFrames 剪辑与 MiniMax 配音</h3><p>上半年做项目时录制 Demo 演示，我还在用剪映或 Screen Studio 手动剪辑。尤其是录 AI Agent 类的产品演示时，我得等 Agent 回复，看完结果后才能继续操作，后期则需要把部分不必要的停顿进行剪除或加速处理。</p><p>最近我在 <a href="https://hyperframes.heygen.com/studio-app/connect-your-agent">HyperFrames Studio 里接入了自己的 Codex</a>，用 GPT-6.3 Astra 帮我剪辑录屏。平时做项目汇报，我只需要把核心操作演示录制清楚，所以一般会先列一张表，写明演示内容顺序、每一步要展示的功能和我在录屏里的操作。<strong>具体剪哪一段、从哪里开始加速，交给 Codex 看录屏判断就行。</strong></p><p><img alt="学习助手在第一次答错后补出长方形，HyperFrames 左侧显示真实配音记录" height="1200" src="/images/blog/codex-tips/07.png" width="2047"/></p><p>以下是我给 Codex 的剪辑提示词</p><pre><code class="language-markdown">帮我剪辑这段项目 Demo 录屏，按下表保留核心演示流程。

| 步骤 | 演示内容 | 用户输入或操作 |
| - | - | - |
| 1 | 第一次作答 | 打开三角形面积题，选择 48 cm²，点击「提交答案」。 |
| 2 | 查看提示 | 答案标红后，查看助手补出的黄色三角形和提示语。 |
| 3 | 修改答案 | 点击「再试一次」，改选 24 cm²，重新提交。 |
| 4 | 查看讲解 | 展示答对后的反馈和面积计算过程。 |

请剪掉重复操作和演示效果不好的片段。Agent 思考或输出时间较长时，可以剪掉一部分或者加速播放。Agent 已经输出完、我还没开始下一步操作的这段等待也请一并处理。保留关键操作和对应的结果，让人看得清前后几步是怎么衔接的。
</code></pre><p>套用时，按自己的录屏需求调整中间表格的演示脚本就可以了。通常第一版剪完后，再根据预览效果微调一两轮就得到满意的效果了。</p><p>另外，配音也可以交给 Codex。上图中，我让它通过 <a href="https://github.com/MiniMax-AI/cli/blob/main/README_CN.md">MiniMax 的 mmx CLI</a> 调用 Speech 模型（要充值MiniMax 的 API），Codex 根据脚本设定和视频实际演示内容自动分段生成中文讲解，再把每段配音和画面里的操作对齐。</p><p><a href="https://hyperframes.heygen.com">HyperFrames Studio</a> 的应用框架本身是免费的，接入 Codex 进行剪辑和导出视频的基础功能不需要订阅会员，若需使用 HyperFrames 自带 AI Agent 、视频、图片、语音生成服务则需要购买积分。接入自己的 Codex 后，剪辑任务消耗的是自己账号的 Codex 额度。如果和我一样用 MiniMax 配音，语音合成的费用由 <a href="https://platform.minimaxi.com/docs/pricing/overview">MiniMax</a> 按用量或语音资源包另计。</p>
</body></html>
`,$d=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Dart 语言核心要点</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body {
      font-family: 'Century Gothic', -apple-system, BlinkMacSystemFont, sans-serif;
      max-width: 760px;
      margin: 40px auto;
      padding: 24px;
      line-height: 1.8;
      color: #2c3e50;
      background: #fff;
    }
    h1 { font-size: 32px; margin-bottom: 16px; color: #2c3e50; line-height: 1.3; }
    h2 {
      font-size: 26px; font-weight: 700;
      margin: 48px 0 16px;
      padding-left: 14px;
      border-left: 4px solid #e67e22;
      scroll-margin-top: 24px;
    }
    h3 {
      font-size: 20px; font-weight: 600;
      margin: 32px 0 12px;
      color: #2c3e50;
      scroll-margin-top: 24px;
    }
    h4 {
      font-size: 17px; font-weight: 600;
      margin: 24px 0 8px;
      color: #2c3e50;
    }
    p { margin: 16px 0; }
    a { color: #3498db; }
    code {
      background: rgba(230, 126, 34, 0.08);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 0.9em;
      color: #af601a;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre {
      background: #1e293b; color: #e2e8f0;
      padding: 16px 20px;
      border-radius: 12px;
      overflow-x: auto;
      font-size: 13px; line-height: 1.65;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre code { background: none; color: inherit; padding: 0; font-size: inherit; }
    blockquote {
      border-left: 3px solid #e67e22;
      padding: 8px 16px;
      margin: 20px 0;
      color: #7f8c8d;
      background: #fdf6ee;
      border-radius: 0 8px 8px 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
      font-size: 14px;
    }
    th, td {
      border: 1px solid #e5e5e5;
      padding: 8px 12px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #fafafa;
      font-weight: 600;
    }
    ul, ol { padding-left: 1.6em; margin: 16px 0; }
    li { margin: 4px 0; }
    .lead {
      font-size: 17px;
      color: #7f8c8d;
      margin-bottom: 28px;
    }
    @media (max-width: 768px) {
      body { padding: 16px; margin: 20px auto; font-size: 15px; }
      h1 { font-size: 26px; }
      h2 { font-size: 22px; }
      h3 { font-size: 18px; }
    }
  </style>
</head>
<body>
  <article>
    <p class="lead">
      Dart 是 Flutter 的底层语言。本文整理 Dart 中最易混淆的<strong>变量定义</strong>（var / dynamic / final / const）和<strong>异步编程</strong>（Future / async / await）的核心要点，
      并附带 Flutter 场景下的最佳实践。
    </p>

    <h2 id="variables">一、变量定义</h2>
    <p>Dart 提供了四种变量声明方式：<code>var</code>、<code>dynamic</code>、<code>const</code>、<code>final</code>，关键区分如下：</p>

    <h3 id="var-vs-dynamic">var vs dynamic</h3>
    <p>简单来说，<strong><code>var</code> 是「类型推断」，而 <code>dynamic</code> 是「关闭类型检查」</strong>。</p>

    <h4>var 的使用场景（首选）</h4>
    <p>在绝大多数情况下使用 <code>var</code> 来声明局部变量，前提是你能从赋值中清晰地看出变量的类型。这让代码更简洁，同时保持了类型安全。</p>
    <pre><code>@override
Widget build(BuildContext context) {
  // 类型清晰，使用 var
  var title = 'My Awesome App';
  // title = 123; // 编译时报错

  // 从 Flutter API 获取的对象
  var theme = Theme.of(context);  // 推断为 ThemeData

  var numbers = [10.0, 20.0, 30.0];
  for (var number in numbers) {
    // number 被推断为 double
    print(number.toStringAsFixed(1));
  }

  return Scaffold(
    appBar: AppBar(title: Text(title)),
    body: Container(color: theme.primaryColor),
  );
}</code></pre>

    <h4>dynamic 的使用场景（慎用）</h4>
    <p>只有当你<strong>无法在编译时确定变量的类型</strong>时，才应该使用 <code>dynamic</code>。最常见的场景是处理来自外部的数据，比如 JSON。</p>
    <pre><code>import 'dart:convert';

void processResponse(String jsonString) {
  // 这里使用 Map&lt;String, dynamic&gt; 是更规范的写法
  Map&lt;String, dynamic&gt; decodedJson = json.decode(jsonString);

  // data 的类型不确定，所以它是 dynamic
  dynamic data = decodedJson['data'];

  // 在运行时检查 data 的实际类型
  if (data is String) {
    print('Data is a string: $data');
  } else if (data is List) {
    print('Data is a list with \${data.length} items.');
  }

  // 错误示范：不检查直接当 String 用，可能运行时崩溃
  // print(data.toUpperCase()); // 如果 data 是 List，这里会 Crash!
}</code></pre>

    <h3 id="final-vs-const">final vs const：初始化时机不同</h3>
    <p>这两者都用于声明<strong>不可变变量</strong>，但核心区别在于：<strong><code>const</code> 必须在编译时确定其值，而 <code>final</code> 可以在运行时确定其值</strong>。</p>

    <h4>final 的使用场景</h4>
    <p>当一个变量只会被初始化一次，但它的值需要通过计算或在程序运行时才能得到时，就用 <code>final</code>。</p>
    <pre><code>class UserProfile extends StatelessWidget {
  // name 和 avatarUrl 在创建实例时才确定, 必须用 final
  final String name;
  final String avatarUrl;

  const UserProfile({super.key, required this.name, required this.avatarUrl});

  @override
  Widget build(BuildContext context) {
    return Column(children: [
      Text(name),
      CircleAvatar(backgroundImage: NetworkImage(avatarUrl)),
    ]);
  }
}</code></pre>

    <pre><code>class _MyAnimationState extends State&lt;MyAnimation&gt; with SingleTickerProviderStateMixin {
  // controller 在运行时才被初始化,所以用 final
  late final AnimationController _controller;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(vsync: this, duration: Duration(seconds: 1));
  }
}</code></pre>

    <h4>const 的使用场景</h4>
    <p>当一个值在写代码的时候就已经完全确定，并且永远不会改变时，就用 <code>const</code>。<strong>在 Flutter 中，<code>const</code> 是最重要的性能优化工具之一</strong>。</p>
    <pre><code>class _MyDashboardState extends State&lt;MyDashboard&gt; {
  int _counter = 0;

  void _increment() {
    setState(() { _counter++; });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Column(
        children: [
          // 优化点 1: 常量 Widget —— setState 时 Flutter 会跳过它
          const Text('You have pushed the button:'),

          // 变量 Widget，依赖 _counter
          Text('$_counter'),

          // 优化点 2: 整个复杂 Widget 树都可以是 const
          const FooterWidget(),
        ],
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: _increment,
        // 优化点 3: 图标也是常量
        child: const Icon(Icons.add),
      ),
    );
  }
}</code></pre>

    <h4>总结</h4>
    <ul>
      <li><strong>黄金法则</strong>：尽可能地使用 <code>const</code>。在你的 Flutter 代码中，只要 IDE 提示你可以添加 <code>const</code>（通常会显示蓝色波浪线），就毫不犹豫地加上它。</li>
      <li><strong><code>final</code></strong> 用于那些<strong>在运行时初始化一次</strong>就不再改变的变量（如 Widget 的属性、<code>initState</code> 里的控制器）。</li>
      <li><strong><code>const</code></strong> 用于那些<strong>在编译时就已经完全确定</strong>的值（如颜色、固定文本、边距、图标），是 Flutter 的免费性能优化器。</li>
    </ul>

    <h2 id="async">二、异步编程</h2>
    <p>异步编程是现代编程的基石，尤其在需要网络请求和用户交互的前端/客户端开发中。掌握它不仅是学习语法，更是一种<strong>编程思维的转变</strong>。</p>

    <h3 id="async-stages">Part 1：演进的三个阶段</h3>
    <ol>
      <li><strong>回调函数（Callbacks）</strong>：最早的方式。你发起一个任务，并传递一个函数（回调）给它，告诉它任务完成后该做什么。这会导致「回调地狱（Callback Hell）」，代码难以阅读和维护。</li>
      <li><strong>Promise / Future</strong>：一个巨大的进步。异步任务不再直接接收回调，而是立即返回一个「凭证」对象（在 Dart/Python 中叫 <code>Future</code>，在 JavaScript 中叫 <code>Promise</code>）。它有三种状态：pending、fulfilled/resolved、rejected/rejected。</li>
      <li><strong><code>async / await</code> 语法糖</strong>：现代的终极形态。它本质上是建立在 <code>Promise/Future</code> 之上的语法糖，让你能用<strong>看起来像同步代码的方式去编写异步代码</strong>，从而彻底告别回调地狱。</li>
    </ol>

    <h3 id="async-comparison">Part 2：四大语言横向对比</h3>
    <p>统一的任务：<strong>模拟从服务器获取用户信息</strong>，对比四种语言的实现。</p>

    <h4>Dart（用于 Flutter）</h4>
    <pre><code>// 模拟一个耗时2秒的网络请求
Future&lt;String&gt; fetchUserData() {
  return Future.delayed(Duration(seconds: 2), () {
    return '{"name": "Alice", "id": 1}';
  });
}

// 推荐方式: async / await
Future&lt;void&gt; displayUser() async {
  print('开始获取用户数据...');
  try {
    // await 关键字"暂停"此函数的执行,但不会阻塞整个程序
    String userDataJson = await fetchUserData();
    print('数据获取成功: $userDataJson');
  } catch (e) {
    // 如果 Future 以 error 结束,await 会抛出异常,可以被 try/catch 捕获
    print('捕获到错误: $e');
  }
  print('函数执行完毕。');
}</code></pre>

    <h4>Swift（用于 iOS/macOS）</h4>
    <pre><code>import Foundation

func fetchUserData() async throws -&gt; String {
  try await Task.sleep(nanoseconds: 2_000_000_000) // 2秒
  return "{\\"name\\": \\"Bob\\", \\"id\\": 2}"
}

func displayUser() async {
  print("开始获取用户数据...")
  do {
    let userDataJson = try await fetchUserData()
    print("数据获取成功: \\(userDataJson)")
  } catch {
    print("捕获到错误: \\(error)")
  }
  print("函数执行完毕。")
}</code></pre>

    <h4>JavaScript（用于 Web 前端 / Node.js）</h4>
    <pre><code>function fetchUserData() {
  return new Promise((resolve, reject) =&gt; {
    setTimeout(() =&gt; {
      resolve('{"name": "Charlie", "id": 3}');
    }, 2000);
  });
}

async function displayUser() {
  console.log('开始获取用户数据...');
  try {
    const userDataJson = await fetchUserData();
    console.log(\`数据获取成功: \${userDataJson}\`);
  } catch (error) {
    console.error(\`捕获到错误: \${error.message}\`);
  }
  console.log('函数执行完毕。');
}</code></pre>

    <h4>Python（用于后端 / 脚本）</h4>
    <pre><code>import asyncio

async def fetch_user_data() -&gt; str:
    print("挂起任务，等待 I/O...")
    await asyncio.sleep(2)
    return '{"name": "David", "id": 4}'

async def display_user():
    print('开始获取用户数据...')
    try:
        user_data_json = await fetch_user_data()
        print(f'数据获取成功: {user_data_json}')
    except Exception as e:
        print(f'捕获到错误: {e}')
    print('函数执行完毕。')

if __name__ == "__main__":
    asyncio.run(display_user())</code></pre>

    <h3 id="async-best">Part 3：最佳实现</h3>
    <p>使用异步编程，只需记住三步：</p>
    <ol>
      <li><strong>识别耗时操作</strong>：任何涉及网络、文件读写、数据库访问、或者需要长时间计算的任务，都应该是异步的。</li>
      <li><strong>封装成 <code>async</code> 函数</strong>：将这些耗时操作封装在一个函数里，并用 <code>async</code>（或 <code>async def</code>）关键字标记它。</li>
      <li><strong>使用 <code>await</code> 调用并处理</strong>：
        <ul>
          <li>它会「暂停」当前函数的执行。</li>
          <li>它会等待「凭证」兑现。</li>
          <li>它会将结果从「凭证」中解包出来。</li>
          <li><strong>最重要的是</strong>：用 <code>try...catch</code> 块把 <code>await</code> 包起来，处理可能发生的错误。</li>
        </ul>
      </li>
    </ol>

    <h2 id="static">三、关于 static 的使用</h2>
    <p>一句精要：<strong>「跟对象实例无关、只跟类本身有关」</strong>的东西就加 <code>static</code>——否则别加。</p>

    <h3 id="static-must">必须加</h3>
    <ol>
      <li><strong>类变量（静态字段）</strong>——变量属于类本身</li>
      <li><strong>类方法（静态方法）</strong>——方法内部不依赖实例字段（<code>this</code>.xxx）</li>
      <li><strong>静态工厂构造函数</strong>——用 <code>factory</code> 返回缓存、单例时</li>
      <li><strong>顶层入口</strong>——放在类里就必须显式 <code>static</code></li>
    </ol>

    <h3 id="static-recommend">推荐加</h3>
    <ol>
      <li>纯工具方法 / 全局帮助函数——比散在顶层更可读</li>
      <li>与实例无关的常量列表 / 映射</li>
    </ol>

    <h3 id="static-never">绝不加</h3>
    <ol>
      <li>实例字段 / 实例方法 / 普通命名构造函数</li>
      <li>重写父类方法（如 <code>toString</code>）</li>
      <li>Widget 生命周期回调（如 <code>build</code> 方法）</li>
    </ol>
  </article>
</body>
</html>`,Bd=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Flutter 跨平台开发笔记</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body {
      font-family: 'Century Gothic', -apple-system, BlinkMacSystemFont, sans-serif;
      max-width: 760px;
      margin: 40px auto;
      padding: 24px;
      line-height: 1.8;
      color: #2c3e50;
      background: #fff;
    }
    h1 { font-size: 32px; margin-bottom: 16px; color: #2c3e50; line-height: 1.3; }
    h2 {
      font-size: 26px; font-weight: 700;
      margin: 48px 0 16px;
      padding-left: 14px;
      border-left: 4px solid #e67e22;
      scroll-margin-top: 24px;
    }
    h3 {
      font-size: 20px; font-weight: 600;
      margin: 32px 0 12px;
      color: #2c3e50;
      scroll-margin-top: 24px;
    }
    h4 {
      font-size: 17px; font-weight: 600;
      margin: 24px 0 8px;
      color: #2c3e50;
    }
    p { margin: 16px 0; }
    a { color: #3498db; }
    code {
      background: rgba(230, 126, 34, 0.08);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 0.9em;
      color: #af601a;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre {
      background: #1e293b; color: #e2e8f0;
      padding: 16px 20px;
      border-radius: 12px;
      overflow-x: auto;
      font-size: 13px; line-height: 1.65;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre code { background: none; color: inherit; padding: 0; font-size: inherit; }
    blockquote {
      border-left: 3px solid #e67e22;
      padding: 8px 16px;
      margin: 20px 0;
      color: #7f8c8d;
      background: #fdf6ee;
      border-radius: 0 8px 8px 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
      font-size: 13.5px;
    }
    th, td {
      border: 1px solid #e5e5e5;
      padding: 8px 12px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #fafafa;
      font-weight: 600;
    }
    ul, ol { padding-left: 1.6em; margin: 16px 0; }
    li { margin: 4px 0; }
    .lead {
      font-size: 17px;
      color: #7f8c8d;
      margin-bottom: 28px;
    }
    @media (max-width: 768px) {
      body { padding: 16px; margin: 20px auto; font-size: 15px; }
      h1 { font-size: 26px; }
      h2 { font-size: 22px; }
      h3 { font-size: 18px; }
    }
  </style>
</head>
<body>
  <article>
    <p class="lead">
      Flutter 跨端开发的核心要点整理：<strong>Widget 体系与四棵树、状态管理、路由管理、Key 原理、Provider 状态共享</strong>，
      附上常用学习资料链接。
    </p>

    <h2 id="resources">学习资料</h2>
    <ul>
      <li>Flutter 环境配置：<a href="https://blog.csdn.net/z119901214/article/details/95540557">CSDN 配置教程</a></li>
      <li>Flutter 热重载（保存时更新预览）：<a href="https://docs.flutter.cn/tools/hot-reload/">官方文档</a></li>
      <li>Flutter 实战（第二版）：<a href="https://book.flutterchina.club/">在线阅读</a></li>
      <li>Flutter 中文网文档：<a href="https://doc.flutterchina.club/">doc.flutterchina.club</a></li>
      <li>Flutter 官方中文版文档：<a href="https://docs.flutter.cn/">docs.flutter.cn</a></li>
      <li>Material Design 图标：<a href="https://material.io/tools/icons/">material.io/icons</a></li>
    </ul>

    <h2 id="widget">一、Widget 基础</h2>

    <h3 id="four-trees">Flutter 中的四棵树</h3>
    <img src="/images/blog/feishu/Vh2YbJsV1oNDH3xe6FecUAJMn1e.png" alt="Flutter 四棵树：Widget / Element / Render / Layer">
    <ol>
      <li><strong>Widget</strong>：描述 UI 的配置信息</li>
      <li><strong>Element</strong>：根据 Widget 的描述生成真正的实例</li>
      <li><strong>Render</strong>：应用界面的布局和绘制，保存了元素的大小、布局、颜色等信息</li>
      <li><strong>Layer</strong></li>
    </ol>

    <h3 id="widget-classification">Widget 分类</h3>
    <p>在 Flutter 中，widget 用来描述一个 UI 的配置信息（包括内容、布局信息等），是<strong>不可变的</strong>（immutable）。</p>
    <p>Widget 有两类：</p>
    <ul>
      <li><strong>StatelessWidget</strong>：无状态</li>
      <li><strong>StatefulWidget</strong>：有状态。由于 widget 是不可变的，对于有状态的组件，需要引入 <code>state</code> 来描述其布局和内容。可以跟随状态（即变量）进行变化，然后根据该 state 生成 widget，再进行页面更新。</li>
    </ul>
    <blockquote>
      <p>当 widget 发生改变时，会触发框架重建 widget 树。Flutter 会遍历 widget 树中每个节点，逐一比较新的 widget 和原先的 widget：</p>
      <ul>
        <li>如果新老 widget 为同一类型，但配置改变，仅修改对应 RenderObject 的配置</li>
        <li>如果新老 widget 不为同一类型，则将对应的 widget、element、RenderObject 节点从树上移除，并用新的对象替换</li>
      </ul>
    </blockquote>

    <h2 id="state-management">二、状态管理</h2>

    <h3 id="state-management-ways">状态管理方式</h3>
    <ol>
      <li><strong>组件管理自己的状态</strong>：一个组件的颜色、动画等外观属性最好采取这种方式</li>
      <li><strong>由父组件管理状态</strong>：全局的用户信息（例如：表单中复选框的选中状态、滑块的位置）&amp; 有些状态需要几个组件共享使用的情况</li>
      <li><strong>混合管理</strong>：既有自己管理的部分，也有父组件管理的部分</li>
    </ol>

    <h3 id="state-management-impl">状态管理实现</h3>
    <ol>
      <li>管理自身状态：使用 <code>setState()</code> 更新 UI 状态</li>
      <li>管理子组件状态：用<strong>回调函数</strong>。将包含状态更新（即 <code>setState</code>）功能的函数传递给子组件，让子组件在合适的地方调用。</li>
    </ol>

    <h4>关于回调函数</h4>
    <p>除了使用普通的 <code>Function(传参类型)</code> 外，Flutter 中有以下预定义的回调函数类型：</p>
    <table>
      <thead>
        <tr><th>类型（typedef）</th><th>实际签名</th><th>典型场景举例</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>VoidCallback</strong></td><td><code>void Function()</code></td><td>按钮点击、动画完成</td></tr>
        <tr><td><strong>ValueChanged&lt;T&gt;</strong></td><td><code>void Function(T value)</code></td><td>值变化回传（如 <code>Switch.onChanged</code>）</td></tr>
        <tr><td><strong>ValueSetter&lt;T&gt;</strong></td><td><code>void Function(T value)</code></td><td>语义上强调「设置」而非「变化」</td></tr>
        <tr><td><strong>ValueGetter&lt;T&gt;</strong></td><td><code>T Function()</code></td><td>懒取值</td></tr>
        <tr><td><strong>AsyncCallback</strong></td><td><code>Future&lt;void&gt; Function()</code></td><td>异步操作完成回调</td></tr>
        <tr><td><strong>GestureTapCallback</strong></td><td><code>void Function()</code></td><td>点击手势回调</td></tr>
        <tr><td><strong>GestureLongPressCallback</strong></td><td><code>void Function()</code></td><td>长按手势回调</td></tr>
        <tr><td><strong>GestureDragStartCallback</strong></td><td><code>void Function(DragStartDetails)</code></td><td>拖动开始</td></tr>
        <tr><td><strong>GestureDragUpdateCallback</strong></td><td><code>void Function(DragUpdateDetails)</code></td><td>拖动中</td></tr>
        <tr><td><strong>GestureDragEndCallback</strong></td><td><code>void Function(DragEndDetails)</code></td><td>拖动结束</td></tr>
        <tr><td><strong>RouteFactory</strong></td><td><code>Route&lt;dynamic&gt; Function(RouteSettings)</code></td><td>路由生成器</td></tr>
        <tr><td><strong>LocaleChangedCallback</strong></td><td><code>void Function(Locale? locale)</code></td><td>语言切换监听</td></tr>
      </tbody>
    </table>

    <h2 id="routing">三、路由管理</h2>

    <h3 id="route-basic">使用路由跳转页面</h3>
    <ol>
      <li>Navigator 是路由管理组件，提供打开和退出路由的方法：
        <ul>
          <li><code>Navigator.push(context, route)</code>：路由入栈，打开一个新页面，返回值是一个 Future 对象</li>
          <li><code>Navigator.pop(context, [result])</code>：路由出栈，关闭页面</li>
        </ul>
      </li>
      <li><code>MaterialPageRoute</code> 继承自 <code>PageRoute</code>，定义了路由构建及切换时过渡动画的相关接口。能够针对不同平台实现与平台页面切换动画风格一致的过渡：Android 是上下滑动，iOS 是左右滑动。</li>
    </ol>

    <h4>示例</h4>
    <pre><code>class TipRoute extends StatelessWidget {
  TipRoute({Key key, required this.text}) : super(key: key);
  final String text;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text("提示")),
      body: Padding(
        padding: EdgeInsets.all(18),
        child: Center(
          child: Column(
            children: &lt;Widget&gt;[
              Text(text),
              ElevatedButton(
                onPressed: () =&gt; Navigator.pop(context, "我是返回值"),
                child: Text("返回"),
              )
            ],
          ),
        ),
      ),
    );
  }
}</code></pre>

    <h3 id="named-route">命名路由</h3>
    <p>注册路由表：</p>
    <pre><code>MaterialApp(
  title: 'Flutter Demo',
  initialRoute: "/",
  theme: ThemeData(primarySwatch: Colors.blue),
  routes: {
    "new_page": (context) =&gt; NewRoute(),
    "/": (context) =&gt; MyHomePage(title: 'Flutter Demo Home Page'),
  }
);</code></pre>

    <p>用路由名打开页面：</p>
    <pre><code>onPressed: () {
  Navigator.pushNamed(context, "new_page");
},</code></pre>

    <h3 id="route-args">路由传参</h3>
    <p>对于命名路由，通过 <code>arguments</code> 传参：</p>
    <pre><code>Navigator.of(context).pushNamed("new_page", arguments: "hi");

class EchoRoute extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    // 获取路由参数
    var args = ModalRoute.of(context).settings.arguments;
    // ...
  }
}</code></pre>

    <h3 id="route-guard">路由跳转前置处理</h3>
    <p>典型适用场景：访问需要登录的页面，在 <code>onGenerateRoute</code> 中判断并拦截：</p>
    <pre><code>MaterialApp(
  initialRoute: "index",
  onGenerateRoute: myGenerateRoute,
);

String routeBeforeHook(RouteSettings settings) {
  final token = Global.prefs.getString('token') ?? '';
  if (token != '') {
    if (settings.name == 'login') return 'index';
    return settings.name;
  }
  return 'login';
}

Route&lt;dynamic&gt; myGenerateRoute(RouteSettings settings) {
  String routeName = routeBeforeHook(settings);
  return MaterialPageRoute(builder: (context) {
    switch (routeName) {
      case "index": return MyHomePage();
      case "login": return LoginScreen();
      default: return Scaffold(body: Center(child: Text("页面不存在")));
    }
  });
}</code></pre>

    <h2 id="key">四、Key 的原理和用法</h2>

    <h3 id="key-purpose">Key 的作用</h3>
    <p>每个 widget 都有一个 Key，能够解决类似「不同 widget 混淆」的问题。</p>

    <h3 id="key-types">Key 的种类</h3>
    <ul>
      <li><strong>LocalKey（局部键）</strong>：在同一级中（对于 widget）要唯一，可以理解为「同级唯一性」。
        <ul>
          <li><code>ValueKey</code>、<code>ObjectKey</code>、<code>UniqueKey</code></li>
        </ul>
      </li>
      <li><strong>GlobalKey（全局键）</strong>：在整个 App 中必须唯一。即使 widget 树的节点改变，其内容（GlobalKey 定义的变量）不改变。</li>
    </ul>
    <blockquote>
      <p>使用 <code>GlobalKey</code> 不应该在每次 <code>build</code> 的时候重建 <code>GlobalKey</code>，它应该是 State 拥有的长期存在的对象。</p>
    </blockquote>

    <h4>获取对应的 State</h4>
    <pre><code>// 获取当前组件的 count 变量
floatingActionButton: FloatingActionButton(
  onPressed: () {
    print((_globalKey.currentState as _BoxState).count);
  },
  child: Icon(Icons.wifi_protected_setup),
)

// 修改组件的 count 变量
onPressed: () {
  final state = _globalKey.currentState as _BoxState;
  state.setState(() {
    state.count++;
  });
}</code></pre>
    <p><strong>注意</strong>：修改 state 时，记得使用 setState 来触发 UI 的刷新。</p>

    <h4>获取对应的 context（用于获取 widget 的尺寸、位置）</h4>
    <pre><code>final renderBox = _globalKey.currentContext!.findRenderObject() as RenderBox;
renderBox.size;                        // 获取尺寸
renderBox.localToGlobal(Offset.zero);  // 获取位置</code></pre>

    <h4>获取对应的 widget（如颜色等属性）</h4>
    <pre><code>onPressed: () {
  final widget = _globalKey.currentWidget as Box;
  print(widget.color);
}</code></pre>

    <h2 id="provider">五、Provider 库的使用</h2>

    <p>Provider 库用于「<strong>跨页面、跨组件共享 + 会变化</strong>」的场景。</p>

    <h3 id="provider-scenarios">典型场景</h3>
    <ol>
      <li><strong>全局状态 / 会话级</strong>
        <ul>
          <li>用户登录态（AuthProvider）</li>
          <li>主题 / 国际化（ThemeProvider、LocaleProvider）</li>
          <li>环境配置（FlavorProvider、FeatureFlagProvider）</li>
        </ul>
      </li>
      <li><strong>页面级共享</strong>
        <ul>
          <li>购物车（CartProvider）</li>
          <li>筛选条件（FilterProvider）</li>
          <li>分页列表控制器（PagingProvider）</li>
        </ul>
      </li>
      <li><strong>复杂表单 / 多步向导</strong>
        <ul>
          <li>表单数据模型（FormProvider）</li>
          <li>步骤状态机（WizardProvider）</li>
        </ul>
      </li>
      <li><strong>异步一次性数据</strong>
        <ul>
          <li>网络请求结果（FutureProvider）</li>
          <li>WebSocket 消息流（StreamProvider）</li>
        </ul>
      </li>
      <li><strong>需要 dispose 的资源</strong>
        <ul>
          <li>蓝牙连接（BleClient）</li>
          <li>数据库 DAO（AppDatabase）</li>
          <li>计时器 / 动画控制器</li>
        </ul>
      </li>
    </ol>

    <h3 id="provider-usage">三种使用方法</h3>
    <pre><code>// 1. Consumer —— 监听状态变化，自动重建
Consumer&lt;VocabularyProvider&gt;(
  builder: (context, provider, child) {
    return Text('单词数量: \${provider.words.length}');
  },
)

// 2. context.watch —— 简洁的监听方式
Widget build(BuildContext context) {
  final provider = context.watch&lt;VocabularyProvider&gt;();
  return Text('单词数量: \${provider.words.length}');
}

// 3. context.read —— 不监听，只获取实例（用于事件处理）
void _addWord() {
  final provider = context.read&lt;VocabularyProvider&gt;();
  provider.addWord(newWord); // 不会重建当前 Widget
}</code></pre>

    <h2 id="summary">小结</h2>
    <p>
      Flutter 的核心心智模型可以总结为「<strong>声明式 UI + 不可变 Widget + 状态驱动重建</strong>」。
      理解四棵树（Widget / Element / Render / Layer）以及它们之间的对应关系，是理解 Flutter 性能与渲染管线的基础；
      状态管理的关键不在于选择哪种库（<code>setState</code>、<code>Provider</code>、<code>Riverpod</code> 等），而在于「<strong>状态属于谁、由谁负责更新</strong>」的设计划分。
    </p>
  </article>
</body>
</html>`,Vd=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Unity XR 开发笔记</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body {
      font-family: 'Century Gothic', -apple-system, BlinkMacSystemFont, sans-serif;
      max-width: 760px;
      margin: 40px auto;
      padding: 24px;
      line-height: 1.8;
      color: #2c3e50;
      background: #fff;
    }
    h1 { font-size: 32px; margin-bottom: 16px; color: #2c3e50; line-height: 1.3; }
    h2 {
      font-size: 26px; font-weight: 700;
      margin: 48px 0 16px;
      padding-left: 14px;
      border-left: 4px solid #e67e22;
      scroll-margin-top: 24px;
    }
    h3 {
      font-size: 20px; font-weight: 600;
      margin: 32px 0 12px;
      color: #2c3e50;
      scroll-margin-top: 24px;
    }
    h4 {
      font-size: 17px; font-weight: 600;
      margin: 24px 0 8px;
      color: #2c3e50;
    }
    p { margin: 16px 0; }
    a { color: #3498db; }
    code {
      background: rgba(230, 126, 34, 0.08);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 0.9em;
      color: #af601a;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre {
      background: #1e293b; color: #e2e8f0;
      padding: 16px 20px;
      border-radius: 12px;
      overflow-x: auto;
      font-size: 13px; line-height: 1.65;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre code { background: none; color: inherit; padding: 0; font-size: inherit; }
    blockquote {
      border-left: 3px solid #e67e22;
      padding: 8px 16px;
      margin: 20px 0;
      color: #7f8c8d;
      background: #fdf6ee;
      border-radius: 0 8px 8px 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
      font-size: 14px;
    }
    th, td {
      border: 1px solid #e5e5e5;
      padding: 8px 12px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #fafafa;
      font-weight: 600;
    }
    ul, ol { padding-left: 1.6em; margin: 16px 0; }
    li { margin: 4px 0; }
    .lead {
      font-size: 17px;
      color: #7f8c8d;
      margin-bottom: 28px;
    }
    @media (max-width: 768px) {
      body { padding: 16px; margin: 20px auto; font-size: 15px; }
      h1 { font-size: 26px; }
      h2 { font-size: 22px; }
      h3 { font-size: 18px; }
    }
  </style>
</head>
<body>
  <article>
    <p class="lead">
      本文整理 Unity XR 开发中的核心模块：<strong>基本操作、XR Interaction Toolkit（XRI）、Input System、物理模拟</strong>，
      附上常用学习资料链接。
    </p>

    <h2 id="resources">一、学习资料</h2>
    <ul>
      <li>Unity 基本操作学习：<a href="https://www.bilibili.com/video/BV1gQ4y1e7SS">B 站视频链接</a></li>
      <li>HTC 环境配置：<a href="https://www.bilibili.com/video/BV1mS421R7be">B 站视频链接</a></li>
      <li>Vision Pro 开发配置：<a href="https://www.bilibili.com/cheese/play/ep1120469">B 站视频链接</a></li>
      <li>XRI 参考视频：<a href="https://www.bilibili.com/video/BV14pSbYsEPz">B 站视频链接</a></li>
    </ul>

    <h2 id="xri">二、XR Interaction Toolkit（XRI）</h2>

    <h3 id="xr-origin">XR Origin（玩家原点）</h3>
    <p>
      XR Origin 是 XR 场景中<strong>代表玩家的坐标原点</strong>，承载相机、手柄等设备的位置与朝向。
      所有的交互（射线、抓取、传送）都基于 XR Origin 坐标系计算。
    </p>

    <h3 id="input-system-xr">输入系统</h3>
    <p>Unity 推荐使用新的 <strong>Input System Package</strong> 来处理 XR 设备输入：</p>
    <img src="/images/blog/feishu/OCekbz53do0AcIxEHxDcA1OVnec.png" alt="XR Interaction Toolkit 输入系统">
    <ul>
      <li>Unity Input System 使用方法：<a href="https://docs.unity3d.com/Packages/com.unity.inputsystem@1.14/manual/index.html">官方文档</a></li>
      <li>Unity XR 输入设备信息：<a href="https://docs.unity.cn/Manual/xr_input.html">官方文档</a></li>
      <li>Unity VR + XRI 3 输入系统配置：<a href="https://blog.csdn.net/qq_46044366/article/details/132319756">CSDN 博客</a></li>
    </ul>
    <img src="/images/blog/feishu/UlQ5bHl3xoCBAHxDwf6cdgtwnog.png" alt="XR 输入设备绑定示意">
    <img src="/images/blog/feishu/ZLWHbtEKgo4B83x3vX9cgMMinnh.png" alt="XR 控制器按键映射">
    <p>
      在 XR 场景中，常见的输入需求包括：
    </p>
    <ul>
      <li>手柄按钮（Trigger / Grip / Menu）</li>
      <li>手柄摇杆（Thumbstick）</li>
      <li>手柄位姿（Position + Rotation）</li>
      <li>手势识别（Hand Tracking）</li>
    </ul>

    <h3 id="htc-vive">HTC VIVE Basic Input for OpenXR</h3>
    <p>通过 OpenXR 接入 VIVE 头显与手柄，参考：<a href="https://developer.vive.com/resources/openxr/unity/tutorials/basic-input-for-openxr/">HTC VIVE Basic Input for OpenXR</a>。</p>
    <blockquote>
      <p>
        XRI（XR Interaction Toolkit）封装了常见的 XR 交互模式：<strong>近距抓取（Near Grab）、远距射线抓取（Far Ray Grab）、UI 交互、传送（Teleport）</strong>等，
        大幅简化了 XR 应用开发。
      </p>
    </blockquote>

    <h2 id="input-system">三、Input System（输入系统）</h2>

    <h3 id="input-action">Input Action Asset</h3>
    <p>
      建议使用 <strong>Input Action Asset</strong>（.inputactions 文件）来统一管理输入配置，把输入「数据化」：
    </p>
    <ul>
      <li><strong>Action Map</strong>：按场景/角色分组（如 Player、UI）</li>
      <li><strong>Action</strong>：具体的输入动作（如 Jump、Move）</li>
      <li><strong>Binding</strong>：动作到具体输入设备的映射（如键盘 Space、XRI 手柄 Trigger）</li>
    </ul>

    <h3 id="xr-input-types">XR 输入类型</h3>
    <table>
      <thead>
        <tr><th>输入类型</th><th>XR 中的获取方式</th><th>典型用途</th></tr>
      </thead>
      <tbody>
        <tr><td>Vector2</td><td>Thumbstick / Touchpad</td><td>移动、转向</td></tr>
        <tr><td>Button</td><td>Trigger / Grip / Face Button</td><td>抓取、确认、射击</td></tr>
        <tr><td>Pose</td><td>设备位姿 (Position + Rotation)</td><td>射线、手部 IK</td></tr>
        <tr><td>Trigger (float)</td><td>扳机按压程度</td><td>力度交互、握力反馈</td></tr>
      </tbody>
    </table>

    <h2 id="physics">四、Unity 物理模拟</h2>
    <img src="/images/blog/feishu/PyjJbekQnob2tyxnuA9cWpdcn7d.png" alt="Unity 碰撞与触发条件示意图">

    <h3 id="collision-conditions">产生碰撞的条件</h3>
    <ol>
      <li>若要产生碰撞，<strong>双方都要有碰撞器</strong></li>
      <li>运动的一方<strong>一定要有刚体</strong>，另一方有无刚体无所谓</li>
    </ol>
    <blockquote>
      <p>注：如果运动的一方无刚体，它去碰撞静止的刚体，相当于没撞上。</p>
    </blockquote>

    <h3 id="contact-types">接触的两种方式</h3>
    <ol>
      <li><strong>Collision 碰撞</strong>：造成物理碰撞，可以在碰撞时执行 <code>OnCollision</code> 事件</li>
      <li><strong>Trigger 触发</strong>：取消所有的物理碰撞，可以在触发时执行 <code>OnTrigger</code> 事件</li>
    </ol>
    <blockquote>
      <p>注：两个物体接触不可能同时产生碰撞 + 接触，最多产生一种。但是可以 A、B 产生碰撞，A、C 产生触发。</p>
    </blockquote>

    <h3 id="condition-detail">产生不同方式接触的条件</h3>
    <table>
      <thead>
        <tr><th>方式</th><th>条件</th></tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Collision 碰撞</strong></td>
          <td>
            1. 双方都有碰撞体<br>
            2. 运动的一方必须有刚体<br>
            3. 双方不可同时勾选 Kinematic 运动学<br>
            4. 双方都不可勾选 Trigger 触发器
          </td>
        </tr>
        <tr>
          <td><strong>Trigger 触发</strong></td>
          <td>
            1. 双方都有碰撞体<br>
            2. 运动的一方必须是刚体<br>
            3. 至少一方勾选 Trigger 触发器
          </td>
        </tr>
      </tbody>
    </table>

    <p>参考：<a href="https://blog.csdn.net/renatqiang/article/details/47682449">CSDN 博客</a></p>

    <h2 id="xr-tips">五、XR 开发小贴士</h2>
    <ul>
      <li><strong>性能优先</strong>：XR 应用对帧率要求严格（一般要求 90 FPS），场景多边形数、shader 复杂度都要严格控制</li>
      <li><strong>空间音频</strong>：XR 体验强烈依赖空间音频，建议尽早集成 <code>AudioSource</code> 的 Spatial Blend 设置</li>
      <li><strong>舒适度</strong>：避免强制瞬移、避免持续高速运动、避免立体视觉冲突</li>
      <li><strong>输入抽象</strong>：用 Input Action Asset 抽象所有输入，方便跨平台（Quest / Vision Pro / PC VR）切换</li>
    </ul>
  </article>
</body>
</html>`,jd=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>雅思备考经验分享</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body {
      font-family: 'Century Gothic', -apple-system, BlinkMacSystemFont, sans-serif;
      max-width: 760px;
      margin: 40px auto;
      padding: 24px;
      line-height: 1.8;
      color: #2c3e50;
      background: #fff;
    }
    h1 { font-size: 32px; margin-bottom: 16px; color: #2c3e50; line-height: 1.3; }
    h2 {
      font-size: 26px; font-weight: 700;
      margin: 48px 0 16px;
      padding-left: 14px;
      border-left: 4px solid #e74c3c;
      scroll-margin-top: 24px;
    }
    h3 {
      font-size: 20px; font-weight: 600;
      margin: 32px 0 12px;
      color: #2c3e50;
      scroll-margin-top: 24px;
    }
    h4 {
      font-size: 17px; font-weight: 600;
      margin: 24px 0 8px;
      color: #2c3e50;
    }
    p { margin: 16px 0; }
    a { color: #3498db; }
    code {
      background: rgba(231, 76, 60, 0.08);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 0.9em;
      color: #c0392b;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre {
      background: #1e293b; color: #e2e8f0;
      padding: 16px 20px;
      border-radius: 12px;
      overflow-x: auto;
      font-size: 13px; line-height: 1.65;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre code { background: none; color: inherit; padding: 0; font-size: inherit; }
    blockquote {
      border-left: 3px solid #e74c3c;
      padding: 8px 16px;
      margin: 20px 0;
      color: #7f8c8d;
      background: #fdf2ef;
      border-radius: 0 8px 8px 0;
    }
    ul, ol { padding-left: 1.6em; margin: 16px 0; }
    li { margin: 4px 0; }
    .lead {
      font-size: 17px;
      color: #7f8c8d;
      margin-bottom: 28px;
    }
    @media (max-width: 768px) {
      body { padding: 16px; margin: 20px auto; font-size: 15px; }
      h1 { font-size: 26px; }
      h2 { font-size: 22px; }
      h3 { font-size: 18px; }
    }
  </style>
</head>
<body>
  <article>
    <p class="lead">
      分享一些雅思<strong>纸笔考试</strong>的技巧和准备方法，按照考试顺序来讲：听力 → 阅读 → 写作 → 口语。
      本文以经验总结为主，适合「英语基础尚可但需要冲刺 7+」的同学参考。
    </p>

    <h2 id="listening">一、听力（40 题）</h2>

    <h3 id="listening-sense">1. 听感反应：需日常积累</h3>
    <ul>
      <li>推荐王陆的《<strong>雅思王听力</strong>》，跟着音频进行默写，训练听到词语的快速反应，并且能够巩固单词拼写。内容很多，都是以前雅思听力真题出现的单词，可以有针对性地练。比如：对英语数字反应不行，就专门练数字专题。</li>
      <li>平时碎片时间多听英语：每日英语听力 app、Podcast、英语电台、英语公众号（中国日报学霸课堂）等都有很好的英语音频资源，而且内容也挺有趣的。这一过程可以锻炼抓住或者推测听力核心内容的能力。</li>
      <li>考试前保持听力做题手感。做错很多的篇章可以进行<strong>精听训练</strong>——循环播放语句 3-5 遍，进行默写。精听默写的过程追求准确复现原文，这样才能锻炼听语篇细节的能力。</li>
    </ul>

    <h3 id="listening-scan">2. 审题</h3>
    <p>以前我做题最难受的地方在于来不及把题目读完就开始了，以至于做的时候又要看题又要听题，很难做到抓住关键。对于这一问题，一方面要锻炼阅读的速度，另一方面要学会抓关键词。</p>

    <h4>对于选择题</h4>
    <ul>
      <li>先看题干问的对象是关于什么（人？事？物？），问的是什么方面（Why/reason？How？Who？When？....）</li>
      <li>再看选项，根据选项的内容可以大致推断听力所述事件的一个情景</li>
    </ul>
    <blockquote>
      <p>时间紧张的情况下，选项短的题目我会先不看选项，因为在听的时候同步进行短的选项阅读我的脑子还是能够 handle 的。而选项比较长的建议在听力给的间隙时间中阅读。注意：不要忽略一些表示时间或者程度等的词语，可能会成为混淆项。</p>
    </blockquote>

    <h4>对于填空题</h4>
    <ul>
      <li>先看最上方要求，是要填几个词？大部分是 <code>no more than one word</code>，也有 <code>no more than two words AND/OR a number</code>。</li>
      <li>先阅读前后语句，大致看一下此处所讲的内容</li>
      <li>根据前后文以及篇章的主题推测该空大概关于什么。比如，说到砍树破坏生态，使得 XX 丧失 habitat，那么很有可能这个 XX 就是 bird 之类的动物。</li>
      <li>注意关注空前后的词语，从而推断该空的词性。比如，空后面是一个物品，那么这个空估计是个形容词。</li>
    </ul>

    <h4>所有题型通用的技巧：抓 keyword 用于定位</h4>
    <p>keyword 是一句话的核心对象。此外，时间节点、人名、专有名词往往也是重要的 keyword。听的时候可以根据这些词来知道，目前音频讲到哪里了（雅思听力的题目答案是按顺序出现在音频中的）。</p>

    <h3 id="listening-practice">3. 做题</h3>
    <ul>
      <li>只做<strong>剑桥雅思官方真题集</strong>，每年会出一本。可以从最新的开始做。音频可以在「小站雅思」app 上听，这个 app 可以进行精听训练等，可以计算和记录得分，还是很好用的。</li>
      <li>对于做得很不好的几篇，建议进行<strong>精听</strong>，一句循环播放 3-5 遍，默写下来再对照原文，看看自己容易听漏什么内容。是因为连读、口音等听不清，还是单词不熟，有针对性地去改进。</li>
      <li>听力这个是需要磨练的，阅读也是。考前的冲刺阶段，每天早上抽 30 分钟做一篇听力或阅读。限时完成，提升速度和专注度。</li>
    </ul>

    <h2 id="reading">二、阅读（40 题）</h2>
    <p>阅读主要是篇幅比较大，题也比较多，对我来说<strong>做题速度是主要的挑战</strong>。方法就是多练 + 技巧。</p>

    <h3 id="reading-skill">做题技巧</h3>
    <ul>
      <li><strong>找定位词和关键词</strong>。我是先看题再看文章的。以前是先把题目全看完，但后来发现划不来，做到后面忘了之前读的题。所以我现在是看一部分题读一下文章做掉一部分再往下看。</li>
      <li>要注意的是雅思阅读有的题型答案是按顺序出现在文章中的（填空题、判断题），但有些不是（人名段落匹配题、段落小标题匹配题）。</li>
      <li>定位词有些不是一模一样地出现在文中，很有可能是用了近义词或者替换的表达，这种就比较难，需要仔细读。有些定位词是非常 nice 的，比如：时间节点、人名、专有名词等，这种数字、大写的东东之类的，眼睛扫过去就能找到在文中的位置。</li>
    </ul>

    <h3 id="reading-prep">备考方法</h3>
    <ul>
      <li>关于词汇量，实话说我没有坚持背完任何一本单词书，我就有时候刷刷百词斩。总体上，雅思词汇比托福少而且相对简单一些（都说托福有好多是学术词语）。英语基础不错的同学在词汇上可以少花时间。</li>
      <li>关于刷题，建议做<strong>剑桥雅思真题 9-17</strong>，再往前就太老了。</li>
      <li>和听力一样，错题很多的文章建议做<strong>精读</strong>，把关键的语句进行对照翻译，看看自己是由于句式复杂看不懂，还是单词理解上出问题等等。然后吸取经验，争取下一次不犯同样的错误。</li>
    </ul>

    <h2 id="writing">三、写作（小作文 + 大作文）</h2>
    <p>写作时间蛮紧张的，反正对我这种脑子慢的人很不友好。需要加强训练，熟练掌握审题和答题技巧。</p>

    <h3 id="writing-prep">备考方法</h3>
    <ul>
      <li>不同类型有不同的答题技巧，可以看一些网上资料。</li>
      <li>考前可以准备的一是<strong>固定表达</strong>，比如小作文中如何描述数据震荡或者趋于平稳、大作文的一些固搭词组等；二是<strong>大作文语料</strong>，即常见话题有哪些观点是可以作为论点的；三是<strong>句型</strong>，要牢记常用的句式用法，最好能够熟练地交替运用在作文中，句式的变化也是雅思作文的一个踩分点。</li>
      <li><strong>不建议背模板</strong>，雅思考官看够了大陆考生的模板句式，有一些他们非常不喜欢见到。</li>
      <li>有些不是地道的书面语，是雅思写作的忌讳。比如：<code>more and more people</code> 错错错，用 <code>an increasing number of people</code> 比较好。</li>
      <li>小作文出现地图和流程图的概率虽然较小，但是备考时也需要积累一些固定句型和搭配。</li>
      <li>备考的时候建议写作也要像阅读和听力一样多练手，最好掐时间做。刚开始了解写作题型的时候可以分题型进行练习，掌握各类题型的套路。</li>
      <li>考试时，一定要先审清楚题目，看看问题的核心是什么，到底要讨论的有哪几个问题（大作文可能是只问观点类型，也有可能是既问原因、又问措施......），构思一个大纲。虽然写作没有提供草稿纸，但是可以在问卷上大致地先写一下框架。</li>
      <li>推荐资料：《<strong>顾家北手把手教你雅思写作</strong>》、《<strong>顾家北词伙</strong>》</li>
    </ul>

    <h2 id="speaking">四、口语</h2>

    <h3 id="speaking-practice">练习和备考方法</h3>
    <ul>
      <li>我们<strong>缺乏语言环境</strong>是口语训练的主要问题。我是在备考期间根据口语话题库自己对自己说（可以对镜子，会比较有感觉），觉得难的问题就去网上搜一搜相关的分享视频等。如果能够找到 partner 对练是最好的。</li>
      <li>自己练习的时候可以<strong>录下来</strong>，后续回放去了解自己的问题。</li>
      <li>各种类型的题，回答也是有一定的技巧的，可以上网查。</li>
      <li>关于准备口语题库。每 <strong>4 个月</strong>口语换一次新题，题库在网上都能找到，各大机构也都有。准备的策略是<strong>串题</strong>，尤其是 part 2 的问题，要求考生 describe 一个人/事/物，可以根据自身经历把题库中几个相关的问题当成一个话题来准备，这样就只需要想好一件经历，准备好相应的语料就可以解决好几个问题。（比如，1-4 月有几个 part 2 题分别是：Describe an interesting old person you met、Describe an interesting neighbor、Describe a person you know who loves to grow vegetables/fruits，就可以构思一个有趣的老年邻居，而且他喜欢侍弄花草）。只是个例子，串题主要看自己喜好，怎么舒服怎么来。</li>
      <li>事实上，<strong>雅思考试考官不会追究你说的内容真不真实</strong>，只要是积极向上、不涉及政治敏感都可以。这也就意味着对于一些奇奇怪怪的问题我们可能真的没什么相关经历，那准备的时候可以虚构一个情景，到时候能够表述出来即可。</li>
      <li>考试时为了表现出你用语的自然，可以多一些 <strong>facial expression</strong>，表情开心点、丰富点，我觉得也能够给考官留下比较好的印象，毕竟口语的给分还是比较主观的。</li>
      <li>另外，口语讲的内容最好是比较 special，应该是能够突出你的个性的回答，这样一来能够给考官深刻的印象，二来也能让考官确定你不是在背百搭模板。</li>
      <li>推荐资料和平台：微信公众号——「早安英文」、「跟杨帅说英语」，B 站 up 主视频（好多分享新题高分回答）</li>
    </ul>

    <h2 id="summary">小结</h2>
    <p>
      雅思备考的核心是<strong>「方法 + 持续」</strong>：
      听力靠精听与反应训练、阅读靠限时刷题与定位、写作靠句型与语料积累、口语靠录音回放与串题。
      没有捷径，但每一项都可以<strong>通过刻意练习在 2-3 个月内显著提升</strong>。
    </p>
    <p>祝各位烤鸭收获满意的成绩！</p>
  </article>
</body>
</html>`,Nd=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Harness 导论：从 LLM 到 Agent Harness</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body {
      font-family: 'Century Gothic', -apple-system, BlinkMacSystemFont, sans-serif;
      max-width: 760px;
      margin: 40px auto;
      padding: 24px;
      line-height: 1.8;
      color: #2c3e50;
      background: #fff;
    }
    h1 { font-size: 32px; margin-bottom: 16px; color: #2c3e50; line-height: 1.3; }
    h2 {
      font-size: 26px; font-weight: 700;
      margin: 48px 0 16px;
      padding-left: 14px;
      border-left: 4px solid #9b59b6;
      scroll-margin-top: 24px;
    }
    h3 {
      font-size: 20px; font-weight: 600;
      margin: 32px 0 12px;
      color: #2c3e50;
      scroll-margin-top: 24px;
    }
    p { margin: 16px 0; }
    a { color: #3498db; }
    code {
      background: rgba(155, 89, 182, 0.08);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 0.9em;
      color: #7d3c98;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre {
      background: #1e293b; color: #e2e8f0;
      padding: 16px 20px;
      border-radius: 12px;
      overflow-x: auto;
      font-size: 13px; line-height: 1.65;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre code { background: none; color: inherit; padding: 0; font-size: inherit; }
    blockquote {
      border-left: 3px solid #9b59b6;
      padding: 8px 16px;
      margin: 20px 0;
      color: #7f8c8d;
      background: #faf6fc;
      border-radius: 0 8px 8px 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
      font-size: 14px;
    }
    th, td {
      border: 1px solid #e5e5e5;
      padding: 8px 12px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #fafafa;
      font-weight: 600;
    }
    ul, ol { padding-left: 1.6em; margin: 16px 0; }
    li { margin: 4px 0; }
    .lead {
      font-size: 17px;
      color: #7f8c8d;
      margin-bottom: 28px;
    }
    @media (max-width: 768px) {
      body { padding: 16px; margin: 20px auto; font-size: 15px; }
      h1 { font-size: 26px; }
      h2 { font-size: 22px; }
      h3 { font-size: 18px; }
    }
  </style>
</head>
<body>
  <article>
    <p class="lead">
      单次调用能解决的不上 Workflow，Workflow 能解决的不上 Agent。
      每一级复杂度都带来更高的延迟、成本和调试难度。
      选择依据是任务是否真正需要那个级别的自主性。
    </p>
    <blockquote>
      <p>"Start with the simplest solution possible, and only increase complexity when needed." — Anthropic</p>
    </blockquote>

    <h2 id="evolution">一、方法论的演进：从 Prompt Engineering 到 Harness Engineering</h2>
    <p>LLM 应用工程经历了三个阶段，每个阶段的出现都由新的任务需求催生。</p>

    <h3 id="prompt-eng">1.1 Prompt Engineering（2022—2023）</h3>
    <p>
      Prompt Engineering 关注<strong>优化单次调用 LLM 的文本指令</strong>：Role 设定、few-shot 示例、Chain-of-Thought 引导。
    </p>
    <p>
      <strong>局限</strong>：随着 Agent 进入多轮交互、工具调用、长会话，「一段精心写好的 prompt」不再够用——
      模型在不同步骤需要的信息是<strong>动态变化</strong>的。
    </p>

    <h3 id="context-eng">1.2 Context Engineering（2025 上半年）</h3>
    <p>
      2025 年 6 月，Tobi Lütke（Shopify CEO）和 Andrej Karpathy 几乎同时提出 "Context Engineering"，
      随后被 Simon Willison、LangChain（Harrison Chase）、Anthropic 共同认可。
      Anthropic 在 <a href="https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents">Effective Context Engineering for AI Agents</a>（2025-09-29）中给出权威定义：
    </p>
    <blockquote>
      <p>"the set of strategies for curating and maintaining the optimal set of tokens (information) during LLM inference"</p>
    </blockquote>
    <p>
      Context Engineering 关注<strong>整个上下文窗口的内容</strong>：系统提示、工具定义、检索结果、历史消息、状态、压缩策略——
      确保模型在每一步都看到「刚好够用的信息」。
    </p>
    <p>
      <strong>局限</strong>：上下文工程仍然停留在单个上下文窗口内。而当 Agent 需要<strong>跨会话</strong>、<strong>跨上下文窗口</strong>持续执行任务时，
      需要在复杂的任务环节中稳定地运行，只对上下文内容进行优化是不够的。
    </p>

    <h3 id="harness-eng">1.3 Harness Engineering（2025 末—2026）</h3>
    <p>
      2025 年 11 月，Anthropic 在 <a href="https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents">Effective Harnesses for Long-Running Agents</a> 中首次将 Harness 概念体系化。
    </p>
    <p>
      2026 年 2 月 5 日，Mitchell Hashimoto（HashiCorp 创始人）在 <a href="https://mitchellh.com/writing/my-ai-adoption-journey">My AI Adoption Journey</a> 中给出了 Harness Engineering 的实践哲学：
    </p>
    <blockquote>
      <p>"anytime you find an agent makes a mistake, you take the time to engineer a solution such that the agent never makes that mistake again."</p>
    </blockquote>
    <p>
      6 天后，OpenAI 的 Ryan Lopopolo 发表 <a href="https://openai.com/index/harness-engineering/">Harness Engineering: Leveraging Codex in an Agent-First World</a>，
      记录用 Codex 写出约 100 万行代码、零人类编写的实验，从工程实践层面正式确立 Harness Engineering 的地位。
    </p>
    <p>
      Harness Engineering 关注<strong>模型外围的整套基础设施</strong>：工具集、AGENTS.md、结构性测试、验证脚本、子 Agent 编排、运行环境、权限边界、跨会话状态。
      <strong>目的是「让 Agent 长期、自主、安全地运行」</strong>。
    </p>
    <blockquote>
      <p>
        Harness Engineering 仍然包括 Prompt 和 Context 的设计，只是进一步在更高层面思考问题：<br>
        <strong>怎么让模型可以一直自主运行？怎么让出错的概率下降或者让 Agent 能够有效纠正错误？以及怎么让用户更好地能「驾驭」模型？</strong>
      </p>
    </blockquote>

    <h2 id="two-types">二、当前 Agent 的两大类型</h2>

    <h3 id="workflow-agent">2.1 编排型 Agent（Workflow Agents）</h3>
    <p><strong>代表项目</strong>：LangChain / LangGraph、Dify、n8n、Coze</p>
    <p>
      <strong>特征</strong>：开发者用图（DAG / StateGraph）搭好执行路径，模型在指定节点做单步推理。
      控制流由人为设定，模型不参与路由判断。适合用在<strong>专业性的应用</strong>中，人为搭建<strong>稳定可靠</strong>的工作流。
    </p>

    <h3 id="autonomous-agent">2.2 自主型 Agent（Autonomous Agents）</h3>
    <p><strong>代表项目</strong>：Claude Code、OpenAI Codex、OpenClaw、Hermes Agent</p>
    <p>
      <strong>特征</strong>：模型在一个 <strong>loop</strong> 中自主完成「plan → 调用工具 → 观察结果 → 反思 → 继续或停止」的循环。
      控制流由模型在运行时根据任务进展动态决定。适用于<strong>探索性、开放性、灵活性强</strong>的任务场景中。
    </p>

    <h3 id="harness-relation">2.3 两者与 Harness 的关系</h3>
    <blockquote>
      <p>
        个人观点：编排型 Agent 关键在于人为编排工作流和优化每个节点的执行效果——这是 Harness 的一部分实现方式，<strong>但不是 Harness 的全貌</strong>。
        Harness Engineering 更多地是针对<strong>自主型 Agent 要如何设计其工具调用、运行环境、记忆加载、任务编排、安全权限机制</strong>等的工程性实现方法，以提升用户对 Agent 的「驾驭」。
      </p>
    </blockquote>
    <ul>
      <li>编排型 Agent 根据人为搭建的工作流做决策——<strong>把约束和流程编排人为写死在流程图里</strong>。</li>
      <li>自主型 Agent <strong>给模型决策权</strong>——需要通过工具设计、上下文管理、权限边界、可观测性等来引导模型行为。</li>
    </ul>

    <h2 id="augmented-llm">三、Agent 构建基石：增强型 LLM（Augmented LLM）</h2>
    <p>在讨论 Workflow 和 Agent 之前，先理解它们共同的基础构件。增强型 LLM 是在基础模型之上叠加三种能力的系统：</p>
    <ul>
      <li><strong>工具调用（Tool Use）</strong>：让模型能够主动调用外部函数（搜索、计算、文件操作）</li>
      <li><strong>记忆（Memory）</strong>：会话内的短期记忆 + 跨会话的长期记忆（向量库 / 文件 / KV）</li>
      <li><strong>检索（Retrieval）</strong>：从外部知识库中拉取与当前任务相关的信息</li>
    </ul>
    <p>这三种能力是 Workflow 与 Agent 的共同底座——无论上层走「编排」还是「自主」路线，都依赖它们之中的至少一种来突破「纯文本对话」的局限。</p>

    <h2 id="architecture">四、架构详解</h2>

    <h3 id="basic">1️⃣ 基础架构：LLM 单次调用</h3>
    <p>
      最简单的 LLM 应用就是一次 prompt → response 的单次调用。
      适合<strong>单步推理任务</strong>：摘要、翻译、改写、问答、分类等。
      <strong>优势</strong>：最简单、可预测、易调试；<strong>劣势</strong>：没有外部信息源、没有迭代修正。
    </p>
    <pre><code>user ──prompt──&gt; LLM ──response──&gt; user</code></pre>

    <h3 id="workflow">2️⃣ 工作流（Workflows）架构</h3>
    <p>
      把 LLM 调用嵌入到预先设计好的执行流程中，<strong>控制流由开发者定义</strong>，模型只负责在指定节点做单步推理。
      典型范式包括：Prompt Chaining、Parallelization、Orchestrator-Workers、Evaluator-Optimizer。
    </p>
    <pre><code>            ┌─→ LLM ──┐
input ──→   ├─→ LLM ──┼──→ aggregator ──→ output
            └─→ LLM ──┘
   (Parallelization 示意)</code></pre>
    <p><strong>适用场景</strong>：流程固定、可拆解、可验证的任务，例如多阶段文档处理、并行多角度分析等。</p>

    <h3 id="autonomous">3️⃣ 自主 Agent（Agents）架构</h3>
    <p>
      模型在一个 <strong>loop</strong> 中自主完成「plan → 调用工具 → 观察结果 → 反思 → 继续或停止」的循环。
      工具调用、状态推进、终止决策全部交给模型。
    </p>
    <pre><code>            ┌──────────────────────────┐
            ↓                          │
goal ──→ LLM ──plan──→ tool call ──→ env
            ↑                          │
            └────── observation ←──────┘
                  (until stop or done)</code></pre>
    <p><strong>适用场景</strong>：开放式、探索性、步骤不可预知的任务，例如代码 Agent、调研 Agent 等。</p>

    <h3 id="hybrid">4️⃣ 两者的结合</h3>
    <p>
      实践中两者经常<strong>混合使用</strong>：外层是 Workflow（保证主流程可控），内层关键决策用自主 Agent（处理开放子任务）。
      这种 hybrid 模式能兼顾<strong>稳定性</strong>与<strong>灵活性</strong>，是大多数生产级 Agent 系统的真实形态。
    </p>

    <h2 id="outlook">五、Harness 展望</h2>

    <h3 id="two-paths">5.1 两条方法路径</h3>
    <ul>
      <li><strong>Orchestration-first（编排优先）</strong>：通过更精细的流程设计来约束 Agent 行为，LangGraph 是代表</li>
      <li><strong>Harness-first（Harness 优先）</strong>：通过 AGENTS.md、Skills、结构化测试、运行环境等基础设施来引导 Agent 行为，Claude Code / OpenAI Codex 是代表</li>
    </ul>
    <p>两条路径并非对立，而是<strong>互补</strong>——前者解决「流程的稳定性」，后者解决「长会话的自主性」。</p>

    <h3 id="consensus">5.2 Agent 架构的设计共识</h3>
    <ol>
      <li><strong>简单优先</strong>：能单次调用解决的不上 Workflow，能 Workflow 解决的不上 Agent</li>
      <li><strong>可观测性</strong>：任何 Agent 决策都必须能被 trace、复现、回滚</li>
      <li><strong>权限最小化</strong>：默认禁止 destructive / external action，需显式批准</li>
      <li><strong>上下文可控</strong>：Prefix Cache、压缩、摘要等机制保证上下文不爆炸</li>
      <li><strong>错误纠正</strong>：让 Agent 在出错时能识别、汇报、修复，而不是崩溃</li>
    </ol>

    <h3 id="my-view">5.3 个人理解</h3>
    <p>
      Harness Engineering 不是取代 Prompt 或 Context Engineering，而是<strong>在更高层面回答同一个问题</strong>：
      「怎么让 LLM 真正有用？」Prompt 解决单次调用质量，Context 解决单次会话质量，Harness 解决长期、自主、安全运行的质量。
    </p>
    <p>
      对开发者来说，把「Agent 会犯错」这件事<strong>当作可工程化问题</strong>（而非随机事件）来对待，是 Harness Engineering 的核心心态——
      每一次错误都问：「是 prompt 不够好？是上下文不够？还是缺少工具/验证/权限设计？」
      然后用工程手段让它<strong>下次不会再犯</strong>。
    </p>

    <h2 id="references">六、参考资料</h2>
    <ul>
      <li><a href="https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents">Anthropic — Effective Context Engineering for AI Agents</a></li>
      <li><a href="https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents">Anthropic — Effective Harnesses for Long-Running Agents</a></li>
      <li><a href="https://openai.com/index/harness-engineering/">OpenAI — Harness Engineering: Leveraging Codex in an Agent-First World</a></li>
      <li><a href="https://mitchellh.com/writing/my-ai-adoption-journey">Mitchell Hashimoto — My AI Adoption Journey</a></li>
      <li><a href="https://simonwillison.net/2025/Oct/16/claude-skills/">Simon Willison — Claude Skills are awesome</a></li>
    </ul>
  </article>
</body>
</html>`,Kd=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>缓存命中率 &amp; KV Cache</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body {
      font-family: 'Century Gothic', -apple-system, BlinkMacSystemFont, sans-serif;
      max-width: 760px;
      margin: 40px auto;
      padding: 24px;
      line-height: 1.8;
      color: #2c3e50;
      background: #fff;
    }
    h1 { font-size: 32px; margin-bottom: 16px; color: #2c3e50; line-height: 1.3; }
    h2 {
      font-size: 26px; font-weight: 700;
      margin: 48px 0 16px;
      padding-left: 14px;
      border-left: 4px solid #9b59b6;
      scroll-margin-top: 24px;
    }
    h3 {
      font-size: 20px; font-weight: 600;
      margin: 32px 0 12px;
      color: #2c3e50;
      scroll-margin-top: 24px;
    }
    p { margin: 16px 0; }
    a { color: #3498db; }
    code {
      background: rgba(155, 89, 182, 0.08);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 0.9em;
      color: #7d3c98;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre {
      background: #1e293b; color: #e2e8f0;
      padding: 16px 20px;
      border-radius: 12px;
      overflow-x: auto;
      font-size: 13px; line-height: 1.65;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre code { background: none; color: inherit; padding: 0; font-size: inherit; }
    blockquote {
      border-left: 3px solid #9b59b6;
      padding: 8px 16px;
      margin: 20px 0;
      color: #7f8c8d;
      background: #faf6fc;
      border-radius: 0 8px 8px 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
      font-size: 13.5px;
    }
    th, td {
      border: 1px solid #e5e5e5;
      padding: 8px 12px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #fafafa;
      font-weight: 600;
    }
    ul, ol { padding-left: 1.6em; margin: 16px 0; }
    li { margin: 4px 0; }
    .lead {
      font-size: 17px;
      color: #7f8c8d;
      margin-bottom: 28px;
    }
    @media (max-width: 768px) {
      body { padding: 16px; margin: 20px auto; font-size: 15px; }
      h1 { font-size: 26px; }
      h2 { font-size: 22px; }
      h3 { font-size: 18px; }
    }
  </style>
</head>
<body>
  <article>
    <p class="lead">
      「缓存命中率」和「KV Cache」涉及到<strong>三个不同层次</strong>的概念：
      <strong>KV Cache</strong>（机制层）、<strong>Prefix Cache</strong>（工程层）和<strong>缓存命中率</strong>（指标层）。
      本文逐一辨析这三个概念的边界与关系，并讨论影响命中率的工程因素。
    </p>

    <h2 id="concepts">一、缓存命中率 vs KV Cache：三个层次的概念边界</h2>

    <h3 id="three-concepts">❓ 什么是 KV Cache、Prefix Cache 与缓存命中率</h3>
    <p>
      <strong>KV Cache（Key-Value Cache）</strong> 指 Transformer 在自回归生成过程中，
      把已处理 token 的 Key 和 Value 投影张量缓存在显存中，使后续 token 的注意力计算无需对历史 token 重新做 K/V 投影。
      它存在于<strong>单个推理请求的生命周期内</strong>，请求结束即释放。
    </p>
    <p>
      <strong>Prefix Cache（前缀缓存，亦称 Prompt Cache）</strong> 指把不同请求间共享的 token 前缀对应的 KV 张量持久化保存，
      使后续命中相同前缀的请求能跳过这部分的 Prefill 计算。它是 KV Cache 在<strong>跨请求维度</strong>的工程化延展。
    </p>
    <p>
      <strong>缓存命中率（Cache Hit Rate）</strong> 指一次请求中，
      通过 Prefix Cache 直接读取（而非重新计算）的 input token 占总 input token 的比例，
      是衡量 Prefix Cache 复用效果的<strong>定量指标</strong>。
    </p>

    <h3 id="three-layers">➡️ 三层关系总览</h3>
    <table>
      <thead>
        <tr>
          <th>层次</th><th>KV Cache（机制层）</th><th>Prefix Cache（工程层）</th><th>命中率（指标层）</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>作用域</td><td>单个请求内</td><td>跨请求</td><td>单个请求的统计量</td></tr>
        <tr><td>是否可选</td><td><strong>必备</strong>，所有 LLM 推理引擎默认启用</td><td>可选，需要框架/服务支持</td><td>可选，需 API 暴露</td></tr>
        <tr><td>典型实现</td><td>HuggingFace <code>past_key_values</code>、PagedAttention</td><td>vLLM APC、SGLang RadixAttention、Anthropic Prompt Caching</td><td><code>cache_read_input_tokens</code>（Anthropic）、<code>prompt_cache_hit_tokens</code>（DeepSeek）</td></tr>
        <tr><td>主要收益</td><td>把 Decode 复杂度从 O(n²) 降到 O(n)</td><td>跳过重复前缀的 Prefill 计算</td><td>直接折算成 token 计费折扣与 TTFT 下降</td></tr>
        <tr><td>失效条件</td><td>请求结束</td><td>TTL 到期、被 LRU 淘汰、前缀不匹配</td><td>当次请求未命中 Prefix Cache</td></tr>
      </tbody>
    </table>
    <blockquote>
      <p>
        「缓存命中率」对应的<strong>不是</strong> KV Cache 本身。在 KV Cache 视角下，单请求内 100% 的 token 都「命中」——这是它的定义，讨论命中率毫无意义。
        <strong>命中率</strong>衡量的对象是 Prefix Cache，即跨请求复用的那部分 KV。
      </p>
    </blockquote>

    <h2 id="kv-mechanism">二、KV Cache 的工作机制：单请求内的 token 间复用</h2>

    <h3 id="kv-what">❓ 什么是 KV Cache</h3>
    <p>在 Transformer Decoder 的自回归生成中，第 t 步生成 token x_t 时，需要计算注意力：</p>
    <pre><code>Attention(t) = softmax(Q_t · K_{1:t}^T / √d_h) · V_{1:t}

其中:
  Q_t = x_t · W_Q          ← 当前 token 的 Query
  K_{1:t} = X_{1:t} · W_K  ← 历史所有 token 的 Key
  V_{1:t} = X_{1:t} · W_V  ← 历史所有 token 的 Value</code></pre>
    <p>
      由于历史 token 的 K_{1:t-1}、V_{1:t-1} 在每一步都<strong>不会发生变化</strong>，把它们缓存在显存中，
      每一步只需对新 token 计算 K_t、V_t 并追加到缓存末尾，即可避免 O(t) 次冗余的 K/V 投影。这就是 KV Cache。
    </p>

    <h3 id="kv-memory">💻 显存占用公式</h3>
    <p><strong>单 token KV Cache 显存公式</strong>：</p>
    <pre><code>KV(per token) = 2 × L × H_kv × d_head × bytes

      2       = K 与 V 各一份
      L       = Transformer 层数
      H_kv    = KV 头数(MHA 时 = H_q, MQA 时 = 1, GQA 时 = H_q / G)
      d_head  = 单头维度
      bytes   = 数据类型字节数(FP16 / BF16 = 2)</code></pre>
    <p>
      以 Llama 3-70B 为例，8K 上下文的单请求 KV Cache 约为 8192 × 320 KB ≈ 2.5 GB，直接挤占了模型权重之外的可用显存。
      这便是提出 PagedAttention、MQA/GQA、MLA 等优化方法的根本动因。
    </p>
    <blockquote>
      <p>
        KV Cache <strong>不是显存优化技术，而是用显存换计算的技术</strong>。
        它把「对历史 token 重复做 O(n) 次 K/V 投影」换成「在 HBM 中常驻 O(n) 字节」，
        在 Decode 阶段反而成为 Memory-Bound 的根因——Decode 每步要把整份 KV 从 HBM 读出参与 attention，带宽即瓶颈。
      </p>
    </blockquote>
    <p>
      围绕显存压力，催生了三条主线优化：<strong>头部维度压缩</strong>（MQA/GQA/MLA，DeepSeek-V2 通过 MLA 把 KV Cache 压到原始 MHA 的 6.7%）；
      <strong>显存管理</strong>（PagedAttention 用 OS 页式管理思路打散物理显存，vLLM 是其代表）；
      <strong>跨请求复用</strong>（下一节将展开的 Prefix Cache）。
    </p>

    <h3 id="kv-value">⭐️ KV Cache 核心价值</h3>
    <p>把 Decode 阶段的 attention 计算从 O(n²) 降到 O(n)，是 LLM 能做长文本推理的根基。</p>

    <h2 id="prefix">三、从 KV Cache 到 Prefix Cache：跨请求复用的工程化</h2>

    <h3 id="prefix-what">❓ 什么是 Prefix Cache：定义与命中条件</h3>
    <p>
      原生 KV Cache 的复用边界是<strong>单个请求</strong>：请求结束，KV 张量被释放，下一个请求即使带有完全相同的 system prompt，也要从零做一遍 Prefill。
      <strong>Prefix Cache</strong> 把这个边界扩展到了请求之间——以 token 序列为 key 把 KV 张量持久化保存，
      后续请求若前缀（prefix）与已缓存序列<strong>逐 token 完全一致</strong>，即可直接复用，跳过这部分的 Prefill 计算。
    </p>
    <p>这里的「前缀」严格按 token 序列从位置 0 起逐位匹配，无论语义内容是什么。</p>

    <p><strong>典型应用场景</strong>：</p>
    <ul>
      <li><strong>多轮对话</strong>：第 N+1 轮 prompt 的前 N 轮历史已在上次请求处理过，整段可作为 prefix 命中</li>
      <li><strong>Agent 自循环</strong>：system prompt + 工具定义 + 项目背景几乎不变，仅尾部追加新一步 observation/action</li>
      <li><strong>RAG / Few-shot</strong>：多个用户共享同一组检索片段或 few-shot 示例，仅在尾部插入各自 query</li>
      <li><strong>Self-consistency / Tree-of-Thought</strong>：同一 prompt 采样多次或分支多路径，分叉点之前完全一致</li>
      <li><strong>批量评测</strong>：同一组指令配不同测试数据，指令部分跨样本共享</li>
    </ul>
    <p>
      <strong>反例</strong>（会破坏前缀）：相同 system prompt 中嵌入变化的时间戳；
      工具定义顺序被随机化；对话历史被重排——<strong>任意位置 token 不一致都会让从该位置往后的所有缓存失效</strong>。
    </p>

    <h3 id="prefix-mechanism">🔵 工作机制：缓存什么、何时工作</h3>
    <blockquote>
      <p><strong>两个常见误区：</strong></p>
      <ul>
        <li><strong>缓存的是 K/V 张量，不是答案</strong>。Prefix Cache 不像 HTTP 缓存那样直接保存「输入 → 输出」映射。它的逻辑是：当新请求的 input 前缀与先前请求完全相同时，直接复用先前请求中命中的这段前缀的 K/V 张量，从而省掉对这段相同前缀的重复 Prefill 计算。</li>
        <li><strong>机制只在 Prefill 阶段触发</strong>。新请求进入 Prefill 时做 lookup，输入 prompt 的前缀出现命中后，把缓存的 K/V 挂载进当前工作 KV Cache。其后的 Decode 阶段不经过 Prefix Cache 的查找 / 匹配流程。</li>
      </ul>
    </blockquote>

    <table>
      <thead>
        <tr><th>维度</th><th>KV Cache（单请求内）</th><th>Prefix Cache（跨请求）</th></tr>
      </thead>
      <tbody>
        <tr><td>存什么</td><td>K/V 张量</td><td>K/V 张量（<strong>同一种东西</strong>）</td></tr>
        <tr><td>数据来源</td><td>当前请求自己在 Prefill / Decode 阶段算出来的</td><td>先前请求中算出后被保留下来的</td></tr>
        <tr><td>机制工作时机</td><td>Prefill 写入、Decode 读取并追加</td><td><strong>仅 Prefill</strong>：开始时做 lookup，命中即把缓存 K/V 挂载到工作 KV Cache</td></tr>
        <tr><td>消除的冗余</td><td>当前请求 Decode 时不重算历史 token 的 K/V</td><td>当前请求 Prefill 时不重算与先前请求共享前缀那部分的 K/V</td></tr>
        <tr><td>寿命</td><td>当前请求生命周期内</td><td>跨请求，受 TTL / LRU 控制</td></tr>
      </tbody>
    </table>

    <h3 id="prefix-impl">🔧 Prefix Cache 典型实现与 API 封装</h3>
    <p><strong>推理框架层（自动管理）</strong>：</p>
    <ul>
      <li><strong>vLLM Automatic Prefix Caching</strong>：基于 PagedAttention 的固定 block（默认 16 token/块）做哈希，<strong>从 prompt 起点起按 block 边界对齐</strong>才能命中。命中粒度 = block_size。</li>
      <li><strong>SGLang RadixAttention</strong>：用 radix tree 维护已缓存 token 序列，做最长前缀匹配，命中粒度细到 token 级。在多分支场景（self-consistency、tree-of-thought）下复用率比 block-hash 更高。</li>
    </ul>

    <p><strong>API 服务层（暴露给开发者）</strong>：</p>
    <ul>
      <li><strong>隐式</strong>（DeepSeek、OpenAI）：自动检测前缀，用户无感，无需改 prompt 结构</li>
      <li><strong>显式</strong>（Anthropic）：开发者通过 <code>cache_control: {type: "ephemeral"}</code> 主动标记 cache breakpoint，最多 4 个</li>
    </ul>

    <blockquote>
      <p><strong>什么是 cache breakpoint？</strong></p>
      <p>
        它是开发者在 prompt 中手动插入的「缓存终点」标记——给请求体某条内容（可以是 <code>system</code>、<code>tools</code> 数组里的一项，
        或 <code>messages</code> 中的某条 message）加上 <code>cache_control: {type: "ephemeral"}</code> 字段，
        相当于告诉模型服务：「<strong>从 prompt 起点到这条内容为止的所有 token，我希望作为一个整体被缓存。</strong>」
      </p>
      <p>
        每次请求最多打 <strong>4 个 breakpoint</strong>，每个 breakpoint 产生一份独立的、覆盖「位置 0 → 该 breakpoint 位置」的缓存条目。
        <strong>典型用法</strong>：把 system prompt + 工具定义打一个 breakpoint（最稳定）、把固定的会话历史再打一个（次稳定），
        而<strong>变化频繁的当前用户消息留在最后不打 breakpoint</strong>——这样既最大化命中率，又避免动态内容污染缓存。
      </p>
    </blockquote>

    <h3 id="prefix-value">⭐️ Prefix Cache 核心价值</h3>
    <p>
      把「反复处理同一段 system prompt / 工具定义 / few-shot 示例」的冗余消除，
      在<strong>稳定前缀长 + 动态尾部短</strong>的场景（Agent 多轮调用、RAG 共享检索结果、长 system prompt）下作用尤为突出——
      这也是 Agent 系统能把单次调用成本压到 input 全价的 1/10 量级的关键工程基础。
    </p>

    <h2 id="hitrate">四、缓存命中率的量化定义：Anthropic 与 DeepSeek 字段辨析</h2>

    <h3 id="hitrate-what">❓ 缓存命中率衡量的是什么</h3>
    <p>缓存命中率衡量的是「<strong>本次请求的 input 中，有多少 token 是从 Prefix Cache 直接读取的</strong>」：</p>
    <pre><code>hit_rate = cache_read_tokens / total_input_tokens

其中:
  cache_read_tokens   = 命中并复用 Prefix Cache 的 input token 数
  total_input_tokens  = 本次请求总的 input token 数(含命中 + 未命中 + 写入)</code></pre>

    <p>不同厂商把这套语义拆成了不同的字段。<strong>同样是「缓存命中」</strong>，Anthropic 与 DeepSeek 的 <code>usage</code> 返回字段语义不可直接互换，这是 LiteLLM 等聚合层框架最常踩的坑。</p>

    <h3 id="anthropic-fields">Anthropic 的三字段模型</h3>
    <pre><code>{
  "input_tokens":               194,    // 既不命中也不写缓存的普通 input
  "cache_creation_input_tokens": 9474,  // 本次写入缓存的 input（首次创建）
  "cache_read_input_tokens":     0,     // 本次命中并读取缓存的 input
  "output_tokens":               7      // 模型生成的 output token 数（按 output 价计费）
}

总 input = input_tokens + cache_creation_input_tokens + cache_read_input_tokens</code></pre>

    <h3 id="deepseek-fields">DeepSeek 的二字段模型</h3>
    <pre><code>{
  "prompt_tokens":             21530,   // 总 input，等价于 hit + miss
  "prompt_cache_hit_tokens":   320,     // 命中缓存的 input
  "prompt_cache_miss_tokens":  21210,   // 未命中（走完整 Prefill）的 input
  "completion_tokens":         9        // 模型生成的 output token 数
}

总 input = prompt_tokens = hit + miss（无独立"写入"字段，写入计入 miss）</code></pre>

    <h3 id="fields-difference">两种字段模型的核心差异</h3>
    <table>
      <thead>
        <tr><th>维度</th><th>Anthropic</th><th>DeepSeek</th></tr>
      </thead>
      <tbody>
        <tr><td>命中字段</td><td><code>cache_read_input_tokens</code></td><td><code>prompt_cache_hit_tokens</code></td></tr>
        <tr><td>"写入"是否独立</td><td><strong>独立计费</strong>（<code>cache_creation_input_tokens</code> × 1.25）</td><td>写入计入 miss，与普通 input 同价</td></tr>
        <tr><td>命中读取计费</td><td>基价 × <strong>0.1</strong>（节省 90%）</td><td>基价 × <strong>0.1</strong>（节省 90%）</td></tr>
        <tr><td>控制粒度</td><td><strong>显式</strong>：用户用 <code>cache_control</code> 标记 breakpoint</td><td><strong>隐式</strong>：自动按前缀检测</td></tr>
        <tr><td>TTL</td><td>5 分钟（默认）/ 1 小时（付费，× 2 写入溢价）</td><td>无固定 TTL，LRU 自然淘汰</td></tr>
        <tr><td>命中率分母</td><td><code>input + creation + read</code></td><td><code>prompt_tokens</code> = <code>hit + miss</code></td></tr>
      </tbody>
    </table>

    <h3 id="hitrate-value">⭐️ 命中率核心价值</h3>
    <p>
      命中率不仅是性能指标，<strong>更是直接的成本指标</strong>。把它纳入 SLO（Service Level Objective）监控是 LLM 服务工程化的关键一步——
      一旦命中率从 90% 跌到 50%，意味着 input token 成本接近翻倍。
    </p>

    <h2 id="cache-friendly">五、影响命中率的工程因素：Cache-Friendly Prompt 设计</h2>

    <h3 id="static-first">核心原则：静态在前、动态在后</h3>
    <p>Prefix Cache 的命中条件是「逐 token 完全一致的前缀」，这意味着 prompt 的<strong>书写顺序</strong>直接决定了命中率。Cache-Friendly Prompt 的通用结构：</p>
    <pre><code>① system prompt          ← 跨会话稳定,放最前面
② tools / function 定义   ← 长期稳定,放在 system 之后
③ 项目规则 / few-shot     ← 偶尔变更,放在工具之后
④ 历史对话                ← 单次会话内追加,放在规则之后
⑤ 当前用户消息            ← 每轮变化,放最后
   ↑ cache_breakpoint     ← Anthropic 在此打 breakpoint</code></pre>
    <p>核心规则：<strong>越靠后，变更频率越高</strong>。任何「动态内容前置」都会让该位置之后的所有静态内容跟着失效。</p>

    <h3 id="anti-patterns">破坏命中的反模式</h3>
    <table>
      <thead>
        <tr><th>反模式</th><th>为什么破坏命中</th></tr>
      </thead>
      <tbody>
        <tr><td>system prompt 中嵌入当前时间</td><td>每次请求时间戳都不同，整个 system prefix 失效</td></tr>
        <tr><td>工具列表顺序随机化</td><td>token 序列改变，从工具定义之后全部 miss</td></tr>
        <tr><td>对话历史插入到 system 之后</td><td>每轮历史增长，把工具定义和 few-shot 一起拖入失效</td></tr>
        <tr><td>引入随机 UUID / nonce 在前缀中</td><td>每次必 miss，缓存形同虚设</td></tr>
        <tr><td>同一会话频繁切换 system prompt</td><td>每次切换都触发一次完整 cache_creation</td></tr>
      </tbody>
    </table>

    <h3 id="ttl">TTL 的工程含义</h3>
    <p>
      Anthropic 默认 TTL 为 5 分钟，意味着<strong>低频调用</strong>（如人工对话间隔超过 5 分钟）会反复触发 cache_creation，反而比无缓存更贵（写入有 1.25x 溢价）。两种应对：
    </p>
    <ul>
      <li><strong>高频场景</strong>（Agent 自动循环、连续编辑会话）：默认 5min TTL 即可，实际间隔远小于 TTL</li>
      <li><strong>低频场景</strong>（人工偶发请求）：评估「5min 内复用次数」——若 &lt; 1.25 / 0.9 ≈ 1.4 次，缓存反而亏损；若 ≥ 2 次，即便偶尔超 TTL 也大概率盈利。极低频可买 1h TTL（2x 写入溢价，但单次可摊到 12 倍读取）</li>
    </ul>

    <h3 id="monitor">命中率监控</h3>
    <blockquote>
      <p><strong>推荐 SLO 指标</strong>：把 <code>hit_rate = cache_read_tokens / (cache_read + cache_creation + input)</code> 作为<strong>跟 P99 延迟同级</strong>的关键指标。</p>
      <ul>
        <li>健康基线：Agent 类应用 ≥ 80%，长 system prompt 的 chatbot ≥ 60%</li>
        <li>异常告警：连续多个时间窗 hit_rate 跌幅 &gt; 20%，通常意味着 prompt 模板被改坏了</li>
        <li>成本归因：input 成本异动 → 先查 hit_rate，再查 token 量</li>
      </ul>
    </blockquote>
    <blockquote>
      <p><strong>注意：命中率并非越接近 100% 越好</strong>。100% 命中意味着所有 input 都来自缓存，通常说明系统在反复发送完全相同的请求（无新增内容），这要么是业务逻辑死循环，要么是测试桩泄漏。健康的 Agent 系统应呈现「<strong>高基线命中率</strong>（80%-95%）<strong>+ 稳定的少量新增 token</strong>」模式。</p>
    </blockquote>

    <h2 id="summary">小结</h2>
    <p>
      从工程角度看，<strong>Agent 系统</strong>的成本治理本质上就是 cache hit rate 治理——
      一段稳定的 system prompt + 工具定义动辄 10K-20K token，在 50-100 轮长会话中，
      这部分若反复全价计算，会占据账单的 80%+；若被稳定缓存，边际成本仅是 dynamic suffix。
      这个事实把「<strong>prompt 工程</strong>」从单纯的「写好提示词」扩展到了「<strong>设计可缓存的</strong>会话结构」，
      成为现代 LLM 应用的基础设施级能力。
    </p>
  </article>
</body>
</html>`,Ud=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MCP &amp; CLI &amp; Skill &amp; Plugin 概念原理辨析</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body {
      font-family: 'Century Gothic', -apple-system, BlinkMacSystemFont, sans-serif;
      max-width: 760px;
      margin: 40px auto;
      padding: 24px;
      line-height: 1.8;
      color: #2c3e50;
      background: #fff;
    }
    h1 { font-size: 32px; margin-bottom: 16px; color: #2c3e50; line-height: 1.3; }
    h2 {
      font-size: 26px; font-weight: 700;
      margin: 48px 0 16px;
      padding-left: 14px;
      border-left: 4px solid #9b59b6;
      scroll-margin-top: 24px;
    }
    h3 {
      font-size: 20px; font-weight: 600;
      margin: 32px 0 12px;
      color: #2c3e50;
      scroll-margin-top: 24px;
    }
    p { margin: 16px 0; }
    a { color: #3498db; }
    code {
      background: rgba(155, 89, 182, 0.08);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 0.9em;
      color: #7d3c98;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre {
      background: #1e293b; color: #e2e8f0;
      padding: 16px 20px;
      border-radius: 12px;
      overflow-x: auto;
      font-size: 13px; line-height: 1.65;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre code { background: none; color: inherit; padding: 0; font-size: inherit; }
    blockquote {
      border-left: 3px solid #9b59b6;
      padding: 8px 16px;
      margin: 20px 0;
      color: #7f8c8d;
      background: #faf6fc;
      border-radius: 0 8px 8px 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
      font-size: 13.5px;
    }
    th, td {
      border: 1px solid #e5e5e5;
      padding: 8px 12px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #fafafa;
      font-weight: 600;
    }
    ul, ol { padding-left: 1.6em; margin: 16px 0; }
    li { margin: 4px 0; }
    .lead {
      font-size: 17px;
      color: #7f8c8d;
      margin-bottom: 28px;
    }
    @media (max-width: 768px) {
      body { padding: 16px; margin: 20px auto; font-size: 15px; }
      h1 { font-size: 26px; }
      h2 { font-size: 22px; }
      h3 { font-size: 18px; }
    }
  </style>
</head>
<body>
  <article>
    <p class="lead">
      Claude Code 的能力组合由多种机制叠加而成：内置 <strong>Tool</strong> 是执行底座，
      <strong>MCP</strong> 与 <strong>CLI</strong> 分别以「结构化协议」和「shell 调用」两种方式接入外部能力，
      <strong>Skill</strong> 为 Agent 注入程序性知识以编排上述能力，Claude Code <strong>Plugin</strong> 把多种组件打包以便分发与共享。
    </p>

    <h2 id="mcp">一、MCP —— 连接外部工具</h2>

    <h3 id="mcp-what">什么是 MCP</h3>
    <p>
      MCP（Model Context Protocol）是一个开放标准协议，<strong>定义了 AI 应用与外部工具/数据源之间的通信方式</strong>。
      它一般由第三方服务平台（例如 GitHub、数据库、Slack、飞书 等）提供，
      以方便任意外部系统的能力能够快速接入 Agent 系统中被 AI 调用。
    </p>

    <h3 id="mcp-arch">基本架构：Host → Client → Server</h3>
    <p>MCP 采用三层架构：</p>
    <ul>
      <li><strong>Host</strong>：AI 应用（如 Claude Code），负责协调多个 Client</li>
      <li><strong>Client</strong>：Host 内部组件，每个 Client 维护与一个 Server 的专属连接</li>
      <li><strong>Server</strong>：独立进程，向 Client 暴露工具（Tools）、资源（Resources）、提示词模板（Prompts）</li>
    </ul>
    <p>所有通信基于 <strong>JSON-RPC 2.0</strong> 协议，与传输方式无关。</p>

    <h3 id="mcp-mechanism">MCP 的调用机制</h3>
    <h4>Server 端：用 JSON Schema 声明工具</h4>
    <p>
      Server 在响应 <code>tools/list</code> 时返回工具列表，每项包含 <code>name</code>、<code>description</code>、<code>inputSchema</code>（标准 JSON Schema）。
      其中，<code>description</code> 是模型决定何时调用该工具的<strong>唯一线索</strong>——写得越具体准确，误调用与漏调用越少。
    </p>

    <h4>Agent 端：加载与路由工具</h4>
    <p>Claude Code 启动后的工具加载流程：</p>
    <ol>
      <li>读取 <code>.mcp.json</code> / <code>settings.json</code> 中的 Server 配置</li>
      <li>为每个 Server 建立连接（STDIO 拉起子进程 / HTTP 建立 SSE 长连）</li>
      <li>发送 <code>initialize</code> 协商协议版本与 capabilities</li>
      <li>调用 <code>tools/list</code> 拉取所有工具的完整 schema</li>
      <li>按 <code>mcp__&lt;server名&gt;__&lt;tool名&gt;</code> 重命名每个工具（避免跨 Server 冲突）</li>
      <li>将转换后的工具列表注入到每次发往 Claude API 的 <code>tools</code> 字段中</li>
    </ol>
    <p><strong>特点：启动时全量加载，运行时全量注入。</strong></p>

    <h4>模型调用工具的流程</h4>
    <p>
      返回 <code>tool_use</code> block → Claude Code 按前缀路由到对应 Server 发送 <code>tools/call</code> →
      Server 返回 <code>content</code> → Claude Code 包装成 <code>tool_result</code> 注入下一轮对话。
      <strong>MCP 协议只存在于 Claude Code 与 Server 之间</strong>——这种「协议在 Host 内消化」的设计，是 MCP 能成为跨厂标准的关键。
    </p>
    <p>
      代价是 token 开销：所有工具的 schema 必须<strong>常驻在每次请求的 tools 字段中</strong>，
      否则模型就「看不到」这些工具——这与下一节 CLI 的按需发现形成对比。
    </p>

    <h3 id="mcp-transport">两种连接方式</h3>
    <p>核心区别在于：<strong>谁来管理 Server 的生命周期</strong>。</p>

    <h4>STDIO — 本地子进程模式</h4>
    <p>
      Claude Code 在本地拉起 Server 作为子进程，通过 stdin/stdout 通信。Server 的整个生命周期由 Claude Code 管理——会话开始时启动，会话结束时终止。
      Server 程序可以预先安装在本地，也可以通过 <code>npx</code>、<code>uvx</code> 等工具临时下载运行（无需持久安装）。
    </p>
    <ul>
      <li>一个 Server 实例只服务一个 Client</li>
      <li>无网络开销，性能最优</li>
      <li>典型场景：日常使用的大多数 MCP Server</li>
    </ul>
    <pre><code>claude mcp add github -- npx -y @modelcontextprotocol/server-github</code></pre>

    <h4>Streamable HTTP — 独立服务模式</h4>
    <p>Server 是一个独立运行的 HTTP 服务，不由 Claude Code 管理生命周期。Claude Code 作为 HTTP 客户端去连接它。服务可以运行在本地、内网或云端。</p>
    <ul>
      <li>一个 Server 可同时服务多个 Client</li>
      <li>支持标准 HTTP 认证和会话管理</li>
      <li>典型场景：企业级部署、多用户共享、第三方平台集成</li>
    </ul>
    <pre><code>claude mcp add my-server --transport sse --url http://localhost:3001/sse</code></pre>

    <h3 id="mcp-value">MCP 的价值</h3>
    <p>
      MCP 解决了「<strong>能力边界</strong>」问题——通过<strong>开放协议</strong>把外部系统的能力转译为 Agent 可调用的工具，
      让任何模型供应商都能接入同一个生态。但 MCP 只提供工具，不提供使用方法——「怎么用好这些工具」是 Skill 的职责。
    </p>

    <h2 id="cli">二、CLI —— 命令行接口</h2>

    <h3 id="cli-what">什么是 CLI</h3>
    <p>
      CLI 即服务方提供的<strong>命令行可执行接口</strong>，例如 <code>gh</code>（GitHub 命令行工具）、<code>lark-cli</code>（飞书命令行工具）等。
      在 Agent 语境下，CLI 是另一种把「外部能力」暴露给 LLM 的工程范式：<strong>通过 shell 而非 RPC 协议</strong>。
    </p>

    <h3 id="cli-call">Agent 如何调用 CLI</h3>
    <p>Agent 调用 CLI 不引入任何新协议——所有交互都借由 Agent 内置的 <strong>Bash Tool</strong> 完成：</p>
    <ol>
      <li><strong>执行</strong>：模型在响应中返回一次 <code>Bash</code> 工具调用，命令字符串作为参数</li>
      <li><strong>捕获</strong>：Bash Tool 在子进程中执行该命令，把 stdout / stderr 文本与 exit code 一并回传给 Agent</li>
      <li><strong>判断</strong>：Agent 把这些文本作为 <code>tool_result</code> 注入下一轮上下文，依据 exit code 决定继续推理或重试</li>
    </ol>
    <p>整个过程对模型而言与调用任意其它工具完全一致——它只需要会写正确的 shell 命令。</p>

    <h3 id="cli-lazy">关键机制：按需发现（lazy discovery）</h3>
    <p>
      这是 CLI 与 MCP 在工具发现机制上的根本分歧。
      MCP 客户端在启动时通过 <code>tools/list</code> 把所有工具的完整 schema 一次性注入系统提示；
      CLI 则是让 Agent 通过 <code>--help</code> 在执行过程中<strong>递归</strong>探索命令树：
    </p>
    <pre><code>$ gh --help              # Agent 先看顶级命令分类
$ gh pr --help           # 选定 pr 域后看 pr 的子命令
$ gh pr create --help    # 选定 create 后看具体参数</code></pre>
    <p>只有 Agent 当前任务真正需要的子命令的 <code>--help</code> 输出才会进入上下文。例如，在一个仅需创建 issue 的任务中，PR、release、actions 等命令的 schema 不会全部一次性传给 Agent。</p>
    <p>这是 CLI 在 token 经济性上根本优势的来源。</p>

    <h3 id="cli-vs-mcp">CLI 与 MCP 的区别</h3>
    <p>CLI 与 MCP 在「为 Agent 提供外部能力」这一职能上是同位的，但走了不同的工程路径。最核心的差异点在于：<strong>「工具的描述」什么时候被 LLM 看到？</strong></p>
    <ul>
      <li><strong>MCP：会话开始时全量注入。</strong>客户端启动时调用 <code>tools/list</code> 拉取所有工具完整 schema，注入每次请求的 <code>tools</code> 字段。<strong>未在启动时加载的工具，模型完全感知不到。</strong></li>
      <li><strong>CLI：任务真正需要时按需发现。</strong>Agent 通过 <code>--help</code> 在 Bash 调用中递归探索命令树。</li>
    </ul>

    <h3 id="cli-value">CLI 的价值</h3>
    <p>
      CLI 不是对 MCP 完全的替代——而是「如何让 Agent 调用外部能力」的两种工程答案：
      <strong>MCP 通过协议把外部系统的能力结构化暴露给 LLM；而 CLI 让 LLM 用最熟悉的 shell 调用第三方服务的命令行接口</strong>。
      前者是为 Agent 重新设计的外部系统接口标准，后者是依托 shell 这一同时服务人类与 Agent 的通用接口范式。
    </p>

    <h2 id="skill">三、Skill —— 注入领域知识</h2>

    <h3 id="skill-what">什么是 Skill</h3>
    <p>
      Skill 是一个<strong>装载领域知识与可执行资源的目录</strong>——它不是单个 Markdown 文件，
      而是包含 <code>SKILL.md</code> 元数据 + 可选的脚本、参考文档、模板资源的<strong>包</strong>。
      Anthropic 工程团队对 Skill 的官方定义：
    </p>
    <blockquote>
      <p>"A skill is a directory containing a SKILL.md file that contains organized folders of instructions, scripts, and resources that give agents additional capabilities."</p>
    </blockquote>
    <p>
      该格式由 Anthropic 在 2025 年 10 月推出，2025 年 12 月作为<strong>开放标准</strong>发布于 <a href="https://agentskills.io">agentskills.io</a>。
      已被 <strong>30+ 个 Agent 框架</strong> 原生支持，包括 Claude Code、OpenAI Codex CLI、Google Gemini CLI、GitHub Copilot、Cursor 等——是继 MCP 之后又一个被业界广泛接纳的 Agent 扩展标准。
    </p>

    <h3 id="skill-progressive">⭐️ 核心机制：渐进式披露</h3>
    <p>Skill 的设计目标是解决一个根本矛盾：<strong>Agent 需要尽可能多的领域知识，但又不能让所有知识常驻在上下文中</strong>。</p>
    <p>核心方法是 <strong>Progressive Disclosure（渐进式披露）</strong>——把信息分成三层，按需逐级加载：</p>
    <table>
      <thead>
        <tr><th>层级</th><th>API 调用</th><th>加载内容</th><th>Token 消耗</th></tr>
      </thead>
      <tbody>
        <tr><td>Level 0</td><td><code>skills_list()</code></td><td>所有技能的 name + description</td><td>约 3K（固定）</td></tr>
        <tr><td>Level 1</td><td><code>skill_view(name)</code></td><td>完整 SKILL.md</td><td>按需</td></tr>
        <tr><td>Level 2</td><td><code>skill_view(name, path)</code></td><td>特定 reference/script 文件</td><td>按需</td></tr>
      </tbody>
    </table>
    <p>
      其结果是：<strong>Skill 中可承载的知识量在工程上是无界的</strong>——
      只要分层组织得当，Agent 总能在需要时找到需要的信息。
    </p>

    <h3 id="skill-structure">Agent Skills 标准结构</h3>
    <p>一个技能就是一个文件夹，最简单的只需要一个 <code>SKILL.md</code> 文件：</p>
    <pre><code>skill-name/
├── SKILL.md              # 必需：元数据 + 指令
├── scripts/              # 可选：可执行脚本
├── references/           # 可选：参考文档
└── assets/               # 可选：模板、资源文件</code></pre>
    <p><strong>硬性约束</strong>：<code>SKILL.md</code> 文件名大小写敏感；frontmatter 中的 <code>name</code> 字段<strong>必须严格等于所在目录名</strong>。</p>
    <p>标准 frontmatter 仅有 <strong>6 个字段</strong>，其中 2 个必需：</p>
    <table>
      <thead>
        <tr><th>字段</th><th>必需</th><th>说明</th></tr>
      </thead>
      <tbody>
        <tr><td><code>name</code></td><td>✓</td><td>技能名；仅小写字母 / 数字 / 连字符；<strong>必须等于目录名</strong></td></tr>
        <tr><td><code>description</code></td><td>✓</td><td><strong>必须同时说明「做什么」和「何时使用」</strong>——是 Agent 决定调用技能的关键信息</td></tr>
        <tr><td><code>license</code></td><td>✗</td><td>协议名或 license 文件引用，如 <code>Apache-2.0</code></td></tr>
        <tr><td><code>compatibility</code></td><td>✗</td><td>环境要求（适配产品、系统包、网络访问等）</td></tr>
        <tr><td><code>metadata</code></td><td>✗</td><td>通用扩展点；<code>version</code>、<code>author</code> 等放此处</td></tr>
        <tr><td><code>allowed-tools</code></td><td>✗</td><td>预批准的工具，如 <code>Bash(git:*) Read</code></td></tr>
      </tbody>
    </table>

    <h3 id="skill-value">Skill 的价值</h3>
    <p>
      Simon Willison 的判断是 <em>"Claude Skills are awesome, maybe a bigger deal than MCP"</em>——
      他给出的核心理由是：<strong>Skill 把「如何做事」的工程实践外化为标准化、可移植的工件</strong>，
      而 MCP 只解决了「能调用什么」。
    </p>

    <h2 id="plugin">四、Plugin —— 打包分发能力集合</h2>

    <h3 id="plugin-what">什么是 Plugin</h3>
    <p>Plugin 是一个 Claude code 中的<strong>「能力合集的安装包」</strong>，把 Skills、Hooks、MCP 配置、自定义 Agent 等多种组件打包成一个可安装的包。</p>
    <table>
      <thead>
        <tr><th>组件</th><th>目录</th><th>作用</th></tr>
      </thead>
      <tbody>
        <tr><td>Skills</td><td><code>skills/</code></td><td>领域知识和操作流程</td></tr>
        <tr><td>Agents</td><td><code>agents/</code></td><td>自定义 Subagent 人格/工具集</td></tr>
        <tr><td>Hooks</td><td><code>hooks/</code></td><td>生命周期自动化（格式化、安全检查）</td></tr>
        <tr><td>MCP</td><td><code>.mcp.json</code></td><td>外部工具连接配置</td></tr>
        <tr><td>可执行文件</td><td><code>bin/</code></td><td>加入 PATH 的原生工具</td></tr>
      </tbody>
    </table>
    <p>它解决的是「如何把一套能力共享给团队或社区」的问题。安装一个 Plugin，就同时获得了它包含的所有 Skill、Hook、MCP Server 等。</p>

    <h3 id="plugin-dir">目录结构</h3>
    <pre><code>my-plugin/
├── .claude-plugin/
│   └── plugin.json        # 清单文件（必需）
├── skills/                # Skill 集合
│   ├── code-review/
│   │   └── SKILL.md
│   └── security-audit/
│       └── SKILL.md
├── agents/                # 自定义 Subagent
│   └── reviewer.md
├── hooks/                 # Hook 配置
│   └── hooks.json
├── .mcp.json              # MCP Server 配置
├── bin/                   # 可执行工具（加入 PATH）
│   └── my-tool
└── README.md</code></pre>

    <h3 id="plugin-manifest">清单文件（plugin.json）</h3>
    <pre><code>{
  "name": "team-standards",
  "description": "团队开发规范：代码审查、安全检查、提交规范",
  "version": "1.0.0",
  "author": { "name": "DevTeam" },
  "tags": ["code-review", "security"]
}</code></pre>

    <h3 id="plugin-essence">Plugin 的本质</h3>
    <p>
      Plugin 解决的是「<strong>分发</strong>」问题——它不引入新概念，
      只是把已有的 Skill、Hook、MCP 等组件打包在一起，加上版本管理和命名空间隔离，使其可以在团队和社区间共享。
    </p>

    <h2 id="summary">五、总结</h2>

    <h3 id="comparison">综合对比</h3>
    <table>
      <thead>
        <tr>
          <th>维度</th><th><strong>Tool</strong></th><th><strong>MCP</strong></th>
          <th><strong>CLI</strong></th><th><strong>Skill</strong></th><th><strong>Plugin</strong></th>
        </tr>
      </thead>
      <tbody>
        <tr><td>定义</td><td>模型可直接调用的原子能力</td><td>Agent 与外部系统通信的开放协议</td><td>服务方提供的命令行接口</td><td>装载程序性知识与可执行资源的目录</td><td>多种能力组件的打包分发单元</td></tr>
        <tr><td>解决的核心问题</td><td>模型如何执行单步动作</td><td>Agent 能调用哪些外部能力（结构化）</td><td>Agent 如何复用既有 shell 生态</td><td>Agent 应当如何完成某类任务</td><td>能力如何在团队 / 社区间共享</td></tr>
        <tr><td>形态载体</td><td>函数 schema + 后端实现</td><td>服务进程 + JSON-RPC 协议</td><td>二进制 / 脚本 + stdin/stdout/exit code</td><td>目录（SKILL.md + scripts/ + assets/）</td><td>目录（plugin.json + 子组件）</td></tr>
        <tr><td>加载与触发</td><td>上下文预置 schema；模型自主调用</td><td>启动时全量加载工具 schema</td><td>不预加载；按需 <code>--help</code> 发现</td><td>元数据预加载；渐进加载</td><td>用户显式安装；子组件按各自机制触发</td></tr>
        <tr><td>标准化程度</td><td>厂商各自定义 API</td><td>开放标准（modelcontextprotocol.io）</td><td>POSIX 命令行约定</td><td>开放标准（agentskills.io）</td><td>Claude Code 专属</td></tr>
      </tbody>
    </table>

    <h3 id="layers">层次关系</h3>
    <p>五者构成由「原子能力」到「分发单元」的递进层级，互补协作而非彼此替代：</p>
    <ul>
      <li><strong>Tool</strong> 是 Agent 的基础执行单位（Bash、Read、Edit），构成所有外部交互最终落地的「硬件层」</li>
      <li><strong>MCP</strong> 通过开放协议把外部系统封装为结构化工具，适合需要类型安全与协议级特性的场景</li>
      <li><strong>CLI</strong> 通过 Bash Tool 调用既有的命令行程序，是当前 Token 经济性最优、生态覆盖最广的接外部能力路径</li>
      <li><strong>Skill</strong> 以程序性知识告诉 Agent 应当如何编排上述 Tool / MCP / CLI，沉淀为可复用工序</li>
      <li><strong>Plugin</strong> 把若干 Skill、Hook、MCP 配置打包并加上版本与命名空间，使能力可分发到团队与社区</li>
    </ul>
  </article>
</body>
</html>`,Gd=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>RAG 基本概念</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body {
      font-family: 'Century Gothic', -apple-system, BlinkMacSystemFont, sans-serif;
      max-width: 760px;
      margin: 40px auto;
      padding: 24px;
      line-height: 1.8;
      color: #2c3e50;
      background: #fff;
    }
    h1 { font-size: 32px; margin-bottom: 16px; color: #2c3e50; line-height: 1.3; }
    h2 {
      font-size: 26px; font-weight: 700;
      margin: 48px 0 16px;
      padding-left: 14px;
      border-left: 4px solid #9b59b6;
      scroll-margin-top: 24px;
    }
    h3 {
      font-size: 20px; font-weight: 600;
      margin: 32px 0 12px;
      color: #2c3e50;
      scroll-margin-top: 24px;
    }
    h4 {
      font-size: 17px; font-weight: 600;
      margin: 24px 0 8px;
      color: #2c3e50;
    }
    p { margin: 16px 0; }
    a { color: #3498db; }
    code {
      background: rgba(155, 89, 182, 0.08);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 0.9em;
      color: #7d3c98;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre {
      background: #1e293b; color: #e2e8f0;
      padding: 16px 20px;
      border-radius: 12px;
      overflow-x: auto;
      font-size: 13px; line-height: 1.65;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre code { background: none; color: inherit; padding: 0; font-size: inherit; }
    blockquote {
      border-left: 3px solid #9b59b6;
      padding: 8px 16px;
      margin: 20px 0;
      color: #7f8c8d;
      background: #faf6fc;
      border-radius: 0 8px 8px 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
      font-size: 14px;
    }
    th, td {
      border: 1px solid #e5e5e5;
      padding: 8px 12px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #fafafa;
      font-weight: 600;
    }
    ul, ol { padding-left: 1.6em; margin: 16px 0; }
    li { margin: 4px 0; }
    .lead {
      font-size: 17px;
      color: #7f8c8d;
      margin-bottom: 28px;
    }
    @media (max-width: 768px) {
      body { padding: 16px; margin: 20px auto; font-size: 15px; }
      h1 { font-size: 26px; }
      h2 { font-size: 22px; }
      h3 { font-size: 18px; }
    }
  </style>
</head>
<body>
  <article>
    <p class="lead">
      RAG（Retrieval-Augmented Generation，检索增强生成）是当下 LLM 应用最主流的工程范式之一。
      本文梳理 RAG 的基础理论、文档预处理、向量存储与检索、构造 RAG 链以及测试优化等核心内容。
    </p>

    <h2 id="theory">一、RAG 基本理论</h2>

    <h3 id="definition">RAG 定义</h3>
    <p>
      以检索增强生成为核心，将用户问题转化为检索请求，选出相关文档片段注入上下文，再由生成模型作答。
    </p>

    <h3 id="when">何时用 RAG</h3>
    <p>
      知识需要可溯源、常更新、规模大且无法完全「内化」到模型；希望减少幻觉并支持引用。
    </p>

    <h3 id="why">为什么引入 RAG</h3>
    <p>
      检索增强生成（RAG）通过语义相似性计算从外部知识库中检索相关文档块，从而增强了 LLM。
      通过引用外部知识，RAG 可有效减少生成与事实不符内容的问题。
    </p>

    <h3 id="classification">RAG 分类</h3>

    <h4>根据技术实施阶段来分</h4>
    <p>分为 fine-tune、pre-training、inference 三种，即在模型的不同阶段引入 RAG 技术。</p>

    <h4>根据技术实施阶段来分</h4>
    <p>分为 fine-tune、pre-training、inference 三种，即在模型的不同阶段引入 RAG 技术。</p>
    <img src="/images/blog/feishu/BQVIbe19Io6cCVx12nVc6pW5n3e.png" alt="RAG 按技术实施阶段分类示意图">

    <h4>根据方法结构来分</h4>
    <ul>
      <li><strong>朴素 RAG</strong>：最基础的 RAG 实施方式。
        <ol>
          <li>对文档进行划分</li>
          <li>对文档分模块进行特征编码（embedding）</li>
          <li>根据用户输入对文档内容进行检索</li>
          <li>将匹配的文档内容取出，与用户提示词一起，形成增强的 prompt 再输给 LLM</li>
          <li>LLM 生成答案</li>
        </ol>
      </li>
      <li><strong>高级 RAG</strong>：围绕检索前和检索后提出了多种优化策略，其过程与朴素 RAG 相似，仍然遵循链状结构。</li>
      <li><strong>模块化 RAG</strong>：有更大灵活性，引入多个特定功能模块。</li>
    </ul>
    <img src="/images/blog/feishu/EWRZb5vYzoCbdDx8CPccDBZNnAe.png" alt="RAG 三种方法结构对比示意图">

    <h3 id="paradigms">两大实现范式</h3>
    <ul>
      <li><strong>Retrieval-then-Generate（最常见）</strong>：先检索再生成，把检索的 top-k 文本作为 context 传入 LLM，然后生成答案。</li>
      <li><strong>Generate-then-Retrieve / Iterative</strong>：先生成检索提示（如检索关键词或子问题），再检索并生成（用于复杂多步检索）。</li>
    </ul>

    <h3 id="modules">RAG 基本模块</h3>

    <h4>文档预处理与 chunking（切片）</h4>
    <p>对数据进行清洗，然后把大文档分成合理大小的片段。</p>
    <ul>
      <li>把大文档分成合理大小的片段（chunk），常见策略：
        <ul>
          <li>固定 token/字符长度（例如 200-600 tokens）并重叠（overlap 50-100 tokens）</li>
          <li>基于语义边界（段落 / 小节 / 句子聚合）</li>
        </ul>
      </li>
      <li>目标：每个 chunk 能保持语义完整且适配 LLM 的上下文窗口与检索精度</li>
      <li>注意：过短会丢失语义，过长会增加向量相似性噪音与 cost</li>
    </ul>

    <h4>Embeddings</h4>
    <p>将文本映射为向量。</p>
    <ul>
      <li>常用模型：<code>sentence-transformers</code> 系列（如 all-MiniLM-L6-v2）、OpenAI embedding（text-embedding-3-small）、Mistral/Anthropic embedding 等</li>
      <li>选择 embedding 时要考虑：语义质量、吞吐、GPU/CPU 适配、成本</li>
      <li>批量向量化时注意并发、batch-size、token 限制</li>
    </ul>

    <h4>Vector Store</h4>
    <p>向量存储方法。</p>
    <ul>
      <li>常见选项：FAISS（本地，高性能）、Chroma（易用）、Milvus（分布式）、Pinecone（托管）、Weaviate</li>
      <li>选择原则：数据量、延迟要求、是否需要持久化/并发、预算</li>
      <li>Index 类型：flat / HNSW / IVF 等，通常 HNSW 适合低延迟高召回</li>
    </ul>

    <h4>Retriever</h4>
    <p>封装检索策略。</p>
    <ul>
      <li><strong>Dense Retriever（向量检索）</strong>：基于向量相似度（cosine / dot）匹配，MMR 最大边际相关性</li>
      <li><strong>Sparse Retriever（词袋/BM25）</strong>：基于关键字匹配，常用于初筛或混合策略</li>
      <li><strong>Hybrid Retriever</strong>：词袋 + 向量混合，兼顾精确与泛化</li>
      <li><strong>Cross-encoder Re-ranker</strong>（可选）：用 cross-encoder 模型对 top-n 再打分，提高精确度（代价大）</li>
    </ul>

    <h4>Context Injection</h4>
    <p>将检索的内容注入上下文，引导 LLM 生成回答。</p>
    <ul>
      <li>Prompt 需约束「只用给定上下文」</li>
      <li>要确保注入的上下文 + query 不超模型上下文窗口。使用摘要或压缩上下文的方法来解决</li>
    </ul>
    <pre><code>SYSTEM: 你是雅思教师...
USER: {query}
CONTEXT: 【1】{doc1_summary} ... 【k】{dock_summary}
INSTRUCTIONS: 基于 above context 回答，并在答案末尾给出来源编号。</code></pre>

    <h4>LLM Generator 的 tips</h4>
    <ul>
      <li>直接生成（让 LLM 基于注入内容回答）</li>
      <li>验证/二次检索（LLM 回答后，再检索确认或补充）</li>
      <li>引用标注：使用「指令 + 强制引用」或「要求给出来源句子/段落」</li>
    </ul>

    <h3 id="challenges">常见挑战与解决策略</h3>
    <table>
      <thead>
        <tr><th>挑战</th><th>策略</th></tr>
      </thead>
      <tbody>
        <tr>
          <td>上下文太长 / Token 超限</td>
          <td>对 chunks 摘要、优先保留高置信段落、动态截断；或检索-生成分步策略</td>
        </tr>
        <tr>
          <td>信息冗余 vs 噪声</td>
          <td>引入 re-ranker；或者把 chunk 中的关键句抽取后再注入</td>
        </tr>
        <tr>
          <td>低召回</td>
          <td>增大 chunk 多样性、使用 hybrid retriever、调节 embedding 模型</td>
        </tr>
        <tr>
          <td>Hallucination（编造）</td>
          <td>强制模型只基于 context 回答、要求「仅基于下列来源回答」，并在回答中附上来源句子或编号</td>
        </tr>
        <tr>
          <td>延迟</td>
          <td>本地 FAISS + HNSW，减少 re-ranker；缓存常见 query 的检索结果或生成结果</td>
        </tr>
        <tr>
          <td>成本</td>
          <td>减少 prompt 长度、减少 LLM token 使用、使用小模型在生成前做初筛/摘要</td>
        </tr>
      </tbody>
    </table>

    <h2 id="crawl">二、数据爬取</h2>

    <h3 id="robots">Step1：检查可抓取性（Robots 协议）</h3>
    <p>
      Robots 协议（Robots Exclusion Protocol）用来告诉爬虫和搜索引擎哪些页面可以抓取、哪些不可以。
      一般放在网站根目录下的 <code>robots.txt</code> 中。
    </p>
    <pre><code>import urllib.robotparser as rp

def can_fetch(base_url: str, path: str, ua="Mozilla/5.0 (Macintosh; Intel Mac OS X)"):
    robots = rp.RobotFileParser()
    robots.set_url(base_url.rstrip("/") + "/robots.txt")
    try:
        robots.read()
    except:
        return True
    return robots.can_fetch(ua, path)</code></pre>

    <h3 id="http">Step2：建立 http 会话，抓取页面内容</h3>
    <pre><code>import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

def build_session():
    session = requests.Session()
    retry = Retry(total=4, backoff_factor=0.5,
                  status_forcelist=[429, 500, 502, 503, 504],
                  allowed_methods=["GET"])
    adapter = HTTPAdapter(max_retries=retry)
    session.mount("http://", adapter)
    session.mount("https://", adapter)
    return session

def fetch_page(url: str) -&gt; str:
    session = build_session()
    headers = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X) Safari/605.1.15"}
    resp = session.get(url, headers=headers, timeout=15)
    resp.raise_for_status()
    return resp.text</code></pre>

    <h3 id="bs4">Step3：使用 BeautifulSoup 解析 HTML</h3>
    <p><strong>recursive 的作用</strong>：<code>recursive=True</code> 表示递归向下遍历所有后代节点（默认）；<code>recursive=False</code> 则只在直接子节点里匹配。</p>
    <pre><code>from bs4 import BeautifulSoup

html = """
&lt;div id="content"&gt;
  &lt;ul class="outer"&gt;
    &lt;li&gt;Top-level 1&lt;/li&gt;
    &lt;li&gt;Top-level 2
      &lt;ul class="inner"&gt;
        &lt;li&gt;Nested A&lt;/li&gt;
        &lt;li&gt;Nested B&lt;/li&gt;
      &lt;/ul&gt;
    &lt;/li&gt;
  &lt;/ul&gt;
&lt;/div&gt;
"""

soup = BeautifulSoup(html, "lxml")
ul = soup.select_one("ul.outer")
print([li.get_text(strip=True) for li in ul.find_all("li", recursive=False)])
# ['Top-level 1', 'Top-level 2']
print([li.get_text(strip=True) for li in ul.find_all("li", recursive=True)])
# ['Top-level 1', 'Top-level 2', 'Nested A', 'Nested B']</code></pre>

    <h4>常用入口与解析器</h4>
    <ul>
      <li><strong>构造 Soup</strong>：<code>BeautifulSoup(html, "lxml")</code> 更快更稳；<code>html.parser</code> 内置但性能稍弱</li>
      <li><strong>find / find_all</strong>：根据标签名或属性查找元素</li>
      <li><strong>select / select_one</strong>：根据 CSS 选择器查找（如 <code>soup.select("div.question-item")</code>）</li>
      <li><strong>节点访问</strong>：<code>tag.name</code>、<code>tag.attrs</code>、<code>tag.parent</code>、<code>tag.children</code>、<code>tag.get_text(separator=" ", strip=True)</code></li>
      <li><strong>提取与清理</strong>：<code>tag.decompose()</code> 从树中删除；<code>tag.extract()</code> 摘除并返回</li>
    </ul>

    <h2 id="preprocess">三、数据预处理</h2>
    <h4>数据清洗</h4>
    <ul>
      <li>统一格式（去除无关序号、空格、特殊符号）</li>
      <li>去除垃圾信息（网页中的广告、导航信息等）</li>
      <li>可选：信息归类</li>
    </ul>

    <h4>数据 Chunk</h4>
    <ul>
      <li>对于独立性高的短文本（如题目）一个片段对应一段文本</li>
      <li>段落/句子切分：对较长 sample_answer 按段落或句子分割</li>
      <li>字符长度切分：固定 chunk_size 与 overlap（如 600/80）</li>
      <li>Token 长度切分：用近似 token 计数控制上下文长度</li>
      <li>语义切分（可选）：按语义边界拆分或聚类</li>
      <li>结构切分：按 Part/Topic 建层级或聚合</li>
    </ul>

    <h2 id="vectorize">四、数据向量化、向量存储与检索</h2>

    <h3 id="choose">第 1 步：选型</h3>
    <ul>
      <li><strong>Embedding 选项</strong>：<code>all-MiniLM-L6-v2</code>（小、快、本地）、OpenAI <code>text-embedding-3-small</code>（语义质量高但有成本）</li>
      <li><strong>Vector DB 选项</strong>：FAISS（本地）、Chroma（易用）、Milvus/Weaviate（分布式）、Pinecone（托管）</li>
      <li>开发建议：MiniLM + FAISS，或 OpenAI + Chroma</li>
    </ul>

    <h3 id="embed">第 2 步：文本向量化 Embedding</h3>
    <pre><code>from sentence_transformers import SentenceTransformer
model = SentenceTransformer("all-MiniLM-L6-v2")

def chunk_batches(chunks, batch_size=32):
    for i in range(0, len(chunks), batch_size):
        yield chunks[i:i+batch_size]

for batch in chunk_batches(chunks, batch_size=64):
    texts = [c["text"] for c in batch]
    embeddings = model.encode(texts, show_progress_bar=False, convert_to_numpy=True)</code></pre>

    <h3 id="store">第 3 步：向量存储</h3>
    <pre><code>import faiss, numpy as np

dim = 384  # MiniLM 的维度
index = faiss.IndexHNSWFlat(dim, 32)  # HNSW, M=32
index = faiss.IndexIDMap(index)

vectors = np.array(list_of_embeddings).astype('float32')
ids = np.array(list_of_ids).astype('int64')
index.add_with_ids(vectors, ids)

faiss.write_index(index, "index_hnsw_ivf.bin")  # 持久化

# 检索
k = 5
D, I = index.search(np.array([q_emb]).astype('float32'), k)</code></pre>

    <h3 id="metadata">第 5 步：Metadata 设计</h3>
    <p>向量数据库里不仅要存 embedding，还要存 metadata（用于展示与引用）。</p>
    <pre><code>{
  "id": "chunk-id",
  "source": "file.pdf",
  "page": 3,
  "start_offset": 120,
  "end_offset": 520,
  "title": "Article Title",
  "summary": "optional short summary",
  "created_at": "2025-10-10T12:00:00"
}</code></pre>

    <h3 id="update">第 6 步：向量存储更新</h3>
    <p>为防止数据重复导入，需要为每个 document 片段分配 id（推荐 UUID 或 hash，如 <code>sha1(source+start_offset)</code>）。</p>
    <pre><code>collection.delete(ids=["id1", "id2"])
# 或
collection.delete(where={"source": "old_dataset"})
collection.persist()</code></pre>

    <h3 id="retrieve">第 7 步：数据检索方法</h3>

    <h4>相似度检索</h4>
    <pre><code>from langchain_chroma import Chroma
from langchain.embeddings import OpenAIEmbeddings

emb = OpenAIEmbeddings()
vectordb = Chroma(persist_directory="chroma_store", embedding_function=emb)

docs = vectordb.similarity_search("how to use moreover in essay?", k=5)
docs_with_scores = vectordb.similarity_search_with_score("how to use moreover?", k=10)</code></pre>

    <h4>MMR（Maximum Marginal Relevance）</h4>
    <pre><code>retriever = vectordb.as_retriever(
    search_type="mmr",
    search_kwargs={"k": 5, "fetch_k": 50, "lambda_mult": 0.5}
)
docs = retriever.get_relevant_documents("compare affect vs effect")</code></pre>
    <ul>
      <li><code>fetch_k</code>：先从向量库取多少候选</li>
      <li><code>lambda_mult</code>：多样性系数（0→只按相似度；1→更注重多样性）</li>
    </ul>

    <h2 id="chain">六、构造 RAG 链</h2>
    <img src="/images/blog/feishu/Vmb9b8rkHoE2X0x2rULcg33snTh.png" alt="RAG 链构造流程图">
    <pre><code>retriever = vectordb.as_retriever(search_type="similarity", search_kwargs={"k":4})
from langchain.chains import RetrievalQA
qa_chain = RetrievalQA.from_chain_type(llm=chat_model, chain_type="stuff", retriever=retriever)
answer = qa_chain.run("如何在作文中使用 moreover？")</code></pre>

    <h2 id="test">七、测试优化方法</h2>

    <h3 id="monitor">质量检测与监控建议</h3>
    <ul>
      <li><strong>Sanity checks</strong>：检索返回的 top1 distance 是否在合理范围</li>
      <li><strong>Sample verification</strong>：抽样 5% 检索结果，人工标注相关性</li>
      <li><strong>Logging</strong>：记录 query、retrieved_ids、retrieved_scores、response_time</li>
      <li><strong>Alerting</strong>：当平均 top1 distance &gt; 阈值 或 检索失败率上升时报警</li>
      <li><strong>Caching</strong>：对高频 query 缓存 top-k 结果（如 Redis）</li>
    </ul>

    <h3 id="perf">性能与成本优化</h3>
    <ul>
      <li>减少 embedding 成本：先用小模型做 candidate filtering</li>
      <li>降低延迟：本地 FAISS + HNSW；并发查询（注意锁与线程安全）</li>
      <li>压缩索引：使用 PQ/IVF 进行量化</li>
      <li>批量处理：embedding 批量化，入库批量化</li>
      <li>GPU：FAISS-GPU 或 Milvus GPU 实例</li>
    </ul>

    <h2 id="summary">小结</h2>
    <p>
      RAG 的核心价值是<strong>把检索能力嵌入生成链路</strong>——让 LLM 在生成时获得准确、可追溯、可更新的外部知识。
      工程上的关键点不在某一个具体环节，而在于<strong>各环节之间的协同</strong>：chunking 决定 Embedding 语义质量，
      Embedding 与 Vector Store 决定召回率，Retriever 策略决定 top-k 相关性，Context Injection 决定 LLM 能否合理利用检索结果。
    </p>
    <p>
      高质量数据 + 合理切分 + 可解释的检索 + 严格的生成约束 + 持续评估，是 RAG 系统从 demo 走向生产的关键。
    </p>
  </article>
</body>
</html>`,qd=`<!doctype html>
<html lang="zh-CN">
<head><meta charset="utf-8"><title>从自主执行到实时协作，Skydive 改变了什么？</title></head>
<body>
<p class="drop">过去的半年我在研究人与 GUI Agent 的交互方式时，一直在思考一个问题。很多时候，我们只需要在 Agent 执行任务的过程中，顺手指出一个位置、调整一个选项，或补充一句要求。但在当时体验过的许多产品中，完成这样一次简单的干预，往往需要打断整个任务的执行。</p>
<p>我整理一批资料时，可以把任务交给 Agent，等它做完再检查。可要是我正填着一份表，只想让它帮忙补几项，就得看着它填到哪儿，才能接着往下做。分工不同，我对 Agent 响应速度和操作反馈的要求也不同。</p>
<h2 id="section-01"><span class="number">01</span>　人与 GUI Agent 的三种协作模式</h2>
<p>我按 Agent 参与界面操作的程度，把人与 GUI Agent 的协作大致分为三类。</p>
<ul>
<li>
<p><strong>界面问答</strong>　用户始终掌握操作权，Agent 解释界面内容或提供操作指导。</p>
</li>
<li>
<p><strong>局部协作</strong>　用户主导任务，Agent 按需接手部分操作，并根据界面变化和用户反馈调整下一步。</p>
</li>
<li>
<p><strong>整项委托</strong>　用户说明目标和约束，由 Agent 独立完成主要操作，必要时再请用户确认或授权。</p>
</li>
</ul>
<p><img alt="制作海报时人与 GUI Agent 的三种协作模式" height="793" src="/images/blog/skydive/01.png" width="1983"/></p>
<p class="accent">三种模式里，<strong>局部协作对实时交互的要求最高</strong>。界面问答时，我可以自己决定何时采纳建议。整项委托时，Agent 通常能独立完成一连串操作。局部协作时，我刚改过的一个选项，可能就决定了它下一步该填什么。</p>
<h2 id="section-02"><span class="number">02</span>　影响 GUI Agent 协作效率的三个因素</h2>
<h3 id="section-03">任务交代与操作权交接</h3>
<p>用户交代任务，Agent 接手操作，遇到需要人判断或处理的步骤，再把操作权交回来。麻烦在于，有些要求只有看到界面才想得起来，临时补充一句却可能要走完一次交接流程。</p>
<p>以制作海报为例，海报上有三张配图。我先裁好第一张，让 Agent 照着这个比例裁剪另外两张。看到它把第二张风景照中的湖面倒影裁掉了，我便暂停 Agent 执行，接手调节裁剪框使得画面中的倒影完整保留。交还操作权时，我补了一句：「最后一张也要保留完整的主体。」Agent 问我：「右边的小船也要留吗？」我说「要」之后，它继续裁剪。</p>
<p><img alt="海报裁图中的人机协作" height="590" src="/images/blog/skydive/02.png" width="2172"/></p>
<table>
<thead>
<tr>
<th>协作环节</th>
<th>用户交互操作</th>
<th>以裁剪海报配图为例</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>任务交代</strong></td>
<td>用示范说明处理方式，指定哪些图片交给 Agent</td>
<td>我先裁好第一张，让 Agent 按相同的比例裁剪另外两张</td>
</tr>
<tr>
<td><strong>用户主动干预</strong></td>
<td>暂停并接手调整，交还操作权时补充要求</td>
<td>我调好第二张的裁剪框，保留完整的湖面倒影，并提醒 Agent「最后一张也要保留完整的主体」</td>
</tr>
<tr>
<td><strong>Agent 请求介入</strong></td>
<td>判断哪些细节需要保留</td>
<td>Agent 问「右边的小船也要留吗？」我回答「要」，它继续裁剪</td>
</tr>
</tbody>
</table>
<h3 id="section-04">响应延迟</h3>
<p>在以往按轮次交互模式下，用户通常先发送完整指令，Agent 根据任务要求读取界面、判断下一步、执行操作，这个从观察理解到输出响应的过程时耗一定程度上也影响着用户的体验。</p>
<p>比如，做海报时，我让 Agent 把最后一张配图的裁剪框往右挪一点。我得看着画面，等它根据我的要求和裁剪框的当前位置做出调整，才能判断右边的小船有没有露全，左边的山又被裁掉了多少。如果还得再挪一点，就要再等一轮。在需要密切配合的任务中，用户往往要看到 Agent 的操作结果才能决定下一步。人与 Agent 的协作越密集，响应延迟对体验的影响就越明显，因为即使每次等待都很短，频繁的停顿也会打乱用户的工作节奏。</p>
<h3 id="section-05">执行过程的反馈</h3>
<p>在 Agent 执行任务的过程中，用户能否及时判断操作是否符合预期，很大程度上取决于界面提供了怎样的反馈。</p>
<p>还是以制作海报为例，看到光标向右移动，我很难判断裁剪框会停在哪里。如果拖动时能实时预览裁剪效果，我就能在小船刚好露全、左边的山还留在画面里时，告诉 Agent「停在这里」。</p>
<h2 id="section-06"><span class="number">03</span>　Skydive 改变了什么</h2>
<p class="accent">12 月 14 日，OpenAI 发布了 <a href="https://openai.com/index/meet-skydive/">Skydive</a>。人和 Agent 依然会轮流使用鼠标。对我来说，最重要的变化是，<strong>即使鼠标还在 Agent 手里，我也能随时开口调整它接下来要做的事。</strong></p>
<h3 id="section-07">连续的视听输入，让 Agent 可以边听边操作</h3>
<p>在以往的逐轮执行流程中，GUI Agent 根据一张截图判断下一步，完成操作后再取一张新截图。假如我在它判断时切换了栏目，它依据的画面就可能已经过时。</p>
<p><a href="https://openai.com/index/meet-skydive/">Skydive 的技术说明</a>里，有两处技术优化直接影响了人和 Agent 配合的方式。</p>
<ul>
<li>
<p><strong>持续接收画面和语音。</strong> 桌面画面以视频流传给模型，点击、拖动期间也会传入新的画面。用户一开口，语音就被拆成连续的音频单元，陆续送入模型。</p>
</li>
<li>
<p><strong>听到足够的信息就可以先动手。</strong> 模型能根据已经听到的内容和眼前的画面决定第一步，后续的要求可以在这一步执行时继续传入。</p>
</li>
</ul>
<p><img alt="逐轮交互与 Skydive 的指令、画面及操作时序" height="1872" src="/images/blog/skydive/03.png" width="2440"/></p>
<p>拿填写求职网站上的个人履历为例。我说「打开在线履历，补上我的实习经历」时，Skydive 听到前半句就可以开始打开履历，听完后半句则在「实习经历」一栏进行具体内容输入。<strong>这样一来，我还没说完，Skydive 就已经开始操作了。</strong> 而在它填写的过程中，我也可以随时补充或调整要求，让 Skydive 根据新的指示继续操作，不用中断任务，重新描述需求再交给他做。</p>
<h3 id="section-08">用鼠标和键盘直接接手</h3>
<p class="drop">在实际任务中，有些步骤自己动手比用语言描述更省事，以往的交互模式下用户通常需要打断 Agent 的执行，自行完成操作后再发送指令让 Agent 接续。而在 Skydive 执行任务的过程中，用户随时可以直接移动鼠标或打字时，在用户停下操作后，Skydive 会接续任务。</p>
<p>看似简单的一个设计却切实给用户带来更便捷的体验。比如，Skydive 帮我排版海报时，我觉得标题和配图挨得太近，但具体要留多大空隙，得调一调才知道。我可以直接用鼠标选中标题，把字号调小一档，再往上拖一点，边看边调。<strong>这样就省去了反复说「再往上一点」「有点过了，往回挪一点」的来回沟通。</strong> 位置合适了，我就松开鼠标，告诉它「标题就放这儿，接着排下面的正文」。</p>
<h3 id="section-09">在界面上的示意</h3>
<p>对于用户需要 Skydive 提供操作引导的情况下，Skydive 能用屏幕文字、绘图和标注来提供较为直观的指引。<a href="https://openai.com/index/meet-skydive/">OpenAI 的演示</a>里，它直接在界面上圈出了图层蒙版按钮。对一个不熟悉专业软件的用户来说，这大大降低了查阅说明文档并对照到具体界面操作的认知负荷。</p>
<p class="accent">不过，我更期待把这种标注拓展到 Agent 在一些执行操作前的意图对齐和动作示意。比如我说「把这段移到项目经历」，它先圈出准备移动的文字。这样一来，在它真正改动履历之前，我能够监督他所理解的「这段」和我的实际意图是否一致。</p>
<h2 id="section-10">参考链接</h2>
<ul>
<li>
<p><a href="https://openai.com/index/meet-skydive/">OpenAI · Meet Skydive</a>　官方技术说明</p>
</li>
<li>
<p><a href="https://help.openai.com/en/articles/20001745-using-skydive-on-mac-and-windows">OpenAI · Using Skydive on Mac and Windows</a>　官方使用说明</p>
</li>
<li>
<p><a href="https://gooney.net/archives/4753">Gooney · Skydive 技术解读</a>　截图循环与实时输入的技术分析</p>
</li>
</ul>
</body>
</html>
`,Wd=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>马尔可夫过程</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body {
      font-family: 'Century Gothic', -apple-system, BlinkMacSystemFont, sans-serif;
      max-width: 760px;
      margin: 40px auto;
      padding: 24px;
      line-height: 1.8;
      color: #2c3e50;
      background: #fff;
    }
    h1 { font-size: 32px; margin-bottom: 16px; color: #2c3e50; line-height: 1.3; }
    h2 {
      font-size: 26px; font-weight: 700;
      margin: 48px 0 16px;
      padding-left: 14px;
      border-left: 4px solid #16a085;
      scroll-margin-top: 24px;
    }
    h3 {
      font-size: 20px; font-weight: 600;
      margin: 32px 0 12px;
      color: #2c3e50;
      scroll-margin-top: 24px;
    }
    p { margin: 16px 0; }
    a { color: #3498db; }
    code {
      background: rgba(22, 160, 133, 0.08);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 0.9em;
      color: #117864;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre {
      background: #1e293b; color: #e2e8f0;
      padding: 16px 20px;
      border-radius: 12px;
      overflow-x: auto;
      font-size: 13px; line-height: 1.65;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre code { background: none; color: inherit; padding: 0; font-size: inherit; }
    blockquote {
      border-left: 3px solid #16a085;
      padding: 8px 16px;
      margin: 20px 0;
      color: #7f8c8d;
      background: #f4faf7;
      border-radius: 0 8px 8px 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
      font-size: 14px;
    }
    th, td {
      border: 1px solid #e5e5e5;
      padding: 8px 12px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #fafafa;
      font-weight: 600;
    }
    ul, ol { padding-left: 1.6em; margin: 16px 0; }
    li { margin: 4px 0; }
    .lead {
      font-size: 17px;
      color: #7f8c8d;
      margin-bottom: 28px;
    }
    em { font-style: italic; }
    @media (max-width: 768px) {
      body { padding: 16px; margin: 20px auto; font-size: 15px; }
      h1 { font-size: 26px; }
      h2 { font-size: 22px; }
      h3 { font-size: 18px; }
    }
  </style>
</head>
<body>
  <article>
    <p class="lead">
      马尔可夫过程（Markov Process）是强化学习<strong>数学建模</strong>的起点。
      从最简单的马尔可夫链到完整的马尔可夫决策过程（MDP），每一步扩展都为强化学习引入一类新的问题。
    </p>

    <h2 id="markov-property">一、马尔可夫性</h2>
    <img src="/images/blog/feishu/SOaDbn53goONthxQZezc27Byndb.png" alt="马尔可夫性：下一状态只与当前状态有关">
    <p>
      <strong>马尔可夫性</strong>是指<strong>系统的下一状态仅与当前状态有关，与之前的状态无关</strong>。
      用数学语言表述为：
    </p>
    <pre><code>P(S_{t+1} | S_t) = P(S_{t+1} | S_1, S_2, ..., S_t)</code></pre>
    <p>
      即：给定当前状态 <code>S_t</code>，下一状态 <code>S_{t+1}</code> 的条件概率与更早的历史 <code>S_1, ..., S_{t-1}</code> 无关。
      <strong>「现在决定未来，过去不决定未来」</strong>——这是马尔可夫性的核心直觉。
    </p>
    <p>
      具备马尔可夫性的<strong>状态</strong>称为<strong>马尔可夫状态</strong>。
      在强化学习中，状态是否满足马尔可夫性，直接决定了能否套用 MDP 框架进行求解。
    </p>

    <h2 id="markov-chain">二、马尔可夫过程（Markov Process, MP）</h2>
    <p>
      <strong>马尔可夫过程</strong>（又叫<strong>马尔可夫链</strong>，Markov Chain）是满足<strong>马尔可夫性</strong>的<strong>随机过程</strong>，
      由二元组 <code>&lt;S, P&gt;</code> 组成：
    </p>
    <ul>
      <li><strong>S</strong>：有限状态集合</li>
      <li><strong>P</strong>：状态转移概率矩阵，<code>P(s, s') = P(S_{t+1} = s' | S_t = s)</code></li>
    </ul>
    <p>从某一状态出发，根据状态转移概率生成完整的状态序列：<code>S_1, S_2, ..., S_t, ...</code>，这叫做<strong>采样（sampling）</strong>。</p>

    <h3 id="mp-example">示例</h3>
    <p>以「学生一天」为例（无动作、无奖励），状态集合与转移关系：</p>
    <table>
      <thead>
        <tr><th>状态</th><th>含义</th></tr>
      </thead>
      <tbody>
        <tr><td>class 1</td><td>第一节课</td></tr>
        <tr><td>class 2</td><td>第二节课</td></tr>
        <tr><td>class 3</td><td>第三节课</td></tr>
        <tr><td>sleep</td><td>睡觉</td></tr>
      </tbody>
    </table>
    <p>所有状态间的转移概率构成一个 4×4 的矩阵 P，从初始状态出发反复采样，可以得到无数条「状态序列」。</p>

    <h2 id="mrp">三、马尔可夫奖励过程（Markov Reward Process, MRP）</h2>
    <p>
      在马尔可夫过程的基础上<strong>加入奖励函数 R 和折扣因子 γ</strong>，得到四元组 <code>&lt;S, P, R, γ&gt;</code>：
    </p>
    <ul>
      <li><strong>R</strong>：奖励函数，<code>R(s) = E[R_{t+1} | S_t = s]</code>，表示在某状态下获得的即时奖励的期望</li>
      <li><strong>γ</strong>：折扣因子，<code>γ ∈ [0, 1]</code>，权衡「即时奖励」与「未来奖励」的重要性</li>
    </ul>

    <h3 id="return">回报（Return）</h3>
    <p>
      从时刻 t 开始到过程结束的所有奖励的<strong>折扣累加和</strong>称为<strong>回报</strong> <em>G_t</em>：
    </p>
    <pre><code>G_t = R_{t+1} + γ · R_{t+2} + γ² · R_{t+3} + ...
    = Σ_{k=0}^∞ γ^k · R_{t+k+1}</code></pre>
    <p>
      γ 接近 0：更关注「即时奖励」（短视）<br>
      γ 接近 1：更关注「长期奖励」（远视）
    </p>

    <h3 id="value-function-mrp">价值函数（Value Function）</h3>
    <p>
      状态 s 的<strong>价值</strong>定义为从该状态出发的<strong>回报的期望</strong>：
    </p>
    <img src="/images/blog/feishu/K38ebVzz0otpE3xXsYFcMqiQndh.png" alt="采样多条轨迹计算平均回报">
    <img src="/images/blog/feishu/OdsabKeseoFdwkxSsmmcsKmcn1s.png" alt="价值函数与回报的关系">
    <pre><code>V(s) = E[G_t | S_t = s]</code></pre>
    <p>它满足<strong>贝尔曼方程（Bellman Equation）</strong>：</p>
    <pre><code>V(s) = R(s) + γ · Σ_{s'∈S} P(s, s') · V(s')</code></pre>
    <p>
      即：当前状态的价值 = 即时奖励 + 折扣后的下一状态价值的期望。
      通过联立所有状态的方程可以求解出 V(s)，但实际中常用迭代法（动态规划 / 蒙特卡洛 / TD 学习）。
    </p>

    <h2 id="mdp">四、马尔可夫决策过程（MDP）</h2>
    <img src="/images/blog/feishu/KzI3buy1loMtKaxY4N9cotevnkg.png" alt="马尔可夫决策过程示意">
    <p>
      在 MRP 的基础上<strong>再加入动作 A</strong>，就得到了<strong>马尔可夫决策过程</strong>，由五元组 <code>&lt;S, A, P, R, γ&gt;</code> 组成：
    </p>
    <ul>
      <li><strong>S</strong>：状态集合</li>
      <li><strong>A</strong>：动作集合</li>
      <li><strong>P</strong>：状态转移概率，<code>P(s'|s, a) = P(S_{t+1}=s' | S_t=s, A_t=a)</code></li>
      <li><strong>R</strong>：奖励函数，<code>R(s, a) = E[R_{t+1} | S_t=s, A_t=a]</code></li>
      <li><strong>γ</strong>：折扣因子</li>
    </ul>
    <p>
      MDP 是强化学习<strong>最经典、最核心</strong>的数学框架。
      在 MDP 中，<strong>策略 π</strong> 决定智能体在不同状态下如何选择动作：
    </p>
    <pre><code>π(a | s) = P(A_t = a | S_t = s)</code></pre>
    <p>给定策略 π 后，MDP 就退化为一个 MRP，因此<strong>策略 + MRP = 采样轨迹</strong>。</p>

    <h3 id="policy-value">策略下的价值函数</h3>
    <p>
      在策略 π 下，状态价值函数和行为价值函数定义为：
    </p>
    <pre><code>V_π(s) = E_π[G_t | S_t = s]
Q_π(s, a) = E_π[G_t | S_t = s, A_t = a]</code></pre>
    <p>两者满足关系：</p>
    <pre><code>V_π(s) = Σ_{a∈A} π(a|s) · Q_π(s, a)
Q_π(s, a) = R(s, a) + γ · Σ_{s'∈S} P(s'|s, a) · V_π(s')</code></pre>

    <h3 id="bellman-optimality">贝尔曼最优方程</h3>
    <p>
      强化学习的最终目标是找到<strong>最优策略</strong> π*，使得价值最大化。最优价值函数满足<strong>贝尔曼最优方程</strong>：
    </p>
    <pre><code>V*(s) = max_a [ R(s, a) + γ · Σ_{s'∈S} P(s'|s, a) · V*(s') ]
Q*(s, a) = R(s, a) + γ · Σ_{s'∈S} P(s'|s, a) · max_{a'} Q*(s', a')</code></pre>
    <p>
      一旦解出 V* 或 Q*，最优策略可以立即给出：
    </p>
    <pre><code>π*(a|s) = 1  if a = argmax_a Q*(s, a)
        0  otherwise</code></pre>

    <h2 id="evolution">五、概念演进总结</h2>
    <img src="/images/blog/feishu/MA0mbCPynocpj6xX0KIc2KegnQc.png" alt="MDP 求解：策略迭代与价值迭代">
    <img src="/images/blog/feishu/FrTAbpXxaovQvexnPONcZB5Bn3f.png" alt="动态规划求解贝尔曼方程">
    <table>
      <thead>
        <tr>
          <th>概念</th><th>组成</th><th>引入的关键要素</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>马尔可夫过程（MP）</td><td><code>&lt;S, P&gt;</code></td><td>状态 + 转移概率</td></tr>
        <tr><td>马尔可夫奖励过程（MRP）</td><td><code>&lt;S, P, R, γ&gt;</code></td><td>+ 奖励函数、折扣因子</td></tr>
        <tr><td>马尔可夫决策过程（MDP）</td><td><code>&lt;S, A, P, R, γ&gt;</code></td><td>+ 动作、策略</td></tr>
      </tbody>
    </table>
    <img src="/images/blog/feishu/K80PbmPocoaWHRxOX7BcH8u2nRb.png" alt="策略迭代与价值迭代对比">
    <img src="/images/blog/feishu/QeTOb6sj3oqPVuxmZsncD2twngd.png" alt="价值迭代过程示意">
    <img src="/images/blog/feishu/SGeObDF77oBgRax2E42c4IOsnGd.png" alt="策略评估与策略提升">
    <img src="/images/blog/feishu/NA9hbSOvSo33qdxqLgPcNbmenSb.png" alt="贝尔曼最优方程求解">
    <p>
      可以看到，从 MP 到 MRP 到 MDP 是一个<strong>逐步引入决策与价值</strong>的过程：
      MP 描述「环境的随机演化」，MRP 描述「环境演化 + 目标信号」，MDP 描述「环境 + 目标 + 智能体的决策」。
      强化学习的所有算法（Q-learning、Policy Gradient、Actor-Critic 等）本质上都是在<strong>不知道完整 P 或 R 的情况下，对贝尔曼最优方程做近似求解</strong>。
    </p>

    <h2 id="summary">小结</h2>
    <p>
      马尔可夫过程为强化学习提供了<strong>形式化语言</strong>：状态、动作、奖励、折扣因子、策略、价值函数。
      所有强化学习算法都是在<strong>这些变量的不同组合</strong>上做文章——
      有的已知环境模型（Model-Based），有的未知模型只能与环境交互（Model-Free）；
      有的直接优化策略（Policy Gradient），有的先学价值再导出策略（Value-Based / Actor-Critic）。
    </p>
    <p>
      理解 MDP 五元组与贝尔曼最优方程，是理解后续所有 RL 算法的<strong>地基</strong>。
    </p>
  </article>
</body>
</html>`,Xd=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>强化学习基础概念与分类</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body {
      font-family: 'Century Gothic', -apple-system, BlinkMacSystemFont, sans-serif;
      max-width: 760px;
      margin: 40px auto;
      padding: 24px;
      line-height: 1.8;
      color: #2c3e50;
      background: #fff;
    }
    h1 { font-size: 32px; margin-bottom: 16px; color: #2c3e50; line-height: 1.3; }
    h2 {
      font-size: 26px; font-weight: 700;
      margin: 48px 0 16px;
      padding-left: 14px;
      border-left: 4px solid #16a085;
      scroll-margin-top: 24px;
    }
    h3 {
      font-size: 20px; font-weight: 600;
      margin: 32px 0 12px;
      color: #2c3e50;
      scroll-margin-top: 24px;
    }
    p { margin: 16px 0; }
    a { color: #3498db; }
    code {
      background: rgba(22, 160, 133, 0.08);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 0.9em;
      color: #117864;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre {
      background: #1e293b; color: #e2e8f0;
      padding: 16px 20px;
      border-radius: 12px;
      overflow-x: auto;
      font-size: 13px; line-height: 1.65;
      font-family: 'SF Mono', Monaco, Consolas, monospace;
    }
    pre code { background: none; color: inherit; padding: 0; font-size: inherit; }
    blockquote {
      border-left: 3px solid #16a085;
      padding: 8px 16px;
      margin: 20px 0;
      color: #7f8c8d;
      background: #f4faf7;
      border-radius: 0 8px 8px 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
      font-size: 14px;
    }
    th, td {
      border: 1px solid #e5e5e5;
      padding: 8px 12px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #fafafa;
      font-weight: 600;
    }
    ul, ol { padding-left: 1.6em; margin: 16px 0; }
    li { margin: 4px 0; }
    .lead {
      font-size: 17px;
      color: #7f8c8d;
      margin-bottom: 28px;
    }
    em { font-style: italic; }
    @media (max-width: 768px) {
      body { padding: 16px; margin: 20px auto; font-size: 15px; }
      h1 { font-size: 26px; }
      h2 { font-size: 22px; }
      h3 { font-size: 18px; }
    }
  </style>
</head>
<body>
  <article>
    <p class="lead">
      强化学习（Reinforcement Learning，RL）是机器学习的一个重要分支：<strong>序贯决策任务的机器学习方法——强化学习（涉及多轮交互）</strong>。
      本文整理其基础概念、关键要素、与监督学习的区别，以及常见的学习范式分类。
    </p>

    <h2 id="definition">一、强化学习的定义</h2>
    <p>
      强化学习是<strong>机器通过与环境交互来实现目标的一种计算方法</strong>。
    </p>
    <img src="/images/blog/feishu/WlsBboLyQottAJxbyS4cUf0rnXf.png" alt="强化学习基本概念示意图">
    <p>
      因为决策任务是多轮的，智能体就需要在每轮做决策时考虑未来环境相应的改变，而不是单步最优决策。
    </p>

    <h3 id="agent">智能体（Agent）</h3>
    <p>强化学习用「智能体（agent）」这个概念来表示做决策的机器。</p>
    <img src="/images/blog/feishu/ZOdYbZrSpo5ao8xQh0ZcOj8bnSd.png" alt="智能体三要素：感知、行动、目标">
    <ul>
      <li><strong>每一轮交互</strong>：智能体在环境中的某一状态下做出动作决策，把这个动作用到环境中，环境发生相应的改变，并将相应的反馈和下一轮状态传回机器。</li>
      <li><strong>优化目标</strong>：最大化在多轮交互中获得累计奖励反馈的<strong>期望</strong></li>
    </ul>
    <p>
      相比于有监督学习中的「模型」，强化学习中的「智能体」强调机器<strong>不但可以感知周围的环境信息，还可以通过做决策来直接改变这个环境</strong>，
      而不只是给出一些预测信号。
    </p>

    <h3 id="key-elements">智能体的关键要素</h3>
    <p>智能体的关键要素可以概括为三个：<strong>感知、行动、目标</strong>。</p>

    <h2 id="elements">二、强化学习系统的要素</h2>

    <h3 id="history">历史（History）</h3>
    <p>
      历史是<strong>观察、行动和奖励的序列</strong>，即智能体到目前为止所经历的全部信息。
      是强化学习最原始的视角——所有后续概念都是对历史的压缩。
    </p>
    <img src="/images/blog/feishu/QWv4buzaeoUyZUxMXfTcJEIUn9b.png" alt="历史：观察、行动、奖励序列">

    <h3 id="state">状态（State）</h3>
    <p>
      状态是<strong>关于历史的函数</strong>，用于确定接下来会发生的事情（行动、观察、奖励）的信息。
      状态是对历史的提炼，是决策与预测的基础。
    </p>
    <img src="/images/blog/feishu/Ez20barmyoa3cvxQgIWc2qtHnJe.png" alt="状态是关于历史的函数">

    <h3 id="policy">策略（Policy）</h3>
    <p>
      策略是<strong>从状态到行动的映射</strong> <em>A = F(S)</em>，用来学习智能体在特定时间的行为方式。
      策略有两种基本形式：
    </p>
    <img src="/images/blog/feishu/Xh4bbcvv2oAPPIxxB0WcuF9zn1f.png" alt="策略：状态到行动的映射">
    <ul>
      <li><strong>确定性策略</strong>：给定状态输出唯一动作</li>
      <li><strong>随机策略</strong>：给定状态输出动作的概率分布</li>
    </ul>

    <h3 id="reward">奖励（Reward）</h3>
    <p>
      一个定义强化学习目标的<strong>标量</strong> <em>R(s, a)</em>。
      奖励是<strong>即时的</strong>反馈信号，用来评价当前这一步动作的好坏。
    </p>

    <h3 id="value-function">价值函数（Value Function）</h3>
    <p>
      价值函数也是一个<strong>标量</strong>，用于对未来累积奖励的预测（对于长期来说什么是好的）。
      与奖励的区别在于：<strong>奖励是即时的，价值是对未来收益的估计</strong>。
    </p>
    <img src="/images/blog/feishu/BZsWbIMxWobmvPx8W31cu34snBe.png" alt="价值函数：未来累积奖励的预测">

    <h2 id="vs-sl">三、强化学习与有监督学习的区别</h2>
    <img src="/images/blog/feishu/VKDBbWNwzoe9mUxSkGEcKDgWnKh.png" alt="有监督学习训练数据分布固定">
    <table>
      <thead>
        <tr><th>维度</th><th>有监督学习</th><th>强化学习</th></tr>
      </thead>
      <tbody>
        <tr><td>训练数据分布</td><td>固定不变</td><td>随智能体的学习而改变</td></tr>
        <tr><td>数据来源</td><td>预先标注的样本</td><td>智能体与环境交互产生</td></tr>
        <tr><td>优化目标</td><td>在给定数据分布下使损失函数期望最小</td><td>在交互数据分布下使奖励期望最大</td></tr>
        <tr><td>反馈形式</td><td>标签（正确答案）</td><td>奖励（仅评价，不直接告诉怎么做）</td></tr>
      </tbody>
    </table>

    <h3 id="occupancy">占用度量（关于 RL 中数据分布的一个概念）</h3>
    <img src="/images/blog/feishu/CK3XbdtzIoupbexOb4DcRUtBnah.png" alt="强化学习训练数据分布随智能体变化">
    <p>
      归一化的占用度量用于衡量在一个智能体决策与一个动态环境的交互过程中，
      <strong>采样到一个具体的状态动作对（state-action pair）的概率分布</strong>。
    </p>
    <ul>
      <li><strong>性质</strong>：给定两个策略及其与一个动态环境交互得到的两个占用度量，那么当且仅当这两个占用度量相同时，这两个策略相同。</li>
      <li><strong>由性质推导出强化学习的本质</strong>：
        <ul>
          <li>强化学习的一大难点就在于，智能体看到的数据分布是<strong>随着智能体的学习而不断发生改变</strong>的。</li>
          <li>占有度量是状态动作对的概率分布，而策略是动作到状态的映射。对智能体的策略进行优化的目标是使其奖励最大化，可以表达为一个<strong>占有度量下对应的奖励的期望</strong>。</li>
        </ul>
      </li>
    </ul>

    <h3 id="paradigm-diff">范式对比总结</h3>
    <ul>
      <li>一般的有监督学习关注寻找一个模型，使其在<strong>给定数据分布</strong>下得到的损失函数的期望最小。（数据分布确定）</li>
      <li>强化学习关注寻找一个智能体策略，最大化其<strong>与环境交互的过程所产生的数据分布</strong>下，给定奖励函数的期望。（目标函数确定）</li>
    </ul>

    <h2 id="classification">四、强化学习分类</h2>
    <img src="/images/blog/feishu/Sp6EbX1hgoqsFpxG9AfcySe2nwh.png" alt="强化学习分类全景图">

    <h3 id="by-env">按照环境是否已知划分：免模型 vs 有模型</h3>
    <table>
      <thead>
        <tr><th>类别</th><th>核心思想</th><th>典型算法</th></tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>免模型学习（Model-Free）</strong></td>
          <td>不去学习和理解环境，环境给出什么信息就是什么信息</td>
          <td>Policy Optimization、Q-learning</td>
        </tr>
        <tr>
          <td><strong>有模型学习（Model-Based）</strong></td>
          <td>去学习和理解环境，学会用一个模型来模拟环境，通过模拟的环境来得到反馈</td>
          <td>World Models、AlphaZero 等</td>
        </tr>
      </tbody>
    </table>
    <blockquote>
      <p>一般情况下，环境都是不可知的，所以实践中<strong>主要研究无模型问题</strong>。</p>
    </blockquote>

    <h3 id="by-onoff">按照学习方式划分：在线策略 vs 离线策略</h3>
    <table>
      <thead>
        <tr><th>类别</th><th>特征</th><th>典型算法</th></tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>在线策略（On-Policy）</strong></td>
          <td>agent 必须本人在场，并且一定是本人<strong>边玩边学习</strong></td>
          <td>Sarsa</td>
        </tr>
        <tr>
          <td><strong>离线策略（Off-Policy）</strong></td>
          <td>agent 可以选择自己玩，也可以选择看着别人玩，从过往的经验中学习。过往的经历<strong>没必要是自己的</strong>，玩和学习的时间可以不同步</td>
          <td>Q-learning、Deep Q Network</td>
        </tr>
      </tbody>
    </table>

    <h3 id="by-target">按照学习目标划分：基于策略 vs 基于价值</h3>
    <table>
      <thead>
        <tr><th>类别</th><th>输出</th><th>适用动作空间</th><th>典型算法</th></tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>基于策略（Policy-Based）</strong></td>
          <td>下一步动作的概率，根据概率来选取动作</td>
          <td>非连续和连续</td>
          <td>Policy Gradients</td>
        </tr>
        <tr>
          <td><strong>基于价值（Value-Based）</strong></td>
          <td>动作的价值，选择价值最高的动作</td>
          <td>非连续</td>
          <td>Q-learning、Deep Q Network、Sarsa</td>
        </tr>
        <tr>
          <td><strong>Actor-Critic（二者结合）</strong></td>
          <td>Actor 根据概率做出动作，Critic 根据动作给出价值，加速学习</td>
          <td>连续 / 非连续</td>
          <td>A2C、A3C、DDPG</td>
        </tr>
      </tbody>
    </table>

    <h2 id="summary">小结</h2>
    <p>
      强化学习与有监督学习的<strong>根本分歧</strong>在于：数据分布是固定的还是随智能体变化的。
      这一分歧导致强化学习的所有概念（策略、价值、占用度量）都围绕「在变化的数据分布下优化长期奖励」这一目标展开。
    </p>
    <p>
      实际工程中，往往需要把多种范式<strong>组合使用</strong>：例如 Actor-Critic 架构结合了 Policy-Based 的动作采样能力与 Value-Based 的长期评估能力，
      DQN 则是 Value-Based + 神经网络 + 经验回放的经典组合。理解这些范式的<strong>核心动机</strong>比记住具体公式更重要。
    </p>
  </article>
</body>
</html>`,Qd=Object.assign({"../blogs/ai-app/agent-team.html":zd,"../blogs/ai-app/claude-code-tips.html":Dd,"../blogs/ai-app/codex-tips.html":Hd,"../blogs/dev-basics/dart.html":$d,"../blogs/dev-basics/flutter.html":Bd,"../blogs/dev-basics/unity-xr.html":Vd,"../blogs/english/ielts.html":jd,"../blogs/llm-agent/harness-intro.html":Nd,"../blogs/llm-agent/kv-cache.html":Kd,"../blogs/llm-agent/mcp-cli-skill-plugin.html":Ud,"../blogs/llm-agent/rag-concepts.html":Gd,"../blogs/llm-agent/skydive.html":qd,"../blogs/reinforcement-learning/markov-process.html":Wd,"../blogs/reinforcement-learning/rl-basics.html":Xd});function Jd(e,t){const n=he(En.find(p=>p.categoryId===e.value&&p.id===t.value)??null),o=he(""),i=he([]),r=he(!0),s=he(null);function l(p){const c=[],u=p.replace(/^\.\//,"");return c.push(`../blogs/${u}`),c.push(`./${u}`),c.push(p),c.map(h=>Qd[h]).find(Boolean)}async function a(){r.value=!0,s.value=null,o.value="",i.value=[];try{const p=En.find(w=>w.categoryId===e.value&&w.id===t.value);if(!p){s.value=`未找到博客：${e.value}/${t.value}`,n.value=null;return}n.value=p;const c=l(p.htmlPath);if(!c)throw new Error(`HTML 模块未找到：${p.htmlPath}`);const h=new DOMParser().parseFromString(c,"text/html"),f=h.body;if(f.querySelectorAll("script").forEach(w=>w.remove()),!f.querySelector("h3 .number")){const w=["一","二","三","四","五","六","七","八","九","十"];f.querySelectorAll("h2").forEach(k=>{const z=k.firstChild;if(z?.nodeType!==Node.TEXT_NODE)return;const O=z.textContent?.match(/^([一二三四五六七八九十])、\s*/);if(!O)return;const E=h.createElement("span");E.className="number",E.textContent=String(w.indexOf(O[1])+1).padStart(2,"0"),z.textContent="　"+z.textContent.slice(O[0].length),k.prepend(E)})}o.value=f.innerHTML,i.value=Array.from(f.querySelectorAll("h1[id], h2[id], h3[id]")).map(w=>({id:w.id,text:(w.textContent??"").trim(),level:parseInt(w.tagName.charAt(1),10)}))}catch(p){const c=p instanceof Error?p.message:String(p);s.value=`加载博客失败：${c}`,console.error("[useBlogPost]",p)}finally{r.value=!1}}return vt([e,t],a,{immediate:!0}),{postMeta:n,bodyHtml:o,toc:i,loading:r,error:s,reload:a}}function Yd(e,t,n){vt([e,t],([o,i],r,s)=>{if(n.value="",!o||!i.length)return;const l=Array.from(o.querySelectorAll("h1[id], h2[id], h3[id]")).reverse();let a=0;function p(){a=0;const h=window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-2?l[0]:l.find(f=>f.getBoundingClientRect().top<=48);n.value=h?.id??""}function c(){a||(a=requestAnimationFrame(p))}c(),window.addEventListener("scroll",c,{passive:!0}),window.addEventListener("resize",c),s(()=>{cancelAnimationFrame(a),window.removeEventListener("scroll",c),window.removeEventListener("resize",c)})},{flush:"post",immediate:!0})}const Zd={key:0,class:"toc"},eu={class:"toc__list"},tu=["aria-current","href","onClick"],nu=ye({__name:"TableOfContents",props:{toc:{},activeId:{}},emits:["navigate"],setup(e,{emit:t}){const n=t;function o(i){n("navigate",i)}return(i,r)=>i.toc.length>0?(I(),$("nav",Zd,[r[0]||(r[0]=S("h4",{class:"toc__title"},"文章目录",-1)),S("ul",eu,[(I(!0),$(de,null,Mt(i.toc,s=>(I(),$("li",{key:s.id,class:Ct(["toc__item",`toc__item--h${s.level}`,{active:s.id===i.activeId}])},[S("a",{class:"toc__link","aria-current":s.id===i.activeId?"location":void 0,href:`#${s.id}`,onClick:Bt(l=>o(s.id),["prevent"])},W(s.text),9,tu)],2))),128))])])):fe("",!0)}}),Vi=Pe(nu,[["__scopeId","data-v-ebd5ba2e"]]);function ou(e){const t=he(0);let n=0;function o(){n=0;const r=e.value;if(!r){t.value=0;return}const{top:s,height:l}=r.getBoundingClientRect(),a=window.innerHeight,p=Math.max(1,l-a),c=Math.min(p,Math.max(0,-s));t.value=Math.min(1,Math.max(0,c/p))}function i(){n||(n=requestAnimationFrame(o))}return Lo(()=>{o(),window.addEventListener("scroll",i,{passive:!0}),window.addEventListener("resize",i,{passive:!0})}),Cr(()=>{n&&cancelAnimationFrame(n),window.removeEventListener("scroll",i),window.removeEventListener("resize",i)}),{progress:t}}const iu={class:"reading-progress","aria-hidden":"true"},ru=ye({__name:"ReadingProgress",props:{target:{}},setup(e){const t=e,n=be(()=>t.target),{progress:o}=ou(n),i=be(()=>({transform:`scaleX(${o.value})`}));return(r,s)=>(I(),$("div",iu,[S("div",{class:"reading-progress__bar",style:pn(i.value)},null,4)]))}}),su=Pe(ru,[["__scopeId","data-v-559d1305"]]),lu={class:"breadcrumb","aria-label":"breadcrumb"},au={key:1,class:"breadcrumb__sep"},cu={key:2,class:"breadcrumb__current"},du=ye({__name:"PostBreadcrumb",props:{categoryId:{},postTitle:{}},setup(e){const t=e,n=be(()=>as(t.categoryId));return(o,i)=>{const r=Tt("router-link");return I(),$("nav",lu,[ne(r,{to:"/blog",class:"breadcrumb__link"},{default:De(()=>i[0]||(i[0]=[pe("Blogs",-1)])),_:1,__:[0]}),i[1]||(i[1]=S("span",{class:"breadcrumb__sep"},"/",-1)),n.value?(I(),ze(r,{key:0,to:`/blog/${n.value.id}`,class:"breadcrumb__link"},{default:De(()=>[pe(W(n.value.name),1)]),_:1},8,["to"])):fe("",!0),o.postTitle?(I(),$("span",au,"/")):fe("",!0),o.postTitle?(I(),$("span",cu,W(o.postTitle),1)):fe("",!0)])}}}),uu=Pe(du,[["__scopeId","data-v-440d5573"]]),pu={class:"not-found"},gu={class:"not-found__actions"},hu=ye({__name:"BlogPostNotFound",setup(e){const t=Vo();function n(){window.history.length>1?t.back():t.push("/blog")}return(o,i)=>{const r=Tt("router-link");return I(),$("div",pu,[i[1]||(i[1]=S("div",{class:"not-found__icon"},"🔍",-1)),i[2]||(i[2]=S("h2",{class:"not-found__title"},"文章未找到",-1)),i[3]||(i[3]=S("p",{class:"not-found__desc"}," 你访问的博客可能已被移除或路径错误。 ",-1)),S("div",gu,[ne(r,{to:"/blog",class:"not-found__btn not-found__btn--primary"},{default:De(()=>i[0]||(i[0]=[pe(" 返回博客 ",-1)])),_:1,__:[0]}),S("button",{class:"not-found__btn",onClick:n},"返回上一页")])])}}}),fu=Pe(hu,[["__scopeId","data-v-a4417052"]]),mu={class:"blog-page"},bu={key:0},vu={key:2},xu={class:"post-nav"},_u={key:0,class:"issue"},yu={class:"post-layout"},wu={class:"post-head"},Cu={class:"post-meta"},ku=["datetime"],Su={key:0},Au=["innerHTML"],Pu={class:"post-foot"},Mu={class:"column-tag"},Tu={class:"pager","aria-label":"同分类文章"},Ru={key:0,class:"desktop-toc"},Iu=ye({__name:"BlogPostView",props:{categoryId:{},postId:{}},setup(e){const t=e,n=Vo(),o=he(null),i=he(null),{postMeta:r,bodyHtml:s,toc:l,loading:a,error:p}=Jd(Qo(t,"categoryId"),Qo(t,"postId")),c=be(()=>hd(t.categoryId,t.postId));vt(r,(w,k,z)=>{if(!w)return;const O=document.title;document.title=w.title+" · Blue AI应用思考笔记",i.value&&(i.value.open=!1),z(()=>{document.title=O})},{immediate:!0});const u=he("");Yd(o,l,u);function h(w){i.value&&(i.value.open=!1),n.replace({hash:"#"+w})}function f(){n.replace({hash:""}),window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}return(w,k)=>{const z=Tt("router-link");return I(),$("div",mu,[G(a)?(I(),$("p",bu,"正在加载文章…")):G(r)?G(p)?(I(),$("p",vu,[pe(W(G(p))+" ",1),ne(z,{to:"/blog"},{default:De(()=>k[0]||(k[0]=[pe("返回博客 →",-1)])),_:1,__:[0]})])):(I(),$(de,{key:3},[(I(),ze(su,{key:w.postId,target:o.value},null,8,["target"])),S("div",xu,[ne(uu,{"category-id":w.categoryId},null,8,["category-id"]),G(r).issue?(I(),$("span",_u,"No. "+W(G(r).issue),1)):fe("",!0)]),S("div",yu,[S("article",{ref_key:"articleRef",ref:o},[S("header",wu,[ne(ds,{post:G(r)},null,8,["post"]),S("div",Cu,[S("time",{datetime:G(r).updateTime},W(G(r).updateTime.replace(/-/g,".")),9,ku),G(r).readTime?(I(),$("span",Su,W(G(r).readTime),1)):fe("",!0)])]),G(l).length?(I(),$("details",{key:0,ref_key:"mobileMenu",ref:i,class:"mobile-toc"},[k[1]||(k[1]=S("summary",null,"文章目录",-1)),ne(Vi,{toc:G(l),"active-id":u.value,onNavigate:h},null,8,["toc","active-id"])],512)):fe("",!0),S("div",{class:"post-content",innerHTML:G(s)},null,8,Au),S("footer",Pu,[S("span",Mu,W(G(jo)(G(r))),1),S("button",{type:"button",onClick:f},"回到顶部 ↑")]),S("nav",Tu,[c.value.prev?(I(),ze(z,{key:0,to:`/blog/${w.categoryId}/${c.value.prev.id}`},{default:De(()=>[k[2]||(k[2]=S("small",null,"← 上一篇",-1)),pe(W(c.value.prev.title),1)]),_:1,__:[2]},8,["to"])):fe("",!0),c.value.next?(I(),ze(z,{key:1,class:"next",to:`/blog/${w.categoryId}/${c.value.next.id}`},{default:De(()=>[k[3]||(k[3]=S("small",null,"下一篇 →",-1)),pe(W(c.value.next.title),1)]),_:1,__:[3]},8,["to"])):fe("",!0)])],512),G(l).length?(I(),$("aside",Ru,[ne(Vi,{toc:G(l),"active-id":u.value,onNavigate:h},null,8,["toc","active-id"])])):fe("",!0)])],64)):(I(),ze(fu,{key:1}))])}}}),Eu=Pe(Iu,[["__scopeId","data-v-a9c72c60"]]),Lu=["src","alt"],Ou={class:"caption"},Fu={class:"viewer-controls"},zu=ye({__name:"ImageViewer",props:{images:{}},emits:["close"],setup(e,{expose:t,emit:n}){const o=e,i=n;function r(){l.value!==void 0&&i("close",l.value),l.value=void 0}const s=he(),l=he(),a=be(()=>l.value===void 0?null:o.images[l.value]);async function p(u){l.value=u,await Ro(),s.value?.showModal()}function c(u){l.value=((l.value??0)+u+o.images.length)%o.images.length}return t({open:p}),(u,h)=>(I(),$("dialog",{ref_key:"modal",ref:s,"aria-label":"Image preview",onClose:r,onClick:h[3]||(h[3]=Bt(f=>s.value?.close(),["self"])),onKeydown:[h[4]||(h[4]=In(Bt(f=>c(-1),["prevent"]),["left"])),h[5]||(h[5]=In(Bt(f=>c(1),["prevent"]),["right"]))]},[a.value?(I(),$(de,{key:0},[S("img",{src:a.value.src,alt:a.value.alt},null,8,Lu),S("div",Ou,[S("span",null,W(a.value.alt),1),S("div",Fu,[u.images.length>1?(I(),$(de,{key:0},[S("button",{"aria-label":"Previous image",onClick:h[0]||(h[0]=f=>c(-1))},"←"),S("button",{"aria-label":"Next image",onClick:h[1]||(h[1]=f=>c(1))},"→")],64)):fe("",!0),S("button",{"aria-label":"Close preview",autofocus:"",onClick:h[2]||(h[2]=f=>s.value?.close())},"×")])])],64)):fe("",!0)],544))}}),ps=Pe(zu,[["__scopeId","data-v-7f9013d8"]]),Du={class:"page-shell"},Hu={class:"projects-grid"},$u={class:"project-info"},Bu={class:"metadata"},Vu={class:"section-number"},ju=["href"],Nu=["onClick","aria-label"],Ku=["src","alt"],Uu=ye({__name:"ProjectView",setup(e){const t=he(),n=[{id:2,title:"三模态Few-shot图像分割的交互式特征融合与匹配网络",description:"构建了新型交互式特征融合与匹配网络，并提出两个新模块，在VDT-2048-5i数据集上取得SOTA效果。",coverImage:"/images/project/3.png",time:"2023年11月 - 2024年8月",url:"https://github.com/BLUE-coconut/Fewshot-VDT"},{id:3,title:"Linker - 星星连连看",description:"基于图像特征匹配与自研算法绘制星座图，纪念宠物，负责前端web开发，基于 Vue 2 框架。",coverImage:"/images/project/2.png",time:"2024年6月 - 2025年7月"},{id:4,title:"Plantmon - 植物宝可梦",description:"获得Adventure-X黑客松赛道二等奖*1、三等奖*1，负责战斗模块的实现与部分前端开发。",coverImage:"/images/project/4.png",time:"2025年7月"}],o=n.map(({title:i,coverImage:r})=>({alt:i,src:r}));return(i,r)=>(I(),$("div",Du,[r[0]||(r[0]=S("header",{class:"page-heading"},[S("h1",{class:"page-title"},[pe("Selected "),S("em",null,"Projects")]),S("span",{class:"period"},"2023 — 2025")],-1)),S("div",Hu,[(I(),$(de,null,Mt(n,(s,l)=>S("article",{key:s.id,class:"project"},[S("div",$u,[S("div",Bu,[S("span",Vu,W(String(l+1).padStart(2,"0")),1),pe(" "+W(s.time),1)]),S("h2",null,W(s.title),1),S("p",null,W(s.description),1),s.url?(I(),$("a",{key:0,href:s.url,target:"_blank",rel:"noopener noreferrer"}," View code ↗ ",8,ju)):fe("",!0)]),S("button",{type:"button",onClick:a=>t.value?.open(l),"aria-label":"放大查看 "+s.title},[S("img",{src:s.coverImage,alt:s.title},null,8,Ku)],8,Nu)])),64))]),ne(ps,{ref_key:"viewer",ref:t,images:G(o)},null,8,["images"])]))}}),Gu=Pe(Uu,[["__scopeId","data-v-085930bf"]]),qu="/assets/2-CsK4cdrb.jpg",Wu=Object.freeze(Object.defineProperty({__proto__:null,default:qu},Symbol.toStringTag,{value:"Module"})),Xu="/assets/4-BJkfqce8.jpg",Qu=Object.freeze(Object.defineProperty({__proto__:null,default:Xu},Symbol.toStringTag,{value:"Module"})),Ju="/assets/6-VrSckUP4.jpg",Yu=Object.freeze(Object.defineProperty({__proto__:null,default:Ju},Symbol.toStringTag,{value:"Module"})),Zu="/assets/7-B2LtYpab.jpg",ep=Object.freeze(Object.defineProperty({__proto__:null,default:Zu},Symbol.toStringTag,{value:"Module"})),tp="/assets/9-fwgvS8H6.jpg",np=Object.freeze(Object.defineProperty({__proto__:null,default:tp},Symbol.toStringTag,{value:"Module"})),op={class:"page-shell album-page","aria-label":"Album"},ip={class:"page-heading"},rp={key:0,class:"controls"},sp={class:"count"},lp={class:"section-number"},ap=["aria-label"],cp={width:"16",height:"16",viewBox:"0 0 16 16",fill:"currentColor","aria-hidden":"true"},dp={key:0,d:"M3 1L15 8 3 15Z"},up={key:1,d:"M3 1H6V15H3ZM10 1H13V15H10Z"},pp=["aria-label","onFocus","onClick"],gp=["src","alt"],hp={key:0,class:"filmstrip"},fp=["aria-label","aria-current","onClick"],mp=["src"],bp={class:"album-status",role:"status"},vp=ye({__name:"AlbumView",setup(e){const t=he(),n=he(0),i=Object.keys(Object.assign({"/public/images/album/2.jpg":Wu,"/public/images/album/4.jpg":Qu,"/public/images/album/6.jpg":Yu,"/public/images/album/7.jpg":ep,"/public/images/album/9.jpg":np})).map(U=>U.split("/").pop()).sort((U,K)=>U.localeCompare(K,void 0,{numeric:!0})).map((U,K)=>({src:"/images/album/"+U,alt:"Travel photograph "+(K+1)})),r=he(),s=he(0),l=he(0),a=he(!1),p=he(document.hidden);let c,u=!1,h=[],f,w;function k(){const U=r.value;if(!U||!U.clientWidth)return;const K=Array.from(U.querySelectorAll(".photograph")),re=K[0],me=K[K.length-1];if(!re||!me)return;const ie=U.clientWidth;re.style.marginInlineStart=(ie-re.offsetWidth)/2+"px",me.style.marginInlineEnd=(ie-me.offsetWidth)/2+"px",h=K.map(X=>X.offsetLeft+(X.offsetWidth-ie)/2),U.scrollLeft=h[n.value]??0}function z(U=!1){s.value++,U&&l.value++,k()}function O(U){a.value=!0,t.value?.open(U)}function E(){u=!0,a.value=!0}function B(U){(U.deltaX||U.shiftKey)&&E()}function L(){const U=r.value;!u||!U||!h.length||(n.value=h.reduce((K,re,me)=>Math.abs(re-U.scrollLeft)<Math.abs(h[K]-U.scrollLeft)?me:K,0))}function ee(U,K){K.target.matches(":focus-visible")&&ge(U)}function ge(U,K=!0){const re=r.value;if(!re||!i[U])return;K&&(a.value=!0),u=!1;const me=Math.abs(U-n.value)===i.length-1&&i.length>2;n.value=U,re.scrollTo({left:h[U]??0,behavior:w?.matches||me?"auto":"smooth"})}function oe(U){i.length&&ge((n.value+U+i.length)%i.length)}function He(){a.value=!a.value}function je(){p.value=document.hidden}function Me(){w?.matches&&(a.value=!0)}function Ne(){window.clearTimeout(c),!(a.value||p.value||i.length<2||s.value<i.length)&&(c=window.setTimeout(()=>{ge((n.value+1)%i.length,!1),Ne()},5e3))}return vt([a,p,s],Ne),Lo(()=>{w=window.matchMedia("(prefers-reduced-motion: reduce)"),Me(),w.addEventListener("change",Me),document.addEventListener("visibilitychange",je),f=new ResizeObserver(k),r.value&&f.observe(r.value),k()}),Oo(()=>{window.clearTimeout(c),document.removeEventListener("visibilitychange",je),f?.disconnect(),w?.removeEventListener("change",Me)}),(U,K)=>(I(),$("section",op,[S("header",ip,[K[6]||(K[6]=S("h1",{class:"page-title"},[pe("Photo "),S("em",null,"Album")],-1)),G(i).length>1?(I(),$("div",rp,[S("span",sp,[S("span",lp,W(String(n.value+1).padStart(2,"0")),1),pe(" / "+W(String(G(i).length).padStart(2,"0")),1)]),S("button",{"aria-label":"Previous photograph",onClick:K[0]||(K[0]=re=>oe(-1))},"←"),S("button",{"aria-label":a.value?"Play slideshow":"Pause slideshow",onClick:He},[(I(),$("svg",cp,[a.value?(I(),$("path",dp)):(I(),$("path",up))]))],8,ap),S("button",{"aria-label":"Next photograph",onClick:K[1]||(K[1]=re=>oe(1))},"→")])):fe("",!0)]),S("div",{ref_key:"albumContainer",ref:r,class:"album-container",tabindex:"0",role:"region","aria-label":"Photo gallery",onTouchmovePassive:E,onWheelPassive:B,onScrollPassive:L,onKeydown:[K[4]||(K[4]=In(Bt(re=>oe(-1),["prevent"]),["left"])),K[5]||(K[5]=In(Bt(re=>oe(1),["prevent"]),["right"]))]},[(I(!0),$(de,null,Mt(G(i),(re,me)=>(I(),$("button",{key:re.src,class:Ct(["photograph",{selected:me===n.value}]),"aria-label":"Enlarge "+re.alt,onFocus:ie=>ee(me,ie),onClick:ie=>O(me)},[S("img",{src:re.src,alt:re.alt,decoding:"async",onLoad:K[2]||(K[2]=ie=>z()),onError:K[3]||(K[3]=ie=>z(!0))},null,40,gp)],42,pp))),128))],544),G(i).length?(I(),$("div",hp,[(I(!0),$(de,null,Mt(G(i),(re,me)=>(I(),$("button",{key:re.src,"aria-label":"Show "+re.alt,"aria-current":me===n.value?"true":void 0,onClick:ie=>ge(me)},[S("img",{src:re.src,alt:""},null,8,mp)],8,fp))),128))])):fe("",!0),ne(ps,{ref_key:"viewer",ref:t,images:G(i),onClose:ge},null,8,["images"]),S("p",bp,[s.value<G(i).length?(I(),$(de,{key:0},[pe("Loading photos ("+W(s.value)+"/"+W(G(i).length)+")",1)],64)):l.value?(I(),$(de,{key:1},[pe("Some photos could not be loaded.")],64)):G(i).length?fe("",!0):(I(),$(de,{key:2},[pe("No photos yet.")],64))])]))}}),xp=Pe(vp,[["__scopeId","data-v-229c74bf"]]),_p=Bc({history:fc("/"),routes:[{path:"/",name:"home",component:ad},{path:"/biography",name:"biography",component:pd},{path:"/blog",name:"blog",component:us},{path:"/blog/:categoryId",name:"blog-category",component:Fd,props:!0},{path:"/blog/:categoryId/:postId",name:"blog-post",component:Eu,props:!0},{path:"/project",name:"project",component:Gu},{path:"/album",name:"album",component:xp}],scrollBehavior(e,t,n){if(n)return n;if(e.hash)return{el:e.hash,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",top:24};if(e.path!==t.path)return{top:0}}}),No=Oa(Qc);No.use(Ha());No.use(_p);No.mount("#app");
