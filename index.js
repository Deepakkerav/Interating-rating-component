// import show from "./process.js";
const li  = document.querySelectorAll('li');
// let num = "hellow";
li.forEach(Element =>{
  Element.addEventListener('click',()=>{
    num = Element.innerHTML;
    localStorage.setItem('number',num);
  })
})


