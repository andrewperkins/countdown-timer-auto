/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let r=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}};const n=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new r(s,t,i)},o=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new r("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:a,defineProperty:c,getOwnPropertyDescriptor:l,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:u}=Object,m=globalThis,p=m.trustedTypes,_=p?p.emptyScript:"",f=m.reactiveElementPolyfillSupport,g=(t,e)=>t,b={toAttribute(t,e){switch(e){case Boolean:t=t?_:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},v=(t,e)=>!a(t,e),y={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:v};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=y){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&c(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:r}=l(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const n=s?.call(this);r?.call(this,e),this.requestUpdate(t,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??y}static _$Ei(){if(this.hasOwnProperty(g("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(g("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(g("properties"))){const t=this.properties,e=[...d(t),...h(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(o(t))}else void 0!==t&&e.push(o(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),r=t.litNonce;void 0!==r&&s.setAttribute("nonce",r),s.textContent=e.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const r=(void 0!==i.converter?.toAttribute?i.converter:b).toAttribute(e,i.type);this._$Em=t,null==r?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),r="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:b;this._$Em=s;const n=r.fromAttribute(e,t.type);this[s]=n??this._$Ej?.get(s)??n,this._$Em=null}}requestUpdate(t,e,i,s=!1,r){if(void 0!==t){const n=this.constructor;if(!1===s&&(r=this[t]),i??=n.getPropertyOptions(t),!((i.hasChanged??v)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:r},n){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),!0!==r||void 0!==n)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[g("elementProperties")]=new Map,$[g("finalized")]=new Map,f?.({ReactiveElement:$}),(m.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const w=globalThis,A=t=>t,x=w.trustedTypes,T=x?x.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,k="?"+E,C=`<${k}>`,L=document,N=()=>L.createComment(""),P=t=>null===t||"object"!=typeof t&&"function"!=typeof t,R=Array.isArray,M="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,H=/-->/g,U=/>/g,z=RegExp(`>|${M}(?:([^\\s"'>=/]+)(${M}*=${M}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),D=/'/g,F=/"/g,I=/^(?:script|style|textarea|title)$/i,j=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),q=Symbol.for("lit-noChange"),W=Symbol.for("lit-nothing"),B=new WeakMap,V=L.createTreeWalker(L,129);function J(t,e){if(!R(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==T?T.createHTML(e):e}const G=(t,e)=>{const i=t.length-1,s=[];let r,n=2===e?"<svg>":3===e?"<math>":"",o=O;for(let e=0;e<i;e++){const i=t[e];let a,c,l=-1,d=0;for(;d<i.length&&(o.lastIndex=d,c=o.exec(i),null!==c);)d=o.lastIndex,o===O?"!--"===c[1]?o=H:void 0!==c[1]?o=U:void 0!==c[2]?(I.test(c[2])&&(r=RegExp("</"+c[2],"g")),o=z):void 0!==c[3]&&(o=z):o===z?">"===c[0]?(o=r??O,l=-1):void 0===c[1]?l=-2:(l=o.lastIndex-c[2].length,a=c[1],o=void 0===c[3]?z:'"'===c[3]?F:D):o===F||o===D?o=z:o===H||o===U?o=O:(o=z,r=void 0);const h=o===z&&t[e+1].startsWith("/>")?" ":"";n+=o===O?i+C:l>=0?(s.push(a),i.slice(0,l)+S+i.slice(l)+E+h):i+E+(-2===l?e:h)}return[J(t,n+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class K{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let r=0,n=0;const o=t.length-1,a=this.parts,[c,l]=G(t,e);if(this.el=K.createElement(c,i),V.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=V.nextNode())&&a.length<o;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(S)){const e=l[n++],i=s.getAttribute(t).split(E),o=/([.?@])?(.*)/.exec(e);a.push({type:1,index:r,name:o[2],strings:i,ctor:"."===o[1]?tt:"?"===o[1]?et:"@"===o[1]?it:Y}),s.removeAttribute(t)}else t.startsWith(E)&&(a.push({type:6,index:r}),s.removeAttribute(t));if(I.test(s.tagName)){const t=s.textContent.split(E),e=t.length-1;if(e>0){s.textContent=x?x.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],N()),V.nextNode(),a.push({type:2,index:++r});s.append(t[e],N())}}}else if(8===s.nodeType)if(s.data===k)a.push({type:2,index:r});else{let t=-1;for(;-1!==(t=s.data.indexOf(E,t+1));)a.push({type:7,index:r}),t+=E.length-1}r++}}static createElement(t,e){const i=L.createElement("template");return i.innerHTML=t,i}}function Z(t,e,i=t,s){if(e===q)return e;let r=void 0!==s?i._$Co?.[s]:i._$Cl;const n=P(e)?void 0:e._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),void 0===n?r=void 0:(r=new n(t),r._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=r:i._$Cl=r),void 0!==r&&(e=Z(t,r._$AS(t,e.values),r,s)),e}class Q{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??L).importNode(e,!0);V.currentNode=s;let r=V.nextNode(),n=0,o=0,a=i[0];for(;void 0!==a;){if(n===a.index){let e;2===a.type?e=new X(r,r.nextSibling,this,t):1===a.type?e=new a.ctor(r,a.name,a.strings,this,t):6===a.type&&(e=new st(r,this,t)),this._$AV.push(e),a=i[++o]}n!==a?.index&&(r=V.nextNode(),n++)}return V.currentNode=L,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class X{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=W,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Z(this,t,e),P(t)?t===W||null==t||""===t?(this._$AH!==W&&this._$AR(),this._$AH=W):t!==this._$AH&&t!==q&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>R(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==W&&P(this._$AH)?this._$AA.nextSibling.data=t:this.T(L.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=K.createElement(J(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new Q(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=B.get(t.strings);return void 0===e&&B.set(t.strings,e=new K(t)),e}k(t){R(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const r of t)s===e.length?e.push(i=new X(this.O(N()),this.O(N()),this,this.options)):i=e[s],i._$AI(r),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=A(t).nextSibling;A(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class Y{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,r){this.type=1,this._$AH=W,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=r,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=W}_$AI(t,e=this,i,s){const r=this.strings;let n=!1;if(void 0===r)t=Z(this,t,e,0),n=!P(t)||t!==this._$AH&&t!==q,n&&(this._$AH=t);else{const s=t;let o,a;for(t=r[0],o=0;o<r.length-1;o++)a=Z(this,s[i+o],e,o),a===q&&(a=this._$AH[o]),n||=!P(a)||a!==this._$AH[o],a===W?t=W:t!==W&&(t+=(a??"")+r[o+1]),this._$AH[o]=a}n&&!s&&this.j(t)}j(t){t===W?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class tt extends Y{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===W?void 0:t}}class et extends Y{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==W)}}class it extends Y{constructor(t,e,i,s,r){super(t,e,i,s,r),this.type=5}_$AI(t,e=this){if((t=Z(this,t,e,0)??W)===q)return;const i=this._$AH,s=t===W&&i!==W||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==W&&(i===W||s);s&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class st{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Z(this,t)}}const rt=w.litHtmlPolyfillSupport;rt?.(K,X),(w.litHtmlVersions??=[]).push("3.3.2");const nt=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class ot extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let r=s._$litPart$;if(void 0===r){const t=i?.renderBefore??null;s._$litPart$=r=new X(e.insertBefore(N(),t),t,void 0,i??{})}return r._$AI(t),r})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}}ot._$litElement$=!0,ot.finalized=!0,nt.litElementHydrateSupport?.({LitElement:ot});const at=nt.litElementPolyfillSupport;at?.({LitElement:ot}),(nt.litElementVersions??=[]).push("4.2.2");const ct=t=>{if("number"==typeof t)return t;if(!t)return 0;const e=String(t).split(":").map(Number);return e.some(Number.isNaN)?0:e.reduce((t,e)=>60*t+e,0)},lt=t=>{const e=Math.max(0,Math.ceil(t)),i=Math.floor(e/3600),s=Math.floor(e%3600/60),r=String(e%60).padStart(2,"0");return i?`${i}:${String(s).padStart(2,"0")}:${r}`:`${s}:${r}`},dt=(t,e=Date.now())=>"active"===t.status&&t.finishes_at?Math.max(0,(Date.parse(t.finishes_at)-e)/1e3):"paused"===t.status?t.paused_remaining??0:0,ht={finished:0,active:1,paused:2,cancelled:3},ut=(t,e=Date.now())=>[...t].sort((t,i)=>(ht[t.status]??9)-(ht[i.status]??9)||dt(t,e)-dt(i,e)),mt=(t,e)=>{if("timers"===e.type)return e.timers;const i=e.timer;return"removed"===e.event_type?t.filter(t=>t.timer_id!==i.timer_id):t.some(t=>t.timer_id===i.timer_id)?t.map(t=>t.timer_id===i.timer_id?i:t):[...t,i]},pt=["#C62828","#EF6C00","#F9A825","#2E7D32","#1565C0","#6A1B9A","#00838F","#4E342E"],_t=[{label:"+30 sec",seconds:30},{label:"+1 min",seconds:60},{label:"+5 min",seconds:300},{label:"+10 min",seconds:600},{label:"+15 min",seconds:900},{label:"+30 min",seconds:1800},{label:"+1 hr",seconds:3600}],ft=2,gt=4,bt=16,vt=["unavailable","unknown"];class yt extends ot{static get properties(){return{config:{},_localTimers:{state:!0},_dismissedTimers:{state:!0},_listTimers:{state:!0},_listErrors:{state:!0},_tick:{state:!0},_showForm:{state:!0},_formName:{state:!0},_addTarget:{state:!0}}}constructor(){super(),this._localSeq=0,this._localTimers=this._loadLocalTimers(),this._dismissedTimers=new Map,this._listTimers={},this._listErrors={},this._subscriptions=[],this._subscribedLists=null,this._retryHandle=null,this._pendingCreates=[],this._pendingSeq=0,this._serviceSub=null,this._listStateSigs={},this._showForm=!1,this._resetForm()}static getConfigElement(){return document.createElement("countdown-timer-card-editor")}static getStubConfig(){return{title:"Timers"}}setConfig(t){this.config={...t}}set hass(t){this._hass=t,this._undismissActiveTimers(),this._syncServiceEvents(),this._syncListSubscriptions()}_undismissActiveTimers(){if(!this._dismissedTimers.size)return;let t=!1;this._dismissedTimers.forEach((e,i)=>{const s=this._hass?.states?.[i];if(!s)return;const r="active"===s.state||"paused"===s.state,n="active"===e||"paused"===e;r&&!n?(this._dismissedTimers.delete(i),t=!0):!r&&n&&(this._dismissedTimers.set(i,"idle"),t=!0)}),t&&(this._dismissedTimers=new Map(this._dismissedTimers))}_syncListSubscriptions(){if(!this._hass?.connection)return;const t=this._hass.states||{},e=Object.keys(t).filter(e=>e.startsWith("timer_list.")&&!vt.includes(t[e].state)).sort(),i=[];e.forEach(e=>{const s=t[e].state,r=this._listStateSigs[e];this._listStateSigs[e]=s,void 0!==r&&r!==s&&i.push(e)});const s=e.join("|");s!==this._subscribedLists?(this._subscribedLists=s,this._unsubscribeLists(),this._listTimers={},this._listErrors={},e.forEach(t=>{const e=this._hass.connection.subscribeMessage(e=>this._handleListMessage(t,e),{type:"timer_list/item/subscribe",entity_id:t}).then(e=>(this._clearListError(t),e)).catch(e=>{this._listSubscribeFailed(t,e)});this._subscriptions.push(e)}),this._fetchChangedLists(i)):this._fetchChangedLists(i)}_handleListMessage(t,e){"change"===e.type&&"created"===e.event_type&&e.timer&&this._settlePendingCreate(t,e.timer),this._listTimers={...this._listTimers,[t]:mt(this._listTimers[t]||[],e)}}_fetchChangedLists(t){"function"==typeof this._hass?.callWS&&t.forEach(t=>{this._pendingCreates.some(e=>e.entityId===t)||this._hass.callWS({type:"timer_list/item/list",entity_id:t}).then(e=>{Array.isArray(e?.timers)&&(this._listTimers={...this._listTimers,[t]:e.timers})}).catch(()=>{})})}_syncServiceEvents(){this._hass?.connection?.subscribeEvents&&!this._serviceSub&&(this._serviceSub=this._hass.connection.subscribeEvents(t=>this._handleServiceCall(t.data),"call_service").catch(()=>{this._serviceSub=null}))}_handleServiceCall(t){if("timer_list"!==t?.domain||"create_timer"!==t?.service)return;const e=t.service_data||{},i=e.entity_id??e.target?.entity_id,s=Array.isArray(i)?i:i?[i]:[],r="number"==typeof(n=e.duration)?n:"string"==typeof n?ct(n):n&&"object"==typeof n?86400*(n.days||0)+3600*(n.hours||0)+60*(n.minutes||0)+(n.seconds||0):0;var n;r&&s.length&&new Set(s).forEach(t=>{this._hass?.states?.[t]?.entity_id&&this._addPendingCreate(t,e.name,r)})}_addPendingCreate(t,e,i){const s=Date.now(),r={timer_id:`pending-${s}-${++this._pendingSeq}`,name:"string"==typeof e&&e.trim()?e.trim():null,status:"active",created_duration:i,total_duration:i,created_at:new Date(s).toISOString(),finishes_at:new Date(s+1e3*i).toISOString(),paused_remaining:null,ended_at:null,remaining:i,pending:!0};this._pendingCreates.push({entityId:t,seconds:i,name:r.name,timer:r,at:s}),this._listTimers={...this._listTimers,[t]:[...this._listTimers[t]||[],r]}}_settlePendingCreate(t,e){const i=this._pendingCreates.filter(e=>e.entityId===t),s=i.findIndex(t=>{const s=(t.name||null)===(e.name||null),r=Math.abs(t.seconds-(e.created_duration||0))<=2;return s&&r||r&&1===i.length});if(s<0)return;const[r]=i.splice(s,1);this._pendingCreates=this._pendingCreates.filter(t=>t!==r),this._listTimers={...this._listTimers,[t]:(this._listTimers[t]||[]).filter(t=>t.timer_id!==r.timer.timer_id)}}_prunePendingCreates(){if(!this._pendingCreates.length)return;const t=Date.now()-15e3,e=this._pendingCreates.filter(e=>e.at<t);if(!e.length)return;this._pendingCreates=this._pendingCreates.filter(e=>e.at>=t);const i={...this._listTimers};e.forEach(t=>{i[t.entityId]=(i[t.entityId]||[]).filter(e=>e.timer_id!==t.timer.timer_id)}),this._listTimers=i}_listSubscribeFailed(t,e){console.warn(`timer card: could not load timers from ${t}`,e),this._listErrors={...this._listErrors,[t]:!0},this._retryHandle||(this._retryHandle=setTimeout(()=>{this._retryHandle=null,this._subscribedLists=null,this._syncListSubscriptions()},5e3))}_clearListError(t){if(!this._listErrors[t])return;const e={...this._listErrors};delete e[t],this._listErrors=e}_unsubscribeLists(){this._subscriptions.forEach(t=>t.then(t=>{"function"==typeof t&&t()}).catch(()=>{})),this._subscriptions=[]}connectedCallback(){super.connectedCallback(),this._tick=Date.now(),this._interval=setInterval(()=>{this._checkLocalFinished(),this._tick=Date.now(),this._prunePendingCreates()},1e3),this._syncServiceEvents(),this._syncListSubscriptions()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._interval),clearTimeout(this._retryHandle),this._retryHandle=null,this._unsubscribeLists(),this._serviceSub&&(this._serviceSub.then(t=>{"function"==typeof t&&t()}).catch(()=>{}),this._serviceSub=null),this._subscribedLists=null,this._listStateSigs={},this._pendingCreates=[]}_now(){return this._tick||Date.now()}_colorFor(t){let e=0;for(const i of t||"")e=31*e+i.charCodeAt(0)|0;return pt[Math.abs(e)%pt.length]}_supports(t,e){return((t.attributes?.supported_features||0)&e)===e}_stateName(t){return t.attributes?.friendly_name||t.entity_id}_timerEntities(){const t=this._hass?.states||{};return Object.keys(t).filter(e=>e.startsWith("timer.")&&!vt.includes(t[e].state)&&!this._dismissedTimers.has(e)).sort((e,i)=>this._stateName(t[e]).localeCompare(this._stateName(t[i]))).map(e=>t[e])}_listGroups(){const t=this._hass?.states||{},e=this._now();return Object.keys(t).filter(e=>e.startsWith("timer_list.")&&!vt.includes(t[e].state)).sort((e,i)=>this._stateName(t[e]).localeCompare(this._stateName(t[i]))).map(i=>({state:t[i],timers:ut((this._listTimers[i]||[]).filter(t=>((t,e=Date.now())=>"active"===t.status||"paused"===t.status||"finished"===t.status&&null!=t.ended_at&&e-Date.parse(t.ended_at)<3e5)(t,e)),e)})).filter(t=>t.timers.length>0)}_loadLocalTimers(){try{const t=JSON.parse(localStorage.getItem("countdown-timer-card-timers")||"[]");return Array.isArray(t)?t.filter(t=>t&&"number"==typeof t.duration&&t.duration>0).map(t=>({...t,id:t.id||this._newLocalId(),name:"string"==typeof t.name?t.name:"",remaining:"number"==typeof t.remaining?t.remaining:t.duration,status:["stopped","running","paused","finished"].includes(t.status)?t.status:"stopped",startedAt:"number"==typeof t.startedAt?t.startedAt:null,pausedRemaining:"number"==typeof t.pausedRemaining?t.pausedRemaining:null})):[]}catch{return[]}}_saveLocalTimers(){try{localStorage.setItem("countdown-timer-card-timers",JSON.stringify(this._localTimers))}catch{}}_newLocalId(){return`local-${Date.now()}-${++this._localSeq}`}_updateLocal(t,e){this._localTimers=this._localTimers.map(i=>i.id===t?e(i):i),this._saveLocalTimers()}_localRemaining(t){if("finished"===t.status)return 0;if("stopped"===t.status)return t.duration;if("paused"===t.status)return Math.max(0,t.pausedRemaining||0);const e=(Date.now()-t.startedAt)/1e3;return Math.max(0,t.remaining-e)}_localPct(t){const e=this._localRemaining(t);return t.duration>0?Math.max(0,Math.min(100,e/t.duration*100)):0}_checkLocalFinished(){const t=Date.now();let e=!1;const i=this._localTimers.map(i=>"running"===i.status&&null!=i.startedAt&&i.remaining-(t-i.startedAt)/1e3<=0?(e=!0,{...i,status:"finished",remaining:0,startedAt:null,pausedRemaining:null}):i);e&&(this._localTimers=i,this._saveLocalTimers())}_startLocal(t){this._updateLocal(t,t=>{const e="paused"===t.status&&null!=t.pausedRemaining?t.pausedRemaining:t.duration;return{...t,status:"running",remaining:e,startedAt:Date.now(),pausedRemaining:null}})}_pauseLocal(t){this._updateLocal(t,t=>({...t,pausedRemaining:Math.max(0,this._localRemaining(t)),status:"paused",startedAt:null}))}_removeLocalTimer(t){this._localTimers=this._localTimers.filter(e=>e.id!==t),this._saveLocalTimers()}_addLocalTime(t,e){this._updateLocal(t,t=>{const i=t.duration+e;return"paused"===t.status?{...t,duration:i,pausedRemaining:(t.pausedRemaining||0)+e}:"running"===t.status?{...t,duration:i,remaining:t.remaining+e}:{...t,duration:i,remaining:(t.remaining||t.duration)+e}})}_renderLocalTimer(t){const e=this._localRemaining(t),i=this._localPct(t),s=t.name||lt(t.duration),r=this._colorFor(s),n="paused"===t.status,o="finished"===t.status,a="running"===t.status;return this._renderRow({name:s,paused:n,finished:o,rem:e,pct:i,color:r,actions:j`
        ${o?j`
          <button class="tbtn remove" title="Remove"
                  @click=${()=>this._removeLocalTimer(t.id)}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        `:a?j`
          <button class="tbtn pause" title="Pause"
                  @click=${()=>this._pauseLocal(t.id)}>
            <ha-icon icon="mdi:pause"></ha-icon>
          </button>
          <button class="tbtn remove" title="Remove"
                  @click=${()=>this._removeLocalTimer(t.id)}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        `:n?j`
          <button class="tbtn play" title="Resume"
                  @click=${()=>this._startLocal(t.id)} style="color:${r}">
            <ha-icon icon="mdi:play"></ha-icon>
          </button>
          <button class="tbtn remove" title="Remove"
                  @click=${()=>this._removeLocalTimer(t.id)}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        `:j`
          <button class="tbtn play" title="Start"
                  @click=${()=>this._startLocal(t.id)} style="color:${r}">
            <ha-icon icon="mdi:play"></ha-icon>
          </button>
          <button class="tbtn remove" title="Remove"
                  @click=${()=>this._removeLocalTimer(t.id)}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        `}
      `,onAddTime:a||n?()=>this._openAddTime({kind:"local",id:t.id,name:s}):null})}_callTimer(t,e){this._hass.callService("timer",t,{},{entity_id:e}).catch(t=>console.error("timer card:",t))}_dismissTimer(t){const e=this._hass?.states?.[t]?.state;this._dismissedTimers=new Map(this._dismissedTimers).set(t,e),this._callTimer("cancel",t)}_callList(t,e,i){this._hass.callService("timer_list",t,{timer_id:i},{entity_id:e}).catch(t=>console.error("timer card:",t))}_removeListTimer(t,e,i){const s=this._listTimers[t]||[];this._listTimers={...this._listTimers,[t]:s.filter(t=>t.timer_id!==e)},this._hass.callService("timer_list",i,{timer_id:e},{entity_id:t}).catch(i=>{console.error("timer card:",i);const r=this._listTimers[t]||[];this._listTimers={...this._listTimers,[t]:r.some(t=>t.timer_id===e)?r:[...r,...s.filter(t=>t.timer_id===e)]}})}_resetForm(){this._formName="",this._addTarget=null}_openNew(){this._resetForm(),this._showForm=!0}_openAddTime(t){this._resetForm(),this._addTarget=t,this._showForm=!0}_createTimer(t){if(!t||this._addTarget)return;const e=this._formName.trim(),i={id:this._newLocalId(),name:e,duration:t,remaining:t,status:"running",startedAt:Date.now(),pausedRemaining:null};this._localTimers=[...this._localTimers,i],this._saveLocalTimers(),this._showForm=!1}_addTime(t){const e=this._addTarget;if(!t||!e)return;if(this._showForm=!1,"local"===e.kind)return void this._addLocalTime(e.id,t);const i={hours:Math.floor(t/3600),minutes:Math.floor(t%3600/60),seconds:t%60};("timer"===e.kind?this._hass.callService("timer","change",{duration:i},{entity_id:e.entityId}):this._hass.callService("timer_list","add_time",{timer_id:e.timerId,duration:i},{entity_id:e.entityId})).catch(t=>console.error("timer card:",t))}_closeForm(){this._showForm=!1}render(){if(!this.config)return j``;const t=this._localTimers,e=this._timerEntities(),i=this._listGroups(),s=t.length>0||e.length>0||i.length>0,r=!0!==this.config.hide_create;return j`
      <ha-card>
        ${!1!==this.config.title||r?j`
          <div class="hdr">
            ${!1!==this.config.title?j`<span>${this.config.title||"Timers"}</span>`:j`<span></span>`}
            ${r?j`
              <button class="add-icon" @click=${this._openNew} title="New Timer">
                <ha-icon icon="mdi:plus"></ha-icon>
              </button>
            `:W}
          </div>
        `:W}

        <div class="list">
          ${t.map(t=>this._renderLocalTimer(t))}
          ${e.map(t=>this._renderTimerEntity(t))}

          ${i.map(t=>j`
            <div class="group">
              <ha-icon icon="mdi:timer-multiple-outline"></ha-icon>
              <span>${this._stateName(t.state)}</span>
            </div>
            ${t.timers.map(e=>this._renderListTimer(t.state,e))}
          `)}

          ${s?W:j`<div class="empty">No timers yet — tap + to add one.</div>`}
        </div>

        ${this._showForm?j`
          <div class="overlay" @click=${this._closeForm}></div>
          <div class="dialog">
            ${this._renderForm()}
          </div>
        `:W}
      </ha-card>
    `}_renderTimerEntity(t){const e=((t,e=Date.now())=>{const i=t.attributes||{};if("active"===t.state&&i.finishes_at){const t=Date.parse(i.finishes_at);if(!Number.isNaN(t))return Math.max(0,(t-e)/1e3)}return"idle"===t.state?ct(i.duration??i.remaining):ct(i.remaining)})(t,this._now()),i=ct(t.attributes?.duration),s=i>0?Math.max(0,Math.min(100,e/i*100)):0,r=this._stateName(t),n=this._colorFor(r),o="paused"===t.state,a="active"===t.state,c=a||o||i>0;return this._renderRow({name:r,paused:o,finished:!1,rem:e,pct:s,color:n,actions:j`
        ${a?j`
          <button class="tbtn pause" @click=${()=>this._callTimer("pause",t.entity_id)} title="Pause">
            <ha-icon icon="mdi:pause"></ha-icon>
          </button>
        `:j`
          <button class="tbtn play" ?disabled=${!c}
                  @click=${()=>this._callTimer("start",t.entity_id)}
                  title=${o?"Resume":"Start"} style="color:${n}">
            <ha-icon icon="mdi:play"></ha-icon>
          </button>
        `}
        <button class="tbtn remove" @click=${()=>this._dismissTimer(t.entity_id)} title="Remove">
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      `,onAddTime:a||o?()=>this._openAddTime({kind:"timer",entityId:t.entity_id,name:r}):null})}_renderListTimer(t,e){const i=this._now(),s=dt(e,i),r=e.total_duration||e.created_duration||0,n=r>0?Math.max(0,Math.min(100,s/r*100)):0,o="finished"===e.status,a="paused"===e.status,c=this._supports(t,ft),l=this._supports(t,gt),d=this._supports(t,bt),h=e.name||lt(e.created_duration),u=this._colorFor(h);return!0===e.pending?this._renderRow({name:h,paused:!1,finished:!1,pending:!0,rem:s,pct:n,color:u,actions:W}):this._renderRow({name:h,paused:a,finished:o,rem:s,pct:n,color:u,actions:j`
        ${o?d?j`
              <button class="tbtn remove" title="Remove"
                      @click=${()=>this._removeListTimer(t.entity_id,e.timer_id,"remove_timer")}>
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
            `:W:j`
              ${c?j`
                <button class="tbtn ${a?"play":"pause"}" title=${a?"Resume":"Pause"}
                        style=${a?`color:${u}`:""}
                        @click=${()=>this._callList(a?"unpause_timer":"pause_timer",t.entity_id,e.timer_id)}>
                  <ha-icon icon=${a?"mdi:play":"mdi:pause"}></ha-icon>
                </button>
              `:W}
              ${l?j`
                <button class="tbtn remove" title="Cancel"
                        @click=${()=>this._removeListTimer(t.entity_id,e.timer_id,"cancel_timer")}>
                  <ha-icon icon="mdi:close"></ha-icon>
                </button>
              `:W}
            `}
      `,onAddTime:"active"===e.status||a?()=>this._openAddTime({kind:"list",entityId:t.entity_id,timerId:e.timer_id,name:h}):null})}_renderRow({name:t,paused:e,finished:i,pending:s,rem:r,pct:n,color:o,actions:a,onAddTime:c}){return j`
      <div class="timer-row ${i?"finished":""}" style="--tc:${o}">
        <div class="timer-progress" style="width:${n}%; background:${o}${i?"":"33"}"></div>
        <div class="timer-content">
          <div class="timer-info">
            <div class="timer-name">
              ${t}
              ${s?j`<span class="tag">starting…</span>`:W}
              ${e?j`<span class="tag">paused</span>`:W}
            </div>
            <div class="timer-display ${i?"blink":""}" style="color:${i?o:""}">${i?"Done!":lt(r)}</div>
          </div>
          <div class="timer-actions">
            ${c?j`
              <button class="tbtn add" title="Add time" @click=${c}>
                <ha-icon icon="mdi:plus"></ha-icon>
              </button>
            `:W}
            ${a}
          </div>
        </div>
      </div>
    `}_renderForm(){return this._addTarget?this._renderAddTimeForm():this._renderNewTimerForm()}_renderAddTimeForm(){const t=this._addTarget;return j`
      <div class="fh">
        <button class="ib" @click=${this._closeForm}>✕</button>
        <span class="ftit">Add Time</span>
        <span></span>
      </div>

      <div class="fl">Timer</div>
      <div class="inp-row">
        <span class="ni target">${t.name}</span>
      </div>

      <div class="fl">Add</div>
      <div class="quick-grid">
        ${_t.map(t=>j`
          <button class="quick-btn" @click=${()=>this._addTime(t.seconds)}>
            ${t.label}
          </button>
        `)}
      </div>
    `}_renderNewTimerForm(){return j`
      <div class="fh">
        <button class="ib" @click=${this._closeForm}>✕</button>
        <span class="ftit">New Timer</span>
        <span></span>
      </div>

      <div class="fl">Name <span style="font-weight:400;opacity:.6">(optional)</span></div>
      <div class="inp-row">
        <input type="text" class="ni" placeholder="e.g. Laundry, Pizza, Workout"
               .value=${this._formName}
               @input=${t=>{this._formName=t.target.value}}>
      </div>

      <div class="fl">Duration</div>
      <div class="quick-grid">
        ${_t.map(t=>j`
          <button class="quick-btn" @click=${()=>this._createTimer(t.seconds)}>
            ${t.label}
          </button>
        `)}
      </div>
    `}static get styles(){return n`
      :host {
        display: block;
        --a: var(--primary-color, #1976D2);
        --bg: var(--card-background-color, #fff);
        --t1: var(--primary-text-color, #333);
        --t2: var(--secondary-text-color, #888);
        --sf: var(--secondary-background-color, #f5f5f5);
      }
      ha-card { overflow: visible; position: relative; min-height: 100%; }
      .hdr {
        display: flex; align-items: center; justify-content: space-between;
        padding: 12px 16px 8px; font-size: 1.2em; font-weight: 500; color: var(--t1);
      }
      .add-icon {
        display: flex; align-items: center; justify-content: center;
        width: 36px; height: 36px; border-radius: 50%;
        border: none; cursor: pointer; font-family: inherit;
        background: var(--a); color: #fff;
        --mdc-icon-size: 22px;
        transition: opacity .15s;
      }
      .add-icon:hover { opacity: .85; }
      .list { padding: 0 16px 8px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
      .empty { padding: 32px; text-align: center; color: var(--t2); font-style: italic; }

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
      .tbtn.add { color: var(--a); }
      .tbtn.add:hover { background: rgba(25,118,210,.12); }
      .tbtn.remove:hover { background: #FFEBEE; color: #C62828; }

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
      .ni::placeholder { color: var(--t2); }
      .target { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

      /* Quick durations */
      .quick-grid {
        display: grid; grid-template-columns: 1fr 1fr; gap: 10px;
      }
      .quick-btn {
        padding: 14px 12px; border-radius: 12px;
        border: 1px solid var(--sf); background: var(--sf);
        font-size: 1em; font-weight: 600; cursor: pointer;
        color: var(--t1); font-family: inherit; transition: .15s;
      }
      .quick-btn:hover { border-color: var(--a); color: var(--a); }
    `}getCardSize(){const t=this._hass?.states||{},e=e=>Object.keys(t).filter(i=>i.startsWith(e)&&!vt.includes(t[i].state)).length;return 2+(this._localTimers?.length||0)+e("timer.")+e("timer_list.")}}class $t extends ot{static get properties(){return{_config:{state:!0}}}setConfig(t){this._config={...t}}set hass(t){this._hass=t}_fire(){this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this._config},bubbles:!0,composed:!0}))}render(){return this._config?j`
      <div class="editor">
        <div class="fld">
          <label>Card Title</label>
          <input type="text" .value=${this._config.title||"Timers"}
                 @input=${t=>{this._config={...this._config,title:t.target.value||"Timers"},this._fire()}}>
        </div>
        <label class="chk">
          <input type="checkbox" .checked=${!0===this._config.hide_create}
                 @change=${t=>{this._config={...this._config,hide_create:t.target.checked},this._fire()}}>
          Hide the add (+) button
        </label>
        <p class="note">The card automatically shows every timer and timer list entity in Home Assistant. The + button creates quick timers stored in this browser.</p>
      </div>
    `:j``}static get styles(){return n`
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
    `}}customElements.get("countdown-timer-card")?console.warn("Countdown Timer Card: another copy of countdown-timer-card is already registered. Remove the duplicate Lovelace resource (for example the old ha-countdown-card repository) so this version can load."):(customElements.define("countdown-timer-card",yt),customElements.define("countdown-timer-card-editor",$t)),window.customCards=window.customCards||[],window.customCards.some(t=>"countdown-timer-card"===t.type)||window.customCards.push({type:"countdown-timer-card",name:"Countdown Timer Card",description:"Automatically shows every timer and timer list in Home Assistant",preview:!0}),console.info("Countdown Timer Card 2.0.8 loaded");
