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
 */var o="u">typeof globalThis?globalThis:"u">typeof self?self:void 0!==r?r:"u">typeof global?global:this,r=o.window,e=(o.document,o.location,o.navigator,o.setTimeout,o.clearTimeout,o.setInterval,o.clearInterval,o.Error,o.TypeError,o.SyntaxError,o.Object,o.Math);o.parseInt,o.parseFloat,o.isNaN,o.Uint8Array,o.Worker,o.WorkerGlobalScope,o.XMLHttpRequest,function(o){var r="function"==typeof o&&!!o.iterator;if(!r||!o.for||!o.dispose||!o.asyncDispose){var s=0,t=e.random().toString(36).slice(2),a=r?function(r){return o(r)}:function(o){return"Symbol$"+o+"$"+t+"$"+ ++s},i=r?o.for||o:function(o){return"Symbol$"+o};a.for=i,a.iterator=l("iterator"),a.asyncIterator=l("asyncIterator"),a.dispose=l("dispose"),a.asyncDispose=l("asyncDispose")}function l(e){return r&&o[e]||i("Symbol."+e)}}(o.Symbol);import{ChromelessPlayer as s,ErrorCategory as t,ErrorCode as a,features as i,players as l,registerContentProtectionIntegration as m,utils as n,version as u}from"./module/core.js";import"./module/hls.js";import"./module/dash.js";import"./module/hesp.js";import"./module/millicast.js";import"./module/lcevc-hls.js";import"./module/lcevc-dash.js";import"./module/hbbtv.js";import{cast as p}from"./module/chromecast.js";import"./module/ads.js";import"./module/theoads.js";import"./module/airplay.js";import"./module/spotx.js";import"./module/vr.js";import{cache as d}from"./module/cache.js";import"./module/youbora.js";import"./module/mediamelon.js";import"./module/moat.js";import"./module/google-dai.js";import"./module/streamone.js";import"./module/freewheel.js";import"./module/agama.js";import"./module/uplynk.js";import"./module/mediatailor.js";export{s as ChromelessPlayer,s as Player,t as ErrorCategory,a as ErrorCode,d as cache,p as cast,i as features,l as players,m as registerContentProtectionIntegration,n as utils,u as version};