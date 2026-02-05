import './Card.css';

function Card({ title, price, link }) {
  return (
    <>
      <div className="card">
        <div className="card-img-box">
          <img src={link} className="card-img" alt="listing image" />
        </div>

        <div className="card-body">
          <p className="card-title">{title}</p>
          <p className="card-price">&#8377;{price} for 2 nights &#9733;</p>
        </div>
      </div>
    </>
  );
}

export default Card;
