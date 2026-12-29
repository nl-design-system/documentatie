var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)},n=`lit-localize-status`,r=(e,...t)=>({strTag:!0,strings:e,values:t}),i=e=>typeof e!=`string`&&`strTag`in e,a=(e,t,n)=>{let r=e[0];for(let i=1;i<e.length;i++)r+=t[n?n[i-1]:i-1],r+=e[i];return r},o=(e=>i(e)?a(e.strings,e.values):e),s=o,c=!1,l=class{constructor(e){this.__litLocalizeEventHandler=e=>{e.detail.status===`ready`&&this.host.requestUpdate()},this.host=e}hostConnected(){window.addEventListener(n,this.__litLocalizeEventHandler)}hostDisconnected(){window.removeEventListener(n,this.__litLocalizeEventHandler)}},u=e=>e.addController(new l(e)),d=()=>(e,t)=>(e.addInitializer(u),e),ee=class{constructor(){this.settled=!1,this.promise=new Promise((e,t)=>{this._resolve=e,this._reject=t})}resolve(e){this.settled=!0,this._resolve(e)}reject(e){this.settled=!0,this._reject(e)}},f=[];for(let e=0;e<256;e++)f[e]=(e>>4&15).toString(16)+(e&15).toString(16);function te(e){let t=0,n=8997,r=0,i=33826,a=0,o=40164,s=0,c=52210;for(let l=0;l<e.length;l++)n^=e.charCodeAt(l),t=n*435,r=i*435,a=o*435,s=c*435,a+=n<<8,s+=i<<8,r+=t>>>16,n=t&65535,a+=r>>>16,i=r&65535,c=s+(a>>>16)&65535,o=a&65535;return f[c>>8]+f[c&255]+f[o>>8]+f[o&255]+f[i>>8]+f[i&255]+f[n>>8]+f[n&255]}var ne=`h`,re=`s`,ie=new WeakMap,ae=new Map;function oe(e,t,n){if(e){let r=e[n?.id??function(e){let t=typeof e==`string`?e:e.strings,n=ae.get(t);return n===void 0&&(n=function(e,t){return(t?ne:re)+te(typeof e==`string`?e:e.join(``))}(t,typeof e!=`string`&&!(`strTag`in e)),ae.set(t,n)),n}(t)];if(r){if(typeof r==`string`)return r;if(`strTag`in r)return a(r.strings,t.values,r.values);{let e=ie.get(r);return e===void 0&&(e=r.values,ie.set(r,e)),{...r,values:e.map(e=>t.values[e])}}}}return o(t)}function se(e){window.dispatchEvent(new CustomEvent(n,{detail:e}))}var ce=``,le,ue,de,fe,pe,p=new ee;p.resolve();var me=0,he=e=>(function(e){if(c)throw Error(`lit-localize can only be configured once`);s=e,c=!0}(((e,t)=>oe(pe,e,t))),ce=ue=e.sourceLocale,(de=new Set(e.targetLocales)).add(e.sourceLocale),fe=e.loadLocale,{getLocale:ge,setLocale:_e}),ge=()=>ce,_e=e=>{if(e===(le??ce))return p.promise;if(!de||!fe)throw Error(`Internal error`);if(!de.has(e))throw Error(`Invalid locale code`);me++;let t=me;return le=e,p.settled&&(p=new ee),se({status:`loading`,loadingLocale:e}),(e===ue?Promise.resolve({templates:void 0}):fe(e)).then(n=>{me===t&&(ce=e,le=void 0,pe=n.templates,se({status:`ready`,readyLocale:e}),p.resolve())},n=>{me===t&&(se({status:`error`,errorLocale:e,errorMessage:n.toString()}),p.reject(n))}),p.promise},et=`.nl-number-badge{background-color:var(--nl-number-badge-background-color);border-color:var(--nl-number-badge-border-color);border-radius:var(--nl-number-badge-border-radius);border-style:solid;border-width:var(--nl-number-badge-border-width,1px);box-sizing:border-box;color:var(--nl-number-badge-color);font-family:var(--nl-number-badge-font-family);font-size:max(var(--nl-number-badge-font-size),1rem);font-variant-numeric:lining-nums tabular-nums;font-style:normal;font-weight:var(--nl-number-badge-font-weight);max-block-size:max-content;max-inline-size:max-content;min-block-size:var(--nl-number-badge-min-block-size);min-inline-size:var(--nl-number-badge-min-inline-size);padding-block:var(--nl-number-badge-padding-block);padding-inline:var(--nl-number-badge-padding-inline);white-space:nowrap;justify-content:center;align-items:center;line-height:1;display:inline-flex}.nl-number-badge__hidden-label{clip-path:inset(50%)!important;white-space:nowrap!important;border-width:0!important;block-size:1px!important;inline-size:1px!important;margin:-1px!important;padding:0!important;position:absolute!important;overflow:hidden!important}.nl-number-badge__visible-label{display:inline}@media screen and (forced-colors:active){.nl-number-badge{border-color:currentColor!important;border-width:max(var(--nl-number-badge-min-border-width,0),1px)!important;color:currentColor!important}}`,m=`.nl-paragraph{box-sizing:border-box;color:var(--nl-paragraph-color,inherit);font-family:var(--nl-paragraph-font-family,inherit);font-size:var(--nl-paragraph-font-size,inherit);font-weight:var(--nl-paragraph-font-weight,inherit);line-height:var(--nl-paragraph-line-height,inherit);margin-block-start:var(--nl-paragraph-margin-block-start,revert);margin-block-end:var(--nl-paragraph-margin-block-end,revert)}.nl-paragraph--lead{font-size:var(--nl-paragraph-lead-font-size,var(--nl-paragraph-font-size,inherit));font-weight:var(--nl-paragraph-lead-font-weight,var(--nl-paragraph-font-weight,inherit));line-height:var(--nl-paragraph-lead-line-height,var(--nl-paragraph-line-height,inherit));margin-block-start:var(--nl-paragraph-lead-margin-block-start,var(--nl-paragraph-margin-block-start,revert));margin-block-end:var(--nl-paragraph-lead-margin-block-end,var(--nl-paragraph-margin-block-end,revert))}.nl-paragraph__lead{font-weight:inherit}`,h={BOLD:`b, strong`,DESCRIPTION_DETAILS:`dd`,DESCRIPTION_LIST:`dl`,DESCRIPTION_TERM:`dt`,HEADING:`h1, h2, h3, h4, h5, h6`,HEADING_ONE:`h1`,IMAGE:`img`,ITALIC:`em, i`,LINK:`a`,ORDERED_LIST_ITEM:`ol > li`,PARAGRAPH:`p`,PARAGRAPH_FORMATTING:`p :is(b, code, del, em, i, mark, s, strike, strong, u)`,PARAGRAPH_UNDERLINE:`p u`,TABLE:`table`,TABLE_CAPTION:`caption`,TABLE_CELL:`td, th`,TABLE_HEADER:`th`,TABLE_ROW:`tr`,UNORDERED_LIST_ITEM:`ul > li`},g={ERROR:`error`,INFO:`info`,WARNING:`warning`},_=e=>e,tt=e=>e?.[0],nt=e=>e?.slice(1)??[],v={DESCRIPTION_LIST_MUST_CONTAIN_TERM:`DESCRIPTION_LIST_MUST_CONTAIN_TERM`,DESCRIPTION_SHOULD_NOT_BE_EMPTY:`DESCRIPTION_SHOULD_NOT_BE_EMPTY`,DESCRIPTION_TERM_MUST_HAVE_DESCRIPTION:`DESCRIPTION_TERM_MUST_HAVE_DESCRIPTION`,DESCRIPTION_TERM_SHOULD_NOT_BE_EMPTY:`DESCRIPTION_TERM_SHOULD_NOT_BE_EMPTY`},rt=/^\s*$/,y=e=>rt.test(e),it=`audio, canvas, embed, iframe, img, input, math, meter, object, progress, select, svg, textarea, video, [role="img"]`,b=e=>!y(e.textContent??``),at=e=>b(e)||e.querySelector(it)!==null,ot=_({condition:b,corrections:[{execute:e=>()=>e.remove(),label:{en:`Remove empty description`,nl:`Lege beschrijving verwijderen`}}],documentationId:`d43d4831-2d06-460a-980d-d52f4b18e3b6`,messages:{nl:{}},rule:v.DESCRIPTION_SHOULD_NOT_BE_EMPTY,scope:`element`,selector:h.DESCRIPTION_DETAILS,severity:g.INFO}),st=e=>{let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=[];for(;t.nextNode();){let e=t.currentNode;y(e.data)||n.push(e)}return n},ct=e=>e.textContent?.trim()??``,lt=e=>{let t=e.parentNode;if(t){for(;e.firstChild;)t.insertBefore(e.firstChild,e);e.remove()}},ut=(e,t)=>{let n=e.ownerDocument.createElement(t);for(let{name:t,value:r}of e.attributes)n.setAttribute(t,r);n.replaceChildren(...e.childNodes),e.replaceWith(n)},dt=(e,t,n)=>[...e.querySelectorAll(t)].filter(t=>t.closest(n)===e),ft=e=>{let t=[],n=``;for(let r of e.childNodes)r instanceof Element&&r.tagName===`BR`?(y(n)||t.push(n),n=``):n+=r.textContent??``;return y(n)||t.push(n),t},pt=e=>dt(e,h.DESCRIPTION_TERM,h.DESCRIPTION_LIST),mt=e=>{let t=e.nextElementSibling;return t instanceof HTMLElement&&t.matches(h.DESCRIPTION_DETAILS)?t:null},ht=e=>!b(e),gt=e=>{let t=mt(e);return t!==null&&b(t)},_t=e=>pt(e).filter(e=>ht(e)&&gt(e)),en=e=>pt(e).filter(e=>ht(e)&&!gt(e)),tn=_({condition:e=>{let t=pt(e);return t.length===0||t.some(e=>b(e))},corrections:[{execute:e=>()=>{let t=pt(e).find(e=>!b(e));t&&(t.textContent=`...`)},label:{en:`Add placeholder term`,nl:`Tijdelijke term toevoegen`}}],documentationId:`5ee9f34a-f0ae-43cf-a99f-08d69ebae5b6`,messages:{nl:{}},rule:v.DESCRIPTION_LIST_MUST_CONTAIN_TERM,scope:`element`,selector:h.DESCRIPTION_LIST,severity:g.ERROR}),nn=_({condition:e=>_t(e).length===0,corrections:[{execute:e=>()=>_t(e).forEach(e=>{e.textContent=`...`}),label:{en:`Add placeholder terms`,nl:`Tijdelijke termen toevoegen`}}],documentationId:`71b05efc-a912-4978-a483-f882abf8f7ab`,messages:{nl:{}},rule:v.DESCRIPTION_TERM_MUST_HAVE_DESCRIPTION,scope:`element`,selector:h.DESCRIPTION_LIST,severity:g.ERROR}),rn=_({condition:e=>en(e).length===0,corrections:[{execute:e=>()=>en(e).forEach(e=>e.remove()),label:{en:`Remove empty terms`,nl:`Lege termen verwijderen`}}],documentationId:`17fb0798-7a0a-4900-b963-1cbb77cdcc7b`,messages:{nl:{}},rule:v.DESCRIPTION_TERM_SHOULD_NOT_BE_EMPTY,scope:`element`,selector:h.DESCRIPTION_LIST,severity:g.INFO}),an={[v.DESCRIPTION_LIST_MUST_CONTAIN_TERM]:tn,[v.DESCRIPTION_SHOULD_NOT_BE_EMPTY]:ot,[v.DESCRIPTION_TERM_MUST_HAVE_DESCRIPTION]:nn,[v.DESCRIPTION_TERM_SHOULD_NOT_BE_EMPTY]:rn},x={HEADING_LEVEL_MUST_NOT_SKIP:`HEADING_LEVEL_MUST_NOT_SKIP`,HEADING_LEVEL_ONE_MUST_BE_UNIQUE:`HEADING_LEVEL_ONE_MUST_BE_UNIQUE`,HEADING_MUST_NOT_BE_EMPTY:`HEADING_MUST_NOT_BE_EMPTY`,HEADING_MUST_START_AT_LEVEL_ONE:`HEADING_MUST_START_AT_LEVEL_ONE`,HEADING_SHOULD_NOT_BE_TOO_LONG:`HEADING_SHOULD_NOT_BE_TOO_LONG`,HEADING_SHOULD_NOT_CONTAIN_BOLD_OR_ITALIC:`HEADING_SHOULD_NOT_CONTAIN_BOLD_OR_ITALIC`},on={maxHeadingLength:60,topHeadingLevel:2},sn=6,cn=(e,t=on.maxHeadingLength)=>ct(e).length<=t,S=e=>Number.parseInt(e.tagName.slice(1),10),ln=({precedingMatches:e})=>e(h.HEADING)[0]??null,un=(e,{currentLevel:t}={})=>{let n=ln(e);if(n===null)return[];let r=Math.min(S(n)+1,sn),i=Array.from({length:r-1},(e,t)=>r-t);return t===void 0?i:i.sort((e,n)=>Math.abs(e-t)-Math.abs(n-t))},dn=e=>e.map(e=>({execute:t=>()=>ut(t,`h${e}`),label:{en:`Change to heading level ${e}`,nl:`Omzetten naar kopniveau ${e}`}})),fn=e=>e.querySelector(`${h.BOLD}, ${h.ITALIC}`)!==null,pn=_({condition:(e,t)=>{let n=ln(t);return n===null||S(e)<=S(n)+1},corrections:(e,t)=>dn(un(t,{currentLevel:S(e)})),documentationId:`2bd2f0a4-fa95-4ce5-8e16-1dfd7d959193`,messages:{nl:{explanation:`<p class="nl-paragraph">Kopniveau <strong>{headingLevel}</strong> volgt direct op kopniveau <strong>{precedingHeadingLevel}</strong></p>`,href:`https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/koppen/#kopniveaus`,solutions:[`<p class="nl-paragraph">Kies een kopniveau dat aansluit op kopniveau <strong>{precedingHeadingLevel}</strong>: één niveau dieper voor een onderliggende kop, of hetzelfde of een hoger niveau voor een nieuwe sectie.</p>`]}},payload:(e,t)=>({headingLevel:S(e),precedingHeadingLevel:S(ln(t)??e)}),rule:x.HEADING_LEVEL_MUST_NOT_SKIP,scope:`document`,selector:h.HEADING,severity:g.WARNING}),mn=_({condition:(e,{precedingMatches:t})=>t(h.HEADING_ONE).length===0,corrections:(e,t)=>dn(un(t,{currentLevel:1})),documentationId:`0f185b42-34f9-4c50-a3fb-4d0d384d62bf`,messages:{nl:{href:`https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/koppen`,solutions:[`<p class="nl-paragraph">Gebruik kopniveau 1 alleen voor de titel van het document. Kies voor deze kop een niveau dat aansluit op de kop ervoor.</p>`]}},rule:x.HEADING_LEVEL_ONE_MUST_BE_UNIQUE,scope:`document`,selector:h.HEADING_ONE,severity:g.ERROR}),hn=_({condition:b,corrections:[{execute:e=>()=>e.remove(),label:{en:`Remove empty heading`,nl:`Lege kop verwijderen`}}],documentationId:`c4ef9fcd-016e-4f8f-aea7-6f7e5bcd6fe2`,messages:{nl:{href:`https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/koppen/#voor-wie-zijn-toegankelijke-koppen-belangrijk`}},rule:x.HEADING_MUST_NOT_BE_EMPTY,scope:`element`,selector:h.HEADING,severity:g.ERROR}),gn=_({condition:(e,t)=>t.config.topHeadingLevel!==1||ln(t)!==null||e.tagName===`H1`,corrections:[{execute:e=>()=>ut(e,`h1`),label:{en:`Change to heading level 1`,nl:`Omzetten naar kopniveau 1`}}],messages:{nl:{explanation:`<p class="nl-paragraph">Het document begint met kopniveau <strong>{headingLevel}</strong> in plaats van kopniveau 1.</p>`,href:`https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/koppen`,solutions:[`<p class="nl-paragraph">Maak van deze kop een kopniveau 1.</p>`],title:`Het document begint niet met kopniveau 1`}},payload:e=>({headingLevel:S(e)}),rule:x.HEADING_MUST_START_AT_LEVEL_ONE,scope:`document`,selector:h.HEADING,severity:g.INFO}),_n=_({condition:(e,{config:t})=>cn(e,t.maxHeadingLength),corrections:[{execute:e=>()=>ut(e,`p`),label:{en:`Convert to paragraph`,nl:`Omzetten naar alinea`}}],documentationId:`586da28e-8e70-4844-a0dd-61eb4ecd7017`,messages:{nl:{href:`https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/koppen/`}},rule:x.HEADING_SHOULD_NOT_BE_TOO_LONG,scope:`element`,selector:h.HEADING,severity:g.INFO}),er=e=>(...t)=>!e(...t),tr=(...e)=>(...t)=>e.some(e=>e(...t)),nr=_({condition:er(fn),corrections:[{execute:e=>()=>e.querySelectorAll(`${h.BOLD}, ${h.ITALIC}`).forEach(lt),label:{en:`Remove formatting`,nl:`Opmaak verwijderen`}}],documentationId:`e012b43e-e5bc-415e-b520-40ee857b7c9d`,messages:{nl:{href:`https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/koppen/#opmaak-van-koppen`}},rule:x.HEADING_SHOULD_NOT_CONTAIN_BOLD_OR_ITALIC,scope:`element`,selector:h.HEADING,severity:g.INFO}),rr={[x.HEADING_LEVEL_MUST_NOT_SKIP]:pn,[x.HEADING_LEVEL_ONE_MUST_BE_UNIQUE]:mn,[x.HEADING_MUST_NOT_BE_EMPTY]:hn,[x.HEADING_MUST_START_AT_LEVEL_ONE]:gn,[x.HEADING_SHOULD_NOT_BE_TOO_LONG]:_n,[x.HEADING_SHOULD_NOT_CONTAIN_BOLD_OR_ITALIC]:nr},ir={IMAGE_MUST_HAVE_ALT_TEXT:`IMAGE_MUST_HAVE_ALT_TEXT`},ar=e=>!y(e.alt),or=_({condition:ar,messages:{nl:{solutions:[`<p class="nl-paragraph">Beschrijf in de alternatieve tekst wat er op de afbeelding te zien is.</p>`],title:`Deze afbeelding heeft geen alternatieve tekst.`}},rule:ir.IMAGE_MUST_HAVE_ALT_TEXT,scope:`element`,selector:h.IMAGE,severity:g.INFO}),sr={[ir.IMAGE_MUST_HAVE_ALT_TEXT]:or},cr={LINK_SHOULD_NOT_BE_EMPTY:`LINK_SHOULD_NOT_BE_EMPTY`,LINK_SHOULD_NOT_BE_TOO_GENERIC:`LINK_SHOULD_NOT_BE_TOO_GENERIC`},lr=e=>!y(e.getAttribute(`aria-label`)??``),ur=e=>{let t=e.getRootNode();return(e.getAttribute(`aria-labelledby`)??``).split(/\s+/).filter(Boolean).some(e=>{let n=t instanceof Document||t instanceof DocumentFragment?t.getElementById(e):t.querySelector(`#${CSS.escape(e)}`);return n!==null&&b(n)})},dr=_({condition:e=>b(e)||[...e.querySelectorAll(h.IMAGE)].some(ar)||lr(e)||ur(e),corrections:[{execute:e=>()=>e.remove(),label:{en:`Remove empty link`,nl:`Lege link verwijderen`}}],documentationId:`d43f3487-06f8-4298-9172-be918f62f406`,messages:{nl:{href:`https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/linkteksten/`}},rule:cr.LINK_SHOULD_NOT_BE_EMPTY,scope:`element`,selector:h.LINK,severity:g.WARNING}),fr={nl:{explanation:`<p class="nl-paragraph">De linktekst <strong>{text}</strong> zegt niet waar de link naartoe gaat.</p>`,href:`https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/linkteksten/`}},pr=new Set([`klik hier`,`lees meer`]),mr=_({condition:e=>!pr.has(ct(e).toLowerCase()),documentationId:`424870f7-c4c5-4822-b74b-9cd1f6e30d29`,messages:fr,payload:e=>({text:ct(e)}),rule:cr.LINK_SHOULD_NOT_BE_TOO_GENERIC,scope:`element`,selector:h.LINK,severity:g.INFO}),hr={[cr.LINK_SHOULD_NOT_BE_EMPTY]:dr,[cr.LINK_SHOULD_NOT_BE_TOO_GENERIC]:mr},gr={ORDERED_LIST_ITEM_SHOULD_NOT_BE_EMPTY:`ORDERED_LIST_ITEM_SHOULD_NOT_BE_EMPTY`},_r=_({condition:b,corrections:[{execute:e=>()=>e.remove(),label:{en:`Remove empty list item`,nl:`Leeg lijst-item verwijderen`}}],documentationId:`d7c09976-3560-4e91-adcb-f2f97221cf65`,messages:{nl:{href:`https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/opsommingen/`}},rule:gr.ORDERED_LIST_ITEM_SHOULD_NOT_BE_EMPTY,scope:`element`,selector:h.ORDERED_LIST_ITEM,severity:g.INFO}),ei=/^\d+[.)\]/ ]-?\s*/,ti={[gr.ORDERED_LIST_ITEM_SHOULD_NOT_BE_EMPTY]:_r},C={PARAGRAPH_SHOULD_NOT_BE_EMPTY:`PARAGRAPH_SHOULD_NOT_BE_EMPTY`,PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_BOLD:`PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_BOLD`,PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_ITALIC:`PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_ITALIC`,PARAGRAPH_SHOULD_NOT_CONTAIN_EMPTY_FORMATTING:`PARAGRAPH_SHOULD_NOT_CONTAIN_EMPTY_FORMATTING`,PARAGRAPH_SHOULD_NOT_CONTAIN_MULTIPLE_TEXT_BLOCKS:`PARAGRAPH_SHOULD_NOT_CONTAIN_MULTIPLE_TEXT_BLOCKS`,PARAGRAPH_SHOULD_NOT_CONTAIN_UNDERLINED_TEXT:`PARAGRAPH_SHOULD_NOT_CONTAIN_UNDERLINED_TEXT`,PARAGRAPH_SHOULD_NOT_RESEMBLE_HEADING:`PARAGRAPH_SHOULD_NOT_RESEMBLE_HEADING`,PARAGRAPH_SHOULD_NOT_RESEMBLE_LIST:`PARAGRAPH_SHOULD_NOT_RESEMBLE_LIST`},ni=_({condition:at,documentationId:`a023d975-1365-4057-bb23-d4c23bb52784`,messages:{nl:{}},rule:C.PARAGRAPH_SHOULD_NOT_BE_EMPTY,scope:`element`,selector:h.PARAGRAPH,severity:g.INFO}),ri={UNORDERED_LIST_ITEM_SHOULD_NOT_BE_EMPTY:`UNORDERED_LIST_ITEM_SHOULD_NOT_BE_EMPTY`},ii=_({condition:b,corrections:[{execute:e=>()=>e.remove(),label:{en:`Remove empty list item`,nl:`Leeg lijst-item verwijderen`}}],documentationId:`bfba7c3e-c172-43bd-9c45-e4e1699e3b8d`,messages:{nl:{href:`https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/opsommingen/`}},rule:ri.UNORDERED_LIST_ITEM_SHOULD_NOT_BE_EMPTY,scope:`element`,selector:h.UNORDERED_LIST_ITEM,severity:g.INFO}),ai=/^\s*[•\-*+]\s+/,oi={[ri.UNORDERED_LIST_ITEM_SHOULD_NOT_BE_EMPTY]:ii},si=2,ci=e=>e.substring(0,si),li=e=>ei.test(e),ui=e=>ai.test(e),di=e=>e.startsWith(`2`)?e.replace(`2`,`1`):e,fi=e=>li(ci(e.textContent??``)),pi=(e,t)=>e.replace(t?ei:ai,``),mi=(e,t,n)=>{if(!e.parentNode)return;let r=e.ownerDocument.createElement(t?`ol`:`ul`),i=[e];for(let e of n){let t=ci(e.textContent??``);if(!li(t)&&!ui(t))break;i.push(e)}for(let e of i)for(let n of ft(e)){if(y(n))continue;let e=r.ownerDocument.createElement(`li`);e.textContent=pi(n.trim(),t),r.append(e)}e.before(r);for(let e of i)e.remove()},hi=(e,{subsequentSiblingMatches:t})=>{let n=ci(e.textContent??``);if(!li(n)&&!ui(n))return!1;let[r]=t(e.localName);if(r!==void 0&&di(ci(r.textContent??``))===n)return!0;let i=ft(e);return i.length>1&&di(ci(i[1]??``))===n},gi=(e,t)=>{let n=st(e);return n.length!==0&&n.every(n=>{let r=n.parentElement?.closest(t);return r!=null&&e.contains(r)})},_i=e=>gi(e,h.BOLD),ea=e=>gi(e,h.ITALIC),ta=e=>e.matches(h.PARAGRAPH)&&e.closest(`hgroup`)!==null,na=({precedingMatches:e})=>e(`${h.HEADING}, ${h.PARAGRAPH}`).find(e=>!ta(e)),ra=(e,t)=>{let n=na(t);return n===void 0||n.matches(h.HEADING)},ia=e=>e instanceof Element&&e.tagName===`BR`,aa=e=>e.nodeType===Node.TEXT_NODE&&y(e.textContent??``),oa=e=>{let t=[],n=[],r=[];for(let i of e.childNodes)ia(i)||r.length>0&&aa(i)?r.push(i):(r.filter(ia).length>1?(t.push(n),n=[]):n.push(...r),r=[],n.push(i));return t.push(n),t.filter(e=>e.some(e=>!y(e.textContent??``)))},sa=(e,t)=>{let n=e.parentElement?.closest(h.BOLD);return n!=null&&t.contains(n)},ca=e=>[...e.querySelectorAll(h.BOLD)].filter(t=>!sa(t,e)),la=(e,t)=>{_i(e)&&ca(e).forEach(lt),ut(e,`h${t}`)},ua=e=>un(e).map(e=>({execute:t=>()=>la(t,e),label:{en:`Convert to heading level ${e}`,nl:`Omzetten naar kopniveau ${e}`}})),da={nl:{href:`https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/koppen/#opmaak-van-koppen`}},fa=e=>_i(e)&&cn(e),pa=_({condition:er(fa),corrections:(e,t)=>ua(t),documentationId:`eaff75d3-c9ae-4a03-81b0-05050d7d8b5a`,messages:da,rule:C.PARAGRAPH_SHOULD_NOT_RESEMBLE_HEADING,scope:`document`,selector:h.PARAGRAPH,severity:g.INFO}),ma=_({condition:tr(er(_i),fa,ra),corrections:(e,t)=>[{execute:e=>()=>e.querySelectorAll(h.BOLD).forEach(lt),label:{en:`Remove bold`,nl:`Dikgedrukt verwijderen`}},...ua(t)],documentationId:`d9c53eaf-16dd-42eb-bcc4-7d9f97283309`,messages:{nl:{}},rule:C.PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_BOLD,scope:`document`,selector:h.PARAGRAPH,severity:g.WARNING}),ha=_({condition:er(ea),corrections:[{execute:e=>()=>e.querySelectorAll(h.ITALIC).forEach(lt),label:{en:`Remove italic`,nl:`Schuingedrukt verwijderen`}},{execute:e=>()=>{e.querySelectorAll(h.ITALIC).forEach(lt);let t=e.ownerDocument.createElement(`blockquote`);e.replaceWith(t),t.append(e)},label:{en:`Convert to blockquote`,nl:`Omzetten naar citaat`}}],documentationId:`aeb01c78-8633-47bc-8fff-7aa1eec10130`,messages:{nl:{}},rule:C.PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_ITALIC,scope:`element`,selector:h.PARAGRAPH,severity:g.WARNING}),ga=_({condition:b,corrections:[{execute:e=>()=>e.remove(),label:{en:`Remove empty paragraph`,nl:`Lege alinea verwijderen`}}],documentationId:`3f813e8f-216d-4ffa-b928-9f2af13f8ef5`,messages:{nl:{explanation:`<p class="nl-paragraph">Het <code class="nl-code">&lt;{tag}&gt;</code>-element is leeg.</p>`}},payload:e=>({tag:e.tagName.toLowerCase()}),rule:C.PARAGRAPH_SHOULD_NOT_CONTAIN_EMPTY_FORMATTING,scope:`element`,selector:h.PARAGRAPH_FORMATTING,severity:g.WARNING}),_a=_({condition:e=>oa(e).length<=1,documentationId:`70e82a45-5dad-4615-b1b2-cc4c6b6a7e89`,messages:{nl:{}},rule:C.PARAGRAPH_SHOULD_NOT_CONTAIN_MULTIPLE_TEXT_BLOCKS,scope:`element`,selector:h.PARAGRAPH,severity:g.WARNING}),eo=_({condition:()=>!1,corrections:[{execute:e=>()=>lt(e),label:{en:`Remove underline`,nl:`Onderstreping verwijderen`}}],documentationId:`fe56a126-ed5b-406f-8240-fedd5b25d7cd`,messages:{nl:{href:`https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/tekst-benadrukken/#onderstrepen`,solutions:[`<p class="nl-paragraph">Verwijder de onderstreping van de tekst.</p>`]}},rule:C.PARAGRAPH_SHOULD_NOT_CONTAIN_UNDERLINED_TEXT,scope:`element`,selector:h.PARAGRAPH_UNDERLINE,severity:g.INFO}),to=_({condition:er(hi),corrections:[{execute:(e,{subsequentSiblingMatches:t})=>()=>mi(e,fi(e),t(e.localName)),label:{en:`Convert to list`,nl:`Omzetten naar lijst`}}],documentationId:`af5a0a05-bf3a-4218-b0de-f635f00a1456`,messages:{nl:{explanation:`<p class="nl-paragraph">Deze regels beginnen met <strong>{prefix}</strong> en vormen een lijst die niet als lijst is opgemaakt.</p>`,href:`https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/opsommingen/#genummerde-en-ongenummerde-lijsten`}},payload:e=>({prefix:ci(e.textContent??``).trim()}),rule:C.PARAGRAPH_SHOULD_NOT_RESEMBLE_LIST,scope:`document`,selector:h.PARAGRAPH,severity:g.ERROR}),no={[C.PARAGRAPH_SHOULD_NOT_BE_EMPTY]:ni,[C.PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_BOLD]:ma,[C.PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_ITALIC]:ha,[C.PARAGRAPH_SHOULD_NOT_CONTAIN_EMPTY_FORMATTING]:ga,[C.PARAGRAPH_SHOULD_NOT_CONTAIN_MULTIPLE_TEXT_BLOCKS]:_a,[C.PARAGRAPH_SHOULD_NOT_CONTAIN_UNDERLINED_TEXT]:eo,[C.PARAGRAPH_SHOULD_NOT_RESEMBLE_HEADING]:pa,[C.PARAGRAPH_SHOULD_NOT_RESEMBLE_LIST]:to},w={TABLE_CAPTION_SHOULD_NOT_BE_EMPTY:`TABLE_CAPTION_SHOULD_NOT_BE_EMPTY`,TABLE_CELL_SHOULD_NOT_BE_EMPTY:`TABLE_CELL_SHOULD_NOT_BE_EMPTY`,TABLE_MUST_HAVE_HEADINGS:`TABLE_MUST_HAVE_HEADINGS`,TABLE_MUST_HAVE_MULTIPLE_ROWS:`TABLE_MUST_HAVE_MULTIPLE_ROWS`},ro=_({condition:b,documentationId:`97c6b3f1-d6c7-4ed1-9ddf-a167a0bd56fa`,messages:{nl:{}},rule:w.TABLE_CAPTION_SHOULD_NOT_BE_EMPTY,scope:`element`,selector:h.TABLE_CAPTION,severity:g.INFO}),io=_({condition:at,documentationId:`a084b29d-120b-4ee2-97da-316e3e383cdf`,messages:{nl:{}},rule:w.TABLE_CELL_SHOULD_NOT_BE_EMPTY,scope:`element`,selector:h.TABLE_CELL,severity:g.INFO}),ao=e=>[...e.querySelectorAll(h.TABLE_ROW)],oo=e=>{let[t]=ao(e);return t!==void 0&&[...t.children].every(e=>e.matches(h.TABLE_HEADER))},so=e=>ao(e).every(e=>e.firstElementChild?.matches(h.TABLE_HEADER)===!0),co=_({condition:e=>ao(e).length===0||oo(e)||so(e),corrections:[{execute:e=>()=>{let[t]=ao(e);if(t)for(let e of t.children)ut(e,`th`)},label:{en:`Make first row a header row`,nl:`Eerste rij omzetten naar koprij`}}],documentationId:`ce51022e-eff9-454c-97ec-9c19ff86c18b`,messages:{nl:{}},rule:w.TABLE_MUST_HAVE_HEADINGS,scope:`element`,selector:h.TABLE,severity:g.WARNING}),lo={nl:{}},uo=2,fo=_({condition:e=>ao(e).length>=uo,corrections:[{execute:e=>()=>{let[t]=ao(e);if(!t)return;let n=e.ownerDocument.createElement(`tr`);n.append(...Array.from(t.children,()=>e.ownerDocument.createElement(`td`))),(e.querySelector(`tbody`)??e).append(n)},label:{en:`Add row`,nl:`Rij toevoegen`}}],documentationId:`0b5efab9-89c7-43d5-bd25-d83c061bfa4c`,messages:lo,rule:w.TABLE_MUST_HAVE_MULTIPLE_ROWS,scope:`element`,selector:h.TABLE,severity:g.WARNING}),po={[w.TABLE_CAPTION_SHOULD_NOT_BE_EMPTY]:ro,[w.TABLE_CELL_SHOULD_NOT_BE_EMPTY]:io,[w.TABLE_MUST_HAVE_HEADINGS]:co,[w.TABLE_MUST_HAVE_MULTIPLE_ROWS]:fo},mo={...v,...x,...ir,...cr,...gr,...C,...w,...ri},ho={...an,...rr,...sr,...hr,...ti,...no,...po,...oi},go=new Map([{id:`71b05efc-a912-4978-a483-f882abf8f7ab`,solutions:[{id:`47dd7a67-10db-4ba0-9915-89f70bae7a62`,$comment:`Schrijf in de term het woord dat de beschrijving uitlegt.`,html:`<p class="nl-paragraph">Schrijf in de term het woord dat de beschrijving uitlegt.</p>`}],subject:`description-list`,title:`Beschrijving staat bij een lege term`,explanation:`<p class="nl-paragraph">De term bij deze beschrijving is leeg. Je bezoeker weet dan niet welk woord de beschrijving uitlegt.</p>`},{id:`d43d4831-2d06-460a-980d-d52f4b18e3b6`,solutions:[{id:`d6dd1429-6250-449b-8c14-f85729278d43`,$comment:`Verwijder de beschrijving`,html:`<p class="nl-paragraph">Verwijder de lege beschrijving.</p>`},{id:`3c73f0b9-d05f-4d64-9af2-e9b09ecbb5a4`,$comment:`Schrijf de uitleg bij de term.`,html:`<p class="nl-paragraph">Schrijf de uitleg bij de term.</p>`}],subject:`description-list`,title:`Beschrijving is leeg`,explanation:`<p class="nl-paragraph">Bij de term staat geen uitleg. Je bezoeker weet dan niet wat het woord betekent.</p>`},{id:`17fb0798-7a0a-4900-b963-1cbb77cdcc7b`,solutions:[{id:`adc9814f-48f3-43f9-934f-d7e12a4b77a5`,$comment:`Verwijder de term`,html:`<p class="nl-paragraph">Verwijder de lege term.</p>`},{id:`9c467047-b0be-46f4-9986-5da72a470357`,$comment:`Schrijf in de term het woord dat je uitlegt.`,html:`<p class="nl-paragraph">Schrijf in de term het woord dat je uitlegt.</p>`}],subject:`description-list`,title:`Term is leeg`,explanation:`<p class="nl-paragraph">Deze term heeft geen tekst en geen beschrijving. De term voegt niets toe aan de lijst.</p>`},{id:`5ee9f34a-f0ae-43cf-a99f-08d69ebae5b6`,solutions:[{id:`28c47937-b5bd-4993-9f0a-023fc0af52ee`,$comment:`Schrijf bij de beschrijving de term die ze uitlegt.`,html:`<p class="nl-paragraph">Schrijf bij de beschrijving de term die ze uitlegt.</p>`}],subject:`description-list`,title:`Alle termen in de definitielijst zijn leeg`,explanation:`<p class="nl-paragraph">Geen enkele term in deze definitielijst heeft tekst. Je bezoeker weet bij geen enkele beschrijving welk woord ze uitlegt.</p>`},{id:`e012b43e-e5bc-415e-b520-40ee857b7c9d`,solutions:[{id:`5e4a865e-a8e9-475b-83ca-bb89d8a374ac`,$comment:`Verwijder de vette en cursieve opmaak`,html:`<p class="nl-paragraph">Verwijder de vette en cursieve opmaak uit de kop.</p>`}],subject:`heading`,title:`Kop bevat vette of cursieve tekst`,explanation:`<p class="nl-paragraph">Een kop valt al op door de opmaak van de kop. Vette of cursieve tekst in de kop geeft extra nadruk die niets toevoegt.</p>`},{id:`e2d23c1f-ca97-4a2e-b82a-511f6a9f5dc3`,solutions:[{id:`ed3aeb08-32d2-44d4-b685-eadb0ece03c7`,$comment:`Pas de kleur van de tekst of achtergrond aan, voor een contrastratio van ten minste 4,5:1, of 3:1 voor grote tekst.`,html:`<p class="nl-paragraph">Pas de kleur van de tekst of achtergrond aan, voor een contrastratio van ten minste:</p>
<ul class="ams-unordered-list" role="list">
<li class="ams-unordered-list__item">3:1 voor tekst van 24 pixels of groter.</li>
<li class="ams-unordered-list__item">3:1 voor dikgedrukte tekst van 19 pixels of groter.</li>
<li class="ams-unordered-list__item">4,5:1 voor de overige tekst.</li>
</ul>
<p class="nl-paragraph">Test de contrastratio van je voor- en achtergrondkleur met de <a href="https://nldesignsystem.nl/contrast/" class="nl-link">NL Design System contrasttool</a>.</p>`}],subject:`heading`,title:`De koptekst heeft een te laag contrast`,explanation:`<p class="nl-paragraph">De tekst is niet goed leesbaar omdat de kleur van de tekst te weinig contrasteert met de kleur van de achtergrond. Mensen die kleurenblind of slechtziend zijn, kunnen de tekst hierdoor niet goed lezen.</p>`},{id:`fb095afe-ac78-4a77-97f6-769253aa3a54`,solutions:[{id:`da4b6e8a-2621-4037-8730-6ea7821b0d0e`,$comment:`Zorg ervoor dat de kop de inhoud eronder beschrijft.`,html:`<p class="nl-paragraph">Zorg ervoor dat de kop de inhoud eronder beschrijft.</p>`}],subject:`heading`,title:`De koptekst geeft niet genoeg informatie`,explanation:`<p class="nl-paragraph">De koptekst geeft niet genoeg informatie over de content die eronder staat. Goede koppen zijn belangrijk om snel in te kunnen schatten of de informatie die de bezoeker zoekt op de pagina staat.</p>`},{id:`c4ef9fcd-016e-4f8f-aea7-6f7e5bcd6fe2`,solutions:[{id:`b67939a5-91e1-4570-812e-f74fd314a749`,$comment:`Verwijder de kop`,html:`<p class="nl-paragraph">Verwijder de lege kop.</p>`},{id:`5cf185a4-d719-4a97-b6f6-fd82005abda3`,$comment:`Voeg een duidelijke koptekst toe.`,html:`<p class="nl-paragraph">Voeg een duidelijke koptekst toe.</p>`}],subject:`heading`,title:`Kop heeft geen inhoud`,explanation:`<p class="nl-paragraph">Er is een kop zonder inhoud.</p>`},{id:`d6dbbd5b-fe0e-4a8e-b463-ab838434b134`,solutions:[{id:`6b5d1113-fbfa-41ea-8545-a178b245f76d`,$comment:`Plaats een beschrijvende koptekst voor de pagina in de kop van niveau 1.`,html:`<p class="nl-paragraph">Plaats een beschrijvende koptekst voor de pagina in de kop van niveau 1.</p>`}],subject:`heading`,title:`Kop van niveau 1 geeft niet genoeg informatie over de inhoud van de pagina`,explanation:`<p class="nl-paragraph">De tekst in de kop van niveau 1 geeft niet genoeg informatie over de inhoud van de pagina. Kopniveau 1 is de belangrijkste koptekst op de pagina en helpt bezoekers inschatten welke content er op de pagina staat.</p>`},{id:`0f185b42-34f9-4c50-a3fb-4d0d384d62bf`,solutions:[{id:`5b9da4ce-4a1d-4d21-ae56-158c79683048`,$comment:`Verander in kopniveau 2`,html:`<p class="nl-paragraph">Gebruik een kop van niveau 1 als eerste koptekst op de pagina. Pas het niveau van de andere kopteksten op de pagina aan.</p>`}],subject:`heading`,title:`Meer dan één kop van niveau 1 op de pagina`,explanation:`<p class="nl-paragraph">Er is meer dan één kop van niveau 1 op de pagina. De tekst in een kop van niveau 1 beschrijft de content op de pagina. Gebruik daarom altijd maar één kop van niveau 1 per pagina.</p>`},{id:`8098ec60-6e7b-435f-9727-499a7f723cda`,solutions:[{id:`d2ad7394-532a-4d32-87b3-fbce82dff0ab`,$comment:`Voeg een koptekst van niveau 1 toe aan het begin van de pagina.`,html:`<p class="nl-paragraph">Voeg een koptekst van niveau 1 toe aan het begin van de pagina.</p>`}],subject:`heading`,title:`Geen kop van niveau 1 op de pagina`,explanation:`<p class="nl-paragraph">Er is geen kop van niveau 1 op de pagina. De koptekst in de kop van niveau 1 beschrijft de inhoud van de pagina en is daarom een belangrijk navigatiemiddel voor bezoekers die gebruikmaken van hulpsoftware.</p>`},{id:`aa16aadc-a188-44e5-b8f7-b78ccbb7a6b9`,solutions:[{id:`b0c4ad2b-f260-40d3-a866-aa38b325d154`,$comment:`Zorg ervoor dat de paginatitel en de koptekst in kopniveau 1 hetzelfde zijn.`,html:`<p class="nl-paragraph">Zorg ervoor dat de paginatitel en de koptekst in kopniveau 1 hetzelfde zijn.</p>`}],subject:`heading`,title:`Koptekst in kopniveau 1 is niet hetzelfde als de paginatitel`,explanation:`<p class="nl-paragraph">De koptekst in de kop van niveau 1 komt niet overeen met de paginatitel in het <code class="nl-code" dir="ltr" translate="no">title</code>-element in de <code class="nl-code" dir="ltr" translate="no">head</code> van de pagina. De paginatitel is de tekst die in het browsertabblad staat en is een belangrijk navigatiemiddel voor bezoekers die gebruikmaken van hulpsoftware. Het is daarom verwarrend als de paginatitel en de eerste koptekst op de pagina niet hetzelfde zijn.</p>`},{id:`016811b4-980c-4f23-9034-42d4e83585a3`,solutions:[{id:`066bc53c-6848-4db6-b852-a8e6cbd7dd62`,$comment:`Geef aan welke taal dit stuk tekst heeft.`,html:`<p class="nl-paragraph">Geef aan welke taal dit stuk tekst heeft.</p>`},{id:`ccec3484-8d50-49bc-829e-55184fffbdf0`,$comment:`Vertaal de tekst naar de hoofdtaal van de pagina.`,html:`<p class="nl-paragraph">Vertaal de tekst naar de hoofdtaal van de pagina.</p>`}],subject:`heading`,title:`Koptekst heeft een andere taal dan de taal die is aangegeven`,explanation:`<p class="nl-paragraph">De koptekst heeft een andere taal dan de tekst eromheen, maar de pagina geeft die taal niet aan. Een screenreader leest de tekst daarom niet voor in de taal van de tekst.</p>`},{id:`586da28e-8e70-4844-a0dd-61eb4ecd7017`,solutions:[{id:`6581c26a-13b9-482d-a433-147f29110227`,$comment:`Verander in een alinea`,html:`<p class="nl-paragraph">Verander de kop in een gewone alinea.</p>`},{id:`9b40ed7f-74d9-46df-8e0c-fa87582a05c0`,$comment:`Gebruik een citaatblok als de tekst een citaat is.`,html:`<p class="nl-paragraph">Wil je een tekst uitlichten omdat het een citaat is? Gebruik dan een citaatblok.</p>`}],subject:`heading`,title:`Kop gebruikt voor grotere tekst, maar de tekst is geen kop`,explanation:`<p class="nl-paragraph">De tekst is geen kop voor de content eronder, maar is wel als koptekst opgemaakt. Dit is verwarrend voor bezoekers die gebruikmaken van een screenreader, want de screenreader leest de tekst voor als koptekst.</p>`},{id:`2bd2f0a4-fa95-4ce5-8e16-1dfd7d959193`,solutions:[{id:`b54d2300-40dc-40e0-a1b9-2b05ce2be165`,$comment:`Verander het kopniveau`,html:`<p class="nl-paragraph">Sla geen kopniveaus over.</p>`}],subject:`heading`,title:`Koppen slaan een of meer niveaus over`,explanation:`<p class="nl-paragraph">De koppen slaan een of meer niveaus over. De kopniveaus op een pagina geven structuur aan de content op de pagina en zijn daarom een belangrijk navigatiemiddel voor bezoekers die gebruikmaken van hulpsoftware. Ga je een niveau dieper, sla dan geen niveau over: na een kop 2 komt een kop 3. Terug naar een hoger niveau mag wel in één keer, bijvoorbeeld van een kop 4 naar een kop 2.</p>`},{id:`d43f3487-06f8-4298-9172-be918f62f406`,solutions:[{id:`4a348bca-6488-4592-a51e-af75a13a8439`,$comment:`Verwijder de link`,html:`<p class="nl-paragraph">Verwijder de link.</p>`},{id:`addf563c-d03d-4f4b-9f0c-c7bf10846b4b`,$comment:`Voeg een linktekst toe.`,html:`<p class="nl-paragraph">Voeg een linktekst toe.</p>`}],subject:`link`,title:`Er is geen linktekst voor hulpsoftware beschikbaar`,explanation:`<p class="nl-paragraph">De link heeft geen inhoud en daardoor is er geen linktekst aanwezig voor hulpsoftware. Hierdoor weten gebruikers die gebruik maken van een screenreader niet waar de link naartoe gaat.</p>`},{id:`a164eb81-92c1-4378-aad1-5a9e512d90d9`,solutions:[{id:`6d4fc363-ceff-4fd4-ba4a-b164e6e15f49`,$comment:`Pas de kleur van de tekst of achtergrond aan, voor een contrastratio van ten minste 4,5:1, of 3:1 voor grote tekst.`,html:`<p class="nl-paragraph">Pas de kleur van de tekst of achtergrond aan, voor een contrastratio van ten minste:</p>
<ul class="ams-unordered-list" role="list">
<li class="ams-unordered-list__item">3:1 voor tekst van 24 pixels of groter.</li>
<li class="ams-unordered-list__item">3:1 voor dikgedrukte tekst van 19 pixels of groter.</li>
<li class="ams-unordered-list__item">4,5:1 voor de overige tekst.</li>
</ul>
<p class="nl-paragraph">Test de contrastratio van je voor- en achtergrondkleur met de <a href="https://nldesignsystem.nl/contrast/" class="nl-link">NL Design System contrasttool</a>.</p>`}],subject:`link`,title:`De linktekst heeft een te laag contrast`,explanation:`<p class="nl-paragraph">De tekst is niet goed leesbaar omdat de kleur van de tekst te weinig contrasteert met de kleur van de achtergrond. Mensen die kleurenblind of slechtziend zijn, kunnen de tekst hierdoor niet goed lezen.</p>`},{id:`424870f7-c4c5-4822-b74b-9cd1f6e30d29`,solutions:[{id:`29e4a294-72c6-4168-9148-559f9e4af096`,$comment:`Zorg ervoor dat de linktekst beschrijft waar de bezoeker naartoe gaat.`,html:`<p class="nl-paragraph">Zorg ervoor dat de linktekst beschrijft waar de bezoeker naartoe gaat.</p>`}],subject:`link`,title:`De linktekst geeft niet voldoende informatie`,explanation:`<p class="nl-paragraph">De tekst in de link beschrijft niet voldoende waar de link naartoe gaat. Dit is verwarrend voor screenreadergebruikers. Zij kunnen met de Tab-toets langs links en knoppen navigeren, maar missen dan de context van andere tekst die informatie geeft over waar de link naartoe gaat.</p>`},{id:`e1e7a57c-e261-437e-96bd-e8bef2316dc4`,solutions:[{id:`afe816dc-0ee5-4267-815d-55f7b173dffe`,$comment:`Zorg ervoor dat de link duidelijk herkenbaar is, bijvoorbeeld door de linktekst te onderstrepen.`,html:`<p class="nl-paragraph">Zorg ervoor dat de link duidelijk herkenbaar is, bijvoorbeeld door de linktekst te onderstrepen.</p>`}],subject:`link`,title:`De linktekst is niet herkenbaar als link`,explanation:`<p class="nl-paragraph">De tekst is een link, maar het is niet goed zichtbaar dat het een link is. Bezoekers weten daarom niet dat ze op de link kunnen klikken.</p>`},{id:`167ac866-d83d-4b5b-902e-0e7840876ca2`,solutions:[{id:`4512b111-4e60-473d-9159-03047d45ce63`,$comment:`Zorg ervoor dat de link bereikbaar en bedienbaar is met het toetsenbord.`,html:`<p class="nl-paragraph">Zorg ervoor dat de link bereikbaar en bedienbaar is met het toetsenbord.</p>`}],subject:`link`,title:`De link is niet bedienbaar met het toetsenbord`,explanation:`<p class="nl-paragraph">De tekst is een link, maar de link is niet bereikbaar en/of bedienbaar met het toetsenbord. Sommige bezoekers kunnen geen muis gebruiken, en kunnen hierdoor de link nu ook niet openen.</p>`},{id:`60a9635b-5dc9-4b8f-9491-e79c83338466`,solutions:[{id:`5aa10801-b812-4540-94b7-77dc70713c81`,$comment:`Geef aan welke taal dit stuk tekst heeft.`,html:`<p class="nl-paragraph">Geef aan welke taal dit stuk tekst heeft.</p>`},{id:`e97a0b69-8efa-4b29-a372-cab7912963ba`,$comment:`Vertaal de tekst naar de hoofdtaal van de pagina.`,html:`<p class="nl-paragraph">Vertaal de tekst naar de hoofdtaal van de pagina.</p>`}],subject:`link`,title:`Linktekst heeft een andere taal dan de taal die is aangegeven`,explanation:`<p class="nl-paragraph">De linktekst heeft een andere taal dan de tekst er omheen, maar dat is niet aangegeven. Een screenreader leest de tekst daarom niet voor in de taal van de tekst.</p>`},{id:`1cca2df8-1d99-4c06-8573-5926a876717c`,solutions:[{id:`9d2c535a-ea16-4850-98eb-c8a6d6824786`,$comment:`Zorg ervoor dat de link een duidelijke focusrand of focusstijl heeft.`,html:`<p class="nl-paragraph">Zorg ervoor dat de link een duidelijke focusrand of focusstijl heeft.</p>`}],subject:`link`,title:`De link heeft geen zichtbare focusrand`,explanation:`<p class="nl-paragraph">Het is niet zichtbaar wanneer de link toetsenbordfocus heeft. Bezoekers die met het toetsenbord navigeren, kunnen daardoor niet zien of de link focus heeft.</p>`},{id:`6fa9cdb8-452e-4953-8693-d5d722e662b5`,solutions:[{id:`f16e70fc-5352-441a-825a-e310dd327593`,$comment:`Pas de kleur van de tekst of achtergrond aan`,html:`<p class="nl-paragraph">Pas de kleur van de tekst of achtergrond aan, voor een contrastratio van ten minste:</p>
<ul class="ams-unordered-list" role="list">
<li class="ams-unordered-list__item">3:1 voor tekst van 24 pixels of groter.</li>
<li class="ams-unordered-list__item">3:1 voor dikgedrukte tekst van 19 pixels of groter.</li>
<li class="ams-unordered-list__item">4,5:1 voor de overige tekst.</li>
</ul>
<p class="nl-paragraph">Dit geldt zowel voor het teken of cijfer dat de ordening aangeeft, als de tekst in het lijst-item.</p>
<p class="nl-paragraph">Test de contrastratio van je voor- en achtergrondkleur met de <a href="https://nldesignsystem.nl/contrast/" class="nl-link">NL Design System contrasttool</a>.</p>`}],subject:`ordered-list`,title:`Tekst in de opsomming heeft een te laag contrast`,explanation:`<p class="nl-paragraph">De tekst is niet goed leesbaar omdat de kleur van de tekst te weinig contrasteert met de kleur van de achtergrond. Mensen die kleurenblind of slechtziend zijn, kunnen de tekst hierdoor niet goed lezen.</p>`},{id:`d7c09976-3560-4e91-adcb-f2f97221cf65`,solutions:[{id:`b3e08e74-4aef-474f-abd6-6068ecbf7e72`,$comment:`Verwijder het lijst-item`,html:`<p class="nl-paragraph">Verwijder het lege lijst-item.</p>`},{id:`42058ab9-bca3-44b7-aeb7-5c51283fd378`,$comment:`Schrijf tekst in het lijst-item.`,html:`<p class="nl-paragraph">Schrijf tekst in het lijst-item.</p>`}],subject:`ordered-list`,title:`Lijst-item is leeg`,explanation:`<p class="nl-paragraph">Een screenreader telt het lege lijst-item mee en leest het voor zonder tekst.</p>`},{id:`550516c3-0a31-4b3d-b03c-330e6ea34706`,solutions:[{id:`2d53683a-c4a9-4c35-8705-f0c6ea595b83`,$comment:`Geef aan welke taal dit stuk tekst heeft`,html:`<p class="nl-paragraph">Geef aan welke taal dit stuk tekst heeft.</p>`},{id:`7d726a7c-a780-4dd2-a94d-3ced78e22139`,$comment:`Vertaal de tekst naar de hoofdtaal van de pagina`,html:`<p class="nl-paragraph">Vertaal de tekst naar de hoofdtaal van de pagina.</p>`}],subject:`ordered-list`,title:`Tekst in de opsomming heeft een andere taal dan de taal die is aangegeven`,explanation:`<p class="nl-paragraph">Tekst in de opsomming is in een andere taal dan de tekst er omheen, maar dat is niet aangegeven. Een screenreader leest de tekst daarom niet in de juiste taal voor.</p>`},{id:`052b29ce-9583-4ffa-b14f-53ea1cb43bf5`,solutions:[{id:`fbb7eea3-6aa7-4793-8ffa-18e11abd2e2d`,$comment:`Maak de tekst op als lijst`,html:`<p class="nl-paragraph">Maak gebruik van de optie in je editor om tekst op te maken als lijst.</p>`}],subject:`ordered-list`,title:`De opsomming bestaat niet uit een lijst-element en lijst-items`,explanation:`<p class="nl-paragraph">De opsomming is niet opgemaakt als een echte lijst, maar met zelf getypte tekens. Hierdoor is de opsomming niet herkenbaar als lijst voor bezoekers die gebruik maken van een screenreader.</p>`},{id:`6d61fe26-eda8-40b7-898f-a84ba58562f6`,solutions:[{id:`da9afe7a-bd04-4aab-86e5-90aa7ba27111`,$comment:`Pas de kleur van de tekst of achtergrond aan, zodat de contrastratio ten minste 4,5:1 is.`,html:`<p class="nl-paragraph">Pas de kleur van de tekst of achtergrond aan, zodat de contrastratio ten minste 4,5:1 is.</p>`}],subject:`paragraph`,title:`De tekst heeft een te laag contrast`,explanation:`<p class="nl-paragraph">De tekst is niet goed leesbaar omdat de kleur van de tekst te weinig contrasteert met de kleur van de achtergrond. Mensen die kleurenblind of slechtziend zijn, kunnen de tekst hierdoor niet goed lezen.</p>`,relatedguidelines:`<p class="nl-paragraph">NL Design System richtlijnen:</p>
<ul class="ams-unordered-list" role="list">
<li class="ams-unordered-list__item"><a href="https://nldesignsystem.nl/richtlijnen/stijl/kleuren/contrast-tekst/" class="nl-link">Design: Zorg voor voldoende kleurcontrast voor tekst tegen de achtergrond</a></li>
<li class="ams-unordered-list__item"><a href="https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/kleurgebruik-in-tekst/" class="nl-link">Content: Gebruik van kleur in tekst</a></li>
</ul>`},{id:`aeb01c78-8633-47bc-8fff-7aa1eec10130`,solutions:[{id:`c105953a-7124-421c-b4ce-1999ffe1793f`,$comment:`Gebruik de optie om tekst schuingedrukt te maken alleen voor de belangrijkste woorden of zinnen die extra aandacht moeten krijgen.`,html:`<p class="nl-paragraph">Gebruik de optie om tekst schuingedrukt te maken alleen voor de belangrijkste woorden of zinnen die extra aandacht moeten krijgen.</p>`},{id:`37f5e3a8-f7aa-4a9e-80c1-967bc5079b87`,$comment:`Verander in een Lead Paragraph`,html:`<p class="nl-paragraph">Wil je de hele alinea anders stylen omdat het de introductie van de pagina is? Gebruik dan de Lead Paragraph variant.</p>`},{id:`77bb06bc-47df-4d55-9902-48f641399160`,$comment:`Zet de tekst in een citaatblok zonder schuingedrukte opmaak.`,html:`<p class="nl-paragraph">Wil je de hele alinea anders vormgeven omdat de tekst een citaat is? Verwijder dan de schuingedrukte opmaak in de alinea en zet de tekst in een citaatblok.</p>`}],subject:`paragraph`,title:`Hele alinea is schuingedrukt`,explanation:`<p class="nl-paragraph">De hele alinea is schuingedrukt. Hierdoor krijgt de tekst in code een andere betekenis, namelijk dat de tekst extra nadruk nodig heeft.</p>`},{id:`a023d975-1365-4057-bb23-d4c23bb52784`,solutions:[{id:`6ecd0339-9464-429b-964c-078ff1b8bea9`,$comment:`Verwijder de alinea`,html:`<p class="nl-paragraph">Verwijder de lege alinea.</p>`}],subject:`paragraph`,title:`Alinea heeft geen inhoud`,explanation:`<p class="nl-paragraph">Er is een alinea zonder inhoud.</p>`},{id:`3f813e8f-216d-4ffa-b928-9f2af13f8ef5`,solutions:[{id:`50e14f8a-f248-4c6f-bc76-5e1e79347514`,$comment:`Verwijder de lege opmaak`,html:`<p class="nl-paragraph">Verwijder de lege opmaak.</p>`}],subject:`paragraph`,title:`Lege opmaak in de tekst`,explanation:`<p class="nl-paragraph">Het gaat om opmaak zonder woorden erin, bijvoorbeeld vet of een markering. Je bezoeker ziet die niet, maar hulpsoftware kan de opmaak wel tegenkomen.</p>`},{id:`791abb4e-8e26-44d4-9478-900525b34740`,solutions:[{id:`15ef7f3a-280e-486f-ac2b-fd8e605d5bbd`,$comment:`Geef aan welke taal dit stuk tekst heeft.`,html:`<p class="nl-paragraph">Geef aan welke taal dit stuk tekst heeft.</p>`},{id:`e3dab036-5a90-498e-b70f-6330c7d29bc6`,$comment:`Vertaal de tekst naar de hoofdtaal van de pagina.`,html:`<p class="nl-paragraph">Vertaal de tekst naar de hoofdtaal van de pagina.</p>`}],subject:`paragraph`,title:`Tekst heeft een andere taal dan de taal die is aangegeven`,explanation:`<p class="nl-paragraph">De tekst heeft een andere taal dan de tekst er omheen, maar dat is niet aangegeven. Een screenreader leest de tekst daarom niet voor in de taal van de tekst.</p>`},{id:`70e82a45-5dad-4615-b1b2-cc4c6b6a7e89`,solutions:[{id:`fb4a51ac-9462-4d15-98c9-d007269b974a`,$comment:`Maak aparte alinea's`,html:`<p class="nl-paragraph">Plaats ieder tekstblok in een eigen alinea.</p>`}],subject:`paragraph`,title:`Meerdere tekstblokken in één alinea`,explanation:`<p class="nl-paragraph">Meerdere tekstblokken zijn alleen gescheiden met witregels, in plaats van dat ze ieder als aparte alinea zijn opgemaakt. Hierdoor is er in code geen onderscheid tussen de tekstblokken. Een screenreader mist daardoor natuurlijke pauze-momenten in de tekst tijdens het voorlezen. Daarnaast kan een screenreadergebruiker niet met een sneltoets naar het volgende tekstblok gaan, omdat de tekstblokken samen als één alinea opgemaakt zijn.</p>`},{id:`eaff75d3-c9ae-4a03-81b0-05050d7d8b5a`,solutions:[{id:`89e584a4-f1a9-4a55-a785-e68494af52a7`,$comment:`Verander in een kop`,html:`<p class="nl-paragraph">Verander de alinea in een kop.</p>`},{id:`3c92684e-62b1-4d69-b621-de17081e08d3`,$comment:`Verwijder de vette opmaak`,html:`<p class="nl-paragraph">Verwijder de vette opmaak als de tekst geen kop is.</p>`}],subject:`paragraph`,title:`Alinea ziet eruit als een kop`,explanation:`<p class="nl-paragraph">De alinea is kort en helemaal vet. Een screenreader herkent de tekst niet als kop. Wie met sneltoetsen door de koppen gaat, komt deze tekst niet tegen.</p>`},{id:`af5a0a05-bf3a-4218-b0de-f635f00a1456`,solutions:[{id:`e7347d49-e751-4f82-9105-0f8ef77e3bba`,$comment:`Verander in een opsomming`,html:`<p class="nl-paragraph">Verander de regels in een opsomming.</p>`},{id:`77ec1d80-1931-40f3-bf4a-502cdffb98c6`,$comment:`Verander in een genummerde lijst`,html:`<p class="nl-paragraph">Verander de regels in een genummerde lijst.</p>`}],subject:`paragraph`,title:`Regels zien eruit als een lijst`,explanation:`<p class="nl-paragraph">Elke regel begint met een getypt teken, zoals een streepje of een nummer. Hulpsoftware herkent dat niet als lijst.</p>`},{id:`d9c53eaf-16dd-42eb-bcc4-7d9f97283309`,solutions:[{id:`74aecf37-a8b4-4f1e-bb94-ece433dae463`,$comment:`Verander in een kop`,html:`<p class="nl-paragraph">Wil je een kop toevoegen boven een sectie? Gebruik dan een kop van het juiste niveau.</p>`},{id:`1fe5239b-fc3f-4855-b25f-e2f5e12fe754`,$comment:`Gebruik de optie om tekst dikgedrukt te maken alleen voor de woorden of zinnen die extra aandacht nodig hebben.`,html:`<p class="nl-paragraph">Gebruik de optie om tekst dikgedrukt te maken alleen voor de woorden of zinnen die extra aandacht nodig hebben.</p>`},{id:`30bbfc7a-5416-4526-a96d-3483fe3ca3a6`,$comment:`Verander in een Lead Paragraph`,html:`<p class="nl-paragraph">Wil je de hele alinea een ander design geven omdat het de introductietekst is? Gebruik dan de Lead Paragraph variant.</p>`}],subject:`paragraph`,title:`Hele alinea is dikgedrukt`,explanation:`<p class="nl-paragraph">De hele alinea is dikgedrukt. Hierdoor krijgt de tekst in code een andere betekenis, namelijk dat de tekst belangrijker is dan tekst die niet dikgedrukt is.</p>`},{id:`fe56a126-ed5b-406f-8240-fedd5b25d7cd`,solutions:[{id:`e9754076-2d72-48f5-a64f-ca05a875e0b0`,$comment:`Verwijder de onderstreping`,html:`<p class="nl-paragraph">Haal de onderstreping weg.</p>`},{id:`7d6268c4-7e5f-4db1-ae8d-2717e10c832b`,$comment:`Benadruk tekst op een andere manier, bijvoorbeeld door de tekst dik- of schuingedrukt te maken.`,html:`<p class="nl-paragraph">Benadruk tekst op een andere manier, bijvoorbeeld door de tekst dik- of schuingedrukt te maken.</p>`}],subject:`paragraph`,title:`Tekst is onderstreept`,explanation:`<p class="nl-paragraph">De tekst is onderstreept, maar geen link. Bezoekers verwachten dat onderstreepte woorden in een zin links zijn waar ze op kunnen klikken.</p>`},{id:`97c6b3f1-d6c7-4ed1-9ddf-a167a0bd56fa`,solutions:[{id:`dec7dd0b-0bac-4acd-9395-e2b22f2647e2`,$comment:`Vul het bijschrift in`,html:`<p class="nl-paragraph">Schrijf in het bijschrift waar de tabel over gaat.</p>`}],subject:`table`,title:`Bijschrift van de tabel is leeg`,explanation:`<p class="nl-paragraph">Het bijschrift zegt in een paar woorden waar de tabel over gaat. Is het bijschrift leeg, dan weet de lezer niet waar de tabel over gaat.</p>`},{id:`a084b29d-120b-4ee2-97da-316e3e383cdf`,solutions:[{id:`c17be727-98df-4bce-9a38-8c0b23990ce1`,$comment:`Vul de cel in`,html:`<p class="nl-paragraph">Vul de cel in. Heb je voor deze cel geen gegevens, schrijf dan “geen” of “niet van toepassing”.</p>`}],subject:`table`,title:`Tabelcel is leeg`,explanation:`<p class="nl-paragraph">Bij een lege cel weet de lezer niet of er gegevens ontbreken, of dat er niets in hoort.</p>`},{id:`2b68e510-594f-48b2-854f-c33ea399c961`,solutions:[{id:`5d35b774-692d-43c1-8183-82c055d23794`,$comment:`Splits de tabel`,html:`<p class="nl-paragraph">Splits de tabel in meerdere eenvoudige tabellen.</p>`}],subject:`table`,title:`Tabel heeft samengevoegde cellen`,explanation:`<p class="nl-paragraph">Een samengevoegde cel loopt over meer dan één kolom of rij. Een screenreader leest bij elke cel de kop van de kolom en de rij voor. Volgens de richtlijn Tabellen kunnen samengevoegde cellen een tabel minder toegankelijk maken.</p>`},{id:`46448cfb-a158-4fd8-93e3-1e9996b6cbd5`,solutions:[{id:`8f859040-bbb2-498a-ac8b-0a71697c7074`,$comment:`Maak van de eerste kolom een kopkolom`,html:`<p class="nl-paragraph">Zegt de eerste kolom waar de rij over gaat? Maak er dan een kopkolom van.</p>`}],subject:`table`,title:`Tabel heeft geen kopkolom`,explanation:`<p class="nl-paragraph">De kopkolom is de eerste kolom van de tabel. Daarin staat waar elke rij over gaat. Een screenreader leest bij elke cel de kop van de rij voor. Niet elke tabel heeft een kopkolom nodig. Zegt de eerste kolom niet waar de rij over gaat, dan is een koprij genoeg.</p>`},{id:`ce51022e-eff9-454c-97ec-9c19ff86c18b`,solutions:[{id:`91905c23-3668-49a3-8cc0-856dc8ddf42e`,$comment:`Maak van de eerste rij een koprij`,html:`<p class="nl-paragraph">Maak van de eerste rij een koprij.</p>`}],subject:`table`,title:`Tabel heeft geen koprij`,explanation:`<p class="nl-paragraph">De koprij is de bovenste rij van de tabel. Daarin staat waar elke kolom over gaat. Een screenreader leest bij elke cel de kop van de kolom voor. Zonder koprij weet de lezer niet bij welke kolom een cel hoort.</p>`},{id:`0b5efab9-89c7-43d5-bd25-d83c061bfa4c`,solutions:[{id:`8ff21dad-b9e5-421e-af8f-c4cf5b93cb5c`,$comment:`Voeg een rij toe`,html:`<p class="nl-paragraph">Voeg rijen toe met de gegevens die je wilt vergelijken.</p>`},{id:`027ef5b8-fec4-48ec-8a01-115b0808f394`,$comment:`Zet de inhoud in gewone tekst`,html:`<p class="nl-paragraph">Zet de inhoud van de tabel in gewone tekst.</p>`}],subject:`table`,title:`Tabel heeft minder dan twee rijen`,explanation:`<p class="nl-paragraph">Met een tabel laat je het verband zien tussen gegevens in rijen en kolommen. Een tabel met één rij heeft geen gegevens om te vergelijken. Bestaat de tabel alleen uit een koprij, dan staan er helemaal geen gegevens in. Een screenreader meldt toch dat er een tabel is, en noemt bij elke cel de rij en de kolom. Dat is verwarrend voor de lezer.</p>`},{id:`3ccb42d6-2ef8-4c24-ac25-4a9beb3d234a`,solutions:[{id:`3daee841-3202-44a8-8ff8-1ff3aec5ad72`,$comment:`Pas het contrast aan`,html:`<p class="nl-paragraph">Pas de kleur van het opsommingsteken of de achtergrond aan, zodat de contrastratio ten minste 3:1 is.</p>`}],subject:`unordered-list`,title:`Opsommingsteken heeft een te laag contrast`,explanation:`<p class="nl-paragraph">Het opsommingsteken van het lijst-item heeft een te laag contrast. Mensen die kleurenblind of slechtziend zijn zien hierdoor niet goed dat het om een opsomming gaat.</p>`},{id:`fc38c290-658a-4b1c-ae6f-eac5eb0fb629`,solutions:[{id:`d91bf650-c591-4206-8767-47caff334a12`,$comment:`Pas het contrast aan`,html:`<p class="nl-paragraph">Pas de kleur van de tekst of achtergrond aan, zodat de contrastratio ten minste 4,5:1 is.</p>`}],subject:`unordered-list`,title:`Tekst in de opsomming heeft een te laag contrast`,explanation:`<p class="nl-paragraph">De tekst is niet goed leesbaar omdat de kleur van de tekst te weinig contrasteert met de kleur van de achtergrond. Mensen die kleurenblind of slechtziend zijn kunnen de tekst hierdoor niet goed lezen.</p>`},{id:`bfba7c3e-c172-43bd-9c45-e4e1699e3b8d`,solutions:[{id:`f818917f-0579-4e46-9447-42afc2907175`,$comment:`Verwijder het lijst-item`,html:`<p class="nl-paragraph">Verwijder het lege lijst-item.</p>`},{id:`490a44e0-3c86-4786-abd5-ae299cf13d86`,$comment:`Schrijf tekst in het lijst-item.`,html:`<p class="nl-paragraph">Schrijf tekst in het lijst-item.</p>`}],subject:`unordered-list`,title:`Lijst-item is leeg`,explanation:`<p class="nl-paragraph">Een screenreader telt het lege lijst-item mee en leest het voor zonder tekst.</p>`},{id:`df01b322-bdd6-4989-947c-d61d429fcd75`,solutions:[{id:`246c8003-9739-4786-bf0b-6605823a5fee`,$comment:`Geef aan welke taal dit stuk tekst heeft`,html:`<p class="nl-paragraph">Geef aan welke taal dit stuk tekst heeft.</p>`},{id:`33562646-8021-4ed2-b65d-d9eb8bbb9e26`,$comment:`Vertaal de tekst naar de hoofdtaal van de pagina`,html:`<p class="nl-paragraph">Vertaal de tekst naar de hoofdtaal van de pagina.</p>`}],subject:`unordered-list`,title:`Tekst in de opsomming heeft een andere taal dan de taal die is aangegeven`,explanation:`<p class="nl-paragraph">De tekst heeft een andere taal dan de tekst er omheen, maar dat is niet aangegeven. Een screenreader leest de tekst daarom niet in de juiste taal voor.</p>`},{id:`fd53f85c-a0bb-45b5-bb92-b8526fa0fd22`,solutions:[{id:`d970f641-5c8b-45ba-b1a2-f0e5200bbf3e`,$comment:`Maak de tekst op als lijst`,html:`<p class="nl-paragraph">Maak gebruik van de optie in je editor om tekst op te maken als lijst.</p>`}],subject:`unordered-list`,title:`De opsomming bestaat niet uit een lijst-element en lijst-items`,explanation:`<p class="nl-paragraph">De opsomming is niet opgemaakt als een echte lijst, maar met zelf getypte tekens. Hierdoor is de opsomming niet herkenbaar als lijst voor bezoekers die gebruikmaken van een screenreader.</p>`}].map(({id:e,explanation:t,solutions:n,title:r})=>[e,{explanation:t,solutions:n.map(({html:e})=>e),title:r}])),_o=e=>e===void 0?void 0:go.get(e),es=/\{(\w+)\}/g,ts=e=>{let t=document.createElement(`span`);return t.textContent=e,t.innerHTML},ns=(e,t)=>e.replace(es,(e,n)=>{let r=t?.[n];return r===void 0?e:ts(String(r))}),rs=(e,t)=>e.replace(es,(e,n)=>String(t?.[n]??e)),is=(e,t,n)=>e[t]??e[n]??e.nl,as=(e,t,n,r,i)=>{let{explanation:a,href:o,solutions:s,title:c}=is(e,t,n),l=_o(i);return{...l,title:l?.title??c??``,...a===void 0?{}:{explanation:ns(a,r)},...o===void 0?{}:{href:o},...s===void 0?{}:{solutions:s.map(e=>ns(e,r))}}},os=(e,t)=>e.flatMap(e=>[...e.querySelectorAll(t)].filter(e=>e instanceof HTMLElement)),ss=(e,t,n)=>{let r=n===`before`?`previousElementSibling`:`nextElementSibling`,i=[],a=e[r];for(;a instanceof HTMLElement&&a.matches(t);)i.push(a),a=a[r];return i},cs=class{#e;#t;#n=new Map;#r;constructor(e,t=on){this.#e=e,this.#t=t}for(e){return{config:this.#t,precedingMatches:t=>this.#i(e,t,`before`),precedingSiblingMatches:t=>ss(e,t,`before`),subsequentMatches:t=>this.#i(e,t,`after`),subsequentSiblingMatches:t=>ss(e,t,`after`)}}#i(e,t,n){let r=this.#o(),i=r.get(e);if(i===void 0)return[];let a=this.#a(t);return(n===`before`?a.filter(e=>r.get(e)<i).reverse():a.filter(e=>r.get(e)>i)).filter(t=>!t.contains(e)&&!e.contains(t))}#a(e){let t=this.#n.get(e);return t===void 0&&(t=os(this.#e,e),this.#n.set(e,t)),t}#o(){return this.#r??=new Map(this.#a(`*`).map((e,t)=>[e,t])),this.#r}},ls=(e,{fallbackLocale:t,locale:n},r)=>e===void 0?{}:{label:rs(is(e,n,t),r)},us=(e,t,n)=>typeof e==`function`?e(t,n):e,ds=(e,t,n,r)=>{if(e.scope===`element`){let{condition:i,corrections:a,focus:o,payload:s}=e,{config:c}=n.for(t);if(i(t,{config:c}))return;let l=s?.(t),u=n.for(t);return{corrections:us(a,t,u)?.map(({execute:e,label:n})=>({execute:e(t,u),...ls(n,r,l)})),focus:o?.(t),payload:l}}let{condition:i,corrections:a,focus:o,payload:s}=e,c=n.for(t);if(i(t,c))return;let l=s?.(t,c);return{corrections:us(a,t,c)?.map(({execute:e,label:n})=>({execute:e(t,c),...ls(n,r,l)})),focus:o?.(t,c),payload:l}},fs=(e,t,n,r)=>{let i=ds(e,t,n,r);if(!i)return;let{corrections:a,focus:o,payload:s}=i,{documentationId:c,messages:l,rule:u,scope:d,severity:ee}=e;return{element:t,focus:o,messages:as(l,r.locale,r.fallbackLocale,s,c),rule:u,scope:d,severity:ee,...a===void 0||a.length===0?{}:{corrections:a},...s===void 0?{}:{payload:s}}},ps=(e,t,n)=>{let{config:r,severities:i}=n,a=t.filter(({severity:e})=>i===void 0||i.includes(e)),o=new cs(e,r);return os(e,`*`).flatMap(e=>a.filter(({selector:t})=>e.matches(t)).flatMap(t=>fs(t,e,o,n)??[]))},ms=class{#e=new Map;#t;#n;#r;constructor({config:e={},fallbackLocale:t=`nl`,locale:n=`nl`,validations:r=[]}={}){this.#t=n,this.#n=t,this.#r={...on,...e},r.forEach(e=>this.register(e))}register(e){return this.#e.set(e.rule,e),()=>{this.#e.get(e.rule)===e&&this.#e.delete(e.rule)}}validate(e,{severities:t}={}){return ps(e,[...this.#e.values()],{config:this.#r,fallbackLocale:this.#n,locale:this.#t,...t===void 0?{}:{severities:t}})}},T=e=>t=>{let n=globalThis.customElements;n&&!n.get(e)&&n.define(e,t)},hs=globalThis,gs=hs.ShadowRoot&&(hs.ShadyCSS===void 0||hs.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,_s=Symbol(),ec=new WeakMap,tc=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==_s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(gs&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=ec.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&ec.set(t,e))}return e}toString(){return this.cssText}},E=e=>new tc(typeof e==`string`?e:e+``,void 0,_s),D=(e,...t)=>new tc(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,_s),nc=(e,t)=>{if(gs)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=hs.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},rc=gs?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return E(t)})(e):e,{is:ic,defineProperty:ac,getOwnPropertyDescriptor:oc,getOwnPropertyNames:sc,getOwnPropertySymbols:cc,getPrototypeOf:lc}=Object,uc=globalThis,dc=uc.trustedTypes,fc=dc?dc.emptyScript:``,pc=uc.reactiveElementPolyfillSupport,mc=(e,t)=>e,hc={toAttribute(e,t){switch(t){case Boolean:e=e?fc:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},gc=(e,t)=>!ic(e,t),_c={attribute:!0,type:String,converter:hc,reflect:!1,useDefault:!1,hasChanged:gc};Symbol.metadata??=Symbol(`metadata`),uc.litPropertyMetadata??=new WeakMap;var el=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=_c){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&ac(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=oc(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??_c}static _$Ei(){if(this.hasOwnProperty(mc(`elementProperties`)))return;let e=lc(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(mc(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(mc(`properties`))){let e=this.properties,t=[...sc(e),...cc(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(rc(e))}else e!==void 0&&t.push(rc(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return nc(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?hc:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?hc:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??gc)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};el.elementStyles=[],el.shadowRootOptions={mode:`open`},el[mc(`elementProperties`)]=new Map,el[mc(`finalized`)]=new Map,pc?.({ReactiveElement:el}),(uc.reactiveElementVersions??=[]).push(`2.1.2`);var tl=globalThis,nl=e=>e,rl=tl.trustedTypes,il=rl?rl.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,al=`$lit$`,O=`lit$${Math.random().toFixed(9).slice(2)}$`,ol=`?`+O,sl=`<${ol}>`,k=document,cl=()=>k.createComment(``),ll=e=>e===null||typeof e!=`object`&&typeof e!=`function`,ul=Array.isArray,dl=e=>ul(e)||typeof e?.[Symbol.iterator]==`function`,fl=`[ 	
\f\r]`,pl=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ml=/-->/g,hl=/>/g,A=RegExp(`>|${fl}(?:([^\\s"'>=/]+)(${fl}*=${fl}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`,`g`),gl=/'/g,_l=/"/g,eu=/^(?:script|style|textarea|title)$/i,j=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),M=Symbol.for(`lit-noChange`),N=Symbol.for(`lit-nothing`),tu=new WeakMap,P=k.createTreeWalker(k,129);function nu(e,t){if(!ul(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return il===void 0?t:il.createHTML(t)}var ru=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=pl;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===pl?c[1]===`!--`?o=ml:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=A):(eu.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=A):o=hl:o===A?c[0]===`>`?(o=i??pl,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?A:c[3]===`"`?_l:gl):o===_l||o===gl?o=A:o===ml||o===hl?o=pl:(o=A,i=void 0);let d=o===A&&e[t+1].startsWith(`/>`)?` `:``;a+=o===pl?n+sl:l>=0?(r.push(s),n.slice(0,l)+al+n.slice(l)+O+d):n+O+(l===-2?t:d)}return[nu(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},iu=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=ru(t,n);if(this.el=e.createElement(l,r),P.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=P.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(al)){let t=u[o++],n=i.getAttribute(e).split(O),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?cu:r[1]===`?`?lu:r[1]===`@`?uu:su}),i.removeAttribute(e)}else e.startsWith(O)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(eu.test(i.tagName)){let e=i.textContent.split(O),t=e.length-1;if(t>0){i.textContent=rl?rl.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],cl()),P.nextNode(),c.push({type:2,index:++a});i.append(e[t],cl())}}}else if(i.nodeType===8){if(i.data===ol)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(O,e+1))!==-1;)c.push({type:7,index:a}),e+=O.length-1}}a++}}static createElement(e,t){let n=k.createElement(`template`);return n.innerHTML=e,n}};function F(e,t,n=e,r){if(t===M)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=ll(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=F(e,i._$AS(e,t.values),i,r)),t}var au=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??k).importNode(t,!0);P.currentNode=r;let i=P.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new ou(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new du(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=P.nextNode(),a++)}return P.currentNode=k,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},ou=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=N,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=F(this,e,t),ll(e)?e===N||e==null||e===``?(this._$AH!==N&&this._$AR(),this._$AH=N):e!==this._$AH&&e!==M&&this._(e):e._$litType$===void 0?e.nodeType===void 0?dl(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==N&&ll(this._$AH)?this._$AA.nextSibling.data=e:this.T(k.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=iu.createElement(nu(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new au(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=tu.get(e.strings);return t===void 0&&tu.set(e.strings,t=new iu(e)),t}k(t){ul(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(cl()),this.O(cl()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=nl(e).nextSibling;nl(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},su=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=N,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=N}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=F(this,e,t,0),(a=!ll(e)||e!==this._$AH&&e!==M)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=F(this,r[n+o],t,o))===M&&(s=this._$AH[o]),a||=!ll(s)||s!==this._$AH[o],s===N?e=N:e!==N&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===N?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},cu=class extends su{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===N?void 0:e}},lu=class extends su{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==N)}},uu=class extends su{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=F(this,e,t,0)??N)===M)return;let n=this._$AH,r=e===N&&n!==N||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==N&&(n===N||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},du=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){F(this,e)}},fu={M:al,P:O,A:ol,C:1,L:ru,R:au,D:dl,V:F,I:ou,H:su,N:lu,U:uu,B:cu,F:du};(0,tl.litHtmlPolyfillSupport)?.(iu,ou),(tl.litHtmlVersions??=[]).push(`3.3.3`);var pu=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new ou(t.insertBefore(cl(),e),e,void 0,n??{})}return i._$AI(e),i},mu=globalThis,I=class extends el{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=pu(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return M}};I._$litElement$=!0,I.finalized=!0,mu.litElementHydrateSupport?.({LitElement:I}),(0,mu.litElementPolyfillSupport)?.({LitElement:I}),(mu.litElementVersions??=[]).push(`4.2.2`);var L=D`
  /* stylelint-disable selector-class-pattern */
  .sr-only {
    block-size: 1px;
    border-width: 0;
    clip-path: rect(0, 0, 0, 0);
    inline-size: 1px;
    margin-block: -1px;
    margin-inline: -1px;
    overflow: hidden;
    padding-block: 0;
    padding-inline: 0;
    position: absolute;
    white-space: nowrap;
  }
`,hu={attribute:!0,type:String,converter:hc,reflect:!1,hasChanged:gc},gu=(e=hu,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function R(e){return(t,n)=>typeof n==`object`?gu(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function z(e){return R({...e,state:!0,attribute:!1})}var _u=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function ed(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return _u(n,r,{get(){let n=e.call(this);return n===void 0&&((n=a(this))!==null||this.hasUpdated)&&t.call(this,n),n}})}return _u(n,r,{get(){return a(this)}})}}var td={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},nd=e=>(...t)=>({_$litDirective$:e,values:t}),rd=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},id=`important`,ad=` !`+id,od=nd(class extends rd{constructor(e){if(super(e),e.type!==td.ATTRIBUTE||e.name!==`style`||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let r=e[n];return r==null?t:t+`${n=n.includes(`-`)?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,`-$&`).toLowerCase()}:${r};`},``)}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let e of this.ft)t[e]??(this.ft.delete(e),e.includes(`-`)?n.removeProperty(e):n[e]=null);for(let e in t){let r=t[e];if(r!=null){this.ft.add(e);let t=typeof r==`string`&&r.endsWith(ad);e.includes(`-`)||t?n.setProperty(e,t?r.slice(0,-11):r,t?id:``):n[e]=r}}return M}}),sd=class extends rd{constructor(e){if(super(e),this.it=N,e.type!==td.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===N||e==null)return this._t=void 0,this.it=e;if(e===M)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};sd.directiveName=`unsafeHTML`,sd.resultType=1;var cd=nd(sd),ld=class extends sd{};ld.directiveName=`unsafeSVG`,ld.resultType=2;var B=nd(ld),ud={DRAWER:`drawer`,LIST:`list`,READONLY:`readonly`},dd=100,fd=class{constructor(e){this.host=e,e.addController(this)}observe(...e){this.disconnect(),this.observer=new ResizeObserver(()=>{clearTimeout(this.timeout),this.timeout=setTimeout(()=>{this.host.requestUpdate()},dd)});for(let t of e)this.observer.observe(t,{box:`border-box`})}disconnect(){this.observer?.disconnect(),this.observer=void 0,clearTimeout(this.timeout),this.timeout=void 0}hostDisconnected(){this.disconnect()}},V={CLOSE_VALIDATIONS_DRAWER:`CLOSE_VALIDATIONS_DRAWER`,CORRECT_VALIDATION_ISSUE:`CORRECT_VALIDATION_ISSUE`,FILTER_CHANGE:`FILTER_CHANGE`,FOCUS_BUBBLE_MENU:`FOCUS_BUBBLE_MENU`,FOCUS_NODE:`FOCUS_NODE`,FOCUS_TOOLBAR:`FOCUS_TOOLBAR`,FOCUS_VALIDATION_ITEM_IN_DRAWER:`FOCUS_VALIDATION_ITEM_IN_DRAWER`,FOCUS_VALIDATION_ITEM_IN_LIST:`FOCUS_VALIDATION_ITEM_IN_LIST`,OPEN_DOCUMENT_OVERVIEW:`OPEN_DOCUMENT_OVERVIEW`,OPEN_IMAGE_DIALOG:`OPEN_IMAGE_DIALOG`,OPEN_VALIDATION_GROUP:`OPEN_VALIDATION_GROUP`,OPEN_VALIDATIONS_DIALOG:`OPEN_VALIDATIONS_DIALOG`,TEXT_FORMAT_CHANGE:`TEXT_FORMAT_CHANGE`,VALIDATION_ERROR:`VALIDATION_ERROR`,VALIDATIONS_DRAWER_TOGGLE:`VALIDATIONS_DRAWER_TOGGLE`},pd=t({templates:()=>md}),md={"accessibility-notifications-validations":`Validaties`,he9565724b9ea9796:j`Taal: ${0}, richting: ${1}`,s05e9759cfd99c48f:`Uitvullen`,s0628c840adfd38af:`Links naar rechts`,s086f8585af43643f:`Beschrijf de afbeelding voor schermlezers`,s0bdca49248ba4820:`Sneltoetsen`,s0c33193c5b0c8726:`Structuur`,s0df0e8c4f3c2eba6:`Niet ingesteld`,s11fdceabe7befeff:`Toegankelijkheid`,s13b294079af53394:`Focus werkbalk`,s176287a6bf508b05:`Afbeelding invoegen`,s17900b503b1e1576:`Taalwisselingen`,s1f7dddc454d49c86:`Fouten, waarschuwingen of tips`,s21768e86d19b6e2f:`Tekststijl`,s21905715d95b4173:`Focus`,s2976eabb2709bf61:`(verplicht)`,s29a1a2dd90ffd24b:`Validatiemeldingen`,s2dd973ed898d0cf5:`Horizontale lijn`,s30b26d80216b4307:`(documenttaal)`,s339e7dd71ea9b039:`Meer correcties`,s33c26204494fd8c0:`Toon toegankelijkheidsmeldingen`,s35c3125c7750681e:`Citaatblok`,s3643189d1abbb7f4:`Code`,s39bbeaebc5bc3b41:`Tekstopmaak`,s3a137600ab6b66f6:`Tekstomloop`,s3bdd07186f7cfa5b:`Rechts naar links`,s3cf89cb47fdde7e9:`Link`,s3d93f9ea0c5a13fa:`Afbeelding`,s3e46fbb1d60af112:`Richtlijnen voor het instellen van de juiste taal`,s3e89edd997093044:`Selecteer linkdoel`,s4158d5fc29a1f991:`Corrigeren`,s417b90913e05bc17:`Voorbeeld`,s460bf77c46d93bb4:`Sneltoetsen dialoog sluiten`,s47aca3fac3136317:`Dit overzicht toont alle links in het document. Controleer of links naar verschillende bestemmingen unieke en beschrijvende linkteksten hebben. Dit voorkomt verwarring, vooral voor gebruikers van screenreaders die een lijst van links opvragen.`,s47fcbdbeb22c1210:`Afmetingen`,s4827add401eae7c7:`Markeren`,s48d094fb2ffff8fb:`Tips`,s48d0cbfb30005670:`Tip:`,s4b06e19c555cc977:r`Waarschuwing '${0}' openen`,s4f538163e5545779:r`Kopniveau ${0}`,s50d3ec3a622ed705:`Focus contextuele werkbalk`,s521bc67da47df79c:`Tabel invoegen`,s523eb9043213ff0d:`Cursief`,s587ac858dd80f6fa:`Subscript`,s58a3c1ecd4dd06cf:`Doorhalen`,s59984fd194764227:`Valideringen filteren op ernst`,s599dcd2472c75c19:`Paragraaf`,s5ade0290813d314f:`Tekst laten omlopen, afbeelding rechts`,s5c5cdea39eea0e8a:r`Toon ${0} toegankelijkheidsmeldingen`,s5e8250fb85d64c23:`Sluiten`,s5f43af3669b1e098:`Bron`,s5fc9e5ed7b80e521:`Uitgebreide uitleg`,s6074f9804681f4f7:`Toegankelijkheidsmeldingen`,s6167abecb9d05d51:`Opties voor uitlijning van afbeelding`,s61eacb19db252f5e:`URL`,s620c25bb9799375e:`Geordende lijst`,s626daf42b1ab7df7:`Links uitlijnen`,s63a1c77c657a8c07:r`Geen validatiemeldingen gevonden`,s669b18c6d2d9c95b:`Geen`,s67104c1ba3a78a63:`Alle validatiemeldingen tonen`,s68e8ffcd9c69ab5e:r`Tip '${0}' openen`,s6be0f6b61f69de1c:`Richtlijnen voor koppen`,s6da0239cc02de2fd:r`Afbeelding geselecteerd. Druk op ${0} voor de afbeeldingsopties.`,s6e25e81e2a70abab:`Ga naar link in de tekstbewerker`,s7417792bbe720149:`Opnieuw`,s77958f74fde3c368:`Definitielijst`,s7859e0b546108aae:`Links`,s7b8559c05ce7cc01:r`Fout '${0}' openen`,s81ee2fcab3f1742b:`Start typing...`,s81fa26ccde47d6b4:`(opent in een nieuw tabblad)`,s829bffa629c673ab:`Lijst van links`,s892c096ef981b1a3:`Ga naar taalwisseling in de tekstbewerker`,s8a7f6fa052132a14:`Waarschuwingen`,s8a7fa8a052138aef:`Waarschuwing:`,s8b0432eecbd8b034:`Bijwerken`,s8bea2885ff2d1272:`Commando`,s8f4be9f086eb530f:`Ongedaan maken`,s94914694fc9dfbc7:`Link invoegen/bewerken`,s9631312039bb9736:`Alternatieve tekst toevoegen`,s99f110d27e30b289:`Titel`,s9ac7f1d0c67c0118:`Afbeelding bewerken`,s9cd89b6df498ce8c:`URL titel`,s9ed777a34727c1a4:`Kopstructuur`,s9f55d0ed608bdd3b:`Nieuw venster`,sa06736fedeb18d2d:r`${0} validatiemeldingen op deze regel openen, waarvan de ernstigste een waarschuwing is`,sa1cc184ce2a00abb:`Genummerde lijst`,sa30d8130c1344c71:`Dit overzicht toont alle koppen in de tekst, op volgorde en ingesprongen naar hun niveau. Koppen laten de structuur van de tekst zien. Mensen die een screenreader gebruiken, gebruiken koppen om een overzicht te krijgen en direct naar een onderdeel te gaan. Begin daarom met kopniveau 1 en sla geen niveau over.`,sa337be4053fe8d6a:`Voorbeeld linktekst`,sa4d58219ed66ed0f:`Tekstuitlijning`,sa82d600d759ff606:`Toon 1 toegankelijkheidsmelding`,sa937fce28916575e:`Oplossing`,sac687b8649989de8:`Rechts uitlijnen`,sacf637865b8d2075:`Code-blok`,saee580759589d4cc:`Link toevoegen`,sb01262b62ae62ba6:`Documenttaal`,sb05eac6313ad4f91:`Fout:`,sb05ee36313adad06:`Fouten`,sb10cd9325092a878:`Afbeelding bewerken`,sb206d700d26b14ff:`Onderstrepen`,sb38d497d992ab4a4:`Centreren`,sb4c530df28af9c49:`Beeldverhouding vergrendelen`,sb64768e6451e3ffe:`Dit overzicht toont de taal van het document en elk deel van de tekst in een andere taal. Geef tekst in een andere taal dan het document die taal mee, zodat screenreaders de tekst goed uitspreken en vertaaltools de taal herkennen.`,sb9ebdd08bb1dbe7c:`Afbeelding verwijderen`,sbc33c9954126cdc4:`Documentoverzichten`,sbd432fec05ae41a3:`Alt-tekst keuzehulp`,sbe4967a005d09e76:`Kantlijn met validatiemeldingen`,sc1b907205c95e1b1:`Hoogte (px)`,sc8d4a6e156c36ff4:r`${0} validatiemeldingen op deze regel openen, waarvan de ernstigste een tip is`,sd34470879ed56c05:`Geen koppen gevonden in dit document.`,sd3bb6f0d2e810165:`Afbeelding invoegen`,sd4de7e5f58aa9a72:`Huidig venster`,sd4f05efa968b90ff:r`Totaal ${0} toegankelijkheidsmeldingen gevonden.`,sd6048d71ae60e1d2:`Doorhalen`,sd6eb63a90ca07de1:`Lijst van taalwisselingen`,sd79022be2c5470fc:`Werkbalk tekstbewerker`,sd81a907957b24942:`Tekst laten omlopen, afbeelding links`,sd830252189685028:`Fouten, waarschuwingen en tips`,sd866c761109e386d:`Inhoud van de tekstbewerker`,sd8f1677c72280555:r`Taal: ${0}`,sde3bc66bef6da502:`Breedte (px)`,sdf946172dfa0328f:`Superscript`,sdf9bc5d9b7f3e3de:`Uitlijning`,se3b4c857f91f80d7:`Sneltoetsen`,se44dd3f2702d6bdb:`Link verwijderen`,se6c7473600624125:`Ongeordende lijst`,se750d38689a2c65b:`Alt-tekst:`,se9dade05a99b3cf7:`Richtlijnen voor toegankelijke linkteksten`,seadaff3e4a442e77:`Geen links gevonden in dit document.`,sece974fe6c94a259:`Geen taalwisselingen gevonden in dit document.`,sefcf950b3cc4fc3b:`Taal`,sf0a15fe5de5a118f:`Tekst onderbreken`,sf206719dfc1ae30f:r`${0} validatiemeldingen op deze regel openen, waarvan de ernstigste een fout is`,sf76e08ece4d476b7:`(leeg)`,sf7c0eba7c822e3d6:`Vetgedrukt`,sf993bb199fefbe04:`Alle`,sfc63e31ac7c956ed:`Selecteer`,sff5bb7742c2896c8:`Linkdoel`},hd=[`nl`],gd=new Map([[`nl`,pd]]),_d=[`nl`],ef=`nl`;function tf(){let e=document.documentElement.lang.split(`-`)[0];return _d.find(t=>e===t)??ef}var{setLocale:nf}=he({loadLocale:async e=>gd.get(e),sourceLocale:`en`,targetLocales:hd}),rf=async()=>{await nf(tf())},H=e=>{e.hasAttribute(`lang`)||(e.lang=tf()),rf().catch(console.error)},af={[g.ERROR]:`clippy-validation-error`,[g.INFO]:`clippy-validation-info`,[g.WARNING]:`clippy-validation-warning`},of={[g.ERROR]:`clippy-validation-blank-error`,[g.INFO]:`clippy-validation-blank-info`,[g.WARNING]:`clippy-validation-blank-warning`},sf={[g.ERROR]:`clippy-validation-hover-error`,[g.INFO]:`clippy-validation-hover-info`,[g.WARNING]:`clippy-validation-hover-warning`},cf={[g.ERROR]:2,[g.INFO]:0,[g.WARNING]:1},lf=10,uf=[g.ERROR,g.WARNING,g.INFO],df=`
  ::highlight(${af.error}) {
    color: inherit;
    background-color: color-mix(in srgb, var(--basis-color-negative-border-default) 20%, transparent);
    text-decoration-line: overline;
    text-decoration-style: double;
    text-decoration-color: var(--basis-color-negative-border-default);
  }
  ::highlight(${af.warning}) {
    color: inherit;
    background-color: color-mix(in srgb, var(--basis-color-warning-border-default) 20%, transparent);
    text-decoration-line: overline;
    text-decoration-style: solid;
    text-decoration-color: var(--basis-color-warning-border-default);
  }
  ::highlight(${af.info}) {
    color: inherit;
    background-color: color-mix(in srgb, var(--basis-color-info-border-default) 20%, transparent);
    text-decoration-line: overline;
    text-decoration-style: dotted;
    text-decoration-color: var(--basis-color-info-border-default);
  }
  ::highlight(${sf.error}) {
    color: inherit;
    background-color: color-mix(in srgb, var(--basis-color-negative-border-default) 40%, transparent);
    text-decoration-line: overline;
    text-decoration-style: double;
    text-decoration-color: var(--basis-color-negative-border-default);
  }
  ::highlight(${sf.warning}) {
    color: inherit;
    background-color: color-mix(in srgb, var(--basis-color-warning-border-default) 40%, transparent);
    text-decoration-line: overline;
    text-decoration-style: solid;
    text-decoration-color: var(--basis-color-warning-border-default);
  }
  ::highlight(${sf.info}) {
    color: inherit;
    background-color: color-mix(in srgb, var(--basis-color-info-border-default) 40%, transparent);
    text-decoration-line: overline;
    text-decoration-style: dotted;
    text-decoration-color: var(--basis-color-info-border-default);
  }
  ::highlight(${of.error}) {
    color: inherit;
    background-color: var(--basis-color-negative-border-default);
  }
  ::highlight(${of.warning}) {
    color: inherit;
    background-color: var(--basis-color-warning-border-default);
  }
  ::highlight(${of.info}) {
    color: inherit;
    background-color: var(--basis-color-info-border-default);
  }
`,ff,pf=()=>(ff||(ff=new CSSStyleSheet).replaceSync(df),ff),mf=e=>{let t=e.startContainer.getRootNode();if(!(t instanceof Document||t instanceof ShadowRoot))return;let n=pf();t.adoptedStyleSheets.includes(n)||(t.adoptedStyleSheets=[...t.adoptedStyleSheets,n])},hf=()=>typeof CSS<`u`&&`highlights`in CSS&&typeof Highlight<`u`,gf=e=>{try{return y(e.toString())}catch{return!1}},_f=new Map,ep=()=>{for(let e of uf)for(let[t,n]of[[`text`,af],[`blank`,of]]){let r=[..._f.values()].flatMap(n=>n[t].get(e)??[]),i=n[e];if(r.length===0){CSS.highlights.delete(i);continue}let a=new Highlight(...r);a.priority=cf[e],CSS.highlights.set(i,a)}},tp=(e,t)=>{if(!hf())return;let n={blank:new Map,text:new Map};for(let[e,r]of t??[]){if(r.display!==`inline`)continue;mf(e);let t=gf(e)?n.blank:n.text,i=t.get(r.severity)??[];i.push(e),t.set(r.severity,i)}n.blank.size===0&&n.text.size===0?_f.delete(e):_f.set(e,n),ep()},np=e=>{hf()&&_f.delete(e)&&ep()},rp=(e,t)=>{if(!hf()||gf(t))return;mf(t),U();let n=new Highlight(t);n.priority=cf[e]+lf,CSS.highlights.set(sf[e],n)},U=()=>{if(hf())for(let e of Object.values(sf))CSS.highlights.delete(e)};function ip(e,t){let n=[...t].filter(t=>t===e||function(e,t){try{return e.compareBoundaryPoints(Range.END_TO_START,t)<0&&e.compareBoundaryPoints(Range.START_TO_END,t)>0}catch{return!1}}(e,t));return n.length?n:[e]}function ap(e,t){try{return e.compareBoundaryPoints(Range.START_TO_START,t)===0&&e.compareBoundaryPoints(Range.END_TO_END,t)===0}catch{return!1}}var op=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-alert-circle"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
  <path d="M12 8v4" />
  <path d="M12 16h.01" />
</svg>`,sp=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-alert-triangle"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M12 9v4" />
  <path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0" />
  <path d="M12 16h.01" />
</svg>`,cp=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-info-circle"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
  <path d="M12 9h.01" />
  <path d="M11 12h1v4h1" />
</svg>`,lp=new Set([`audio`,`canvas`,`embed`,`iframe`,`img`,`object`,`svg`,`video`]),up=e=>{if(lp.has(e.localName))return`block`;let{display:t}=e.ownerDocument.defaultView?.getComputedStyle(e)??{};return t===`inline`?`inline`:`block`},dp=e=>{switch(e){case g.ERROR:return sp;case g.WARNING:return op;default:return cp}},fp=[g.ERROR,g.WARNING,g.INFO];function pp(e,t){if(!e?.size||!t)return[];let n=t instanceof Element?t:t.parentElement;return n?[...e.values()].filter(e=>{if(!e.range)return!1;try{return e.range.intersectsNode(n)}catch{return!1}}).sort((e,t)=>fp.indexOf(e.severity)-fp.indexOf(t.severity)):[]}var mp=D`
  :host {
    --_clippy-gutter-flag-inline-size: var(--basis-space-inline-xl);

    block-size: 100%;
    inset-block-start: 0;
    inset-inline: 0;
    position: absolute;
    display: block;
    pointer-events: none;
  }

  :host([overlay]) {
    background: none !important;
    block-size: auto;
    inset: auto;
  }

  :host([overlay]) .clippy-validations-gutter__list {
    inset-block: 0;
    inset-inline-end: var(--basis-space-none);
    inset-inline-start: calc(-1 * min(var(--_clippy-gutter-flag-inline-size), var(--_clippy-gutter-inline-space, 0px)));
    position: absolute;
  }

  .clippy-validations-gutter__list {
    list-style: none;
    margin-block: var(--basis-space-none);
    margin-inline: var(--basis-space-none);
    padding-block: var(--basis-space-none);
    padding-inline: var(--basis-space-none);
  }

  .clippy-validations-gutter__indicator {
    --_clippy-gutter-severity-bg: var(--basis-color-info-bg-default);

    block-size: var(--basis-size-xs);
    inline-size: 100%;
    inset-inline-start: 0;
    position: absolute;

    &[data-severity='error'] {
      --_clippy-gutter-severity-bg: var(--basis-color-negative-bg-default);
    }

    &[data-severity='warning'] {
      --_clippy-gutter-severity-bg: var(--basis-color-warning-bg-default);
    }

    &[data-display='block']::before {
      content: '';
      position: absolute;
      inset-block-start: 0;
      inset-inline-start: 0;
      block-size: 100%;
      inline-size: 100%;
      background-color: color-mix(in srgb, var(--_clippy-gutter-severity-bg), transparent 50%);
      pointer-events: none;
      z-index: -1;
    }
  }

  .clippy-validations-gutter__flag {
    --_clippy-gutter-flag-color: var(--basis-color-info-border-default);

    block-size: 100%;
    inline-size: var(--_clippy-gutter-flag-inline-size);
    inset-block-start: 0;
    inset-inline-start: 0;
    position: absolute;
    z-index: 1;

    &::before {
      content: '';
      position: absolute;
      inset-block-start: 0;
      inset-inline-start: 0;
      block-size: 100%;
      inline-size: var(--basis-border-width-md);
      border-end-end-radius: var(--basis-border-radius-round);
      border-end-start-radius: var(--basis-border-radius-round);
      background-color: var(--_clippy-gutter-flag-color);
      transition: opacity 0.2s;
    }

    &::after {
      content: '';
      position: absolute;
      inset-block-start: 0;
      inset-inline-start: 0;
      block-size: var(--basis-size-3xs);
      inline-size: var(--basis-size-3xs);
      clip-path: polygon(0 0, 100% 0, 0 100%);
      background-color: var(--_clippy-gutter-flag-color);
      transition: opacity 0.2s;
    }

    /* clip-path has no logical form, so mirror the flag for right-to-left. */

    &:dir(rtl)::after {
      clip-path: polygon(0 0, 100% 0, 100% 100%);
    }

    &.clippy-validations-gutter__flag--error {
      --_clippy-gutter-flag-color: var(--basis-color-negative-border-default);
    }

    &.clippy-validations-gutter__flag--warning {
      --_clippy-gutter-flag-color: var(--basis-color-warning-border-default);
    }
  }

  .clippy-validations-gutter__toggle-anchor {
    align-items: center;
    display: flex;
    inset-block: 0;
    inset-inline-end: var(--basis-space-inline-md);
    position: absolute;
    z-index: 1;
  }

  .clippy-validations-gutter__toggle {
    --_clippy-gutter-severity-color: var(--basis-color-info-color-default);

    background: none;
    border-radius: var(--basis-border-radius-sm);
    border-width: var(--basis-border-width-none);
    padding-block: var(--basis-space-block-sm);
    padding-inline: var(--basis-space-inline-sm);
    column-gap: var(--basis-space-column-sm);
    display: flex;
    align-items: center;
    justify-content: flex-end;
    line-height: 1;
    cursor: pointer;
    pointer-events: auto;

    &:hover {
      outline-offset: var(--basis-size-5xs);
      outline: currentColor solid var(--basis-border-width-md);
    }

    &:focus-visible {
      outline-offset: var(--basis-focus-outline-offset);
      outline: var(--basis-focus-outline-color) var(--basis-focus-outline-style) var(--basis-focus-outline-width);
    }

    &.clippy-validations-gutter__toggle--error {
      --_clippy-gutter-severity-color: var(--basis-color-negative-color-default);
    }

    &.clippy-validations-gutter__toggle--warning {
      --_clippy-gutter-severity-color: var(--basis-color-warning-color-default);
    }
  }

  .clippy-validations-gutter__icon {
    display: flex;
    align-items: center;
    block-size: var(--basis-size-icon-sm);
    inline-size: var(--basis-size-icon-sm);
    color: var(--_clippy-gutter-severity-color);

    svg {
      block-size: 100%;
      inline-size: 100%;
    }
  }

  .clippy-validations-gutter__badge {
    --nl-number-badge-background-color: transparent;
    --nl-number-badge-border-width: var(--basis-border-width-none);
    --nl-number-badge-color: var(--_clippy-gutter-severity-color);
    --nl-number-badge-min-block-size: auto;
    --nl-number-badge-min-inline-size: auto;
    --nl-number-badge-padding-block: var(--basis-space-none);
    --nl-number-badge-padding-inline: var(--basis-space-none);
  }

  @media (forced-colors: active) {
    .clippy-validations-gutter__indicator[data-display='block']::before {
      background-color: transparent !important;
    }

    .clippy-validations-gutter__flag::before,
    .clippy-validations-gutter__flag::after {
      background-color: CanvasText !important;
    }

    .clippy-validations-gutter__toggle:hover,
    .clippy-validations-gutter__toggle:focus-visible {
      outline-color: Highlight;
    }
  }
`;function W(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var hp=8,gp={[g.ERROR]:2,[g.INFO]:0,[g.WARNING]:1},_p=(e,t)=>{switch(e){case g.ERROR:return s(r`Open error '${t}'`);case g.WARNING:return s(r`Open warning '${t}'`);default:return s(r`Open tip '${t}'`)}},em=(e,t)=>{switch(e){case g.ERROR:return s(r`Open ${t} validations on this line, the most serious is an error`);case g.WARNING:return s(r`Open ${t} validations on this line, the most serious is a warning`);default:return s(r`Open ${t} validations on this line, the most serious is a tip`)}},tm=()=>`focusGroup`in HTMLElement.prototype,nm=e=>{let t=new Map;for(let n of e){let e=Math.floor(n.position.top),r=t.get(e);r?r.push(n):t.set(e,[n])}let n=new Map;for(let e of t.values()){let t=e.reduce((e,t)=>gp[t.violation.severity]>gp[e.violation.severity]?t:e,e[0]);n.set(t.range,e.length)}return n},G=class extends I{constructor(...e){super(...e),this.mode=ud.READONLY,this.overlay=!1,this.tabbable=!0,this.focusedRange=null,this.#t=new fd(this),this.#l=e=>{if(tm())return;let t=[...this.renderRoot.querySelectorAll(`.clippy-validations-gutter__toggle`)],n=t.indexOf(this.shadowRoot?.activeElement);if(n===-1)return;let r={ArrowDown:Math.min(n+1,t.length-1),ArrowUp:Math.max(n-1,0),End:t.length-1,Home:0}[e.key];r!==void 0&&(e.preventDefault(),t[r].focus())}}static{this.styles=[mp,E(m),E(et),L]}#e;#t;#n(e){this.mode===ud.LIST?this.dispatchEvent(new CustomEvent(V.FOCUS_VALIDATION_ITEM_IN_LIST,{bubbles:!0,composed:!0,detail:{range:e}})):this.mode===ud.DRAWER&&globalThis.dispatchEvent(new CustomEvent(V.OPEN_VALIDATION_GROUP,{detail:{identifier:this.identifier,ranges:this.#r(e)}}))}#r(e){let t=this.violationsMap;return t?ip(e,t.keys()):[e]}connectedCallback(){super.connectedCallback(),H(this),this.hasUpdated&&(this.#i(),this.requestUpdate())}firstUpdated(){this.contentElement||this.#t.observe(this)}willUpdate(e){super.willUpdate(e),this.overlay&&this.contentElement&&this.isConnected&&this.#o(this.contentElement)}updated(e){super.updated(e),e.has(`violationsMap`)&&tp(this,this.violationsMap),(e.has(`contentElement`)||e.has(`overlay`)&&this.contentElement)&&(this.contentElement?this.#i():this.#t.observe(this))}#i(){this.contentElement&&(this.overlay?this.#t.observe(this.contentElement,document.body):this.#t.observe(this.contentElement))}#a(e){if(getComputedStyle(e).display!==`contents`)return e.getBoundingClientRect();let t=document.createRange();return t.selectNodeContents(e),this.parentNode===e&&t.setEndBefore(this),t.getBoundingClientRect()}#o(e){let t=this.#a(e);Object.assign(this.style,{blockSize:`${t.height}px`,inlineSize:`${t.width}px`,insetBlockStart:this.style.insetBlockStart||`0px`,insetInlineStart:this.style.insetInlineStart||`0px`,margin:`0`,position:`absolute`}),this.style.setProperty(`--_clippy-gutter-inline-space`,`${Math.max(t.left,0)}px`);let n=this.getBoundingClientRect();this.style.insetInlineStart=`${Number.parseFloat(this.style.insetInlineStart)+t.left-n.left}px`,this.style.insetBlockStart=`${Number.parseFloat(this.style.insetBlockStart)+t.top-n.top}px`}disconnectedCallback(){super.disconnectedCallback(),U(),np(this)}#s(e){try{let t=e.getBoundingClientRect();if(t.width===0&&t.height===0)return null;let n=this.getBoundingClientRect();return{height:Math.max(t.height,hp),top:t.top-n.top}}catch{return null}}#c(e){return this.tabbable?tm()?N:e===this.#e?`0`:`-1`:`-1`}#l;#u(e,t){t.display===`inline`&&rp(t.severity,e)}#d(e,t,n){let{severity:r}=t,i=t.messages.title.replace(/\.$/,``);return j`<div class="clippy-validations-gutter__toggle-anchor">
      <button
        class="clippy-validations-gutter__toggle clippy-validations-gutter__toggle--${r}"
        tabindex=${this.#c(e)}
        @click=${()=>this.#n(e)}
        @mouseenter=${()=>this.#u(e,t)}
        @mouseleave=${()=>U()}
        @focus=${()=>{this.focusedRange=e,this.#u(e,t)}}
        @blur=${()=>U()}
      >
        ${n>1?j`<span
                class="nl-number-badge clippy-validations-gutter__badge clippy-validations-gutter__badge--${r}"
                aria-hidden="true"
                >${n}</span
              >`:N}
        <span class="clippy-validations-gutter__icon" aria-hidden="true">${B(dp(r))}</span>
        <span class="sr-only"
          >${n>1?em(r,n):_p(r,i)}</span
        >
      </button>
    </div>`}#f(e,t,n,r){let{display:i,severity:a}=t;return j`<li
      class="clippy-validations-gutter__indicator"
      data-display=${i}
      data-severity=${a}
      style=${od({"block-size":`${n.height}px`,"inset-block-start":`${n.top}px`})}
    >
      <span
        class="clippy-validations-gutter__flag clippy-validations-gutter__flag--${a}"
        aria-hidden="true"
      ></span>
      ${r===void 0?N:this.#d(e,t,r)}
    </li>`}render(){let e=this.violationsMap;if(!e||e.size===0)return N;let t=[...e.entries()].filter(([e])=>e!==void 0).map(([e,t])=>({position:this.#s(e),range:e,violation:t})).filter(e=>e.position!==null).sort((e,t)=>e.position.top-t.position.top),n=nm(t),r=t.filter(({range:e})=>n.has(e)).map(({range:e})=>e);return this.#e=this.focusedRange&&r.includes(this.focusedRange)?this.focusedRange:r[0],j`
      <ol
        class="clippy-validations-gutter__list"
        aria-label=${s(`Validations gutter`)}
        focusgroup=${tm()?`toolbar block`:N}
        data-testid="clippy-validations-gutter"
        @keydown=${this.#l}
      >
        ${t.map(({position:e,range:t,violation:r})=>this.#f(t,r,e,n.get(t)))}
      </ol>
    `}};W([R({type:String})],G.prototype,`mode`,void 0),W([R({attribute:!1})],G.prototype,`contentElement`,void 0),W([R({reflect:!0,type:Boolean})],G.prototype,`overlay`,void 0),W([R({attribute:!1})],G.prototype,`tabbable`,void 0),W([z()],G.prototype,`focusedRange`,void 0),W([R({attribute:!1})],G.prototype,`violationsMap`,void 0),W([R({attribute:!1})],G.prototype,`identifier`,void 0),G=W([d(),T(`clippy-validations-gutter`)],G);var rm=`.nl-button{--nl-icon-block-size:var(--nl-button-icon-size);--nl-icon-inline-size:var(--nl-button-icon-size);--nl-icon-color:currentColor;border-radius:var(--nl-button-border-radius);box-sizing:border-box;align-items:center;column-gap:var(--nl-button-column-gap);cursor:pointer;block-size:fit-content;font-family:var(--nl-button-font-family);font-feature-settings:inherit;inline-size:fit-content;min-block-size:var(--nl-button-min-block-size,max(44px, fit-content));min-inline-size:var(--nl-button-min-inline-size,max(44px, fit-content));overflow-wrap:break-word;text-align:start;text-box-trim:trim-both;-webkit-user-select:none;user-select:none;vertical-align:middle;background-color:var(--nl-button-default-background-color);border-style:solid;border-color:var(--nl-button-default-border-color);border-width:var(--nl-button-default-border-width);color:var(--nl-button-default-color);font-size:var(--nl-button-default-font-size);font-weight:var(--nl-button-default-font-weight);line-height:var(--nl-button-default-line-height);justify-content:center;padding-block-start:var(--nl-button-padding-block-start);padding-block-end:var(--nl-button-padding-block-end);padding-inline-start:var(--nl-button-padding-inline-start);padding-inline-end:var(--nl-button-padding-inline-end);text-decoration:none;display:inline-flex;position:relative}:is(.nl-button:not(:has(*)),.nl-button:has(>:where(:first-child)):not(:has(>:where(.nl-button__icon-end,.nl-button__icon-start,.nl-button__label)))){display:inline-block}@media screen and (forced-colors:active){.nl-button{color:buttontext!important;background-color:buttonface!important;border-color:buttontext!important}.nl-button--disabled{color:graytext!important;background-color:buttonface!important;border-color:graytext!important}.nl-button--pressed{forced-color-adjust:none;color:buttonface!important;background-color:buttontext!important;border-color:buttontext!important}.nl-button--pressed.nl-button--disabled{forced-color-adjust:none;color:buttonface!important;background-color:graytext!important;border-color:graytext!important}.nl-button:not(.nl-button--disabled):hover{border-color:highlight!important}}.nl-button[hidden]{display:none}.nl-button--icon-only{padding-block-start:var(--nl-button-icon-only-padding-block-start,0);padding-block-end:var(--nl-button-icon-only-padding-block-end,0);padding-inline-start:var(--nl-button-icon-only-padding-inline-start,0);padding-inline-end:var(--nl-button-icon-only-padding-inline-end,0)}.nl-button--icon-only .nl-button__label{clip-path:inset(50%)!important;white-space:nowrap!important;border-width:0!important;block-size:1px!important;inline-size:1px!important;margin:-1px!important;padding:0!important;position:absolute!important;overflow:hidden!important}.nl-button__icon-start,.nl-button__icon-end{line-height:0}.nl-button__label{background-color:inherit;overflow-wrap:break-word;text-box-trim:trim-both}.nl-button:after{content:"";block-size:24px;inline-size:24px;display:block;position:absolute;top:50%;left:50%;right:0;transform:translate(-50%)translateY(-50%)}.nl-button:hover{background-color:var(--nl-button-default-hover-background-color);border-color:var(--nl-button-default-hover-border-color);color:var(--nl-button-default-hover-color)}.nl-button:active{background-color:var(--nl-button-default-active-background-color);border-color:var(--nl-button-default-active-border-color);color:var(--nl-button-default-active-color)}.nl-button.nl-button--pressed{background-color:var(--nl-button-default-pressed-background-color);border-color:var(--nl-button-default-pressed-border-color);color:var(--nl-button-default-pressed-color)}.nl-button:where(.nl-button--pressed):hover{background-color:var(--nl-button-default-pressed-hover-background-color);border-color:var(--nl-button-default-pressed-hover-border-color);color:var(--nl-button-default-pressed-hover-color)}.nl-button:where(.nl-button--pressed):active{background-color:var(--nl-button-default-pressed-active-background-color);border-color:var(--nl-button-default-pressed-active-border-color);color:var(--nl-button-default-pressed-active-color)}.nl-button.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-default-pressed-disabled-background-color);border-color:var(--nl-button-default-pressed-disabled-border-color);color:var(--nl-button-default-pressed-disabled-color)}.nl-button.nl-button--disabled{cursor:not-allowed;background-color:var(--nl-button-default-disabled-background-color);border-color:var(--nl-button-default-disabled-border-color);color:var(--nl-button-default-disabled-color)}.nl-button.nl-button--busy{cursor:wait}.nl-button:where(.nl-button--primary){background-color:var(--nl-button-primary-background-color);border-color:var(--nl-button-primary-border-color);border-width:var(--nl-button-primary-border-width);color:var(--nl-button-primary-color);font-size:var(--nl-button-primary-font-size);font-weight:var(--nl-button-primary-font-weight);line-height:var(--nl-button-primary-line-height)}.nl-button:where(.nl-button--primary):hover{background-color:var(--nl-button-primary-hover-background-color);border-color:var(--nl-button-primary-hover-border-color);color:var(--nl-button-primary-hover-color)}.nl-button:where(.nl-button--primary):active{background-color:var(--nl-button-primary-active-background-color);border-color:var(--nl-button-primary-active-border-color);color:var(--nl-button-primary-active-color)}.nl-button:where(.nl-button--primary).nl-button--pressed{background-color:var(--nl-button-primary-pressed-background-color);border-color:var(--nl-button-primary-pressed-border-color);color:var(--nl-button-primary-pressed-color)}.nl-button:where(.nl-button--primary.nl-button--pressed):hover{background-color:var(--nl-button-primary-pressed-hover-background-color);border-color:var(--nl-button-primary-pressed-hover-border-color);color:var(--nl-button-primary-pressed-hover-color)}.nl-button:where(.nl-button--primary.nl-button--pressed):active{background-color:var(--nl-button-primary-pressed-active-background-color);border-color:var(--nl-button-primary-pressed-active-border-color);color:var(--nl-button-primary-pressed-active-color)}.nl-button:where(.nl-button--primary).nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-primary-pressed-disabled-background-color);border-color:var(--nl-button-primary-pressed-disabled-border-color);color:var(--nl-button-primary-pressed-disabled-color)}.nl-button:where(.nl-button--primary).nl-button--disabled{background-color:var(--nl-button-primary-disabled-background-color);border-color:var(--nl-button-primary-disabled-border-color);color:var(--nl-button-primary-disabled-color)}.nl-button:where(.nl-button--primary).nl-button--positive{background-color:var(--nl-button-primary-positive-background-color);border-color:var(--nl-button-primary-positive-border-color);color:var(--nl-button-primary-positive-color)}.nl-button:where(.nl-button--primary).nl-button--positive:hover{background-color:var(--nl-button-primary-positive-hover-background-color);border-color:var(--nl-button-primary-positive-hover-border-color);color:var(--nl-button-primary-positive-hover-color)}.nl-button:where(.nl-button--primary).nl-button--positive:active{background-color:var(--nl-button-primary-positive-active-background-color);border-color:var(--nl-button-primary-positive-active-border-color);color:var(--nl-button-primary-positive-active-color)}.nl-button:where(.nl-button--primary).nl-button--positive.nl-button--pressed{background-color:var(--nl-button-primary-positive-pressed-background-color);border-color:var(--nl-button-primary-positive-pressed-border-color);color:var(--nl-button-primary-positive-pressed-color)}.nl-button:where(.nl-button--primary.nl-button--positive).nl-button--pressed:hover{background-color:var(--nl-button-primary-positive-pressed-hover-background-color);border-color:var(--nl-button-primary-positive-pressed-hover-border-color);color:var(--nl-button-primary-positive-pressed-hover-color)}.nl-button:where(.nl-button--primary.nl-button--positive).nl-button--pressed:active{background-color:var(--nl-button-primary-positive-pressed-active-background-color);border-color:var(--nl-button-primary-positive-pressed-active-border-color);color:var(--nl-button-primary-positive-pressed-active-color)}.nl-button:where(.nl-button--primary).nl-button--positive.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-primary-pressed-disabled-background-color);border-color:var(--nl-button-primary-pressed-disabled-border-color);color:var(--nl-button-primary-pressed-disabled-color)}.nl-button:where(.nl-button--primary).nl-button--positive.nl-button--disabled{background-color:var(--nl-button-primary-disabled-background-color);border-color:var(--nl-button-primary-disabled-border-color);color:var(--nl-button-primary-disabled-color)}.nl-button:where(.nl-button--primary).nl-button--negative{background-color:var(--nl-button-primary-negative-background-color);border-color:var(--nl-button-primary-negative-border-color);color:var(--nl-button-primary-negative-color)}.nl-button:where(.nl-button--primary).nl-button--negative:hover{background-color:var(--nl-button-primary-negative-hover-background-color);border-color:var(--nl-button-primary-negative-hover-border-color);color:var(--nl-button-primary-negative-hover-color)}.nl-button:where(.nl-button--primary).nl-button--negative:active{background-color:var(--nl-button-primary-negative-active-background-color);border-color:var(--nl-button-primary-negative-active-border-color);color:var(--nl-button-primary-negative-active-color)}.nl-button:where(.nl-button--primary).nl-button--negative.nl-button--pressed{background-color:var(--nl-button-primary-negative-pressed-background-color);border-color:var(--nl-button-primary-negative-pressed-border-color);color:var(--nl-button-primary-negative-pressed-color)}.nl-button:where(.nl-button--primary.nl-button--negative).nl-button--pressed:hover{background-color:var(--nl-button-primary-negative-pressed-hover-background-color);border-color:var(--nl-button-primary-negative-pressed-hover-border-color);color:var(--nl-button-primary-negative-pressed-hover-color)}.nl-button:where(.nl-button--primary.nl-button--negative).nl-button--pressed:active{background-color:var(--nl-button-primary-negative-pressed-active-background-color);border-color:var(--nl-button-primary-negative-pressed-active-border-color);color:var(--nl-button-primary-negative-pressed-active-color)}.nl-button:where(.nl-button--primary).nl-button--negative.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-primary-pressed-disabled-background-color);border-color:var(--nl-button-primary-pressed-disabled-border-color);color:var(--nl-button-primary-pressed-disabled-color)}.nl-button:where(.nl-button--primary).nl-button--negative.nl-button--disabled{background-color:var(--nl-button-primary-disabled-background-color);border-color:var(--nl-button-primary-disabled-border-color);color:var(--nl-button-primary-disabled-color)}.nl-button:where(.nl-button--secondary){background-color:var(--nl-button-secondary-background-color);border-color:var(--nl-button-secondary-border-color);border-width:var(--nl-button-secondary-border-width);color:var(--nl-button-secondary-color);font-size:var(--nl-button-secondary-font-size);font-weight:var(--nl-button-secondary-font-weight);line-height:var(--nl-button-secondary-line-height)}.nl-button:where(.nl-button--secondary):hover{background-color:var(--nl-button-secondary-hover-background-color);border-color:var(--nl-button-secondary-hover-border-color);color:var(--nl-button-secondary-hover-color)}.nl-button:where(.nl-button--secondary):active{background-color:var(--nl-button-secondary-active-background-color);border-color:var(--nl-button-secondary-active-border-color);color:var(--nl-button-secondary-active-color)}.nl-button:where(.nl-button--secondary).nl-button--pressed{background-color:var(--nl-button-secondary-pressed-background-color);border-color:var(--nl-button-secondary-pressed-border-color);color:var(--nl-button-secondary-pressed-color)}.nl-button:where(.nl-button--secondary.nl-button--pressed):hover{background-color:var(--nl-button-secondary-pressed-hover-background-color);border-color:var(--nl-button-secondary-pressed-hover-border-color);color:var(--nl-button-secondary-pressed-hover-color)}.nl-button:where(.nl-button--secondary.nl-button--pressed):active{background-color:var(--nl-button-secondary-pressed-active-background-color);border-color:var(--nl-button-secondary-pressed-active-border-color);color:var(--nl-button-secondary-pressed-active-color)}.nl-button:where(.nl-button--secondary).nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-secondary-pressed-disabled-background-color);border-color:var(--nl-button-secondary-pressed-disabled-border-color);color:var(--nl-button-secondary-pressed-disabled-color)}.nl-button:where(.nl-button--secondary).nl-button--disabled{background-color:var(--nl-button-secondary-disabled-background-color);border-color:var(--nl-button-secondary-disabled-border-color);color:var(--nl-button-secondary-disabled-color)}.nl-button:where(.nl-button--secondary).nl-button--positive{background-color:var(--nl-button-secondary-positive-background-color);border-color:var(--nl-button-secondary-positive-border-color);color:var(--nl-button-secondary-positive-color)}.nl-button:where(.nl-button--secondary).nl-button--positive:hover{background-color:var(--nl-button-secondary-positive-hover-background-color);border-color:var(--nl-button-secondary-positive-hover-border-color);color:var(--nl-button-secondary-positive-hover-color)}.nl-button:where(.nl-button--secondary).nl-button--positive:active{background-color:var(--nl-button-secondary-positive-active-background-color);border-color:var(--nl-button-secondary-positive-active-border-color);color:var(--nl-button-secondary-positive-active-color)}.nl-button:where(.nl-button--secondary).nl-button--positive.nl-button--pressed{background-color:var(--nl-button-secondary-positive-pressed-background-color);border-color:var(--nl-button-secondary-positive-pressed-border-color);color:var(--nl-button-secondary-positive-pressed-color)}.nl-button:where(.nl-button--secondary.nl-button--positive).nl-button--pressed:hover{background-color:var(--nl-button-secondary-positive-pressed-hover-background-color);border-color:var(--nl-button-secondary-positive-pressed-hover-border-color);color:var(--nl-button-secondary-positive-pressed-hover-color)}.nl-button:where(.nl-button--secondary.nl-button--positive).nl-button--pressed:active{background-color:var(--nl-button-secondary-positive-pressed-active-background-color);border-color:var(--nl-button-secondary-positive-pressed-active-border-color);color:var(--nl-button-secondary-positive-pressed-active-color)}.nl-button:where(.nl-button--secondary).nl-button--positive.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-secondary-pressed-disabled-background-color);border-color:var(--nl-button-secondary-pressed-disabled-border-color);color:var(--nl-button-secondary-pressed-disabled-color)}.nl-button:where(.nl-button--secondary).nl-button--positive.nl-button--disabled{background-color:var(--nl-button-secondary-disabled-background-color);border-color:var(--nl-button-secondary-disabled-border-color);color:var(--nl-button-secondary-disabled-color)}.nl-button:where(.nl-button--secondary).nl-button--negative{background-color:var(--nl-button-secondary-negative-background-color);border-color:var(--nl-button-secondary-negative-border-color);color:var(--nl-button-secondary-negative-color)}.nl-button:where(.nl-button--secondary).nl-button--negative:hover{background-color:var(--nl-button-secondary-negative-hover-background-color);border-color:var(--nl-button-secondary-negative-hover-border-color);color:var(--nl-button-secondary-negative-hover-color)}.nl-button:where(.nl-button--secondary).nl-button--negative:active{background-color:var(--nl-button-secondary-negative-active-background-color);border-color:var(--nl-button-secondary-negative-active-border-color);color:var(--nl-button-secondary-negative-active-color)}.nl-button:where(.nl-button--secondary).nl-button--negative.nl-button--pressed{background-color:var(--nl-button-secondary-negative-pressed-background-color);border-color:var(--nl-button-secondary-negative-pressed-border-color);color:var(--nl-button-secondary-negative-pressed-color)}.nl-button:where(.nl-button--secondary.nl-button--negative).nl-button--pressed:hover{background-color:var(--nl-button-secondary-negative-pressed-hover-background-color);border-color:var(--nl-button-secondary-negative-pressed-hover-border-color);color:var(--nl-button-secondary-negative-pressed-hover-color)}.nl-button:where(.nl-button--secondary.nl-button--negative).nl-button--pressed:active{background-color:var(--nl-button-secondary-negative-pressed-active-background-color);border-color:var(--nl-button-secondary-negative-pressed-active-border-color);color:var(--nl-button-secondary-negative-pressed-active-color)}.nl-button:where(.nl-button--secondary).nl-button--negative.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-secondary-pressed-disabled-background-color);border-color:var(--nl-button-secondary-pressed-disabled-border-color);color:var(--nl-button-secondary-pressed-disabled-color)}.nl-button:where(.nl-button--secondary).nl-button--negative.nl-button--disabled{background-color:var(--nl-button-secondary-disabled-background-color);border-color:var(--nl-button-secondary-disabled-border-color);color:var(--nl-button-secondary-disabled-color)}.nl-button:where(.nl-button--subtle){background-color:var(--nl-button-subtle-background-color);border-color:var(--nl-button-subtle-border-color);border-width:var(--nl-button-subtle-border-width);color:var(--nl-button-subtle-color);font-size:var(--nl-button-subtle-font-size);font-weight:var(--nl-button-subtle-font-weight);line-height:var(--nl-button-subtle-line-height)}.nl-button:where(.nl-button--subtle):hover{background-color:var(--nl-button-subtle-hover-background-color);border-color:var(--nl-button-subtle-hover-border-color);color:var(--nl-button-subtle-hover-color)}.nl-button:where(.nl-button--subtle):active{background-color:var(--nl-button-subtle-active-background-color);border-color:var(--nl-button-subtle-active-border-color);color:var(--nl-button-subtle-active-color)}.nl-button:where(.nl-button--subtle).nl-button--pressed{background-color:var(--nl-button-subtle-pressed-background-color);border-color:var(--nl-button-subtle-pressed-border-color);color:var(--nl-button-subtle-pressed-color)}.nl-button:where(.nl-button--subtle.nl-button--pressed):hover{background-color:var(--nl-button-subtle-pressed-hover-background-color);border-color:var(--nl-button-subtle-pressed-hover-border-color);color:var(--nl-button-subtle-pressed-hover-color)}.nl-button:where(.nl-button--subtle.nl-button--pressed):active{background-color:var(--nl-button-subtle-pressed-active-background-color);border-color:var(--nl-button-subtle-pressed-active-border-color);color:var(--nl-button-subtle-pressed-active-color)}.nl-button:where(.nl-button--subtle).nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-subtle-pressed-disabled-background-color);border-color:var(--nl-button-subtle-pressed-disabled-border-color);color:var(--nl-button-subtle-pressed-disabled-color)}.nl-button:where(.nl-button--subtle).nl-button--disabled{background-color:var(--nl-button-subtle-disabled-background-color);border-color:var(--nl-button-subtle-disabled-border-color);color:var(--nl-button-subtle-disabled-color)}.nl-button:where(.nl-button--subtle).nl-button--positive{background-color:var(--nl-button-subtle-positive-background-color);border-color:var(--nl-button-subtle-positive-border-color);color:var(--nl-button-subtle-positive-color)}.nl-button:where(.nl-button--subtle).nl-button--positive:hover{background-color:var(--nl-button-subtle-positive-hover-background-color);border-color:var(--nl-button-subtle-positive-hover-border-color);color:var(--nl-button-subtle-positive-hover-color)}.nl-button:where(.nl-button--subtle).nl-button--positive:active{background-color:var(--nl-button-subtle-positive-active-background-color);border-color:var(--nl-button-subtle-positive-active-border-color);color:var(--nl-button-subtle-positive-active-color)}.nl-button:where(.nl-button--subtle).nl-button--positive.nl-button--pressed{background-color:var(--nl-button-subtle-positive-pressed-background-color);border-color:var(--nl-button-subtle-positive-pressed-border-color);color:var(--nl-button-subtle-positive-pressed-color)}.nl-button:where(.nl-button--subtle.nl-button--positive).nl-button--pressed:hover{background-color:var(--nl-button-subtle-positive-pressed-hover-background-color);border-color:var(--nl-button-subtle-positive-pressed-hover-border-color);color:var(--nl-button-subtle-positive-pressed-hover-color)}.nl-button:where(.nl-button--subtle.nl-button--positive).nl-button--pressed:active{background-color:var(--nl-button-subtle-positive-pressed-active-background-color);border-color:var(--nl-button-subtle-positive-pressed-active-border-color);color:var(--nl-button-subtle-positive-pressed-active-color)}.nl-button:where(.nl-button--subtle).nl-button--positive.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-subtle-pressed-disabled-background-color);border-color:var(--nl-button-subtle-pressed-disabled-border-color);color:var(--nl-button-subtle-pressed-disabled-color)}.nl-button:where(.nl-button--subtle).nl-button--positive.nl-button--disabled{background-color:var(--nl-button-subtle-disabled-background-color);border-color:var(--nl-button-subtle-disabled-border-color);color:var(--nl-button-subtle-disabled-color)}.nl-button:where(.nl-button--subtle).nl-button--negative{background-color:var(--nl-button-subtle-negative-background-color);border-color:var(--nl-button-subtle-negative-border-color);color:var(--nl-button-subtle-negative-color)}.nl-button:where(.nl-button--subtle).nl-button--negative:hover{background-color:var(--nl-button-subtle-negative-hover-background-color);border-color:var(--nl-button-subtle-negative-hover-border-color);color:var(--nl-button-subtle-negative-hover-color)}.nl-button:where(.nl-button--subtle).nl-button--negative:active{background-color:var(--nl-button-subtle-negative-active-background-color);border-color:var(--nl-button-subtle-negative-active-border-color);color:var(--nl-button-subtle-negative-active-color)}.nl-button:where(.nl-button--subtle).nl-button--negative.nl-button--pressed{background-color:var(--nl-button-subtle-negative-pressed-background-color);border-color:var(--nl-button-subtle-negative-pressed-border-color);color:var(--nl-button-subtle-negative-pressed-color)}.nl-button:where(.nl-button--subtle.nl-button--negative).nl-button--pressed:hover{background-color:var(--nl-button-subtle-negative-pressed-hover-background-color);border-color:var(--nl-button-subtle-negative-pressed-hover-border-color);color:var(--nl-button-subtle-negative-pressed-hover-color)}.nl-button:where(.nl-button--subtle.nl-button--negative).nl-button--pressed:active{background-color:var(--nl-button-subtle-negative-pressed-active-background-color);border-color:var(--nl-button-subtle-negative-pressed-active-border-color);color:var(--nl-button-subtle-negative-pressed-active-color)}.nl-button:where(.nl-button--subtle).nl-button--negative.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-subtle-pressed-disabled-background-color);border-color:var(--nl-button-subtle-pressed-disabled-border-color);color:var(--nl-button-subtle-pressed-disabled-color)}.nl-button:where(.nl-button--subtle).nl-button--negative.nl-button--disabled{background-color:var(--nl-button-subtle-disabled-background-color);border-color:var(--nl-button-subtle-disabled-border-color);color:var(--nl-button-subtle-disabled-color)}.nl-button:focus-visible{background-color:var(--nl-button-focus-background-color);border-color:var(--nl-button-focus-border-color);color:var(--nl-button-focus-color)}`,im=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-accessible"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
  <path d="M10 16.5l2 -3l2 3m-2 -3v-2l3 -1m-6 0l3 1" />
  <path d="M11.5 7.5a.5 .5 0 1 0 1 0a.5 .5 0 1 0 -1 0" fill="currentColor" />
</svg>`,am=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-chevron-down"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M6 9l6 6l6 -6" />
</svg>`,om=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-language"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M9 6.371c0 4.418 -2.239 6.629 -5 6.629" />
  <path d="M4 6.371h7" />
  <path d="M5 9c0 2.144 2.252 3.908 6 4" />
  <path d="M12 20l4 -9l4 9" />
  <path d="M19.1 18h-6.2" />
  <path d="M6.694 3l.793 .582" />
</svg>`,sm=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-link"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M9 15l6 -6" />
  <path d="M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464" />
  <path d="M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463" />
