import {
  courses,
  course1,
  course2,
  course3,
  course4
} from "../Data/data.js";

const params = new URLSearchParams(window.location.search);
const courseId = Number(params.get("id")) || 1;

const course = courses.find(c => c.id === courseId);

if (!course) {
  document.body.innerHTML = "<h2>Course not found</h2>";
  throw new Error("Course not found");
}

document.getElementById("courseTitle").innerText = course.title;
document.getElementById("courseDesc").innerText = course.description;
document.getElementById("courseAuthor").innerText = "CodeAdventure Team";

const heroBg = document.getElementById("heroBg");
heroBg.style.backgroundImage = `url(${course.image})`;
heroBg.style.backgroundSize = "cover";
heroBg.style.backgroundPosition = "center";

const courseMap = {
  1: course1,
  2: course2,
  3: course3,
  4: course4,
};

const chapterData = courseMap[courseId] || [];

let activeModuleId = chapterData[0]?.id || null;

const allLessons = chapterData.flatMap(ch => ch.lessons);

const moduleList = document.getElementById("moduleList");
const moduleContent = document.getElementById("moduleContent");

function renderSidebar() {
  moduleList.innerHTML = "";

  chapterData.forEach(module => {
    const div = document.createElement("div");
    div.className =
      "curriculum-section" +
      (module.id === activeModuleId ? " active" : "");

    div.innerText = module.chaptername;
    div.onclick = () => {
      activeModuleId = module.id;
      render();
    };

    moduleList.appendChild(div);
  });
}

function renderContent() {
  moduleContent.innerHTML = "";
  const module = chapterData.find(m => m.id === activeModuleId);
  if (!module) return;

  const wrapper = document.createElement("div");
  wrapper.className = "curriculum-module show";

  wrapper.innerHTML = `
    <div class="module-header">
      <h3>${module.chaptername}</h3>
      <div class="module-meta">
        <span>${module.lessons.length} Lessons</span>
      </div>
    </div>
    <ul>
      ${module.lessons
        .map(lesson => {
          const lessonIndex = allLessons.findIndex(
            l => l.key === lesson.key
          );

          return `
            <li onclick="openLesson(${lessonIndex})">
              <div class="lesson-info">
                <i class="fas fa-play-circle"></i>
                <span>${lesson.lessonname}</span>
              </div>
              <span class="time">${lesson.duration || "10 min"}</span>
            </li>
          `;
        })
        .join("")}
    </ul>
  `;

  moduleContent.appendChild(wrapper);
}

window.openLesson = function (lessonIndex) {
  window.location.href =
    `../lessons/index.html?courseId=${courseId}&lesson=${lessonIndex}`;
};

document.getElementById("enrollBtn").onclick = () => {
  window.location.href =
    `../lessons/index.html?courseId=${courseId}&lesson=0`;
};

function render() {
  renderSidebar();
  renderContent();
}

render();
