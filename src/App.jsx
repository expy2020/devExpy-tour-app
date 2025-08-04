import { useState } from 'react'
import cities from './data'
import Tours from './Tours'



function App() {
  const [tours, setTours] = useState(cities)
  


 const removeTour = (id) => {
    setTours(tours.filter((tour) => tour.id !== id ))
 }

 

  

  if(tours.length === 0) {
    return (
      <main>
        <div className="title">
          <h2>no tours left</h2>
          <button style={{marginTop:'2.5rem'}} className="btn" onClick={() => setTours(cities)}>refresh</button>
        </div>
      </main>
    )
  }

  return (
    <>
    <main>
      <Tours tours= {tours} removeTour={removeTour}/>
    </main>
      
    </>
  )
}

export default App
