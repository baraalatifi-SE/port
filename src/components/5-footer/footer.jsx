import "./footer.css";

export default function footer() {
  return (
    <footer className="flex">
      <ul className="flex">
        <li>
          {" "}
          <a href="About">About</a>
        </li>
        <li>
          {" "}
          <a href="">Projects</a>
        </li>
        <li>
          {" "}
          <a href="">Speaking</a>
        </li>
        <li>
          {" "}
          <a href="">Uses</a>
        </li>
      </ul>

      <p>© {new Date().getFullYear()} Al baraa Ali . All rights reserved.</p>
    </footer>
  );
}
