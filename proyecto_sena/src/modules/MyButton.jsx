import { useState } from "react";


function MyButton() {
  const [Variable, funcionVariable] = useState(0)
  //funcionVariable(Variable + 1)
  return (
    <div>
    <button onClick={()=>funcionVariable(Variable + 1)}>
      Click si a Messi le regalan todo
    </button>
    <p>{Variable}</p>
    </div>
  );
}


export default  MyButton 