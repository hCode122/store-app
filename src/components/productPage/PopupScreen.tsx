import { ReactElement } from "react"

interface ChildFormProp {
    children: ReactElement;
}



const PopupScreen = ({children} : ChildFormProp) => {

    return (
        <div className=" fixed overflow-hidden top-0 left-0 h-screen w-screen  bg-[rgba(0,0,0,0.7)] flex items-center justify-center">
            <div className="relative bg-[#a7a7a7]">
                {children}

            </div>
        </div>
    )
}

export default PopupScreen;