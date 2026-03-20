import { useState, useRef } from "react";

function Widget({ title }) {
  const [controlledValue, setControlledValue] = useState("");
  const uncontrolledRef = useRef();

  const handleUncontrolledSubmit = () => {
    alert("Uncontrolled Input Value: " + uncontrolledRef.current.value);
  };

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-semibold mb-4">{title}</h2>

      {/* Controlled Input */}
      <div className="mb-4">
        <label className="mr-2">Controlled Input</label>
        <input
          type="text"
          value={controlledValue}
          onChange={(e) => setControlledValue(e.target.value)}
          placeholder="Type here..."
          className="border px-2 py-1"
        />
      </div>

      <p className="mb-4">
        Live Value: {controlledValue}
      </p>

      {/* Uncontrolled Input */}
      <div>
        <label className="mr-2">Uncontrolled Input</label>
        <input
          type="text"
          ref={uncontrolledRef}
          placeholder="Type here..."
          className="border px-2 py-1 mr-2"
        />
        <button
          onClick={handleUncontrolledSubmit}
          className="border px-3 py-1"
        >
          Show Value
        </button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">
        React Controlled vs Uncontrolled Inputs
      </h1>

      <Widget title="Widget 1" />
      <Widget title="Widget 2" />
    </div>
  );
}
