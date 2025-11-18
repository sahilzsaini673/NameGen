import React from "react";
import "../css/feed.css";
import { useNavigate } from "react-router-dom";
import { House, Earth, Search, Brain, CirclePlus, CircleUserRound, CircleQuestionMark, Phone } from "lucide-react";

const LeftSidebar = () => {
  const menu = [
    { name: "Home", logo: <House /> },
    { name: "Explore", logo: <Earth /> },
    { name: "Search", logo: <Search /> },
    { name: "Chat", logo: <Brain /> },
    { name: "Create", logo: <CirclePlus/> },
    { name: "Profile", logo: <CircleUserRound/> },
    { name: "Help", logo: <CircleQuestionMark/> },
    { name: "Contact", logo: <Phone/> },
    { name: "", logo: "" },
    { name: "", logo: "" },
    { name: "", logo: "" },
  ];

  const navigate = useNavigate();

  const click = (link) =>{
    navigate(`/${link}`);
  }

  const logOut = () => {
    localStorage.removeItem("token");
    navigate('/login');
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">NG</div>
      {menu.map((item, index) => (
        <div onClick={() => click(item.name)} className="sidebar-item" key={index}>
          <div className="sidebar-item-logo">{item.logo}</div>
          <div className="sidebar-item-name">{item.name}</div>
        </div>
      ))}
      <div className="post-btn-logo" onClick={logOut}>🔓</div>
      <button className="post-btn" onClick={logOut}>Log Out</button>
    </aside>
  );
};

export default LeftSidebar;
