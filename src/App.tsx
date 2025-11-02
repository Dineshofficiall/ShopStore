import React from "react";
import Nav from "./view/nav/Nav";
import { Routes } from "./routes/Routes";
import ThemeConfig from "./routes/ThemeConfig";

const App: React.FC = () => {
  return (
    <>
      <ThemeConfig>
        <Nav />
        <Routes />
      </ThemeConfig>
    </>
  );
};

export default App;
