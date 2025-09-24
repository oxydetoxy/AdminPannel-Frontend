import React, { useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import type { ColumnDef } from "@tanstack/react-table";
import TableHoc from "../components/TableHoc";

interface DataType {
  avatar: React.ReactElement;
  name: string;
  email: string;
  gender: string;
  role: string;
  action: string;
}

const columns: ColumnDef<DataType>[] = [
  {
    header: "Avatar",
    accessorKey: "avatar",
  },
  {
    header: "Name",
    accessorKey: "name", 
  },
  {
    header: "Email",
    accessorKey: "email",
  },
  {
    header: "Role",
    accessorKey: "role",
  },
];

const arr: DataType[] = [];

const Customer = () => {
  const [data] = useState<DataType[]>(arr);

  
  const Table = TableHoc<DataType>(columns, data, "dashboard", "Customers");

  return (
    <div className="adminContainer">
      <AdminSidebar />
      <main>
       
       {Table()}
      </main>
    </div>
  );
};

export default Customer;
