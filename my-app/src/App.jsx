import './App.css'
import TeamCard from './Components/TeamCard';
import Header from './Components/Header';
import TeamList from './Components/TeamList';
import Footer from './Components/Footer';

// JSX = jaascript mixed with html 
// component in code : a function that returns JSX (javascript + html)
function App (){
  //being App is the parent/root component then I will load my data
  //i.e data should be fetched on the parent component
  //data lives at the top of the treee ( " single source of truth i.e reduce data")
  //multiple data fetches in different component
// data once fetched can be shared to other components
  const title = "Meet OurTeam"
  const slogan = "The Best Team In the World!!"
  const teamMembers= [
    {id:1, Name: "Joseph Mbugua", role:"Techical Mentor"},
     {id:1, Name: "Joseph Mbugua", role:"Techical Mentor"},
      {id:1, Name: "Joseph Mbugua", role:"Techical Mentor"}
  ]

  return (
    // nest other component inside this jsx return
    // rule nest return inside a container (react fragments) <> </> or div/sematics
    //className is an attribute for element selection for css styling
              <div className="app">
              {/* // place components in the order of appearance */}
              {/* {/ to call a component us ethe component name inside the conntainer <component/>} */}
              {/* {share info from the poparent to chil is called prop drilling}
              {a prop is more of an attribute for a component} */}
              <TeamCard/>
              <Header title={title} subtitle={slogan}/>
              <TeamList teamMembers = {teamMembers}/>
              <Footer/>
              </div>

  )
}


export default App