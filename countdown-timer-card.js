/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),i=new WeakMap;let r=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const s=this.t;if(e&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=i.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&i.set(s,t))}return t}toString(){return this.cssText}};const o=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,s,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new r(i,t,s)},n=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return(t=>new r("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:a,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:p}=Object,u=globalThis,m=u.trustedTypes,_=m?m.emptyScript:"",f=u.reactiveElementPolyfillSupport,b=(t,e)=>t,g={toAttribute(t,e){switch(e){case Boolean:t=t?_:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},v=(t,e)=>!a(t,e),$={attribute:!0,type:String,converter:g,reflect:!1,useDefault:!1,hasChanged:v};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let y=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(t,s,e);void 0!==i&&l(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){const{get:i,set:r}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const o=i?.call(this);r?.call(this,e),this.requestUpdate(t,o,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const t=this.properties,e=[...d(t),...h(t)];for(const s of e)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const s=this._$Eu(t,e);void 0!==s&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)e.unshift(n(t))}else void 0!==t&&e.push(n(t));return e}static _$Eu(t,e){const s=e.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((s,i)=>{if(e)s.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of i){const i=document.createElement("style"),r=t.litNonce;void 0!==r&&i.setAttribute("nonce",r),i.textContent=e.cssText,s.appendChild(i)}})(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){const s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(void 0!==i&&!0===s.reflect){const r=(void 0!==s.converter?.toAttribute?s.converter:g).toAttribute(e,s.type);this._$Em=t,null==r?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(t,e){const s=this.constructor,i=s._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=s.getPropertyOptions(i),r="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:g;this._$Em=i;const o=r.fromAttribute(e,t.type);this[i]=o??this._$Ej?.get(i)??o,this._$Em=null}}requestUpdate(t,e,s,i=!1,r){if(void 0!==t){const o=this.constructor;if(!1===i&&(r=this[t]),s??=o.getPropertyOptions(t),!((s.hasChanged??v)(r,e)||s.useDefault&&s.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,e,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:r},o){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==r||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,s]of t){const{wrapped:t}=s,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,s,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[b("elementProperties")]=new Map,y[b("finalized")]=new Map,f?.({ReactiveElement:y}),(u.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const x=globalThis,w=t=>t,A=x.trustedTypes,E=A?A.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",k=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+k,T=`<${C}>`,N=document,M=()=>N.createComment(""),P=t=>null===t||"object"!=typeof t&&"function"!=typeof t,H=Array.isArray,L="[ \t\n\f\r]",z=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,O=/-->/g,U=/>/g,R=RegExp(`>|${L}(?:([^\\s"'>=/]+)(${L}*=${L}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),D=/'/g,F=/"/g,j=/^(?:script|style|textarea|title)$/i,I=(t=>(e,...s)=>({_$litType$:t,strings:e,values:s}))(1),B=Symbol.for("lit-noChange"),W=Symbol.for("lit-nothing"),V=new WeakMap,q=N.createTreeWalker(N,129);function G(t,e){if(!H(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==E?E.createHTML(e):e}const J=(t,e)=>{const s=t.length-1,i=[];let r,o=2===e?"<svg>":3===e?"<math>":"",n=z;for(let e=0;e<s;e++){const s=t[e];let a,l,c=-1,d=0;for(;d<s.length&&(n.lastIndex=d,l=n.exec(s),null!==l);)d=n.lastIndex,n===z?"!--"===l[1]?n=O:void 0!==l[1]?n=U:void 0!==l[2]?(j.test(l[2])&&(r=RegExp("</"+l[2],"g")),n=R):void 0!==l[3]&&(n=R):n===R?">"===l[0]?(n=r??z,c=-1):void 0===l[1]?c=-2:(c=n.lastIndex-l[2].length,a=l[1],n=void 0===l[3]?R:'"'===l[3]?F:D):n===F||n===D?n=R:n===O||n===U?n=z:(n=R,r=void 0);const h=n===R&&t[e+1].startsWith("/>")?" ":"";o+=n===z?s+T:c>=0?(i.push(a),s.slice(0,c)+S+s.slice(c)+k+h):s+k+(-2===c?e:h)}return[G(t,o+(t[s]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]};class K{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let r=0,o=0;const n=t.length-1,a=this.parts,[l,c]=J(t,e);if(this.el=K.createElement(l,s),q.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=q.nextNode())&&a.length<n;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(S)){const e=c[o++],s=i.getAttribute(t).split(k),n=/([.?@])?(.*)/.exec(e);a.push({type:1,index:r,name:n[2],strings:s,ctor:"."===n[1]?tt:"?"===n[1]?et:"@"===n[1]?st:Y}),i.removeAttribute(t)}else t.startsWith(k)&&(a.push({type:6,index:r}),i.removeAttribute(t));if(j.test(i.tagName)){const t=i.textContent.split(k),e=t.length-1;if(e>0){i.textContent=A?A.emptyScript:"";for(let s=0;s<e;s++)i.append(t[s],M()),q.nextNode(),a.push({type:2,index:++r});i.append(t[e],M())}}}else if(8===i.nodeType)if(i.data===C)a.push({type:2,index:r});else{let t=-1;for(;-1!==(t=i.data.indexOf(k,t+1));)a.push({type:7,index:r}),t+=k.length-1}r++}}static createElement(t,e){const s=N.createElement("template");return s.innerHTML=t,s}}function Z(t,e,s=t,i){if(e===B)return e;let r=void 0!==i?s._$Co?.[i]:s._$Cl;const o=P(e)?void 0:e._$litDirective$;return r?.constructor!==o&&(r?._$AO?.(!1),void 0===o?r=void 0:(r=new o(t),r._$AT(t,s,i)),void 0!==i?(s._$Co??=[])[i]=r:s._$Cl=r),void 0!==r&&(e=Z(t,r._$AS(t,e.values),r,i)),e}class Q{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??N).importNode(e,!0);q.currentNode=i;let r=q.nextNode(),o=0,n=0,a=s[0];for(;void 0!==a;){if(o===a.index){let e;2===a.type?e=new X(r,r.nextSibling,this,t):1===a.type?e=new a.ctor(r,a.name,a.strings,this,t):6===a.type&&(e=new it(r,this,t)),this._$AV.push(e),a=s[++n]}o!==a?.index&&(r=q.nextNode(),o++)}return q.currentNode=N,i}p(t){let e=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}}class X{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=W,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Z(this,t,e),P(t)?t===W||null==t||""===t?(this._$AH!==W&&this._$AR(),this._$AH=W):t!==this._$AH&&t!==B&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>H(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==W&&P(this._$AH)?this._$AA.nextSibling.data=t:this.T(N.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:s}=t,i="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=K.createElement(G(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new Q(i,this),s=t.u(this.options);t.p(e),this.T(s),this._$AH=t}}_$AC(t){let e=V.get(t.strings);return void 0===e&&V.set(t.strings,e=new K(t)),e}k(t){H(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let s,i=0;for(const r of t)i===e.length?e.push(s=new X(this.O(M()),this.O(M()),this,this.options)):s=e[i],s._$AI(r),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=w(t).nextSibling;w(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class Y{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,r){this.type=1,this._$AH=W,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=r,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=W}_$AI(t,e=this,s,i){const r=this.strings;let o=!1;if(void 0===r)t=Z(this,t,e,0),o=!P(t)||t!==this._$AH&&t!==B,o&&(this._$AH=t);else{const i=t;let n,a;for(t=r[0],n=0;n<r.length-1;n++)a=Z(this,i[s+n],e,n),a===B&&(a=this._$AH[n]),o||=!P(a)||a!==this._$AH[n],a===W?t=W:t!==W&&(t+=(a??"")+r[n+1]),this._$AH[n]=a}o&&!i&&this.j(t)}j(t){t===W?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class tt extends Y{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===W?void 0:t}}class et extends Y{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==W)}}class st extends Y{constructor(t,e,s,i,r){super(t,e,s,i,r),this.type=5}_$AI(t,e=this){if((t=Z(this,t,e,0)??W)===B)return;const s=this._$AH,i=t===W&&s!==W||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,r=t!==W&&(s===W||i);i&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class it{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){Z(this,t)}}const rt=x.litHtmlPolyfillSupport;rt?.(K,X),(x.litHtmlVersions??=[]).push("3.3.2");const ot=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class nt extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,s)=>{const i=s?.renderBefore??e;let r=i._$litPart$;if(void 0===r){const t=s?.renderBefore??null;i._$litPart$=r=new X(e.insertBefore(M(),t),t,void 0,s??{})}return r._$AI(t),r})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return B}}nt._$litElement$=!0,nt.finalized=!0,ot.litElementHydrateSupport?.({LitElement:nt});const at=ot.litElementPolyfillSupport;at?.({LitElement:nt}),(ot.litElementVersions??=[]).push("4.2.2");const lt=t=>{if("number"==typeof t)return t;if(!t)return 0;const e=String(t).split(":").map(Number);return e.some(Number.isNaN)?0:e.reduce((t,e)=>60*t+e,0)},ct=t=>{const e=Math.max(0,Math.ceil(t)),s=Math.floor(e/3600),i=Math.floor(e%3600/60),r=String(e%60).padStart(2,"0");return s?`${s}:${String(i).padStart(2,"0")}:${r}`:`${i}:${r}`},dt=(t,e=Date.now())=>"active"===t.status&&t.finishes_at?Math.max(0,(Date.parse(t.finishes_at)-e)/1e3):"paused"===t.status?t.paused_remaining??0:0,ht={finished:0,active:1,paused:2,cancelled:3},pt=(t,e=Date.now())=>[...t].sort((t,s)=>(ht[t.status]??9)-(ht[s.status]??9)||dt(t,e)-dt(s,e)),ut=(t,e)=>{if("timers"===e.type)return e.timers;const s=e.timer;return"removed"===e.event_type?t.filter(t=>t.timer_id!==s.timer_id):t.some(t=>t.timer_id===s.timer_id)?t.map(t=>t.timer_id===s.timer_id?s:t):[...t,s]},mt=["#C62828","#EF6C00","#F9A825","#2E7D32","#1565C0","#6A1B9A","#00838F","#4E342E"],_t=[{label:"30s",seconds:30},{label:"1m",seconds:60},{label:"2m",seconds:120},{label:"5m",seconds:300},{label:"10m",seconds:600},{label:"15m",seconds:900},{label:"30m",seconds:1800},{label:"45m",seconds:2700},{label:"1h",seconds:3600},{label:"2h",seconds:7200}],ft=1,bt=2,gt=4,vt=16,$t=["unavailable","unknown"];class yt extends nt{static get properties(){return{config:{},_listTimers:{state:!0},_listErrors:{state:!0},_tick:{state:!0},_showForm:{state:!0},_formName:{state:!0},_formH:{state:!0},_formM:{state:!0},_formS:{state:!0},_formList:{state:!0}}}constructor(){super(),this._listTimers={},this._listErrors={},this._subscriptions=[],this._subscribedLists=null,this._retryHandle=null,this._showForm=!1,this._resetForm()}static getConfigElement(){return document.createElement("countdown-timer-card-editor")}static getStubConfig(){return{title:"Timers"}}setConfig(t){this.config={...t}}set hass(t){this._hass=t,this._syncListSubscriptions()}_syncListSubscriptions(){if(!this._hass?.connection)return;const t=this._hass.states||{},e=Object.keys(t).filter(e=>e.startsWith("timer_list.")&&!$t.includes(t[e].state)).sort(),s=e.join("|");s!==this._subscribedLists&&(this._subscribedLists=s,this._unsubscribeLists(),this._listTimers={},this._listErrors={},e.forEach(t=>{const e=this._hass.connection.subscribeMessage(e=>{this._listTimers={...this._listTimers,[t]:ut(this._listTimers[t]||[],e)}},{type:"timer_list/item/subscribe",entity_id:t}).then(e=>(this._clearListError(t),e)).catch(e=>{this._listSubscribeFailed(t,e)});this._subscriptions.push(e)}))}_listSubscribeFailed(t,e){console.warn(`timer card: could not load timers from ${t}`,e),this._listErrors={...this._listErrors,[t]:!0},this._retryHandle||(this._retryHandle=setTimeout(()=>{this._retryHandle=null,this._subscribedLists=null,this._syncListSubscriptions()},5e3))}_clearListError(t){if(!this._listErrors[t])return;const e={...this._listErrors};delete e[t],this._listErrors=e}_unsubscribeLists(){this._subscriptions.forEach(t=>t.then(t=>{"function"==typeof t&&t()}).catch(()=>{})),this._subscriptions=[]}connectedCallback(){super.connectedCallback(),this._tick=Date.now(),this._interval=setInterval(()=>{this._tick=Date.now()},1e3),this._syncListSubscriptions()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._interval),clearTimeout(this._retryHandle),this._retryHandle=null,this._unsubscribeLists(),this._subscribedLists=null}_now(){return this._tick||Date.now()}_colorFor(t){let e=0;for(const s of t)e=31*e+s.charCodeAt(0)|0;return mt[Math.abs(e)%mt.length]}_supports(t,e){return((t.attributes?.supported_features||0)&e)===e}_stateName(t){return t.attributes?.friendly_name||t.entity_id}_timerEntities(){const t=this._hass?.states||{};return Object.keys(t).filter(e=>e.startsWith("timer.")&&!$t.includes(t[e].state)).sort((e,s)=>this._stateName(t[e]).localeCompare(this._stateName(t[s]))).map(e=>t[e])}_creatableLists(){const t=this._hass?.states||{};return Object.keys(t).filter(e=>e.startsWith("timer_list.")&&!$t.includes(t[e].state)&&this._supports(t[e],ft)).sort((e,s)=>this._stateName(t[e]).localeCompare(this._stateName(t[s]))).map(e=>t[e])}_listGroups(){const t=this._hass?.states||{},e=this._now();return Object.keys(t).filter(e=>e.startsWith("timer_list.")&&!$t.includes(t[e].state)).sort((e,s)=>this._stateName(t[e]).localeCompare(this._stateName(t[s]))).map(s=>({state:t[s],error:!0===this._listErrors[s],timers:pt((this._listTimers[s]||[]).filter(t=>((t,e=Date.now())=>"active"===t.status||"paused"===t.status||"finished"===t.status&&null!=t.ended_at&&e-Date.parse(t.ended_at)<3e5)(t,e)),e)}))}_callTimer(t,e){this._hass.callService("timer",t,{},{entity_id:e}).catch(t=>console.error("timer card:",t))}_callList(t,e,s){this._hass.callService("timer_list",t,{timer_id:s},{entity_id:e}).catch(t=>console.error("timer card:",t))}_resetForm(){this._formName="",this._formH=0,this._formM=5,this._formS=0,this._formList=""}_totalFormSeconds(){return 3600*(parseInt(this._formH)||0)+60*(parseInt(this._formM)||0)+(parseInt(this._formS)||0)}_applyPreset(t){this._formH=Math.floor(t/3600),this._formM=Math.floor(t%3600/60),this._formS=t%60}_openNew(){this._resetForm(),this._formList=this._creatableLists()[0]?.entity_id||"",this._showForm=!0}_handleSave(){const t=this._totalFormSeconds();if(t<=0||!this._formList)return;const e={hours:Math.floor(t/3600),minutes:Math.floor(t%3600/60),seconds:t%60};this._hass.callService("timer_list","create_timer",{duration:e,name:this._formName.trim()||void 0},{entity_id:this._formList}).catch(t=>console.error("timer card:",t)),this._showForm=!1}_closeForm(){this._showForm=!1}render(){if(!this.config)return I``;const t=this._timerEntities(),e=this._listGroups(),s=this._creatableLists(),i=t.length>0||e.length>0;return I`
      <ha-card>
        ${!1!==this.config.title?I`<div class="hdr">${this.config.title||"Timers"}</div>`:""}

        <div class="list">
          ${t.map(t=>this._renderTimerEntity(t))}

          ${e.map(t=>I`
            <div class="group">
              <ha-icon icon="mdi:timer-multiple-outline"></ha-icon>
              <span>${this._stateName(t.state)}</span>
            </div>
            ${t.timers.length?t.timers.map(e=>this._renderListTimer(t.state,e)):t.error?I`<div class="list-empty error">Could not load timers — retrying…</div>`:I`<div class="list-empty">No active timers</div>`}
          `)}

          ${i?W:I`<div class="empty">No timers or timer lists found in Home Assistant.</div>`}
        </div>

        ${s.length&&!0!==this.config.hide_create?I`
          <div class="add-wrap">
            <button class="add-btn" @click=${this._openNew}>
              <span class="add-plus">＋</span> New Timer
            </button>
          </div>
        `:W}

        ${this._showForm?I`
          <div class="overlay" @click=${this._closeForm}></div>
          <div class="dialog">
            ${this._renderForm()}
          </div>
        `:W}
      </ha-card>
    `}_renderTimerEntity(t){const e=((t,e=Date.now())=>{const s=t.attributes||{};if("active"===t.state&&s.finishes_at){const t=Date.parse(s.finishes_at);if(!Number.isNaN(t))return Math.max(0,(t-e)/1e3)}return"idle"===t.state?lt(s.duration??s.remaining):lt(s.remaining)})(t,this._now()),s=lt(t.attributes?.duration),i=s>0?Math.max(0,Math.min(100,e/s*100)):0,r=this._colorFor(t.entity_id),o="paused"===t.state,n="active"===t.state,a=n||o||s>0;return this._renderRow({name:this._stateName(t),paused:o,finished:!1,rem:e,pct:i,color:r,actions:I`
        ${n?I`
          <button class="tbtn pause" @click=${()=>this._callTimer("pause",t.entity_id)} title="Pause">
            <ha-icon icon="mdi:pause"></ha-icon>
          </button>
        `:I`
          <button class="tbtn play" ?disabled=${!a}
                  @click=${()=>this._callTimer("start",t.entity_id)}
                  title=${o?"Resume":"Start"} style="color:${r}">
            <ha-icon icon="mdi:play"></ha-icon>
          </button>
        `}
        <button class="tbtn reset" @click=${()=>this._callTimer("cancel",t.entity_id)} title="Reset">
          <ha-icon icon="mdi:restart"></ha-icon>
        </button>
      `})}_renderListTimer(t,e){const s=this._now(),i=dt(e,s),r=e.total_duration||e.created_duration||0,o=r>0?Math.max(0,Math.min(100,i/r*100)):0,n="finished"===e.status,a="paused"===e.status;e.status;const l=this._supports(t,bt),c=this._supports(t,gt),d=this._supports(t,vt);return this._renderRow({name:e.name||ct(e.created_duration),paused:a,finished:n,rem:i,pct:o,color:this._colorFor(t.entity_id),actions:I`
        ${n?d?I`
              <button class="tbtn remove" title="Remove"
                      @click=${()=>this._callList("remove_timer",t.entity_id,e.timer_id)}>
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
            `:W:I`
              ${l?I`
                <button class="tbtn ${a?"play":"pause"}" title=${a?"Resume":"Pause"}
                        style=${a?`color:${this._colorFor(t.entity_id)}`:""}
                        @click=${()=>this._callList(a?"unpause_timer":"pause_timer",t.entity_id,e.timer_id)}>
                  <ha-icon icon=${a?"mdi:play":"mdi:pause"}></ha-icon>
                </button>
              `:W}
              ${c?I`
                <button class="tbtn reset" title="Cancel"
                        @click=${()=>this._callList("cancel_timer",t.entity_id,e.timer_id)}>
                  <ha-icon icon="mdi:close"></ha-icon>
                </button>
              `:W}
            `}
      `})}_renderRow({name:t,paused:e,finished:s,rem:i,pct:r,color:o,actions:n}){return I`
      <div class="timer-row ${s?"finished":""}" style="--tc:${o}">
        <div class="timer-progress" style="width:${r}%; background:${o}${s?"":"33"}"></div>
        <div class="timer-content">
          <div class="timer-info">
            <div class="timer-name">
              ${t}
              ${e?I`<span class="tag">paused</span>`:W}
            </div>
            <div class="timer-display ${s?"blink":""}" style="color:${s?o:""}">${s?"Done!":ct(i)}</div>
          </div>
          <div class="timer-actions">${n}</div>
        </div>
      </div>
    `}_renderForm(){const t=this._totalFormSeconds(),e=this._creatableLists();return I`
      <div class="fh">
        <button class="ib" @click=${this._closeForm}>✕</button>
        <span class="ftit">New Timer</span>
        <button class="savlnk" @click=${this._handleSave} ?disabled=${t<=0}>Start</button>
      </div>

      <div class="fl">Name <span style="font-weight:400;opacity:.6">(optional)</span></div>
      <div class="inp-row">
        <input type="text" class="ni" placeholder="e.g. Laundry, Pizza, Workout"
               .value=${this._formName}
               @input=${t=>{this._formName=t.target.value}}>
      </div>

      ${e.length>1?I`
        <div class="fl">Timer list</div>
        <div class="inp-row">
          <select class="ni" .value=${this._formList}
                  @change=${t=>{this._formList=t.target.value}}>
            ${e.map(t=>I`
              <option value=${t.entity_id} ?selected=${t.entity_id===this._formList}>
                ${this._stateName(t)}
              </option>
            `)}
          </select>
        </div>
      `:W}

      <div class="fl">Duration</div>
      <div class="dur-row">
        <div class="dur-field">
          <input type="number" class="dur-inp" min="0" max="99" placeholder="0"
                 .value=${String(this._formH)}
                 @input=${t=>{this._formH=parseInt(t.target.value)||0}}>
          <span class="dur-label">h</span>
        </div>
        <span class="dur-sep">:</span>
        <div class="dur-field">
          <input type="number" class="dur-inp" min="0" max="59" placeholder="0"
                 .value=${String(this._formM)}
                 @input=${t=>{this._formM=parseInt(t.target.value)||0}}>
          <span class="dur-label">m</span>
        </div>
        <span class="dur-sep">:</span>
        <div class="dur-field">
          <input type="number" class="dur-inp" min="0" max="59" placeholder="0"
                 .value=${String(this._formS)}
                 @input=${t=>{this._formS=parseInt(t.target.value)||0}}>
          <span class="dur-label">s</span>
        </div>
      </div>

      <div class="fl">Quick presets</div>
      <div class="presets">
        ${_t.map(e=>I`
          <button class="preset-btn ${t===e.seconds?"sel":""}"
                  @click=${()=>this._applyPreset(e.seconds)}>${e.label}</button>
        `)}
      </div>

      <button class="savbtn" @click=${this._handleSave} ?disabled=${t<=0}>
        Start Timer
      </button>
    `}static get styles(){return o`
      :host {
        display: block;
        --a: var(--primary-color, #1976D2);
        --bg: var(--card-background-color, #fff);
        --t1: var(--primary-text-color, #333);
        --t2: var(--secondary-text-color, #888);
        --sf: var(--secondary-background-color, #f5f5f5);
      }
      ha-card { overflow: visible; position: relative; min-height: 100%; }
      .hdr { padding: 16px 16px 8px; font-size: 1.2em; font-weight: 500; color: var(--t1); }
      .list { padding: 0 16px 8px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
      .empty { padding: 32px; text-align: center; color: var(--t2); font-style: italic; }
      .list-empty { padding: 8px 4px 12px; color: var(--t2); font-style: italic; font-size: .9em; }
      .list-empty.error { color: var(--error-color, #C62828); }

      /* Timer list group heading */
      .group {
        display: flex; align-items: center; gap: 6px;
        margin-top: 8px; font-size: .82em; font-weight: 600;
        color: var(--t2); text-transform: uppercase; letter-spacing: .04em;
      }
      .group ha-icon { --mdc-icon-size: 16px; }

      /* Timer rows */
      .timer-row {
        position: relative; overflow: hidden;
        border-radius: 12px; background: var(--sf);
        transition: box-shadow .15s;
      }
      .timer-row:hover { box-shadow: 0 2px 8px rgba(0,0,0,.08); }
      .timer-row.finished { animation: pulse 1.5s ease-in-out 3; }
      @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: .7; }
      }
      .timer-progress {
        position: absolute; left: 0; top: 0; bottom: 0;
        border-radius: 12px;
        transition: width .25s linear;
        pointer-events: none;
      }
      .timer-content {
        position: relative; z-index: 1;
        display: flex; align-items: center; padding: 12px 14px; gap: 12px;
      }
      .timer-info { flex: 1; min-width: 0; }
      .timer-name {
        font-weight: 500; font-size: .95em; color: var(--t1);
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .tag {
        margin-left: 6px; font-size: .72em; font-weight: 500;
        color: var(--t2); text-transform: lowercase;
      }
      .timer-display {
        font-size: 1.6em; font-weight: 700; font-variant-numeric: tabular-nums;
        line-height: 1.2; color: var(--t1);
      }
      .timer-display.blink { animation: blink-text 1s ease-in-out infinite; }
      @keyframes blink-text {
        0%, 100% { opacity: 1; }
        50% { opacity: .3; }
      }
      .timer-actions { display: flex; gap: 6px; flex-shrink: 0; }
      .tbtn {
        display: flex; align-items: center; justify-content: center;
        width: 40px; height: 40px; border-radius: 50%;
        border: none; background: rgba(0,0,0,.06); cursor: pointer;
        color: var(--t2); transition: .15s;
        --mdc-icon-size: 20px;
      }
      .tbtn:hover { background: rgba(0,0,0,.12); }
      .tbtn:disabled { opacity: .35; cursor: default; }
      .tbtn.play { background: rgba(0,0,0,.08); }
      .tbtn.play:hover { background: rgba(0,0,0,.15); }
      .tbtn.remove:hover { background: #FFEBEE; color: #C62828; }

      /* Add button */
      .add-wrap { display: flex; justify-content: center; padding: 8px 16px 16px; }
      .add-btn {
        display: flex; align-items: center; gap: 6px; width: 100%;
        justify-content: center;
        background: transparent; color: var(--a);
        border: 1px dashed var(--a); border-radius: 12px;
        padding: 10px 24px; font-size: .9em; font-weight: 500;
        cursor: pointer; font-family: inherit; transition: background .15s;
      }
      .add-btn:hover { background: rgba(25,118,210,.06); }
      .add-plus { font-size: 1.1em; }

      /* Overlay + Dialog */
      .overlay { position: fixed; inset: 0; background: rgba(0,0,0,.5); z-index: 1000; }
      .dialog {
        position: fixed; top: 50%; left: 50%;
        transform: translate(-50%, -50%);
        width: 92%; max-width: 420px; max-height: 85vh;
        overflow-y: auto; background: var(--bg);
        border-radius: 20px; z-index: 1001;
        padding: 16px 20px 24px;
        box-shadow: 0 24px 48px rgba(0,0,0,.3);
        color: var(--t1);
      }

      /* Form */
      .fh {
        display: flex; align-items: center; justify-content: space-between;
        padding: 0 0 12px; position: sticky; top: 0;
        background: var(--bg); z-index: 1;
      }
      .ftit { font-weight: 600; font-size: 1.05em; }
      .ib {
        background: none; border: none; cursor: pointer; font-size: 1em;
        padding: 4px 8px; border-radius: 6px; font-family: inherit;
        color: var(--t2);
      }
      .ib:hover { background: rgba(0,0,0,.06); }
      .savlnk {
        background: none; border: none; font-size: .95em; font-weight: 600;
        cursor: pointer; padding: 4px 8px; font-family: inherit;
        color: var(--a);
      }
      .savlnk:disabled { opacity: .3; cursor: default; }
      .fl {
        font-size: .8em; font-weight: 600;
        color: var(--t2); margin: 16px 0 8px; text-transform: capitalize;
      }
      .inp-row {
        display: flex; align-items: center; gap: 8px;
        background: var(--sf); border-radius: 12px; padding: 8px 12px;
      }
      .ni {
        flex: 1; border: none; background: transparent; font-size: 1em;
        color: var(--t1); outline: none; font-family: inherit;
      }
      select.ni { appearance: auto; }
      .ni::placeholder { color: var(--t2); }

      /* Duration inputs */
      .dur-row {
        display: flex; align-items: center; gap: 6px;
        background: var(--sf); border-radius: 12px; padding: 10px 12px;
        justify-content: center;
      }
      .dur-field { display: flex; align-items: baseline; gap: 2px; }
      .dur-inp {
        width: 52px; border: none; background: transparent; font-size: 1.4em;
        font-weight: 600; text-align: center;
        color: var(--t1); outline: none; font-family: inherit;
        -moz-appearance: textfield;
      }
      .dur-inp::-webkit-outer-spin-button, .dur-inp::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
      .dur-inp::placeholder { color: var(--t2); }
      .dur-label { font-size: .8em; font-weight: 600; color: var(--t2); }
      .dur-sep { font-size: 1.4em; font-weight: 600; color: var(--t2); }

      /* Presets */
      .presets { display: flex; flex-wrap: wrap; gap: 6px; }
      .preset-btn {
        padding: 6px 14px; border-radius: 20px;
        border: 1px solid var(--sf); background: var(--sf);
        font-size: .85em; font-weight: 500; cursor: pointer;
        color: var(--t1); font-family: inherit; transition: .15s;
      }
      .preset-btn:hover { border-color: var(--a); color: var(--a); }
      .preset-btn.sel {
        background: var(--a); color: #fff; border-color: var(--a);
      }

      /* Save */
      .savbtn {
        display: block; width: 100%; margin-top: 20px; padding: 12px;
        border: none; background: var(--a); color: #fff;
        border-radius: 12px; font-size: .9em; font-weight: 600;
        cursor: pointer; font-family: inherit;
      }
      .savbtn:hover { opacity: .88; }
      .savbtn:disabled { opacity: .3; cursor: default; }
    `}getCardSize(){const t=this._hass?.states||{},e=e=>Object.keys(t).filter(s=>s.startsWith(e)&&!$t.includes(t[s].state)).length;return 2+e("timer.")+e("timer_list.")}}class xt extends nt{static get properties(){return{_config:{state:!0}}}setConfig(t){this._config={...t}}set hass(t){this._hass=t}_fire(){this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this._config},bubbles:!0,composed:!0}))}render(){return this._config?I`
      <div class="editor">
        <div class="fld">
          <label>Card Title</label>
          <input type="text" .value=${this._config.title||"Timers"}
                 @input=${t=>{this._config={...this._config,title:t.target.value||"Timers"},this._fire()}}>
        </div>
        <label class="chk">
          <input type="checkbox" .checked=${!0===this._config.hide_create}
                 @change=${t=>{this._config={...this._config,hide_create:t.target.checked},this._fire()}}>
          Hide the "New Timer" button
        </label>
        <p class="note">The card automatically shows every timer and timer list entity in Home Assistant. Add timers from the card when a timer list is available.</p>
      </div>
    `:I``}static get styles(){return o`
      :host {
        display: block;
        --a: var(--primary-color, #1976D2);
        --t1: var(--primary-text-color, #333);
        --t2: var(--secondary-text-color, #888);
        --sf: var(--secondary-background-color, #f5f5f5);
        --brd: var(--divider-color, #ddd);
      }
      .editor { padding: 0; }
      .fld { margin-bottom: 12px; }
      .fld label { display: block; font-size: .82em; font-weight: 600; color: var(--t2); margin-bottom: 4px; }
      .fld input[type="text"] {
        width: 100%; padding: 8px 12px; border: 1px solid var(--brd);
        border-radius: 8px; font-size: .95em; background: var(--sf);
        color: var(--t1); font-family: inherit; box-sizing: border-box;
      }
      .chk {
        display: flex; align-items: center; gap: 8px;
        font-size: .9em; color: var(--t1); margin: 4px 0 12px;
      }
      .note { font-size: .85em; color: var(--t2); margin-top: 12px; font-style: italic; }
    `}}customElements.get("countdown-timer-card")?console.warn("Countdown Timer Card: another copy of countdown-timer-card is already registered. Remove the duplicate Lovelace resource (for example the old ha-countdown-card repository) so this version can load."):(customElements.define("countdown-timer-card",yt),customElements.define("countdown-timer-card-editor",xt)),window.customCards=window.customCards||[],window.customCards.some(t=>"countdown-timer-card"===t.type)||window.customCards.push({type:"countdown-timer-card",name:"Countdown Timer Card",description:"Automatically shows every timer and timer list in Home Assistant",preview:!0}),console.info("Countdown Timer Card 2.0.1 loaded");
