import {Link} from "react-router-dom";

export default function Navbar() {
  return (
    <div>
      <Link to="/Home">Home</Link>
      <br></br>
      <br></br>
      <Link to="/About">About</Link>
      <br></br>
      <br></br>
      <Link to="/Contact">Contact</Link>
      <br></br>
      <br></br>

    </div>
  )
}
