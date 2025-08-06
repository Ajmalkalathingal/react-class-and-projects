import { useLayoutEffect, useState } from "react"


const useWindowResize = () => {

    const [windowSize,setWindowSize] = useState({
        width:0,
        height:0
    })

    var dict = {
        person1: {
            Name: "Eric",
            Age: 23
        },
        person2: {
            Job: "Freelancer",
            Skills: "JavaScript"
        }
    };
    
    console.log(dict);
    
      
    const handleResize = () =>{
        setWindowSize({
            width: window.innerWidth,
            height : window.innerHeight
        })
    }

    useLayoutEffect(()=>{
        handleResize()

        window.addEventListener('resize',handleResize)

        return ()=>{
            window.removeEventListener('resize', handleResize)
        }
    },[])
    return {windowSize,dict}

}
export default useWindowResize