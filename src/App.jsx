import React, { useState } from "react";

import { Header } from "./Components/HeaderComponent";
import { Body } from "./Components/Body/BodyComponent";

const App = () => {
  return (
    <div className="bg-gray-900 min-h-screen outline-none">
      <Header />
      <Body role="Frontend Developer" />
    </div>
  );
};

export default App;
