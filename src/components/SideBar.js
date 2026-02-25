import { useSelector } from "react-redux"
import { Link } from "react-router-dom";

const SideBar = () => {

  const toggleMenu = useSelector(store=>store.app.isMenuOpen);

  if(!toggleMenu) return null;
  
  return (
    <div className='p-5 w-40 shadow-2xl bg-slate-100 '>
     <ul>
      <li><Link to="/">Home</Link></li>
      <li>Shorts</li>
      <li>Videos</li>
      <li>Live</li>
     </ul>
     <h1 className='font-bold pt-5'>You</h1>
     <ul>
      <li>History</li>
      <li>Playlists</li>
      <li>watch Later</li>
      <li>Liked Videos</li>
      <li>Downloads</li>
     </ul>
     <h1 className='font-bold pt-5'>Explore</h1>
     <ul>
      <li>Shopping</li>
      <li>Music</li>
      <li>Films</li>
      <li>Show More</li>
     </ul>
    </div>
  )
}

export default SideBar
