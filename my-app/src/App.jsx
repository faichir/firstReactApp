import { useState } from "react";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import ProjectList from "./Components/ProjectList";
import AddProjectForm from "./Components/AddProjectForm";
import SearchBar from "./Components/SearchBar";
import "./App.css";

const initialProjects = [
  { id: 1, title: "Nairobi Coffee Brand", category: "Branding", description: "Complete brand identity for a coffee startup.", image: "https://picsum.photos/400/250?random=1" },
  { id: 2, title: "Fintech Dashboard", category: "Web App", description: "Modern dashboard for tracking payments.", image: "https://picsum.photos/400/250?random=2" },
  { id: 3, title: "Fashion E-commerce", category: "E-commerce", description: "Online store with checkout and filters.", image: "https://picsum.photos/400/250?random=3" },
  { id: 4, title: "Travel App UI", category: "Mobile", description: "Mobile UI for booking trips in Kenya.", image: "https://picsum.photos/400/250?random=4" },
  { id: 5, title: "Agency Portfolio", category: "Branding", description: "Portfolio site for a creative agency.", image: "https://picsum.photos/400/250?random=5" },
  { id: 6, title: "Restaurant Website", category: "Web App", description: "Menu, booking and gallery website.", image: "https://picsum.photos/400/250?random=6" },
];

export default function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // EVENT HANDLING: Add new project from form
  function handleAddProject(newProject) {
    setProjects(prev => [{ id: Date.now(), ...newProject }, ...prev]);
  }

  // EVENT HANDLING: Delete project
  function handleDeleteProject(id) {
    setProjects(prev => prev.filter(p => p.id !== id));
  }

  // FILTER + SEARCH (State Management)
  const filtered = projects.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">
      <Header />
      <main>
        <section className="hero">
          <h1>We Build <span>Bold Digital Experiences</span></h1>
          <p>A creative agency showcasing our best work. Search projects, filter by category, or add your own.</p>
        </section>

        <SearchBar search={search} setSearch={setSearch} category={category} setCategory={setCategory} />

        <AddProjectForm onAddProject={handleAddProject} />

        <ProjectList projects={filtered} onDelete={handleDeleteProject} />
      </main>
      <Footer />
    </div>
  );
}