export const SeriesCard = ({ data }) => {
    //console.log(data);
    const {id, img_url, name, rating, description, cast, genre, watch_url} =data;
    const btn_style ={

        padding:"12px 20px",
        border:"none",
        fontSize:"1.6rem",
        backgroundColor:"var(--btn-hover-bg-color)",
        // backgroundColor:`${rating >= 8.5 ? " #87dead" : "#fae079"}`,
        color:"var(--bg-color)",
        fontWeight: "bold",
        cursor:"pointer"
    };

    const ratingClass = rating >= 8.5 ? "super_hit" : "average";

  return (
    <li className="card">
      <div>
        <img
          src={img_url} alt={name} width="40%" height="40%"
        ></img>
      </div>
      <div className="card-content">
      <h2>Name: {name}</h2>
      <h3>Rating:<span className={`rating ${ratingClass}`} >{rating} </span> 
         </h3>
      <p>Summary: {description} </p>
      <p>Gener: {genre.join(", ")} </p>
      <p>Cast: {cast.join(", ")}</p>
      <a href={watch_url} target="_blank">
        <button style={btn_style}> Watch Now</button>
      </a>
      </div>
    </li>
  );

};
