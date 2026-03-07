import React from "react";


function MovieCard({movie,onDelete,onEdit}){
    return(
        <div className="movie-card">
            <img src={movie.image} alt={movie.title}></img>
            <div className="movie-info">
              <h2>{movie.title}</h2>
              <p>Genre: {movie.genre}</p>
              <p>Rating: {movie.rating}/5</p>
              <div style={{ marginTop: '15px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
              
              <button onClick={()=>onEdit(movie)} style={{ 
                            padding: '5px 10px', 
                            backgroundColor: '#f39c12', // Orange color
                            color: 'white', 
                            border: 'none', 
                            borderRadius: '4px', 
                            cursor: 'pointer' 
                        }}
                    >
                        Edit
                    </button>
              <button onClick={()=>onDelete(movie.id)} style={{ 
                            padding: '5px 10px', 
                            backgroundColor: '#e74c3c', 
                            color: 'white', 
                            border: 'none', 
                            borderRadius: '4px', 
                            cursor: 'pointer' 
                        }}>Delete</button>
            </div>
            </div>
        </div>
    )
}

export default MovieCard;