import { AiFillFileText } from "react-icons/ai";
import {
  RiDashboardFill,
  RiDashboard3Fill,
  RiDashboard2Fill,
} from "react-icons/ri";
import { Link, useLocation } from "react-router-dom";

const AdminSidebar = () => {
  const location = useLocation();

  // Sidebar menu items
  const menuItems = [
    { url: "/admin/dashboard", text: "Dashboard", Icon: RiDashboardFill },
    { url: "/admin/products", text: "Products", Icon: RiDashboard3Fill },
    { url: "/admin/customers", text: "Customers", Icon: RiDashboard2Fill },
    { url: "/admin/transaction", text: "Transaction", Icon: AiFillFileText },
  ];

  return (
    <aside>
      <h2>Logo..</h2>
      <div>
        <h5>Dashboard</h5>
        <ul>
          {menuItems.map((item) => {
            const isActive = location.pathname.includes(item.url);
            return (
              <li
                key={item.url}
                style={{
                  backgroundColor: isActive ? "rgba(0,115,225,0.1)" : "white",
                }}
              >
                <Link to={item.url}>
                  <item.Icon />
                  {item.text}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
};

export default AdminSidebar;
