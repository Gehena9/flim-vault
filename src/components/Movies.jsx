import React, { useEffect, useState } from 'react'
import MovieCard from './MovieCard'
import axios from 'axios'
import Pagination from './Pagination';

const Movies = () => {
  
  const [movies,setMovies] =useState([])
  const [pageNo,setPageNo] = useState(1)

const handlePrev =()=>{
  if(pageNo>1){
    setPageNo(pageNo-1)
  }

}
const handleNext=()=>{
  setPageNo(pageNo+1
  )
}

  useEffect(()=>{
    axios.get(`https://www.omdbapi.com/?s=avengers&page=${pageNo}&apikey=a0d064f5`).then((res)=>{
    // axios.get('https://www.omdbapi.com/?s=avengers&page=${pageNo}&apikey=a0d064f5').then((res)=>{
       console.log(res.data.Search)
       setMovies(res.data.Search)
    })
    .catch((err)=>console.log(err));

  },[pageNo])
  return (
    <div>
   
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 px-10 py-10">
        {movies?.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
      <Pagination  handleNext={handleNext} handlePrev={handlePrev} pageNo={pageNo}  />
      </div>
      





   

    
    // <div className='p-5'>
    // <div className='text-2xl m-5 font-bold text-center '>
    //   Trending Movies
    // </div>
    // <div className='flex flex-row flex-wrap justify-center gap-6'>
   
    //   {movies?.map((movie)=>( 
    //   <MovieCard key={movie.imdbId} movie={movie}/> 
    //   ))}
    //   <div/>
    
  
  
      
  
  )
}

export default Movies

