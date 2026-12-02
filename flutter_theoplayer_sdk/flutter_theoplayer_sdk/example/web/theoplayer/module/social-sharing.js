/*!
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
 */var t="u">typeof globalThis?globalThis:"u">typeof self?self:void 0!==e?e:"u">typeof global?global:this,e=t.window,i=t.document,s=(t.location,t.navigator,t.setTimeout,t.clearTimeout,t.setInterval,t.clearInterval,t.Error,t.TypeError,t.SyntaxError,t.Object,t.Math);t.parseInt,t.parseFloat,t.isNaN,t.Uint8Array,t.Worker,t.WorkerGlobalScope,t.XMLHttpRequest,function(t){var e="function"==typeof t&&!!t.iterator;if(!e||!t.for||!t.dispose||!t.asyncDispose){var i=0,a=s.random().toString(36).slice(2),n=e?function(e){return t(e)}:function(t){return"Symbol$"+t+"$"+a+"$"+ ++i},o=e?t.for||t:function(t){return"Symbol$"+t};n.for=o,n.iterator=r("iterator"),n.asyncIterator=r("asyncIterator"),n.dispose=r("dispose"),n.asyncDispose=r("asyncDispose")}function r(i){return e&&t[i]||o("Symbol."+i)}}(t.Symbol);import{Su as a,Wl as n,k as o,n as r,t as l,tf as h}from"./core.js";import{$ as c}from"./common.js";import{d as _,p as d,t as u,videojs as p}from"./ui.js";let m=p.getComponent("Button");var g=class extends m{constructor(t,e,i){super(t,i),this.epi=void 0,this.tt5=void 0,this.e0A=void 0,this.epi=t.el(),this.tt5=e,this.player().topControlBar.addChild(this),this.hide(),this.controlText("Share Video"),this.e0A=new _(this,this.controlText()),this.on(t,"languagechange",this.e0j)}buildCSSClass(){return`vjs-icon-share theo-social-button ${super.buildCSSClass()}`}handleClick(){this.tt5.showing?this.tt5.hide():this.tt5.show()}e0j(){this.e0A.e0M=this.controlText()}dispose(){this.player().topControlBar.removeChild(this),super.dispose()}};let C="<URL>";var v=class{constructor(t,e,s,a){this.tT=t,this.e0W=e,this.eti=s,this.oL=a,this.uA=void 0,this.e08=void 0,this.eZZ=void 0,this.tt3=void 0,this.tt6=void 0,this.BA=void 0;let n=i.createElement("div");n.className="theo-overlay-panel",this.uA=new u(this.tT,this.e0W.J),this.uA.controlText("Close Share"),this.e08=i.createElement("div"),this.e08.className="theo-social-container",this.eZZ=i.createElement("div"),this.eZZ.className="theo-social",this.tt3=i.createElement("div"),this.tt3.className="theo-social-icon-container",this.tt6=i.createElement("div"),this.tt6.className="theo-social-text-container",this.eti.appendChild(this.eZZ),this.eZZ.appendChild(n),this.e08.appendChild(this.tt3),this.e08.appendChild(this.tt6),n.appendChild(this.uA.el()),n.appendChild(this.e08),this.BA=new c(this.eZZ,this.oL)}get ip(){return this.eZZ}tt4(t){for(let e of(this.e0Y(),t))this.tt7(e)}e0K(){this.uA.focus()}tt7(t){var e;let s=(e=this.e0W.vb,t.src?n(t.src,C)?t.src.replace(C,e):t.src:e),a=function(t){if(t)return t.icon?"iconurl":t.text?"text":"texturl"}(t),r=function(t,e,s){switch(e){case"iconurl":var a,n,r,l,h;let c,_;return a=t,n=s,(c=i.createElement("a")).className="theo-social-iconurl",c.title=null!=(r=a.label)?r:"",c.target="uO",c.href=n,(_=i.createElement("img")).src=null!=(l=a.icon)?l:"",_.alt=null!=(h=a.label)?h:"",_.width=25,_.height=25,c.appendChild(_),c;case"text":var d,u=t;let p=i.createElement("div");if(p.className="theo-social-text",u.label){let t=i.createElement("h5");t.className="theo-primary-background theo-social-label",o(t,u.label),p.appendChild(t)}let m=i.createElement("p");return m.className="theo-social-content-container theo-tertiary-background",m.tabIndex=0,o(m,null!=(d=u.text)?d:""),p.appendChild(m),p;case"texturl":var g=t,C=s;let v=i.createElement("div");if(v.className="theo-social-texturl",g.label){let t=i.createElement("h5");t.className="theo-primary-background theo-social-label",o(t,g.label),v.appendChild(t)}let f=i.createElement("div");f.className="theo-social-content-container theo-tertiary-background";let b=i.createElement("a");return b.target="uO",b.href=C,o(b,C),f.appendChild(b),v.appendChild(f),v}}(t,a,s);r&&("iconurl"===a?this.tt3.appendChild(r):this.tt6.appendChild(r))}e0Y(){this.tt3.innerHTML="",this.tt6.innerHTML=""}w(){h(this.eZZ),this.BA.w()}};let f="theo-social-available",b="theo-social-showing";var y=class{constructor(t,e){var i;this.e03=void 0,this.D=void 0,this.tt9=void 0,this.e08=void 0,this.e04=!1,this.BR=[],this.xR=void 0,this.e05=!1,this.D=(i=this,{get showing(){return i.e0N},get items(){return i.BH},set items(t){i.BH=t},get url(){return i.vb},set url(t){i.vb=t},show(){i.tQ()},hide(){i.iP()}}),this.tt9=t,this.e08=new v(this.tt9,this,t.contentEl(),e),this.e03=new g(t,this.D,{})}get J(){return this.D}get e0N(){return this.e04}get BH(){return this.BR}set BH(t){this.BR=t,this.e08.tt4(t),t.length?(this.e1e(f),this.e03.show()):(this.e1t(f),this.e03.hide())}get vb(){return this.xR||a()}set vb(t){this.xR=t}tQ(){this.e04=!0,this.e1e(b),this.e08.e0K(),this.tt9.paused()?this.e05=!0:this.tt9.pause()}iP(){this.e04=!1,this.e1t(b),this.e03.focus(),this.e05||this.tt9.play(),this.e05=!1}e1e(t){this.tt9.el().classList.add(t)}e1t(t){this.tt9.el().classList.remove(t)}w(){this.e03.dispose(),this.e08.w()}};d(function(t){return class extends t{constructor(t,e,i){super(t,e,i),this.tet=void 0,this.tet=new y(this.xs,this.i1)}w(){return this.tet.w(),super.w()}}}),l(r.SOCIAL_SHARING);