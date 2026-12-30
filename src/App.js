import React from "react";
import Addtask from "./components/Addtask";
import ListTask from "./components/ListTask";

export default function App() {
  return (
    <div>
      <h1>Redux ToDo</h1>
      <Addtask />
      <ListTask />
    </div>
  );
}
