import React from "react";
import Heading from "./Components/Heading";
import Paragraph from "./Components/Paragraph";
import ImageComp from "./Components/ImageComp";
import ListComp from "./Components/ListComp";
import TableComp from "./Components/TableComp";
import "./App.css";

function App() {
  return (
    <div>
      <Heading />
      <Paragraph />
      <ImageComp />
      <ListComp />
      <TableComp />
    </div>
  );
}

export default App;
