import Tour from "./Tour"

const Tours = ({tours, removeTour}) => {
    return (
      <section>
        <div className="title">
          <h2>top tour cities in 2025</h2>
          <div className="title-underline"></div>
        </div>
        <div className="tours">
         {tours.map((tour) => {
            const{id} = tour
            return <Tour key={id} {...tour} removeTour={removeTour} />;
         })}
          </div>
      </section>
    )
  }
export default Tours