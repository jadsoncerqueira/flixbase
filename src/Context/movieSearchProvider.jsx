import { useCallback, useState } from "react";
import PropTypes from "prop-types";
import { QuerySetterContext, QueryValueContext } from ".";

export const QuerySearchProvider = ({ children }) => {
  const [query, setQueryState] = useState("");

  const setQuery = useCallback((value) => {
    setQueryState(value);
  }, []);

  return (
    <QuerySetterContext.Provider value={setQuery}>
      <QueryValueContext.Provider value={query}>
        {children}
      </QueryValueContext.Provider>
    </QuerySetterContext.Provider>
  );
};

QuerySearchProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
