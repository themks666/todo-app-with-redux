import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, removeTodo } from "./redux/todoSlice";
import { Edit, Trash } from "lucide-react";
import EditTodo from "./components/editTodo";
const App = () => {
	const dispatch = useDispatch();
	const todos = useSelector((state) => state.todoSlice.todos);
	const [newtodo, setNewtodo] = useState("");
	const [editTodo, setEditTodo] = useState("");
	const [todoId, setTodoId] = useState(null);
	
	const [isEditOpen, setIsEditOpen] = useState(false);
	const handleChange = (e) => {
		setNewtodo(e.target.value);
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		if (newtodo != "") {
			dispatch(addTodo(newtodo));
			setNewtodo("");
		}
	};
	return (
		<div className="flex justify-center overflow-auto w-screen h-screen">
			<div className="w-1/2 max-w-3xl ">
				<h1 className="text-4xl my-6 font-black text-center ">
					Start Your Day with US
				</h1>
				<form onSubmit={handleSubmit}>
					<div className="flex my-6">
						<input
							onChange={handleChange}
							value={newtodo}
							type="text"
							className="p-6 grow bg-gray-300 text-xl rounded-l-xl"
						/>
						<button className="bg-green-600  font-black p-6 text-white text-xl rounded-r-xl">
							Add Task
						</button>
					</div>
				</form>
				{todos.map((todo, index) => {
					return (
						<div
							className="bg-gray-300 flex items-center rounded-lg my-1 p-2 text-xl"
							key={index}>
							<span className="text-2xl w-10 flex justify-center items-center mr-3 aspect-square">
								{index + 1}
							</span>
							<div className="grow flex justify-between p-3">
								{todo.todo}
								<div className="flex gap-3">
									<span className="text-green-500">
										<Edit onClick={() => {
											setEditTodo(todo.todo)
											setTodoId(todo.id)
											setIsEditOpen((p) => !p)
										}}></Edit>
									</span>
									<span className="text-rose-500">
										<Trash
											onClick={() => dispatch(removeTodo(todo.id))}></Trash>
									</span>
								</div>
							</div>
						</div>
					);
				})}
				{isEditOpen && (
					<EditTodo
						setIsEditOpen={setIsEditOpen}
						editTodo={editTodo}
						setEditTodo={setEditTodo}
						id={todoId}></EditTodo>
				)}
			</div>
		</div>
	);
};

export default App;
