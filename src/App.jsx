import './App.css';
import { useContext } from "react";
import { ThemeContext } from './context/ThemeContext';
import { Card } from "./component/Card";
import backgroundDay from "./image/floor_wall4.png";
import backgroundNight from "./image/floor_wall5.png";
import chair from "./image/frog_chair-ezgif.com-compress-png.png";
import fireplaceDay from "./image/fireplaceDay.png";
import fireplaceNight from "./image/fireplaceNight.png";
import fire from "./image/Red_Bloom.png";
import windowDay from "./image/window_day.png";
import windowNight from "./image/window_night.png";
import lightOn from "./image/lights_on.png";
import lightOff from "./image/lights_off.png";
import sun from "./icons/sun.png";
import moon from "./icons/moon.png";
import nothing from "./image/literallyNothing.png";
//import snail from "./image/transponderSnail.png";
import padda from "./image/padda.png";
import table from "./image/table.png";
import teaSet from "./image/teaSet.png";

/*
      <button className="musicButton" type="button" >
        <img src={snail} alt="work" className="musicButton" />
      </button>
      {<img src={padda} alt="frog" className="frog" />}
*/
function App() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const windowTheme = theme === "day" ? windowDay : windowNight;
  const lightTheme = theme === "day" ? lightOff : lightOn;
  const fireTheme = theme === "day" ? nothing : fire;
  const fireplace = theme === "day" ? fireplaceDay : fireplaceNight;
  const sunMoonTheme = theme === "day" ? sun : moon;
  const backroom = theme === "day" ? backgroundDay : backgroundNight;
  return (


    <div className={`scene ${theme}`}>
      <button className="toggleButton" type="button" onClick={toggleTheme}>
        <img src={sunMoonTheme} alt="work" className="button-sun" />
      </button>


      <Card />
      <div className="wall-floor" >
        {<img src={backroom} className="roomBackground" alt="room background" />}
        {<img src={chair} alt="comfy chair" className="chair" />}
        {<img src={fireTheme} alt="fire" className="fire" />}
        {<img src={fireplace} alt="fireplace" className="fireplace" />}
        {<img src={windowTheme} alt="window" className="windowPicture" />}
        {<img src={lightTheme} alt="light" className="lights" />}
        {<img src={lightTheme} alt="light" className="lights" />}
        {<img src={table} alt="table" className="table" />}
        {<img src={teaSet} alt="tea set" className="teaSet" />}
        {<img src={padda} alt="frog" className="frog" />}
      </div>
    </div>
  );
}
export default App;
