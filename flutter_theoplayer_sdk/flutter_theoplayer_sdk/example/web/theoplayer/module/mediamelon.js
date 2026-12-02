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
 */var t="u">typeof globalThis?globalThis:"u">typeof self?self:void 0!==e?e:"u">typeof global?global:this,e=t.window,i=(t.document,t.location,t.navigator,t.setTimeout,t.clearTimeout,t.setInterval),s=t.clearInterval,a=(t.Error,t.TypeError,t.SyntaxError,t.Object,t.Math);t.parseInt,t.parseFloat,t.isNaN,t.Uint8Array,t.Worker,t.WorkerGlobalScope,t.XMLHttpRequest,function(t){var e="function"==typeof t&&!!t.iterator;if(!e||!t.for||!t.dispose||!t.asyncDispose){var i=0,s=a.random().toString(36).slice(2),r=e?function(e){return t(e)}:function(t){return"Symbol$"+t+"$"+s+"$"+ ++i},n=e?t.for||t:function(t){return"Symbol$"+t};r.for=n,r.iterator=_("iterator"),r.asyncIterator=_("asyncIterator"),r.dispose=_("dispose"),r.asyncDispose=_("asyncDispose")}function _(i){return e&&t[i]||n("Symbol."+i)}}(t.Symbol);import{_a as r,gd as n,ia as _,ls as o,n as h,ra as d,t as l}from"./core.js";var y=class t extends o{constructor(t,e,i,s=MMPlayerState,n=MMAdState,_=MMPresentationInfo){super(),this.tT=t,this.cA=e,this.ttt=i,this.tte=s,this.tti=n,this.tts=_,this.tta=!0,this.ttr=!1,this.ttn=void 0,this.tt_=void 0,this.tto=void 0,this.tth=void 0,this.ttd=t=>{let e=t.dc;e.Tr(),e._r().duration;let i="linear"===e._r().type;e.Tn(),e.nB(),i&&(this.ttr=!0),this.ttl=this.tti.AD_IMPRESSION,this.ttl=this.tti.AD_STARTED},this.tty=t=>{this.ttr=!1,this.ttl=this.tti.AD_COMPLETED},this.ttS=t=>{"adblock"===t.Jw?this.ttl=this.tti.AD_BLOCKED:this.ttl=this.tti.AD_ERROR},this.ttp=()=>{this.ttl=this.tti.AD_SKIPPED},this.ttu=t=>{var e,i,s,a;"video"===t.g_&&(this.tto&&t.gu!==this.tto&&this.ttt.reportABRSwitch(this.tto,t.gu),this.tto=t.gu,this.ttt.reportChunkRequest(new MMChunkInformation(t.k5,t.gu,t.uF,t.ttM.vb,void 0,void 0,null!=(e=null==(i=t.ttM.fq)?void 0:i[0])?e:0,null!=(s=null==(a=t.ttM.fq)?void 0:a[1])?s:-1)))},this.ttg=t=>{this.ttm=this.tte.STOPPED,this.er(t)},this.EJ=t=>{this.ttm=this.tte.ERROR,this.ttt.reportError(t.error,this.ttc())},this.ttE=()=>{this.ttv?this.ttl=this.tti.AD_PAUSED:this.ttm=this.tte.PAUSED},this.ttA=()=>{this.ttv&&(this.ttl=this.tti.AD_PLAY)},this.mx=()=>{this.ttv?(this.ttn===this.tti.AD_PAUSED&&(this.ttl=this.tti.AD_RESUMED),this.ttl=this.tti.AD_PLAYING):(this.tta&&(this.tta=!1,this.ttP(),this.ttm=this.tte.STARTED),(this.ttm===this.tte.PAUSED||this.ttm===this.tte.BUFFERING)&&(this.ttm=this.tte.RESUMED))},this.erR=()=>{this.ttt.reportPresentationSize(this.tT.ap,this.tT.ay)},this.mY=t=>{this.ttv||this.ttm!==this.tte.PAUSED||this.ttt.reportPlayerSeekCompleted(1e3*t.currentTime)},this.mU=()=>{this.ttv||(this.ttm=this.tte.BUFFERING)},this.ttf=()=>{this.ttt.reportDownloadRate(a.floor(r.rm.Ah()))},this.ttL=()=>{this.ttv||this.ttt.reportPlaybackPosition(this.ttc())},this.ttm=this.tte.INITIALIZED,this.eNe(),this.tth=this.ttD()}ttP(){let t=1/0===this.tY,e=t?-1:this.tY,i=n(this.tT.m0.m1,this.ttI);this.ttt.setPresentationInformation(new this.tts(1*!!t,e,i))}ttI(t){let e=t.m3.m1,i=[];for(let t=0;t<e.length;t++){let s=e[t];s.oR&&s.oS&&i.push({trackIdx:t,bitrate:s.fK,width:s.oR,height:s.oS,codecIdentifier:s.bE})}return i}ttc(){return 1e3*this.tT.eJ()}get tY(){return 1e3*this.tT.tZ()}get ttv(){return this.ttr}get ttm(){return this.tt_}set ttm(t){this.tt_=t,t&&this.ttt.reportPlayerState(t)}set ttl(t){this.ttn=t}ttD(){return i(()=>{this.ttL(),this.ttf()},t.ttR)}eNe(){this.tT.tB&&(this.tT.tB.q("QA",this.ttd),this.tT.tB.q("hV",this.tty),this.tT.tB.q("U",this.ttS),this.tT.tB.q("Qb",this.ttp)),this.tT.q("ended",this.ttg),this.tT.q("error",this.EJ),this.tT.q("pause",this.ttE),this.tT.q("play",this.ttA),this.tT.q("playing",this.mx),this.tT.q("resize",this.erR),this.tT.q("seeked",this.mY),this.tT.q("waiting",this.mU),this.tT.q("ee2",this.ttu)}eNt(){this.tT.tB&&(this.tT.tB.ey("QA",this.ttd),this.tT.tB.ey("hV",this.tty),this.tT.tB.ey("U",this.ttS),this.tT.tB.ey("Qb",this.ttp)),this.tT.ey("ended",this.ttg),this.tT.ey("error",this.EJ),this.tT.ey("pause",this.ttE),this.tT.ey("play",this.ttA),this.tT.ey("playing",this.mx),this.tT.ey("resize",this.erR),this.tT.ey("seeked",this.mY),this.tT.ey("waiting",this.mU),this.tT.ey("ee2",this.ttu)}w(){s(this.tth),this.eNt()}};y.ttR=2e3,d(t=>new S(t),11);var S=class extends _{constructor(t){super(t),this.ttT=void 0,this.ttw=void 0,this.ttb=()=>{this.ttw=void 0,this.ttk();let t=super.gP();t&&(this.ttw=function(t,e){let i=function(t,e){if(t&&t.analytics){for(let e of t.analytics)if("smartsight"===e.integration)return e}if(e&&e.analytics){for(let t of e.analytics)if("smartsight"===t.integration)return t}}(t,e);if(i)return i}(t,this.a$)),this.ttB()},this.ttB=()=>{if(!this.ttT&&this.ttw&&this.aD&&this.aD.src&&!this.eY){var t,i,s;let a=MMSmartStreaming.getInstance();t=a,i=this.aD.src,s=this.ttw,t.registerMMSmartStreaming(s.playerName,s.customerID,s.subscriberID,s.domainName),t.reportComponent("THEOSDK"),t.reportPlayerInfo("THEOplayer","THEOplayer","11.17.0"),t.reportDeviceInfo(void 0,void 0,void 0,void 0,void 0,e.innerWidth,e.innerHeight),t.initializeSession("QBRModeDisabled",i,s.metaURL,s.assetID),this.ttT=new y(this,this.ttw,a),this.ttT.q("ended",this.ttk)}},this.ttk=()=>{this.ttT&&(this.ttT.w(),this.ttT=void 0)},this.q("sourcechange",this.ttb),this.q("currentsourcechange",this.ttB),this.q("play",this.ttB)}w(){return this.ttk(),super.w()}};l(h.MEDIAMELON);