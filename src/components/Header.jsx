import { useState } from 'react';

const Header = () => {
  const [activeLinks, setActiveLinks] = useState(['home', 'anime']);

  const handleLinkClick = (link) => {
    if (activeLinks.includes(link)) {
      setActiveLinks(activeLinks.filter((l) => l !== link));
    } else {
      setActiveLinks([...activeLinks, link]);
    }
  };

  return (
    <div className="p-4 bg-slate-800 flex items-center justify-between">
      <div className="flex items-center">
        <h1 className="text-[40px] font-bold text-white px-7">Anonime</h1>
      </div>
      <nav className="flex items-center justify-center space-x-12">
        <a
          href="#"
          className={`text-gray-600 hover:text-white ${activeLinks.includes('home') ? 'text-white' : ''}`}
          onClick={() => handleLinkClick('home')}
        >
          Home
        </a>
        <a
          href="#"
          className={`text-gray-600 hover:text-white ${activeLinks.includes('anime') ? 'text-white' : ''}`}
          onClick={() => handleLinkClick('anime')}
        >
          List Anime
        </a>
      </nav>
      <div className="flex items-center">
        <input
          type="text"
          placeholder="Search anime or movie"
          className="p-5 px-8  text-white bg-slate-700 rounded-full w-[300px]"
        />
      </div>
    </div>
  );
};

export default Header;

