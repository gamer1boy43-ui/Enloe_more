const pages = ["home","lunch","social","profile"];
function showPage(name){
  if(!pages.includes(name)) return;
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
  document.getElementById(name+"Page").classList.add("active");
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("selected",b.dataset.page===name));
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
let installPrompt=null;
const installBtn=document.getElementById("installBtn");
const profileInstall=document.getElementById("profileInstall");
const toast=document.getElementById("toast");
function showToast(message){toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2600)}
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;installBtn.hidden=false});
async function installApp(){
  if(installPrompt){installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;installBtn.hidden=true;}
  else if(/iphone|ipad|ipod/i.test(navigator.userAgent)){showToast("Tap Share in Safari, then Add to Home Screen.");}
  else {showToast("Open your browser menu and choose Install app or Add to Home screen.");}
}
installBtn.addEventListener("click",installApp);
profileInstall.addEventListener("click",installApp);
if("serviceWorker" in navigator && (location.protocol==="https:" || location.hostname==="localhost")){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
