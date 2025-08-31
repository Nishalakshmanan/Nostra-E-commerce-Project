//For slidebar
var sidebar=document.querySelector(".sidebar");
var sidebar__cross=document.querySelector(".sidebar__cross");
var menu=document.querySelector(".menu");
menu.addEventListener("click",()=>{
  sidebar.style.left="0";
})
sidebar__cross.addEventListener("click",()=>{
  sidebar.style.left="-50%";
})