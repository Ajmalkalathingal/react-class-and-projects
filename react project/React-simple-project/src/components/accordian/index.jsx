import { useState } from "react";
import data from "./data";

const Accordian = () => {
  const [selected, setSelected] = useState(null);
  const [multisection, setMultisection] = useState(false);
  const [mutiple, setMultiple] = useState([]);
//   console.log(multisection);

  const handleSingleItem = (id) => {
    // console.log(id);
    setSelected(selected === id ? null : id);
  };

  const handleMultipleSelection = (selecteId) => {
    const copymultipleItem = [...mutiple];
    let findIndexOfCurrent = copymultipleItem.indexOf(selecteId);
    console.log(findIndexOfCurrent,'index of current item')

    if (findIndexOfCurrent === -1) copymultipleItem.push(selecteId);
    else copymultipleItem.splice(findIndexOfCurrent,1);
    setMultiple(copymultipleItem);
};
console.log(mutiple);
  return (
    <>
      <div className="wrapper">
        <button onClick={() => setMultisection(!multisection)}>
          click multiselection
        </button>
        <div className="accordian">
          {data && data.length > 0 ? (
            data.map((dataItem, index) => (
              <div
                key={index}
                className="title"
                onClick={
                  multisection
                    ?()=> handleMultipleSelection(dataItem.id)
                    :()=> handleSingleItem(dataItem.id)
                }
              >
                <h2>{dataItem.question}</h2>
                {selected === dataItem.id || mutiple.indexOf(dataItem.id) != -1? <p>{dataItem.answer}</p> : null}
                <span>+</span>
              </div>
            ))
          ) : (
            <div>No data found</div>
          )}
        </div>
      </div>
    </>
  );
};

export default Accordian;
