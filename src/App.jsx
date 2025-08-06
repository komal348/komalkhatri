import './App.css';


import Header from './component/Header';
import Footer from './component/Footer';
import Main from './component/Main/Main';
import Login from './component/Login.jsx';
import Register from './component/Register.jsx';

function App() {
  return (
   <>
      <Header />
  
        <Main />
        <Login />
        <Register />
   

      <Footer />
    </>
  );
}

export default App;
