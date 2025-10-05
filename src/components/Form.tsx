import React, { useState } from 'react';

interface FormProps {
  onSubmit: (data: { city: string }) => void;
}

const Form: React.FC<FormProps> = ({ onSubmit }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedCity = city.trim();
    if (!trimmedCity) return;

    onSubmit({ city: trimmedCity });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label className="form__label" htmlFor="city">
        都市名を入力
      </label>
      <div className="form__controls">
        <input
          id="city"
          className="form__input"
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Tokyo, JP"
          autoComplete="off"
          required
        />
        <button className="form__submit" type="submit">
          天気を調べる
        </button>
      </div>
    </form>
  );
};

export default Form;
