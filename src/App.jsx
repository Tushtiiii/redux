import { Header } from "./Components";
import { Outlet } from "react-router-dom";
import './index.css';
import './App.css';

function App() {

  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}

export default App;
