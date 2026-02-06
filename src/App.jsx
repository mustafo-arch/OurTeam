import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Access from "./Pages/Access";
import Service from "./Pages/Service";

const App = () => {
  return (
    <div className="min-h-screen bg-[#222]">
      <Routes>
        <Route path="/" element={<Access />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/service" element={<Service />} />
      </Routes>
    </div>
  );
};

export default App;
