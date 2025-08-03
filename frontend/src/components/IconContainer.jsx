import { useState } from "react";
import clsx from "clsx";

const IconContainer = ({ name, icon }) => {
    // const [visible, setVisible] = useState(false)

    return (
        <div className="h-fit w-fit">
            <div className="container general-container bg-midnight_indigo w-14 h-14 flex justify-items-center cursor-pointer">
                {icon}
            </div>
            <div className="flex mt-1 justify-center">
                <p className="paragraph-text text-center w-14">{name}</p>
            </div>
        </div>
    )
}

export default IconContainer;