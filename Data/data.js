export const courses = [
  {
    id: 1,
    title: "Introduction to Python",
    description: "Learn the basics of Python programming language.",
    category: "Programming",
    type: "Web",
    level: "Basic",
    image:
      "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQG17pH0D8-n4hqzaiqRLtOSmPzDVyWWj71e5x8F98wAkv71SnrzPYQ3cAMQm2a",
    chapters:[
      {
        id:1,
        chaptername:"Basic Syntax and Data Types",
        key:"course1",
      }
    ]
  },
  {
    id: 2,
    title: "Python Fundamentals",
    description: "Master essential Python elements including data types, control flow, functions, and file handling.",
    category: "Programming",
    type: "Python",
    level: "Foundational",
    image:
      "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSk71D_jOIf7KRyL3T5hL4ErJad8YM-dbiPUUsD41dRqaYrMCSnwXn5VR1fEMws",
   chapters:[
      {
        id:1,
        chaptername:"Basic Syntax and Data Types",
        key:"course1",
      }
    ]
  },
  {
    id: 3,
    title: "Intermediate Python Concepts",
    description: "Explore object-oriented programming (OOP), modules, exception handling, and popular standard libraries in Python.",
    category: "Programming",
    type: "Python",
    level: "Intermediate",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0OONJ0G0kbnEYZYYBbWhUbtDQ2wq9V5djtReqFyQfrxtubVm1hlScDpFIPiNZ",
  chapters:[
      {
        id:1,
        chaptername:"Basic Syntax and Data Types",
        key:"course1",
      }
    ]
  },
  {
    id: 4,
    title: "Advanced Python Programming",
    description: "Dive into advanced topics like decorators, generators, multi-threading, asynchronous programming, and performance optimization.",
    category: "Programming",
    type: "Python",
    level: "Advanced",
    image:
      "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRBTnFVQVv4FP7N185ntS0b0vsA802x5mOSShCOXo2BS6u3kEU6j4Pkyk8OS8wD",
  chapters:[
      {
        id:1,
        chaptername:"Basic Syntax and Data Types",
        key:"course1",
      }
    ]
  }
]
export const course1 = [
    {
        id: 1,
        chaptername: "Getting Started with Python",
        lessons: [
            { id: 1, lessonname: "Installing Python & Tools", key: "lesson1", duration: "10 min" },
            { id: 2, lessonname: "Hello World & REPL", key: "lesson2", duration: "12 min" },
            { id: 3, lessonname: "Files and Modules Overview", key: "lesson3", duration: "15 min" },
        ],
    },
    {
        id: 2,
        chaptername: "Basic Syntax and Data Types",
        lessons: [
            { id: 4, lessonname: "Variables and Types", key: "lesson4", duration: "14 min" },
            { id: 5, lessonname: "Strings and Formatting", key: "lesson5", duration: "12 min" },
            { id: 6, lessonname: "Numbers and Operators", key: "lesson6", duration: "10 min" },
        ],
    },
];

export const course2 = [
    {
        id: 1,
        chaptername: "Control Flow",
        lessons: [
            { id: 7, lessonname: "If / Elif / Else", key: "lesson7", duration: "12 min" },
            { id: 8, lessonname: "Boolean Logic", key: "lesson8", duration: "10 min" },
            { id: 9, lessonname: "Ternary Expressions", key: "lesson9", duration: "8 min" },
        ],
    },
    {
        id: 2,
        chaptername: "Loops",
        lessons: [
            { id: 10, lessonname: "For Loops", key: "lesson10", duration: "14 min" },
            { id: 11, lessonname: "While Loops", key: "lesson11", duration: "13 min" },
            { id: 12, lessonname: "Comprehensions", key: "lesson12", duration: "15 min" },
        ],
    },
];

