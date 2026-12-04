
import './Spotlight.css'

function Spotlight() {

  return (
    <>
        <div id="spotlight">
            <label>Explore Experience Remember</label>
            <h1>Discover The <span>World</span> With Us</h1>
            <p>From serene beaches To Mejestic Mountains Lets Find Your Next Advantage</p>

            <div className="search-bar">

            <div className="search-input">
                <i className="fa-solid fa-magnifying-glass"></i>

                <input
                    type="text"
                    placeholder="Search destinations..."
                />
            </div>

            <div className="category">
                <span>All Categories</span>
                <i className="fa-solid fa-chevron-down"></i>
            </div>

            <button className="search-btn">
                <i className="fa-solid fa-arrow-right"></i>
            </button>

        </div>
        </div>
    </>
  );
}

export default Spotlight;