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
 */var e="u">typeof globalThis?globalThis:"u">typeof self?self:void 0!==t?t:"u">typeof global?global:this,t=e.window,i=(e.document,e.location,e.navigator,e.setTimeout,e.clearTimeout,e.setInterval,e.clearInterval,e.Error,e.TypeError,e.SyntaxError,e.Object,e.Math);e.parseInt,e.parseFloat,e.isNaN,e.Uint8Array,e.Worker,e.WorkerGlobalScope,e.XMLHttpRequest,function(e){var t="function"==typeof e&&!!e.iterator;if(!t||!e.for||!e.dispose||!e.asyncDispose){var r=0,a=i.random().toString(36).slice(2),o=t?function(t){return e(t)}:function(e){return"Symbol$"+e+"$"+a+"$"+ ++r},s=t?e.for||e:function(e){return"Symbol$"+e};o.for=s,o.iterator=n("iterator"),o.asyncIterator=n("asyncIterator"),o.dispose=n("dispose"),o.asyncDispose=n("asyncDispose")}function n(i){return t&&e[i]||s("Symbol."+i)}}(e.Symbol);import{k as r,n as a,t as o}from"./core.js";import{f as s,l as n,videojs as d}from"./ui.js";let h="theo-upcoming-ad-notification",l=["adbreakbegin","adbreakend","adadded","adloaded","adbegin","adend"];var c=class extends s(n){constructor(e,t){if(super(e,t),this.currentAdBreak=void 0,this.currentAdBreakValid=!1,this.tde=0/0,this.handleTimeUpdate=()=>{this.tdt()},this.handleAdEvent=()=>{this.tdi(),this.tdt()},!this.a.ads)return;this.hide(),this.a.addEventListener("timeupdate",this.handleTimeUpdate),this.a.ads.addEventListener(l,this.handleAdEvent)}createEl(){let e=d.createEl("div",{className:h});return this.notificationText=d.createEl("div",{className:`${h}text`}),e.appendChild(this.notificationText),e}tdi(){let e;if(!this.a.ads)return;let t=this.a.ads.scheduledAdBreaks,i=1/0;for(let r=0;r<t.length;r++){let a=t[r],o=a.timeOffset;-1!==o&&o<i&&(i=o,e=a)}this.currentAdBreak=e,this.currentAdBreakValid=void 0!==e&&void 0!==e.ads&&e.ads.some(e=>"linear"===e.type)}tdt(){if(!this.a.ads||this.a.ads.playing||!this.currentAdBreak||!this.currentAdBreakValid||0===this.currentAdBreak.timeOffset)return void this.tdr();let e=this.a.currentTime;if(this.currentAdBreak.timeOffset>e+10)return void this.tdr();let t=i.ceil(this.currentAdBreak.timeOffset-e);t<0?this.tdr():this.tda(t)}tda(e){this.tde!==e&&(r(this.notificationText,`Your video will be temporarily interrupted in 0:${e<10?`0${e}`:e}`),this.tde=e,this.show())}tdr(){this.tde=0/0,this.hide()}dispose(){var e;this.a.removeEventListener("timeupdate",this.handleTimeUpdate),null==(e=this.a.ads)||e.removeEventListener(l,this.handleAdEvent),this.currentAdBreak=void 0,super.dispose()}};d.registerComponent("upcomingAdNotificationText",c),o(a.UPCOMING_AD_NOTIFICATION);