export const course3 = [
    {
        id: 1,
        chaptername: "Functions",
        lessons: [
            { id: 13, lessonname: "Defining Functions", key: "lesson13", duration: "12 min" },
            { id: 14, lessonname: "Parameters & Returns", key: "lesson14", duration: "14 min" },
            { id: 15, lessonname: "Lambda & Higher-order", key: "lesson15", duration: "11 min" },
        ],
    },
    {
        id: 2,
        chaptername: "Modules & Packages",
        lessons: [
            { id: 16, lessonname: "Standard Library Overview", key: "lesson16", duration: "13 min" },
            { id: 17, lessonname: "Creating Packages", key: "lesson17", duration: "12 min" },
            { id: 18, lessonname: "Virtual Environments", key: "lesson18", duration: "10 min" },
        ],
    },
];

export const course4 = [
    {
        id: 1,
        chaptername: "Data Structures",
        lessons: [
            { id: 19, lessonname: "Lists and Tuples", key: "lesson19", duration: "15 min" },
            { id: 20, lessonname: "Dictionaries", key: "lesson20", duration: "14 min" },
            { id: 21, lessonname: "Sets", key: "lesson21", duration: "10 min" },
        ],
    },
    {
        id: 2,
        chaptername: "File I/O & Persistence",
        lessons: [
            { id: 22, lessonname: "Reading/Writing Text Files", key: "lesson22", duration: "12 min" },
            { id: 23, lessonname: "Working with CSV", key: "lesson23", duration: "13 min" },
            { id: 24, lessonname: "JSON and Pickle", key: "lesson24", duration: "12 min" },
        ],
    },
];

export const lesson1 = {
  id: 1,
  key: "lesson1",
  name: "Installing Python & Tools",
  intro:
    "Install Python, pip, and a code editor (VS Code). Set up a virtual environment.",
  img: "/assets/community1.png",
  instructions: [
    "1. Download Python from python.org and install.",
    "2. Install VS Code and Python extension.",
    "3. Create a virtual environment with `python -m venv venv`.",
  ],
  solution: `
  # check python version
  python --version
  `,
};

export const lesson2 = {
  id: 2,
  key: "lesson2",
  name: "Hello World & REPL",
  intro:
    "Write your first Python script and use interactive REPL to test snippets.",
  img: "/assets/community1.png",
  instructions: [
    "1. Create hello.py and print a message.",
    "2. Run `python hello.py`.",
    "3. Try `python` to enter REPL and execute small expressions.",
  ],
  solution: `
  # hello.py
  print("Hello, World!")
  `,
};

export const lesson3 = {
  id: 3,
  key: "lesson3",
  name: "Files and Modules Overview",
  intro: "Understand Python files, modules and how to import code between files.",
  img: "/assets/community1.png",
  instructions: [
    "1. Create two .py files and import functions.",
    "2. Use `if __name__ == '__main__':` for script entry.",
    "3. Explore `pip` installed modules.",
  ],
  solution: `
  # module example
  def greet():
      print("Hi")

  if __name__ == "__main__":
      greet()
  `,
};

export const lesson4 = {
  id: 4,
  name: "Variables and Types",
  intro: "Learn basic data types: int, float, str, bool and variable assignment.",
  img: "/assets/community1.png",
  instructions: [
    "1. Declare variables of different types.",
    "2. Print types with `type()`.",
    "3. Try basic arithmetic operations.",
  ],
  solution: `
  x = 5
  y = 2.5
  s = "hello"
  print(type(x), type(y), type(s))
  `,
};

export const lesson5 = {
  id: 5,
  name: "Strings and Formatting",
  intro: "Work with string methods and format strings using f-strings.",
  img: "/assets/community1.png",
  instructions: [
    "1. Concatenate strings and use `.format()` and f-strings.",
    "2. Use `.upper()`, `.lower()`, `.split()`.",
    "3. Format numbers inside strings.",
  ],
  solution: `
  name = "Minh"
  print(f"Hello, {name}!")
  `,
};

export const lesson6 = {
  id: 6,
  name: "Numbers and Operators",
  intro: "Arithmetic operators, floor division, modulus and power operations.",
  img: "/assets/community1.png",
  instructions: [
    "1. Try +, -, *, /, //, %, **.",
    "2. Understand integer vs float division.",
    "3. Use math module for advanced ops.",
  ],
  solution: `
  a = 7
  b = 3
  print(a // b, a % b, a ** b)
  `,
};

