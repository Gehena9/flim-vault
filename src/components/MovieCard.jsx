// import React from 'react'
import React, { useState } from "react";


const MovieCard = ({movie}) => {
const [added, setAdded] = useState(false);


    const handleAddToWatchlist = async() => {
    

    let watchlist = JSON.parse(localStorage.getItem("movies-app")) || []
     let isAlreadyAdded = watchlist.some(
    (item) => item.imdbID === movie.imdbID
  )

  if (isAlreadyAdded) {
    setAdded(true)
    return
  }


    watchlist.push(movie)

    localStorage.setItem("movies-app", JSON.stringify(watchlist))
     setAdded(true)
  }

  return (
    
    <div className="p-3 rounded-2xl hover:scale-105 transition-transform duration-300 ease-in-out">

  <img
    src={movie.Poster}
    alt={movie.Title}
    className=" h-[600px] w-[400px] object-cover rounded-4xl hover:scale-105 duration-100"
  />
  <h2 className="text-white mt-2 text-sm font-semibold text-center">
    {movie.Title}
  </h2>

      <div className="flex justify-center mt-2">
       <button
  onClick={handleAddToWatchlist}
  className={`px-4 py-1 rounded-lg text-white ${
    added ? "bg-green-500" : "bg-blue-500 hover:bg-blue-600"
  }`}
>
  {added ? "Added ✓" : "Add to Watchlist"}
</button>
      </div>
</div>

 
  //     className="h-[40vh] w-[400px] bg-center bg-cover rounded-2xl 
  //                hover:scale-110 duration-300 hover:cursor-pointer 
  //                flex flex-col justify-between items-end"
  //     style={{ backgroundImage: `url(${movie.Poster})` }}
  //   >
  //     <div className="bg-black bg-opacity-70 w-full text-white text-center p-2 rounded-b-2xl">
  //       <h2 className="font-bold">{movie.Title}</h2>
  //       <p>{movie.Year}</p>
  //     </div>
  //   </div>
  );
};

export default MovieCard;


 
    // <div className='h-[40vh] w-[400px] bg-center  bg-cover rounded-2xl hover:scale-110 duration-300 hover:cursor-pointer flex flex-col justify-between items-end' style={{backgroundImage: 'url(${movie.Poster})'}}>
    //   <div className="bg-black bg-opacity-70 w-full text-white text-center p-2 rounded-b-2xl">
    //     <h2 className="font-bold">{movie.Title}</h2>
    //     <p>{movie.Year}</p>
    //   </div>
     
    // </div>
//   )
// }

// export default MovieCard
