import { useDispatch } from "react-redux";
import { updateTodo } from "../redux/todoSlice";
const editTodo = ({ editTodo, setIsEditOpen, id, setEditTodo }) => {
	const dispatch = useDispatch()
	const handleChange = (e) => {
				setEditTodo(e.target.value);
	};

	const updateTask =()=>{
		dispatch(updateTodo({id, todo : editTodo}))
		setIsEditOpen(false)
	}
	return (
		<div className="h-screen inset-0 w-screen absolute flex justify-center flex-col  items-center bg-gray-500/70">
			<form
				className="bg-white p-6">
				<div className="flex flex-col gap-3 my-6">
					<input
						onChange={handleChange}
						value={editTodo}
						type="text"
						className="p-6 grow bg-gray-300 text-xl rounded-xl w-96"
					/>
					<div className="flex gap-3 justify-self-stretch w-full">
						<button
							className="bg-red-700/40 text-rose-600 flex-1  p-6 text-xl rounded-xl"
							onClick={() => setIsEditOpen(false)}>
							Cancel
						</button>
						<button onClick={updateTask} className="bg-green-400/90 text-green-900 flex-1 p-6 text-xl rounded-xl">
							Update
						</button>
					</div>
				</div>
			</form>
		</div>
	);
};

export default editTodo;
