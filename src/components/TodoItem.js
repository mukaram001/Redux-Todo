import React from "react";
import { useDispatch } from "react-redux";
import { toggleTodo, deleteTodo } from "../redux/actions";
import { MdOutlineCancel } from "react-icons/md";
import "../styles/main.css";
const TodoItem = ({ todo }) => {
  const dispatch = useDispatch();

  return (
    <li className="pt-4">
      <span
        className={`listText px-3 mt-2 ${todo.completed ? "line-through" : ""}`}
        onClick={() => dispatch(toggleTodo(todo.id))}
      >
        {todo.text}
      </span>
      <button
        className="crossBtn"
        onClick={() => dispatch(deleteTodo(todo.id))}
      >
        {" "}
        <MdOutlineCancel />
      </button>
    </li>
  );
};
export default TodoItem;
