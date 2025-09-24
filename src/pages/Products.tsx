import type { ColumnDef } from "@tanstack/react-table";
import AdminSidebar from "../components/AdminSidebar";
import { useCallback, useState } from "react";
import { ReactElement } from "react";
import TableHoc from "../components/TableHoc";
import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
interface DataType {
  photo:ReactElement ;
  name: string;
  price: number;
  stock: number;
  action: ReactElement;
}
const columns: ColumnDef<DataType>[] = [
  {
    header: "Photo",
    accessorKey: "Photo",
  },
  {
    header: "Name",
    accessorKey: "Name",
  },
  {
    header: "Price",
    accessorKey: "Price",
  },
  {
    header: "Stock",
    accessorKey: "Stock",
  },
  {
    header: "status",
    accessorKey: "status",
  },
];
const arr: DataType[] = [];

const Products = () => {
  const data = useState<DataType[]>(arr);
  const Table = useCallback(
    TableHoc<DataType>(columns, data, "dashboardProduct", "Products")
  , []);

  return (
    <div className="adminContainer">
      <AdminSidebar />
      <main>{Table()}</main>
      <Link to="/admin/products/new" className="button">
      <FaPlus />
      </Link>
    </div>
  );
};

export default Products;
