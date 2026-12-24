/**
 * SC Studio's bridge (click a field in the form to find it on the page; edit in place in the
 * visual editor). Each Studio trusts only its own bridge, so load the one from the Studio framing
 * the page, on its branch: adobe-rnd/aem-apps where it is moving (PR #102), else AEMXSC/sc-studio
 * (main outside Studio's own hosts). Nothing outside a frame.
 */
export const LOAD_BRIDGE = `(function(){if(window.self===window.top)return;var o='';try{o=new URL(document.referrer).origin}catch(e){}
var a=/^https:\\/\\/([a-z0-9-]+)--aem-apps--adobe-rnd\\./.exec(o),x=/^https:\\/\\/([a-z0-9-]+)--sc-studio--aemxsc\\./.exec(o);
var s=document.createElement('script');s.defer=true;
s.src=a?'https://'+a[1]+'--aem-apps--adobe-rnd.aem.page/tools/apps/sc-studio/bridge.js'
:x&&x[1]!=='main'?'https://'+x[1]+'--sc-studio--aemxsc.aem.page/bridge.js':'https://main--sc-studio--aemxsc.aem.live/bridge.js';
document.head.appendChild(s);})();`;
