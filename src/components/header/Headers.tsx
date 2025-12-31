import { NavLink } from "react-router-dom";
import { menuList } from "./menuList";

export default function Header() {
  return (
    <div className="header">
      <div className="container">
        <nav>
          <div className="logo">
            <h1>Social App</h1>
          </div>
          <ul className="navbar">
            {menuList.map((list) => (
              <li key={list.link}>
                <NavLink
                  to={list.link}
                  end
                  className={(props) =>
                    props.isActive ? "nav-link active-nav-link" : "nav-link"
                  }
                >
                  {list.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
