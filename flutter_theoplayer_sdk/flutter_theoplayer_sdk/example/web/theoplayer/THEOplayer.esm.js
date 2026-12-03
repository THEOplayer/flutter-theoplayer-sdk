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
 */var o="u">typeof globalThis?globalThis:"u">typeof self?self:void 0!==e?e:"u">typeof global?global:this,e=o.window,r=(o.document,o.location,o.navigator,o.setTimeout,o.clearTimeout,o.setInterval,o.clearInterval,o.Error,o.TypeError,o.SyntaxError,o.Object,o.Math);o.parseInt,o.parseFloat,o.isNaN,o.Uint8Array,o.Worker,o.WorkerGlobalScope,o.XMLHttpRequest,function(o){var e="function"==typeof o&&!!o.iterator;if(!e||!o.for||!o.dispose||!o.asyncDispose){var t=0,s=r.random().toString(36).slice(2),a=e?function(e){return o(e)}:function(o){return"Symbol$"+o+"$"+s+"$"+ ++t},i=e?o.for||o:function(o){return"Symbol$"+o};a.for=i,a.iterator=m("iterator"),a.asyncIterator=m("asyncIterator"),a.dispose=m("dispose"),a.asyncDispose=m("asyncDispose")}function m(r){return e&&o[r]||i("Symbol."+r)}}(o.Symbol);import{ChromelessPlayer as t,ErrorCategory as s,ErrorCode as a,features as i,players as m,registerContentProtectionIntegration as l,utils as u,version as n}from"./module/core.js";import{Player as p,videojs as d}from"./module/ui.js";import"./module/related-content.js";import"./module/social-sharing.js";import"./module/up-next.js";import"./module/context-menu.js";import"./module/text-track-style-ui.js";import"./module/active-quality-label.js";import"./module/upcoming-ad-notification.js";import"./module/hls.js";import"./module/dash.js";import"./module/hesp.js";import"./module/millicast.js";import"./module/lcevc-hls.js";import"./module/lcevc-dash.js";import"./module/hbbtv.js";import{cast as c}from"./module/chromecast.js";import"./module/ads.js";import"./module/theoads.js";import"./module/airplay.js";import"./module/spotx.js";import"./module/vr.js";import{cache as j}from"./module/cache.js";import"./module/youbora.js";import"./module/mediamelon.js";import"./module/moat.js";import"./module/google-dai.js";import"./module/streamone.js";import"./module/freewheel.js";import"./module/agama.js";import"./module/uplynk.js";import"./module/mediatailor.js";export{t as ChromelessPlayer,s as ErrorCategory,a as ErrorCode,p as Player,j as cache,c as cast,i as features,m as players,l as registerContentProtectionIntegration,u as utils,n as version,d as videojs};