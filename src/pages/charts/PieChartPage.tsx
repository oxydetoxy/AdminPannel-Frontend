import AdminSidebar from "../../components/AdminSidebar";
import { PieChart,DonutChart } from "../../components/charts";
import {categories} from "../../assets/data.json"

const PieChartPage = () => {
  return (
    <div className="adminContainer">
      <AdminSidebar />

      <main className="chartContainer">
        <h1>Pie Charts</h1>
        <section>
          <div>
            <PieChart
              labels={["Processing", "Shipped", "Delivered"]}
              data={[12, 14, 19]}
              backgroundColor={[
                "hsl(200, 82%, 56%)",
                "hsl(120, 82%, 56%)",
                "hsl(340, 82%, 56%)",
              ]}
              offset={[40, 40, 40]}
            />
          </div>
          <h2> Order Full Fillment Ratio</h2>
        </section>
        <section>
          <div>
            <DonutChart
              labels={categories.map((i)=>
              i.heading)}
              data={categories.map((i)=>
              i.value)}
              backgroundColor={[
                "hsl(200, 82%, 56%)",
                "hsl(120, 82%, 56%)",
                "hsl(340, 82%, 56%)",
              ]}
              offset={[40, 40, 40]}
            />
          </div>
          <h2> Product Categories  Ratio</h2>
        </section>
        <section>
          <div>
            <DonutChart
              labels={["instock","outofstock"]}
              data={[40,20]}
              backgroundColor={[
                "hsl(200, 82%, 56%)",
                "hsl(120, 82%, 56%)",
                "hsl(340, 82%, 56%)",
              ]}
              offset={[40, 40, 40]}
              cutout={"70%"}
            />
          </div>
          <h2>Stock Availability</h2>
        </section>
        <section>
          <div>
            <DonutChart
              labels={["MarketingCost","Discount","Burnt","ProductionCost","Net Margin"]}
              data={[40,20,32,18,5]}
              backgroundColor={[
                "hsl(200, 82%, 56%)",
                "hsl(120, 82%, 56%)",
                "hsl(340, 82%, 56%)",
                "green",
                "red"
              ]}
              offset={[40, 40, 40]}
              cutout={"80%"}
            />
          </div>
          <h2>Revenue Distribution</h2>
        </section>
        <section>
          <div>
            <PieChart
              labels={["Teenager", "Adult", "Older"]}
              data={[30, 250, 70]}
              backgroundColor={[
                "hsl(200, 82%, 56%)",
                "hsl(120, 82%, 56%)",
                "hsl(340, 82%, 56%)",
              ]}
              offset={[40, 40, 40]}
            />
          </div>
          <h2> Users Age Group</h2>
        </section>
        <section>
        <div>
            <DonutChart
              labels={["Admin","Customers"]}
              data={[20,40]}
              
              backgroundColor={[
                "red",
                "orange",
              ]}
              offset={[0,30]}
             
              cutout={"30%"}
            />
          </div>
          </section>
      </main>
    </div>
  );
};

export default PieChartPage;
