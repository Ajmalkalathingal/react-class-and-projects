import { useRef, useState } from "react"
import outSideClick from "."

const UseOutSideClick = () => {
    const [showContent,steShowContent] = useState(false)
    const ref = useRef()
    outSideClick(ref,()=> steShowContent(false))


    return <div className="">
        {
            showContent? <div ref={ref} className="">
                <h1>Show Content</h1>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quasi iure libero fugiat a perspiciatis quo omnis earum aperiam tempore error, architecto nesciunt cumque tempora illum officiis harum exercitationem eaque voluptas.</p>
            </div> : <button onClick={()=> steShowContent(true)}>show content</button>
        }
    </div>
}



export default UseOutSideClick