import { useState } from "react";
import clsx from "clsx";
import { Plus, Minus } from "lucide-react"

function get_month_difference_from_strings(dateStr1, dateStr2) {
    const date1 = new Date(dateStr1 + " 1");
    const date2 = new Date(dateStr2 + " 1");

    // Defensive check for invalid dates
    if (isNaN(date1) || isNaN(date2)) return "Invalid date";

    let months = (date2.getFullYear() - date1.getFullYear()) * 12;
    months -= date1.getMonth();
    months += date2.getMonth();

    if (months <= 0) return "less than a month";
    if (months === 1) return "1 month";
    return `${months} months`;
}

const ExperienceContainerWithExtendedInfo = ({ subheading, paragraph, company, date1, date2, location, jobtype, dot_points, icon }) => {
    const [visible, setVisible] = useState(false)

    return (

        <div className="general-container bg-midnight_indigo w-full flex-col justify-start cursor-pointer h-fit">
            <div onClick={() => setVisible(!visible)} className="flex w-full items-center gap-2">
                <div className="w-10 flex-shrink-0">
                    {icon}
                </div>
                <div className="flex-grow">
                    <p className="sub-heading">{subheading}</p>
                    <p className="paragraph-text">{company}</p>
                </div>
                {/* <div >{visible ? <Minus size={18}/> : <Plus size={18}/>}</div> */}
                <div
                    onClick={() => setVisible(!visible)}
                    className={`transition-transform duration-300 ease-in-out cursor-pointer ${visible ? "rotate-45" : "rotate-0"}`}
                >
                    <Plus color="#212842" size={20} />
                </div>
            </div>

            <div
                className={clsx(
                    "transition-all duration-500 ease-in-out overflow-hidden pb-1",
                    visible ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
                )}
            >
                <hr className="mt-1 mb-2"></hr>
                <div className="h-fit">
                    <div className="flex-col">
                        <p className="paragraph-text text-sm">{date1} - {date2} | {get_month_difference_from_strings(date1, date2)}</p>
                        <p className="paragraph-text text-sm">{location} | {jobtype}</p>
                        <ul className="pl-5">
                            {dot_points.map((item, index) => (
                                <li key={index} className="custom-list-disc paragraph-text text-sm">{item}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ExperienceContainerWithExtendedInfo;