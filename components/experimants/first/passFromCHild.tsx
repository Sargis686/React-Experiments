import { useState } from "react";

type Props= {
  sendDataToParent: (data:string) => void
}
//  xndiry vor  child ic data a poxancvum parent u do ->petka parent ic childm poxances

function ParentCompnent() {
  const [dataFromChild, setDataFromChild] = useState<string|null>(null);

  const handleChild = (data: string) => {
    setDataFromChild(data);
  };
  
  return (
    <div>
      <h1>Parent</h1>
      <p>data from Child{dataFromChild}</p>
      <CHildComponent sendDataToParent={handleChild} />
    </div>
  );
}
//galsia info ubdata a linum f() from child
function CHildComponent(props:Props) {
  return (
    <div>
      <h3>Child</h3>
      <input
        placeholder="from Child..."
        onChange={(e) => props.sendDataToParent(e.target.value)}
      />
    
    </div>
  );
}
