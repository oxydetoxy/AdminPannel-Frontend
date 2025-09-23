import { AiFillFileText } from "react-icons/ai";
import {
  FaChartBar,
  FaChartLine,
  FaChartPie,
  FaGamepad,
  FaStopwatch,
} from "react-icons/fa";
import {
  RiDashboardFill,
  RiDashboard3Fill,
  RiDashboard2Fill,
  RiCoupon3Line,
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
  const menuItems2 = [
    { url: "/admin/chart/bar", text: "Bar", Icon: FaChartBar },
    { url: "/admin/chart/line", text: "Line", Icon: FaChartLine },
    { url: "/admin/chart/pie", text: "Pie", Icon: FaChartPie },
  ];
  const menuItems3 = [
    { url: "/admin/apps/Stopwatch", text: "Stopwatch", Icon: FaStopwatch },
    { url: "/admin/apps/Coupon", text: "Coupon", Icon: RiCoupon3Line },
    { url: "/admin/apps/Toss", text: "Toss", Icon: FaGamepad },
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
      <div>
        <h5>Charts</h5>
        <ul>
          {menuItems2.map((item) => {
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
      <div>
        <h5>Apps</h5>
        <ul>
          {menuItems3.map((item) => {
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
