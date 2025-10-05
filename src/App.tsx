import React, { useState } from 'react';
import Form from './components/Form';
import Title from './components/Title';
import Results from './components/Results';

const API_KEY = '2e60775eeefa4b00b97104922251906';

const API_BASE_URL = `http://api.weatherapi.com/v1/current.json?key=${API_KEY}&aqi=no`;

export interface WeatherData {
  current: {
    last_updated_epoch: number;
    last_updated: string;
    temp_c: number;
    temp_f: number;
    is_day: number;
    condition: {
      text: string;
      icon: string;
      code: number;
    };
    wind_mph: number;
    wind_kph: number;
    wind_degree: number;
    wind_dir: string;
    pressure_mb: number;
    pressure_in: number;
    precip_mm: number;
    precip_in: number;
    humidity: number;
    cloud: number;
    feelslike_c: number;
    feelslike_f: number;
    vis_km: number;
    vis_miles: number;
    uv: number;
    gust_mph: number;
    gust_kph: number;
    air_quality: {
      [key: string]: number;
    };
  };
  location: {
    name: string;
    region: string;
    country: string;
    lat: number;
    lon: number;
    tz_id: string;
    localtime_epoch: number;
    localtime: string;
  };
}

function App() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

  const onSubmit = async (data: { city: string }) => {
    const q = `&q=${data.city}`;
    const url = `${API_BASE_URL}${q}`;
    const response = await fetch(url);
    const result = await response.json();
    setWeatherData(result);
  };

  return (
    <main className="app">
      <div className="app__panel">
        <header className="app__header">
          <Title text="Weather App" />
          <p className="app__subtitle">気になる都市の天気をサクッと検索</p>
        </header>
        <Form onSubmit={(data) => onSubmit(data)} />
        <Results data={weatherData} />
      </div>
    </main>
  );
}

export default App;
