import { useState } from "react";

export default function Calculator() {
  const [display, setDisplay] = useState("0");

  const handleNumber = (num) => {
    setDisplay((prev) => (prev === "0" ? String(num) : prev + num));
  };

  const handleOperator = (op) => {
    setDisplay((prev) => prev + op);
  };

  const handleEquals = () => {
    try {
      setDisplay(String(eval(display)));
    } catch {
      setDisplay("Error");
    }
  };

  const handleClear = () => {
    setDisplay("0");
  };

  const handleE = () => {
    setDisplay((prev) => prev + "E");
  };

  return (
    <div style={{ width: 220, margin: "80px auto", fontFamily: "monospace" }}>
      <input
        data-testid="display"
        readOnly
        value={display}
        style={{ width: "100%", fontSize: 24, textAlign: "right", marginBottom: 8, padding: 4 }}
      />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 4 }}>
        {[7, 8, 9, "/", 4, 5, 6, "*", 1, 2, 3, "-", 0, "E", "=", "+"].map((btn) => (
          <button
            key={btn}
            data-testid={`btn-${btn}`}
            onClick={() => {
              if (typeof btn === "number") handleNumber(String(btn));
              else if (btn === "=") handleEquals();
              else if (btn === "E") handleE();
              else handleOperator(btn);
            }}
            style={{ padding: "12px 0", fontSize: 18, cursor: "pointer" }}
          >
            {btn}
          </button>
        ))}
        <button
          data-testid="btn-C"
          onClick={handleClear}
          style={{ gridColumn: "span 4", padding: 12, fontSize: 18, cursor: "pointer", background: "#f66", color: "white" }}
        >
          C
        </button>
      </div>
    </div>
  );
}