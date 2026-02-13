import { useState } from "react";

export default function ProfileCard({ name, role, skills }) {
  // const name = "Raj";
  // const role = "React Learner";
  // const skills = ["JSX", "Components", "Vite"];

  const [likes, setLikes] = useState(0);
  const [showSkill, setShowSkill] = useState(true);
  function sayHi() {
    alert(`Hi ${name}`);
  }

  function handleLike() {
    setLikes(likes + 1);
  }

  return (
    <article
      style={{ border: "1px solid #ddd", padding: 16, borderRadius: 12 }}
    >
      <h2>{name}</h2>
      <p>{role}</p>
      <ul>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>{" "}
      <button onClick={sayHi}>Say Hi!</button>
      <div style={{ marginTop: 8 }}>
        <button onClick={handleLike}>Like</button>
        <span style={{ marginLeft: 8 }}>Likes: {likes}</span>
      </div>
    </article>
  );
}
