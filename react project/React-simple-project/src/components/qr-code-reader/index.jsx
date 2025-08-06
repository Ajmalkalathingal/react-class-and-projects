import { useState } from "react";
import QRCode from "react-qr-code";
const GenerateQrCode = () => {

    const [inputValue, setInputValue] = useState('')
    const [getqurcode, setGetQrCode] = useState('')
    const handleGenerate = () => {

        setGetQrCode(inputValue)
        setInputValue("")

    }
    return <>
    <div className="">
        <div className="">
            <p>Generate qr code</p>
            <input type="text" value={inputValue} onChange={(e) =>{setInputValue(e.target.value)}} />
            <button onClick={handleGenerate}>generate</button>

            <div className="">
            <QRCode value={getqurcode}/>
            </div>
        </div>
    </div>
    </>
}

export default GenerateQrCode