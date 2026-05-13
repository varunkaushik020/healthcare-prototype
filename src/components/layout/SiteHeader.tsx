import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "../ui/Button";
import { PRIMARY_NAV } from "../../nav";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className={styles.header}>
      <div className={styles.goldLine} aria-hidden="true" />
      <div className={styles.bar}>
        <Link className={styles.brand} to="/">
          <img
            src="/edgemont-logo.png"
            alt="Edgemont Healthcare Staffing"
            width={220}
            height={48}
            className={styles.logoFull}
            decoding="async"
            fetchPriority="high"
          />
        </Link>

        <nav className={styles.navDesktop} aria-label="Primary">
          <div className={styles.navScroll}>
            <ul className={styles.navList}>
              {PRIMARY_NAV.map((item) => (
                <li key={item.to} className={styles.navItem}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`.trim()
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className={styles.ctasDesktop}>
          <Button
            variant="ghost"
            className={styles.ctaGhost}
            onClick={() => navigate("/international-nurses")}
          >
            Apply as nurse
          </Button>
          <Button onClick={() => navigate("/hire")}>Hire nurses</Button>
        </div>

        <button
          type="button"
          className={styles.menuBtn}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden size={22} /> : <Menu aria-hidden size={22} />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>

      {open ? (
        <div id="mobile-nav" className={styles.mobilePanel}>
          <nav aria-label="Mobile primary">
            <ul className={styles.mobileList}>
              {PRIMARY_NAV.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ""}`.trim()
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className={styles.mobileCtas}>
            <Button
              variant="secondary"
              className={styles.mobileCtaFull}
              onClick={() => {
                setOpen(false);
                navigate("/international-nurses");
              }}
            >
              Apply as nurse
            </Button>
            <Button
              className={styles.mobileCtaFull}
              onClick={() => {
                setOpen(false);
                navigate("/hire");
              }}
            >
              Hire nurses
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
