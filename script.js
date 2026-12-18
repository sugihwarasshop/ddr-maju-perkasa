
// Isi nomor WhatsApp resmi tanpa tanda +, spasi, atau tanda hubung. Contoh: 62812XXXXXXXX
const WHATSAPP_NUMBER = "6289619536540";
const WHATSAPP_MESSAGE = "Halo PT. DDR Maju Perkasa, saya ingin konsultasi produk custom.";
document.addEventListener("DOMContentLoaded",()=>{
 const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
 const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
 if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰"});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰"}))}
 document.querySelectorAll(".filter-btn").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter-btn").forEach(b=>b.classList.remove("active"));btn.classList.add("active");const f=btn.dataset.filter;document.querySelectorAll(".product-detail").forEach(card=>card.hidden=f!=="all"&&card.dataset.category!==f)}));
 document.querySelectorAll(".contact-wa").forEach(link=>{if(WHATSAPP_NUMBER.trim()){link.href=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;const display=document.getElementById("wa-display");if(display)display.textContent="+"+WHATSAPP_NUMBER}else link.addEventListener("click",e=>{e.preventDefault();alert("Silakan isi WHATSAPP_NUMBER pada file script.js terlebih dahulu.")})});
 const items=document.querySelectorAll(".reveal");if("IntersectionObserver"in window){const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");io.unobserve(entry.target)}}),{threshold:.1});items.forEach(el=>io.observe(el))}else items.forEach(el=>el.classList.add("visible"));
});
