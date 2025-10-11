// src/App.tsx
import React, { Suspense } from "react";
import "../styles/globals.scss";
import Home from "@/pages/home";

const App: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Home />
    </Suspense>
  );
};

export default App;
