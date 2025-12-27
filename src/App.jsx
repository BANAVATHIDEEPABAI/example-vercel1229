import { useEffect } from "react";

function App() {
  useEffect(() => {
    // This is where your fetch code goes
    fetch("/api/hello")
      .then(res => res.json())
      .then(data => console.log(data));
  }, []);

  return (
    <div>
      <h1>React + Vercel API Example</h1>
    </div>
  );
}

export default App;
