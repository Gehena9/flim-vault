import React, {useEffect, useState } from 'react'


const Watchlist = () => {

  
   const [movies, setMovies] = useState([])
   const [search, setSearch] = useState('')

    useEffect(() => {
    let data = JSON.parse(localStorage.getItem("movies-app")) || []
    setMovies(data)
  }, [])
  const handleDelete = (id) => {

  let filteredMovies = movies.filter(
    (movie) => movie.imdbID !== id
  )

  setMovies(filteredMovies)

  localStorage.setItem("movies-app", JSON.stringify(filteredMovies))
}
 

  return (
    <>
  
    
     
    
   
    <div className="flex justify-center my-4">
      <input
        type="text"
        placeholder="Search Movies"
        value={search}
  onChange={(e) => setSearch(e.target.value)}
       
        className="h-[3rem] w-[18rem] bg-gray-100 text-black 
        outline-none px-4 rounded-lg"
      />
    </div>

    <div className="border border-gray-200 m-8">
      <table className="w-full text-gray-500 text-center">

        <thead className="border-b-2">
          <tr>
            <th className="px-6 py-3">Name</th>
            <th className="px-6 py-3">Ratings</th>
            <th className="px-6 py-3">Popularity</th>
            <th className="px-6 py-3">Genre</th>
          </tr>
        </thead>

        <tbody>
           
           {movies
  .filter((movie) =>
    movie.Title.toLowerCase().includes(search.toLowerCase())
  )
          .map((movie, index) => (
    <tr className="border-b-2">
      <td className="flex items-center px-6 py-4">
        <img
          className="h-[6rem] w-[10rem] object-cover rounded-lg"
          src={movie.Poster}
          alt={movie.Title}
        />
        <div className="ml-4">{movie.Title}</div>
      </td>

      <td>{movie.imdbRating || "N/A"}</td>
      <td>{movie.Popularity || "N/A"}</td>
      <td>{movie.Type || "Movie"}</td>

      <td className="text-red-500 font-bold cursor-pointer" onClick={() => handleDelete(movie.imdbID)}
    >
        Delete
      </td>
    </tr>
  ))}
          {/* <tr className='border-b-2' >
            <td className='flex items-center px-6 py-4'>
              <img className='h-[6rem] w-[10rem]' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS71Tr4Fx-4ovgyP5w6XkBZbZBNv7hA_Zr0Yg&s" alt="" />
              <div className='mx-20'>Us</div>
            </td>

            <td>8.5</td>
            <td>9</td>
            <td>Action</td>

            <td className='text-red-800'>Delete</td>
     
          </tr> */}
        


        </tbody>

      </table>
    </div>

    </>
  )
}

export default Watchlist

// const Watchlist = () => {
//   return (
//     <>
//     <div className='flex justify-center mb-5 '>
//        <input 
//     type="text" 
//     placeholder='Search Movies'
//     className='h-[3rem] w-[18rem] bg-gray-100 text-black placeholder:text-gray-200 outline-none px-4 rounded-lg'
//   />

//   <div className='border border-gray-200 m-20'>
//     <table className='w-full text-gray-500 text-left'>
//       <thead className='border-b-2 '> 
//          <tr>
//           <th className='px-70 py-3'>Name</th>
//           <th className='px-70 py-3'>Ratings</th>
//           <th className='px-70 py-3'>Popularity</th>
//           <th className='px-70 py-3'>Genre</th>
//          </tr>
//       </thead>
//       <tbody>

//       </tbody>
//     </table>
//   </div>
//       {/* <input type="text" placeholder='Search Movies'className='h-[3rem] w-[18rem] bg-gray-200 outline-none px-4'/> */}
      
//     </div>
//     </>
//   )
// }

// export default Watchlist
