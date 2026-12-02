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
 */var e="u">typeof globalThis?globalThis:"u">typeof self?self:void 0!==t?t:"u">typeof global?global:this,t=e.window,r=(e.document,e.location,e.navigator,e.setTimeout,e.clearTimeout,e.setInterval,e.clearInterval,e.Error,e.TypeError,e.SyntaxError,e.Object,e.Math);e.parseInt,e.parseFloat,e.isNaN,e.Uint8Array,e.Worker,e.WorkerGlobalScope,e.XMLHttpRequest,function(e){var t="function"==typeof e&&!!e.iterator;if(!t||!e.for||!e.dispose||!e.asyncDispose){var o=0,a=r.random().toString(36).slice(2),i=t?function(t){return e(t)}:function(e){return"Symbol$"+e+"$"+a+"$"+ ++o},n=t?e.for||e:function(e){return"Symbol$"+e};i.for=n,i.iterator=s("iterator"),i.asyncIterator=s("asyncIterator"),i.dispose=s("dispose"),i.asyncDispose=s("asyncDispose")}function s(r){return t&&e[r]||n("Symbol."+r)}}(e.Symbol);import{Sn as o,n as a,t as i,vc as n}from"./core.js";import{s as s,t as d}from"./streaming.js";import{n as c,r as l,t as _}from"./dash.js";var u=class extends c{constructor(e,t,r,o,a,i){let n=new d(a),c=new s(n);super(e,t,r,o,c.$1(i)),this.$A=void 0,this.eJe=void 0,this.eJt=e=>{e.lW.q("bF",this.eJr)},this.eJo=e=>{e.lW.ey("bF",this.eJr)},this.eJr=e=>{var t;let r=null==(t=this.eJe.eJa)?void 0:t.eJi,o=e.bj.rB;null==r||r.setCurrentLevel(o)},this.$A=c,this.eJe=n,this.tN.q("l9",this.eJt),this.tN.q("Fi",this.eJo)}ex(){}async w(){for(let e of this.tN.m1)e.ey("bF",this.eJr);this.m0.ey("l9",this.eJt),this.m0.ey("Fi",this.eJo),await super.w(),await this.GO.de(),await this.$A.Zp(this.GO)}};o(new class extends l{constructor(...e){super(...e),this.Zy=1}j_(e,t,r,o,a,i,n){let s=t;return _.N$()&&(s=new _(s)),new u(r,o,a,i,s,"video")}async Zw(e){if(!e.lcevc||!await super.Zw(e))return!1;if(void 0===t.LCEVCdec)throw new n(1e3,"LCEVC SDK is not loaded.");return!0}A_(){return!1}}),i(a.LCEVC);