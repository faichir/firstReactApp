import "./App.css";
import Header from "./Components/Header";
import TeamList from "./Components/TeamList";
import Footer from "./Components/Footer";
import AnotherComponent from "./Components/AnotherComponent";

function App() {
  const title = "Meet Our Team";
  const slogan = "The Best Team In the World!!";

  const teamMembers = [
    { id: 1, name: "Joseph Mbugua", role: "Technical Mentor" },
    { id: 2, name: "Faith Chirchir", role: "Frontend Developer" },
    { id: 3, name: "Alex Kamau", role: "Backend Developer" },
  ];

  return (
    <div className="app">
      <Header title={title} subtitle={slogan} />
      <TeamList teamMembers={teamMembers} />
      <Footer />
      <AnotherComponent />
    </div>
  );
}

export default App;