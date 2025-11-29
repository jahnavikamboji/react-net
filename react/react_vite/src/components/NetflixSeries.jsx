import series from "../api/series.json";
import { SeriesCard } from "./SeriesCard";

const NetflixSeries = () => {
  return (
    <ul class="grid grid-three-cols">
      {series.map((curElem) => (
        <SeriesCard key={curElem.id} data={curElem} />
        //  return(
        //   <li key={curElem.id}>
        //   <div>
        //     <img
        //       src={curElem.img_url}
        //       alt={curElem.name}
        //       width="30%"
        //       height="30%"
        //     ></img>
        //   </div>
        //   <h2>Name: {curElem.name}</h2>
        //   <h3>Rating: {curElem.rating}</h3>
        //   <p>Summary: {curElem.description} </p>
        //   <p>Gener: {curElem.genre} </p>
        //   <p>Cast: {curElem.cast}</p>
        //   <a href={curElem.watch_url} target="_blank">
        //     <button> Watch Now</button>
        //   </a>
        // </li>
        //   );
      ))}
    </ul>
  );
};

export default NetflixSeries;
