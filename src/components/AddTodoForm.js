import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo, addRandomTodoAsync } from "../redux/actions";
import "../styles/main.css";

const AddTodoForm = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim()) {
      dispatch(addTodo(text));
      setText("");
    }
  };

  return (
    <>
      <input
        type="text"
        placeholder="Enter todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="inpMain"
      />
      <button onClick={handleAdd} className="addBtn BtnTodo mx-2">
        Add Todo
      </button>
      <button className="addBtn BtnRandom mx-2" onClick={() => dispatch(addRandomTodoAsync())}>
        Add Random Todo
      </button>
    </>
  );
};
export default AddTodoForm;
