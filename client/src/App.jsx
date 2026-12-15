import "./App.css";
import HomePage from "./pages/HomePage";
import EditProductPage from "./pages/EditProductPage";
import CreateProductPage from "./pages/CreateProductPage";
import ViewProductPage from "./pages/ViewProductPage";
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/editproduct/:id" element={<EditProductPage/>}/>
      <Route path="/createproduct" element={<CreateProductPage/>}/>
      <Route path="/viewproduct/:id" element={<ViewProductPage/>}/>
    </Routes>
  </BrowserRouter>
}

export default App;
