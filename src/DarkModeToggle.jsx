import React,{useState} from 'react';
import './styles.css';

function DarkModeToggle(){
    const[darkMode,setDarkMode] = useState(false);
    return(
        <div className={`container ${darkMode ? 'dark-mode' :'light-mode'}`}>
            <h1>Dark Mode Toggle</h1>
            <div className="toggle-container">
                <span className="mode-text">
                    {darkMode ? 'Dark Mode' : 'Light Mode'}
                    </span>
                    <label className="switch">
                        <input type="checkbox"
                        checked={darkMode}
                        onChange={() => setDarkMode(!darkMode)}/>
                        <span className="slider"></span>
                        </label>
                        </div>
                </div>
    );
}
export default DarkModeToggle;