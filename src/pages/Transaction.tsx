import React, { useCallback, useState, type ReactElement } from 'react'
import AdminSidebar from '../components/AdminSidebar'
import type { ColumnDef } from '@tanstack/react-table'
import TableHoc from '../components/TableHoc'

interface DataType{
  User:string,
  amount:number,
  discount:number,
  quantity:number,
  status:ReactElement,
  action:ReactElement
}
const columns :ColumnDef<DataType>[]=[
  {
    header:"User",
    accessorKey:"user"
  },
  {
    header:"amount",
    accessorKey:"amount"
  },
  {
    header:"discount",
    accessorKey:"discount"
  },
  {
    header:"quantity",
    accessorKey:"quantity"
  },
  {
    header:"status",
    accessorKey:"status"
  },
  {
    header:"action",
    accessorKey:"action"
  },


]
const arr: DataType[] = [];

const Transaction = () => {

  const [data]= useState<DataType[]>(arr);
  const Table = useCallback(
    TableHoc<DataType>(columns,data,"trnsactiondata","transaction",),
    [],
  )
  
  return (
   
    <div className="adminContainer">
    <AdminSidebar />
    <main> <Table /></main>
  
  </div>
  )
}

export default Transaction