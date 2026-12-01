import './App.css'
import {Route, Routes} from "react-router-dom";
import HomePage from "./pages/HomePage.tsx";
import AboutPage from "./pages/AboutPage.tsx";

function App() {

  return (
    <>
      <Routes>
        <Route path="/">
          <Route index element={<HomePage/>}/>
          <Route path={"about"} element={<AboutPage/>}/>
        </Route>
      </Routes>
    </>
  )
}

export default App
