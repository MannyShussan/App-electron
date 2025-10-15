import { createContext } from "react";
import type { ConfigContextType } from "../../type/config";

const initialContext: ConfigContextType = {
  loading: true,
};

export const ConfigContext = createContext<ConfigContextType>(initialContext);
