import React, { useState } from "react";

import { Header } from "./Components/HeaderComponent";
import { Body } from "./Components/Body/BodyComponent";

const App = () => {
  return (
    <div className="bg-gray-900 min-h-screen">
      <Header />
      <Body />
    </div>
  );
};

export default App;
