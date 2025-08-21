import React, { useEffect, useState } from "react";

export default function StockTable() {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchStock() {
      try {
        const API_KEY = "demo"; // replace with your Alpha Vantage API key
        const symbols = ["IBM", "AAPL", "MSFT"];
        const results = [];

        for (let symbol of symbols) {
          const res = await fetch(
            `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${API_KEY}`
          );
          const data = await res.json();

          if (data["Global Quote"]) {
            results.push(data["Global Quote"]);
          }
        }

        setStocks(results);
      } catch (err) {
        setError("Failed to fetch stock data");
      } finally {
        setLoading(false);
      }
    }

    fetchStock();
  }, []);

  if (loading) return <p className="text-center p-4">Loading stock data...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="mt-0 p-4 bg-slate-800 rounded-xl shadow-md">
      <h2 className="text-xl font-bold mb-4 text-slate-100">Stock Prices</h2>
      <table className="min-w-full text-slate-200">
        <thead>
          <tr className="bg-slate-700">
            <th className="px-4 py-2 text-left">Symbol</th>
            <th className="px-4 py-2 text-left">Price</th>
            <th className="px-4 py-2 text-left">Change %</th>
          </tr>
        </thead>
        <tbody>
          {stocks.map((stock, index) => (
            <tr key={index} className="border-b border-slate-600">
              <td className="px-4 py-2">{stock["01. symbol"]}</td>
              <td className="px-4 py-2">{stock["05. price"]}</td>
              <td
                className={`px-4 py-2 ${
                  parseFloat(stock["10. change percent"]) > 0
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {stock["10. change percent"]}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}