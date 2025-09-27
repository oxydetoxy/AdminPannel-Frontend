import React from "react";
import AdminSidebar from "../../components/AdminSidebar";
import { LineChart } from "../../components/charts";
const months = [
  "January",
  "Februrary",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "Oct",
  "nov",
  "dec"
]

const LineChartData = () => {
  return (
    <div className="adminContainer">
      <AdminSidebar />

      <main className="chartContainer">
        <h1> Line Charts</h1>
        <section>
          <LineChart
            data={[200, 444, 343, 556, 778, 445, 990]}
            label="User"
            backgroundColor="Red"
            borderColor="yellow"
            labels={months}
          />
          <h2> Active Users</h2>
        </section>
        <section>
          <LineChart
            data={[2000, 4404, 3043, 5056, 7708, 4450, 9900,4000,2030,4050,500,1000]}
            label="Revenuw"
            backgroundColor="Green"
            borderColor="Orange"
            labels={months}
          />
          <h2> Total Products</h2>
        </section>
        <section>
          <LineChart
            data={[2000, 4404, 3043, 5056, 7708, 4450, 9900,4000,2030,4050,500,1000]}
            label="Revenuw"
            backgroundColor="violet"
            borderColor="blue"
            labels={months}
          />
          <h2> Total Revenue</h2>
        </section>
        <section>
          <LineChart
            data={[2000, 4404, 3043, 5056, 7708, 4450, 9900,4000,2030,4050,500,1000]}
            label="Revenuw"
            backgroundColor="blue"
            borderColor="brown"
            labels={months}
          />
          <h2> Discount Alloted</h2>
        </section>
     


      </main>
    </div>
  );
};

export default LineChartData;
