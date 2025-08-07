import TodoCard from "./TodoCard";

const TodoContainer = () => {
  return (
    <div>
      <div>
        <button>Add Todo</button>
        <button>Filter</button>
      </div>
      <div className="bg-red-500 w-full h-full rounded-xl p-5 space-y-5">
        <div className="bg-white text-center rounded-md p-3">
          <p className="font-semibold">There is no Todo Card</p>
        </div>
        <TodoCard />
      </div>
    </div>
  );
};

export default TodoContainer;