</svg>`,cm=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-list-tree"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M9 6h11" />
  <path d="M12 12h8" />
  <path d="M15 18h5" />
  <path d="M5 6v.01" />
  <path d="M8 12v.01" />
  <path d="M11 18v.01" />
</svg>`,lm=nd(class extends rd{constructor(e){if(super(e),e.type!==td.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return M}});function K(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var um=class extends I{constructor(...e){super(...e),this.name=``,this.hiddenLabel=``,this.disabled=!1,this.readonly=!1,this.internals_=this.attachInternals(),this.#e=null}#e;static{this.formAssociated=!0}get form(){return this.internals_.form}set value(e){this.#e!==e&&(this.#e=e,this.internals_.setFormValue(this.valueToFormValue(e)))}get value(){return this.#e}valueToFormValue(e){switch(!0){case e==null:return null;case typeof e==`string`||e instanceof File:return e;case typeof e==`object`:try{return JSON.stringify(e)}catch{return null}default:return String(e)}}};K([R()],um.prototype,`name`,void 0),K([R({attribute:`hidden-label`})],um.prototype,`hiddenLabel`,void 0),K([R({type:Boolean})],um.prototype,`disabled`,void 0),K([R({type:Boolean})],um.prototype,`readonly`,void 0),K([R({converter:e=>typeof e==`string`?e:(console.error(`Reimplement value setter with property decorator. The inherited implementation only supports string values by design.`),null)})],um.prototype,`value`,null);var dm=D`
  .clippy-button--small {
    --nl-button-min-inline-size: var(--clippy-button-small-min-inline-size, 32px);
    --nl-button-min-block-size: var(--clippy-button-small-min-block-size, 32px);
    --clippy-icon-size: var(--clippy-button-small-icon, 18px);
  }

  /**
   * Subtle inverse
   * An easy solution to add an extra purpose for a subtle button on a inverse background.
   * 'nl-button--subtle-inverse' is combined in the component with the 'nl-button--subtle' class.
   * Tokens are proposed in this PR: https://github.com/nl-design-system/themes/pull/1368.
   * TODO: when there is a definitive solution update/remove this code.
   */
  .nl-button:where(.nl-button--subtle-inverse) {
    color: var(--basis-color-accent-1-inverse-color-default);
  }
  .nl-button:where(.nl-button--subtle-inverse):hover {
    background-color: var(--basis-color-accent-1-inverse-bg-hover);
    color: var(--basis-color-accent-1-inverse-color-hover);
  }
  .nl-button:where(.nl-button--subtle-inverse):active {
    background-color: var(--basis-color-accent-1-inverse-bg-active);
    color: var(--basis-color-accent-1-inverse-color-active);
  }
`,fm=`medium`,q=class extends um{constructor(...e){super(...e),this.iconOnly=!1,this.toggle=void 0,this.pressed=!1,this.busy=!1,this.expanded=void 0,this.hasPopup=null,this.controls=void 0,this.size=fm,this.type=`button`}static{this.styles=[E(`.nl-button{--nl-icon-block-size: var(--nl-button-icon-size);--nl-icon-inline-size: var(--nl-button-icon-size);--nl-icon-color: currentColor;align-items:center;block-size:fit-content;border-radius:var(--nl-button-border-radius);border-style:solid;box-sizing:border-box;column-gap:var(--nl-button-column-gap);cursor:pointer;display:inline-flex;font-family:var(--nl-button-font-family);font-feature-settings:inherit;inline-size:fit-content;justify-content:center;min-block-size:var(--nl-button-min-block-size, max(44px, fit-content));min-inline-size:var(--nl-button-min-inline-size, max(44px, fit-content));overflow-wrap:break-word;padding-block-end:var(--nl-button-padding-block-end);padding-block-start:var(--nl-button-padding-block-start);padding-inline-end:var(--nl-button-padding-inline-end);padding-inline-start:var(--nl-button-padding-inline-start);position:relative;text-align:start;text-box-trim:trim-both;text-decoration:none;-webkit-user-select:none;user-select:none;vertical-align:middle;background-color:var(--nl-button-default-background-color);border-color:var(--nl-button-default-border-color);border-width:var(--nl-button-default-border-width);color:var(--nl-button-default-color);font-size:var(--nl-button-default-font-size);font-weight:var(--nl-button-default-font-weight);line-height:var(--nl-button-default-line-height)}.nl-button:not(:has(*)),.nl-button:has(>:where(:first-child)):not(:has(>:where(.nl-button__icon-end,.nl-button__icon-start,.nl-button__label))){display:inline-block}@media screen and (forced-colors: active){.nl-button{background-color:ButtonFace !important;border-color:ButtonText !important;color:ButtonText !important}.nl-button--disabled{background-color:ButtonFace !important;border-color:GrayText !important;color:GrayText !important}.nl-button--pressed{background-color:ButtonText !important;border-color:ButtonText !important;color:ButtonFace !important;forced-color-adjust:none}.nl-button--pressed.nl-button--disabled{background-color:GrayText !important;border-color:GrayText !important;color:ButtonFace !important;forced-color-adjust:none}.nl-button:not(.nl-button--disabled):hover{border-color:Highlight !important}}.nl-button[hidden]{display:none}.nl-button--icon-only{padding-block-end:var(--nl-button-icon-only-padding-block-end, 0);padding-block-start:var(--nl-button-icon-only-padding-block-start, 0);padding-inline-end:var(--nl-button-icon-only-padding-inline-end, 0);padding-inline-start:var(--nl-button-icon-only-padding-inline-start, 0)}.nl-button--icon-only .nl-button__label{block-size:1px !important;border-width:0 !important;clip-path:inset(50%) !important;inline-size:1px !important;margin:-1px !important;overflow:hidden !important;padding:0 !important;position:absolute !important;white-space:nowrap !important}.nl-button__icon-start{line-height:0}.nl-button__icon-end{line-height:0}.nl-button__label{background-color:inherit;overflow-wrap:break-word;text-box-trim:trim-both}.nl-button::after{content:"";block-size:24px;display:block;inline-size:24px;left:50%;position:absolute;right:0;top:50%;transform:translateX(-50%) translateY(-50%)}.nl-button:hover{background-color:var(--nl-button-default-hover-background-color);border-color:var(--nl-button-default-hover-border-color);color:var(--nl-button-default-hover-color)}.nl-button:active{background-color:var(--nl-button-default-active-background-color);border-color:var(--nl-button-default-active-border-color);color:var(--nl-button-default-active-color)}.nl-button.nl-button--pressed{background-color:var(--nl-button-default-pressed-background-color);border-color:var(--nl-button-default-pressed-border-color);color:var(--nl-button-default-pressed-color)}.nl-button:where(.nl-button--pressed):hover{background-color:var(--nl-button-default-pressed-hover-background-color);border-color:var(--nl-button-default-pressed-hover-border-color);color:var(--nl-button-default-pressed-hover-color)}.nl-button:where(.nl-button--pressed):active{background-color:var(--nl-button-default-pressed-active-background-color);border-color:var(--nl-button-default-pressed-active-border-color);color:var(--nl-button-default-pressed-active-color)}.nl-button.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-default-pressed-disabled-background-color);border-color:var(--nl-button-default-pressed-disabled-border-color);color:var(--nl-button-default-pressed-disabled-color)}.nl-button.nl-button--disabled{cursor:not-allowed;background-color:var(--nl-button-default-disabled-background-color);border-color:var(--nl-button-default-disabled-border-color);color:var(--nl-button-default-disabled-color)}.nl-button.nl-button--busy{cursor:wait}.nl-button:where(.nl-button--primary){background-color:var(--nl-button-primary-background-color);border-color:var(--nl-button-primary-border-color);border-width:var(--nl-button-primary-border-width);color:var(--nl-button-primary-color);font-size:var(--nl-button-primary-font-size);font-weight:var(--nl-button-primary-font-weight);line-height:var(--nl-button-primary-line-height)}.nl-button:where(.nl-button--primary):hover{background-color:var(--nl-button-primary-hover-background-color);border-color:var(--nl-button-primary-hover-border-color);color:var(--nl-button-primary-hover-color)}.nl-button:where(.nl-button--primary):active{background-color:var(--nl-button-primary-active-background-color);border-color:var(--nl-button-primary-active-border-color);color:var(--nl-button-primary-active-color)}.nl-button:where(.nl-button--primary).nl-button--pressed{background-color:var(--nl-button-primary-pressed-background-color);border-color:var(--nl-button-primary-pressed-border-color);color:var(--nl-button-primary-pressed-color)}.nl-button:where(.nl-button--primary.nl-button--pressed):hover{background-color:var(--nl-button-primary-pressed-hover-background-color);border-color:var(--nl-button-primary-pressed-hover-border-color);color:var(--nl-button-primary-pressed-hover-color)}.nl-button:where(.nl-button--primary.nl-button--pressed):active{background-color:var(--nl-button-primary-pressed-active-background-color);border-color:var(--nl-button-primary-pressed-active-border-color);color:var(--nl-button-primary-pressed-active-color)}.nl-button:where(.nl-button--primary).nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-primary-pressed-disabled-background-color);border-color:var(--nl-button-primary-pressed-disabled-border-color);color:var(--nl-button-primary-pressed-disabled-color)}.nl-button:where(.nl-button--primary).nl-button--disabled{background-color:var(--nl-button-primary-disabled-background-color);border-color:var(--nl-button-primary-disabled-border-color);color:var(--nl-button-primary-disabled-color)}.nl-button:where(.nl-button--primary).nl-button--positive{background-color:var(--nl-button-primary-positive-background-color);border-color:var(--nl-button-primary-positive-border-color);color:var(--nl-button-primary-positive-color)}.nl-button:where(.nl-button--primary).nl-button--positive:hover{background-color:var(--nl-button-primary-positive-hover-background-color);border-color:var(--nl-button-primary-positive-hover-border-color);color:var(--nl-button-primary-positive-hover-color)}.nl-button:where(.nl-button--primary).nl-button--positive:active{background-color:var(--nl-button-primary-positive-active-background-color);border-color:var(--nl-button-primary-positive-active-border-color);color:var(--nl-button-primary-positive-active-color)}.nl-button:where(.nl-button--primary).nl-button--positive.nl-button--pressed{background-color:var(--nl-button-primary-positive-pressed-background-color);border-color:var(--nl-button-primary-positive-pressed-border-color);color:var(--nl-button-primary-positive-pressed-color)}.nl-button:where(.nl-button--primary.nl-button--positive).nl-button--pressed:hover{background-color:var(--nl-button-primary-positive-pressed-hover-background-color);border-color:var(--nl-button-primary-positive-pressed-hover-border-color);color:var(--nl-button-primary-positive-pressed-hover-color)}.nl-button:where(.nl-button--primary.nl-button--positive).nl-button--pressed:active{background-color:var(--nl-button-primary-positive-pressed-active-background-color);border-color:var(--nl-button-primary-positive-pressed-active-border-color);color:var(--nl-button-primary-positive-pressed-active-color)}.nl-button:where(.nl-button--primary).nl-button--positive.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-primary-pressed-disabled-background-color);border-color:var(--nl-button-primary-pressed-disabled-border-color);color:var(--nl-button-primary-pressed-disabled-color)}.nl-button:where(.nl-button--primary).nl-button--positive.nl-button--disabled{background-color:var(--nl-button-primary-disabled-background-color);border-color:var(--nl-button-primary-disabled-border-color);color:var(--nl-button-primary-disabled-color)}.nl-button:where(.nl-button--primary).nl-button--negative{background-color:var(--nl-button-primary-negative-background-color);border-color:var(--nl-button-primary-negative-border-color);color:var(--nl-button-primary-negative-color)}.nl-button:where(.nl-button--primary).nl-button--negative:hover{background-color:var(--nl-button-primary-negative-hover-background-color);border-color:var(--nl-button-primary-negative-hover-border-color);color:var(--nl-button-primary-negative-hover-color)}.nl-button:where(.nl-button--primary).nl-button--negative:active{background-color:var(--nl-button-primary-negative-active-background-color);border-color:var(--nl-button-primary-negative-active-border-color);color:var(--nl-button-primary-negative-active-color)}.nl-button:where(.nl-button--primary).nl-button--negative.nl-button--pressed{background-color:var(--nl-button-primary-negative-pressed-background-color);border-color:var(--nl-button-primary-negative-pressed-border-color);color:var(--nl-button-primary-negative-pressed-color)}.nl-button:where(.nl-button--primary.nl-button--negative).nl-button--pressed:hover{background-color:var(--nl-button-primary-negative-pressed-hover-background-color);border-color:var(--nl-button-primary-negative-pressed-hover-border-color);color:var(--nl-button-primary-negative-pressed-hover-color)}.nl-button:where(.nl-button--primary.nl-button--negative).nl-button--pressed:active{background-color:var(--nl-button-primary-negative-pressed-active-background-color);border-color:var(--nl-button-primary-negative-pressed-active-border-color);color:var(--nl-button-primary-negative-pressed-active-color)}.nl-button:where(.nl-button--primary).nl-button--negative.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-primary-pressed-disabled-background-color);border-color:var(--nl-button-primary-pressed-disabled-border-color);color:var(--nl-button-primary-pressed-disabled-color)}.nl-button:where(.nl-button--primary).nl-button--negative.nl-button--disabled{background-color:var(--nl-button-primary-disabled-background-color);border-color:var(--nl-button-primary-disabled-border-color);color:var(--nl-button-primary-disabled-color)}.nl-button:where(.nl-button--secondary){background-color:var(--nl-button-secondary-background-color);border-color:var(--nl-button-secondary-border-color);border-width:var(--nl-button-secondary-border-width);color:var(--nl-button-secondary-color);font-size:var(--nl-button-secondary-font-size);font-weight:var(--nl-button-secondary-font-weight);line-height:var(--nl-button-secondary-line-height)}.nl-button:where(.nl-button--secondary):hover{background-color:var(--nl-button-secondary-hover-background-color);border-color:var(--nl-button-secondary-hover-border-color);color:var(--nl-button-secondary-hover-color)}.nl-button:where(.nl-button--secondary):active{background-color:var(--nl-button-secondary-active-background-color);border-color:var(--nl-button-secondary-active-border-color);color:var(--nl-button-secondary-active-color)}.nl-button:where(.nl-button--secondary).nl-button--pressed{background-color:var(--nl-button-secondary-pressed-background-color);border-color:var(--nl-button-secondary-pressed-border-color);color:var(--nl-button-secondary-pressed-color)}.nl-button:where(.nl-button--secondary.nl-button--pressed):hover{background-color:var(--nl-button-secondary-pressed-hover-background-color);border-color:var(--nl-button-secondary-pressed-hover-border-color);color:var(--nl-button-secondary-pressed-hover-color)}.nl-button:where(.nl-button--secondary.nl-button--pressed):active{background-color:var(--nl-button-secondary-pressed-active-background-color);border-color:var(--nl-button-secondary-pressed-active-border-color);color:var(--nl-button-secondary-pressed-active-color)}.nl-button:where(.nl-button--secondary).nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-secondary-pressed-disabled-background-color);border-color:var(--nl-button-secondary-pressed-disabled-border-color);color:var(--nl-button-secondary-pressed-disabled-color)}.nl-button:where(.nl-button--secondary).nl-button--disabled{background-color:var(--nl-button-secondary-disabled-background-color);border-color:var(--nl-button-secondary-disabled-border-color);color:var(--nl-button-secondary-disabled-color)}.nl-button:where(.nl-button--secondary).nl-button--positive{background-color:var(--nl-button-secondary-positive-background-color);border-color:var(--nl-button-secondary-positive-border-color);color:var(--nl-button-secondary-positive-color)}.nl-button:where(.nl-button--secondary).nl-button--positive:hover{background-color:var(--nl-button-secondary-positive-hover-background-color);border-color:var(--nl-button-secondary-positive-hover-border-color);color:var(--nl-button-secondary-positive-hover-color)}.nl-button:where(.nl-button--secondary).nl-button--positive:active{background-color:var(--nl-button-secondary-positive-active-background-color);border-color:var(--nl-button-secondary-positive-active-border-color);color:var(--nl-button-secondary-positive-active-color)}.nl-button:where(.nl-button--secondary).nl-button--positive.nl-button--pressed{background-color:var(--nl-button-secondary-positive-pressed-background-color);border-color:var(--nl-button-secondary-positive-pressed-border-color);color:var(--nl-button-secondary-positive-pressed-color)}.nl-button:where(.nl-button--secondary.nl-button--positive).nl-button--pressed:hover{background-color:var(--nl-button-secondary-positive-pressed-hover-background-color);border-color:var(--nl-button-secondary-positive-pressed-hover-border-color);color:var(--nl-button-secondary-positive-pressed-hover-color)}.nl-button:where(.nl-button--secondary.nl-button--positive).nl-button--pressed:active{background-color:var(--nl-button-secondary-positive-pressed-active-background-color);border-color:var(--nl-button-secondary-positive-pressed-active-border-color);color:var(--nl-button-secondary-positive-pressed-active-color)}.nl-button:where(.nl-button--secondary).nl-button--positive.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-secondary-pressed-disabled-background-color);border-color:var(--nl-button-secondary-pressed-disabled-border-color);color:var(--nl-button-secondary-pressed-disabled-color)}.nl-button:where(.nl-button--secondary).nl-button--positive.nl-button--disabled{background-color:var(--nl-button-secondary-disabled-background-color);border-color:var(--nl-button-secondary-disabled-border-color);color:var(--nl-button-secondary-disabled-color)}.nl-button:where(.nl-button--secondary).nl-button--negative{background-color:var(--nl-button-secondary-negative-background-color);border-color:var(--nl-button-secondary-negative-border-color);color:var(--nl-button-secondary-negative-color)}.nl-button:where(.nl-button--secondary).nl-button--negative:hover{background-color:var(--nl-button-secondary-negative-hover-background-color);border-color:var(--nl-button-secondary-negative-hover-border-color);color:var(--nl-button-secondary-negative-hover-color)}.nl-button:where(.nl-button--secondary).nl-button--negative:active{background-color:var(--nl-button-secondary-negative-active-background-color);border-color:var(--nl-button-secondary-negative-active-border-color);color:var(--nl-button-secondary-negative-active-color)}.nl-button:where(.nl-button--secondary).nl-button--negative.nl-button--pressed{background-color:var(--nl-button-secondary-negative-pressed-background-color);border-color:var(--nl-button-secondary-negative-pressed-border-color);color:var(--nl-button-secondary-negative-pressed-color)}.nl-button:where(.nl-button--secondary.nl-button--negative).nl-button--pressed:hover{background-color:var(--nl-button-secondary-negative-pressed-hover-background-color);border-color:var(--nl-button-secondary-negative-pressed-hover-border-color);color:var(--nl-button-secondary-negative-pressed-hover-color)}.nl-button:where(.nl-button--secondary.nl-button--negative).nl-button--pressed:active{background-color:var(--nl-button-secondary-negative-pressed-active-background-color);border-color:var(--nl-button-secondary-negative-pressed-active-border-color);color:var(--nl-button-secondary-negative-pressed-active-color)}.nl-button:where(.nl-button--secondary).nl-button--negative.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-secondary-pressed-disabled-background-color);border-color:var(--nl-button-secondary-pressed-disabled-border-color);color:var(--nl-button-secondary-pressed-disabled-color)}.nl-button:where(.nl-button--secondary).nl-button--negative.nl-button--disabled{background-color:var(--nl-button-secondary-disabled-background-color);border-color:var(--nl-button-secondary-disabled-border-color);color:var(--nl-button-secondary-disabled-color)}.nl-button:where(.nl-button--subtle){background-color:var(--nl-button-subtle-background-color);border-color:var(--nl-button-subtle-border-color);border-width:var(--nl-button-subtle-border-width);color:var(--nl-button-subtle-color);font-size:var(--nl-button-subtle-font-size);font-weight:var(--nl-button-subtle-font-weight);line-height:var(--nl-button-subtle-line-height)}.nl-button:where(.nl-button--subtle):hover{background-color:var(--nl-button-subtle-hover-background-color);border-color:var(--nl-button-subtle-hover-border-color);color:var(--nl-button-subtle-hover-color)}.nl-button:where(.nl-button--subtle):active{background-color:var(--nl-button-subtle-active-background-color);border-color:var(--nl-button-subtle-active-border-color);color:var(--nl-button-subtle-active-color)}.nl-button:where(.nl-button--subtle).nl-button--pressed{background-color:var(--nl-button-subtle-pressed-background-color);border-color:var(--nl-button-subtle-pressed-border-color);color:var(--nl-button-subtle-pressed-color)}.nl-button:where(.nl-button--subtle.nl-button--pressed):hover{background-color:var(--nl-button-subtle-pressed-hover-background-color);border-color:var(--nl-button-subtle-pressed-hover-border-color);color:var(--nl-button-subtle-pressed-hover-color)}.nl-button:where(.nl-button--subtle.nl-button--pressed):active{background-color:var(--nl-button-subtle-pressed-active-background-color);border-color:var(--nl-button-subtle-pressed-active-border-color);color:var(--nl-button-subtle-pressed-active-color)}.nl-button:where(.nl-button--subtle).nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-subtle-pressed-disabled-background-color);border-color:var(--nl-button-subtle-pressed-disabled-border-color);color:var(--nl-button-subtle-pressed-disabled-color)}.nl-button:where(.nl-button--subtle).nl-button--disabled{background-color:var(--nl-button-subtle-disabled-background-color);border-color:var(--nl-button-subtle-disabled-border-color);color:var(--nl-button-subtle-disabled-color)}.nl-button:where(.nl-button--subtle).nl-button--positive{background-color:var(--nl-button-subtle-positive-background-color);border-color:var(--nl-button-subtle-positive-border-color);color:var(--nl-button-subtle-positive-color)}.nl-button:where(.nl-button--subtle).nl-button--positive:hover{background-color:var(--nl-button-subtle-positive-hover-background-color);border-color:var(--nl-button-subtle-positive-hover-border-color);color:var(--nl-button-subtle-positive-hover-color)}.nl-button:where(.nl-button--subtle).nl-button--positive:active{background-color:var(--nl-button-subtle-positive-active-background-color);border-color:var(--nl-button-subtle-positive-active-border-color);color:var(--nl-button-subtle-positive-active-color)}.nl-button:where(.nl-button--subtle).nl-button--positive.nl-button--pressed{background-color:var(--nl-button-subtle-positive-pressed-background-color);border-color:var(--nl-button-subtle-positive-pressed-border-color);color:var(--nl-button-subtle-positive-pressed-color)}.nl-button:where(.nl-button--subtle.nl-button--positive).nl-button--pressed:hover{background-color:var(--nl-button-subtle-positive-pressed-hover-background-color);border-color:var(--nl-button-subtle-positive-pressed-hover-border-color);color:var(--nl-button-subtle-positive-pressed-hover-color)}.nl-button:where(.nl-button--subtle.nl-button--positive).nl-button--pressed:active{background-color:var(--nl-button-subtle-positive-pressed-active-background-color);border-color:var(--nl-button-subtle-positive-pressed-active-border-color);color:var(--nl-button-subtle-positive-pressed-active-color)}.nl-button:where(.nl-button--subtle).nl-button--positive.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-subtle-pressed-disabled-background-color);border-color:var(--nl-button-subtle-pressed-disabled-border-color);color:var(--nl-button-subtle-pressed-disabled-color)}.nl-button:where(.nl-button--subtle).nl-button--positive.nl-button--disabled{background-color:var(--nl-button-subtle-disabled-background-color);border-color:var(--nl-button-subtle-disabled-border-color);color:var(--nl-button-subtle-disabled-color)}.nl-button:where(.nl-button--subtle).nl-button--negative{background-color:var(--nl-button-subtle-negative-background-color);border-color:var(--nl-button-subtle-negative-border-color);color:var(--nl-button-subtle-negative-color)}.nl-button:where(.nl-button--subtle).nl-button--negative:hover{background-color:var(--nl-button-subtle-negative-hover-background-color);border-color:var(--nl-button-subtle-negative-hover-border-color);color:var(--nl-button-subtle-negative-hover-color)}.nl-button:where(.nl-button--subtle).nl-button--negative:active{background-color:var(--nl-button-subtle-negative-active-background-color);border-color:var(--nl-button-subtle-negative-active-border-color);color:var(--nl-button-subtle-negative-active-color)}.nl-button:where(.nl-button--subtle).nl-button--negative.nl-button--pressed{background-color:var(--nl-button-subtle-negative-pressed-background-color);border-color:var(--nl-button-subtle-negative-pressed-border-color);color:var(--nl-button-subtle-negative-pressed-color)}.nl-button:where(.nl-button--subtle.nl-button--negative).nl-button--pressed:hover{background-color:var(--nl-button-subtle-negative-pressed-hover-background-color);border-color:var(--nl-button-subtle-negative-pressed-hover-border-color);color:var(--nl-button-subtle-negative-pressed-hover-color)}.nl-button:where(.nl-button--subtle.nl-button--negative).nl-button--pressed:active{background-color:var(--nl-button-subtle-negative-pressed-active-background-color);border-color:var(--nl-button-subtle-negative-pressed-active-border-color);color:var(--nl-button-subtle-negative-pressed-active-color)}.nl-button:where(.nl-button--subtle).nl-button--negative.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-subtle-pressed-disabled-background-color);border-color:var(--nl-button-subtle-pressed-disabled-border-color);color:var(--nl-button-subtle-pressed-disabled-color)}.nl-button:where(.nl-button--subtle).nl-button--negative.nl-button--disabled{background-color:var(--nl-button-subtle-disabled-background-color);border-color:var(--nl-button-subtle-disabled-border-color);color:var(--nl-button-subtle-disabled-color)}.nl-button:focus-visible{background-color:var(--nl-button-focus-background-color);border-color:var(--nl-button-focus-border-color);color:var(--nl-button-focus-color)}/*# sourceMappingURL=button.css.map */
`),dm]}render(){return j`
      <button
        type=${this.type}
        .ariaDescribedByElements=${this.describedBy??null}
        aria-pressed=${this.toggle?this.pressed:N}
        aria-disabled=${this.disabled||N}
        aria-expanded=${this.expanded??N}
        aria-controls=${this.controls||N}
        aria-haspopup=${this.hasPopup||N}
        class=${lm({[`clippy-button--${this.size}`]:this.size!==fm,[`nl-button--${this.hint}`]:!!this.hint,[`nl-button--${this.purpose}`]:!!this.purpose&&this.purpose!==`subtle-inverse`,"nl-button":!0,"nl-button--busy":this.busy,"nl-button--disabled":this.disabled,"nl-button--icon-only":this.iconOnly,"nl-button--pressed":this.toggle?this.pressed:!1,"nl-button--subtle nl-button--subtle-inverse":!!this.purpose&&this.purpose===`subtle-inverse`})}
      >
        <slot name="iconStart" class="nl-button__icon-start"></slot>
        <span class="nl-button__label"><slot></slot></span>
        <slot name="iconEnd" class="nl-button__icon-end"></slot>
      </button>
    `}};K([R({attribute:`icon-only`,type:Boolean})],q.prototype,`iconOnly`,void 0),K([R({type:Boolean})],q.prototype,`toggle`,void 0),K([R({type:Boolean})],q.prototype,`pressed`,void 0),K([R({type:Boolean})],q.prototype,`busy`,void 0),K([R({type:Boolean})],q.prototype,`expanded`,void 0),K([R({attribute:`has-popup`,type:String})],q.prototype,`hasPopup`,void 0),K([R({type:String})],q.prototype,`controls`,void 0),K([R({attribute:!1})],q.prototype,`describedBy`,void 0),K([R({converter:{fromAttribute:e=>{if(e===`positive`||e===`negative`)return e;console.warn(`Invalid hint "${e}".`)}},type:String})],q.prototype,`hint`,void 0),K([R({converter:{fromAttribute:e=>e===`small`||e===`medium`?e:(console.warn(`Invalid size "${e}". Using default "medium".`),`medium`)},type:String})],q.prototype,`size`,void 0),K([R({converter:{fromAttribute:e=>{if(e===`primary`||e===`secondary`||e===`subtle`||e===`subtle-inverse`)return e;console.warn(`Invalid purpose "${e}".`)}},reflect:!0,type:String})],q.prototype,`purpose`,void 0),K([R({converter:{fromAttribute:e=>e===`button`||e===`submit`||e===`reset`?e:(console.warn(`Invalid button type "${e}". Using default "button".`),`button`)},type:String})],q.prototype,`type`,void 0),K([ed(`button`)],q.prototype,`buttonElement`,void 0),q=K([T(`clippy-button`)],q);var pm=D`
  :host {
    block-size: var(--clippy-icon-size);
    color: var(--clippy-icon-color);
    display: inline-block;
    font-size: var(--clippy-icon-size);
    inline-size: var(--clippy-icon-size);
    inset-block-start: var(--clippy-icon-inset-block-start, 0);
    position: relative;
  }

  ::slotted(svg) {
    block-size: 100%;
    inline-size: 100%;
    pointer-events: none;
  }
