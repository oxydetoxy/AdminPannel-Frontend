import { BrowserRouter, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import Loader from "./components/Loader";

const Customers = lazy(() => import("./pages/Customer"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Products = lazy(() => import("./pages/Products"));
const Transaction = lazy(() => import("./pages/Transaction"));
const NewProduct = lazy(() => import("./pages/managment/NewProduct"));

const TransactionManagment = lazy(
  () => import("./pages/managment/TransactionManagment")
);
const ProductManagment = lazy(() => import("./pages/managment/ProductManagment"));
const BarChart = lazy(() => import("./pages/charts/BarChart"));
const LineChart = lazy(() => import("./pages/charts/LineChart"));
const PieChart = lazy(() => import("./pages/charts/PieChart"));


const App = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/customers" element={<Customers />} />
          <Route path="/admin/products" element={<Products />} />
          <Route path="/admin/transaction" element={<Transaction />} />
          <Route path="/admin/product/new" element={<NewProduct />} />
          <Route path="/admin/product/:id" element={<ProductManagment />} />
          <Route
            path="/admin/transaction/:id"
            element={<TransactionManagment />}
          />
          <Route path="/admin/chart/bar" element={<BarChart/>} />
          <Route path="/admin/chart/line" element={<LineChart/>} />
          <Route path="/admin/chart/pie" element={<PieChart/>} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;
