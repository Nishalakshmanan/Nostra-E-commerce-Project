//For popup
var popup=document.querySelector(".popup");
var popup__close=document.querySelector(".popup__close");
popup__close.addEventListener("click",()=>{
  popup.style.display="none";
})
//For slidebar
var sidebar=document.querySelector(".sidebar");
var sidebar__cross=document.querySelector(".sidebar__cross");
var menu=document.querySelector(".menu");
var menu=document.querySelector(".menu");
menu.addEventListener("click",()=>{
  sidebar.style.left="0";
})
sidebar__cross.addEventListener("click",()=>{
  sidebar.style.left="-50%";
})
//For Image Slider
var sliderContainer=document.querySelector(".slider");
var sliderImages = document.querySelectorAll(".slider img");
var index = 0;
var sliderCount = sliderImages.length;
var width = sliderImages[0].clientWidth;
function slideShow() {
  if (index < 0) {
    index = sliderCount - 1;
  }
  if (index >= sliderCount) {
    index = 0;
  }
  sliderContainer.style.transform = `translateX(${-index*width}px)`;
  sliderContainer.style.transition="2s ease";
}
function nextSlide() {
  index++;
  slideShow(index);
}
function prevSlide() {
  index--;
  slideShow(index);
}
//For Brands section autorun
 const logos = document.querySelectorAll('.logos');
const quantity = logos.length;
logos.forEach((logo, index) => {
  logo.style.animationDelay = `${(8 / quantity) * index}s`;
});
//new arrivals section
const cards =document.querySelectorAll(".img-cards");
cards.forEach((cards,i)=>{ //element,index
  cards.style.backgroundImage=`url(./images/new-arrival-${i+1}.jpg)`;
})
