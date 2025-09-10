import PageMeta from "../../components/common/PageMeta"
import PageBreadcrumb from "../../components/common/PageBreadCrumb"
import ProductTable from "../../components/tables/BasicTables/ProductTable"
import { getProducts } from "../../api/tableHooks"
import { useEffect, useState } from "react"
import PopupScreen from "../../components/productPage/PopupScreen"
import AddForm from "../../components/productPage/AddForm"
import { Order } from "../../../types"
import PaginationComp from "../../components/myComps/Pagination/PaginationComp"
import UpdateForm from "../../components/productPage/UpdateForm"

export default function Products() {
    const [addForm, setAdd] = useState(false)
    const [upForm, setUp] = useState<number>()
    const [data, setData] = useState<Order[] | null>(null)
    const [currPage, setCurrentPage] = useState<number>(1)
    const [lastPage, setLastPage] = useState<number>(1)

    const fetchData = async () => {
        try {
          const response_data = await getProducts(currPage);
          setData(response_data.data);
          setLastPage(response_data.meta.last_page)
        } catch (error) {
          console.error('Failed to fetch products:', error);
        }
      };
    useEffect(() => {
       
          
          fetchData();
    }, [currPage])

    return(
        <>
            <PageMeta
            title="React.js Basic Tables Dashboard | TailAdmin - Next.js Admin Dashboard Template"
            description="This is React.js Basic Tables Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
            />
            <PageBreadcrumb pageTitle="Products Table" />
            {
                addForm && <PopupScreen >
                        <AddForm setAdd={setAdd} fetchData={fetchData} />
                    </PopupScreen>
            }
            {
                upForm && <PopupScreen>
                    <UpdateForm id={upForm} setUp={setUp} fetchData={fetchData} />
                </PopupScreen>
            }
            <div className="overflow-hidden ">
                <ProductTable data={data}  setUp={setUp} fetchData={fetchData}/>
                <div className="flex justify-between flex-1 ">
                    <button className="my-4 text-center bg-blue-600 hover:bg-blue-700 text-white rounded-md px-2 py-1 text-sm w-24 transition duration-200" onClick={() => setAdd(true)} >Add </button>


                                    <PaginationComp 
                    lastPage={lastPage} 
                    currPage={currPage} 
                    setPage={(page) => setCurrentPage(page)} 
                    className="my-4"
                    />
                </div>
            </div>
        </>
    )
}