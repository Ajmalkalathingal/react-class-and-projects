import TabsTest from "./tabs-test"
function RendomNote(){
    return <h1 className="">third tabs</h1>
}
const Tabs = () => {

    function handleChange(currentIndex){
        console.log(currentIndex)
    }

    const tab = [
        {
            label:"tab 1",
            content : <div className="">first tab</div>
        },
        {
            label:"tab 2",
            content : <div className="">second tab</div>
        },
        {
            label:"tab 1",
            content : RendomNote()
        }
    ]
    return <TabsTest tabs={tab} onChange={handleChange}/>
}

export default Tabs