import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './component/Header';
import Footer from './component/Footer';
import Main from './component/Main/Main';
import Question from './component/Main/Question';
import { AuthProvider } from './Context/AuthContext';
function App() {
  return (
    <AuthProvider>
      <Header />
      <BrowserRouter>
        <Routes> 
          <Route path="/" element={<Main />} />
          <Route path="/questions/:id" element={< Question/>} />
          <Route path= "*"element={<h1 className='text-center text-2xt'>page not found</h1>} />
        </Routes>
      </BrowserRouter>
      <Footer />
      </AuthProvider>
   
  );
}

export default App;
