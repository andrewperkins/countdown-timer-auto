/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let r=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}};const a=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new r(s,t,i)},o=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new r("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:n,defineProperty:c,getOwnPropertyDescriptor:l,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:p}=Object,u=globalThis,m=u.trustedTypes,_=m?m.emptyScript:"",f=u.reactiveElementPolyfillSupport,g=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?_:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},b=(t,e)=>!n(t,e),y={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:b};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=y){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&c(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:r}=l(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const a=s?.call(this);r?.call(this,e),this.requestUpdate(t,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??y}static _$Ei(){if(this.hasOwnProperty(g("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(g("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(g("properties"))){const t=this.properties,e=[...d(t),...h(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(o(t))}else void 0!==t&&e.push(o(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),r=t.litNonce;void 0!==r&&s.setAttribute("nonce",r),s.textContent=e.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const r=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(e,i.type);this._$Em=t,null==r?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),r="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=s;const a=r.fromAttribute(e,t.type);this[s]=a??this._$Ej?.get(s)??a,this._$Em=null}}requestUpdate(t,e,i,s=!1,r){if(void 0!==t){const a=this.constructor;if(!1===s&&(r=this[t]),i??=a.getPropertyOptions(t),!((i.hasChanged??b)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:r},a){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),!0!==r||void 0!==a)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[g("elementProperties")]=new Map,w[g("finalized")]=new Map,f?.({ReactiveElement:w}),(u.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const $=globalThis,x=t=>t,k=$.trustedTypes,T=k?k.createPolicy("lit-html",{createHTML:t=>t}):void 0,A="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,D="?"+S,M=`<${D}>`,E=document,C=()=>E.createComment(""),F=t=>null===t||"object"!=typeof t&&"function"!=typeof t,z=Array.isArray,P="[ \t\n\f\r]",N=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,L=/-->/g,R=/>/g,Y=RegExp(`>|${P}(?:([^\\s"'>=/]+)(${P}*=${P}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),I=/'/g,H=/"/g,O=/^(?:script|style|textarea|title)$/i,U=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),j=Symbol.for("lit-noChange"),W=Symbol.for("lit-nothing"),B=new WeakMap,q=E.createTreeWalker(E,129);function V(t,e){if(!z(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==T?T.createHTML(e):e}const J=(t,e)=>{const i=t.length-1,s=[];let r,a=2===e?"<svg>":3===e?"<math>":"",o=N;for(let e=0;e<i;e++){const i=t[e];let n,c,l=-1,d=0;for(;d<i.length&&(o.lastIndex=d,c=o.exec(i),null!==c);)d=o.lastIndex,o===N?"!--"===c[1]?o=L:void 0!==c[1]?o=R:void 0!==c[2]?(O.test(c[2])&&(r=RegExp("</"+c[2],"g")),o=Y):void 0!==c[3]&&(o=Y):o===Y?">"===c[0]?(o=r??N,l=-1):void 0===c[1]?l=-2:(l=o.lastIndex-c[2].length,n=c[1],o=void 0===c[3]?Y:'"'===c[3]?H:I):o===H||o===I?o=Y:o===L||o===R?o=N:(o=Y,r=void 0);const h=o===Y&&t[e+1].startsWith("/>")?" ":"";a+=o===N?i+M:l>=0?(s.push(n),i.slice(0,l)+A+i.slice(l)+S+h):i+S+(-2===l?e:h)}return[V(t,a+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class K{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let r=0,a=0;const o=t.length-1,n=this.parts,[c,l]=J(t,e);if(this.el=K.createElement(c,i),q.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=q.nextNode())&&n.length<o;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(A)){const e=l[a++],i=s.getAttribute(t).split(S),o=/([.?@])?(.*)/.exec(e);n.push({type:1,index:r,name:o[2],strings:i,ctor:"."===o[1]?tt:"?"===o[1]?et:"@"===o[1]?it:X}),s.removeAttribute(t)}else t.startsWith(S)&&(n.push({type:6,index:r}),s.removeAttribute(t));if(O.test(s.tagName)){const t=s.textContent.split(S),e=t.length-1;if(e>0){s.textContent=k?k.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],C()),q.nextNode(),n.push({type:2,index:++r});s.append(t[e],C())}}}else if(8===s.nodeType)if(s.data===D)n.push({type:2,index:r});else{let t=-1;for(;-1!==(t=s.data.indexOf(S,t+1));)n.push({type:7,index:r}),t+=S.length-1}r++}}static createElement(t,e){const i=E.createElement("template");return i.innerHTML=t,i}}function G(t,e,i=t,s){if(e===j)return e;let r=void 0!==s?i._$Co?.[s]:i._$Cl;const a=F(e)?void 0:e._$litDirective$;return r?.constructor!==a&&(r?._$AO?.(!1),void 0===a?r=void 0:(r=new a(t),r._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=r:i._$Cl=r),void 0!==r&&(e=G(t,r._$AS(t,e.values),r,s)),e}class Z{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??E).importNode(e,!0);q.currentNode=s;let r=q.nextNode(),a=0,o=0,n=i[0];for(;void 0!==n;){if(a===n.index){let e;2===n.type?e=new Q(r,r.nextSibling,this,t):1===n.type?e=new n.ctor(r,n.name,n.strings,this,t):6===n.type&&(e=new st(r,this,t)),this._$AV.push(e),n=i[++o]}a!==n?.index&&(r=q.nextNode(),a++)}return q.currentNode=E,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=W,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=G(this,t,e),F(t)?t===W||null==t||""===t?(this._$AH!==W&&this._$AR(),this._$AH=W):t!==this._$AH&&t!==j&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>z(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==W&&F(this._$AH)?this._$AA.nextSibling.data=t:this.T(E.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=K.createElement(V(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new Z(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=B.get(t.strings);return void 0===e&&B.set(t.strings,e=new K(t)),e}k(t){z(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const r of t)s===e.length?e.push(i=new Q(this.O(C()),this.O(C()),this,this.options)):i=e[s],i._$AI(r),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=x(t).nextSibling;x(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class X{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,r){this.type=1,this._$AH=W,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=r,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=W}_$AI(t,e=this,i,s){const r=this.strings;let a=!1;if(void 0===r)t=G(this,t,e,0),a=!F(t)||t!==this._$AH&&t!==j,a&&(this._$AH=t);else{const s=t;let o,n;for(t=r[0],o=0;o<r.length-1;o++)n=G(this,s[i+o],e,o),n===j&&(n=this._$AH[o]),a||=!F(n)||n!==this._$AH[o],n===W?t=W:t!==W&&(t+=(n??"")+r[o+1]),this._$AH[o]=n}a&&!s&&this.j(t)}j(t){t===W?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class tt extends X{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===W?void 0:t}}class et extends X{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==W)}}class it extends X{constructor(t,e,i,s,r){super(t,e,i,s,r),this.type=5}_$AI(t,e=this){if((t=G(this,t,e,0)??W)===j)return;const i=this._$AH,s=t===W&&i!==W||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==W&&(i===W||s);s&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class st{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){G(this,t)}}const rt=$.litHtmlPolyfillSupport;rt?.(K,Q),($.litHtmlVersions??=[]).push("3.3.2");const at=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class ot extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let r=s._$litPart$;if(void 0===r){const t=i?.renderBefore??null;s._$litPart$=r=new Q(e.insertBefore(C(),t),t,void 0,i??{})}return r._$AI(t),r})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return j}}ot._$litElement$=!0,ot.finalized=!0,at.litElementHydrateSupport?.({LitElement:ot});const nt=at.litElementPolyfillSupport;nt?.({LitElement:ot}),(at.litElementVersions??=[]).push("4.2.2");const ct=864e5,lt=["#C62828","#EF6C00","#F9A825","#2E7D32","#1565C0","#6A1B9A","#00838F","#4E342E"],dt=["calendar","cake","party-popper","airplane","home","car","gift","heart","ring","baby-carriage","school","briefcase","palm-tree","snowflake","star","trophy","music","paw"],ht=t=>class extends t{_resetForm(){const t=new Date;this._formName="",this._formIcon="calendar",this._formColor=lt[0],this._formType="event",this._formRecurring="never",this._calY=t.getFullYear(),this._calM=t.getMonth(),this._calD=t.getDate(),this._calView="days",this._formHour="",this._formMinute="",this._formWaze="",this._emojiOpen=!1}_loadEventIntoForm(t){const e=t.date.split(" "),[i,s,r]=e[0].split("-").map(Number);if(this._formName=t.name,this._formIcon=t.icon||"calendar",this._formColor=t.color||lt[0],this._formType=t.type||"event",this._formRecurring=!0===t.recurring?"yearly":t.recurring||"never",this._calY=i,this._calM=s-1,this._calD=r,e[1]){const[t,i]=e[1].split(":");this._formHour=t||"",this._formMinute=i||""}else this._formHour="",this._formMinute="";this._formWaze=t.waze_entity||"",this._calView="days",this._emojiOpen=!1}_buildEventFromForm(){if(!this._formName.trim())return null;const t=String(this._calM+1).padStart(2,"0"),e=String(this._calD).padStart(2,"0"),i=""!==this._formHour&&""!==this._formMinute?`${this._calY}-${t}-${e} ${String(this._formHour).padStart(2,"0")}:${String(this._formMinute).padStart(2,"0")}`:`${this._calY}-${t}-${e}`,s={name:this._formName.trim(),date:i,icon:this._formIcon,color:this._formColor,type:this._formType,recurring:"never"!==this._formRecurring&&this._formRecurring};return this._formWaze&&this._formWaze.trim()&&(s.waze_entity=this._formWaze.trim()),s}_dim(t,e){return new Date(t,e+1,0).getDate()}_fdw(t,e){return new Date(t,e,1).getDay()}_prevM(){0===this._calM?(this._calM=11,this._calY--):this._calM--;const t=this._dim(this._calY,this._calM);this._calD>t&&(this._calD=t)}_nextM(){11===this._calM?(this._calM=0,this._calY++):this._calM++;const t=this._dim(this._calY,this._calM);this._calD>t&&(this._calD=t)}_renderDayPicker(t){const e=this._calY,i=this._calM,s=this._dim(e,i),r=this._fdw(e,i),a=new Date(e,i).toLocaleDateString(navigator.language,{month:"long"}),o=Array.from({length:r},()=>null),n=Array.from({length:s},(t,e)=>e+1),c=[...o,...n];return U`
      <div class="calh">
        <div class="calh-btns">
          <button class="calm-btn" @click=${()=>{this._calView="months"}}>${a}</button>
          <button class="calm-btn" @click=${()=>{this._calView="years"}}>${e}</button>
        </div>
      </div>
      <div class="calw">${["S","M","T","W","T","F","S"].map(t=>U`<span>${t}</span>`)}</div>
      <div class="calg">
        ${c.map(s=>null===s?U`<span class="calc"></span>`:U`<button class="calc ${s===this._calD?"sel":""} ${(s=>t.getFullYear()===e&&t.getMonth()===i&&t.getDate()===s)(s)?"tod":""}"
              @click=${()=>{this._calD=s}}>${s}</button>`)}
      </div>
    `}_renderMonthPicker(){const t=Array.from({length:12},(t,e)=>new Date(2e3,e).toLocaleDateString(navigator.language,{month:"short"}));return U`
      <div class="calh">
        <button class="calm-btn" @click=${()=>{this._calView="years"}}>${this._calY}</button>
      </div>
      <div class="month-grid">
        ${t.map((t,e)=>U`
          <button class="month-cell ${e===this._calM?"sel":""}"
                  @click=${()=>{this._calM=e,this._calView="days";const t=this._dim(this._calY,this._calM);this._calD>t&&(this._calD=t)}}>${t}</button>
        `)}
      </div>
    `}_renderYearPicker(){const t=12*Math.floor(this._calY/12)-1,e=Array.from({length:16},(e,i)=>t+i),i=(new Date).getFullYear();return U`
      <div class="calh">
        <span class="calm">${t+1} \u2013 ${t+14}</span>
        <div class="caln">
          <button class="calb" @click=${()=>{this._calY-=12}}>&#8249;</button>
          <button class="calb" @click=${()=>{this._calY+=12}}>&#8250;</button>
        </div>
      </div>
      <div class="year-grid">
        ${e.map(t=>U`
          <button class="year-cell ${t===this._calY?"sel":""} ${t===i?"tod":""}"
                  @click=${()=>{this._calY=t,this._calView="months"}}>${t}</button>
        `)}
      </div>
    `}_renderFormBody(t,e,i,s){const r=new Date;return U`
      <div class="fh">
        <button class="ib" @click=${s} aria-label="Close">✕</button>
        <span class="ftit">${t?"Edit Countdown":"New Countdown"}</span>
        <button class="savlnk" @click=${e} ?disabled=${!this._formName.trim()}>Save</button>
      </div>

      <div class="fl">Title</div>
      <div class="tr">
        <input type="text" class="ni" placeholder="Name your countdown"
               .value=${this._formName}
               @input=${t=>{this._formName=t.target.value}}>
      </div>

      <div class="fl">Icon</div>
      <div class="icon-grid">
        ${dt.map(t=>U`
          <button class="icon-opt ${t===this._formIcon?"sel":""}"
                  aria-label=${t}
                  @click=${()=>{this._formIcon=t}}>
            <ha-icon .icon=${`mdi:${t}`}></ha-icon>
          </button>
        `)}
      </div>

      <div class="fl">Pick a date</div>
      <div class="cal">
        ${"years"===this._calView?this._renderYearPicker():"months"===this._calView?this._renderMonthPicker():this._renderDayPicker(r)}
      </div>

      <div class="fl">Time <span style="font-weight:400;opacity:.6">(optional)</span></div>
      <div class="time-row">
        <input type="number" class="time-inp" min="0" max="23" placeholder="HH"
               .value=${this._formHour}
               @input=${t=>{this._formHour=t.target.value}}>
        <span class="time-sep">:</span>
        <input type="number" class="time-inp" min="0" max="59" placeholder="MM"
               .value=${this._formMinute}
               @input=${t=>{this._formMinute=t.target.value}}>
        ${""!==this._formHour?U`
          <button class="time-clear" aria-label="Clear time" @click=${()=>{this._formHour="",this._formMinute=""}}>✕</button>
        `:""}
      </div>

      <div class="fl">Pick a color</div>
      <div class="colr">
        ${lt.map(t=>U`
          <button class="cdot ${t===this._formColor?"sel":""}"
                  style="background:${t}"
                  aria-label="Select color"
                  @click=${()=>{this._formColor=t}}></button>
        `)}
      </div>

      <div class="fl">Repeat</div>
      <div class="tg tg-wrap">
        ${["never","daily","weekly","monthly","yearly"].map(t=>U`
          <button class="tb ${this._formRecurring===t?"on":""}"
                  @click=${()=>{this._formRecurring=t}}>${t[0].toUpperCase()+t.slice(1)}</button>
        `)}
      </div>

      <div class="fl">Waze Travel Time <span style="font-weight:400;opacity:.6">(optional)</span></div>
      <div class="tr">
        <ha-icon icon="mdi:car" style="--mdc-icon-size:20px;color:var(--t2,var(--secondary-text-color,#888));margin-right:4px"></ha-icon>
        <input type="text" class="ni" placeholder="sensor.waze_home_to_work"
               .value=${this._formWaze||""}
               @input=${t=>{this._formWaze=t.target.value}}>
        ${this._formWaze?U`
          <button class="time-clear" aria-label="Clear" @click=${()=>{this._formWaze=""}}>✕</button>
        `:""}
      </div>

      <button class="savbtn" @click=${e} ?disabled=${!this._formName.trim()}>Save</button>

      ${t?U`
        <button class="delbtn" @click=${i}>Delete this countdown</button>
      `:W}
    `}},pt=a`
  /* Form header */
  .fh {
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 0 12px; position: sticky; top: 0;
    background: var(--bg, var(--card-background-color, #fff)); z-index: 1;
  }
  .ftit { font-weight: 600; font-size: 1.05em; }
  .ib {
    background: none; border: none; cursor: pointer; font-size: 1em;
    padding: 4px 8px; border-radius: 6px; font-family: inherit;
    color: var(--t2, var(--secondary-text-color, #888));
  }
  .ib:hover { background: rgba(0,0,0,.06); }
  .savlnk {
    background: none; border: none; font-size: .95em; font-weight: 600;
    cursor: pointer; padding: 4px 8px; font-family: inherit;
    color: var(--a, var(--primary-color, #1976D2));
  }
  .savlnk:disabled { opacity: .3; cursor: default; }

  .fl {
    font-size: .8em; font-weight: 600;
    color: var(--t2, var(--secondary-text-color, #888));
    margin: 16px 0 8px; text-transform: capitalize;
  }

  /* Title row */
  .tr {
    display: flex; align-items: center; gap: 8px;
    background: var(--sf, var(--secondary-background-color, #f5f5f5));
    border-radius: 12px; padding: 8px 12px;
  }
  .emb { font-size: 1.6em; background: none; border: none; cursor: pointer; padding: 2px; line-height: 1; }

  /* Icon grid */
  .icon-grid {
    display: grid; grid-template-columns: repeat(6, 1fr); gap: 4px;
    padding: 8px;
    background: var(--sf, var(--secondary-background-color, #f5f5f5));
    border-radius: 12px;
  }
  .icon-opt {
    display: flex; align-items: center; justify-content: center;
    background: none; border: 2px solid transparent;
    border-radius: 8px; padding: 8px; cursor: pointer;
    color: var(--t2, var(--secondary-text-color, #888));
    transition: .15s;
  }
  .icon-opt:hover { background: rgba(0,0,0,.06); }
  .icon-opt.sel {
    border-color: var(--a, var(--primary-color, #1976D2));
    color: var(--a, var(--primary-color, #1976D2));
    background: rgba(25,118,210,.08);
  }
  .icon-opt ha-icon { --mdc-icon-size: 20px; }
  .ni {
    flex: 1; border: none; background: transparent; font-size: 1em;
    color: var(--t1, var(--primary-text-color, #333));
    outline: none; font-family: inherit;
  }
  .ni::placeholder { color: var(--t2, var(--secondary-text-color, #aaa)); }



  /* Calendar */
  .cal {
    background: var(--sf, var(--secondary-background-color, #f5f5f5));
    border-radius: 12px; padding: 12px;
  }
  .calh { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
  .calm { font-weight: 600; font-size: .95em; text-transform: capitalize; }
  .caln { display: flex; gap: 8px; }
  .calb {
    background: none; border: none; font-size: 1.3em; cursor: pointer;
    color: var(--a, var(--primary-color, #1976D2)); padding: 0 6px; font-family: inherit;
  }
  .calw {
    display: grid; grid-template-columns: repeat(7, 1fr);
    text-align: center; font-size: .7em; font-weight: 600;
    color: var(--t2, var(--secondary-text-color, #888));
    margin-bottom: 4px; text-transform: uppercase;
  }
  .calg { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; text-align: center; }
  .calc {
    aspect-ratio: 1; display: flex; align-items: center; justify-content: center;
    border: none; background: none; border-radius: 50%;
    font-size: .85em; cursor: pointer;
    color: var(--t1, var(--primary-text-color, #333));
    font-family: inherit; transition: background .1s;
  }
  .calc:hover:not(.empty) { background: rgba(0,0,0,.06); }
  .calc.tod { color: var(--a, var(--primary-color, #1976D2)); font-weight: 700; }
  .calc.sel { background: var(--a, var(--primary-color, #1976D2)); color: #fff; font-weight: 700; }

  /* Month picker */
  .month-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
  .month-cell {
    padding: 10px 4px; border: none; background: none; border-radius: 8px;
    font-size: .85em; cursor: pointer; text-transform: capitalize;
    color: var(--t1, var(--primary-text-color, #333));
    font-family: inherit; transition: background .1s;
  }
  .month-cell:hover { background: rgba(0,0,0,.06); }
  .month-cell.sel { background: var(--a, var(--primary-color, #1976D2)); color: #fff; font-weight: 600; }

  /* Year picker */
  .year-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
  .year-cell {
    padding: 10px 4px; border: none; background: none; border-radius: 8px;
    font-size: .85em; cursor: pointer;
    color: var(--t1, var(--primary-text-color, #333));
    font-family: inherit; transition: background .1s;
  }
  .year-cell:hover { background: rgba(0,0,0,.06); }
  .year-cell.tod { color: var(--a, var(--primary-color, #1976D2)); font-weight: 700; }
  .year-cell.sel { background: var(--a, var(--primary-color, #1976D2)); color: #fff; font-weight: 600; }

  .calh-btns { display: flex; gap: 4px; }
  .calm-btn {
    background: none; border: none; cursor: pointer; padding: 4px 8px;
    font-weight: 600; font-size: .95em; text-transform: capitalize;
    color: var(--a, var(--primary-color, #1976D2)); font-family: inherit;
    border-radius: 6px;
  }
  .calm-btn:hover { background: rgba(0,0,0,.06); }

  /* Colors */
  .colr { display: flex; gap: 10px; flex-wrap: wrap; }
  .cdot {
    width: 36px; height: 36px; border-radius: 50%;
    border: 3px solid transparent; cursor: pointer; transition: transform .15s;
  }
  .cdot:hover { transform: scale(1.12); }
  .cdot.sel { border-color: var(--t1, var(--primary-text-color, #333)); transform: scale(1.12); }

  /* Toggle groups */
  .tg {
    display: flex;
    background: var(--sf, var(--secondary-background-color, #f0f0f0));
    border-radius: 10px; padding: 3px; overflow: hidden;
  }
  .tb {
    flex: 1; padding: 8px 12px; border: none; background: transparent;
    font-size: .82em; font-weight: 500; cursor: pointer; border-radius: 8px;
    color: var(--t2, var(--secondary-text-color, #888));
    font-family: inherit; transition: .15s;
  }
  .tb.on {
    background: var(--bg, var(--card-background-color, #fff));
    color: var(--t1, var(--primary-text-color, #333));
    box-shadow: 0 1px 4px rgba(0,0,0,.1); font-weight: 600;
  }

  /* Time picker */
  .time-row {
    display: flex; align-items: center; gap: 8px;
    background: var(--sf, var(--secondary-background-color, #f5f5f5));
    border-radius: 12px; padding: 8px 12px;
  }
  .time-inp {
    width: 56px; border: none; background: transparent; font-size: 1.1em;
    text-align: center; color: var(--t1, var(--primary-text-color, #333));
    outline: none; font-family: inherit; -moz-appearance: textfield;
  }
  .time-inp::-webkit-outer-spin-button, .time-inp::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
  .time-inp::placeholder { color: var(--t2, var(--secondary-text-color, #aaa)); }
  .time-sep { font-size: 1.2em; font-weight: 600; color: var(--t2, var(--secondary-text-color, #888)); }
  .time-clear {
    background: none; border: none; cursor: pointer; font-size: .85em;
    color: var(--t2, var(--secondary-text-color, #888)); padding: 4px 8px;
    border-radius: 6px; font-family: inherit;
  }
  .time-clear:hover { background: rgba(0,0,0,.06); }

  /* Save (bottom) */
  .savbtn {
    display: block; width: 100%; margin-top: 20px; padding: 12px;
    border: none; background: var(--a, var(--primary-color, #1976D2)); color: #fff;
    border-radius: 12px; font-size: .9em; font-weight: 600;
    cursor: pointer; font-family: inherit;
  }
  .savbtn:hover { opacity: .88; }
  .savbtn:disabled { opacity: .3; cursor: default; }

  /* Delete */
  .delbtn {
    display: block; width: 100%; margin-top: 20px; padding: 12px;
    border: none; background: #FFEBEE; color: #C62828;
    border-radius: 12px; font-size: .9em; font-weight: 600;
    cursor: pointer; font-family: inherit;
  }
  .delbtn:hover { background: #FFCDD2; }
`;class ut extends(ht(ot)){static get properties(){return{config:{},_tick:{state:!0},_formats:{state:!0},_showForm:{state:!0},_editIdx:{state:!0},_formName:{state:!0},_formIcon:{state:!0},_formColor:{state:!0},_formType:{state:!0},_formRecurring:{state:!0},_calY:{state:!0},_calM:{state:!0},_calD:{state:!0},_calView:{state:!0},_emojiOpen:{state:!0},_formHour:{state:!0},_formMinute:{state:!0},_formWaze:{state:!0}}}constructor(){super(),this._formats=this._loadFormats(),this._showForm=!1,this._editIdx=-1,this._resetForm()}static getConfigElement(){return document.createElement("countdown-card-editor")}static getStubConfig(){const t=t=>`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`,e=e=>{const i=new Date;return i.setDate(i.getDate()+e),t(i)},i=new Date,s=t(new Date(i.getFullYear(),i.getMonth()+1,1));return{title:"Countdowns",show_past:!0,events:[{name:"Gym",date:e(0),icon:"trophy",color:"#2E7D32",recurring:"daily"},{name:"Team Meeting",date:e(2),icon:"briefcase",color:"#EF6C00",recurring:"weekly"},{name:"Pay Rent",date:s,icon:"home",color:"#6A1B9A",recurring:"monthly"},{name:"Summer Vacation",date:e(21),icon:"airplane",color:"#1565C0"},{name:"Sarah's Birthday",date:"1990-03-15",icon:"cake",color:"#7B1FA2",recurring:"yearly"},{name:"Got our Dog",date:"2022-06-10",icon:"paw",color:"#4E342E"},{name:"Bought the House",date:"2019-11-20",icon:"home",color:"#00838F"}]}}setConfig(t){if(null!=t.events&&!Array.isArray(t.events))throw new Error('countdown-card: "events" must be a list');const e={...t,events:t.events||[]};e.card_id||(e.card_id=`cc-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`),this.config=e}set hass(t){const e=this._hass;if(this._hass=t,!e)return void this.requestUpdate();const i=(this.config?.events||[]).map(t=>t.waze_entity).filter(Boolean);for(const s of i)if(e.states[s]!==t.states[s]){this.requestUpdate();break}}_getWazeInfo(t){if(!t||!this._hass)return null;const e=this._hass.states[t];if(!e||"unavailable"===e.state||"unknown"===e.state)return null;const i=parseFloat(e.state);if(isNaN(i))return null;const s=Math.round(i),r=e.attributes.distance,a=e.attributes.route;let o=s>=60?`${Math.floor(s/60)}h ${s%60}m`:`${s} min`;return r&&(o+=` · ${Math.round(10*r)/10} km`),{label:o,route:a,mins:s,dist:r}}connectedCallback(){super.connectedCallback(),this._tick=Date.now(),this._timer=setInterval(()=>{this._tick=Date.now()},15e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._timer)}_allEvents(){return(this.config.events||[]).map((t,e)=>({...t,_idx:e}))}_processEvents(){const t=new Date;t.setHours(0,0,0,0);const e=t.getTime(),i=!1!==this.config.show_past,s=new Date,r=this._allEvents().filter(t=>"string"==typeof t.date&&t.date).map(i=>{const r=i.date.split(" "),[a,o,n]=r[0].split("-").map(Number);let c=0,l=0;if(r[1]){const[t,e]=r[1].split(":").map(Number);c=t||0,l=e||0}const d=!!r[1],h=new Date(a,o-1,n,c,l);let p=new Date(h);const u=!0===i.recurring?"yearly":i.recurring||!1,m=d?s.getTime():e;if("yearly"===u)p=new Date(t.getFullYear(),h.getMonth(),h.getDate(),c,l),p.getTime()<m&&(p=new Date(t.getFullYear()+1,h.getMonth(),h.getDate(),c,l));else if("monthly"===u)p=new Date(t.getFullYear(),t.getMonth(),h.getDate(),c,l),p.getTime()<m&&(p=new Date(t.getFullYear(),t.getMonth()+1,h.getDate(),c,l));else if("weekly"===u){const e=h.getDay();p=new Date(t);let i=e-t.getDay();i<0&&(i+=7),0===i?(p.setDate(t.getDate()),p.setHours(c,l,0,0),p.getTime()<m&&(i=7,p.setDate(t.getDate()+i))):p.setDate(t.getDate()+i),p.setHours(c,l,0,0)}else"daily"===u&&(p=new Date(t.getFullYear(),t.getMonth(),t.getDate(),c,l),p.getTime()<m&&(p=new Date(t.getFullYear(),t.getMonth(),t.getDate()+1,c,l)));let _=t.getFullYear()-h.getFullYear();const f=t.getMonth()-h.getMonth();(f<0||0===f&&t.getDate()<h.getDate())&&_--;const g="yearly"===u?p.getFullYear()-h.getFullYear():0,v=p.getTime()-(d?s.getTime():e),b=d?v/ct:Math.round(v/ct),y=d?v>=0&&v<ct:0===Math.round(v/ct);return{...i,icon:i.icon||"calendar",originalDate:h,targetDate:p,diff:b,absDiff:Math.abs(b),isToday:!d&&y,isPast:d?v<0:b<0,hasTime:d,diffMs:v,yearsElapsed:_,yearsAtTarget:g}}),a=i?r:r.filter(t=>!t.isPast);return a.sort((t,e)=>t.isToday!==e.isToday?t.isToday?-1:1:t.isPast||e.isPast?t.isPast&&e.isPast?e.diff-t.diff:t.isPast?1:-1:t.diff-e.diff),a}_progressPct(t){if(t.isToday||t.isPast)return 0;const e=Date.now(),i=t.targetDate.getTime(),s=!0===t.recurring?"yearly":t.recurring||!1;let r;if(r="daily"===s?ct:"weekly"===s?6048e5:"monthly"===s?2592e6:"yearly"===s?31536e6:i-t.originalDate.getTime(),r<=0)return 0;const a=i-e;return Math.max(0,Math.min(100,a/r*100))}_fmt(t){const e=this.config.date_format;if(!e)return t.toLocaleDateString(navigator.language,{weekday:"short",day:"numeric",month:"short",year:"numeric"});const i=t.getDate(),s=t.getMonth()+1,r=t.getFullYear(),a=t=>String(t).padStart(2,"0"),o={YYYY:String(r),YY:String(r).slice(-2),MMMM:["January","February","March","April","May","June","July","August","September","October","November","December"][s-1],MMM:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][s-1],MM:a(s),DD:a(i),ddd:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][t.getDay()],D:String(i),M:String(s)};return e.replace(/YYYY|YY|MMMM|MMM|MM|DD|ddd|D|M/g,t=>o[t])}_color(t){if(t.color)return t.color;let e=0;for(let i=0;i<t.name.length;i++)e=t.name.charCodeAt(i)+((e<<5)-e);return`hsl(${(e%360+360)%360}, 55%, 45%)`}_t(t,e){return this.config.strings&&this.config.strings[t]||e}_FORMATS=["days","weeks","months","years","ym","detail"];_evtKey(t){return`${this.config?.card_id||""}|${t.name}|${t.date}`}_loadFormats(){try{return JSON.parse(localStorage.getItem("countdown-card-formats")||"{}")}catch{return{}}}_saveFormats(){try{localStorage.setItem("countdown-card-formats",JSON.stringify(this._formats))}catch{}}_getFormat(t){return this._formats[this._evtKey(t)]||"days"}_cycleFormat(t,e){e.stopPropagation();const i=this._evtKey(t),s=this._formats[i]||"days",r=this._FORMATS.indexOf(s);this._formats={...this._formats,[i]:this._FORMATS[(r+1)%this._FORMATS.length]},this._saveFormats()}_detailedBreakdown(t){const e=t.isPast?t.targetDate:new Date,i=t.isPast?new Date:t.targetDate;let s=i.getFullYear()-e.getFullYear(),r=i.getMonth()-e.getMonth(),a=i.getDate()-e.getDate();if(a<0){r--;a+=new Date(i.getFullYear(),i.getMonth(),0).getDate()}r<0&&(s--,r+=12);const o=[];return s>0&&o.push(`${s}y`),r>0&&o.push(`${r}m`),(a>0||0===o.length)&&o.push(`${a}d`),o.join(" ")}_ymBreakdown(t){const e=t.isPast?t.targetDate:new Date,i=t.isPast?new Date:t.targetDate;let s=i.getFullYear()-e.getFullYear(),r=i.getMonth()-e.getMonth();i.getDate()<e.getDate()&&r--,r<0&&(s--,r+=12);const a=[];return s>0&&a.push(`${s}y`),(r>0||0===a.length)&&a.push(`${r}m`),a.join(" ")}_calcWeeks(t){return Math.round(t/7*10)/10}_calcMonths(t,e){let i=12*(e.getFullYear()-t.getFullYear())+(e.getMonth()-t.getMonth());return e.getDate()<t.getDate()&&i--,Math.max(0,i)}_calcYears(t,e){let i=e.getFullYear()-t.getFullYear();const s=e.getMonth()-t.getMonth();return(s<0||0===s&&e.getDate()<t.getDate())&&i--,Math.max(0,i)}_val(t){if(t.isToday)return"";if(t.hasTime&&t.absDiff<1&&!t.isPast){const e=t.diffMs,i=Math.floor(e/36e5),s=Math.floor(e%36e5/6e4);return i>0?`${i}h ${s}m`:`${s}m`}const e=this._getFormat(t),i=Math.round(t.absDiff),s=t.isPast?t.targetDate:new Date,r=t.isPast?new Date:t.targetDate;switch(e){case"weeks":{const t=this._calcWeeks(i);return t%1==0?t:t.toFixed(1)}case"months":return this._calcMonths(s,r);case"years":{const t=this._calcYears(s,r);return t>0?t:this._calcMonths(s,r)}case"ym":return this._ymBreakdown(t);case"detail":return this._detailedBreakdown(t);default:return i}}_lbl(t){if(t.isToday)return this._t("today","Today!");if(t.hasTime&&t.absDiff<1&&!t.isPast)return this._t("left","left");const e=this._getFormat(t),i=t.isPast?this._t("ago","ago"):this._t("left","left");switch(e){case"weeks":return`${this._t("weeks","weeks")} ${i}`;case"months":return 1===this._calcMonths(t.isPast?t.targetDate:new Date,t.isPast?new Date:t.targetDate)?`${this._t("month","month")} ${i}`:`${this._t("months","months")} ${i}`;case"years":{const e=this._calcYears(t.isPast?t.targetDate:new Date,t.isPast?new Date:t.targetDate);if(e>0)return 1===e?`${this._t("year","year")} ${i}`:`${this._t("years","years")} ${i}`;return 1===this._calcMonths(t.isPast?t.targetDate:new Date,t.isPast?new Date:t.targetDate)?`${this._t("month","month")} ${i}`:`${this._t("months","months")} ${i}`}case"ym":case"detail":return i;default:return 1===Math.round(t.absDiff)?`${this._t("day","day")} ${i}`:`${this._t("days","days")} ${i}`}}_notify(t){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}async _persistToHA(t){if(!this._hass)return;const e=window.location.pathname.match(/^\/([^/]+)/);let i,s=e?e[1]:null;"lovelace"===s&&(s=null);try{i=await this._hass.callWS({type:"lovelace/config",url_path:s})}catch(t){return console.warn("countdown-card: failed to read dashboard config",t),void this._notify("Countdown card: this dashboard is in YAML mode, so countdowns can’t be saved and will be lost on reload. Switch the dashboard to UI (storage) mode, or edit the card’s YAML directly to add events.")}const r=this.config.card_id,a=[...this.config.events],o=e=>{if(!e||"object"!=typeof e)return!1;if(Array.isArray(e)){for(let i=0;i<e.length;i++){const s=e[i];if("custom:countdown-card"===s?.type)if(s.card_id){if(s.card_id===r)return e[i]={...s,events:a},!0}else if(null==t||JSON.stringify(s.events||[])===t)return e[i]={...s,card_id:r,events:a},!0;if(o(s))return!0}return!1}for(const t of Object.keys(e))if(o(e[t]))return!0;return!1};if(!o(i))return console.warn("countdown-card: could not locate card in dashboard config"),void this._notify("Countdown card: couldn’t find this card in the dashboard configuration, so the countdown was not saved.");try{await this._hass.callWS({type:"lovelace/config/save",url_path:s,config:i})}catch(t){console.warn("countdown-card: failed to persist",t),this._notify("Countdown card: couldn’t save changes to this dashboard (it may be read-only or in YAML mode). Your countdowns will be lost on reload.")}}_openNew(){this._resetForm(),this._editIdx=-1,this._showForm=!0}_openEdit(t){this._loadEventIntoForm(t),this._editIdx=t._idx,this._showForm=!0}_handleSave(){const t=this._buildEventFromForm();if(!t)return;const e=JSON.stringify(this.config.events||[]),i=[...this.config.events||[]];this._editIdx>=0?i[this._editIdx]=t:i.push(t),this.config={...this.config,events:i},this._showForm=!1,setTimeout(()=>this._persistToHA(e),100)}_handleDelete(){if(this._editIdx<0)return;const t=JSON.stringify(this.config.events||[]),e=[...this.config.events||[]];e.splice(this._editIdx,1),this.config={...this.config,events:e},this._showForm=!1,setTimeout(()=>this._persistToHA(t),100)}_closeForm(){this._showForm=!1}render(){if(!this.config)return U``;const t=this._processEvents(),e=t.filter(t=>!t.isPast),i=t.filter(t=>t.isPast),s=!1!==this.config.show_past;return U`
      <ha-card>
        ${!1!==this.config.title?U`<div class="hdr">${this.config.title||"Countdowns"}</div>`:""}
        <div class="list">
          ${0===t.length?U`<div class="empty">No events yet — tap + to add one!</div>`:U`
                ${e.length>0?U`
                  ${!1!==this.config.show_labels?U`<div class="divider">${this._t("upcoming","Upcoming")}</div>`:""}
                  ${e.map(t=>this._row(t))}
                `:""}
                ${s&&i.length>0?U`
                  ${!1!==this.config.show_labels?U`<div class="divider">${this._t("past","Past")}</div>`:""}
                  ${i.map(t=>this._row(t))}
                `:""}
              `}
        </div>
        ${!1!==this.config.show_add&&!1!==this.config.editable?U`
        <div class="add-wrap">
          <button class="add-btn" @click=${this._openNew}>
            <span class="add-plus">＋</span> New Countdown
          </button>
        </div>
        `:""}

        ${this._showForm?U`
          <div class="overlay" @click=${this._closeForm}></div>
          <div class="dialog">
            ${this._renderFormBody(this._editIdx>=0,()=>this._handleSave(),()=>this._handleDelete(),()=>this._closeForm())}
          </div>
        `:W}
      </ha-card>
    `}_row(t){const e=this._color(t),i=this.config.row_style||"solid",s=t.icon&&!t.icon.includes(":")&&t.icon.length>2,r="minimal"===i?"":"soft"===i?`background:${e}33`:`background:${e}`,a="solid"===i,o=!0===this.config.show_progress,n=o?this._progressPct(t):0,c="fill"===this.config.progress_mode?100-n:n,l=null!=this.config.progress_opacity?this.config.progress_opacity:.15;return U`
      <div class="row ${t.isPast?"past":""} ${!1!==this.config.editable?"editable":""} ${t.isToday?"today":""} rs-${i}"
           style="${r}"
           @click=${()=>{!1!==this.config.editable&&this._openEdit(t)}}>
        ${!o||t.isPast||t.isToday?"":U`<div class="row-progress" style="width:${c}%;background:${a?`rgba(255,255,255,${l})`:e};opacity:${a?1:l}"></div>`}
        ${"minimal"===i?U`<div class="accent" style="background:${e}"></div>`:""}
        <div class="ico" style="color:${a?"rgba(255,255,255,.9)":e}">
          ${s?U`<ha-icon .icon=${`mdi:${t.icon}`}></ha-icon>`:U`<ha-icon icon="mdi:calendar"></ha-icon>`}
        </div>
        <div class="det">
          <div class="nm">${t.name}</div>
          ${!1!==this.config.show_date?U`
            <div class="dt">${this._fmt(t.originalDate)}</div>
            ${t.recurring&&(t.yearsAtTarget>0||t.yearsElapsed>0)?U`
              <div class="dt since">${t.yearsAtTarget>0?`${this._t("turns","turns")} ${t.yearsAtTarget}`:`${t.yearsElapsed} ${1===t.yearsElapsed?this._t("year","year"):this._t("years","years")} ${this._t("ago","ago")}`}</div>
            `:""}
          `:""}
          ${t.waze_entity?(()=>{const e=this._getWazeInfo(t.waze_entity);return e?U`
              <div class="waze-row">
                <ha-icon icon="mdi:car" style="--mdc-icon-size:14px"></ha-icon>
                <span class="waze-dur">${e.label}</span>
                ${e.route?U`<span class="waze-route">via ${e.route}</span>`:""}
              </div>`:""})():""}
        </div>
        <div class="cd ${t.isToday?"cd-today":""}"
             @click=${e=>{t.isToday||this._cycleFormat(t,e)}}
             title="${t.isToday?"":"Tap to change format"}">
          ${t.isToday?U`
            <div class="today-ico" style="color:${a?"rgba(255,255,255,.9)":e}">
              ${s?U`<ha-icon .icon=${`mdi:${t.icon}`}></ha-icon>`:U`<ha-icon icon="mdi:calendar"></ha-icon>`}
            </div>
            <div class="cl" style="${a?"":"color:var(--t2)"}">${this._t("today_label","today")}</div>
          `:U`
            <div class="cv ${"detail"===this._getFormat(t)?"detail":""}" style="${a?"":`color:${e}`}">${this._val(t)}</div>
            <div class="cl">${this._lbl(t)}</div>
          `}
        </div>
      </div>
    `}static get styles(){return[pt,a`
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
      .divider {
        padding: 12px 0 4px; font-size: .75em; font-weight: 600;
        text-transform: uppercase; letter-spacing: 1px; color: var(--t2);
      }
      .row {
        display: flex; align-items: center; padding: 12px 14px;
        border-radius: 12px; gap: 12px; cursor: default; position: relative;
        overflow: hidden;
        transition: box-shadow .15s;
      }
      .row-progress {
        position: absolute; left: 0; top: 0; bottom: 0;
        border-radius: 12px; pointer-events: none;
        transition: width 1s linear;
      }
      .row:hover { box-shadow: 0 2px 8px rgba(0,0,0,.08); }
      .row.editable { cursor: pointer; }
      .row.today { }

      /* Row style: minimal — accent bar */
      .accent {
        position: absolute; left: 0; top: 0; bottom: 0; width: 4px;
        border-radius: 4px 0 0 4px;
      }
      .row.rs-minimal { background: var(--sf); }
      .row.rs-soft { backdrop-filter: none; }



      .ico {
        display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        --mdc-icon-size: 24px;
      }
      .det { flex: 1; min-width: 0; }
      .nm {
        font-weight: 500; font-size: .95em; color: var(--t1);
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .row.rs-solid .nm { color: #fff; text-shadow: 0 1px 2px rgba(0,0,0,.15); }
      .row.rs-solid .dt { color: rgba(255,255,255,.8); }
      .row.rs-solid .cv { color: #fff; text-shadow: 0 1px 2px rgba(0,0,0,.15); }
      .row.rs-solid .cl { color: rgba(255,255,255,.8); }
      .dt { font-size: .78em; color: var(--t2); margin-top: 2px; }
      .dt.since { font-style: italic; }

      /* Waze travel time */
      .waze-row {
        display: flex; align-items: center; gap: 4px;
        font-size: .75em; margin-top: 3px;
        color: var(--t2); opacity: .9;
      }
      .row.rs-solid .waze-row { color: rgba(255,255,255,.8); }
      .waze-dur { font-weight: 600; }
      .waze-route { opacity: .7; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .cd { text-align: right; flex-shrink: 0; min-width: 64px; cursor: pointer; -webkit-tap-highlight-color: transparent; user-select: none; padding-right: 2px; }
      .cd:active { opacity: .7; }
      .today-ico { display: flex; align-items: center; justify-content: center; --mdc-icon-size: 32px; }
      .cd-today { cursor: default; }
      .cv { font-size: 1.8em; font-weight: 700; line-height: 1; }
      .cv.detail { font-size: 1.1em; letter-spacing: .5px; }
      .cl { font-size: .7em; color: var(--t2); margin-top: 2px; }
      .row.past { opacity: 1; }
      .empty { padding: 32px; text-align: center; color: var(--t2); font-style: italic; }

      /* Add button */
      .add-wrap { display: flex; justify-content: center; padding: 8px 16px 16px; }
      .add-btn {
        display: flex; align-items: center; gap: 6px; width: 100%;
        justify-content: center;
        background: transparent; color: var(--a);
        border: 1px dashed var(--a); border-radius: 12px;
        padding: 10px 24px; font-size: .9em; font-weight: 500;
        cursor: pointer; font-family: inherit;
        transition: background .15s;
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
    `]}getCardSize(){const t=this.config?.events?.length||0;return Math.ceil(1.2*t)+2}}class mt extends(ht(ot)){static get properties(){return{_config:{state:!0},_showForm:{state:!0},_editIdx:{state:!0},_formName:{state:!0},_formIcon:{state:!0},_formColor:{state:!0},_formType:{state:!0},_formRecurring:{state:!0},_calY:{state:!0},_calM:{state:!0},_calD:{state:!0},_calView:{state:!0},_emojiOpen:{state:!0},_formHour:{state:!0},_formMinute:{state:!0},_formWaze:{state:!0}}}constructor(){super(),this._showForm=!1,this._editIdx=-1,this._resetForm()}setConfig(t){this._config={...t,events:[...t.events||[]]}}set hass(t){this._hass=t}_fire(){this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this._config},bubbles:!0,composed:!0}))}_openNew(){this._resetForm(),this._editIdx=-1,this._showForm=!0}_openEdit(t){const e=this._config.events[t];e&&(this._loadEventIntoForm(e),this._editIdx=t,this._showForm=!0)}_save(){const t=this._buildEventFromForm();if(!t)return;const e=[...this._config.events||[]];this._editIdx>=0?e[this._editIdx]=t:e.push(t),this._config={...this._config,events:e},this._fire(),this._showForm=!1}_del(t){const e=[...this._config.events||[]];e.splice(t,1),this._config={...this._config,events:e},this._fire(),this._showForm=!1}_move(t,e){const i=[...this._config.events||[]],s=t+e;s<0||s>=i.length||([i[t],i[s]]=[i[s],i[t]],this._config={...this._config,events:i},this._fire())}_setTitle(t){this._config={...this._config,title:t||"Countdowns"},this._fire()}_togTitle(){const t=!1!==this._config.title;this._config={...this._config,title:!t&&"Countdowns"},this._fire()}_togPast(){this._config={...this._config,show_past:!(!1!==this._config.show_past)},this._fire()}render(){if(!this._config)return U``;const t=this._config.events||[];return U`
      <div class="editor">
        <div class="fld row">
          <label>Show title</label>
          <label class="sw">
            <input type="checkbox" .checked=${!1!==this._config.title}
                   @change=${this._togTitle}>
            <span class="sl"></span>
          </label>
        </div>

        ${!1!==this._config.title?U`
        <div class="fld">
          <label>Card Title</label>
          <input type="text" .value=${this._config.title||"Countdowns"}
                 @input=${t=>this._setTitle(t.target.value)}>
        </div>
        `:""}

        <div class="fld row">
          <label>Show past events</label>
          <label class="sw">
            <input type="checkbox" .checked=${!1!==this._config.show_past}
                   @change=${this._togPast}>
            <span class="sl"></span>
          </label>
        </div>

        <div class="fld row">
          <label>Show section labels</label>
          <label class="sw">
            <input type="checkbox" .checked=${!1!==this._config.show_labels}
                   @change=${()=>{this._config={...this._config,show_labels:!(!1!==this._config.show_labels)},this._fire()}}>
            <span class="sl"></span>
          </label>
        </div>

        <div class="fld row">
          <label>Show date</label>
          <label class="sw">
            <input type="checkbox" .checked=${!1!==this._config.show_date}
                   @change=${()=>{this._config={...this._config,show_date:!(!1!==this._config.show_date)},this._fire()}}>
            <span class="sl"></span>
          </label>
        </div>

        <div class="fld row">
          <label>Show add button</label>
          <label class="sw">
            <input type="checkbox" .checked=${!1!==this._config.show_add}
                   @change=${()=>{this._config={...this._config,show_add:!(!1!==this._config.show_add)},this._fire()}}>
            <span class="sl"></span>
          </label>
        </div>

        <div class="fld row">
          <label>Show progress bar</label>
          <label class="sw">
            <input type="checkbox" .checked=${!0===this._config.show_progress}
                   @change=${()=>{this._config={...this._config,show_progress:!this._config.show_progress},this._fire()}}>
            <span class="sl"></span>
          </label>
        </div>

        ${this._config.show_progress?U`
        <div class="fld">
          <label>Progress bar mode</label>
          <div class="tg tg-wrap">
            ${["drain","fill"].map(t=>U`
              <button class="tb ${(this._config.progress_mode||"drain")===t?"on":""}"
                      @click=${()=>{this._config={...this._config,progress_mode:t},this._fire()}}>${"drain"===t?"Drain":"Fill up"}</button>
            `)}
          </div>
        </div>

        <div class="fld">
          <label>Progress bar opacity (${Math.round(100*(null!=this._config.progress_opacity?this._config.progress_opacity:.15))}%)</label>
          <input type="range" min="0.05" max="0.6" step="0.05"
                 .value=${String(null!=this._config.progress_opacity?this._config.progress_opacity:.15)}
                 @input=${t=>{this._config={...this._config,progress_opacity:parseFloat(t.target.value)},this._fire()}}
                 style="width:100%">
        </div>
        `:W}

        <div class="fld">
          <label>Row style</label>
          <div class="tg tg-wrap">
            ${["solid","soft","minimal"].map(t=>U`
              <button class="tb ${(this._config.row_style||"solid")===t?"on":""}"
                      @click=${()=>{this._config={...this._config,row_style:t},this._fire()}}>${t[0].toUpperCase()+t.slice(1)}</button>
            `)}
          </div>
        </div>

        <div class="fld">
          <label>Date format</label>
          <input type="text" .value=${this._config.date_format||""}
                 placeholder="auto (e.g. DD/MM/YYYY, D MMM YYYY)"
                 @input=${t=>{this._config={...this._config,date_format:t.target.value||void 0},this._fire()}}>
        </div>

        <div class="sec">Events (${t.length})</div>
        <div class="evl">
          ${t.map((e,i)=>U`
            <div class="er">
              <div class="ei-dot" style="background:${e.color||lt[0]}"></div>
              <div class="einf">
                <span class="en">${e.name}</span>
                <span class="edt">${e.date}${e.recurring?` · ${"string"==typeof e.recurring?e.recurring[0].toUpperCase()+e.recurring.slice(1):"Yearly"}`:""}${e.type&&"event"!==e.type?` · ${e.type}`:""}</span>
              </div>
              <div class="ea">
                <button class="ib" aria-label="Move up" @click=${()=>this._move(i,-1)} ?disabled=${0===i}>▲</button>
                <button class="ib" aria-label="Move down" @click=${()=>this._move(i,1)} ?disabled=${i===t.length-1}>▼</button>
                <button class="ib" aria-label="Edit event" @click=${()=>this._openEdit(i)}>✏️</button>
                <button class="ib x" aria-label="Delete event" @click=${()=>this._del(i)}>🗑️</button>
              </div>
            </div>
          `)}
        </div>

        <button class="ab" @click=${this._openNew}>+ Add Event</button>

        ${this._showForm?U`
          <div class="fp">
            ${this._renderFormBody(this._editIdx>=0,()=>this._save(),()=>this._del(this._editIdx),()=>{this._showForm=!1})}
          </div>
        `:W}
      </div>
    `}static get styles(){return[pt,a`
      :host {
        display: block;
        --a: var(--primary-color, #1976D2);
        --bg: var(--card-background-color, #fff);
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
      .fld.row { display: flex; align-items: center; justify-content: space-between; }
      .sw { position: relative; width: 44px; height: 24px; display: inline-block; }
      .sw input { opacity: 0; width: 0; height: 0; }
      .sl { position: absolute; inset: 0; background: #ccc; border-radius: 24px; cursor: pointer; transition: .3s; }
      .sl::before { content: ''; position: absolute; width: 18px; height: 18px; left: 3px; bottom: 3px; background: #fff; border-radius: 50%; transition: .3s; }
      .sw input:checked + .sl { background: var(--a); }
      .sw input:checked + .sl::before { transform: translateX(20px); }
      .sec { font-size: .82em; font-weight: 600; color: var(--t2); margin: 16px 0 8px; text-transform: uppercase; letter-spacing: .5px; }
      .evl { display: flex; flex-direction: column; gap: 4px; }
      .er { display: flex; align-items: center; gap: 10px; padding: 8px 10px; background: var(--sf); border-radius: 10px; }
      .ei-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
      .einf { flex: 1; min-width: 0; display: flex; flex-direction: column; }
      .en { font-weight: 600; font-size: .9em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .edt { font-size: .75em; color: var(--t2); }
      .ea { display: flex; gap: 4px; }
      .ib.x:hover { background: #FFEBEE; }
      .ab {
        display: block; width: 100%; margin-top: 12px; padding: 10px;
        background: var(--a); color: #fff; border: none; border-radius: 10px;
        font-size: .92em; font-weight: 600; cursor: pointer; font-family: inherit;
      }
      .ab:hover { opacity: .88; }
      .fp { margin-top: 16px; padding: 16px; background: var(--sf); border-radius: 14px; max-height: 70vh; overflow-y: auto; }
    `]}}customElements.get("countdown-card")?console.warn("Countdown Card: another copy of countdown-card is already registered. Remove the duplicate Lovelace resource so this version can load."):(customElements.define("countdown-card",ut),customElements.define("countdown-card-editor",mt)),window.customCards=window.customCards||[],window.customCards.some(t=>"countdown-card"===t.type)||window.customCards.push({type:"countdown-card",name:"Countdown Card",description:"Track important events and dates with beautiful countdown timers",preview:!0});const _t=t=>{if("number"==typeof t)return t;if(!t)return 0;const e=String(t).split(":").map(Number);return e.some(Number.isNaN)?0:e.reduce((t,e)=>60*t+e,0)},ft=t=>{const e=Math.max(0,Math.ceil(t)),i=Math.floor(e/3600),s=Math.floor(e%3600/60),r=String(e%60).padStart(2,"0");return i?`${i}:${String(s).padStart(2,"0")}:${r}`:`${s}:${r}`},gt=(t,e=Date.now())=>"active"===t.status&&t.finishes_at?Math.max(0,(Date.parse(t.finishes_at)-e)/1e3):"paused"===t.status?t.paused_remaining??0:0,vt={finished:0,active:1,paused:2,cancelled:3},bt=(t,e=Date.now())=>[...t].sort((t,i)=>(vt[t.status]??9)-(vt[i.status]??9)||gt(t,e)-gt(i,e)),yt=(t,e)=>{if("timers"===e.type)return e.timers;const i=e.timer;return"removed"===e.event_type?t.filter(t=>t.timer_id!==i.timer_id):t.some(t=>t.timer_id===i.timer_id)?t.map(t=>t.timer_id===i.timer_id?i:t):[...t,i]},wt=["#C62828","#EF6C00","#F9A825","#2E7D32","#1565C0","#6A1B9A","#00838F","#4E342E"],$t=[{label:"+30 sec",seconds:30},{label:"+1 min",seconds:60},{label:"+5 min",seconds:300},{label:"+10 min",seconds:600},{label:"+15 min",seconds:900},{label:"+30 min",seconds:1800},{label:"+1 hr",seconds:3600}],xt=2,kt=4,Tt=16,At=["unavailable","unknown"];class St extends ot{static get properties(){return{config:{},_localTimers:{state:!0},_dismissedTimers:{state:!0},_listTimers:{state:!0},_listErrors:{state:!0},_tick:{state:!0},_showForm:{state:!0},_formName:{state:!0},_addTarget:{state:!0}}}constructor(){super(),this._localSeq=0,this._localTimers=this._loadLocalTimers(),this._dismissedTimers=new Map,this._listTimers={},this._listErrors={},this._subscriptions=[],this._subscribedLists=null,this._retryHandle=null,this._pendingCreates=[],this._pendingSeq=0,this._serviceSub=null,this._listStateSigs={},this._showForm=!1,this._resetForm()}static getConfigElement(){return document.createElement("countdown-timer-card-editor")}static getStubConfig(){return{title:"Timers"}}setConfig(t){this.config={...t}}set hass(t){this._hass=t,this._undismissActiveTimers(),this._syncServiceEvents(),this._syncListSubscriptions()}_undismissActiveTimers(){if(!this._dismissedTimers.size)return;let t=!1;this._dismissedTimers.forEach((e,i)=>{const s=this._hass?.states?.[i];if(!s)return;const r="active"===s.state||"paused"===s.state,a="active"===e||"paused"===e;r&&!a?(this._dismissedTimers.delete(i),t=!0):!r&&a&&(this._dismissedTimers.set(i,"idle"),t=!0)}),t&&(this._dismissedTimers=new Map(this._dismissedTimers))}_syncListSubscriptions(){if(!this._hass?.connection)return;const t=this._hass.states||{},e=Object.keys(t).filter(e=>e.startsWith("timer_list.")&&!At.includes(t[e].state)).sort(),i=[];e.forEach(e=>{const s=t[e].state,r=this._listStateSigs[e];this._listStateSigs[e]=s,void 0!==r&&r!==s&&i.push(e)});const s=e.join("|");s!==this._subscribedLists?(this._subscribedLists=s,this._unsubscribeLists(),this._listTimers={},this._listErrors={},e.forEach(t=>{const e=this._hass.connection.subscribeMessage(e=>this._handleListMessage(t,e),{type:"timer_list/item/subscribe",entity_id:t}).then(e=>(this._clearListError(t),e)).catch(e=>{this._listSubscribeFailed(t,e)});this._subscriptions.push(e)}),this._fetchChangedLists(i)):this._fetchChangedLists(i)}_handleListMessage(t,e){"change"===e.type&&"created"===e.event_type&&e.timer&&this._settlePendingCreate(t,e.timer),this._listTimers={...this._listTimers,[t]:yt(this._listTimers[t]||[],e)}}_fetchChangedLists(t){"function"==typeof this._hass?.callWS&&t.forEach(t=>{this._pendingCreates.some(e=>e.entityId===t)||this._hass.callWS({type:"timer_list/item/list",entity_id:t}).then(e=>{Array.isArray(e?.timers)&&(this._listTimers={...this._listTimers,[t]:e.timers})}).catch(()=>{})})}_syncServiceEvents(){this._hass?.connection?.subscribeEvents&&!this._serviceSub&&(this._serviceSub=this._hass.connection.subscribeEvents(t=>this._handleServiceCall(t.data),"call_service").catch(()=>{this._serviceSub=null}))}_handleServiceCall(t){if("timer_list"!==t?.domain||"create_timer"!==t?.service)return;const e=t.service_data||{},i=e.entity_id??e.target?.entity_id,s=Array.isArray(i)?i:i?[i]:[],r="number"==typeof(a=e.duration)?a:"string"==typeof a?_t(a):a&&"object"==typeof a?86400*(a.days||0)+3600*(a.hours||0)+60*(a.minutes||0)+(a.seconds||0):0;var a;r&&s.length&&new Set(s).forEach(t=>{this._hass?.states?.[t]?.entity_id&&this._addPendingCreate(t,e.name,r)})}_addPendingCreate(t,e,i){const s=Date.now(),r={timer_id:`pending-${s}-${++this._pendingSeq}`,name:"string"==typeof e&&e.trim()?e.trim():null,status:"active",created_duration:i,total_duration:i,created_at:new Date(s).toISOString(),finishes_at:new Date(s+1e3*i).toISOString(),paused_remaining:null,ended_at:null,remaining:i,pending:!0};this._pendingCreates.push({entityId:t,seconds:i,name:r.name,timer:r,at:s}),this._listTimers={...this._listTimers,[t]:[...this._listTimers[t]||[],r]}}_settlePendingCreate(t,e){const i=this._pendingCreates.filter(e=>e.entityId===t),s=i.findIndex(t=>{const s=(t.name||null)===(e.name||null),r=Math.abs(t.seconds-(e.created_duration||0))<=2;return s&&r||r&&1===i.length});if(s<0)return;const[r]=i.splice(s,1);this._pendingCreates=this._pendingCreates.filter(t=>t!==r),this._listTimers={...this._listTimers,[t]:(this._listTimers[t]||[]).filter(t=>t.timer_id!==r.timer.timer_id)}}_prunePendingCreates(){if(!this._pendingCreates.length)return;const t=Date.now()-15e3,e=this._pendingCreates.filter(e=>e.at<t);if(!e.length)return;this._pendingCreates=this._pendingCreates.filter(e=>e.at>=t);const i={...this._listTimers};e.forEach(t=>{i[t.entityId]=(i[t.entityId]||[]).filter(e=>e.timer_id!==t.timer.timer_id)}),this._listTimers=i}_listSubscribeFailed(t,e){console.warn(`timer card: could not load timers from ${t}`,e),this._listErrors={...this._listErrors,[t]:!0},this._retryHandle||(this._retryHandle=setTimeout(()=>{this._retryHandle=null,this._subscribedLists=null,this._syncListSubscriptions()},5e3))}_clearListError(t){if(!this._listErrors[t])return;const e={...this._listErrors};delete e[t],this._listErrors=e}_unsubscribeLists(){this._subscriptions.forEach(t=>t.then(t=>{"function"==typeof t&&t()}).catch(()=>{})),this._subscriptions=[]}connectedCallback(){super.connectedCallback(),this._tick=Date.now(),this._interval=setInterval(()=>{this._checkLocalFinished(),this._tick=Date.now(),this._prunePendingCreates()},1e3),this._syncServiceEvents(),this._syncListSubscriptions()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._interval),clearTimeout(this._retryHandle),this._retryHandle=null,this._unsubscribeLists(),this._serviceSub&&(this._serviceSub.then(t=>{"function"==typeof t&&t()}).catch(()=>{}),this._serviceSub=null),this._subscribedLists=null,this._listStateSigs={},this._pendingCreates=[]}_now(){return this._tick||Date.now()}_colorFor(t){let e=0;for(const i of t||"")e=31*e+i.charCodeAt(0)|0;return wt[Math.abs(e)%wt.length]}_supports(t,e){return((t.attributes?.supported_features||0)&e)===e}_stateName(t){return t.attributes?.friendly_name||t.entity_id}_timerEntities(){const t=this._hass?.states||{};return Object.keys(t).filter(e=>e.startsWith("timer.")&&!At.includes(t[e].state)&&!this._dismissedTimers.has(e)).sort((e,i)=>this._stateName(t[e]).localeCompare(this._stateName(t[i]))).map(e=>t[e])}_listGroups(){const t=this._hass?.states||{},e=this._now();return Object.keys(t).filter(e=>e.startsWith("timer_list.")&&!At.includes(t[e].state)).sort((e,i)=>this._stateName(t[e]).localeCompare(this._stateName(t[i]))).map(i=>({state:t[i],timers:bt((this._listTimers[i]||[]).filter(t=>((t,e=Date.now())=>"active"===t.status||"paused"===t.status||"finished"===t.status&&null!=t.ended_at&&e-Date.parse(t.ended_at)<3e5)(t,e)),e)})).filter(t=>t.timers.length>0)}_loadLocalTimers(){try{const t=JSON.parse(localStorage.getItem("countdown-timer-card-timers")||"[]");return Array.isArray(t)?t.filter(t=>t&&"number"==typeof t.duration&&t.duration>0).map(t=>({...t,id:t.id||this._newLocalId(),name:"string"==typeof t.name?t.name:"",remaining:"number"==typeof t.remaining?t.remaining:t.duration,status:["stopped","running","paused","finished"].includes(t.status)?t.status:"stopped",startedAt:"number"==typeof t.startedAt?t.startedAt:null,pausedRemaining:"number"==typeof t.pausedRemaining?t.pausedRemaining:null})):[]}catch{return[]}}_saveLocalTimers(){try{localStorage.setItem("countdown-timer-card-timers",JSON.stringify(this._localTimers))}catch{}}_newLocalId(){return`local-${Date.now()}-${++this._localSeq}`}_updateLocal(t,e){this._localTimers=this._localTimers.map(i=>i.id===t?e(i):i),this._saveLocalTimers()}_localRemaining(t){if("finished"===t.status)return 0;if("stopped"===t.status)return t.duration;if("paused"===t.status)return Math.max(0,t.pausedRemaining||0);const e=(Date.now()-t.startedAt)/1e3;return Math.max(0,t.remaining-e)}_localPct(t){const e=this._localRemaining(t);return t.duration>0?Math.max(0,Math.min(100,e/t.duration*100)):0}_checkLocalFinished(){const t=Date.now();let e=!1;const i=this._localTimers.map(i=>"running"===i.status&&null!=i.startedAt&&i.remaining-(t-i.startedAt)/1e3<=0?(e=!0,{...i,status:"finished",remaining:0,startedAt:null,pausedRemaining:null}):i);e&&(this._localTimers=i,this._saveLocalTimers())}_startLocal(t){this._updateLocal(t,t=>{const e="paused"===t.status&&null!=t.pausedRemaining?t.pausedRemaining:t.duration;return{...t,status:"running",remaining:e,startedAt:Date.now(),pausedRemaining:null}})}_pauseLocal(t){this._updateLocal(t,t=>({...t,pausedRemaining:Math.max(0,this._localRemaining(t)),status:"paused",startedAt:null}))}_removeLocalTimer(t){this._localTimers=this._localTimers.filter(e=>e.id!==t),this._saveLocalTimers()}_addLocalTime(t,e){this._updateLocal(t,t=>{const i=t.duration+e;return"paused"===t.status?{...t,duration:i,pausedRemaining:(t.pausedRemaining||0)+e}:"running"===t.status?{...t,duration:i,remaining:t.remaining+e}:{...t,duration:i,remaining:(t.remaining||t.duration)+e}})}_renderLocalTimer(t){const e=this._localRemaining(t),i=this._localPct(t),s=t.name||ft(t.duration),r=this._colorFor(s),a="paused"===t.status,o="finished"===t.status,n="running"===t.status;return this._renderRow({name:s,paused:a,finished:o,rem:e,pct:i,color:r,actions:U`
        ${o?U`
          <button class="tbtn remove" title="Remove"
                  @click=${()=>this._removeLocalTimer(t.id)}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        `:n?U`
          <button class="tbtn pause" title="Pause"
                  @click=${()=>this._pauseLocal(t.id)}>
            <ha-icon icon="mdi:pause"></ha-icon>
          </button>
          <button class="tbtn remove" title="Remove"
                  @click=${()=>this._removeLocalTimer(t.id)}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        `:a?U`
          <button class="tbtn play" title="Resume"
                  @click=${()=>this._startLocal(t.id)} style="color:${r}">
            <ha-icon icon="mdi:play"></ha-icon>
          </button>
          <button class="tbtn remove" title="Remove"
                  @click=${()=>this._removeLocalTimer(t.id)}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        `:U`
          <button class="tbtn play" title="Start"
                  @click=${()=>this._startLocal(t.id)} style="color:${r}">
            <ha-icon icon="mdi:play"></ha-icon>
          </button>
          <button class="tbtn remove" title="Remove"
                  @click=${()=>this._removeLocalTimer(t.id)}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        `}
      `,onAddTime:n||a?()=>this._openAddTime({kind:"local",id:t.id,name:s}):null})}_callTimer(t,e){this._hass.callService("timer",t,{},{entity_id:e}).catch(t=>console.error("timer card:",t))}_dismissTimer(t){const e=this._hass?.states?.[t]?.state;this._dismissedTimers=new Map(this._dismissedTimers).set(t,e),this._callTimer("cancel",t)}_callList(t,e,i){this._hass.callService("timer_list",t,{timer_id:i},{entity_id:e}).catch(t=>console.error("timer card:",t))}_removeListTimer(t,e,i){const s=this._listTimers[t]||[];this._listTimers={...this._listTimers,[t]:s.filter(t=>t.timer_id!==e)},this._hass.callService("timer_list",i,{timer_id:e},{entity_id:t}).catch(i=>{console.error("timer card:",i);const r=this._listTimers[t]||[];this._listTimers={...this._listTimers,[t]:r.some(t=>t.timer_id===e)?r:[...r,...s.filter(t=>t.timer_id===e)]}})}_resetForm(){this._formName="",this._addTarget=null}_openNew(){this._resetForm(),this._showForm=!0}_openAddTime(t){this._resetForm(),this._addTarget=t,this._showForm=!0}_createTimer(t){if(!t||this._addTarget)return;const e=this._formName.trim(),i={id:this._newLocalId(),name:e,duration:t,remaining:t,status:"running",startedAt:Date.now(),pausedRemaining:null};this._localTimers=[...this._localTimers,i],this._saveLocalTimers(),this._showForm=!1}_addTime(t){const e=this._addTarget;if(!t||!e)return;if(this._showForm=!1,"local"===e.kind)return void this._addLocalTime(e.id,t);const i={hours:Math.floor(t/3600),minutes:Math.floor(t%3600/60),seconds:t%60};("timer"===e.kind?this._hass.callService("timer","change",{duration:i},{entity_id:e.entityId}):this._hass.callService("timer_list","add_time",{timer_id:e.timerId,duration:i},{entity_id:e.entityId})).catch(t=>console.error("timer card:",t))}_closeForm(){this._showForm=!1}render(){if(!this.config)return U``;const t=this._localTimers,e=this._timerEntities(),i=this._listGroups(),s=t.length>0||e.length>0||i.length>0,r=!0!==this.config.hide_create;return U`
      <ha-card>
        ${!1!==this.config.title||r?U`
          <div class="hdr">
            ${!1!==this.config.title?U`<span>${this.config.title||"Timers"}</span>`:U`<span></span>`}
            ${r?U`
              <button class="add-icon" @click=${this._openNew} title="New Timer">
                <ha-icon icon="mdi:plus"></ha-icon>
              </button>
            `:W}
          </div>
        `:W}

        <div class="list">
          ${t.map(t=>this._renderLocalTimer(t))}
          ${e.map(t=>this._renderTimerEntity(t))}

          ${i.map(t=>U`
            <div class="group">
              <ha-icon icon="mdi:timer-multiple-outline"></ha-icon>
              <span>${this._stateName(t.state)}</span>
            </div>
            ${t.timers.map(e=>this._renderListTimer(t.state,e))}
          `)}

          ${s?W:U`<div class="empty">No timers yet — tap + to add one.</div>`}
        </div>

        ${this._showForm?U`
          <div class="overlay" @click=${this._closeForm}></div>
          <div class="dialog">
            ${this._renderForm()}
          </div>
        `:W}
      </ha-card>
    `}_renderTimerEntity(t){const e=((t,e=Date.now())=>{const i=t.attributes||{};if("active"===t.state&&i.finishes_at){const t=Date.parse(i.finishes_at);if(!Number.isNaN(t))return Math.max(0,(t-e)/1e3)}return"idle"===t.state?_t(i.duration??i.remaining):_t(i.remaining)})(t,this._now()),i=_t(t.attributes?.duration),s=i>0?Math.max(0,Math.min(100,e/i*100)):0,r=this._stateName(t),a=this._colorFor(r),o="paused"===t.state,n="active"===t.state,c=n||o||i>0;return this._renderRow({name:r,paused:o,finished:!1,rem:e,pct:s,color:a,actions:U`
        ${n?U`
          <button class="tbtn pause" @click=${()=>this._callTimer("pause",t.entity_id)} title="Pause">
            <ha-icon icon="mdi:pause"></ha-icon>
          </button>
        `:U`
          <button class="tbtn play" ?disabled=${!c}
                  @click=${()=>this._callTimer("start",t.entity_id)}
                  title=${o?"Resume":"Start"} style="color:${a}">
            <ha-icon icon="mdi:play"></ha-icon>
          </button>
        `}
        <button class="tbtn remove" @click=${()=>this._dismissTimer(t.entity_id)} title="Remove">
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      `,onAddTime:n||o?()=>this._openAddTime({kind:"timer",entityId:t.entity_id,name:r}):null})}_renderListTimer(t,e){const i=this._now(),s=gt(e,i),r=e.total_duration||e.created_duration||0,a=r>0?Math.max(0,Math.min(100,s/r*100)):0,o="finished"===e.status,n="paused"===e.status,c=this._supports(t,xt),l=this._supports(t,kt),d=this._supports(t,Tt),h=e.name||ft(e.created_duration),p=this._colorFor(h);return!0===e.pending?this._renderRow({name:h,paused:!1,finished:!1,pending:!0,rem:s,pct:a,color:p,actions:W}):this._renderRow({name:h,paused:n,finished:o,rem:s,pct:a,color:p,actions:U`
        ${o?d?U`
              <button class="tbtn remove" title="Remove"
                      @click=${()=>this._removeListTimer(t.entity_id,e.timer_id,"remove_timer")}>
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
            `:W:U`
              ${c?U`
                <button class="tbtn ${n?"play":"pause"}" title=${n?"Resume":"Pause"}
                        style=${n?`color:${p}`:""}
                        @click=${()=>this._callList(n?"unpause_timer":"pause_timer",t.entity_id,e.timer_id)}>
                  <ha-icon icon=${n?"mdi:play":"mdi:pause"}></ha-icon>
                </button>
              `:W}
              ${l?U`
                <button class="tbtn remove" title="Cancel"
                        @click=${()=>this._removeListTimer(t.entity_id,e.timer_id,"cancel_timer")}>
                  <ha-icon icon="mdi:close"></ha-icon>
                </button>
              `:W}
            `}
      `,onAddTime:"active"===e.status||n?()=>this._openAddTime({kind:"list",entityId:t.entity_id,timerId:e.timer_id,name:h}):null})}_renderRow({name:t,paused:e,finished:i,pending:s,rem:r,pct:a,color:o,actions:n,onAddTime:c}){return U`
      <div class="timer-row ${i?"finished":""}" style="--tc:${o}">
        <div class="timer-progress" style="width:${a}%; background:${o}${i?"":"33"}"></div>
        <div class="timer-content">
          <div class="timer-info">
            <div class="timer-name">
              ${t}
              ${s?U`<span class="tag">starting…</span>`:W}
              ${e?U`<span class="tag">paused</span>`:W}
            </div>
            <div class="timer-display ${i?"blink":""}" style="color:${i?o:""}">${i?"Done!":ft(r)}</div>
          </div>
          <div class="timer-actions">
            ${c?U`
              <button class="tbtn add" title="Add time" @click=${c}>
                <ha-icon icon="mdi:plus"></ha-icon>
              </button>
            `:W}
            ${n}
          </div>
        </div>
      </div>
    `}_renderForm(){return this._addTarget?this._renderAddTimeForm():this._renderNewTimerForm()}_renderAddTimeForm(){const t=this._addTarget;return U`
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
        ${$t.map(t=>U`
          <button class="quick-btn" @click=${()=>this._addTime(t.seconds)}>
            ${t.label}
          </button>
        `)}
      </div>
    `}_renderNewTimerForm(){return U`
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
        ${$t.map(t=>U`
          <button class="quick-btn" @click=${()=>this._createTimer(t.seconds)}>
            ${t.label}
          </button>
        `)}
      </div>
    `}static get styles(){return a`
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
    `}getCardSize(){const t=this._hass?.states||{},e=e=>Object.keys(t).filter(i=>i.startsWith(e)&&!At.includes(t[i].state)).length;return 2+(this._localTimers?.length||0)+e("timer.")+e("timer_list.")}}class Dt extends ot{static get properties(){return{_config:{state:!0}}}setConfig(t){this._config={...t}}set hass(t){this._hass=t}_fire(){this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this._config},bubbles:!0,composed:!0}))}render(){return this._config?U`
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
    `:U``}static get styles(){return a`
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
    `}}customElements.get("countdown-timer-card")?console.warn("Countdown Timer Card: another copy of countdown-timer-card is already registered. Remove the duplicate Lovelace resource (for example the old ha-countdown-card repository) so this version can load."):(customElements.define("countdown-timer-card",St),customElements.define("countdown-timer-card-editor",Dt)),window.customCards=window.customCards||[],window.customCards.some(t=>"countdown-timer-card"===t.type)||window.customCards.push({type:"countdown-timer-card",name:"Countdown Timer Card",description:"Automatically shows every timer and timer list in Home Assistant",preview:!0}),console.info("Countdown Timer Card 2.0.8 loaded");
