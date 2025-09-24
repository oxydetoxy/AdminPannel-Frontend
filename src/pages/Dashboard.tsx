import { FaRegBell } from "react-icons/fa";
import AdminSidebar from "../components/AdminSidebar";
import { BsSearch } from "react-icons/bs";
import { HiTrendingDown, HiTrendingUp } from "react-icons/hi";
import data from "../assets/data.json";
import { Barchart } from "../components/charts";
import { BiMaleFemale } from "react-icons/bi";
import { Doughnut } from "react-chartjs-2";
import DashboardTable from "../components/DashboardTable";

const userImage =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJxA5cTf-5dh5Eusm0puHbvAhOrCRPtckzjA&usqp=CAU";

interface WidgetItemProps {
  heading: string;
  value: number;
  percent: number;
  color: string;
  amount: boolean;
}

const WidgetItem = ({
  heading,
  value,
  percent,
  color,
  amount,
}: WidgetItemProps) => {
  const progress = (Math.abs(percent) / 100) * 360;

  return (
    <article className="widget" style={{ borderLeft: `4px solid ${color}` }}>
      <div className="widgetInfo">
        <p>{heading}</p>
        <h4>{amount ? `$${value}` : value}</h4>
        {percent >= 0 ? (
          <span className="green">
            <HiTrendingUp /> +{percent}%
          </span>
        ) : (
          <span className="red">
            <HiTrendingDown /> {percent}%
          </span>
        )}
      </div>

      <div
        className="widgetCircle"
        style={{
          background: `conic-gradient(${color} ${progress}deg, #e0e0e0 0deg)`,
        }}
      >
        <span>{percent}%</span>
      </div>
    </article>
  );
};

const Dashboard = () => {
  return (
    <div className="adminContainer">
      <AdminSidebar />
      <main className="dashboard">
        <div className="bar">
          <BsSearch />
          <input type="text" placeholder="Search for the data, users, docs" />
          <FaRegBell />
          <img src={userImage} alt="User" />
        </div>

        <section className="widgetcontainer">
          <WidgetItem
            percent={40}
            amount={true}
            value={3400}
            heading="Revenue"
            color="rgba(0,115,255,1)"
          />
          <WidgetItem
            percent={25}
            amount={false}
            value={1200}
            heading="Users"
            color="rgb(0,200,120)"
          />
          <WidgetItem
            percent={-10}
            amount={true}
            value={150000}
            heading="Transaction"
            color="rgb(255,0,0)"
          />
          <WidgetItem
            percent={-10}
            amount={true}
            value={150000}
            heading="Products"
            color="rgb(255,0,0)"
          />
        </section>
        <section className="graphContainer">
          <div className="revenueChart">
            <h2>Revenue & Transaction</h2>
            <Barchart
              data_1={[300, 400, 500, 600, 700, 900, 1900]}
              data_2={[200, 300, 400, 500, 600, 1000, 400]}
              title_1="revenue"
              title_2="transactions"
              bg_color_1="red"
              bg_color_2="yellow"
            />
          </div>
          <div className="dsahboardCategories">
            <h2>Inventory</h2>
            <div>
              {data.categories.map((i) => (
                <CategoriesItem
                  key={i.heading}
                  heading={i.heading}
                  value={i.value}
                  color={`hsl(${i.value * 4}, ${i.value}%, 50%)`}
                />
              ))}
            </div>
          </div>
        </section>
        <section className="transaction-container">
          <div className="gender-chart">
            <h2>Gender Ratio</h2>
            <Doughnut
              data={{
                labels: ["Female", "Male"],
                datasets: [
                  {
                    data: [12, 19],
                    backgroundColor: ["hsl(340,82%,56%)", "hsl(220,82%,56%)"],
                  },
                  
                ],
               
              }}
             options={{
              cutout:90
             }}
              
            />
            <p> <BiMaleFemale/></p>
            
          </div>
          <DashboardTable data={data.transactions}/>
        </section>
      </main>
    </div>
  );
};
interface CategoryItemProps {
  color: string;
  value: number;
  heading: string;
}

const CategoriesItem = ({ color, value, heading }: CategoryItemProps) => (
  <div className="category-item">
    <h5>{heading}</h5>
    <div>
      <div style={{ backgroundColor: color, width: `${value}%` }}></div>
    </div>
    <span> {value}%</span>
  </div>
);

export default Dashboard;
