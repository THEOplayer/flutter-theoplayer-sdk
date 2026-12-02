let e;/*!
 THEOplayer

 Usage of this software is limited by the THEOplayer License.

 It is prohibited to reverse engineer, decompile, translate,
 disassemble, decipher, decrypt, or otherwise attempt to
 discover the source code of this software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
 OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
 HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
 WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
 OTHER DEALINGS IN THE SOFTWARE.

 For more information, visit https://www.theoplayer.com or contact
 contact @ theoplayer . com

 This product makes use of Open Source Software: video.js
 (Apache 2.0 - Copyright Brightcove, Inc.), long.js (Apache 2.0),
 nodejs-langs (MIT - Copyright Andrew Lawson), promise-polyfill
 (MIT - Copyright (c) 2014 Taylor Hakes & Forbes Lindesay),
 shaka-player (Apache 2.0 - Copyright 2016 Google LLC)
 The code of these projects has been heavily modified during
 integration.
 More information on the licenses can be found here: Apache 2.0
 (http://www.apache.org/licenses/LICENSE-2.0), MIT
 (https://opensource.org/licenses/MIT)


 THEOplayer is based on patented technology developed by
 THEO Technologies (https://www.theoplayer.com).

 Version: 11.17.0
 Created: 2026-12-02T09:09:45.326Z
 */var t="u">typeof globalThis?globalThis:"u">typeof self?self:void 0!==s?s:"u">typeof global?global:this,s=t.window,i=t.document,n=(t.location,t.navigator,t.setTimeout,t.clearTimeout,t.setInterval,t.clearInterval,t.Error,t.TypeError,t.SyntaxError,t.Object,t.Math);t.parseInt,t.parseFloat,t.isNaN,t.Uint8Array,t.Worker,t.WorkerGlobalScope,t.XMLHttpRequest,function(e){var t="function"==typeof e&&!!e.iterator;if(!t||!e.for||!e.dispose||!e.asyncDispose){var s=0,i=n.random().toString(36).slice(2),a=t?function(t){return e(t)}:function(e){return"Symbol$"+e+"$"+i+"$"+ ++s},r=t?e.for||e:function(e){return"Symbol$"+e};a.for=r,a.iterator=o("iterator"),a.asyncIterator=o("asyncIterator"),a.dispose=o("dispose"),a.asyncDispose=o("asyncDispose")}function o(s){return t&&e[s]||r("Symbol."+s)}}(t.Symbol);import{Ln as a,Rl as r,Ul as o,ef as h,gf as l,hr as d,js as _,k as c,n as u,qd as g,t as p,tf as v,zl as m}from"./core.js";import{$ as C}from"./common.js";import{d as y,p as w,t as f,videojs as E}from"./ui.js";let b=E.getComponent("Button");var M=class extends b{constructor(e,t,s){super(e,s),this.epi=void 0,this.e0D=void 0,this.e0A=void 0,this.epi=e.el(),this.e0D=t,this.player().topControlBar.addChild(this),this.hide(),this.controlText(this.localize("Related content")),this.e0A=new y(this,this.controlText()),this.on(e,"languagechange",this.e0j)}buildCSSClass(){return`vjs-icon-view-grid theo-related-button ${super.buildCSSClass()}`}handleClick(){this.e0D.e0N?this.e0D.iP():this.e0D.tQ()}e0j(){this.e0A.e0M=this.controlText()}dispose(){this.player().topControlBar.removeChild(this),super.dispose()}};let P=((e=i.createElement("div")).className="theo-related-grid-tile",e.innerHTML='<a class="theo-related-grid-tile-content"><div class="theo-related-grid-tile-image"></div><span class="theo-related-grid-tile-title theo-primary-border theo-tertiary-background"></span><span class="theo-related-grid-tile-duration"></span></a>',e),D=[15,12,9,8,6,4,3,2,1];var L=class{constructor(e,t,s,n,a){this.e0B=e,this.e0$=t,this.e0W=s,this.eti=n,this.e0q=12,this.uA=void 0,this.e0G=void 0,this.eZZ=void 0,this.e0H=void 0,this.e0O=void 0,this.e0F=e=>{this.e0G.style.width=`${e.width}px`},this.eZZ=i.createElement("div"),this.uA=new f(this.e0$,{hide:()=>{this.e0W.iP()}}),this.e0G=this.e0U(),this.e0O=new j(a),this.e0O.q("dimensionchange",this.e0F),this.e0H=new C(this.e0G,this.e0O),this.e0X(12)}get e0J(){return`theo-${this.e0q}-item-grid`}e0K(){this.uA.focus()}e0Q(e){this.e0Y();if(e.length){for(let t of D)if(e.length>=t){e.length=t;break}}for(let t of(this.e0X(e.length),e)){let e=function(e,t,s){let i=P.cloneNode(!0),n=i.querySelector(".theo-related-grid-tile-content");_(s,["source"])?(n.style.cursor="pointer",n.addEventListener("click",()=>{e.source=s.source,t.iP()})):l(s.link)&&n.setAttribute("href",s.link);let a=i.querySelector(".theo-related-grid-tile-image");a.style.backgroundImage=`url("${o(s.image)}")`,a.removeAttribute("id");let r=i.querySelector(".theo-related-grid-tile-title");s.title?(c(r,s.title),r.removeAttribute("id")):v(r);let h=i.querySelector(".theo-related-grid-tile-duration");return s.duration?(c(h,s.duration),h.removeAttribute("id")):v(h),i}(this.e0B.J,this.e0W,t);this.e0G.appendChild(e)}}e0Y(){this.e0G.innerHTML=""}e0U(){let e=i.createElement("div");e.className="theo-overlay-panel";let t=i.createElement("div");return t.className="theo-related-grid",this.eZZ.className="theo-related",this.uA.controlText("Close Related Content"),this.eti.appendChild(this.eZZ),this.eZZ.appendChild(e),e.appendChild(this.uA.el()),e.appendChild(t),t}e0X(e){h(this.e0G,this.e0J),this.e0q=e,g(this.e0G,this.e0J)}w(){v(this.eZZ),this.e0H.w(),this.e0O.w(),this.uA.dispose(),this.e0B=void 0}},j=class extends m{constructor(e){super(),this.e0Z=e,this.e00=void 0,this.e01=e=>{let t=e.width;e.width/16*9>e.height&&(t=e.height/9*16),this.e00=t,this.er(new a(this.r$,e.height))},this.e0Z.q("dimensionchange",this.e01)}get r$(){return this.e00||0}get rY(){return this.e0Z.rY}J7(){this.e0Z.J7()}w(){this.ep(),this.e0Z.ey("dimensionchange",this.e01)}},S=class extends r{constructor(){super("show")}},k=class extends r{constructor(){super("hide")}},R=class extends r{constructor(){super("relatedchange")}},x=class extends m{constructor(...e){super(...e),this.e02=[]}get e06(){return this.e02}set e06(e){this.e02=e.filter(e=>e&&(l(e.link)||_(e,["source"]))),e.length>this.e02.length&&console.warn("One or more of the configured related content sources are invalid. Check if they have a source or a link."),this.er(new R)}w(){this.ep(),this.e02=[]}};let T="theo-related-available",N="theo-related-showing",B=["relatedchange","show","hide"];var $=class extends m{constructor(e,t,s,i){super(),this.e09=void 0,this.e03=void 0,this.D=void 0,this.e0$=void 0,this.e08=void 0,this.e04=!1,this.e05=!1,this.e07=e=>{let t=this.e06;this.e08.e0Q(t),t.length?(this.e1e(T),this.e03.show()):(this.e1t(T),this.e03.hide()),this.er(e)},this.e09=t,this.e09.q("relatedchange",this.e07),this.e0$=s,this.e08=new L(e,this.e0$,this,s.contentEl(),i),this.e03=new M(s,this,{})}get J(){var e;let t,s;return this.D||(this.D=(e=this,(t=new d(B,!0,s={get sources(){return e.e06},set sources(t){e.e06=t},get showing(){return e.e0N},show(){e.tQ()},hide(){e.iP()},addEventListener(e,s){t.q(e,s)},removeEventListener(e,s){t.ey(e,s)}})).y(e),s)),this.D}get e06(){return this.e09.e06}set e06(e){this.e09.e06=e}get e0N(){return this.e04}tQ(){let e=this.e04;this.e04=!0,this.e1e(N),this.e08.e0K(),this.e0$.paused()?this.e05=!0:this.e0$.pause(),e!==this.e04&&this.er(new S)}iP(){let e=this.e04;this.e04=!1,this.e1t(N),this.e03.focus(),this.e05||this.e0$.play(),this.e05=!1,e!==this.e04&&this.er(new k)}e1e(e){this.e0$.el().classList.add(e)}e1t(e){this.e0$.el().classList.remove(e)}w(){this.ep(),this.e08.w()}};w(function(e){return class extends e{constructor(e,t,s){super(e,t,s),this.e1s=void 0,this.e1i=void 0,this.e1s=new x,this.e1i=new $(this,this.e1s,this.xs,this.i1)}w(){this.e1i.w(),this.e1s.w(),super.w()}}}),p(u.RELATED_CONTENT);