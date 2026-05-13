const save = document.querySelectorAll(".first-li");
const icon = document.querySelector(".icon");
const textGlow = document.querySelectorAll(".text");
const Diffproject = document.querySelector(".li1-child");
let count = 0;
const form = document.querySelector(".form");

Diffproject.addEventListener('click', (e) => {
  e.preventDefault();

  document.querySelector(Diffproject.getAttribute("href")).scrollIntoView({behavior : "smooth"});
});

save.forEach((s) => {
      s.addEventListener('click', () => {
        s.classList.add("add-li");
        setTimeout(() => {
          s.classList.remove("add-li");
          }, 500);
  });
});

icon.addEventListener('click', (e) => {
  let list = document.querySelectorAll(".icon-class");
  let ul = document.querySelector(".ul-second");
  list.forEach((i) => {
    i.classList.add("icon-border");
    setTimeout(() => {
      i.classList.remove("icon-border");
      }, 200);
  });
  ul.classList.toggle("extra");
  e.stopPropagation();
});

document.addEventListener('click', (e) => {
  let ul = document.querySelector(".ul-second");
  let Diffproject = document.querySelector(".li1-child");
  let save = document.querySelectorAll(".first-li");
  let menu1 = ul.contains(e.target);
  let menu2 = Diffproject.contains(e.target);
  let menu3 = save.contains(e.target);
  if (!menu1 || !menu2 || !menu3) {
    ul.classList.toggle("extra");
  };
});

textGlow.forEach((t) => {
  t.addEventListener('mouseenter', () => {
       t.classList.add("textItems");
  });
  t.addEventListener('mouseleave', () => {
       t.classList.remove("textItems");
  });
});

const project = [{title: "WEB", category: "web"}, {title: "WEB", category: "web"}, {title: "GAME", category: "game"}, {title: "WEB", category: "web"}, {title: "GAME", category: "game"}];
const container = document.getElementById("project-list");
const specific = document.getElementById("specific-para");
const buttons = document.querySelectorAll(".li-new[data-filter]");
let currentFilter = "all";

function render(list) {
  container.innerHTML = "";

  list.forEach((p) => {
    const div = document.createElement("div");
    div.innerHTML = `<div class="project-class"><div class="project-image-div"><img src=''></div><div class="project-text-div"><div class="project-text-heading">${p.title}</div><div class="project-text-para"></div></div></div>`;
    container.appendChild(div);
  });
}

render(project);

buttons.forEach(btn => {
  btn.addEventListener('click', ( )=> {
    setTimeout(() => {
      container.classList.remove("project-list-class");
      container.classList.add("spinner-parent");
      container.innerHTML = "<div class='spinner'></div>";
    }, 10);
    setTimeout(() => {
      container.classList.add("project-list-class");
      container.classList.remove("spinner-parent");
      currentFilter = btn.dataset.filter;
      apply();
    }, 1500);
  })  
})


function apply() {
  const filtered = project.filter(p => {
    const matchesCategory =
        currentFilter === "all" || p.category === currentFilter;

    return matchesCategory;    
  });

  render(filtered);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const input = document.getElementById("input");
  const storage = input.value;

  if (storage === ""){
    alert("Don't leave it empty");
    return;
  }

  alert("form submitted!");
});