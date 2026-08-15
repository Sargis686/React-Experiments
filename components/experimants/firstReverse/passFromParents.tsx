import { useState } from "react";

type Props= {
  sendDataToParent: (data:string) => void
  
  // sendDataToParent= const handleChild = (data: string) => {
  //   setDataFromChild(data);
  // };
}
//CHildComponent. sirum em qez  M...



 function CHildComponent() {
 
     const [dataFromChild, setDataFromChild] = useState<string|null>(null);

  const handleChild = (data: string) => {
    setDataFromChild(data);
  };

  
  return (
    <div>
      <h1>Child</h1>
      <p>data from Child{dataFromChild}</p>
      <ParentCompnent sendDataToParent={handleChild} />
    </div>
  );
}


export function ParentCompnent(props:Props) {

  return (
    <div>
      <h3>Parent</h3>
      <input
        placeholder="from Child..."
        onChange={(e) => props.sendDataToParent(e.target.value)}
      />
    </div>
  );
}  
