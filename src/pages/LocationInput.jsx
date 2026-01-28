import React, { useState, useEffect } from "react";

const LocationInput = ({ formData, setFormData }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const apiKey = "913e25d586404a3c8ba213075dfef8ff";

  useEffect(() => {
    // Wait 0.6s after typing before calling API
    const delay = setTimeout(() => {
      const query = formData.location?.trim();
      if (!query) {
        setSuggestions([]);
        return;
      }

      setLoading(true); // ✅ Start loading before fetch
      console.log("🔍 Searching for:", query);

      fetch(
        `https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(
          query
        )}&key=${apiKey}&limit=5&limit=5&countrycode=in`
      )
        .then((res) => res.json())
        .then((data) => {
          console.log("🌍 API Response:", data);
          if (data?.results?.length) {
            setSuggestions(data.results);
          } else {
            setSuggestions([]);
          }
        })
        .catch((err) => console.error("❌ Geocode error:", err))
        .finally(() => setLoading(false));
    }, 600);

    return () => clearTimeout(delay);
  }, [formData.location]);

  const handleSelect = (place) => {
    const { lat, lng } = place.geometry;
    setFormData((prev) => ({
      ...prev,
      location: place.formatted,
      latitude: lat,
      longitude: lng,
    }));
    setSuggestions([]);
  };

  return (
    <div className="relative">
      <input
        name="location"
        value={formData.location || ""}
        onChange={(e) =>
          setFormData((prev) => ({ ...prev, location: e.target.value }))
        }
        placeholder="Search location..."
        className="border p-2 rounded w-full"
      />

      {loading && (
        <p className="absolute top-full left-0 bg-white text-xs text-gray-400 p-2">
          Loading...
        </p>
      )}

      {suggestions.length > 0 && (
        <ul className="absolute top-full left-0 w-full bg-white border rounded shadow-md z-10">
          {suggestions.map((s, i) => (
            <li
              key={i}
              className="p-2 hover:bg-gray-100 cursor-pointer text-sm"
              onClick={() => handleSelect(s)}
            >
              {s.formatted}
            </li>
          ))}
        </ul>
      )}

      {formData.latitude && formData.longitude && (
        <p className="text-xs text-gray-500 mt-1">
          📍 Lat: {formData.latitude.toFixed(4)} | Lng:{" "}
          {formData.longitude.toFixed(4)}
        </p>
      )}
    </div>
  );
};

export default LocationInput;
