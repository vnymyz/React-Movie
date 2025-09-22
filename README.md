# Notes Movie App

Saya membuat website ini untuk belajar menggunakan React JS. Kurang lebih website ini mengambil API yang sudah ada dan menghubungkan pada bagian frontend yaitu React JS. Dibawah ini hanya catatan saya untuk step by step membuat ini.

## Setup React JS

```bash
# untuk membuat project React
npm create vite@latest

Tulis nama Project React nya

pilih React

pilih Javascript
```

```bash
# jika sudah membuat project react
# install semua dependencies untuk menjalankan website
npm install

# jalankan website
npm run dev
```

Di dalam React JS ada namanya Hot Loading yang artinya setiap kita melakukan perubahan pada codingan dia langsung nge update.

## Penjelasan dikit

```jsx
// main.jsx adalah awal mula react kamu dimulai
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

```jsx
// jsx itu gabungan dari javascript dan html
// ini adalah tempat dimana kita bisa mulai coding
// App.jsx
import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
```

```jsx
// App.jsx
import "./App.css";

// ini adalah komponen dan komponen selalu dimulai dari huruf kapital
// komponen yang mengembalikan nilai html atau kodingan jsx
function App() {
  return (
    <div>
      <p>Hello World</p>
    </div>
  );
}

export default App;
```

```jsx
// App.jsx
import "./App.css";

// ini adalah komponen dan komponen selalu dimulai dari huruf kapital
// komponen yang mengembalikan nilai html atau kodingan jsx
function App() {
  return (
    // Ini namanya fragment
    // semisal kita enggak pengen pake parent div kita bisa pake fragment
    // dia ini bakal ngebungkus beberapa parent
    // simbol nya <></>
    <>
      <div>
        <p>Hello World</p>
      </div>
      <div>
        <p>Hello World Again</p>
      </div>
    </>
  );
}

export default App;
```

```jsx
// App.jsx
import "./App.css";

// ini adalah komponen dan komponen selalu dimulai dari huruf kapital
// komponen yang mengembalikan nilai html atau kodingan jsx
function App() {
  return (
    // Ini namanya fragment
    // semisal kita enggak pengen pake parent div kita bisa pake fragment
    // dia ini bakal ngebungkus beberapa parent
    // simbol nya <></>
    <>
      <div>
        <p>Hello World</p>
      </div>
      {/* using the Text Component */}
      <Text />
    </>
  );
}

// Reusable component
function Text() {
  return (
    <div>
      <p>Hello World Again</p>
    </div>
  );
}

export default App;
```

```jsx
// App.jsx
import "./App.css";

// ini adalah komponen dan komponen selalu dimulai dari huruf kapital
// komponen yang mengembalikan nilai html atau kodingan jsx
function App() {
  return (
    // Ini namanya fragment
    // semisal kita enggak pengen pake parent div kita bisa pake fragment
    // dia ini bakal ngebungkus beberapa parent
    // simbol nya <></>
    <>
      <Text display="Whats up ?" />
      {/* using the Text Component */}
      <Text display="Nothing Much" />
    </>
  );
}

// Reusable component
// Adding Props for a unique component
function Text({ display }) {
  return (
    <div>
      <p>{display}</p>
    </div>
  );
}

export default App;
```

## Movie List feature

1. image

2. name of the movie

3. release date

4. favorite

## Starting

1. Making a new folder inside src for our component folder. add a new file which is MovieCard.jsx

2. Making our MovieCard Component

```jsx
// src\components\MovieCard.jsx
function MovieCard({ movie }) {
  // making an event on favorite button
  function onFavoriteClick() {
    alert("Clicked");
  }
  // kenapa kita pake class ? karena dalam javascript dia itu reserved word atau kata perintah.
  // sehingga agar tidak terjadi konflik kita pake classname
  //   disini ceritanya kita buat component movie card
  return (
    <div className="movie-card">
      {/* showing image */}
      <div className="movie-poster">
        {/* kalau mau data yang berubah2 pake {} kalau enggak "" */}
        <img src={movie.url} alt={movie.title} />
        {/* favorite button */}
        <div className="movie-overlay">
          <button className="favorite-btn" onClick={onFavoriteClick}>
            ♥
          </button>
        </div>
      </div>
      {/* information about the movie */}
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date}</p>
      </div>
    </div>
  );
}

export default MovieCard;
```

3. Calling our component on App.jsx

```jsx
// src\App.jsx
import "./App.css";
import MovieCard from "./components/MovieCard";

// ini adalah komponen dan komponen selalu dimulai dari huruf kapital
// komponen yang mengembalikan nilai html atau kodingan jsx
function App() {
  return (
    // Ini namanya fragment
    // semisal kita enggak pengen pake parent div kita bisa pake fragment
    // dia ini bakal ngebungkus beberapa parent
    // simbol nya <></>
    <>
      {/* display our movie-card component */}
      <MovieCard movie={{ title: "Vanya's Film", release_date: "2025" }} />
      <MovieCard movie={{ title: "Raisu's Film", release_date: "2020" }} />
    </>
  );
}

export default App;
```

**Conditional Rendering** : Kondisi tersebut jika dia MovieNumber sama dengan 1 maka dia nampilin movie yang pertama kalau 2 berarti kedua

```jsx
// src\App.jsx
<>
  {/* display our movie-card component */}
  {/* conditional rendering */}
  {movieNumber === 1 ? (
    <MovieCard movie={{ title: "Vanya's Film", release_date: "2025" }} />
  ) : (
    <MovieCard movie={{ title: "Raisu's Film", release_date: "2020" }} />
  )}
