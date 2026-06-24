import Home from "./Home"
import About from "./About"
import Contact from "./Contact"
import Homeclass from "./ClassComponents/Homeclass"
import Aboutclass from "./ClassComponents/Aboutclass"
import Contactclass from "./ClassComponents/Contactclass"
import Greeting from "./Greeting"




function App() {
  let name = "Chintu";
  let age = 23;
  return (
    <>
      <h1>Hello World</h1>
      <h2>Hello everyone now we are learning the react </h2>
      <Home />
      <Homeclass />

      <About /> 
      <Aboutclass />

      <Contact />
      <Contactclass />

      <Greeting n={name} a={age} favcol = "LightBlue"/>
      
    </>
  );
}
export default App;