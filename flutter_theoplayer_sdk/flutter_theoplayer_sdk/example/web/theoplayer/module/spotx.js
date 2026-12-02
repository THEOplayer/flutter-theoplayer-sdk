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
 */var e="u">typeof globalThis?globalThis:"u">typeof self?self:void 0!==r?r:"u">typeof global?global:this,r=e.window,a=(e.document,e.location,e.navigator,e.setTimeout,e.clearTimeout,e.setInterval,e.clearInterval,e.Error),t=(e.TypeError,e.SyntaxError,e.Object,e.Math),s=(e.parseInt,e.parseFloat,e.isNaN);e.Uint8Array,e.Worker,e.WorkerGlobalScope,e.XMLHttpRequest,function(e){var r="function"==typeof e&&!!e.iterator;if(!r||!e.for||!e.dispose||!e.asyncDispose){var a=0,s=t.random().toString(36).slice(2),i=r?function(r){return e(r)}:function(e){return"Symbol$"+e+"$"+s+"$"+ ++a},o=r?e.for||e:function(e){return"Symbol$"+e};i.for=o,i.iterator=n("iterator"),i.asyncIterator=n("asyncIterator"),i.dispose=n("dispose"),i.asyncDispose=n("asyncDispose")}function n(a){return r&&e[a]||o("Symbol."+a)}}(e.Symbol);import{Es as i,Hl as o,Tu as n,Wi as u,Yi as d,Yl as m,n as l,t as c,vf as p}from"./core.js";import{l as y}from"./common.js";import{l as P}from"./ads-shared.js";import"./ads.js";let _="VPAID";var f=class e{constructor(){this.e2e=new P}get c(){return this.e2e.c}o_(e){return q(e)}A(r,a,t){return t.ads||(t.ads=u({})),t.ads.vpaidMode=t.ads.vpaidMode||e.e2r(),this.e2e.A(r,a,t)}ee(r,t,s,i){var o=r;if(!q(o))throw new a(`Unknown ad integration: ${o.integration}`);let n=e.e2a(r,s.ip);this.e2e.ee(n,t,s,i)}oo(e){let r=i(e);if(!s(r.id))return r.queryParameters||(r.queryParameters={}),r.custom&&(r.queryParameters.custom?n('"custom" parameter is redefined in queryParameters! Please use "queryParameters.custom" only!'):(r.queryParameters.custom=r.custom,delete r.custom)),r.app&&(r.queryParameters.app?n('"app" parameter is redefined in queryParameters! Please use "queryParameters.app" only!'):(r.queryParameters.app=r.app,delete r.app)),r.device&&(r.queryParameters.device?n('"device" parameter is redefined in queryParameters! Please use "queryParameters.device" only!'):(r.queryParameters.device=r.device,delete r.device)),r.user&&(r.queryParameters.user?n('"user" parameter is redefined in queryParameters! Please use "queryParameters.user" only!'):(r.queryParameters.user=r.user,delete r.user)),r.ipAddress&&(r.queryParameters.ip_addr?n('"ipAddress" parameter is redefined in queryParameters! Please use "queryParameters.ip_addr" or "ipAddress" only!'):(r.queryParameters.ip_addr=r.ipAddress,delete r.ipAddress)),r.maximumAdDuration&&(r.queryParameters.VMaxd?n('"maximumAdDuration" parameter is redefined in queryParameters! Please use "queryParameters.VMaxd" or "maximumAdDuration" only!'):(r.queryParameters.VMaxd=r.maximumAdDuration,delete r.maximumAdDuration)),r}static e2a(a,t){return{integration:"spotx",sources:{src:e.e2t(a,r.location.href,t.offsetWidth,t.offsetHeight,p.ig)}}}static e2t(r,a,s,i,n){if(r.sources)return r.sources;let u=i,d=s;n&&0===d&&(d=320,u=180);let m={custom_skin:1,player_width:d,player_height:u};r.cacheBuster&&(m.cb=t.random()),e.e2s(a)&&(m.content_page_url=a);let l=o(o({},m),r.queryParameters);return l[_]||l.VPI||(l[_]="js"),`https://search.spotxchange.com/vast/2.0/${r.id}?${e.e2i(l)}`}static e2s(e){return m(e,"http://")||m(e,"https://")}static e2i(e){return y(e)}static e2r(){return p.Pf?"enabled":"insecure"}};function q(e){return"spotx"===e.integration}d.rm.ol(new f),c(l.SPOTX);