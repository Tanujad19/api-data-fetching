import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [coins, setCoins] = useState([]);
  const [search, setSearch] = useState("");

  //.then
  function fetchWithThen() {
    fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false"
    )
      .then((response) => response.json())
      .then((data) => {
        setCoins(data);
      })
      .catch((error) => {
        console.error("Error using .then():", error);
      });
  }

 //async/await
  async function fetchWithAsync() {
    try {
      const response = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false"
      );
      const data = await response.json();
      setCoins(data);
    } catch (error) {
      console.error("Error using async/await:", error);
    }
  }


  useEffect(() => {
    fetchWithAsync(); 
  }, []);

//search filter
  const filteredCoins = coins.filter((coin) =>
    coin.name.toLowerCase().includes(search.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(search.toLowerCase())
  );

  //market cap
  function sortByMarketCap() {
    const sorted = [...coins].sort(
      (a, b) => b.market_cap - a.market_cap
    );
    setCoins(sorted);
  }

  function sortByPercentageChange() {
    const sorted = [...coins].sort(
      (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h
    );
    setCoins(sorted);
  }

  //UI
  return (
    <div className="container">
     
      <div className="controls">
        <input
          type="text"
          placeholder="Search By Name or Symbol"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={sortByMarketCap}>
          Sort By Mkt Cap
        </button>

        <button onClick={sortByPercentageChange}>
          Sort by % Change
        </button>
      </div>

     
      <table>
        <tbody>
          {filteredCoins.map((coin) => (
            <tr key={coin.id}>
             
              <td>
                <div className="coin-name">
                  <img src={coin.image} alt={coin.name} />
                  <span>{coin.name}</span>
                </div>
              </td>

              
              <td className="symbol">
                {coin.symbol.toUpperCase()}
              </td>

             
              <td className="price">
                ${coin.current_price}
              </td>

             
              <td className="volume">
                ${coin.total_volume.toLocaleString()}
              </td>

             
              <td
                className={
                  coin.price_change_percentage_24h >= 0
                    ? "green"
                    : "red"
                }
              >
                {coin.price_change_percentage_24h.toFixed(2)}%
              </td>

              
              <td className="market-cap">
                Mkt Cap: $
                {coin.market_cap.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
