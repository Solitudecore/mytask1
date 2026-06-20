import logo from "./logo.svg";
import "./App.css";
import Navi from "./components/Navi";
import Sidebar from "./components/Sidebar";
import Main from "./components/Main";
import "./components/Style.css";

function App() {
  return (
    <div className="app">
      <Sidebar />

      <div className="content">
      

        <Navi />

        <Main />
      </div>
    </div>
  );
}

export default App;
