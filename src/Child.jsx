import React, { forwardRef, useImperativeHandle } from "react";
const Child = forwardRef((props, ref) => {
  const bringWater = (tableNumber) => {
    console.log(`Bringing water to table ${tableNumber}`);
  };
  useImperativeHandle(ref, () => ({
    bringWater,
  }));
  return (
    <div>
      <h3>Waiter (Child)</h3>
    </div>
  );
});

export default Child;