</>
```

atau bisa conditional rendering seperti ini :

```jsx
<>
  {/* display our movie-card component */}
  {/* conditional rendering */}
  {movieNumber === 1 && (
    <MovieCard movie={{ title: "Vanya's Film", release_date: "2025" }} />
  )}
</>
```

4. Making a new folder pages and adding 2 files Favorites.jsx and Home.jsx

```jsx
// src\pages\Home.jsx
// Homepage & Map()
import MovieCard from "../components/MovieCard";

// nampilin beberapa banyak movie sama bisa search movie
function Home() {
  // array of different movies
  // rendering lots of movies dynamically
  const movies = [
    { id: 1, title: "John Wick", release_date: "2020" },
    { id: 2, title: "Terminator", release_date: "2020" },
    { id: 3, title: "The Matrix", release_date: "2020" },
  ];

  //   display all movies
  return (
    <div className="home">
      {/* render array dynamically */}
      <div className="movies-grid">
        {movies.map((movie) => (
          // displaying components every single movies
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  );
}

export default Home;
```

disini dia bakal nampilin semua komponen home atau semua komponen yang dipanggil

```jsx
// src\App.jsx
import "./App.css";
import Home from "./pages/Home";

function App() {
  return (
    <>
      <Home />
    </>
  );
}

export default App;
```

**useState or state** :

```jsx
// src\pages\Home.jsx
// Homepage & Map()
import MovieCard from "../components/MovieCard";
// hook
import { useState } from "react";

// nampilin beberapa banyak movie sama bisa search movie
function Home() {
  // state buat semisal ngelakuin searching dia bakal update langsung movie nya
  // state itu ibaratnya kek logic nya dia nanti bakal gimana
  // setiap perubahan state semua component nya bakalan re rendered
  const [searchQuery, setSearchQuery] = useState("");
  // array of different movies
  // rendering lots of movies dynamically
  const movies = [
    { id: 1, title: "John Wick", release_date: "2020" },
    { id: 2, title: "Terminator", release_date: "2020" },
    { id: 3, title: "The Matrix", release_date: "2020" },
  ];

  //   making a function for the onSubmit search form
  const handleSearch = (e) => {
    // prevent default behaviour so it doesnt actually update the page
    // intinya enggak nge reload page dari ulang pas di submit
    e.preventDefault();
    alert(searchQuery);
    setSearchQuery("");
  };
  //   display all movies
  return (
    <div className="home">
      {/* form search */}
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for Movies...."
          className="search-input"
          value={searchQuery}
          //   this onchange is to update everytime u search something and get the data
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {/* button for submitting the search form */}
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
      {/* render array dynamically */}
      <div className="movies-grid">
        {movies.map(
          (movie) =>
            // displaying components every single movies
            // conditional rendering biar judul yg dicari itu yg muncul aja
            // jadi pas nyari judul lgsg muncul kalau enggak nyari display semua
            movie.title.toLowerCase().startsWith(searchQuery) && (
              <MovieCard movie={movie} key={movie.id} />
            )
        )}
      </div>
    </div>
  );
}

export default Home;
```

**Page Routing**

```bash
# stop running the server
# install react router dom for react router in cmd
npm install react-router-dom
```

```bash
$ npm install react-router-dom

added 4 packages, and audited 158 packages in 3s

32 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
```

Ke file main.jsx dan tambahin browser router :

```jsx
// src\main.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

Buka file App.jsx untuk membuat route nya

```jsx
import "./App.css";
import Favorites from "./pages/Favorites";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
```

when i access http://localhost:5173/ or path / :

![alt text](./doc-img/image.png)

when i access to favorites page http://localhost:5173/favorites or /favorites :

![alt text](./doc-img/image-1.png)

Make a new component in the folder component. add a new file Navbar.jsx :

```jsx
// src\components\NavBar.jsx
import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Movie App</Link>
      </div>
      <div className="navbar-links">
        <Link to="/" className="nav-link">
          Home
        </Link>
        <Link to="/favorites" className="nav-link">
          Favorites
        </Link>
      </div>
    </nav>
  );
}

export default NavBar;
```

Go to the App.jsx

```jsx
// src\App.jsx
import "./App.css";
import Favorites from "./pages/Favorites";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";

function App() {
  return (
    <div>
      {/* buat nampilin navbar tombol home dan favorites */}
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
```

**CSS Styling**

- App.css

```jsx
import "./App.css";
import Favorites from "./pages/Favorites";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";

function App() {
  return (
    <div>
      {/* buat nampilin navbar tombol home dan favorites */}
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
```

- index.css

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css"; // imported
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
```

## Fetching Movies from an API

- API Movie : https://www.themoviedb.org/

- Membuat akun : https://www.themoviedb.org/signup

- Verifikasi Akun

- Login ulang dengan akun yang sudah dibuat.

- Kalau sudah login pergi ke setting : https://www.themoviedb.org/settings/account

- Cari pilihan API

![alt text](./doc-img/image-api.png)

- Nanti pilih request API nanti diminta buat isi form. isi asal aja enggak apa.

- Jika sudah selanjutnya kita bikin folder baru namanya services di dalam src src\services.

- Membuat new file dalam folder services dengan api.js
