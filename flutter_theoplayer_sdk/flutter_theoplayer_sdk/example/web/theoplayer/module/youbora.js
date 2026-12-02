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
 */var o="u">typeof globalThis?globalThis:"u">typeof self?self:void 0!==t?t:"u">typeof global?global:this,t=o.window,a=(o.document,o.location,o.navigator,o.setTimeout,o.clearTimeout,o.setInterval,o.clearInterval,o.Error),r=(o.TypeError,o.SyntaxError,o.Object,o.Math);o.parseInt,o.parseFloat,o.isNaN,o.Uint8Array,o.Worker,o.WorkerGlobalScope,o.XMLHttpRequest,function(o){var t="function"==typeof o&&!!o.iterator;if(!t||!o.for||!o.dispose||!o.asyncDispose){var a=0,e=r.random().toString(36).slice(2),i=t?function(t){return o(t)}:function(o){return"Symbol$"+o+"$"+e+"$"+ ++a},n=t?o.for||o:function(o){return"Symbol$"+o};i.for=n,i.iterator=s("iterator"),i.asyncIterator=s("asyncIterator"),i.dispose=s("dispose"),i.asyncDispose=s("asyncDispose")}function s(a){return t&&o[a]||n("Symbol."+a)}}(o.Symbol);import{Fa as e,Hl as i,ia as n,n as s,ra as l,t as u}from"./core.js";let y=["integration"];var c=class o extends n{constructor(...o){super(...o),this.ooo=void 0}async aQ(t,a){let r=o.oot(this.a$.analytics),e=o.oot(null==t?void 0:t.analytics);return r||e?this.ooa(i(i({},r),e)):this.ooo&&this.ooo.disable(),await super.aQ(t,a)}ooa(o){if(this.ooo)this.ooo.enable(),this.ooo.setOptions(o);else{let r=t.youbora;if(!r)throw new a("Youbora JavaScript library not loaded.");if(!r.adapters.TheoPlayer2)throw new a("TheoPlayer2 adapter not available on Youbora JavasScript library");let e=new r.Plugin(o);e.setAdapter(new r.adapters.TheoPlayer2(this.c3.J)),this.tB&&r.adapters.TheoPlayer2.NativeAdsAdapter&&e.setAdsAdapter(new r.adapters.TheoPlayer2.NativeAdsAdapter(this.c3.J)),this.ooo=e}}static oot(o){if(o){let t=o.filter(o=>"youbora"===o.integration);if(0===t.length)return;if(t.length>1)throw new a("Only one youbora analytics configuration expected");let r=t[0],{integration:i}=r;return e(r,y)}}w(){return this.ooo&&this.ooo.disable(),super.w()}};l(o=>new c(o),11),u(s.YOUBORA);