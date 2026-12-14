import { useState } from "react";

export default function AddProjectForm({ onAddProject }) {
  const [form, setForm] = useState({ title: "", category: "Branding", description: "", image: "" });

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title || !form.description) return;
    onAddProject({
      ...form,
      image: form.image || `https://picsum.photos/400/250?random=${Date.now()}`
    });
    setForm({ title: "", category: "Branding", description: "", image: "" });
  }

  return (
    <form className="add-form" id="add" onSubmit={handleSubmit}>
      <h2>Add New Project</h2>
      <input placeholder="Project Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
      <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
        <option>Branding</option>
        <option>Web App</option>
        <option>E-commerce</option>
        <option>Mobile</option>
      </select>
      <input placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required />
      <input placeholder="Image URL (optional)" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} />
      <button type="submit">Add Project +</button>
    </form>
  );
}