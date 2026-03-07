import React from "react";
import MovieCard from './MovieCard';


function Movies({movies,onDelete,onEdit}){
    return(
        <div className="movie-grid">
            {movies.map((movie)=>(
                <MovieCard key={movie.id} movie={movie} onDelete={onDelete} onEdit={onEdit}></MovieCard>
            ))}
        </div>
    )
}

export default Movies;
