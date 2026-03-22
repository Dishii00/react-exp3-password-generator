import React, { useState } from "react";
function App() {
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState("");
  const generatePassword = () => {

    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";

    let newPassword = "";
    let length = 12;

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length);
      newPassword += chars[randomIndex];
    }
    setPassword(newPassword);
    checkStrength(newPassword);
  };
  const checkStrength = (pass) => {

  if (pass.length < 8) {
    setStrength("Weak ");
  }
  else if (
    /[A-Z]/.test(pass) &&
    /[a-z]/.test(pass) &&
    /[0-9]/.test(pass) &&
    /[!@#$%^&*()]/.test(pass)
  ) {
    setStrength("Strong ");
  }
  else {
    setStrength("Medium ⚠");
  }
};
  const copyPassword = () => {
  navigator.clipboard.writeText(password);
  alert("Password Copied!");
};
  const pastePassword = async () => {
    const text = await navigator.clipboard.readText();
    setPassword(text);
    checkStrength(text);
  };
return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Password Generator</h2>
       <input
        type="text"
        value={password}
        readOnly
        style={{ padding: "8px", width: "250px" }}
      />
      <br /><br />

      <button onClick={generatePassword}>Generate</button>
      <button onClick={copyPassword}>Copy</button>
      <button onClick={pastePassword}>Paste</button>

      <h3>{strength}</h3>
    </div>
  );
}
export default App;
