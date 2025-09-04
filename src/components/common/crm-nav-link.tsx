
import { Link, useLocation } from "react-router-dom";

const CRMNavLinks = () => {
    const location = useLocation();
  const navLinks = [
    {
      label: "Leads",
      href: "/leads",
    },

    {
      label: "DropOuts",
      href: "/dropouts",
    },

    {
      label: "Continues",
      href: "/continues",
    },

    {
      label: "Sales Orders",
      href: "/sales-orders",
    }
  ];
  return (
    <>
      <div className="py-3 text-black">
        <div className="space-x-3">
          {navLinks.map((link) => (
            <Link className={`${location.pathname === link.href ? "text-purple-600 bg-gray-200 rounded-md px-2 py-1" : "text-gray-500"}`} key={link.href} to={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default CRMNavLinks;
