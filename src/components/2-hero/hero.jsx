import "./hero.css";

import Lottie from "lottie-react";

import Computer2 from "../../../public/Computer2.json";
import Software from "../../../public/Software.json";
export default function Hero() {
  return (
    <section className="hero flex">
      <div className="left-section ">
        <div className="parent-avatar">
          <img
            className="avatar-img"
            src="/public/me-modified.png"
            alt="avatar"
          />
        </div>

        <h1 className="title">
          {" "}
          Transforming Concepts into Seemless{" "}
          <span style={{ color: "#c0a2f3" }}> User Experiences</span>{" "}
        </h1>
        <p className="paragraph">
          Frontend Engineer skilled in React and Next.js, delivering clean
          interfaces and seamless user experiences.
        </p>
        <div className="icons">
          <div className="icon icon-github"></div>
        </div>
      </div>
      <div className="right-section">
        {" "}
        <Lottie
          style={{ width: "300px", height: "300px" }}
          animationData={Software}
          loop
          autoplay
          className=""
        />
      </div>
    </section>
  );
}
