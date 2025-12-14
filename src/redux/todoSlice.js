import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	todos: [],
};
const todoSlice = createSlice({
	name: "todos",
	initialState,
	reducers: {
		addTodo: (state, action) => {
			let nextId = state.todos.length > 0 ? state.todos[state.todos.length-1].id + 1:1;
			state.todos.push({id: nextId, todo: action.payload})
			
		},
		removeTodo: (state, action) => {
			state.todos = state.todos.filter((todo)=> todo.id != action.payload)
		},
		updateTodo: (state, action)=>{
			const {id, todo} = action.payload
			const updateTodo = state.todos.find(todo =>  todo.id == id)
			if(updateTodo){
				updateTodo.todo = todo
			}
			console.log("update todo");
			
		}
	},
});
export const { addTodo, removeTodo, updateTodo } = todoSlice.actions;
export default todoSlice.reducer;
