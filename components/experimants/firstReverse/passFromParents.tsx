import { useState } from "react";

type Props= {
  sendDataToParent: (data:string) => void
}
//  xndiry vor  child ic data a poxancvum parent u do ->petka parent ic childm poxances
//data from child go to parent  frpm chidl throth typing the input
 function ParentCompnent(props:Props) {

 
  
  return (
    <div>
      <h1>Parent</h1>
        <input
        placeholder="from Child..."
        onChange={(e) => props.sendDataToParent(e.target.value)}
      />
    </div>
  );
}
//galsia info ubdata a linum f() from child
  export function CHildComponent() {
    const [dataFromChild, setDataFromChild] = useState<string|null>(null);
 const handleChild = (data: string) => {
    setDataFromChild(data);
  };
  return (
    <div>
      <h3>Child</h3>
    
      <p>data from Child{dataFromChild}</p>
      <ParentCompnent sendDataToParent={handleChild} />
    
    </div>
  );
}
