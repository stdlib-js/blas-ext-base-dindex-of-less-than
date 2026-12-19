"use strict";var t=function(e,r){return function(){try{return r||e((r={exports:{}}).exports,r),r.exports}catch(i){throw (r=0, i)}};};var u=t(function(g,d){
function O(e,r,i,a,y){var s,n;if(e<=0)return-1;for(s=y,n=0;n<e;n++){if(i[s]<r)return n;s+=a}return-1}d.exports=O
});var o=t(function(k,f){
var h=require('@stdlib/strided-base-stride2offset/dist'),L=u();function T(e,r,i,a){return L(e,r,i,a,h(e,a))}f.exports=T
});var c=t(function(w,x){
var j=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),q=o(),m=u();j(q,"ndarray",m);x.exports=q
});var l=require("path").join,R=require('@stdlib/utils-try-require/dist'),_=require('@stdlib/assert-is-error/dist'),E=c(),v,p=R(l(__dirname,"./native.js"));_(p)?v=E:v=p;module.exports=v;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
