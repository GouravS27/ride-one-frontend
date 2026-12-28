import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import axiosApi from "../../../api/api";
import { setCaptainLocation } from "../../../redux/slices/captainSlice";
import styles from "./LocationSearch.module.scss";

const LocationSearch = () => {
  const dispatch = useDispatch();
  const location = useSelector((state) => state.captain.location);
  const [text, setText] = useState(location?.address ?? "");
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    const input = query.trim();
    if (input.length < 3) return;

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const { data } = await axiosApi.post(
          "/map/map/get-suggestions",
          { input },
          { signal: controller.signal },
        );
        setSuggestions([...new Set(data.suggestions)]);
      } catch (error) {
        if (!controller.signal.aborted) console.error(error);
      }
    }, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const handleChange = (e) => {
    setText(e.target.value);
    setQuery(e.target.value);
    setSuggestions([]);
  };

  const handleSelect = async (address) => {
    setText(address);
    setQuery("");
    setSuggestions([]);

    try {
      const { data } = await axiosApi.post("/map/map/get-coordinates", {
        address,
      });
      const { lat, lng } = data.coordinates;
      dispatch(setCaptainLocation({ address, lat, lng }));
    } catch (error) {
      console.error(error);
      alert("Could not find that location");
    }
  };

  return (
    <div className={styles.wrapper}>
      <input
        className={styles.input}
        placeholder="📍 Set your current location"
        value={text}
        onChange={handleChange}
      />

      {suggestions.length > 0 && (
        <div className={styles.list}>
          {suggestions.map((place) => (
            <button type="button" key={place} onClick={() => handleSelect(place)}>
              {place}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LocationSearch;