import { useState } from "react";

function NameForm() {
  const [name, setName] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    setSubmittedName(name); // save submitted name
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", textAlign: "center" }}>
      <h2>Name Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "8px", width: "80%", marginBottom: "10px" }}
        />
        <br />
        <button
          type="submit"
          style={{
            padding: "8px 15px",
            backgroundColor: "#646cff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </form>

      {/* Display submitted name */}
      {submittedName && (
        <p style={{ marginTop: "20px", fontSize: "18px" }}>
          You entered: <strong>{submittedName}</strong>
        </p>
      )}
    </div>
  );
}

export default NameForm;