export const lesson7 = {
  id: 7,
  name: "If / Elif / Else",
  intro: "Write conditional logic to branch program execution.",
  img: "/assets/community1.png",
  instructions: [
    "1. Implement basic if/else.",
    "2. Use elif for multiple branches.",
    "3. Nest conditions carefully.",
  ],
  solution: `
  x = int(input("Enter number: "))
  if x > 0:
      print("Positive")
  elif x == 0:
      print("Zero")
  else:
      print("Negative")
  `,
};

export const lesson8 = {
  id: 8,
  name: "Boolean Logic",
  intro: "Understand True/False, and, or, not, short-circuit evaluation.",
  img: "/assets/community1.png",
  instructions: [
    "1. Combine conditions with and/or.",
    "2. Use not for negation.",
    "3. Test short-circuit behavior.",
  ],
  solution: `
  a = True
  b = False
  print(a and b, a or b, not a)
  `,
};

export const lesson9 = {
  id: 9,
  name: "Ternary Expressions",
  intro: "Write compact conditional assignments using ternary operator.",
  img: "/assets/community1.png",
  instructions: [
    "1. Use \`x if cond else y\`.",
    "2. Avoid overly complex nesting.",
    "3. Prefer readability for long conditions.",
  ],
  solution: `
  age = 20
  status = "Adult" if age >= 18 else "Minor"
  print(status)
  `,
};

export const lesson10 = {
  id: 10,
  name: "For Loops",
  intro: "Iterate over sequences with for loops and use range().",
  img: "/assets/community1.png",
  instructions: [
    "1. Loop with \`for i in range(...)\`.",
    "2. Iterate lists and strings.",
    "3. Use enumerate() when index needed.",
  ],
  solution: `
  for i in range(5):
      print(i)
  `,
};

export const lesson11 = {
  id: 11,
  name: "While Loops",
  intro: "Repeat actions with while; use break and continue.",
  img: "/assets/community1.png",
  instructions: [
    "1. Implement loops with condition.",
    "2. Use break to exit early.",
    "3. Avoid infinite loops by updating state.",
  ],
  solution: `
  i = 0
  while i < 3:
      print(i)
      i += 1
  `,
};

export const lesson12 = {
  id: 12,
  name: "Comprehensions",
  intro: "Use list/dict/set comprehensions for concise transformations.",
  img: "/assets/community1.png",
  instructions: [
    "1. Convert loops to comprehensions.",
    "2. Use conditionals inside comprehension.",
    "3. Keep comprehensions readable.",
  ],
  solution: `
  squares = [x*x for x in range(6)]
  print(squares)
  `,
};

export const lesson13 = {
  id: 13,
  name: "Defining Functions",
  intro: "Declare functions with def and return values.",
  img: "/assets/community1.png",
  instructions: [
    "1. Define a function and call it.",
    "2. Use docstrings for docs.",
    "3. Keep functions short and focused.",
  ],
  solution: `
  def add(a, b):
      return a + b

  print(add(2, 3))
  `,
};

export const lesson14 = {
  id: 14,
  name: "Parameters & Returns",
  intro: "Understand positional, keyword, default, and variable args.",
  img: "/assets/community1.png",
  instructions: [
    "1. Use default parameters carefully.",
    "2. Use *args and **kwargs when needed.",
    "3. Return tuples for multiple values.",
  ],
  solution: `
  def greet(name="Friend"):
      print(f"Hello, {name}")

  greet()
  `,
};

export const lesson15 = {
  id: 15,
  name: "Lambda & Higher-order",
  intro: "Short anonymous functions and passing functions as args.",
  img: "/assets/community1.png",
  instructions: [
    "1. Use lambda for small functions.",
    "2. Use map/filter with functions.",
    "3. Prefer named functions if complex.",
  ],
  solution: `
  nums = [1,2,3]
  squares = list(map(lambda x: x*x, nums))
  print(squares)
  `,
};

