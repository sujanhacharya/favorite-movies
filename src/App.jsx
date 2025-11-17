import React from "react";
import Header from "./components/Header";
import MovieCard from "./components/MovieCard";
import Preferences from "./components/Preferences";
import movies from "./data/movies";

export default function App() {
  return (
    <div className="app-container">
      <Header />
      <section className="intro">
        <p>
          I love movies because they can transport you to other worlds, teach
          new perspectives, and provide moments of laughter and reflection.
          I enjoy character-driven stories and high-concept sci-fi. Here are a
          few films that inspired me and stuck with me over the years.
        </p>
      </section>

      <section className="movies-list">
        {movies.map((m) => (
          <MovieCard key={m.title} movie={m} />
        ))}
      </section>

      <Preferences />
      <footer className="footer">
        <small>Built with React + Vite • My Favorite Movies Showcase</small>
      </footer>
    </div>
  );
}
