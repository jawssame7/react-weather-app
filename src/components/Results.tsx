import React from 'react';
import type { WeatherData } from '../App';

const Results: React.FC<{ data: WeatherData | null }> = ({ data }) => {
  if (!data) {
    return (
      <section className="results results--empty" aria-live="polite">
        <p className="results__empty-message">都市名を入力して天気を検索しよう。</p>
      </section>
    );
  }

  const { location, current } = data;
  const iconUrl = current?.condition?.icon
    ? `https:${current.condition.icon}`
    : undefined;

  return (
    <section className="results" aria-live="polite">
      <div className="results__location">
        {location?.name && (
          <p className="results__place">
            {location.name}
            {location?.region ? `, ${location.region}` : ''}
          </p>
        )}
        {location?.country && (
          <p className="results__country">{location.country}</p>
        )}
        {location?.localtime && (
          <p className="results__localtime">現地時刻: {location.localtime}</p>
        )}
      </div>
      <div className="results__summary">
        {iconUrl && current?.condition?.text && (
          <img
            className="results__icon"
            src={iconUrl}
            alt={current.condition.text}
            width={64}
            height={64}
          />
        )}
        <div className="results__temperatures">
          {current?.temp_c !== undefined && (
            <p className="results__temp-main">
              {Math.round(current.temp_c)}
              <span>°C</span>
            </p>
          )}
          {current?.condition?.text && (
            <p className="results__condition">{current.condition.text}</p>
          )}
          {current?.feelslike_c !== undefined && (
            <p className="results__feels">
              体感 {Math.round(current.feelslike_c)}°C
            </p>
          )}
        </div>
      </div>
      <dl className="results__details">
        {current?.humidity !== undefined && (
          <div>
            <dt>湿度</dt>
            <dd>{current.humidity}%</dd>
          </div>
        )}
        {current?.wind_kph !== undefined && (
          <div>
            <dt>風速</dt>
            <dd>{Math.round(current.wind_kph)} km/h</dd>
          </div>
        )}
        {current?.pressure_mb !== undefined && (
          <div>
            <dt>気圧</dt>
            <dd>{Math.round(current.pressure_mb)} hPa</dd>
          </div>
        )}
        {current?.uv !== undefined && (
          <div>
            <dt>UV</dt>
            <dd>{current.uv}</dd>
          </div>
        )}
      </dl>
    </section>
  );
};

export default Results;
