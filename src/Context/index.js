import { createContext } from "react";

// Split contexts so components that only clear/update search never re-render while typing
export const QueryValueContext = createContext("");
export const QuerySetterContext = createContext(() => {});
