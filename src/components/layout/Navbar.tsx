//reusable navbar layout component
import { Stethoscope } from "lucide-react";
import Avatar from "../ui/Avatar";
import { Link, NavLink } from "react-router-dom";

interface NavbarProps {
  name: string;
  role?: "Patient" | "Clinic Staff";
}

// navigation items shape
interface NavItem {
  label: string;
  href: string;
}

// navbar container
const navbarStyles = "w-full bg-white border-b border-line";
const containerStyles =
  "max-w-[1200px] mx-auto min-h-[84px] px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 py-3";

// brand section
const brandStyles = "flex items-center gap-3";
const logoStyles =
  "w-11 h-11 bg-primary rounded-[14px] flex items-center justify-center shrink-0";
const brandTextStyles =
  "text-[22px] font-bold tracking-[-0.025em] text-ink whitespace-nowrap";

// navigation section
const navigationStyles =
  "flex items-center gap-1.5 order-last w-full overflow-x-auto lg:order-none lg:w-auto";
const linkStyles =
  "inline-flex items-center justify-center h-[42px] px-[18px] rounded-full text-[15px] font-semibold whitespace-nowrap transition-colors duration-200";
const activeLinkStyles = "bg-status-positive-bg text-primary-dark";
const inactiveLinkStyles = "text-muted hover:bg-background hover:text-primary";

// user profile section
const profileStyles = "flex items-center gap-3";
const profileInfoStyles = "hidden sm:flex flex-col items-start";
const profileNameStyles = "text-[15px] font-semibold text-ink leading-[21px]";
const profileRoleStyles = "text-[13px] font-medium text-muted leading-[19px]";

// navigation items
const navItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Symptom check", href: "/chat" },
  { label: "My visits", href: "/visits" },
];

const Navbar = ({ name, role }: NavbarProps) => {
  return (
    <header className={navbarStyles}>
      <div className={containerStyles}>
        {/* Brand */}
        <Link to="/" className={brandStyles}>
          <div className={logoStyles}>
            <Stethoscope className="w-[26px] h-[26px] text-white" />
          </div>

          <span className={brandTextStyles}>Dental AI Clinic</span>
        </Link>

        {/* Navigation */}
        <nav className={navigationStyles} aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                `${linkStyles} ${
                  isActive ? activeLinkStyles : inactiveLinkStyles
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* User Profile */}
        <div className={profileStyles}>
          <Avatar name={name} />

          <div className={profileInfoStyles}>
            <span className={profileNameStyles}>{name}</span>

            <span className={profileRoleStyles}>{role}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
