var e=document.querySelector("#thumbs"),t=document.querySelector(".gallery__large-img");e.addEventListener("click",function(){if(event.preventDefault(),"A"===event.target.tagName)t.setAttribute("src",event.target.getAttribute("href"));else{var e=event.target.closest(".list-item__link");t.setAttribute("src",e.getAttribute("href"))}});
//# sourceMappingURL=index.1038c025.js.map
