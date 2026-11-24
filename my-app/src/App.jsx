import "./App.css";
import TeamCard from "./Components/TeamCard";
import Header from "./Components/Header";
import TeamList from "./Components/TeamList";
import Footer from "./Components/Footer";
import AnotherComponent from "./Components/AnotherComponent";

// JSX = jaascript mixed with html
// component in code : a function that returns JSX (javascript + html)
function App() {
  //being App is the parent/root component then I will load my data
  //i.e data should be fetched on the parent component
  //data lives at the top of the treee ( " single source of truth i.e reduce data")
  //multiple data fetches in different component
  // data once fetched can be shared to other components
  const title = "Meet OurTeam";
  const slogan = "The Best Team In the World!!";
  const teamMembers = [
    { id: 1, Name: "Joseph Mbugua", role: "Techical Mentor" },
    { id: 1, Name: "Joseph Mbugua", role: "Techical Mentor" },
    { id: 1, Name: "Joseph Mbugua", role: "Techical Mentor" },
  ];

  return (
    <div className="app">
      <TeamCard />
      <Header title={title} subtitle={slogan} />
      <TeamList teamMembers={teamMembers} />
      <Footer />
      <AnotherComponent />
    </div>
  );
}

export default App;
