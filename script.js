// JS лише там, де HTML/CSS не вистачає: лічильники, відправка форми, аналітика
(function(){
// Лічильники: рахують від 0 до значення, коли блок з’являється на екрані
var els=[].slice.call(document.querySelectorAll("[data-n]"));
if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion:reduce)").matches){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);
var el=e.target,t=parseFloat(el.dataset.n),d=t%1?1:0,s=null;
function f(ts){s=s||ts;var p=Math.min((ts-s)/900,1);el.textContent=(t*p).toFixed(d);if(p<1)requestAnimationFrame(f)}
requestAnimationFrame(f)})},{threshold:.4});
els.forEach(function(el){el.textContent="0";io.observe(el)})}
// ВІДПРАВКА ЗАЯВОК. Зараз вимкнена: дані нікуди не надсилаються.
// Щоб увімкнути, впишіть адресу (CRM, вебхук, сервіс форм) у SEND_TO, наприклад "https://example.com/webhook"
var SEND_TO="";
function sendLead(data){
  if(!SEND_TO)return; // адреси немає: нічого не відправляємо
  fetch(SEND_TO,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
}
// Форма: перевірку полів робить браузер (HTML), скрипт лише показує повідомлення й викликає sendLead
var form=document.getElementById("lead"),ok=document.getElementById("ok");
form.addEventListener("submit",function(e){e.preventDefault();var v=form.elements;
var data={name:v.name.value.trim(),phone:v.phone.value.replace(/[\s()-]/g,""),email:v.email.value.trim(),company:v.company.value.trim(),goal:v.goal.value};
sendLead(data);
window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:"generate_lead",form_id:"lead",goal:data.goal});
form.reset();ok.style.display="block"});
// Події кліків по CTA
document.addEventListener("click",function(e){var t=e.target.closest("[data-track]");if(t){window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:"cta_click",cta:t.dataset.track})}});
})();
