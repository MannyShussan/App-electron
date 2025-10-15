import React, { useState } from "react";
import { ConfigContext } from "./configContext";

interface State {
  nada?: string;
}

interface Props {
  children: React.ReactNode;
}

const initialState: State = {};

export function ConfigContextType({ children }: Props) {
  const [state, setState] = useState<State>(initialState);

  return (
    <ConfigContext.Provider value={{ loading: true }}>
      {children}
    </ConfigContext.Provider>
  );
}
