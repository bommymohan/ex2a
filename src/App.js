import React from "react";
function App() {
  const fruits = ["Apple", "Banana", "Cherry"];
  return (
    <div>
      <h2>Fruit List</h2>
      <ul>
        {fruits.map((fruit) => (
          <li key={fruit}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;   
