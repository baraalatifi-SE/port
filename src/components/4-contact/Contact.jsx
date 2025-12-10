import { useForm, ValidationError } from "@formspree/react";
import "./Contact.css";
import Lottie from "lottie-react";

import Verified from "../../../public/Verified.json";
import send2 from "../../../public/send2.json";

export default function Contact() {
  const [state, handleSubmit] = useForm("mnnebwpy"); // this hook get it for lib to handle email masseges

  return (
    <section className="contact-me">
      <h1 className="title">
        {" "}
        <span className="icon-contact_mail"> </span>Contact me{" "}
      </h1>
      <p className="paragraphh">Contact me for more information ! </p>

      <div style={{ justifyContent: "space-between" }} className="flex">
        <form onSubmit={handleSubmit}>
          {" "}
          <div className="flex">
            <label htmlFor="email"> Email Address: </label>{" "}
            <input required type="email" id="email" name="email" />{" "}
            <ValidationError
              prefix="Email"
              field="email"
              errors={state.errors}
            />
          </div>
          <div className="flex" style={{ marginTop: "32px" }}>
            <label htmlFor="message"> Your message: </label>{" "}
            <textarea required id="message" name="message" />{" "}
            <ValidationError
              prefix="Message"
              field="message"
              errors={state.errors}
            />
          </div>
          <button className="submit" type="submit" disabled={state.submitting}>
            {state.submitting ? "Submittimg ..." : "Submit"}
          </button>
          {state.succeeded && (
            <p
              style={{
                fontSize: "20px",
                marginTop: "1.7rem",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.75rem",
              }}
            >
              Your message has been sent successfully
              <Lottie
                style={{ height: "86px", width: "86px" }}
                animationData={Verified}
                className="Verified"
              />
            </p>
          )}
        </form>
        <div className="animation">
          <Lottie
            style={{ height: "386px", width: "386px" }}
            animationData={send2}
            className="constact-animation"
          />{" "}
        </div>
      </div>
    </section>
  );
}
