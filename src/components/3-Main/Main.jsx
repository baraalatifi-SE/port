import Lottie from "lottie-react";
import "./Main.css";
import codeAnimation from "../../../public/code4.json";
import arrow from "../../../public/Arrow2.json";

// hooks
import { useState } from "react";
// hooks

// Array of Obj
const myProjects = [
  // ========================= HTML + CSS =============================
  {
    projectTitle: "css project",
    paragraph:
      "One of my first projects when I started learning programming was a simple portfolio built with HTML and CSS",
    category: ["css"],
    imgpath: "./porto.jpeg",
    link: "https://graceful-crisp-1b5dba.netlify.app/",
    getHup: "https://github.com/baraalatifi-SE/project2",
  },

  {
    projectTitle: "css project",
    category: ["css", "html"],
    paragraph:
      "One of my early projects was a basic dashboard created using HTML and CSS to practice layout design skills.",
    imgpath: "./dash.jpeg",
    link: "https://effulgent-churros-de999b.netlify.app/",
    getHup: "https://github.com/baraalatifi-SE/Dashboard",
  },
  // ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠  HTML + CSS ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠

  // ========================= JAVASCRIPT =============================
  {
    projectTitle: "javaScript project",
    category: ["js"],
    paragraph:
      "A CRUD project lets users create, read, update, and delete data, demonstrating database operations and improving practical data management skills.",
    imgpath: "./crud.png",
    link: "https://guileless-cendol-53a480.netlify.app/",
    getHup: "https://github.com/baraalatifi-SE/cruds",
  },

  {
    projectTitle: "javaScript project",
    category: ["js", "jss"],
    paragraph:
      "An e-commerce project lets users browse and buy products online, with a developer-only warehouse feature for tracking inventory accurately.",
    imgpath: "./ecom.png",
    link: "https://cozy-wisp-b0d95e.netlify.app/",
    getHup: "https://github.com/baraalatifi-SE/eccomers",
  },
  {
    projectTitle: "javaScript project",
    paragraph:
      "A To-Do List project lets users add, update, and remove tasks, with a developer-only feature for managing task data.",
    category: ["js", "j"],
    imgpath: "./todos.png",
    link: "https://visionary-creponne-5dd68f.netlify.app/",
    getHup: "https://github.com/baraalatifi-SE/to-do-list",
  },
  // ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠  JAVASCRIPT ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠

  // ========================= JAVASCRIPT & API =============================
  {
    projectTitle: "js api project",
    category: ["apiJs"],
    paragraph:
      "A social media project designed to share content, encourage interaction, promote creativity, support learning, and build a positive environment.",
    imgpath: "./meada.png",
    link: "https://gleeful-pasca-f31e49.netlify.app/",
    getHup: "https://github.com/baraalatifi-SE/socialMedia",
  },
  // ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠  JAVASCRIPT & API ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠

  // ========================= REACT =============================

  {
    projectTitle: "react project",
    category: ["react", "MUI"],
    paragraph:
      "A task project designed to organize work, set goals, track progress, boost productivity, and make daily tasks easier overall.",
    imgpath: "./mhamy.png",
    link: "https://strong-zuccutto-74ac3b.netlify.app/",
    getHup: "https://github.com/baraalatifi-SE/RTODOS",
  },

  // ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠   REACT ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠

  // ========================= REACT API =============================

  {
    projectTitle: "react api project",
    category: ["apiReact"],
    paragraph: "Prayer Times Project aims to remind people to pray on time.",
    imgpath: "./than.jpeg",
    link: "https://monumental-vacherin-2f16ac.netlify.app/",
    getHup: "https://github.com/baraalatifi-SE/athen",
  },

  {
    projectTitle: "react api project",
    category: ["apiReact", "1"],
    paragraph:
      "This weather project explains climate patterns, tracks temperature changes, predicts storms.",
    imgpath: "./wether.png",
    link: "https://merry-figolla-c0dd48.netlify.app/",
    getHup: "https://github.com/baraalatifi-SE/weatherReact",
  },

  // ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠   REACT API ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠

  // ========================= next  =============================
  // { projectTitle: "Comming soon !", category: ["next"], imgpath: "" },
  // ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠ next  ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠
];
// ≠≠≠ Array of Obj ≠≠≠

export default function Main() {
  // state for filltering the project
  const [currentActive, setcurrentActive] = useState("all"); // this state for select active only.
  const [array, setArray] = useState(myProjects); // this state for creating array when we using high order function which is filter().
  // state for filltering the project

  // functions
  const handelClicked = (btnCat) => {
    setcurrentActive(btnCat);

    const newArr = myProjects.filter((item) => {
      const smallArray = item.category.find((myItem) => {
        return myItem === btnCat;
      });

      return smallArray === btnCat;
    });

    setArray(newArr);
  };
  //≠≠≠ functions ≠≠≠

  return (
    <main className="flex">
      <section className="left-section  flex ">
        {/* ================== all btn ================= */}
        <button
          onClick={() => {
            setcurrentActive("all");
            setArray(myProjects);
          }}
          className={currentActive === "all" ? "active" : null}
        >
          {" "}
          All Projects{" "}
        </button>
        {/* ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠ all btn ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠ */}

        {/* ================== css btn ================= */}
        <button
          onClick={() => {
            handelClicked("css");
          }}
          className={currentActive === "css" ? "active" : null}
        >
          {" "}
          HTML & CSS{" "}
        </button>
        {/* ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠ css btn ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠ */}

        {/* ================== javaScript btn ================= */}
        <button
          onClick={() => {
            handelClicked("js");
          }}
          className={currentActive === "js" ? "active" : null}
        >
          {" "}
          javaScript{" "}
        </button>
        {/* ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠ javaScript btn ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠ */}

        {/* ================== apiJs btn ================= */}
        <button
          onClick={() => {
            handelClicked("apiJs");
          }}
          className={currentActive === "apiJs" ? "active" : null}
        >
          {" "}
          javaScript & API{" "}
        </button>
        {/* ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠ apiJs btn ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠ */}

        {/* ================== React MUI btn ================= */}
        <button
          onClick={() => {
            handelClicked("react");
          }}
          className={currentActive === "react" ? "active" : null}
        >
          {" "}
          React & MUI{" "}
        </button>
        {/* ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠ React MUI btn ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠ */}

        {/* ================== React API btn ================= */}
        <button
          onClick={() => {
            handelClicked("apiReact");
          }}
          className={currentActive === "reactAPi" ? "active" : null}
        >
          {" "}
          React API{" "}
        </button>
        {/* ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠ React API btn ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠ */}

        {/* ================== Next js btn ================= */}
        <button
          onClick={() => {
            handelClicked("next");
          }}
          className={currentActive === "next" ? "active" : null}
        >
          {" "}
          Next js{" "}
        </button>
        {/* ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠ Next js btn ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠ */}
      </section>

      <section className="right-section flex ">
        {array.map((item) => {
          return (
            <article
              // @ts-ignore
              key={item.category}
              className="card "
            >
              <a href={item.link} target="_blank" rel="noreferrer">
                <img src={item.imgpath} alt={item.projectTitle} />
              </a>

              <div className="box">
                <h1 className="title"> {item.projectTitle} </h1>
                <p className="paragraph"> {item.paragraph} </p>
                <div className="flex">
                  <h3>Get code ?</h3>
                  <Lottie
                    animationData={arrow}
                    loop
                    autoplay
                    className="lottie2"
                  />
                  <a
                    className="code"
                    href={item.getHup}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Lottie
                      animationData={codeAnimation}
                      loop
                      autoplay
                      className="lottie"
                    />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
