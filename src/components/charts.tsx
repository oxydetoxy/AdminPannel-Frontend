import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  type ChartData,
  type ChartOptions,
  ArcElement,
  PointElement,
  LineElement,
  Filler
} from "chart.js";
import { Bar, Doughnut,Pie,Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  Filler
);
interface BarchartProps {
  horiozontal?: boolean;
  data_1: number[];
  data_2: number[];
  title_1: string;
  title_2: string;
  bg_color_1: string;
  bg_color_2: string;
  labels?: string[];
}
const months = ["January", "February", "March", "April", "May", "June", "July"];

export const Barchart = ({
  horiozontal = false,
  data_1,
  data_2,
  title_1,
  title_2,
  bg_color_1,
  bg_color_2,
  labels = months,
}: BarchartProps) => {
  const options: ChartOptions<"bar"> = {
    responsive: true,
    indexAxis: horiozontal ? "y" : "x",
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
       
      },
    },
  };

  const data: ChartData<"bar", number[], string> = {
    labels,
    datasets: [
      {
        label: title_1,
        data: data_1,
        backgroundColor: bg_color_1,
        barThickness: "flex",
        barPercentage: 1,
        categoryPercentage: 0.4,
      },
      {
        label: title_2,
        data: data_2,
        backgroundColor: bg_color_2,
        barThickness: "flex",
        barPercentage: 1,
        categoryPercentage: 0.4,
      },
    ],
  };
  return <Bar  options={options} data={data} />;
};
interface DonutChartProps {
  labels: string[];
  data: number[];
  backgroundColor: string[];
  cutout?: number | string;
  legends?: boolean;
  offset?: number[];
}

export const DonutChart = ({
  labels,
  data,
  legends = true,
  offset,
  cutout,
  backgroundColor,
}: DonutChartProps) => {
  const doughnutData: ChartData<"doughnut", number[], string> = {
    labels,
    datasets: [
      {
        data,
        backgroundColor,
        borderWidth: 0,
       offset
      },
    ],
  };
  const doughnutOptions: ChartOptions<"doughnut"> = {
    responsive: true,

    plugins: {
      legend: {
        display: legends,
        position: "bottom",
        labels: {
          padding: 40,
        },
      },
    },
    cutout,
  };

  return <Doughnut data={doughnutData} options={doughnutOptions} />;
};
interface PieChartProps{
  labels:string[],
  data:number[],
  backgroundColor:string[],
  offset:number[]

}

export const PieChart = ({
  labels,
  data,
  backgroundColor,
  offset
}: PieChartProps) => {
  const pieChartData: ChartData<"pie", number[], string> = {
    labels,
    datasets: [
      {
        data,
        backgroundColor,
        borderWidth: 1,
       offset
      },
    ],
  };
  const pieChartOptions: ChartOptions<"pie"> = {
    responsive: true,

    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return <Pie data={pieChartData} options={pieChartOptions} />;
};
interface LineChartProps {
 
  data: number[];
 label:string;
  backgroundColor:string;
  borderColor:string;
  labels?: string[];
}


export const LineChart = ({
  data,label,backgroundColor,borderColor,labels
}: LineChartProps) => {
  const options: ChartOptions<"line"> = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: "Chart.js Bar Chart",
      },
    },
  };

  const lineData: ChartData<"line", number[], string> = {
    labels,
    datasets: [
      {
        fill:true,
        label,
        data,
        backgroundColor,
      borderColor
      },
    ],
  };
  return <Line  options={options} data={lineData} />;
};
