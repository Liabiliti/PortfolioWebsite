import { useState } from "react";
import clsx from "clsx";
import { Plus, Minus } from "lucide-react"; // Import icons

const ContainerWithExtendedInfo = ({ subheading, paragraph, icon }) => {
    const [visible, setVisible] = useState(false);

    return (
        <div className="general-container bg-midnight_indigo w-full flex-col justify-start cursor-pointer h-fit">
            <div
                onClick={() => setVisible(!visible)}
                className="flex items-center justify-between gap-2"
            >
                <div className="flex items-center gap-2">
                    <div className="w-10 flex-shrink-0">{icon}</div>
                    <p className="sub-heading">{subheading}</p>
                </div>
                <div className="text-xl">
                    <div
                        onClick={() => setVisible(!visible)}
                        className={`transition-transform duration-300 ease-in-out cursor-pointer ${visible ? "rotate-45" : "rotate-0"}`}
                    >
                        <Plus color="#212842" size={20} />
                    </div>
                </div>
            </div>

            <div
                className={clsx(
                    "transition-all duration-500 ease-in-out overflow-hidden pb-1",
                    visible ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                )}
            >
                <hr className="mt-1 mb-2" />
                <p className="paragraph-text text-sm">{paragraph}</p>
            </div>
        </div>
    );
};

export default ContainerWithExtendedInfo;
