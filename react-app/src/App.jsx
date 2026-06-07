import { useEffect, useState } from 'react'
import Search from './Search'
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

  const [errorMessage, setErrorMessage] = useState('')

  // !-- Async --

  const fetchMovies = async () => {
    try{
      const endpoint = `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

      const response = await fetch(endpoint, API_OPTIONS);

      if(!response.ok){
        throw new Error('Failed to fetch movies')
      }

      const data = await response.json()
    }
    catch(error){
      console.error(`Error Fetching Movies ${error}`)
      setErrorMessage('Error fetching movies. Please try again later.')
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
        <h2>All Movies</h2>

        {errorMessage && <p className='text-red-500'>{errorMessage}</p>}
      </section>
      

    </div>
    </main>
  )
}

export default App
