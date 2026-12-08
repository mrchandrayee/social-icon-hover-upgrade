// The icons are real external links. Keyboard focus receives the same visual
// treatment as pointer hover through the CSS :focus-visible selectors.
document.querySelectorAll(".social").forEach((link)=>{
  link.addEventListener("click",()=>{
    link.dataset.visited="true";
  });
});
