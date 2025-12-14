import {
  courses,
  course1,
  course2,
  course3,
  course4,
  lesson1,
  lesson2,
  lesson3,
  lesson4,
  lesson5,
  lesson6,
  lesson7,
  lesson8,
  lesson9,
  lesson10,
  lesson11,
  lesson12,
  lesson13,
  lesson14,
  lesson15,
  lesson16,
  lesson17,
  lesson18,
  lesson19,
  lesson20,
  lesson21,
  lesson22,
  lesson23,
  lesson24
} from "../Data/data.js";

/* ================= MAP DATA ================= */

const courseMap = {
  course1,
  course2,
  course3,
  course4,
};

const lessonMap = {
  lesson1, lesson2, lesson3, lesson4, lesson5, lesson6,
  lesson7, lesson8, lesson9, lesson10, lesson11, lesson12,
  lesson13, lesson14, lesson15, lesson16, lesson17, lesson18,
  lesson19, lesson20, lesson21, lesson22, lesson23, lesson24,
};

/* ================= PARAMS ================= */

const params = new URLSearchParams(window.location.search);
const courseId = Number(params.get("courseId"));
const lessonIndex = Number(params.get("lesson")) || 0;

/* ================= FIND COURSE ================= */

const course = courses.find(c => c.id === courseId);

if (!course) {
  document.body.innerHTML = "<h2>Course not found</h2>";
  throw new Error("Course not found");
}

/* ================= FIND CHAPTER ================= */

const chapterKey = course.chapters[0].key;
const chapters = courseMap[chapterKey];

if (!chapters) {
  document.body.innerHTML = "<h2>Chapter not found</h2>";
  throw new Error("Chapter not found");
}

/* ================= FLATTEN LESSONS ================= */

const allLessons = chapters.flatMap(ch => ch.lessons);
const lessonMeta = allLessons[lessonIndex];

if (!lessonMeta) {
  document.body.innerHTML = "<h2>Lesson not found</h2>";
  throw new Error("Lesson not found");
}

/* ================= GET REAL LESSON ================= */

const lesson = lessonMap[lessonMeta.key];

if (!lesson) {
  document.body.innerHTML = "<h2>Lesson data missing</h2>";
  throw new Error("Lesson data missing");
}

/* ================= RENDER ================= */

document.getElementById("title").innerText = lesson.name;
document.getElementById("intro").innerText = lesson.intro;

const ul = document.getElementById("instructions");
ul.innerHTML = "";

lesson.instructions.forEach(text => {
  const li = document.createElement("li");
  li.innerText = text;
  ul.appendChild(li);
});

document.getElementById("solution").innerText = lesson.solution;

/* ================= NEXT BUTTON ================= */

const nextBtn = document.getElementById("nextBtn");

if (lessonIndex < allLessons.length - 1) {
  nextBtn.onclick = () => {
    window.location.href =
      `index.html?courseId=${courseId}&lesson=${lessonIndex + 1}`;
  };
} else {
  nextBtn.style.display = "none";
}

/* ================= BACK ================= */

window.goBack = () => {
  history.back();
};
