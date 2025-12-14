import { courses } from "../Data/data.js";

const list = document.getElementById("courseList");

courses.forEach(course => {
  list.innerHTML += `
    <div class="card" data-id="${course.id}">
      <img src="${course.image}" />
      <div class="card-content">
        <h3>${course.title}</h3>
        <p>${course.category}</p>
      </div>
    </div>
  `;
});

list.addEventListener("click", e => {
  const card = e.target.closest(".card");
  if (!card) return;

  const id = card.dataset.id;
  window.location.href = `../courses/index.html?id=${id}`;
});

const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");
const overlay = document.getElementById("authOverlay");
const closeBtn = document.getElementById("closeAuth");

const signInForm = document.getElementById("signInForm");
const signUpForm = document.getElementById("signUpForm");

const toSignUp = document.getElementById("toSignUp");
const toSignIn = document.getElementById("toSignIn");

loginBtn.onclick = () => {
  overlay.classList.add("show");
  showSignIn();
};

registerBtn.onclick = () => {
  overlay.classList.add("show");
  showSignUp();
};

closeBtn.onclick = () => {
  overlay.classList.remove("show");
};

overlay.addEventListener("click", e => {
  if (e.target === overlay) {
    overlay.classList.remove("show");
  }
});

function showSignIn(){
  signUpForm.classList.remove("active");
  signInForm.classList.add("active");
}

function showSignUp(){
  signInForm.classList.remove("active");
  signUpForm.classList.add("active");
}

toSignUp.onclick = showSignUp;
toSignIn.onclick = showSignIn;
