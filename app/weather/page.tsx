
import React from "react";

export const metadata = {
  title: "Weather — My Portfolio",
  description: "Check live weather for any city using SSR.",
};


export default async function WeatherPage({
  searchParams,
}: {
  searchParams?: Promise<{ city?: string }>;
}) {

  const resolvedParams = await searchParams;
  const city = resolvedParams?.city || "";

  let weather: any = null;
  let error = "";

  if (city) {
    try {
      const res = await fetch(`https://wttr.in/${city}?format=j1`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error("City not found");
      const data = await res.json();
      weather = data.current_condition[0];
    } catch (err) {
      error = "Could not fetch weather data for this city.";
    }
  }

  return (
    <section className="bg-gray-50 min-h-screen flex flex-col justify-center items-center text-center p-8">
      <h1 className="text-4xl font-bold text-blue-700 mb-6">Weather Search</h1>


      <form method="GET" className="flex gap-3 mb-8">
        <input
          type="text"
          name="city"
          placeholder="Enter Country Name"
          defaultValue={city}
          className="border border-gray-300 rounded-lg px-4 py-2 w-60 
                     focus:outline-blue-500 
                     placeholder:text-black 
                     text-black"
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg"
        >
          Search
        </button>
      </form>


      {error && <p className="text-red-600 mb-4">{error}</p>}


      {weather && (
        <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
          <h2 className="text-2xl font-semibold text-blue-600 mb-4">
            {city.charAt(0).toUpperCase() + city.slice(1)}
          </h2>
          <p className="text-gray-700 text-lg mb-2">
            Temperature: <span className="font-medium">{weather.temp_C}°C</span>
          </p>
          <p className="text-gray-700 text-lg mb-2">
            Condition:{" "}
            <span className="font-medium">{weather.weatherDesc[0].value}</span>
          </p>
          <p className="text-gray-700 text-lg mb-2">
            Humidity: <span className="font-medium">{weather.humidity}%</span>
          </p>
          <p className="text-gray-700 text-lg">
            Wind Speed:{" "}
            <span className="font-medium">{weather.windspeedKmph} km/h</span>
          </p>
        </div>
      )}
    </section>
  );
}
