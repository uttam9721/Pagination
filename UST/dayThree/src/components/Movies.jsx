
import {useState} from 'react'
import {movies} from './data.js'

const Movies = () => {
  const [dataList,setDataList]=useState(movies)
  const [category, setCategory] = useState('All')

  // const [selectedFilter, setSelectedFilter] = useState("All")

  const filterData=dataList.filter((item)=>{
    return(
      category==="All" || item.category===category
    )
  })

let fil = ["All", "Action", "Thriller", "Animation"]

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 md:p-10">

      {/* Heading */}
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            Movie Collection
          </h1>
          <p className="text-gray-400">
            Explore your favourite movies
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {fil.map((item)=>(
            <button
              key={item}
              onClick={()=>setCategory(item)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-medium transition-all duration-300 hover:scale-105 shadow-lg shadow-blue-600/20"
            >
              {item}
            </button>
          ))}
        </div>

        {/* Movie Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">

          {filterData.map((movie) => (
            <div
              key={movie.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-blue-500/10 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
            >

              {/* Poster */}
              <div className="h-80 overflow-hidden bg-slate-800">
                <img
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  src={movie.poster_path}
                  alt={movie.title}
                />
              </div>

              {/* Movie Details */}
              <div className="p-4">

                <h2 className="text-lg font-bold mb-2 line-clamp-2">
                  {movie.title}
                </h2>

                <p className="text-sm text-gray-400 mb-4">
                  Release Date: {movie.release_date}
                </p>

                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-semibold transition">
                  View Details
                </button>

              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  )
}

export default Movies
