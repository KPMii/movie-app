import { useEffect, useState } from 'react'
import Search from './Search'
import Spinner from './Spinner';
import MovieCard from './MovieCard';
import './App.css'

// API

const API_BASE_URL = "https://api.themoviedb.org/3";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}

// !-- Component --

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // !-- Async --

  const fetchMovies = async () => {
    setIsLoading(true);
    setErrorMessage(null);

    try{
      const endpoint = `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

      const response = await fetch(endpoint, API_OPTIONS);

      if(!response.ok){
        throw new Error('Failed to fetch movies');
      }

      const data = await response.json();

      if(data.response === 'false'){
        setErrorMessage(data.Error || "Failed to fetch Movies");
        setMovieList([]); 
        return;
      }

      setMovieList(data.results || [])
    } catch(error) {
      console.error(`Error Fetching Movies ${error}`)
      setErrorMessage('Error fetching movies. Please try again later.')
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchMovies();
  }, []);


  // !-- Component-frontEnd --

  return(
    <main>
      <div className='pattern'></div>
    <div className='wrapper'>
      <header>
        <h1>Find <span className='text-gradient'>Movies</span> You'll Enjoy Without the Hassle</h1>

        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
      </header>

      <section className='all-movies'>
        <h2 className='mt-[20px]'>All Movies</h2>

        {isLoading ? (
          <Spinner/>
        ) : errorMessage ? (
          <p className='text-red-500'></p>
        ) : (
          <ul>
            {movieList.map((movie) => (
              <MovieCard key={movie.id} movie={movie}/>
            ))}
          </ul>

        )}
      </section>
      

    </div>
    </main>
  )
}

export default App
