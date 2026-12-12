(function(){
const navItems=[["Главная","/"],["О враче","/about/"],["Услуги","/services/"],["Этапы лечения","/cases/"],["Отзывы","/reviews/"],["Контакты","/contacts/"]];
const currentPath=location.pathname.replace(/index\.html$/,"").replace(/\/+$/,"")||"/";
const nav=document.querySelector(".nav");
if(nav){navItems.forEach(([label,url])=>{const a=document.createElement("a");a.href=url;a.textContent=label;if(currentPath===url.replace(/\/+$/,"")||currentPath==="/"&&url==="/"||url==="/services/"&&currentPath.startsWith("/services/"))a.setAttribute("aria-current","page");nav.append(a)})}
const toggle=document.querySelector(".menu-toggle");
if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("is-open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Закрыть меню":"Открыть меню")});nav.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("is-open");toggle.setAttribute("aria-expanded","false")}})}
document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
document.querySelectorAll("[data-lead-form]").forEach(form=>form.addEventListener("submit",event=>{event.preventDefault()}));
})();
