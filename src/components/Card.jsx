import "./Card.css";

export default function Card({
  title = "Unknown",
  description = "not provided",
  img = "",
}) {
  return (
    <section className="card ">
      <div className="card-info">
        {/* card img */}
        <div className="card-img-sec">
          <img className="card-image" src={img} alt="card image" />
        </div>

        <div className="description-sec">
          {/* title */}
          <h1 className="card-title">{title}</h1>

          {/* description */}
          <p className="card-description">{description}</p>

          {/* card button */}
        </div>
      </div>
      <button className="card-button">Learn More</button>
    </section>
  );
}
