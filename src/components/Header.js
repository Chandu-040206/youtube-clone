import { useDispatch, useSelector } from "react-redux";
import {PROFILE_LOGO,YOUTUBE_SEARCH_API,YOUTUBR_LOGO,} from "../utils/constants";
import { toggleMenu } from "../utils/appSlice";
import { useEffect, useState } from "react";
import { cacheResults } from "../utils/searchSlice";

const Header = () => {

  const dispatch = useDispatch();

  const searchCache = useSelector(store=>store.search);

  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleMenu = () => {
    dispatch(toggleMenu());
  };

 const getSearchSuggestions = async () => { 
    const data = await fetch(YOUTUBE_SEARCH_API + searchQuery); 
    const json = await data.json(); 
    setSuggestions(json[1]);
    dispatch(cacheResults({
      [searchQuery] : json[1]
    }));
  };

  useEffect(() => {
    const timer = setTimeout(()=>{
      if(searchCache[searchQuery]){
        setSuggestions(searchCache[searchQuery]);
      }
      else{
        getSearchSuggestions();
      }
    },200)
    return () => clearTimeout(timer);
  }, [searchQuery]);

  return (
    <div className="flex items-center justify-between px-4 py-2 sticky top-0 bg-white z-50">
      {/* LEFT */}
      <div className="flex items-center gap-4">
        <div className="text-2xl cursor-pointer" onClick={handleMenu}>
          ☰
        </div>
        <a href="/">
          <img alt="logo" className="h-14 cursor-pointer" src={YOUTUBR_LOGO} />
        </a>
      </div>

      {/* CENTER */}
      <div className="flex items-center w-1/2 max-w-2xl relative">
        <input
          type="text"
          placeholder="Search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          className="w-full border border-gray-300 px-6 py-2 rounded-l-full focus:outline-none focus:border-blue-500"
        />

        <button className="border border-gray-300 px-5 py-2 rounded-r-full hover:bg-gray-200">
          🔍
        </button>

        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute top-full left-0 mt-1 bg-white w-11/12 rounded-xl shadow-lg border border-gray-200 z-50">
            <ul className="py-2">
              {suggestions.map((s) => (
                <li
                  key={s}
                  className="px-4 py-2 hover:bg-gray-200 flex items-center gap-3 cursor-pointer"
                  onMouseDown={() => setSearchQuery(s)}
                >
                  🔍 {s}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4 mr-8">
        <img
          alt="profile"
          className="h-8 w-8 rounded-full cursor-pointer"
          src={PROFILE_LOGO}
        />
      </div>
    </div>
  );
};

export default Header;