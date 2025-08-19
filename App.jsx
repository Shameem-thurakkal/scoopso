// App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Hero from './Components/Hero';
import Stores from './Components/Stores';
import ScoopsoStory from './Components/ScoopsoStory';
import Layout from './Components/Layout'; // Import layout
import Contact from './Components/Contact';
import CareerPage from './Components/CareerPage';
import Blog from './Components/Blog';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Hero />} />
          <Route path="stores" element={<Stores />} />
          <Route path="Scoopsostory" element={<ScoopsoStory />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/career" element={<CareerPage />} />
          <Route path="/blog" element={<Blog />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
