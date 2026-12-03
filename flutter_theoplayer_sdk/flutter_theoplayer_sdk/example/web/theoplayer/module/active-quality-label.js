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
 */var e="u">typeof globalThis?globalThis:"u">typeof self?self:void 0!==t?t:"u">typeof global?global:this,t=e.window,a=(e.document,e.location,e.navigator,e.setTimeout,e.clearTimeout,e.setInterval,e.clearInterval,e.Error,e.TypeError,e.SyntaxError,e.Object,e.Math);e.parseInt,e.parseFloat,e.isNaN,e.Uint8Array,e.Worker,e.WorkerGlobalScope,e.XMLHttpRequest,function(e){var t="function"==typeof e&&!!e.iterator;if(!t||!e.for||!e.dispose||!e.asyncDispose){var i=0,s=a.random().toString(36).slice(2),l=t?function(t){return e(t)}:function(e){return"Symbol$"+e+"$"+s+"$"+ ++i},r=t?e.for||e:function(e){return"Symbol$"+e};l.for=r,l.iterator=o("iterator"),l.asyncIterator=o("asyncIterator"),l.dispose=o("dispose"),l.asyncDispose=o("asyncDispose")}function o(a){return t&&e[a]||r("Symbol."+a)}}(e.Symbol);import{k as i,n as s,rf as l,t as r}from"./core.js";import{c as o,f as h,videojs as d}from"./ui.js";let n=d.getComponent("Component"),c=["addtrack","removetrack","change"];var u=class extends h(n){constructor(e,t){if(super(e,t),this.qualityLabel=void 0,this.e=void 0,this.startFadeOutID=void 0,this.removeLabelClassesID=void 0,this.t=()=>{let e=o(this.a.videoTracks);e!==this.e&&(this.e&&this.e.removeEventListener("activequalitychanged",this.i),this.e=e,e&&e.addEventListener("activequalitychanged",this.i),this.i())},this.i=()=>{let e=this.e&&this.e.activeQuality;if(!this.qualityLabel||!e)return;let t=e.label?e.label:e.height?`${e.height}p`:void 0;t&&(i(this.qualityLabel,t),this.addClass("theo-quality-label-show"),this.hideActiveQualityLabel())},this.hideActiveQualityLabel=()=>{this.resetTimeout(),this.startFadeOutID=this.setTimeout(this.fadeoutLabel,3750),this.removeLabelClassesID=this.setTimeout(this.hideLabel,4e3)},this.resetTimeout=()=>{this.startFadeOutID&&this.clearTimeout(this.startFadeOutID),this.removeLabelClassesID&&this.clearTimeout(this.removeLabelClassesID)},this.fadeoutLabel=()=>{this.addClass("theo-quality-label-fadeout")},this.hideLabel=()=>{this.removeClass("theo-quality-label-show"),this.removeClass("theo-quality-label-fadeout")},super.addClass("theo-quality-label"),!this.a.videoTracks)return;this.a.videoTracks.addEventListener(c,this.t),this.t()}createEl(){let e=super.createEl();return this.qualityLabel=d.createEl("div",{className:"theo-quality-label-text"}),e.appendChild(this.qualityLabel),l(this.qualityLabel),e}dispose(){this.e&&(this.e.removeEventListener("activequalitychanged",this.i),this.e=void 0),this.a.videoTracks.removeEventListener(c,this.t),super.dispose()}};d.registerComponent("activeQualityLabel",u),r(s.ACTIVE_QUALITY_LABEL);