export const lesson16 = {
  id: 16,
  name: "Standard Library Overview",
  intro: "Explore common modules like os, sys, math, datetime.",
  img: "/assets/community1.png",
  instructions: [
    "1. Import and use math functions.",
    "2. Use datetime for dates/times.",
    "3. Read docs for module usage.",
  ],
  solution: `
  import math
  print(math.sqrt(16))
  `,
};

export const lesson17 = {
  id: 17,
  name: "Creating Packages",
  intro: "Organize code into packages and use __init__.py.",
  img: "/assets/community1.png",
  instructions: [
    "1. Create package folder with __init__.py.",
    "2. Import submodules.",
    "3. Publish locally with pip editable mode.",
  ],
  solution: `
  # package structure example
  # mypkg/__init__.py
  from .module import func
  `,
};

export const lesson18 = {
    id: 18,
    name: "Virtual Environments",
    intro: "Isolate project dependencies using venv or poetry.",
    img: "/assets/python/venv.jpg",
    instructions: [
        "1. Create env: `python -m venv venv`.",
        "2. Activate env and install packages.",
        "3. Use requirements.txt to save deps.",
    ],
    solution: `
    python -m venv venv
    source venv/bin/activate
    pip install requests
    `,
};

export const lesson19 = {
    id: 19,
    name: "Lists and Tuples",
    intro: "Mutable lists and immutable tuples — operations and usage.",
    img: "/assets/python/list.jpg",
    instructions: [
        "1. Create and modify lists.",
        "2. Use tuple for fixed collections.",
        "3. Use slicing and indexing.",
    ],
    solution: `
    a = [1,2,3]
    a.append(4)
    t = (1,2,3)
    `,
};

export const lesson20 = {
    id: 20,
    name: "Dictionaries",
    intro: "Key-value mapping, common methods, and iteration.",
    img: "/assets/python/dict.jpg",
    instructions: [
        "1. Create dict and access keys.",
        "2. Use .get() safely.",
        "3. Iterate items() for pairs.",
    ],
    solution: `
    d = {"a":1, "b":2}
    for k,v in d.items():
        print(k, v)
    `,
};

export const lesson21 = {
    id: 21,
    name: "Sets",
    intro: "Unordered unique collections and set operations.",
    img: "/assets/python/set.jpg",
    instructions: [
        "1. Create sets and use add()/remove().",
        "2. Use union/intersection/difference.",
        "3. Use sets to remove duplicates.",
    ],
    solution: `
    s = set([1,2,2,3])
    print(s)
    `,
};

export const lesson22 = {
    id: 22,
    name: "Reading/Writing Text Files",
    intro: "Open, read, write files and proper closing.",
    img: "/assets/python/file.jpg",
    instructions: [
        "1. Use open() with mode 'r' or 'w'.",
        "2. Read with read()/readlines().",
        "3. Close files or use with statement.",
    ],
    solution: `
    with open("data.txt", "w") as f:
        f.write("hello")
    `,
};

export const lesson23 = {
    id: 23,
    name: "Working with CSV",
    intro: "Read/write CSV with csv and pandas.",
    img: "/assets/python/csv.jpg",
    instructions: [
        "1. Use csv.reader for simple CSVs.",
        "2. Use pandas.read_csv for data analysis.",
        "3. Handle headers and delimiters.",
    ],
    solution: `
    import csv
    with open("data.csv") as f:
        reader = csv.reader(f)
        for row in reader:
            print(row)
    `,
};

export const lesson24 = {
    id: 24,
    name: "JSON and Pickle",
    intro: "Serialize/deserialize data using json and pickle modules.",
    img: "/assets/python/json.jpg",
    instructions: [
        "1. Use json.dumps and json.loads.",
        "2. Use pickle for Python-specific objects.",
        "3. Be careful with untrusted pickle data.",
    ],
    solution: `
    import json
    s = json.dumps({"a":1})
    print(json.loads(s))
    `,
};
