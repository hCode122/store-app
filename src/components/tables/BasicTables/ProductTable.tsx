import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../ui/table";

import { removeProduct } from "../../../api/tableHooks"; 
import TableButton from "../../myComps/Buttons/TableButton";

import  PencilIcon  from "../../../icons/pencil.svg";
import  TrashBinIcon  from "../../../icons/trash.svg";
import {Order} from "../../../../types"
import { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import ConfirmDialog from "../../myComps/misc/ConfirmDialog";


interface TableProps {
  data: Order[] | null;
  setUp: Dispatch<SetStateAction<number | undefined>>;
  fetchData: Function
}

export default function ProductTable({data, setUp, fetchData} : TableProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState<string>('');

  const handleDelete = async (id : string) => {
    try {
      await removeProduct(id);
      fetchData()
      console.log('Product deleted successfully');
    } catch (error) {
      console.error('Delete failed:', error);
    } finally {
      setIsDeleting('');
      setIsDialogOpen(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03] overflow-auto max-h-[70%]">
      <div className="max-w-full overflow-auto">
      <ConfirmDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onConfirm={() => handleDelete(isDeleting)}
        title="Delete Product"
        message="Are you sure you want to delete this product? This action cannot be undone."
      />
        <Table>
          {/* Table Header */}
          <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
            <TableRow>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Name
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Price
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Discounted
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Discount
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Price after discount
              </TableCell>
           
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                <></>
              </TableCell>
            </TableRow>
          </TableHeader>

          {/* Table Body */}
          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05] overflow-y-auto">
            {data?.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="px-5 py-4 sm:px-6 text-start overflow-hidden">
           
                      {product.name}
            
                </TableCell>
                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                  {product.price}
                </TableCell>
                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                  {product.has_discount == '1' ? "Yes" : "No"}
                </TableCell>
                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                  {product.discount}
                </TableCell>
                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                  {product.price  -(product.price * product.discount) / 100}
                </TableCell>
                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                  <div className="flex">
                    <TableButton clickEvnt={() => setUp(product.id)} imgSrc={PencilIcon} />
                    <TableButton clickEvnt={() => {setIsDialogOpen(true); setIsDeleting(product.id.toString())}} imgSrc={TrashBinIcon} />
                  </div>
              

                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
