import React,{useState,useEffect} from 'react';
import Movies from './Movies';
import './App.css';
import AddMovie from './AddMovie';


const initialMovies = [
  {
    id: 1,
    title: "The Matrix",
    genre: "Sci-Fi",
    rating: 5,
    image: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg" 
  },
  {
    id: 2,
    title: "Inception",
    genre: "Action",
    rating: 5,
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 3,
    title: "Interstellar",
    genre: "Sci-Fi",
    rating: 4,
    image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
  }
];



function App() {
  const [movies,setMovies] = useState(()=>
  {
    const savedMovies = localStorage.getItem('my-movie-app');
    if(savedMovies){
      return JSON.parse(savedMovies)
    }else{
      return initialMovies;
    }
  });


  const [movieToEdit,setMovieToEdit] = useState(null);

  function handleFormSubmit(movieData){
    if(movieToEdit){
      const updateMovie = movies.map((movie)=>(
        movie.id === movieToEdit.id ? {...movie,...movieData} : movie
      ));
      setMovies(updateMovie);
      setMovieToEdit(null);
    }else{
      setMovies([...movies,movieData]);
    }
  }

  function handleDelete(id){
    const updatedMovie = movies.filter(movie=>movie.id !== id);
    setMovies(updatedMovie);

  }

  function handleEditClick(movie){
    setMovieToEdit(movie);
    console.log('want to edit ',movie.title)
  }

  useEffect(()=>{
    localStorage.setItem('my-movie-app',JSON.stringify(movies))
  },[movies])
  return(
    <div className="app-container">
      <h1>My Movie Watchlist</h1>
      <AddMovie onSubmit={handleFormSubmit} movieToEdit={movieToEdit}></AddMovie>
      <Movies movies = {movies} onDelete={handleDelete} onEdit={handleEditClick}></Movies>
    </div>
  )
}

export default App;