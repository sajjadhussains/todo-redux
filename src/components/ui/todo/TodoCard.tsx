export default function TodoCard() {
  return (
    <div className="bg-white flex items-center justify-between p-3 rounded-md">
      <input type="checkbox" name="" id="" />
      <p className="font-semibold">Todo Title</p>
      <p>Time</p>
      <p>description</p>
      <div className="space-x-3">
        <button>Del</button>
        <button>Edit</button>
      </div>
    </div>
  );
}
