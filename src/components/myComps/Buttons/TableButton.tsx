import { MouseEventHandler } from "react";

interface TableButtonProps {
    imgSrc: string;
    clickEvnt?: MouseEventHandler<HTMLDivElement>
}

const TableButton = ({imgSrc, clickEvnt} : TableButtonProps) => {
    return (
        <div onClick={clickEvnt} className="flex items-center justify-center rounded-full hover:bg-gray-200 transition duration-200 p-2 cursor-pointer">
            <img src={imgSrc} className="w-6"  />            
        </div>
    )
}

export default TableButton;