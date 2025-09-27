import React from "react";
import AdminSidebar from "../../components/AdminSidebar";
import { Barchart } from "../../components/charts";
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

const BarChart = () => {
  return (
    <div className="adminContainer">
      <AdminSidebar />

      <main className="chartContainer">
        <h1> Bar Charts</h1>
        <section>
          <Barchart
            data_1={[200, 444, 343, 556, 778, 445, 990]}
            data_2={[100, 244, 543, 756, 878, 435, 190]}
            title_1="Products"
            title_2="User"
            bg_color_1="hsl(260,50%,30%)"
            bg_color_2="red"
          />
          <h2> Top Selling Products and Top Customers</h2>
        </section>
        <section>
          <Barchart
          horiozontal={true}
            data_1={[200, 444, 343, 556, 778, 445, 990,80,70,800,900,300]}
            data_2={[]}
            title_1="Products"
            title_2="User"
            bg_color_1="hsl(460,50%,30%)"
            bg_color_2=""
            labels={months}
          />
          <h2> Order ThroughOut The Year</h2>
        </section>
      </main>
    </div>
  );
};

export default BarChart;
