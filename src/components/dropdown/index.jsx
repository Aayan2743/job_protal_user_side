import React, { useEffect, useState } from "react";
import Dropdown from "react-dropdown";
import axios from "axios";
import "react-dropdown/style.css";

function SelectLocation() {
  const [options, setOptions] = useState([]);
  const [selected, setSelected] = useState(null);

  // Fetch country list from API
  const fetchCountries = async () => {
    try {
      const res = await axios.get("https://api-rigworlds.nearbydoctors.in/api/web/get-all-countries");

      const data = res?.data?.data || res?.data || [];

      // Map to dropdown options
      const formatted = [
        { value: "all", label: "All Location" },
        ...data.map((item) => ({
          value: item.id,
          label: item.countryName || item.name,
        })),
      ];

      setOptions(formatted);
      setSelected(formatted[0]); // default: All Location
    } catch (error) {
      console.error("❌ Failed to load countries:", error);
    }
  };

  useEffect(() => {
    fetchCountries();
  }, []);

  return (
    <Dropdown
      options={options}
      className="react-dropdown select-location"
      value={selected}
      onChange={(val) => setSelected(val)}
      placeholder="Select Location"
    />
  );
}

export default SelectLocation;


