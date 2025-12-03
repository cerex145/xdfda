import { BrowserRouter, Route, Routes } from "react-router"
import RootLayout from './layouts/RootLayout';
import Home from './pages/Home';
import Entities from './pages/Entities';
import Contact from './pages/Contact';
function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}></Route>
        <Route path="/" element={<Home />} />
        <Route path="character" element={<Entities />} />
        <Route path="/contact" element={<Contact />} />



      </Routes>
    </BrowserRouter>
  )
}

export default App
