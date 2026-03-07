import React, { useState,useEffect } from 'react';

function AddMovie({onSubmit,movieToEdit}) {
    const [title, setTitle] = useState('');
    const [genre, setGenre] = useState('');
    const [rating, setRating] = useState('');

    useEffect(()=>{
        if(movieToEdit){
            setTitle(movieToEdit.title);
            setGenre(movieToEdit.genre);
            setRating(movieToEdit.rating);
        }else{
            setTitle('');
            setGenre('');
            setRating('');
        }
    },[movieToEdit])

    function handleSubmit(e) {
        e.preventDefault();
        const movieData = {
            id:movieToEdit ? movieToEdit.id : Date.now(),
            title,
            genre,
            rating:parseInt(rating),
            image: movieToEdit ? movieToEdit.image : "https://via.placeholder.com/500x750?text=No+Image"
        }

        onSubmit(movieData);

        if(!movieToEdit){
            setTitle('');
            setGenre('');
            setRating('');
        }
    }

    return (
        <form onSubmit={handleSubmit} className='add-movie-form'>
             <h3>{movieToEdit ? "Edit Movie" : "Add a New Movie"}</h3>
            <input type='text'
                placeholder='Enter a movie title'
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required></input>

            <input type='text'
                placeholder='Enter a Genre'
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                required ></input>

            <input type='text'
                placeholder='Enter rating'
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                required />

            <button type='submit'>{movieToEdit ? "Update Movie" : "Add Movie"}</button>


        </form>
    )
}

export default AddMovie;