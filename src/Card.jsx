
import './Card.css';

import card1 from './assets/card1.jpg';
import card2 from './assets/card2.jpg';
import card3 from './assets/card3.jpg';
import card4 from './assets/card4.jpg';

const places = [
    {
        id: 1,
        location: "Kerala, India",
        title: "Backwaters Bliss",
        rating: "4.9 (12k+)",
        image: card1
    },
    {
        id: 2,
        location: "Himalayas, India",
        title: "Snowy Escapes",
        rating: "4.8 (9k+)",
        image: card2
    },
    {
        id: 3,
        location: "Paris, France",
        title: "City of Lights",
        rating: "4.8 (11k+)",
        image: card3
    },
    {
        id: 4,
        location: "Maldives",
        title: "Ocean Paradise",
        rating: "4.9 (8k+)",
        image: card4
    }
];

function Card() {
    return (
        <>
            <div id="section2">
                <div className="left">
                    <label>Explore Experience Rememberzz</label>
                    <h1>Top Places To Explore</h1>
                    <p> From serene beaches to majestic mountains,let's find your next adventure.</p>
                </div>

                
                <div className="card-container">

                    {places.map((place) => (

                        <div className="card" key={place.id}
                            style={{
                                backgroundImage: `url(${place.image})`

                            }}
                        >   <div className="card-content">
                                <span className="location"> {place.location} </span>
                                <h3>{place.title}</h3>

                                <div className="card-bottom">
                                    <label> ⭐ {place.rating} </label>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

export default Card;
