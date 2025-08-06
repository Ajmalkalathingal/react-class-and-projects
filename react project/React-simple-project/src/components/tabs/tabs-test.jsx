import { useState } from "react"
import './style.css'

const TabsTest = ({tabs,onChange}) => {

    const [currentData, setCurrentData] = useState("")

    const handleChangeContent = (currentIndex) => {
        setCurrentData(currentIndex)
        // onChange(currentIndex)

    }
    console.log(tabs)
    return <div className="">
        <div className="tabs">
        {tabs.map((data,index)=>(
            <div className={`tab-item ${currentData === index ? "active": ""}`} key={index} onClick={()=>handleChangeContent(index)}>{data.label}</div>
        ))}
        </div>
        <div className="">{tabs[currentData] && tabs[currentData].content }</div>
    </div>
}

export default TabsTest