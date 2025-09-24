import type { ColumnDef } from "@tanstack/react-table";
import TableHoc from "./TableHoc"

interface DataType {
  id: string;
  quantity: number;
  discount: number;
  amount: number;
  status: string;
}

const columns: ColumnDef<DataType>[] = [
  {
    header: "Id",
    accessorKey: "id",
  },
  {
    header: "Quantity",
    accessorKey: "quantity",
  },
  {
    header: "Discount",
    accessorKey: "discount",
  },
  {
    header: "Amount",
    accessorKey: "amount",
  },
  {
    header: "status",
    accessorKey: "status",
  },
];

const DashboardTable = ({data=[]}:{data:DataType[]}) => {
  return TableHoc<DataType>(columns, data, "transactionBox", "Top Transaction")();
};

export default DashboardTable;
