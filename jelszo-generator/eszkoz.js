(function(){var d=document,o=d.getElementById("pg-out"),info=d.getElementById("pg-info"),cp=d.getElementById("pg-copy");if(!o||!window.crypto||!crypto.getRandomValues)return;
var S={low:"abcdefghijklmnopqrstuvwxyz",up:"ABCDEFGHIJKLMNOPQRSTUVWXYZ",num:"0123456789",sym:"!#%&*+-=?@_.:"},AMB=/[0OIl1]/g;
function rnd(n){var a=new Uint32Array(1),lim=Math.floor(4294967296/n)*n,x;do{crypto.getRandomValues(a);x=a[0]}while(x>=lim);return x%n}
function gen(){var len=+d.getElementById("pg-len").value,sets=[],i,p=[];d.getElementById("pg-lenv").textContent=len;
["low","up","num","sym"].forEach(function(k){if(d.getElementById("pg-"+k).checked){var c=S[k];if(d.getElementById("pg-amb").checked)c=c.replace(AMB,"");sets.push(c)}});
if(!sets.length){o.textContent="Válasszon legalább egy karakterfajtát.";info.textContent="";return}
var all=sets.join("");for(i=0;i<sets.length&&i<len;i++)p.push(sets[i].charAt(rnd(sets[i].length)));while(p.length<len)p.push(all.charAt(rnd(all.length)));
for(i=p.length-1;i>0;i--){var j=rnd(i+1),t=p[i];p[i]=p[j];p[j]=t}
o.textContent=p.join("");var b=Math.round(len*Math.log(all.length)/Math.LN2);
info.textContent="Kb. "+b+" bit véletlen. "+(b>=80?"Nagyon erős.":b>=60?"Erős.":"Rövid: inkább növelje a hosszt.");cp.textContent="Másolás"}
["pg-len","pg-low","pg-up","pg-num","pg-sym","pg-amb"].forEach(function(id){var e=d.getElementById(id);e.addEventListener("input",gen);e.addEventListener("change",gen)});
d.getElementById("pg-new").addEventListener("click",gen);
cp.addEventListener("click",function(){var t=o.textContent;if(!navigator.clipboard){cp.textContent="Jelölje ki és másolja";return}navigator.clipboard.writeText(t).then(function(){cp.textContent="Kimásolva"},function(){cp.textContent="Jelölje ki és másolja"})});
gen()})();
