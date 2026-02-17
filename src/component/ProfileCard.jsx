import { useState } from "react";

export default function ProfileCard({
  id,
  name,
  role,
  skills,
  onDelete,
  onUpdate,
}) {
  const [likes, setLikes] = useState(0);
  const [showSkill, setShowSkill] = useState(true);

  function handleLike() {
    setLikes(likes + 1);
  }

  function toggleSkills() {
    setShowSkill((prev) => !prev);
  }

  function handleUpdate() {
    const newRole = window.prompt("Enter the role", role);
    if (!newRole) return;

    onUpdate({
      id,
      role: newRole,
    });
  }

  return (
    <article
      style={{ border: "1px solid #ddd", padding: 16, borderRadius: 12 }}
    >
      <h2>{name}</h2>
      <p>{role}</p>
      <div>
        <button onClick={toggleSkills}>
          {showSkill ? "Hide skills" : "Show skills"}
        </button>
      </div>

      {showSkill && (
        <ul>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      )}

      <div style={{ marginTop: 8 }}>
        <button onClick={handleLike}>Like</button>
        <span style={{ marginLeft: 8 }}>Likes: {likes}</span>
      </div>

      <div>
        <button onClick={() => onDelete(id)}>Delete</button>
      </div>

      <div>
        <button onClick={handleUpdate}>Update</button>
      </div>
    </article>
  );
}
