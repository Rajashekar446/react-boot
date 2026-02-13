import { useState } from "react";

export default function AddPersonForm({ onAddPerson }) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [skillsText, setSkillsText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const skillsTextArray = skillsText
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);

    onAddPerson({
      name,
      role,
      skills: skillsTextArray,
    });

    setName("");
    setRole("");
    setSkillsText("");

    console.log("Hello in Add Person Form");
  }
  return (
    <form
      onSubmit={handleSubmit}
      style={{
        border: "1px solid #ccc",
        padding: 16,
        borderRadius: 12,
        marginBottom: 16,
      }}
    >
      <h2>Add a new person</h2>

      <div style={{ marginBottom: 8 }}>
        <label>
          Name:{" "}
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Teja"
          />
        </label>
      </div>

      <div style={{ marginBottom: 8 }}>
        <label>
          Role:{" "}
          <input
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="e.g. React Developer"
          />
        </label>
      </div>

      <div style={{ marginBottom: 8 }}>
        <label>
          Skills (comma separated):{" "}
          <input
            value={skillsText}
            onChange={(e) => setSkillsText(e.target.value)}
            placeholder="React, TypeScript, Tailwind"
          />
        </label>
      </div>

      <button type="submit">Add Person</button>
    </form>
  );
}
