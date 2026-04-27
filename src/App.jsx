import React from "react";
import Hero1 from "./pages/homes/components/Hero1";
import { Route, Routes } from "react-router-dom";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Hero1 />} />
      </Routes>
    </>
  );
};

export default App;