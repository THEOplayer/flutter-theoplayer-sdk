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
 */var e="u">typeof globalThis?globalThis:"u">typeof self?self:void 0!==t?t:"u">typeof global?global:this,t=e.window,o=e.document,n=(e.location,e.navigator,e.setTimeout,e.clearTimeout,e.setInterval,e.clearInterval,e.Error,e.TypeError,e.SyntaxError,e.Object,e.Math),i=(e.parseInt,e.parseFloat);e.isNaN,e.Uint8Array,e.Worker,e.WorkerGlobalScope,e.XMLHttpRequest,function(e){var t="function"==typeof e&&!!e.iterator;if(!t||!e.for||!e.dispose||!e.asyncDispose){var o=0,i=n.random().toString(36).slice(2),s=t?function(t){return e(t)}:function(e){return"Symbol$"+e+"$"+i+"$"+ ++o},r=t?e.for||e:function(e){return"Symbol$"+e};s.for=r,s.iterator=a("iterator"),s.asyncIterator=a("asyncIterator"),s.dispose=a("dispose"),s.asyncDispose=a("asyncDispose")}function a(o){return t&&e[o]||r("Symbol."+o)}}(e.Symbol);import{A as s,O as r,k as a,n as l,t as h}from"./core.js";import{m as u,videojs as c}from"./ui.js";let m=`<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
	 width="507.262px" height="399.16px" viewBox="0 0.1 507.262 399.16" enable-background="new 0 0.1 507.262 399.16"
	 xml:space="preserve" class='theo-context-menu-logo-svg'>
	<g transform="matrix(1.90897, 0, 0, 1.90897, 212.4, 144.6)">
		<path fill="#FFFFFF" d="M-38.416-53.802C-53.351-38.867-60.82-20.814-60.82,0.353c0,21.253,7.466,39.392,22.404,54.413
			c6.83,6.658,13.827,11.778,20.996,15.363c5.122,2.561,10.583,4.397,16.388,5.507v1.024h-78.481
			c-21.168,0-31.752-10.584-31.752-31.752v-88.724c0-21.252,10.584-31.879,31.752-31.879h79.377v0.896
			c-6.145,1.196-11.95,3.116-17.411,5.762C-24.632-65.538-31.586-60.46-38.416-53.802"/>
	</g>
	<g transform="matrix(0.535073, 0, 0, 0.535073, 242.35, 104.7)">
		<path fill="#FFFFFF" d="M188.354,104.104c-32.941,23.472-75.492,49.679-127.641,78.61c-50.275,28.254-94.358,50.44-132.254,66.572l-41.989,15.616
			c-2.645-11.348-5.122-28.17-7.426-50.44c-5.205-44.383-7.809-93.375-7.809-146.975c0-49.079,3.538-94.947,10.622-137.631
			l10.249-49.034l44.551,14.978C-24.762-88.838,17.06-67.03,62.124-38.777c47.705,29.871,88.638,58.294,122.773,85.266
			c17.061,13.571,29.351,24.028,36.862,31.367L188.354,104.104"/>
	</g>
	<g transform="matrix(1.91028, 0, 0, 1.91028, 327.15, 144.6)">
		<path fill="#FFFFFF" d="M94.286-43.816v88.723c0,21.168-10.583,31.751-31.751,31.751h-80.018v-1.025
			c14.683-2.816,27.527-9.77,38.537-20.867c14.936-15.024,22.405-33.16,22.405-54.413c0-21.168-7.467-39.22-22.405-54.156
			C9.871-64.985-3.188-71.939-18.123-74.671v-1.024h80.658C83.702-75.696,94.286-65.069,94.286-43.816"/>
	</g>
</svg>
`,p=c.getComponent("Component");var d=class extends p{constructor(e,t){super(e,t),this.xe=0,this.on(this.player(),"contextmenu",this.xt),this.el().addEventListener("mousedown",f,!0),this.on(o,"mousedown",this.xo),this.on("mouseout",this.xn),this.on("mouseover",this.xi),this.xo()}createEl(){let e=super.createEl("ul",{className:"theo-context-menu"}),t=o.createElement("li"),n=o.createElement("a"),i=o.createElement("div");n.className="theo-context-menu-a",t.appendChild(n),i.className="theo-context-menu-logo",i.innerHTML=m,n.appendChild(i);let s=o.createElement("div");return s.className="theo-context-version",a(s,"Powered by THEOplayer 11.17.0"),n.appendChild(s),n.href="https://www.theoplayer.com/player-referral",n.target="uO",e.appendChild(t),e}xt(e){e.preventDefault(),this.show(),this.el().style.left="0",this.el().style.top="0";let t=this.player().contentEl(),o=t.getClientRects(),n=o.length>0?o[0]:void 0,a=e.clientX-t.getBoundingClientRect().left,l=i(getComputedStyle(this.el()).fontSize);r(this.el(),a,n,l);let h=e.clientY-t.getBoundingClientRect().top;s(this.el(),h,n,l),this.xn()}xo(){this.hide(),this.clearTimeout(this.xe)}xn(){this.xe=this.setTimeout(this.xo,4e3)}xi(){this.clearTimeout(this.xe)}dispose(){this.xo(),this.off(this.player(),"contextmenu",this.xt),this.el().removeEventListener("mousedown",f,!0),this.off(o,"mousedown",this.xo),this.off("mouseout",this.xn),this.off("mouseover",this.xi),super.dispose()}};function f(e){e.stopPropagation()}u(function(e){let t=new d(e.xs,{});e.xs.addChild(t),e.xs.on("dispose",()=>{e.xs.removeChild(t),t.dispose()})}),h(l.CONTEXT_MENU);