`,mm=class extends I{static{this.styles=[pm]}render(){return j`<slot></slot>`}connectedCallback(){super.connectedCallback(),this.hasAttribute(`aria-hidden`)||this.setAttribute(`aria-hidden`,`true`)}};mm=K([T(`clippy-icon`)],mm);var hm=D`
  :host([floating]) {
    background-color: var(--basis-color-default-bg-document, Canvas);
    inset-block-end: var(--basis-space-block-md);
    inset-inline-end: var(--basis-space-inline-md);
    position: fixed;
    z-index: 2147482000;
  }

  :host([floating][floating-position='top-right']) {
    inset-block-end: auto;
    inset-block-start: var(--basis-space-block-md);
  }

  .clippy-accessibility-notifications {
    anchor-name: --clippy-notifications-trigger;
    display: inline-flex;
    position: relative;
  }

  .clippy-accessibility-notifications__panel {
    position: fixed;
    position-anchor: --clippy-notifications-trigger;
    position-area: block-end span-inline-start;
    position-try-fallbacks: flip-block;
    position-try-order: most-block-size;
    max-block-size: 100%;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    min-inline-size: max-content;
    border-radius: var(--nl-button-border-radius);
    box-shadow: var(--basis-box-shadow-lg);
    background-color: var(--basis-color-default-bg-document);
    z-index: 1000;

    & .nl-button {
      --nl-button-border-radius: 0;
      inline-size: 100%;
      justify-content: flex-start;
    }
  }

  .clippy-accessibility-notifications__panel > :not(:first-child),
  .clippy-accessibility-notifications__group > .nl-button:not(:first-of-type) {
    border-block-start: var(--basis-border-width-sm) solid var(--basis-color-default-border-subtle);
  }

  .clippy-accessibility-notifications__group {
    display: flex;
    flex-direction: column;
  }

  .clippy-accessibility-notifications__group-label {
    color: var(--basis-color-default-color-subtle);
    font-size: var(--basis-text-font-size-sm);
    font-weight: var(--basis-text-font-weight-bold);
    padding-block: var(--basis-space-block-md);
    padding-inline: var(--nl-button-padding-inline-start, var(--basis-space-inline-md));
  }

  .clippy-accessibility-notifications__dot-badge {
    --clippy-notifications-dot-badge-size: var(--basis-space-inline-md);
    --clippy-notifications-dot-badge-inset: var(--basis-space-inline-sm);

    position: absolute;
    inset-block-start: var(--clippy-notifications-dot-badge-inset);
    inset-inline-end: var(--clippy-notifications-dot-badge-inset);
    inline-size: var(--clippy-notifications-dot-badge-size);
    block-size: var(--clippy-notifications-dot-badge-size);
    border-radius: var(--basis-border-radius-round);
    background-color: var(--basis-color-negative-inverse-bg-default);
    pointer-events: none;
  }
