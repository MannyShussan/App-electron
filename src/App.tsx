import { useState } from "react";
import "./App.scss";
import { FormatText } from "./pages/formatText/formatText";
import { MenuPage } from "./pages/menu/menu";
import { NavBar } from "./components/navBar/navBar";
import { NewExpericente } from "./pages/newExperience/newExperience";

interface AppState {
  menuIsOpened: boolean;
  currentPage: number;
}

const initialState: AppState = {
  menuIsOpened: true,
  currentPage: 0,
};

const pages = [<div></div>, <FormatText />, <NewExpericente />];

function App() {
  const [appState, setAppState] = useState<AppState>(initialState);

  const menuState = (state: boolean) => {
    setAppState((currentState) => {
      return { ...currentState, menuIsOpened: state };
    });
  };

  return (
    <>
      <NavBar
        menuHandleClick={() => {
          menuState(true);
        }}
      />

      {pages[appState.currentPage]}

      {(appState.menuIsOpened || appState.currentPage === 0) && (
        <MenuPage
          onClose={(page: number) => {
            setAppState((currentState) => {
              return { ...currentState, currentPage: page };
            });
            menuState(false);
          }}
        />
      )}
    </>
  );
}

export default App;
