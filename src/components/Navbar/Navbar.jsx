import NavStyles from "./Navbar.module.css";

function Navbar({links}) {
  return (
    <nav>
      <ul id={NavStyles.nav}>
        {links.map((link, index) => (
          <li key={index} className={NavStyles.navBtns}>
            <a href={link.url} className={NavStyles.btnText}>
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
export default Navbar;