`,gm=[`top-right`,`bottom-right`],_m=`bottom-right`,eh=e=>gm.includes(e),th=e=>s(e===0?`Show accessibility notifications`:e===1?`Show 1 accessibility notification`:r`Show ${e} accessibility notifications`),J=class extends I{constructor(...e){super(...e),this.floating=!1,this.floatingPosition=_m,this.disabled=!1,this._expanded=!1,this.#e=()=>{this.disabled||(this._expanded=!this._expanded)},this.#t=(e=`validations`)=>{this._expanded=!1,globalThis.dispatchEvent(new CustomEvent(V.OPEN_DOCUMENT_OVERVIEW,{detail:{identifier:this.identifier,mode:e}}))},this.#n=e=>{e.key===`Escape`&&(this._expanded=!1)},this.#r=({relatedTarget:e})=>{e instanceof Node&&!e.contains(this)&&(this._expanded=!1)}}static{this.styles=[hm,E(et),E(rm),L]}updated(e){super.updated(e),e.has(`disabled`)&&this.disabled&&(this._expanded=!1)}#e;#t;#n;#r;connectedCallback(){super.connectedCallback(),H(this),this.addEventListener(`keydown`,this.#n),this.addEventListener(`focusout`,this.#r)}disconnectedCallback(){this.removeEventListener(`keydown`,this.#n),this.removeEventListener(`focusout`,this.#r),super.disconnectedCallback()}focus(){this.shadowRoot?.querySelector(`clippy-button`)?.shadowRoot?.querySelector(`button`)?.focus()}render(){let{size:e=0}=this.violationsMap??{};return j`
      <span data-toolbar-item="accessibility-notifications" class="clippy-accessibility-notifications">
        <clippy-button
          @click=${this.#e}
          .expanded=${this._expanded}
          .disabled=${this.disabled}
          icon-only
          size="small"
          purpose="subtle"
        >
          <clippy-icon slot="iconStart">${B(im)}</clippy-icon>
          ${th(e)}
          <clippy-icon slot="iconEnd">${B(am)}</clippy-icon>
        </clippy-button>
        ${e>0?j`<span class="clippy-accessibility-notifications__dot-badge" aria-hidden="true"></span>`:N}
        ${this._expanded?j`
                <div class="clippy-accessibility-notifications__panel">
                  <div class="clippy-accessibility-notifications__group" role="group" aria-labelledby="validations">
                    <span class="clippy-accessibility-notifications__group-label" id="validations">
                      ${s(`Validations`,{id:`accessibility-notifications-validations`})}
                    </span>
                    <button class="nl-button nl-button--subtle" @click=${()=>this.#t()}>
                      <clippy-icon class="nl-button__icon-start">${B(sp)}</clippy-icon>
                      ${s(`Errors, warnings and tips`)}
                      ${e>0?j`<span class="nl-number-badge">${e}</span>`:N}
                    </button>
                  </div>
                  <div
                    class="clippy-accessibility-notifications__group"
                    role="group"
                    aria-labelledby="document-overviews"
                  >
                    <span class="clippy-accessibility-notifications__group-label" id="document-overviews">
                      ${s(`Document overviews`)}
                    </span>
                    <button class="nl-button nl-button--subtle" @click=${()=>this.#t(`heading-structure`)}>
                      <clippy-icon class="nl-button__icon-start">${B(cm)}</clippy-icon>
                      ${s(`Heading structure`)}
                    </button>
                    <button class="nl-button nl-button--subtle" @click=${()=>this.#t(`link-list`)}>
                      <clippy-icon class="nl-button__icon-start">${B(sm)}</clippy-icon>
                      ${s(`Links`)}
                    </button>
                    <button class="nl-button nl-button--subtle" @click=${()=>this.#t(`language-changes`)}>
                      <clippy-icon class="nl-button__icon-start">${B(om)}</clippy-icon>
                      ${s(`Language changes`)}
                    </button>
                  </div>
                </div>
              `:N}
      </span>
      <div class="sr-only" aria-live=${e>0?`polite`:`off`}>
        ${s(r`Total ${e} accessibility notifications found.`)}
      </div>
    `}};W([R({attribute:!1})],J.prototype,`violationsMap`,void 0),W([R({attribute:!1})],J.prototype,`identifier`,void 0),W([R({reflect:!0,type:Boolean})],J.prototype,`floating`,void 0),W([R({attribute:`floating-position`,reflect:!0})],J.prototype,`floatingPosition`,void 0),W([R({reflect:!0,type:Boolean})],J.prototype,`disabled`,void 0),W([z()],J.prototype,`_expanded`,void 0),J=W([d(),T(`clippy-accessibility-notifications`)],J);var nh=`.nl-heading{box-sizing:border-box;break-after:avoid;break-inside:avoid}.nl-heading--level-1{color:var(--nl-heading-level-1-color,inherit);font-family:var(--nl-heading-level-1-font-family);font-size:var(--nl-heading-level-1-font-size,revert);font-weight:var(--nl-heading-level-1-font-weight,bold);line-height:var(--nl-heading-level-1-line-height);margin-block-start:var(--nl-heading-level-1-margin-block-start,revert);margin-block-end:var(--nl-heading-level-1-margin-block-end,revert)}.nl-heading--level-2{color:var(--nl-heading-level-2-color,inherit);font-family:var(--nl-heading-level-2-font-family);font-size:var(--nl-heading-level-2-font-size,revert);font-weight:var(--nl-heading-level-2-font-weight,bold);line-height:var(--nl-heading-level-2-line-height);margin-block-start:var(--nl-heading-level-2-margin-block-start,revert);margin-block-end:var(--nl-heading-level-2-margin-block-end,revert)}.nl-heading--level-3{color:var(--nl-heading-level-3-color,inherit);font-family:var(--nl-heading-level-3-font-family);font-size:var(--nl-heading-level-3-font-size,revert);font-weight:var(--nl-heading-level-3-font-weight,bold);line-height:var(--nl-heading-level-3-line-height);margin-block-start:var(--nl-heading-level-3-margin-block-start,revert);margin-block-end:var(--nl-heading-level-3-margin-block-end,revert)}.nl-heading--level-4{color:var(--nl-heading-level-4-color,inherit);font-family:var(--nl-heading-level-4-font-family);font-size:var(--nl-heading-level-4-font-size,revert);font-weight:var(--nl-heading-level-4-font-weight,bold);line-height:var(--nl-heading-level-4-line-height);margin-block-start:var(--nl-heading-level-4-margin-block-start,revert);margin-block-end:var(--nl-heading-level-4-margin-block-end,revert)}.nl-heading--level-5{color:var(--nl-heading-level-5-color,inherit);font-family:var(--nl-heading-level-5-font-family);font-size:var(--nl-heading-level-5-font-size,revert);font-weight:var(--nl-heading-level-5-font-weight,bold);line-height:var(--nl-heading-level-5-line-height);margin-block-start:var(--nl-heading-level-5-margin-block-start,revert);margin-block-end:var(--nl-heading-level-5-margin-block-end,revert)}.nl-heading--level-6{color:var(--nl-heading-level-6-color,inherit);font-family:var(--nl-heading-level-6-font-family);font-size:var(--nl-heading-level-6-font-size,revert);font-weight:var(--nl-heading-level-6-font-weight,bold);line-height:var(--nl-heading-level-6-line-height);margin-block-start:var(--nl-heading-level-6-margin-block-start,revert);margin-block-end:var(--nl-heading-level-6-margin-block-end,revert)}`,rh=`.nl-link:any-link{--_nl-link-forced-colors-color:LinkText;box-sizing:border-box;color:var(--_nl-link-state-color,var(--nl-link-color,var(--_nl-link-forced-colors-color)));-webkit-text-decoration-color:var(--_nl-link-state-text-decoration-color,var(--nl-link-text-decoration-color,currentcolor));text-decoration-color:var(--_nl-link-state-text-decoration-color,var(--nl-link-text-decoration-color,currentcolor));-webkit-text-decoration-line:var(--_nl-link-state-text-decoration-line,var(--nl-link-text-decoration-line,underline));text-decoration-line:var(--_nl-link-state-text-decoration-line,var(--nl-link-text-decoration-line,underline));-webkit-text-decoration-skip-ink:all;text-decoration-skip-ink:all;text-decoration-thickness:max(var(--_nl-link-state-text-decoration-thickness,var(--nl-link-text-decoration-thickness)),1px);text-underline-offset:var(--nl-link-text-underline-offset)}.nl-link:any-link:hover{--_nl-link-forced-colors-color:LinkText;--_nl-link-state-color:var(--nl-link-hover-color);--_nl-link-state-text-decoration-line:var(--nl-link-hover-text-decoration-line);--_nl-link-state-text-decoration-thickness:var(--nl-link-hover-text-decoration-thickness);-webkit-text-decoration-skip-ink:none;text-decoration-skip-ink:none}.nl-link:any-link:active{--_nl-link-forced-colors-color:ActiveText;--_nl-link-state-color:var(--nl-link-active-color)}.nl-link--current:any-link{cursor:var(--nl-link-current-cursor,normal)}.nl-link--inline-box:any-link{color:unset;-webkit-text-decoration-line:unset;text-decoration-line:unset;text-decoration-skip-ink:unset;text-decoration-thickness:unset;text-underline-offset:unset;display:inline-block}.nl-link--disabled{--_nl-link-forced-colors-color:GrayText;--_nl-link-state-color:var(--nl-link-disabled-color);cursor:var(--nl-link-disabled-cursor,not-allowed);text-decoration-line:none}`,ih=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-external-link"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6" />
  <path d="M11 13l9 -9" />
  <path d="M15 4h5v5" />
</svg>`;function*ah(e,t){if(e!==void 0){let n=0;for(let r of e)yield t(r,n++)}}var oh=D`
  :host {
    display: inline-flex;
    flex-shrink: 0;
  }

  .clippy-validation-button {
    align-items: center;
    background: none;
    block-size: var(--basis-size-icon-md);
    border-radius: var(--basis-border-radius-sm);
    border-width: var(--basis-border-width-none);
    color: var(--basis-color-info-color-default);
    cursor: pointer;
    display: inline-flex;
    inline-size: var(--basis-size-icon-md);
    justify-content: center;
    padding: 0;

    &:focus-visible {
      outline: var(--basis-focus-outline-color) var(--basis-focus-outline-style) var(--basis-focus-outline-width);
      outline-offset: var(--basis-focus-outline-offset);
    }

    svg {
      block-size: var(--basis-size-icon-sm);
      inline-size: var(--basis-size-icon-sm);
    }
  }

  .clippy-validation-button__icon {
    display: flex;
  }

  .clippy-validation-button--error {
    color: var(--basis-color-negative-color-default);
  }

  .clippy-validation-button--warning {
    color: var(--basis-color-warning-color-default);
  }
`,sh=(e,t)=>{switch(e){case g.ERROR:return s(r`Open error '${t}'`);case g.WARNING:return s(r`Open warning '${t}'`);default:return s(r`Open tip '${t}'`)}},ch=class extends I{constructor(...e){super(...e),this.violations=[],this.#e=()=>{let[{display:e,range:t,severity:n}]=this.violations;e===`inline`&&t&&rp(n,t)},this.#t=()=>{let e=this.violations.map(({range:e})=>e).filter(e=>e!==void 0);globalThis.dispatchEvent(new CustomEvent(V.OPEN_VALIDATION_GROUP,{detail:{identifier:this.identifier,ranges:e}}))}}static{this.styles=[oh,L]}connectedCallback(){super.connectedCallback(),H(this)}disconnectedCallback(){U(),super.disconnectedCallback()}#e;#t;render(){if(this.violations.length===0)return N;let[{messages:e,severity:t}]=this.violations,n=e.title.replace(/\.$/,``);return j`<button
      class="clippy-validation-button clippy-validation-button--${t}"
      type="button"
      @click=${this.#t}
      @mouseenter=${this.#e}
      @mouseleave=${U}
      @focus=${this.#e}
      @blur=${U}
    >
      <span class="clippy-validation-button__icon" aria-hidden="true">${B(dp(t))}</span>
      <span class="sr-only">${sh(t,n)}</span>
    </button>`}};W([R({attribute:!1})],ch.prototype,`violations`,void 0),W([R({attribute:!1})],ch.prototype,`identifier`,void 0),ch=W([d(),T(`clippy-validation-button`)],ch);var lh=(e,t)=>!!t&&e.closest(t)!==null,uh=D`
  :host {
    --nl-data-badge-min-inline-size: initial;
    --nl-button-column-gap: var(--basis-space-inline-sm);
    --nl-button-padding-block-start: var(--basis-space-block-sm);
    --nl-button-padding-block-end: var(--basis-space-block-sm);
    --nl-button-padding-inline-start: var(--basis-space-block-sm);
    --nl-button-padding-inline-end: var(--basis-space-block-sm);
    --nl-button-min-block-size: initial;
    display: block;
  }
  @media (prefers-reduced-motion: no-preference) {
    :host {
      scroll-behavior: smooth;
    }
  }
  .clippy-heading-structure__list {
    display: flex;
    flex-direction: column;
    gap: var(--basis-space-block-sm);
    list-style: none;
    padding-block: var(--basis-space-block-lg);
    padding-inline: var(--basis-space-inline-lg);
  }

  .clippy-heading-structure__item {
    align-items: center;
    display: flex;
    gap: var(--basis-space-inline-sm);
    min-inline-size: 0;
  }

  .clippy-heading-structure__button {
    align-items: center;
    display: flex;
    inline-size: 100%;
    justify-content: start;
    min-inline-size: 0;
    text-align: start;
    text-box-trim: none;
  }

  .clippy-heading-structure__button .nl-data-badge {
    flex-shrink: 0;
  }

  .clippy-heading-structure__text {
    min-inline-size: 0;
    overflow-wrap: anywhere;
  }

  .clippy-heading-structure__item[data-level='2'] {
    padding-inline-start: var(--basis-space-inline-lg);
  }
  .clippy-heading-structure__item[data-level='3'] {
    padding-inline-start: calc(2 * var(--basis-space-inline-lg));
  }
  .clippy-heading-structure__item[data-level='4'] {
    padding-inline-start: calc(3 * var(--basis-space-inline-lg));
  }
  .clippy-heading-structure__item[data-level='5'] {
    padding-inline-start: calc(4 * var(--basis-space-inline-lg));
  }
  .clippy-heading-structure__item[data-level='6'] {
    padding-inline-start: calc(5 * var(--basis-space-inline-lg));
  }

  .clippy-heading-structure__button--error {
    --nl-button-subtle-active-color: var(--basis-color-negative-color-active);
    --nl-button-subtle-color: var(--basis-color-negative-color-default);
    --nl-button-subtle-hover-color: var(--basis-color-negative-color-hover);
  }

  .clippy-heading-structure__button--warning {
    --nl-button-subtle-active-color: var(--basis-color-warning-color-active);
    --nl-button-subtle-color: var(--basis-color-warning-color-default);
    --nl-button-subtle-hover-color: var(--basis-color-warning-color-hover);
  }

  .clippy-heading-structure__button--info {
    --nl-button-subtle-active-color: var(--basis-color-info-color-active);
    --nl-button-subtle-color: var(--basis-color-info-color-default);
    --nl-button-subtle-hover-color: var(--basis-color-info-color-hover);
  }

  .clippy-heading-structure__intro {
    align-items: start;
    display: flex;
    flex-direction: column;
    gap: var(--basis-space-block-md);
    padding-block-start: var(--basis-space-block-lg);
    padding-inline: var(--basis-space-inline-lg);

    .nl-heading,
    .nl-paragraph {
      margin-block: var(--basis-space-none);
    }
  }

  .clippy-heading-structure__empty {
    padding-block: var(--basis-space-block-lg);
    padding-inline: var(--basis-space-inline-xl);
  }
`,dh=class extends I{static{this.styles=[E(`.nl-data-badge{background-color:var(--nl-data-badge-background-color);border-color:var(--nl-data-badge-border-color,currentColor);border-radius:var(--nl-data-badge-border-radius,0);border-style:solid;border-width:var(--nl-data-badge-border-width,1px);box-sizing:border-box;color:var(--nl-data-badge-color);font-family:var(--nl-data-badge-font-family);font-size:var(--nl-data-badge-font-size);font-weight:var(--nl-data-badge-font-weight);line-height:var(--nl-data-badge-line-height);max-block-size:max-content;max-inline-size:max-content;min-block-size:var(--nl-data-badge-min-block-size);min-inline-size:var(--nl-data-badge-min-inline-size);padding-block:var(--nl-data-badge-padding-block);padding-inline:var(--nl-data-badge-padding-inline);text-decoration:none;display:inline-block}@media screen and (forced-colors:active){.nl-data-badge{border-color:currentColor;border-width:min(var(--nl-data-badge-border-width,1px),1px)}}`),L,E(rh),E(m),E(rm),E(nh),uh]}connectedCallback(){super.connectedCallback(),H(this)}get#e(){let e=this.htmlDocument;return e?Array.from(e.querySelectorAll(`h1, h2, h3, h4, h5, h6`)).filter(e=>!lh(e,this.ignores)).map(e=>({element:e,level:Number.parseInt(e.tagName[1],10),text:e.textContent??``,violations:pp(this.violationsMap,e)})):[]}#t(e){let t=document.createRange();t.selectNodeContents(e),this.dispatchEvent(new CustomEvent(V.FOCUS_NODE,{bubbles:!0,composed:!0,detail:{identifier:this.identifier,range:t}}))}render(){let e=this.#e;return j`
      <div class="clippy-heading-structure__intro">
        <h3 class="nl-heading nl-heading--level-3">${s(`Heading structure`)}</h3>
        <p class="nl-paragraph">
          ${s(`This view shows all headings in the text, in order and indented by their level. Headings show the structure of the text. People who use a screen reader use them to get an overview and to go straight to a section, so start with heading level 1 and do not skip a level.`)}
        </p>
        <a
          class="nl-button nl-button--secondary"
          href="https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/koppen/"
          target="_blank"
          rel="noreferrer"
        >
          <span class="nl-button__label"
            >${s(`Guidelines for headings`)} <span class="sr-only">${s(`(opens in a new tab)`)}</span></span
          >
          <clippy-icon class="nl-button__icon-end">${B(ih)}</clippy-icon>
        </a>
      </div>
      <nav aria-label=${s(`Heading structure`)}>
        ${e.length>0?j`
                <ol class="clippy-heading-structure__list" role="list">
                  ${ah(e,({element:e,level:t,text:n,violations:i})=>{let[a]=i;return j`
                      <li class="clippy-heading-structure__item" data-level="${t}">
                        <button
                          class=${lm({[`clippy-heading-structure__button--${a?.severity}`]:!!a,"clippy-heading-structure__button":!0,"nl-button":!0,"nl-button--subtle":!0})}
                          @click=${t=>{t.preventDefault(),this.#t(e)}}
                        >
                          <span class="nl-data-badge" aria-hidden="true">H${t}</span>
                          <span class="sr-only">${s(r`Heading level ${t}`)}</span>
                          <span class="clippy-heading-structure__text">${n||s(`(empty)`)}</span>
                        </button>
                        ${i.length>0?j`<clippy-validation-button
                                .violations=${i}
                                .identifier=${this.identifier}
                              ></clippy-validation-button>`:N}
                      </li>
                    `})}
                </ol>
              `:j`
                <p class="nl-paragraph clippy-heading-structure__empty">
                  ${s(`No headings found in this document.`)}
                </p>
              `}
      </nav>
    `}};W([R({attribute:!1})],dh.prototype,`htmlDocument`,void 0),W([R({attribute:!1})],dh.prototype,`identifier`,void 0),W([R({attribute:!1})],dh.prototype,`ignores`,void 0),W([R({attribute:!1})],dh.prototype,`violationsMap`,void 0),dh=W([d(),T(`clippy-heading-structure`)],dh);var fh=`.utrecht-separator{border-color:var(--utrecht-separator-color);border-style:solid;border-width:0 0 var(--utrecht-separator-block-size) 0;margin-block-start:calc(var(--utrecht-space-around,0) * var(--utrecht-separator-margin-block-start,0));margin-block-end:calc(var(--utrecht-space-around,0) * var(--utrecht-separator-margin-block-end,0))}.utrecht-separator--distanced{--utrecht-space-around:1}`,ph=e=>{let t=e.assignedElements({flatten:!1});return t.length===0||t.every(e=>e instanceof HTMLSlotElement&&ph(e))},mh=D`
  :host(:not([hidden])) {
    display: flex;
  }

  /*
   * [1] This border is the very minimum we need to make this look like a card and remains visible in high contrast mode.
   */
  :host {
    background-color: var(--clippy-card-background-color);
    border-color: var(--clippy-card-border-color);
    border-radius: var(--clippy-card-border-radius);
    border-style: solid;
    border-width: var(--clippy-card-border-width, 1px); /* [1] */
    color: var(--_clippy-card-state-color, var(--clippy-card-color));
    flex-direction: column;
    max-inline-size: var(--clippy-card-max-inline-size);
    min-block-size: var(--clippy-card-min-block-size, var(--basis-pointer-target-min-block-size));
  }

  /* SLOTS */

  .clippy-card__pre-header,
  .clippy-card__header,
  .clippy-card__body,
  .clippy-card__footer {
    display: flex;
    flex-wrap: wrap;
  }

  .clippy-card__pre-header[hidden],
  .clippy-card__header[hidden],
  .clippy-card__body[hidden],
  .clippy-card__footer[hidden] {
    display: none;
  }

  /*
   * [1] Header renders before pre-header in the DOM (see index.ts, for AT reading order).
   */
  .clippy-card__pre-header {
    color: var(--clippy-card-pre-header-color);
    column-gap: var(--clippy-card-pre-header-column-gap);
    font-family: var(--clippy-card-pre-header-font-family);
    font-size: var(--clippy-card-pre-header-font-size);
    font-weight: var(--clippy-card-pre-header-font-weight);
    line-height: var(--clippy-card-pre-header-line-height);
    order: -1; /* [1] */
    padding-block-end: var(--clippy-card-pre-header-padding-block-end);
    padding-block-start: var(--clippy-card-pre-header-padding-block-start);
    padding-inline-end: var(--clippy-card-pre-header-padding-inline-end);
    padding-inline-start: var(--clippy-card-pre-header-padding-inline-start);
    row-gap: var(--clippy-card-pre-header-row-gap);
    text-decoration: var(--clippy-card-pre-header-text-decoration);
  }

  .clippy-card__header {
    color: var(--clippy-card-header-color);
    column-gap: var(--clippy-card-header-column-gap);
    font-family: var(--clippy-card-header-font-family);
    font-size: var(--clippy-card-header-font-size);
    font-weight: var(--clippy-card-header-font-weight);
    line-height: var(--clippy-card-header-line-height);
    padding-block-end: var(--clippy-card-header-padding-block-end);
    padding-block-start: var(--clippy-card-header-padding-block-start);
    padding-inline-end: var(--clippy-card-header-padding-inline-end);
    padding-inline-start: var(--clippy-card-header-padding-inline-start);
    row-gap: var(--clippy-card-header-row-gap);
    text-decoration: var(--clippy-card-header-text-decoration);
  }

  .clippy-card__body {
    column-gap: var(--clippy-card-body-column-gap);
    font-size: var(--clippy-card-description-font-size);
    line-height: var(--clippy-card-description-line-height);
    padding-block-end: var(--clippy-card-body-padding-block-end);
    padding-block-start: var(--clippy-card-body-padding-block-start);
    padding-inline-end: var(--clippy-card-body-padding-inline-end);
    padding-inline-start: var(--clippy-card-body-padding-inline-start);
    row-gap: var(--clippy-card-body-row-gap);
  }

  .clippy-card__footer {
    column-gap: var(--clippy-card-footer-column-gap);
    padding-block-end: var(--clippy-card-footer-padding-block-end);
    padding-block-start: var(--clippy-card-footer-padding-block-start);
    padding-inline-end: var(--clippy-card-footer-padding-inline-end);
    padding-inline-start: var(--clippy-card-footer-padding-inline-start);
    row-gap: var(--clippy-card-footer-row-gap);
  }
`,Y=class extends I{constructor(...e){super(...e),this.hasPreHeader=!1,this.hasHeader=!1,this.hasBody=!1,this.hasFooter=!1,this.onPreHeaderSlotChange=e=>{this.hasPreHeader=!ph(e.target)},this.onHeaderSlotChange=e=>{this.hasHeader=!ph(e.target)},this.onBodySlotChange=e=>{this.hasBody=!ph(e.target)},this.onFooterSlotChange=e=>{this.hasFooter=!ph(e.target)}}static{this.styles=[mh]}hasAssignedNodes(e){let t=this.shadowRoot?.querySelector(`slot[name="${e}"]`);return t?!ph(t):!1}firstUpdated(){this.hasPreHeader=this.hasAssignedNodes(`pre-header`),this.hasHeader=this.hasAssignedNodes(`header`),this.hasBody=this.hasAssignedNodes(`body`),this.hasFooter=this.hasAssignedNodes(`footer`)}renderPreHeader(){return j`<div class="clippy-card__pre-header" part="pre-header" ?hidden=${!this.hasPreHeader}>
      <slot name="pre-header" @slotchange=${this.onPreHeaderSlotChange}></slot>
    </div>`}renderHeader(){return j`<div class="clippy-card__header" part="header" ?hidden=${!this.hasHeader}>
      <slot name="header" @slotchange=${this.onHeaderSlotChange}></slot>
    </div>`}renderBody(){return j`<div class="clippy-card__body" part="body" ?hidden=${!this.hasBody}>
      <slot name="body" @slotchange=${this.onBodySlotChange}></slot>
    </div>`}renderFooter(){return j`<div class="clippy-card__footer" part="footer" ?hidden=${!this.hasFooter}>
      <slot name="footer" @slotchange=${this.onFooterSlotChange}></slot>
    </div>`}render(){return j`
      ${this.renderHeader()}
      <slot name="link"></slot>
      ${this.renderPreHeader()} ${this.renderBody()} ${this.renderFooter()}
    `}};K([z()],Y.prototype,`hasPreHeader`,void 0),K([z()],Y.prototype,`hasHeader`,void 0),K([z()],Y.prototype,`hasBody`,void 0),K([z()],Y.prototype,`hasFooter`,void 0),Y=K([T(`clippy-card`)],Y);var hh=`link-focus-visible`,gh=D`
  :host {
    position: relative;

    @media (forced-colors: active) {
      color: var(--_clippy-card-state-color, LinkText);
    }
  }

  /*
   * Stretch the anchor over the whole card
   * [1] this anchor is the actual focused element, so prevent browser-default outline
   */
  ::slotted([slot='link']) {
    cursor: pointer;
    inset-block: 0;
    inset-inline: 0;
    outline: none; /* [1] */
    overflow: clip;
    position: absolute;
    text-indent: 200%;
    white-space: nowrap;
  }

  ::slotted([slot='header']) {
    text-decoration: var(--clippy-card-header-text-decoration, underline);

    @media (forced-colors: active) {
      --clippy-card-header-text-decoration: underline;
    }
  }

  :host(:hover) {
    --_clippy-card-state-color: var(--clippy-card-hover-color);
    --_clippy-card-forced-colors-color: LinkText;
    --clippy-card-background-color: var(--clippy-card-hover-background-color);
    --clippy-card-border-color: var(--clippy-card-hover-border-color);
  }

  :host(:active) {
    --_clippy-card-state-color: var(--clippy-card-active-color);
    --_clippy-card-forced-colors-color: LinkText;
    --clippy-card-background-color: var(--clippy-card-active-background-color);
    --clippy-card-border-color: var(--clippy-card-active-border-color);
  }

  /*
   * [1] Prevent the outline being clipped when other cards/elements are rendered too close to this card
   */
  :host([${E(hh)}]) {
    background-color: var(--clippy-card-focus-background-color, var(--basis-focus-background-color));
    border-color: var(--clippy-card-focus-border-color, var(--basis-color-transparent));
    color: var(--clippy-card-focus-color, var(--basis-focus-color));
    outline-color: var(--clippy-card-focus-outline-color, var(--basis-focus-outline-color));
    outline-offset: var(--clippy-card-focus-outline-offset, var(--basis-focus-outline-offset));
    outline-style: var(--clippy-card-focus-outline-style, var(--basis-focus-outline-style));
    outline-width: var(--clippy-card-focus-outline-width, var(--basis-focus-outline-width));
    z-index: 1; /* [1] */
  }

  /* VARIANTS */

  :host([variant='list-item']) {
    align-items: center;
    flex-direction: row;
  }

  :host([variant='list-item']) .clippy-card__header-body {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
  }

  :host([variant='list-item']) .clippy-card__header-body[hidden] {
    display: none;
  }

  :host([variant='list-item']) :is(.clippy-card__pre-header, .clippy-card__footer) {
    flex-shrink: 0;
  }
`,_h=class extends Y{static{this.styles=[...Y.styles,gh]}connectedCallback(){super.connectedCallback(),this.addEventListener(`focusin`,this.#e),this.addEventListener(`focusout`,this.#t)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`focusin`,this.#e),this.removeEventListener(`focusout`,this.#t)}#e=e=>{let t=e.target instanceof HTMLElement&&e.target.matches(`:focus-visible`);this.toggleAttribute(hh,t)};#t=()=>{this.removeAttribute(hh)};render(){return this.variant===`list-item`?j`
        <div class="clippy-card__header-body" part="header-body" ?hidden=${!this.hasHeader&&!this.hasBody}>
          ${this.renderHeader()} ${this.renderBody()}
        </div>
        <slot name="link"></slot>
        ${this.renderPreHeader()} ${this.renderFooter()}
      `:super.render()}};K([R({reflect:!0})],_h.prototype,`variant`,void 0),_h=K([T(`clippy-card-as-link`)],_h);var eg=D`
  :host {
    align-items: start;
    display: flex;
    flex-direction: column;
    gap: var(--basis-space-block-md);
    padding-block: var(--basis-space-block-lg);
    padding-inline: var(--basis-space-inline-lg);
  }

  .nl-heading,
  .nl-paragraph {
    margin-block: var(--basis-space-none);
  }

  .clippy-link-list__separator {
    --utrecht-separator-block-size: var(--basis-border-width-sm);

    align-self: stretch;
    margin-inline: var(--basis-space-none);
  }

  .clippy-link-list__list {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    gap: var(--basis-space-block-xl);
    list-style: none;
    margin-block: var(--basis-space-none);
    padding-block: var(--basis-space-none);
    padding-inline: var(--basis-space-none);
  }

  .clippy-link-list__item {
    --clippy-card-background-color: var(--basis-color-default-bg-subtle);
    --clippy-card-border-color: var(--basis-color-default-border-default);
    --clippy-card-color: var(--basis-color-default-color-document);
    --clippy-card-header-color: var(--nl-link-color);

    border-block-end-width: 0;
    border-block-start-width: var(--basis-border-width-md);
    border-inline-width: 0;
    column-gap: var(--basis-space-inline-lg);
    padding-block: var(--basis-space-inline-lg);
    padding-inline: var(--basis-space-inline-lg);

    &:hover {
      --clippy-card-background-color: var(--basis-color-default-bg-hover);
    }

    &.clippy-link-list__item--info {
      --clippy-card-background-color: var(--basis-color-info-bg-subtle);
      --clippy-card-border-color: var(--basis-color-info-color-default);
    }

    &.clippy-link-list__item--warning {
      --clippy-card-background-color: var(--basis-color-warning-bg-subtle);
      --clippy-card-border-color: var(--basis-color-warning-color-default);
    }

    &.clippy-link-list__item--error {
      --clippy-card-background-color: var(--basis-color-negative-bg-subtle);
      --clippy-card-border-color: var(--basis-color-negative-color-default);
    }

    &::part(header-body) {
      gap: var(--basis-space-block-xs);
      min-inline-size: 0;
    }
  }

  .clippy-link-list__text {
    -webkit-box-orient: vertical;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    overflow: hidden;
  }

  .clippy-link-list__href {
    color: var(--basis-color-default-color-subtle, #666);
    font-size: var(--basis-font-size-sm, 0.875rem);
    min-inline-size: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,tg=class extends I{static{this.styles=[eg,L,E(m),E(fh),E(rm),E(nh)]}connectedCallback(){super.connectedCallback(),H(this)}get#e(){let e=this.htmlDocument;return e?Array.from(e.querySelectorAll(`a[href]`)).filter(e=>!lh(e,this.ignores)).map(e=>({element:e,href:e.getAttribute(`href`)??``,text:e.textContent??``,violations:pp(this.violationsMap,e)})):[]}#t(e){let t=document.createRange();t.selectNodeContents(e),this.dispatchEvent(new CustomEvent(V.FOCUS_NODE,{bubbles:!0,composed:!0,detail:{identifier:this.identifier,range:t}}))}render(){let e=this.#e;return j`
      <h3 class="nl-heading nl-heading--level-3">${s(`Links`)}</h3>
      <p class="nl-paragraph">
        ${s(`This view shows all links in the document. Check that links to different destinations have unique and descriptive link texts. This prevents confusion, especially for screen reader users who ask for a list of links.`)}
      </p>
      <a
        class="nl-button nl-button--secondary"
        href="https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/linkteksten/"
        target="_blank"
        rel="noreferrer"
      >
        <span class="nl-button__label"
          >${s(`Guidelines for accessible link texts`)}
          <span class="sr-only">${s(`(opens in a new tab)`)}</span></span
        >
        <clippy-icon class="nl-button__icon-end">${B(ih)}</clippy-icon>
      </a>
      <hr class="utrecht-separator clippy-link-list__separator" />
      <h4 class="nl-heading nl-heading--level-4">${s(`List of links`)}</h4>
      ${e.length>0?j`
              <p id="clippy-link-list-hint" class="sr-only">${s(`Go to a link in the text editor`)}</p>
              <ol class="clippy-link-list__list" role="list">
                ${ah(e,({element:e,href:t,text:n,violations:r})=>{let[i]=r;return j`
                    <li>
                      <clippy-card-as-link class=${lm({[`clippy-link-list__item--${i?.severity}`]:!!i,"clippy-link-list__item":!0})} variant="list-item">
                        <span slot="header" class="clippy-link-list__text">${n.trim()||s(`(empty)`)}</span>
                        <a
                          slot="link"
                          href="#"
                          aria-describedby="clippy-link-list-hint"
                          @click=${t=>{t.preventDefault(),this.#t(e)}}
                          >${n.trim()||s(`(empty)`)}</a
                        >
                        ${t?j`<span slot="body" class="clippy-link-list__href" title=${t}>${t}</span>`:``}
                        ${r.length>0?j`<clippy-validation-button
                                slot="footer"
                                .violations=${r}
                                .identifier=${this.identifier}
                              ></clippy-validation-button>`:N}
                      </clippy-card-as-link>
                    </li>
                  `})}
              </ol>
            `:j` <p class="nl-paragraph clippy-link-list__empty">${s(`No links found in this document.`)}</p> `}
    `}};W([R({attribute:!1})],tg.prototype,`htmlDocument`,void 0),W([R({attribute:!1})],tg.prototype,`identifier`,void 0),W([R({attribute:!1})],tg.prototype,`ignores`,void 0),W([R({attribute:!1})],tg.prototype,`violationsMap`,void 0),tg=W([d(),T(`clippy-link-list`)],tg);function ng(e,t){let n=e;for(;n;){if(t(n))return n;let e=n.getRootNode();n=e instanceof ShadowRoot?e.host:n.parentElement}return null}function rg(e,t){return ng(e,e=>e.hasAttribute(t))?.getAttribute(t)??null}var ig=D`
  :host {
    align-items: start;
    display: flex;
    flex-direction: column;
    gap: var(--basis-space-block-md);
    padding-block: var(--basis-space-block-lg);
    padding-inline: var(--basis-space-inline-lg);
  }

  .nl-heading,
  .nl-paragraph {
    margin-block: var(--basis-space-none);
  }

  .clippy-language-changes__separator {
    --utrecht-separator-block-size: var(--basis-border-width-sm);

    align-self: stretch;
    margin-inline: var(--basis-space-none);
  }

  .clippy-language-changes__list {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    gap: var(--basis-space-block-xl);
    list-style: none;
    margin-block: var(--basis-space-none);
    padding-block: var(--basis-space-none);
    padding-inline: var(--basis-space-none);
  }

  .clippy-language-changes__item {
    --clippy-card-background-color: var(--basis-color-default-bg-subtle);
    --clippy-card-border-color: var(--basis-color-default-border-default);
    --clippy-card-color: var(--basis-color-default-color-document);
    --clippy-card-header-text-decoration: none;

    border-block-end-width: 0;
    border-block-start-width: var(--basis-border-width-md);
    border-inline-width: 0;
    padding-block: var(--basis-space-inline-lg);
    padding-inline: var(--basis-space-inline-lg);

    &:hover {
      --clippy-card-background-color: var(--basis-color-default-bg-hover);
    }

    &::part(header-body) {
      gap: var(--basis-space-block-xs);
      min-inline-size: 0;
    }
  }

  .clippy-language-changes__quote {
    -webkit-box-orient: vertical;
    display: -webkit-box;
    flex-grow: 1;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    overflow: hidden;
    text-align: start;
  }

  .clippy-language-changes__description {
    color: var(--basis-color-default-color-subtle, #666);
    font-size: var(--basis-font-size-sm, 0.875rem);
  }
`,ag=class extends I{static{this.styles=[ig,L,E(m),E(fh),E(rm),E(nh)]}connectedCallback(){super.connectedCallback(),H(this)}#e(){return rg(this.htmlDocument??null,`lang`)}get#t(){let e=this.htmlDocument;if(!e)return[];let t=[],n=this.#e(),r=getComputedStyle(e).direction,i=n??``,a=document.createTreeWalker(e,NodeFilter.SHOW_ELEMENT,{acceptNode:e=>lh(e,this.ignores)?NodeFilter.FILTER_REJECT:e.hasAttribute(`lang`)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}),o=a.nextNode();for(;o;){let e=o.getAttribute(`lang`)??``;if(e!==i){let a=getComputedStyle(o).direction;t.push({direction:a===r?void 0:a,element:o,isDocumentLanguage:n!==null&&e===n,lang:e,text:o.textContent??``}),i=e}o=a.nextNode()}return t}#n(e){let t=document.createRange();t.selectNodeContents(e),this.dispatchEvent(new CustomEvent(V.FOCUS_NODE,{bubbles:!0,composed:!0,detail:{identifier:this.identifier,range:t}}))}#r({text:e}){return e||s(`(empty)`)}#i(e){return j`<abbr title=${s(e===`rtl`?`Right to left`:`Left to right`)}>${e}</abbr>`}#a(e){try{return new Intl.DisplayNames(this.lang,{type:`language`}).of(e)??e}catch{return e}}#o({direction:e,isDocumentLanguage:t,lang:n}){let i=this.#a(n),a=s(e?j`Language: ${i}, direction: ${this.#i(e)}`:r`Language: ${i}`);return t?j`${a} ${s(`(document language)`)}`:a}render(){let e=this.#t,t=this.#e();return j`
      <h3 class="nl-heading nl-heading--level-3">${s(`Language changes`)}</h3>
      <p class="nl-paragraph">
        ${s(`This view shows the language of the document and every part of the text in another language. Give text in another language than the document that language, so screen readers pronounce it correctly and translation tools recognise it.`)}
      </p>
      <a
        class="nl-button nl-button--secondary"
        href="https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/taal/"
        target="_blank"
        rel="noreferrer"
      >
        <span class="nl-button__label"
          >${s(`Guidelines for setting the right language`)}
          <span class="sr-only">${s(`(opens in a new tab)`)}</span></span
        >
        <clippy-icon class="nl-button__icon-end">${B(ih)}</clippy-icon>
      </a>
      <hr class="utrecht-separator clippy-language-changes__separator" />
      <h4 class="nl-heading nl-heading--level-4">${s(`Document language`)}</h4>
      <p class="nl-paragraph">${t?this.#a(t):s(`Not set`)}</p>
      <h4 class="nl-heading nl-heading--level-4">${s(`List of language changes`)}</h4>
      ${e.length>0?j`
              <p id="clippy-language-changes-hint" class="sr-only">
                ${s(`Go to a language change in the text editor`)}
              </p>
              <ol class="clippy-language-changes__list" role="list">
                ${ah(e,e=>{let{element:t,lang:n,text:r}=e,i=this.#r(e),a=r?n:N;return j`
                    <li>
                      <clippy-card-as-link class="clippy-language-changes__item" variant="list-item">
                        <q
                          slot="header"
                          class="clippy-language-changes__quote"
                          lang=${a}
                          dir=${r?t.getAttribute(`dir`)??`auto`:N}
                        >
                          ${i}
                        </q>
                        <a
                          slot="link"
                          href="#"
                          aria-describedby="clippy-language-changes-hint"
                          lang=${a}
                          @click=${e=>{e.preventDefault(),this.#n(t)}}
                          >${i}</a
                        >
                        <span slot="body" class="clippy-language-changes__description">${this.#o(e)}</span>
                      </clippy-card-as-link>
                    </li>
                  `})}
              </ol>
            `:j`
              <p class="nl-paragraph clippy-language-changes__empty">
                ${s(`No language changes found in this document.`)}
              </p>
            `}
    `}};W([R({attribute:!1})],ag.prototype,`htmlDocument`,void 0),W([R({attribute:!1})],ag.prototype,`identifier`,void 0),W([R({attribute:!1})],ag.prototype,`ignores`,void 0),ag=W([d(),T(`clippy-language-changes`)],ag);var og=D`
  :host([hidden]) {
    display: none;
  }

  .clippy-content-views__tabs {
    --ams-tabs-list-box-shadow: inset 0 calc(-1 * var(--basis-border-width-sm)) 0 0
      var(--basis-color-default-border-subtle);
    --ams-tabs-button-color: var(--basis-color-action-1-color-default);
    --ams-tabs-button-cursor: var(--basis-action-activate-cursor);
    --ams-tabs-button-font-family: var(--basis-text-font-family-default);
    --ams-tabs-button-font-size: var(--basis-text-font-size-md);
    --ams-tabs-button-font-weight: var(--basis-text-font-weight-default);
    --ams-tabs-button-line-height: var(--basis-text-line-height-md);
    --ams-tabs-button-outline-offset: calc(-1 * var(--basis-focus-outline-width));
    --ams-tabs-button-padding-block: var(--basis-space-block-sm);
    --ams-tabs-button-padding-inline: var(--basis-space-inline-md);
    --ams-tabs-button-hover-box-shadow: inset 0 calc(-1 * var(--basis-border-width-sm)) 0 0 currentColor;
    --ams-tabs-button-hover-color: var(--basis-color-action-1-color-hover);
    --ams-tabs-button-selected-box-shadow: inset 0 calc(-1 * var(--basis-border-width-lg)) 0 0 currentColor;
    --ams-tabs-button-selected-font-weight: var(--basis-text-font-weight-bold);
  }

  .ams-tabs__button:focus-visible {
    outline: var(--basis-focus-outline-color) var(--basis-focus-outline-style) var(--basis-focus-outline-width);
  }

  .ams-tabs__panel {
    padding-block-start: var(--basis-space-block-lg);
  }
`,X=[`heading-structure`,`link-list`,`language-changes`],sg=e=>X.includes(e),cg=e=>`clippy-content-views-tab-${e}`,lg=e=>`clippy-content-views-panel-${e}`,Z=class extends I{constructor(...e){super(...e),this.view=X[0],this.#t=async e=>{let t=this.#n(e.key,X.indexOf(this.view));t&&(e.preventDefault(),this.view=t,await this.updateComplete,this.shadowRoot?.getElementById(cg(t))?.focus())}}static{this.styles=[og,E(`.ams-tabs{gap:var(--ams-tabs-gap);display:grid}.ams-tabs__list{box-shadow:var(--ams-tabs-list-box-shadow);overscroll-behavior-x:contain;scroll-snap-type:x mandatory;flex-wrap:nowrap;display:flex;overflow:auto hidden}.ams-tabs__button{color:var(--ams-tabs-button-color);cursor:var(--ams-tabs-button-cursor);font-family:var(--ams-tabs-button-font-family);font-size:var(--ams-tabs-button-font-size);font-weight:var(--ams-tabs-button-font-weight);line-height:var(--ams-tabs-button-line-height);outline-offset:var(--ams-tabs-button-outline-offset);padding-block:0;padding-inline:0;padding-block:var(--ams-tabs-button-padding-block);padding-inline:var(--ams-tabs-button-padding-inline);scroll-snap-align:start;background-color:#0000;border-style:none;flex-shrink:0;margin-block:0;margin-inline:0;display:grid}.ams-tabs__button:disabled{color:var(--ams-tabs-button-disabled-color);cursor:var(--ams-tabs-button-disabled-cursor)}@media (forced-colors:active){.ams-tabs__button:disabled{color:graytext}}@media (hover:hover){.ams-tabs__button:hover:not([disabled]){color:var(--ams-tabs-button-hover-color)}.ams-tabs__button:hover:not([aria-selected=true],[disabled]){box-shadow:var(--ams-tabs-button-hover-box-shadow)}}.ams-tabs__button[aria-selected=true]{box-shadow:var(--ams-tabs-button-selected-box-shadow);font-weight:var(--ams-tabs-button-selected-font-weight)}@media (forced-colors:active){.ams-tabs__button[aria-selected=true]{background-color:selecteditem}}.ams-tabs__button-label,.ams-tabs__button-label-hidden{grid-area:1/1}.ams-tabs__button-label-hidden{font-weight:var(--ams-tabs-button-selected-font-weight);pointer-events:none;-webkit-user-select:none;user-select:none;visibility:hidden}.ams-tabs__panel{overscroll-behavior-x:contain;overflow:auto hidden}`)]}get label(){return s(`Document overviews`)}connectedCallback(){super.connectedCallback(),H(this)}#e(e){switch(e){case`heading-structure`:return s(`Heading structure`);case`link-list`:return s(`Links`);default:return s(`Language changes`)}}#t;#n(e,t){let{length:n}=X;switch(e){case`ArrowRight`:return X[(t+1)%n];case`ArrowLeft`:return X[(t-1+n)%n];case`Home`:return X[0];case`End`:return X[n-1]}}#r(){return j`<div class="clippy-content-views__tabs ams-tabs__list" role="tablist">
      ${X.map(e=>{let t=e===this.view,n=this.#e(e);return j`<button
          class="ams-tabs__button"
          id=${cg(e)}
          role="tab"
          type="button"
          aria-controls=${lg(e)}
          aria-selected=${t}
          tabindex=${t?0:-1}
          @click=${()=>this.view=e}
          @keydown=${this.#t}
        >
          <span class="ams-tabs__button-label">${n}</span>
          <span class="ams-tabs__button-label-hidden">${n}</span>
        </button>`})}
    </div>`}#i(e,t){return j`<div
      class="ams-tabs__panel"
      id=${lg(e)}
      role="tabpanel"
      aria-labelledby=${cg(e)}
      tabindex="0"
      ?hidden=${this.view!==e}
    >
      ${t}
    </div>`}render(){let{htmlDocument:e,ignores:t,violationsMap:n}=this;return j`
      ${this.#r()}
      ${this.#i(`heading-structure`,j`<clippy-heading-structure
          .htmlDocument=${e}
          .identifier=${this.identifier}
          .ignores=${t}
          .violationsMap=${n}
        ></clippy-heading-structure>`)}
      ${this.#i(`link-list`,j`<clippy-link-list
          .htmlDocument=${e}
          .identifier=${this.identifier}
          .ignores=${t}
          .violationsMap=${n}
        ></clippy-link-list>`)}
      ${this.#i(`language-changes`,j`<clippy-language-changes
          .htmlDocument=${e}
          .identifier=${this.identifier}
          .ignores=${t}
        ></clippy-language-changes>`)}
    `}};W([R()],Z.prototype,`view`,void 0),W([R({attribute:!1})],Z.prototype,`violationsMap`,void 0),W([R({attribute:!1})],Z.prototype,`htmlDocument`,void 0),W([R({attribute:!1})],Z.prototype,`identifier`,void 0),W([R({attribute:!1})],Z.prototype,`ignores`,void 0),Z=W([d(),T(`clippy-content-views`)],Z);var ug=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-x"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M18 6l-12 12" />
  <path d="M6 6l12 12" />
</svg>`,dg=`data-clippy-body-scroll`,fg=new CSSStyleSheet;fg.replaceSync(`
  @media screen {
    html[${dg}] {
      display: flex;
      flex-direction: column;
      block-size: 100dvh;
      overflow: hidden;
    }

    html[${dg}] body {
      position: relative;
      flex: 1;
      min-block-size: 0;
      overflow-y: auto;
      scroll-padding: inherit;
      scrollbar-width: inherit;
    }
  }
`);var Q=new Set,pg=320,mg=(e,t)=>{let{overflowY:n}=getComputedStyle(e);if(n!==`auto`&&n!==`scroll`)return!1;let{clientHeight:r,scrollHeight:i,scrollTop:a}=e;return t<0?a>0:t>0&&a+r<i-1},hg=()=>{let{left:e,right:t}=document.documentElement.getBoundingClientRect(),n=(Math.max(e,0)+Math.min(t,globalThis.innerWidth))/2,r=document.elementFromPoint(n,globalThis.innerHeight/2);return r&&![...Q].some(e=>e.contains(r))?r:null},gg=()=>document.documentElement.hasAttribute(`data-clippy-body-scroll`)?document.body:document.documentElement,_g=()=>{document.adoptedStyleSheets.includes(fg)||(document.adoptedStyleSheets=[...document.adoptedStyleSheets,fg])},e_=()=>{let[e]=Q,t=document.documentElement,{style:n}=t,r=e?.getBoundingClientRect().width??0,i=e&&r>t.clientWidth-pg?`modal`:`docked`;e&&(e.mode=i);let a=!r||i===`modal`?``:`${r}px`;if(n.marginInlineEnd===a)return;let o=hg(),s=o?.getBoundingClientRect().top??0,{scrollTop:c}=gg();a?(_g(),n.marginInlineEnd=a,n.maxInlineSize=`calc(100% - ${a})`,t.setAttribute(dg,``)):(n.removeProperty(`margin-inline-end`),n.removeProperty(`max-inline-size`),t.removeAttribute(dg));let l=gg(),u=o?l.scrollTop+o.getBoundingClientRect().top-s:c;l.scrollTo({behavior:`instant`,top:u})},t_=class{#e;#t=new ResizeObserver(()=>e_());#n=!1;constructor(e){this.#e=e}hostConnected(){this.#t.observe(this.#e),this.#t.observe(document.documentElement),this.#e.addEventListener(`wheel`,this.#r,{passive:!1}),this.#e.open&&(Q.add(this.#e),e_())}hostDisconnected(){this.#t.disconnect(),this.#e.removeEventListener(`wheel`,this.#r),Q.delete(this.#e),this.#e.mode=`docked`,e_()}hostUpdated(){let{open:e}=this.#e;if(this.#n!==e){if(this.#n=e,e){for(let e of Q)e!==this.#e&&(e.open=!1);Q.add(this.#e)}else Q.delete(this.#e),this.#e.mode=`docked`;e_(),this.#e.dispatchEvent(new ToggleEvent(`toggle`,{newState:e?`open`:`closed`,oldState:e?`closed`:`open`}))}}#r=e=>{let t=e.composedPath();t.slice(0,t.indexOf(this.#e)).filter(e=>e instanceof Element).some(t=>mg(t,e.deltaY))||e.preventDefault()}},n_=D`
  :host {
    display: none;
    position: fixed;
    inset-block-start: var(--clippy-drawer-offset-block-start, 0);
    inset-block-end: 0;
    inset-inline-end: 0;
    inline-size: var(--clippy-drawer-inline-size, min(24rem, 100vw));
    z-index: 2147483000;
  }

  :host([open]) {
    display: flex;
  }

  .clippy-drawer {
    box-sizing: border-box;
    block-size: 100%;
    inline-size: 100%;
    border: 0;
    box-shadow: var(--basis-box-shadow-lg);
    background-color: var(--basis-color-action-1-bg-default);
    border-block-start: var(--basis-border-width-md) solid var(--basis-color-accent-1-border-default);
    margin: 0;
    padding-inline: 0;
    padding-block: 0;
    overflow: hidden;
    position: absolute;
    inset: 0;
    color: inherit;

    &[open] {
      display: flex;
      flex-direction: column;
    }
  }

  /* In the top layer, a modal drawer takes the place of its host instead of the centred box of a dialog. */
  .clippy-drawer:modal {
    position: fixed;
    inset-block-start: var(--clippy-drawer-offset-block-start, 0);
    inset-block-end: 0;
    inset-inline: 0;
    block-size: auto;
    inline-size: auto;
    max-block-size: none;
    max-inline-size: none;

    &::backdrop {
      background: none;
    }
  }

  .clippy-drawer__header {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--basis-space-inline-md);
    padding-inline-start: var(--basis-space-inline-xl);
  }

  .clippy-drawer__header-content {
    flex: 1;
    min-inline-size: 0;
  }

  .clippy-drawer__heading {
    margin-block: var(--basis-space-none);
    color: var(--basis-color-default-color-document);
    font-family: var(--nl-paragraph-font-family, inherit);
  }

  .clippy-drawer__close-button {
    border: none;
    background: none;
  }

  .clippy-drawer__body {
    flex: 1;
    min-block-size: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-width: thin;
    scrollbar-color: var(--basis-color-action-1-border-default) var(--basis-color-action-1-bg-default);
    padding-inline: var(--basis-space-inline-xl);
    padding-block-start: var(--basis-space-block-sm);
    padding-block-end: var(--basis-space-block-xl);
  }

  .clippy-drawer__footer {
    flex-shrink: 0;
    border-block-start: var(--basis-border-width-sm) solid var(--basis-color-default-border-subtle);
    padding-block: var(--basis-space-block-lg);
    padding-inline: var(--basis-space-inline-xl);
  }
`,r_=e=>{let t=e.getRootNode().activeElement;if(!t||!e.contains(t))return null;for(;t.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t},i_=class extends I{static{this.styles=[n_]}constructor(){super(),this.#e=!1,this.label=``,this.hasFooter=!1,this.mode=`docked`,this.#t=()=>{this.open=!1,this.dispatchEvent(new Event(`close`,{bubbles:!0,composed:!0}))},this.#n=e=>{e.key===`Escape`&&(e.preventDefault(),this.#t())},this.#r=e=>{e.preventDefault(),this.#t()},this.#i=e=>{this.open&&!e.target.open&&this.#t()},this.#o=e=>{this.hasFooter=e.target.assignedElements().length>0},this.addController(new t_(this))}#e;get open(){return this.#e}set open(e){this.#e=e,e||this.dialog?.close()}focus(){this.shadowRoot?.querySelector(`.clippy-drawer__heading`)?.focus()}connectedCallback(){super.connectedCallback(),H(this)}#t;#n;#r;#i;update(e){super.update(e),this.#a()}#a(){let{dialog:e}=this;if(!e||!this.open||e.open&&e.matches(`:modal`)===(this.mode===`modal`))return;let t=r_(this);e.close(),this.mode===`modal`?e.showModal():e.show(),t?.focus()}#o;render(){return j`
      <dialog
        class="clippy-drawer"
        aria-label=${this.label}
        @cancel=${this.#r}
        @close=${this.#i}
        @keydown=${this.#n}
      >
        <div class="clippy-drawer__header">
          <div class="clippy-drawer__header-content">
            <slot name="header"><h3 class="clippy-drawer__heading" tabindex="-1">${this.label}</h3></slot>
          </div>
          <clippy-button class="clippy-drawer__close-button" icon-only purpose="subtle" @click=${this.#t}>
            <clippy-icon slot="iconStart">${B(ug)}</clippy-icon>
            ${s(`Close`)}
          </clippy-button>
        </div>
        <div class="clippy-drawer__body"><slot></slot></div>
        <div class="clippy-drawer__footer" ?hidden=${!this.hasFooter}>
          <slot name="footer" @slotchange=${this.#o}></slot>
        </div>
      </dialog>
    `}};W([R({reflect:!0,type:Boolean})],i_.prototype,`open`,null),W([R()],i_.prototype,`label`,void 0),W([z()],i_.prototype,`hasFooter`,void 0),W([ed(`dialog`)],i_.prototype,`dialog`,void 0),W([R({attribute:!1})],i_.prototype,`mode`,void 0),i_=W([d(),T(`clippy-sidebar`)],i_);var{I:a_}=fu,o_=e=>e.strings===void 0,s_=(e,t)=>{let n=e._$AN;if(n===void 0)return!1;for(let e of n)e._$AO?.(t,!1),s_(e,t);return!0},c_=e=>{let t,n;do{if((t=e._$AM)===void 0)break;(n=t._$AN).delete(e),e=t}while(n?.size===0)},l_=e=>{for(let t;t=e._$AM;e=t){let n=t._$AN;if(n===void 0)t._$AN=n=new Set;else if(n.has(e))break;n.add(e),f_(t)}};function u_(e){this._$AN===void 0?this._$AM=e:(c_(this),this._$AM=e,l_(this))}function d_(e,t=!1,n=0){let r=this._$AH,i=this._$AN;if(i!==void 0&&i.size!==0){if(t){if(Array.isArray(r))for(let e=n;e<r.length;e++)s_(r[e],!1),c_(r[e]);else r!=null&&(s_(r,!1),c_(r))}else s_(this,e)}}var f_=e=>{e.type==td.CHILD&&(e._$AP??=d_,e._$AQ??=u_)},p_=class extends rd{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,n){super._$AT(e,t,n),l_(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(s_(this,e),c_(this))}setValue(e){if(o_(this._$Ct))this._$Ct._$AI(e,this);else{let t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}},m_=()=>new h_,h_=class{},g_=new WeakMap,__=nd(class extends p_{render(e){return N}update(e,[t]){let n=t!==this.G;return n&&this.rt(void 0),(n||this.lt!==this.ct)&&(this.G=t,this.ht=e.options?.host,this.rt(this.ct=e.element)),N}rt(e){if(this.G!==void 0){if(this.isConnected||(e=void 0),typeof this.G==`function`){let t=this.ht??globalThis,n=g_.get(t);n===void 0&&(n=new WeakMap,g_.set(t,n)),n.get(this.G)!==void 0&&this.G.call(this.ht,void 0),n.set(this.G,e),e!==void 0&&this.G.call(this.ht,e)}else this.G.value=e}}get lt(){return typeof this.G==`function`?g_.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}}),e1=D`
  :host(:not([hidden])) {
    display: inline-flex;
  }

  :host {
    --clippy-split-button-border-radius: var(--nl-button-border-radius);
    --clippy-split-button-divider-color: var(--basis-color-action-1-border-subtle);
    --clippy-split-button-divider-width: 1px;
    --clippy-split-button-menu-background-color: var(--basis-color-default-bg-document);
    --clippy-split-button-menu-border-color: var(--basis-color-default-border-default);
    --clippy-split-button-menu-border-radius: var(--basis-border-radius-md);
    --clippy-split-button-menu-border-width: var(--basis-border-width-sm);
    --clippy-split-button-menu-box-shadow: var(--basis-box-shadow-md);
    --clippy-split-button-menu-item-border-radius: 0;
    --_clippy-split-button-min-block-size: var(--nl-button-min-block-size, 44px);

    anchor-name: --clippy-split-button;
  }

  /* Stretch both buttons to the height of the tallest, e.g. a start button with a wrapping label. */
  ::slotted(:is([slot='start'], [slot='end'])) {
    --nl-button-min-block-size: max(var(--_clippy-split-button-min-block-size), 100%);
  }

  /* border-radius takes its corners in physical order: top-left, top-right, bottom-right, bottom-left. */
  ::slotted([slot='start']) {
    --nl-button-border-radius: var(--clippy-split-button-border-radius) 0 0 var(--clippy-split-button-border-radius);
  }

  /* Raised above the end button, so the divider covers its border where they overlap. */
  ::slotted([slot='start'][purpose='primary']) {
    border-inline-end: var(--clippy-split-button-divider-width) solid var(--clippy-split-button-divider-color);
    display: inline-flex;
    position: relative;
    z-index: 2;
  }

  /* Overlap the adjacent borders so they form a single divider. */
  ::slotted([slot='end']) {
    --_clippy-split-button-end-border-width: var(--nl-button-primary-border-width, 1px);
    --nl-button-border-radius: 0 var(--clippy-split-button-border-radius) var(--clippy-split-button-border-radius) 0;

    margin-inline-start: calc(-1 * var(--_clippy-split-button-end-border-width));
  }

  ::slotted([slot='end'][purpose='secondary']) {
    --_clippy-split-button-end-border-width: var(--nl-button-secondary-border-width, 1px);
  }

  ::slotted(:is([slot='start'], [slot='end']):is(:hover, :focus-within)) {
    position: relative;
    z-index: 1;
  }

  :host(:dir(rtl)) ::slotted([slot='start']) {
    --nl-button-border-radius: 0 var(--clippy-split-button-border-radius) var(--clippy-split-button-border-radius) 0;
  }

  :host(:dir(rtl)) ::slotted([slot='end']) {
    --nl-button-border-radius: var(--clippy-split-button-border-radius) 0 0 var(--clippy-split-button-border-radius);
  }

  ::slotted([slot='menu']) {
    background-color: var(--clippy-split-button-menu-background-color);
    border-color: var(--clippy-split-button-menu-border-color);
    border-radius: var(--clippy-split-button-menu-border-radius);
    border-style: solid;
    border-width: var(--clippy-split-button-menu-border-width);
    box-shadow: var(--clippy-split-button-menu-box-shadow);
    box-sizing: border-box;
    inset-block: auto;
    inset-inline: auto;
    list-style-type: none;
    margin-block: 0;
    margin-inline: 0;
    min-inline-size: anchor-size(inline);
    overflow: hidden;
    padding-block: 0;
    padding-inline: 0;
    position: absolute;
    position-anchor: --clippy-split-button;
    position-area: block-end span-inline-end;
    position-try-fallbacks:
      flip-block,
      flip-inline,
      flip-block flip-inline;
    z-index: 1;
  }
`,t1=class extends I{static{this.styles=[e1]}render(){return j`<slot name="start"></slot><slot name="end"></slot><slot name="menu"></slot>`}};t1=K([T(`clippy-split-button`)],t1);var n1=D`
  .clippy-validation-item {
    --nl-paragraph-margin-block-start: var(--basis-space-block-lg);
    --nl-paragraph-margin-block-end: var(--basis-space-block-lg);
    display: grid;
    position: relative;
    gap: var(--basis-space-inline-md);
    background-color: var(--basis-color-info-bg-document);
    border-block-start: var(--basis-border-width-md) solid var(--basis-color-info-color-default);
    min-inline-size: min(320px, 100%);

    &:focus {
      outline: oklch(from var(--basis-color-info-color-subtle) l c h) solid 1px;
    }
  }

  .clippy-validation-item__title {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: var(--basis-space-inline-lg);
    background-color: var(--basis-color-info-bg-subtle);
    padding: var(--basis-space-inline-lg);
  }

  .clippy-validation-item__message {
    padding: var(--basis-space-inline-lg);
  }

  .clippy-validation-item__footer {
    padding: var(--basis-space-inline-lg);
  }

  .clippy-validation-item--warning {
    border-block-start: var(--basis-border-width-md) solid var(--basis-color-warning-color-default);

    &:focus {
      outline-color: oklch(from var(--basis-color-warning-border-default) l c h);
    }

    & .clippy-validation-item__title {
      background-color: var(--basis-color-warning-bg-subtle);
    }
  }

  .clippy-validation-item--error {
    border-block-start: var(--basis-border-width-md) solid var(--basis-color-negative-color-default);

    &:focus {
      outline-color: oklch(from var(--basis-color-negative-border-default) l c h);
    }

    & .clippy-validation-item__title {
      background-color: var(--basis-color-negative-bg-subtle);
    }
  }

  .clippy-validation-item-severity {
    color: var(--basis-color-info-color-subtle);
    &.clippy-validation-item-severity--warning {
      color: var(--basis-color-warning-border-default);
    }

    &.clippy-validation-item-severity--error {
      color: var(--basis-color-negative-border-default);
    }
  }

  /* The documentation ships its lists with Amsterdam's class, which no NL Design System package covers. */
  .ams-unordered-list {
    margin-block: var(--basis-space-block-md);
    padding-inline-start: var(--basis-space-inline-xl);
    list-style-type: disc;
  }

  .ams-unordered-list__item {
    margin-block-end: var(--basis-space-block-sm);
  }

  .clippy-validation-item__links {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: var(--basis-space-inline-md);
    margin-block-start: var(--basis-space-block-lg);
  }

  .clippy-validation-item__extensive-explanation {
    align-items: center;
    display: inline-flex;
    gap: var(--basis-space-inline-sm);

    & clippy-icon {
      flex-shrink: 0;
    }
  }

  .clippy-validation-item__solution {
    margin-block-start: var(--basis-space-block-lg);
  }

  .clippy-validation-item__solution-toggle[aria-expanded='true'] clippy-icon {
    rotate: 180deg;
  }

  .clippy-validation-item-actions {
    display: flex;
    justify-content: flex-start;
    gap: var(--basis-space-inline-md);
  }

  .clippy-validation-item__corrections-menu-item {
    --nl-button-border-radius: var(--clippy-split-button-menu-item-border-radius);

    inline-size: 100%;
    justify-content: flex-start;
    white-space: nowrap;
  }
`,r1=`validation-item-header`,i1=`validation-item-solution`,$=class extends I{constructor(...e){super(...e),this.mode=ud.LIST,this.solutionExpanded=!1,this.correctionsMenuOpen=!1,this.#e=m_(),this.#t=m_(),this.#n=m_(),this.#r=m_(),this.#i=!1,this.#a=e=>{let t=this.#t.value;e&&t&&(e.describedBy??=[t])},this.#o=()=>{this.range&&this.dispatchEvent(new CustomEvent(V.FOCUS_NODE,{bubbles:!0,composed:!0,detail:{identifier:this.identifier,range:this.range}}))},this.#s=e=>{this.#r.value?.hidePopover(),this.dispatchEvent(new CustomEvent(V.CORRECT_VALIDATION_ISSUE,{bubbles:!0,composed:!0,detail:{identifier:this.identifier}})),e.execute()},this.#c=()=>{this.#i=this.#r.value?.matches(`:popover-open`)??!1},this.#l=()=>{let e=this.#r.value,t=this.#i||e?.matches(`:popover-open`);this.#i=!1,t?e?.hidePopover():(e?.showPopover(),this.#f()[0]?.focus())},this.#u=e=>{this.correctionsMenuOpen=e.newState===`open`},this.#d=()=>{this.#r.value?.hidePopover(),this.#n.value?.shadowRoot?.querySelector(`button`)?.focus()},this.#p=e=>{let t=this.#f(),n=t.indexOf(this.shadowRoot?.activeElement);switch(e.key){case`ArrowDown`:t[(n+1)%t.length]?.focus();break;case`ArrowUp`:t[(n-1+t.length)%t.length]?.focus();break;case`Home`:t[0]?.focus();break;case`End`:t.at(-1)?.focus();break;case`Escape`:this.#d();break;default:return}e.preventDefault()},this.#m=()=>{this.solutionExpanded=!this.solutionExpanded},this.#h=()=>{switch(this.severity){case`error`:return sp;case`warning`:return op;default:return cp}},this.#g=()=>{switch(this.severity){case`error`:return s(`Error:`);case`warning`:return s(`Warning:`);default:return s(`Tip:`)}}}static{this.styles=[E(rm),n1,L,E(m),E(nh),E(rh),E(`.nl-code{background-color:var(--nl-code-background-color);box-sizing:border-box;color:var(--nl-code-color);font-family:var(--nl-code-font-family,monospace),monospace;-webkit-hyphens:none;hyphens:none;white-space:pre-wrap}`),L]}#e;#t;#n;#r;#i;focus(){this.#e.value?.focus()}#a;#o;#s;#c;#l;#u;#d;#f(){return Array.from(this.#r.value?.querySelectorAll(`button`)??[])}#p;#m;#h;#g;#_(){let e=this.solutions??[];return e.length<=1?cd(e[0]??``):j`<ul class="ams-unordered-list" role="list">
      ${e.map(e=>j`<li class="ams-unordered-list__item">${cd(e)}</li>`)}
    </ul>`}#v(){return j`<slot name="solution-html">${this.explanation===void 0?this.#_():cd(this.explanation)}</slot>`}#y(){return this.href?j`
      <div class="clippy-validation-item__links">
        <a
          class="nl-link clippy-validation-item__extensive-explanation"
          href="${this.href}"
          target="_blank"
          rel="noreferrer"
          aria-describedby=${r1}
        >
          ${s(`Extensive explanation`)}
          <span class="sr-only">${s(`(opens in a new tab)`)}</span>
          <clippy-icon>${B(ih)}</clippy-icon>
        </a>
      </div>
    `:N}#b(){return this.explanation===void 0?N:j`
      <div class="clippy-validation-item__solution">
        <button
          type="button"
          class="nl-button nl-button--subtle clippy-validation-item__solution-toggle"
          aria-expanded=${String(this.solutionExpanded)}
          aria-controls=${i1}
          aria-describedby=${r1}
          @click=${this.#m}
        >
          <clippy-icon class="nl-button__icon-start">${B(am)}</clippy-icon>
          <span class="nl-button__label">${s(`Solution`)}</span>
        </button>
        <div id=${i1} ?hidden=${!this.solutionExpanded}>${this.#_()}</div>
      </div>
    `}#x(e){return j`<ul
      slot="menu"
      popover
      aria-label=${s(`More corrections`)}
      @keydown=${this.#p}
      @toggle=${this.#u}
      ${__(this.#r)}
    >
      ${e.map(e=>j`<li>
            <button
              type="button"
              class="nl-button nl-button--subtle clippy-validation-item__corrections-menu-item"
              @click=${()=>this.#s(e)}
            >
              ${e.label??s(`Correct`)}
            </button>
          </li>`)}
    </ul>`}#S(e,t){return j`<clippy-button
      slot=${t??N}
      purpose="primary"
      @click=${()=>this.#s(e)}
      ${__(this.#a)}
    >
      ${e.label??s(`Correct`)}
    </clippy-button>`}#C(){let e=tt(this.corrections),t=nt(this.corrections);return e?t.length===0?this.#S(e):j`<clippy-split-button>
      ${this.#S(e,`start`)}
      <clippy-button
        slot="end"
        purpose="primary"
        icon-only
        .expanded=${this.correctionsMenuOpen}
        @pointerdown=${this.#c}
        @click=${this.#l}
        ${__(this.#n)}
      >
        <clippy-icon slot="iconStart">${B(am)}</clippy-icon>
        ${s(`More corrections`)}
      </clippy-button>
      ${this.#x(t)}
    </clippy-split-button>`:N}#w(){return this.mode===ud.READONLY?N:j`
      <div class="clippy-validation-item-actions">
        ${this.#C()}
        <clippy-button purpose="secondary" @click=${this.#o} ${__(this.#a)}>
          ${s(`Focus`)}
        </clippy-button>
      </div>
    `}render(){return j`
      <div
        ${__(this.#e)}
        class="clippy-validation-item clippy-validation-item--${this.severity}"
        tabindex="-1"
      >
        <div class="clippy-validation-item__title">
          <span
            class="clippy-validation-item-severity clippy-validation-item-severity--${this.severity}"
            aria-hidden="true"
          >
            ${B(this.#h())}
          </span>
          <h4 class="nl-heading nl-heading--level-4" id=${r1} ${__(this.#t)}>
            <span class="sr-only">${this.#g()} </span>${this.heading}
          </h4>
        </div>
        <div class="clippy-validation-item__message">
          ${this.#v()} ${this.#y()} ${this.#b()}
        </div>
        <div class="clippy-validation-item__footer">${this.#w()}</div>
      </div>
    `}};W([R({type:String})],$.prototype,`mode`,void 0),W([R({attribute:!1})],$.prototype,`range`,void 0),W([R({type:String})],$.prototype,`severity`,void 0),W([R({type:String})],$.prototype,`heading`,void 0),W([R({type:String})],$.prototype,`href`,void 0),W([R({type:String})],$.prototype,`explanation`,void 0),W([R({attribute:!1})],$.prototype,`solutions`,void 0),W([R({attribute:!1})],$.prototype,`corrections`,void 0),W([z()],$.prototype,`solutionExpanded`,void 0),W([z()],$.prototype,`correctionsMenuOpen`,void 0),W([R({attribute:!1})],$.prototype,`identifier`,void 0),$=W([d(),T(`clippy-validation-item`)],$);var a1=D`
  .clippy-validations-list {
    display: grid;
    gap: var(--basis-space-inline-xl);
    list-style: none;
    margin-block: 0;
    padding-block: 0;
    padding-inline: 0;
  }
`,o1=class extends I{constructor(...e){super(...e),this.severity=null,this.focusedValidationGroup=null,this.#e=e=>{let{range:t}=e.detail,n=[...this.shadowRoot?.querySelectorAll(`clippy-validation-item`)??[]].find(e=>e.range===t);n instanceof HTMLElement&&(n.scrollIntoView({behavior:`smooth`,block:`center`}),n.focus())}}static{this.styles=[a1,E(m)]}connectedCallback(){super.connectedCallback(),globalThis.addEventListener(V.FOCUS_VALIDATION_ITEM_IN_LIST,this.#e)}disconnectedCallback(){super.disconnectedCallback(),globalThis.removeEventListener(V.FOCUS_VALIDATION_ITEM_IN_LIST,this.#e)}#e;render(){let e=[...this.violationsMap?.entries()??[]].filter(([e,{severity:t}])=>this.focusedValidationGroup?this.focusedValidationGroup.some(t=>ap(t,e)):!this.severity||t===this.severity);return e.length===0?j`<p class="nl-paragraph">${s(r`No validation issues found`)}</p>`:j`
      <ul class="clippy-validations-list" role="list">
        ${ah(e,([,{corrections:e,messages:t,range:n,severity:r}])=>{let{explanation:i,href:a,solutions:o,title:s}=t;return j`
            <li class="clippy-validations-list__item">
              <clippy-validation-item
                .identifier=${this.identifier}
                .range=${n}
                .severity=${r}
                .heading=${s}
                .explanation=${i}
                .solutions=${o}
                .href=${a}
                .corrections=${e}
              ></clippy-validation-item>
            </li>
          `})}
      </ul>
    `}};W([R({attribute:!1})],o1.prototype,`violationsMap`,void 0),W([R({attribute:!1})],o1.prototype,`identifier`,void 0),W([R({type:String})],o1.prototype,`severity`,void 0),W([R({attribute:!1})],o1.prototype,`focusedValidationGroup`,void 0),o1=W([d(),T(`clippy-validations-list`)],o1);var s1=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-list"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M9 6l11 0" />
  <path d="M9 12l11 0" />
  <path d="M9 18l11 0" />
  <path d="M5 6l0 .01" />
  <path d="M5 12l0 .01" />
  <path d="M5 18l0 .01" />
</svg>`,c1=D`
  .clippy-validation-filters {
    display: flex;
    flex-wrap: wrap;
    gap: var(--basis-space-inline-md);
  }

  .clippy-validation-filters__filter {
    display: inline-flex;
    --nl-button-secondary-pressed-border-color: var(--basis-color-action-1-border-default);
    --nl-button-secondary-pressed-hover-border-color: var(--basis-color-action-1-border-hover);
    --nl-button-secondary-pressed-active-border-color: var(--basis-color-action-1-border-active);
  }

  .clippy-validation-filters__filter--error {
    --nl-button-secondary-color: var(--basis-color-negative-color-default);
    --nl-button-secondary-border-color: var(--basis-color-negative-border-default);
    --nl-button-secondary-hover-color: var(--basis-color-negative-color-hover);
    --nl-button-secondary-hover-border-color: var(--basis-color-negative-border-hover);
    --nl-button-secondary-hover-background-color: var(--basis-color-negative-bg-hover);
    --nl-button-secondary-active-color: var(--basis-color-negative-color-active);
    --nl-button-secondary-active-border-color: var(--basis-color-negative-border-active);
    --nl-button-secondary-active-background-color: var(--basis-color-negative-bg-active);
    --nl-button-secondary-pressed-color: var(--basis-color-negative-inverse-color-default);
    --nl-button-secondary-pressed-background-color: var(--basis-color-negative-inverse-bg-default);
    --nl-button-secondary-pressed-hover-color: var(--basis-color-negative-inverse-color-hover);
    --nl-button-secondary-pressed-hover-background-color: var(--basis-color-negative-inverse-bg-hover);
    --nl-button-secondary-pressed-active-color: var(--basis-color-negative-inverse-color-active);
    --nl-button-secondary-pressed-active-background-color: var(--basis-color-negative-inverse-bg-active);
    --nl-button-secondary-pressed-border-color: var(--basis-color-negative-border-default);
    --nl-button-secondary-pressed-hover-border-color: var(--basis-color-negative-border-hover);
    --nl-button-secondary-pressed-active-border-color: var(--basis-color-negative-border-active);
  }

  .clippy-validation-filters__filter--warning {
    --nl-button-secondary-color: var(--basis-color-warning-color-default);
    --nl-button-secondary-border-color: var(--basis-color-warning-border-default);
    --nl-button-secondary-hover-color: var(--basis-color-warning-color-hover);
    --nl-button-secondary-hover-border-color: var(--basis-color-warning-border-hover);
    --nl-button-secondary-hover-background-color: var(--basis-color-warning-bg-hover);
    --nl-button-secondary-active-color: var(--basis-color-warning-color-active);
    --nl-button-secondary-active-border-color: var(--basis-color-warning-border-active);
    --nl-button-secondary-active-background-color: var(--basis-color-warning-bg-active);
    --nl-button-secondary-pressed-color: var(--basis-color-warning-inverse-color-default);
    --nl-button-secondary-pressed-background-color: var(--basis-color-warning-inverse-bg-default);
    --nl-button-secondary-pressed-hover-color: var(--basis-color-warning-inverse-color-hover);
    --nl-button-secondary-pressed-hover-background-color: var(--basis-color-warning-inverse-bg-hover);
    --nl-button-secondary-pressed-active-color: var(--basis-color-warning-inverse-color-active);
    --nl-button-secondary-pressed-active-background-color: var(--basis-color-warning-inverse-bg-active);
    --nl-button-secondary-pressed-border-color: var(--basis-color-warning-border-default);
    --nl-button-secondary-pressed-hover-border-color: var(--basis-color-warning-border-hover);
    --nl-button-secondary-pressed-active-border-color: var(--basis-color-warning-border-active);
  }

  .clippy-validation-filters__filter--info {
    --nl-button-secondary-color: var(--basis-color-info-color-default);
    --nl-button-secondary-border-color: var(--basis-color-info-border-default);
    --nl-button-secondary-hover-color: var(--basis-color-info-color-hover);
    --nl-button-secondary-hover-border-color: var(--basis-color-info-border-hover);
    --nl-button-secondary-hover-background-color: var(--basis-color-info-bg-hover);
    --nl-button-secondary-active-color: var(--basis-color-info-color-active);
    --nl-button-secondary-active-border-color: var(--basis-color-info-border-active);
    --nl-button-secondary-active-background-color: var(--basis-color-info-bg-active);
    --nl-button-secondary-pressed-color: var(--basis-color-info-inverse-color-default);
    --nl-button-secondary-pressed-background-color: var(--basis-color-info-inverse-bg-default);
    --nl-button-secondary-pressed-hover-color: var(--basis-color-info-inverse-color-hover);
    --nl-button-secondary-pressed-hover-background-color: var(--basis-color-info-inverse-bg-hover);
    --nl-button-secondary-pressed-active-color: var(--basis-color-info-inverse-color-active);
    --nl-button-secondary-pressed-active-background-color: var(--basis-color-info-inverse-bg-active);
    --nl-button-secondary-pressed-border-color: var(--basis-color-info-border-default);
    --nl-button-secondary-pressed-hover-border-color: var(--basis-color-info-border-hover);
    --nl-button-secondary-pressed-active-border-color: var(--basis-color-info-border-active);
  }

  .nl-number-badge {
    --nl-number-badge-background-color: var(--basis-color-default-bg-default);
    --nl-number-badge-color: var(--basis-color-default-color-default);
    --nl-number-badge-padding-block: var(--basis-space-none);
    --nl-number-badge-padding-inline: var(--basis-space-inline-sm);
  }
`,l1=class extends I{constructor(...e){super(...e),this.activeFilter=`all`}static{this.styles=[c1,E(et)]}get#e(){return[{key:`all`,label:s(`All`)},{key:g.ERROR,label:s(`Errors`)},{key:g.WARNING,label:s(`Warnings`)},{key:g.INFO,label:s(`Tips`)}]}#t(e){return this.violationsMap?Array.from(this.violationsMap.values()).filter(t=>t.severity===e).length:0}#n(){return this.violationsMap?.size??0}#r(e){return e===`all`?this.#n():this.#t(e)}#i(e){switch(e){case g.ERROR:return sp;case g.WARNING:return op;case g.INFO:return cp;default:return s1}}#a(e){this.activeFilter=e,this.dispatchEvent(new CustomEvent(V.FILTER_CHANGE,{bubbles:!0,composed:!0,detail:{identifier:this.identifier,severity:e===`all`?null:e}}))}render(){return j`
      <div class="clippy-validation-filters" role="group" aria-label=${s(`Filter validations by severity`)}>
        ${ah(this.#e,({key:e,label:t})=>{let n=this.#r(e);return j`
            <clippy-button
              class="clippy-validation-filters__filter clippy-validation-filters__filter--${e}"
              purpose="secondary"
              size="small"
              toggle
              ?pressed=${this.activeFilter===e}
              ?disabled=${n===0}
              @click=${()=>n>0&&this.#a(e)}
            >
              <span slot="iconStart">${B(this.#i(e))}</span>
              ${t}
              <span class="nl-number-badge" slot="iconEnd">${n}</span>
            </clippy-button>
          `})}
      </div>
    `}};W([R({attribute:!1})],l1.prototype,`violationsMap`,void 0),W([R({attribute:!1})],l1.prototype,`identifier`,void 0),W([z()],l1.prototype,`activeFilter`,void 0),l1=W([d(),T(`clippy-validation-filters`)],l1);var u1=D`
  :host([hidden]) {
    display: none;
  }

  .clippy-validations-view__filters {
    padding-block-end: var(--basis-space-block-lg);
  }
`,d1=new Map,f1=class extends I{constructor(...e){super(...e),this.selectedSeverity=null,this.focusedValidationGroup=null,this.#t=()=>{this.focusedValidationGroup=null},this.#n=async e=>{let{identifier:t,range:n}=e.detail||{};if(!n||t!==this.identifier)return;await this.updateComplete;let r=[...(this.shadowRoot?.querySelector(`clippy-validations-list`))?.shadowRoot?.querySelectorAll(`clippy-validation-item`)??[]].find(e=>e.range===n);r instanceof HTMLElement&&(r.scrollIntoView({behavior:`smooth`,block:`center`}),r.focus())},this.#r=e=>{let{identifier:t,severity:n}=e.detail;t===this.identifier&&(this.selectedSeverity=n||null)}}static{this.styles=[u1,E(et),E(m)]}get label(){return s(`Errors, warnings or tips`)}get#e(){return this.violationsMap??d1}willUpdate(e){e.has(`focusedValidationGroup`)&&this.focusedValidationGroup&&(this.selectedSeverity=null)}connectedCallback(){super.connectedCallback(),H(this),globalThis.addEventListener(V.FILTER_CHANGE,this.#r),globalThis.addEventListener(V.FOCUS_VALIDATION_ITEM_IN_DRAWER,this.#n)}disconnectedCallback(){globalThis.removeEventListener(V.FILTER_CHANGE,this.#r),globalThis.removeEventListener(V.FOCUS_VALIDATION_ITEM_IN_DRAWER,this.#n),super.disconnectedCallback()}#t;#n;#r;get#i(){return this.focusedValidationGroup!==null}get#a(){return this.#i?null:this.selectedSeverity}#o(){return this.#i?j`<clippy-button
      class="clippy-validations-view__show-all"
      purpose="secondary"
      size="small"
      @click=${this.#t}
    >
      ${s(`Show all validations`)}
    </clippy-button>`:N}render(){let e=this.#e;return j`
      <div class="clippy-validations-view__filters">
        <clippy-validation-filters
          .identifier=${this.identifier}
          .violationsMap=${e}
          ?hidden=${this.#i}
        ></clippy-validation-filters>
        ${this.#o()}
      </div>
      <div role="region" aria-label=${s(`Validations`)}>
        <clippy-validations-list
          .identifier=${this.identifier}
          .violationsMap=${e}
          .severity=${this.#a}
          .focusedValidationGroup=${this.focusedValidationGroup}
        ></clippy-validations-list>
      </div>
    `}};W([z()],f1.prototype,`selectedSeverity`,void 0),W([R({attribute:!1})],f1.prototype,`focusedValidationGroup`,void 0),W([R({attribute:!1})],f1.prototype,`violationsMap`,void 0),W([R({attribute:!1})],f1.prototype,`identifier`,void 0),f1=W([d(),T(`clippy-validations-view`)],f1);var p1=`(prefers-color-scheme: dark)`,m1=[`ma-theme`,`clippy-theme`,`utrecht-theme`],h1=`ma-theme--color-scheme-dark`,g1=()=>document.querySelector(`.ma-theme`)??document.documentElement,_1=()=>typeof window<`u`&&typeof window.matchMedia==`function`?window.matchMedia(p1):null,e0=()=>_1()?.matches??!1,t0=(e,t=g1())=>{t.classList.toggle(h1,e)},n0=(e,t,n)=>{let r=new MutationObserver(n);return r.observe(e,{attributeFilter:t}),()=>r.disconnect()},r0=e=>{let t=_1();return t?(t.addEventListener(`change`,e),()=>t.removeEventListener(`change`,e)):()=>{}},i0=e=>e.parentElement?.closest(`.ma-theme`)??null,a0={resolve:e=>{let t=i0(e);return t?t.classList.contains(`ma-theme--color-scheme-dark`)?`dark`:`light`:e0()?`dark`:`light`},subscribe:(e,t)=>{let n=i0(e);return n?n0(n,[`class`],t):r0(t)}},o0=(e,t,n=a0)=>{let r=n.resolve(e);return t(r),n.subscribe(e,()=>{let i=n.resolve(e);i!==r&&(r=i,t(i))})};function s0(e,t=200){let n;return(...r)=>{n&&clearTimeout(n),n=setTimeout(()=>e(...r),t)}}var c0=e=>{let t=e;for(;t.parentElement?.isContentEditable;)t=t.parentElement;return t},l0=e=>{e.isContentEditable?(c0(e).focus({preventScroll:!0}),e.ownerDocument.defaultView?.getSelection()?.collapse(e,0)):(e.focus({preventScroll:!0}),e.ownerDocument.activeElement!==e&&(e.setAttribute(`tabindex`,`-1`),e.addEventListener(`blur`,()=>e.removeAttribute(`tabindex`),{once:!0}),e.focus({preventScroll:!0}))),e.scrollIntoView({behavior:`smooth`,block:`center`})},u0=e=>new Promise(t=>{if(e instanceof HTMLImageElement){if(e.complete){t();return}e.addEventListener(`load`,()=>t(),{once:!0}),e.addEventListener(`error`,()=>t(),{once:!0})}else if(e instanceof HTMLMediaElement){if(e.readyState>=HTMLMediaElement.HAVE_METADATA){t();return}e.addEventListener(`loadedmetadata`,()=>t(),{once:!0}),e.addEventListener(`error`,()=>t(),{once:!0})}else t()}),d0=e=>{if(!e)return;let t=e.startContainer,n=t instanceof HTMLElement?t:t.parentElement;(n?.closest(`[contenteditable]`)??n?.closest(`[tabindex]`)??n)?.focus();let r=globalThis.getSelection();r&&(r.removeAllRanges(),r.addRange(e))},f0={[mo.IMAGE_MUST_HAVE_ALT_TEXT]:(e,t)=>({execute:()=>{d0(t);let{alt:n,src:r}=e;globalThis.dispatchEvent(new CustomEvent(V.OPEN_IMAGE_DIALOG,{detail:{files:[{alt:n,type:`image/*`,url:r}],replace:!0}}))},label:s(`Add alt text`)})},p0=({element:e,rule:t},n)=>f0[t]?.(e,n),m0=e=>{let t=function(e){try{let t=document.createRange();return t.selectNode(e),t}catch{}}(e.element),n=up(e.element),r=nt(e.corrections),{execute:i,...a}={...tt(e.corrections),...p0(e,t)},o=i===void 0?r:[{...a,execute:i},...r];return{...e,display:n,...o.length===0?{}:{corrections:o},...t===void 0?{}:{range:t}}},h0=(e,t,n)=>{let r=new Map;try{let n=new ms({locale:tf(),validations:t??Object.values(ho)});for(let t of n.validate([e])){let e=m0(t);e.range&&r.set(e.range,e)}}catch(e){console.error(`Validation error:`,e)}n(r)},g0=2e3,_0=`[data-clippy-ignore]`,ev=new Set,tv=async e=>{let t;await Promise.race([Promise.all([...e.querySelectorAll(`img, video, audio`)].map(e=>u0(e))),new Promise(e=>{t=setTimeout(()=>{console.warn(`Media did not settle within ${g0}ms, validating anyway`),e()},g0)})]),clearTimeout(t)},nv=class{#e;#t;#n;#r;#i;#a;#o;#s;#c;#l;#u;#d;#f;#p;constructor({adaptViolations:e=e=>e,colorSchemeElement:t,createDrawer:n=!0,focusContent:r=l0,identifier:i,ignores:a,target:o,validations:s}){if(this.drawer=null,this.#e=null,this.#t=null,this.#l={},this.#d=0,this.#f=!1,this.scheduleValidation=s0(()=>this.validate().catch(console.error),500),this.#h=e=>{let{identifier:t,mode:n}=e.detail;t===this.#a&&(sg(n)?(this.#t&&(this.#t.view=n),this.#m(this.#t)):(this.#e&&(this.#e.focusedValidationGroup=null),this.#m(this.#e)))},this.#g=e=>{let{identifier:t,ranges:n}=e.detail;t===this.#a&&this.#e&&(this.#e.focusedValidationGroup=n,this.#m(this.#e))},this.#_=e=>{let t=this.#e;e.detail.identifier===this.#a&&t&&(!this.drawer?.open||t.hidden)&&(t.focusedValidationGroup=null,this.#m(t))},this.#v=e=>{e.detail.identifier===this.#a&&this.drawer&&(this.drawer.open=!1)},this.#y=e=>{let t=e.newState===`open`;globalThis.dispatchEvent(new CustomEvent(V.VALIDATIONS_DRAWER_TOGGLE,{detail:{identifier:this.#a,open:t}}));let{trigger:n}=this.#l;if(t){this.validate().catch(console.error),this.drawer?.focus();return}let r=document.activeElement;(!r||r===document.body||this.drawer?.contains(r))&&n?.focus()},this.#b=e=>{let{identifier:t,range:n}=e.detail;if(t!==this.#a)return;let r=this.#u?.get(n)?.element??n.commonAncestorContainer,i=r instanceof HTMLElement?r:r.parentElement;i&&(this.#x(e),this.#i(i))},this.#S=e=>{e.detail?.identifier===this.#a&&this.scheduleValidation()},ev.has(i))throw Error(`[clippy-hub] Duplicate identifier "${i}". Each Clippy hub on a page needs a unique identifier.`);if(ev.add(i),this.#r=e,this.#i=r,this.#a=i,this.#o=a?`${_0}, ${a}`:_0,this.#s=o,this.#c=s,this.#p=rf().catch(console.error),globalThis.addEventListener(V.FOCUS_NODE,this.#b),globalThis.addEventListener(V.CORRECT_VALIDATION_ISSUE,this.#S),!n)return;globalThis.addEventListener(V.OPEN_DOCUMENT_OVERVIEW,this.#h),globalThis.addEventListener(V.OPEN_VALIDATION_GROUP,this.#g),globalThis.addEventListener(V.FOCUS_VALIDATION_ITEM_IN_DRAWER,this.#_),globalThis.addEventListener(V.CLOSE_VALIDATIONS_DRAWER,this.#v);let c=document.createElement(`clippy-sidebar`);this.drawer=c,this.#e=document.createElement(`clippy-validations-view`),this.#t=document.createElement(`clippy-content-views`),this.#t.htmlDocument=o,this.#t.ignores=this.#o;for(let e of[this.#e,this.#t])e.identifier=i,e.hidden=!0;c.classList.add(...m1),this.#n=o0(t??o,e=>t0(e===`dark`,c)),c.addEventListener(`toggle`,this.#y),c.append(this.#e,this.#t),document.body.append(c)}set validations(e){this.#c=e}connect(e){Object.assign(this.#l,e);for(let t of Object.values(e))t&&(t.identifier=this.#a);this.#C()}destroy(){this.#f||(this.#f=!0,ev.delete(this.#a),globalThis.removeEventListener(V.FOCUS_NODE,this.#b),globalThis.removeEventListener(V.CORRECT_VALIDATION_ISSUE,this.#S),globalThis.removeEventListener(V.OPEN_DOCUMENT_OVERVIEW,this.#h),globalThis.removeEventListener(V.OPEN_VALIDATION_GROUP,this.#g),globalThis.removeEventListener(V.FOCUS_VALIDATION_ITEM_IN_DRAWER,this.#_),globalThis.removeEventListener(V.CLOSE_VALIDATIONS_DRAWER,this.#v),this.#n?.(),this.drawer?.remove())}async validate(){let e=++this.#d;await Promise.all([tv(this.#s),this.#p]),this.#f||e!==this.#d||(h0(this.#s,this.#c,e=>{let t=new Map([...e].filter(([,{element:e}])=>!lh(e,this.#o)));this.#u=this.#r(t)}),this.#C())}#m(e){let{drawer:t}=this;if(t&&e){for(let t of[this.#e,this.#t])t&&(t.hidden=t!==e);t.label=e.label,t.open?t.updateComplete.then(()=>t.focus()).catch(console.error):t.open=!0}}#h;#g;#_;#v;#y;#b;#x(e){let{drawer:t}=this;t?.mode===`modal`&&e.composedPath().includes(t)&&(t.open=!1)}#S;#C(){let e=this.#u;if(!e)return;let{gutter:t,list:n,trigger:r}=this.#l;t&&(t.violationsMap=e),n&&(n.violationsMap=e),r&&(r.violationsMap=e),this.#e&&(this.#e.violationsMap=e),this.#t&&(this.#t.violationsMap=e)}},rv=`clippy-page-review`,iv=`main, [role=main]`,av=e=>(e?document.querySelector(e):null)??document.querySelector(iv)??document.body,ov=e=>{for(let t of e.values())delete t.corrections;return e},sv=class e extends nv{#e=document.createElement(`clippy-accessibility-notifications`);#t=document.createElement(`clippy-validations-gutter`);#n;static mount(t={}){return new e(t)}constructor({floatingPosition:e=_m,gutter:t=`always`,mount:n,reviewIgnores:r,reviewRoot:i}){let a=av(i);super({adaptViolations:ov,identifier:rv,ignores:r||void 0,target:a}),this.#n=a,n?n.append(this.#e):(this.#e.floating=!0,eh(e)&&(this.#e.floatingPosition=e),this.#e.classList.add(...m1),document.body.append(this.#e)),this.#t.classList.add(...m1),this.#t.mode=ud.DRAWER,this.#t.overlay=!0,this.#t.contentElement=this.#n,this.connect({gutter:this.#t,trigger:this.#e}),t===`always`?this.#n.append(this.#t):globalThis.addEventListener(V.VALIDATIONS_DRAWER_TOGGLE,this.#r),(globalThis.requestIdleCallback??setTimeout)(()=>this.validate().catch(console.error))}#r=e=>{let{identifier:t,open:n}=e.detail;t===rv&&(n?this.#n.append(this.#t):this.#t.remove())};destroy(){super.destroy(),globalThis.removeEventListener(V.VALIDATIONS_DRAWER_TOGGLE,this.#r),this.#t.remove(),this.#e.remove()}},cv=document.querySelector(`.ma-page-header__end`);cv&&sv.mount({mount:cv});