import React, { useRef } from "react";
import Child from "./Child";
export default function Parent() {
  const childRef = useRef();
  const callChildFunction = () => {
    childRef.current.bringWater(3);
  };
  return (
    <div>
      <h2>Restaurant Manager (Parent)</h2>
      <button onClick={callChildFunction}>Ask Waiter to Bring Water</button>
      <Child ref={childRef} />
    </div>
  );
}
