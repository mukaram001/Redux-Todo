// Action Types
export const ADD_TODO = 'ADD_TODO';
export const TOGGLE_TODO = 'TOGGLE_TODO';
export const DELETE_TODO = 'DELETE_TODO';

// Action Creators
export const addTodo = (text) => ({
  type: ADD_TODO,
  payload: text
});

export const toggleTodo = (id) => ({
  type: TOGGLE_TODO,
  payload: id
});

export const deleteTodo = (id) => ({
  type: DELETE_TODO,
  payload: id
});

// Bonus: Async action (manual dispatch)
export const addRandomTodoAsync = () => (dispatch) => {
  setTimeout(() => {
    const randomTodo = `Random Task ${Math.floor(Math.random() * 100)}`;
    dispatch(addTodo(randomTodo));
  }, 1000);
};
