import React, { useState } from "react";

import { Header } from "./Components/Header";
import { Body } from "./Components/Body/Body";

const App = () => {
  return (
    <div className="bg-gray-900 min-h-screen">
      <Header />
      <Body />
    </div>
  );
};

export default App;
