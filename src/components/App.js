import { Route, Routes } from "react-router-dom"
import Header from "./Header";
import Login from "./login";
import MovieList from "./movieList";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/movies" element={<MovieList />} />
        <Route path="/" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;
