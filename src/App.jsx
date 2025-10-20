import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <div className="navbar">
    <div className="logo"><i>TINYURL</i></div>

    <div className="nav-right">
      <a href="#">My URLs</a>
      <a href="#">Plans</a>
      <a href="#">Blog</a>
       
      <div className="dropdown">
        <a href="#">Features ▾</a>
        <div className="dropdown-content">
          <a href="#">Link Management</a>
          <a href="#">Branded & Customized Link</a>
          <a href="#">Custom Branded Domain</a>
          <a href="#">Campaign Monitoring & Analytics</a>
          <a href="#">How It Works</a>
          <a href="#">About URL</a>
        </div>
      </div>
      <a href="#">Sign Up</a>
      <a href="#">Sign In</a>
    </div>
  </div>

  <div className="url-shortener">
    <h3>Shorten a long URL</h3>
    <input type="text" className="input-url" placeholder="Enter long URL here"/>
    
    <div className="customize-section">
      <label>Customize your link:</label>
      <div className="customize-inputs">

        <div className="dropdown domain-dropdown">
          <div className="domain">tinyurl.com/</div>
          <div className="dropdown-content">
            <a href="#">Add Domain</a>
          </div>
        </div>
        <input type="text" className="input-alias" placeholder="Enter alias"/>
      </div>
    </div>

    <button className="shorten-btn" onclick="shortenURL()">Shorten URL</button>

    <div className="terms">
      By clicking Shorten URL, you agree to our <a href="#">Terms of Service</a>.
    </div>
  </div>
    </>
  )
}

export default App
