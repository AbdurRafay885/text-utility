import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
import About from './components/About';
import React, { useState } from 'react';
import Alert from './components/Alert';
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link,
  Routes
} from "react-router-dom";

function App() {
  const [mode, setMode] = useState('light')
  const [alert, setAlert] = useState(null)

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert(null)
    }, 3000);
  }


  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#042743';
      showAlert("Dark Mode Enabled!", "success");
      // document.title = "My-App txt - Dark Mode";
      // setInterval(() => {
      //   document.title = "Install it now!"
      // }, 2000);
    }
    else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light Mode Enabled!", "success");
      // document.title = "My-App txt - Light Mode";
    }
  }

  return (
    // JSX Starts here (HTML)
    <>
      {/* Passing as Props */}
      <Router>
        <Navbar title="My-App txt" mode={mode} toggleMode={toggleMode} />
        <Alert alert={alert} />
        <div className="container my-3">
          <Routes>
            <Route path="/about" element={<About mode={mode} />}>
            </Route>
            <Route path="/" element={<Textform showAlert={showAlert} heading="Try My-App txt now!" mode={mode} toggleMode={toggleMode} />}>
            </Route>
          </Routes>
        </div>
      </Router>
    </>
    // JSX Ends here
  );
}

export default App;
