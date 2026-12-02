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
 */var t="u">typeof globalThis?globalThis:"u">typeof self?self:void 0!==e?e:"u">typeof global?global:this,e=t.window,i=t.document,a=(t.location,t.navigator,t.setTimeout,t.clearTimeout,t.setInterval,t.clearInterval,t.Error),s=(t.TypeError,t.SyntaxError,t.Object,t.Math);t.parseInt,t.parseFloat,t.isNaN,t.Uint8Array,t.Worker,t.WorkerGlobalScope,t.XMLHttpRequest,function(t){var e="function"==typeof t&&!!t.iterator;if(!e||!t.for||!t.dispose||!t.asyncDispose){var i=0,a=s.random().toString(36).slice(2),n=e?function(e){return t(e)}:function(t){return"Symbol$"+t+"$"+a+"$"+ ++i},o=e?t.for||t:function(t){return"Symbol$"+t};n.for=o,n.iterator=r("iterator"),n.asyncIterator=r("asyncIterator"),n.dispose=r("dispose"),n.asyncDispose=r("asyncDispose")}function r(i){return e&&t[i]||o("Symbol."+i)}}(t.Symbol);import{ia as n,n as o,ra as r,t as d,tf as _,wd as h}from"./core.js";import{u as m}from"./ads-shared.js";let p=String.fromCharCode(95);var v=class t extends n{constructor(...t){super(...t),this.ttC=new l,this.ttN=void 0,this.ttO=void 0,this.ttU=void 0,this.eE=void 0,this.ttQ=()=>{this.ttV(this.ttU,{partnerCode:this.ttN.partnerCode,viewMode:google.ima.ViewMode.NORMAL},this.eE)},this._q=t=>{this.ttU=t.oz,this.eE=t.eM,this.tt$(),this.ttU.addEventListener(google.ima.AdEvent.Type.COMPLETE,this.ttF),this.ttU.addEventListener(google.ima.AdEvent.Type.CONTENT_RESUME_REQUESTED,this.tt$),this.ttU.addEventListener(google.ima.AdEvent.Type.CONTENT_PAUSE_REQUESTED,this.ttQ)},this.ttF=t=>{var e;let i=null==(e=t.getAd())?void 0:e.getAdPodInfo();i&&i.getAdPosition()<i.getTotalAds()&&(this.tt$(),this.ttQ())},this.tt$=()=>{this.ttO&&(this.ttO.ttj(),this.ttO=void 0),this.ttC.ttx()}}async aQ(e,i){var a,s,n;this.tt$(),null==(a=this.ttU)||a.removeEventListener(google.ima.AdEvent.Type.COMPLETE,this.ttF),null==(s=this.ttU)||s.removeEventListener(google.ima.AdEvent.Type.CONTENT_RESUME_REQUESTED,this.tt$),null==(n=this.ttU)||n.removeEventListener(google.ima.AdEvent.Type.CONTENT_PAUSE_REQUESTED,this.ttQ),this.ttU=void 0,this.eE=void 0,await super.aQ(e,i);let o=e&&e.analytics;this.ttN=t.ttq(o),this.tB&&this.ttN&&m()&&this.ttG()}w(){var t,e,i;return this.tt$(),null==(t=this.ttU)||t.removeEventListener(google.ima.AdEvent.Type.COMPLETE,this.ttF),null==(e=this.ttU)||e.removeEventListener(google.ima.AdEvent.Type.CONTENT_RESUME_REQUESTED,this.tt$),null==(i=this.ttU)||i.removeEventListener(google.ima.AdEvent.Type.CONTENT_PAUSE_REQUESTED,this.ttQ),this.ttU=void 0,this.eE=void 0,this.tB&&this.tB.ey("_z",this._q),super.w()}ttG(){this.tB&&this.tB.q("_z",this._q)}ttV(t,e,i){let a=`${p}moatApi${s.floor(1e8*s.random())}`;this.ttO=new g(a,t,e,i),this.ttO.ttK(),this.ttC.ttW(this.ttO,this.ttN.partnerCode)}static ttq(t){if(t){let e=t.filter(t=>"moat"===t.integration);if(0!==e.length){if(e.length>1)throw new a("Only one Moat analytics configuration expected");return e[0]}}}},g=class t{constructor(e,i,a,s){this.D=void 0,this.pn=void 0,this.oW=void 0,this.ttz=void 0,this.eE=void 0,this.ttH=void 0,this.ttX=void 0,this.Q1=void 0,this.ttJ=e=>{this.ttY({type:t.ttZ(e.type)})},this.pn=e,this.oW=i,this.ttz=a,this.eE=s,this.ttH=[],this.Q1=[]}get J(){var t;return this.D||(this.D=(t=this,{get adsManager(){return t.adsManager},get ids(){return t.ids},get adContainer(){return t.adContainer},get imaSDK(){return t.imaSDK},get sendEvent(){return t.sendEvent},set sendEvent(e){t.sendEvent=e}})),this.D}get id(){return this.pn}get adsManager(){return this.oW}get ids(){return this.ttz}get adContainer(){return this.eE}get sendEvent(){return this.ttX}set sendEvent(t){for(let t of this.ttH)this.oW.removeEventListener(t.type,t.listener);this.ttH=[],this.ttX=t,this.tt0()}get imaSDK(){return!0}ttK(){for(let t in google.ima.AdEvent.Type){let e=google.ima.AdEvent.Type[t];this.oW.addEventListener(e,this.ttJ),this.ttH.push({type:e,listener:this.ttJ})}}ttj(){for(let t in h(this.ttH),google.ima.AdEvent.Type){let e=google.ima.AdEvent.Type[t];this.oW.removeEventListener(e,this.ttJ)}}ttY(t){this.Q1.push({type:t.type,adVolume:this.adsManager.getVolume()})}tt0(){var t;null==(t=this.ttX)||t.call(this,this.Q1),this.Q1=[]}static ttZ(e){return t.tt1[e]||e}};g.tt1={loaded:"AdLoaded",impression:"AdImpression",start:"AdVideoStart",firstQuartile:"AdVideoFirstQuartile",midpoint:"AdVideoMidpoint",thirdQuartile:"AdVideoThirdQuartile",complete:"AdVideoComplete",pause:"AdPaused",skip:"AdSkipped",volumeChange:"AdVolumeChange"};var l=class{constructor(){this.tt8=void 0,this.tt2=void 0}ttW(t,a){this.tt8=i.createElement("script"),this.tt8.id=t.id,this.tt8.type="text/javascript",t.adContainer.appendChild(this.tt8),this.tt8.src=`https://z.moatads.com/${a}/moatvideo.js#${t.id}`,this.tt2=t.id,e[this.tt2]=t.J}ttx(){this.tt8&&_(this.tt8),this.tt2&&(e[this.tt2]=void 0)}};r(t=>new v(t),11),d(o.MOAT);