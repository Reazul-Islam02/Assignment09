import { useEffect } from "react";

const useDynamicTitle = (title) => {
  useEffect(() => {
    document.title = `ToyTopia - ${title}`;
  }, [title]);
};

export default useDynamicTitle;