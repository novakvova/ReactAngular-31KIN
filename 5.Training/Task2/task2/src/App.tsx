import './App.css'
import {Route, Routes} from "react-router-dom";
import MainLayout from "./layouts/MainLayout.tsx";
import HomePage from "./pages/HomePage.tsx";
import AboutPage from "./pages/AboutPage.tsx";
import RegisterPage from "./pages/RegisterPage.tsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout/>}>
        <Route index element={<HomePage/>}/>
        <Route path={"about"} element={<AboutPage/>}/>
        <Route path={"register"} element={<RegisterPage/>}/>
      </Route>
    </Routes>
  )
}

export default App
