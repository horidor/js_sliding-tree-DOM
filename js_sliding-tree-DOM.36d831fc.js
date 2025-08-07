"use strict";var ulCollections=document.querySelectorAll("ul:not(.tree)");ulCollections.forEach(function(e){var t=e.parentElement.firstChild,n=document.createElement("span");n.addEventListener("click",function(t){e.hidden=!e.hidden}),n.textContent=t.textContent.trim(),e.parentElement.replaceChild(n,t)});
//# sourceMappingURL=js_sliding-tree-DOM.36d831fc.js.map
