import { useState } from "react";

function MyText() {
  const [VariableT, setVariableT] = useState("")
  return (
    <div>
        <input placeholder="Escriba un texto" type="text" value={VariableT} onChange={(e)=>setVariableT(e.target.value)} />
        <p>Su texto es: {VariableT}</p>
    </div>
  );
}

export default MyText
