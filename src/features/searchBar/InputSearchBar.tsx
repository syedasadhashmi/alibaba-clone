import { useEffect, useState } from "react";
import "./InputSearchBar.css";

const InputSearchBar = () => {
  const [placeHolderSuggestions] = useState(["clothes", "batteries", "iphone"]);
  const [indexes, setIndexes] = useState(0);
  useEffect(() => {
    const timeInterval = setInterval(() => {
      setIndexes((prev) => {
        if (prev <= 0) {
          return placeHolderSuggestions.length - 1;
        }
        return prev - 1;
      });
    }, 3000);
    return () => {
      clearInterval(timeInterval);
    };
  }, []);
  return (
    <div className="relative ml-12 border p-2 rounded-lg w-full">
      <input
        // placeholder={placeHolderSuggestions.map((i) => i)[indexes]}
        className=""
      />
      <span
        className="absolute left-2 top-2 text-gray-400 transition-all duration-300 animate-slide-up"
        key={indexes}
      >
        {placeHolderSuggestions[indexes]}
      </span>
    </div>
  );
};

export default InputSearchBar;
