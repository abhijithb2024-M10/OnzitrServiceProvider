import { useState } from "react";


function HomePage() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <h1 className="text-blue-600">Hello Home</h1>
      </div>
    </>
  );
}

export default HomePage;
