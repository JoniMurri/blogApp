import { Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/header";
import Posts from "./components/Post";
import AddPost from "./components/AddPost";

function App() {
  return (
    <>
      <div className="main">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Header />
                <Posts />
              </>
            }
          />
          <Route
            path="/add"
            element={
              <>
                <Header />
                <AddPost />
              </>
            }
          />
        </Routes>
      </div>
    </>
  );
}

export default App;
