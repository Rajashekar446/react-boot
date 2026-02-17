import { useEffect, useState } from "react";
import "./App.css";
import ProfileCard from "./component/ProfileCard";
import { people as initialPeople } from "./data/people.js";
import AddPersonForm from "./component/AddPersonForm.jsx";
function App() {
  const [people, setPeople] = useState(() => {
    const saved = localStorage.getItem("people");
    return saved ? JSON.parse(saved) : initialPeople;
  });

  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    localStorage.setItem("people", JSON.stringify(people));
  }, [people]);

  const filteredPeople = people.filter((person) => {
    const query = searchText.toLowerCase();
    return (
      person.name.toLowerCase().includes(query) ||
      person.role.toLowerCase().includes(query)
    );
  });

  function handleNewPerson(personData) {
    const newPerson = {
      id: Date.now(),
      ...personData,
    };
    setPeople((prev) => [...prev, newPerson]);
  }

  function handleDeletePerson(personId) {
    setPeople((prev) => prev.filter((person) => person.id !== personId));
  }

  function handleUpdatePerson(updatedPerson) {
    setPeople((prev) =>
      prev.map((person) =>
        person.id === updatedPerson.id
          ? { ...person, ...updatedPerson }
          : person,
      ),
    );
  }

  return (
    <div style={{ fontFamily: "system-ui", padding: 16 }}>
      <h1>React Bootcamp</h1>

      <input
        placeholder="search by name or role"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        style={{ marginBottom: 16, padding: 8, width: "100%", maxWidth: 320 }}
      />
      <AddPersonForm onAddPerson={handleNewPerson} />

      {/* Display profiles or persons */}
      {filteredPeople.map((person) => (
        <ProfileCard
          key={person.id}
          id={person.id}
          name={person.name}
          role={person.role}
          skills={person.skills}
          onDelete={handleDeletePerson}
          onUpdate={handleUpdatePerson}
        />
      ))}
    </div>
  );
}
export default App;
