import React from 'react';
import AddTodoForm from './components/AddTodoForm';
import TodoList from './components/TodoList';

export default function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Redux Todo List</h2>
      <AddTodoForm />
      <TodoList />
    </div>
  );
}
