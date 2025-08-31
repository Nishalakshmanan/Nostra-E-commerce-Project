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
menu.addEventListener("click",()=>{
  sidebar.style.left="0";
})
sidebar__cross.addEventListener("click",()=>{
  sidebar.style.left="-50%";
})
// filter with checkbox
const checkboxs=document.querySelectorAll(".collection__left__categories input[type='checkbox']");
const products=document.querySelectorAll(".cards");
function filter(){
   var  selectedcategory=Array.from(checkboxs);//checking every checkbox
     selectedcategory=selectedcategory.filter((elements)=>{
       return elements.checked; //store those are checked
    })
    selectedcategory=selectedcategory.map((elements)=>{
       return elements.value.trim(); //store the value attributes of those that are checked
    })
    products.forEach((product)=>{
        var has_selected= selectedcategory.some((category_ele)=>{
           return product.classList.contains(category_ele);
        })
        if(selectedcategory.length===0||has_selected){
          product.style.display="flex";
        }
        else{
          product.style.display="none";
        }
    })
}
checkboxs.forEach((checkbox)=>{
  checkbox.addEventListener("change",filter);
})
//live filter with search
const searchbox=document.getElementById("searchBox");
const cards=document.querySelectorAll(".collection__right__items .cards");
const no_results=document.querySelector(".collection__right .no-results")
searchbox.addEventListener("input",()=>{
  //addEventListener will automatically create an event object with it
  var productname=searchbox.value.toLowerCase().trim();
  if(!productname){ //if user typed only spaces
      no_results.style.display="none";
      cards.forEach(card=>card.style.display="flex")
      return;
  }
  var match=false;
 
  cards.forEach((card)=>{
    var classlist=Array.from(card.classList).filter(cd=>cd!=="cards").join(" ");//converting nodelist into array then array into string
    if(classlist.includes(productname)){
      card.style.display="flex";
      match=true
    }
    else{
      card.style.display="none";
    }
  })
  if(!match){
    no_results.style.display="block";
  }
  else{
    no_results.style.display="none";
  }
})
// to show clear input icon when some input exits
const input_delete=document.querySelector(".clear");
searchbox.addEventListener("input",()=>{
    var length=searchbox.value.length;
    if(length){
        input_delete.style.display="block";
    }
   else{
      input_delete.style.display="none";
   }
})
// to hide clear input icon when it is clicked
input_delete.addEventListener("click",()=>{
  searchbox.value="";  //clear the input
  input_delete.style.display="none";//hide clear input icon
  //show every product
  cards.forEach((card)=>{
       card.style.display="flex";
       no_results.style.display="none";
  })

})
