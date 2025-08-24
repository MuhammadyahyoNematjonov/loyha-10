import { useState } from "react"

export default function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState("")
  const [filter, setFilter] = useState("all")
  
  function addTodo() {
    if (input.trim()) {
      const newTodo = {
        id: Date.now(),
        text: input,
        completed: false,
        date: new Date().toLocaleString(),
      }
      setTodos([newTodo, ...todos])
      setInput("")
    }
  }
  
  function toggleTodo(id) {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    )
  }
  
  function clearCompleted() {
    setTodos(todos.filter((t) => !t.completed))
  }
  
  function clearAll() {
    setTodos([])
  }
  
  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.completed
    if (filter === "completed") return t.completed
    return true
  })
  
  const remaining = todos.filter((t) => !t.completed).length
  
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Todo List
        </h1>
        
        {/* Input va controls */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="Yangi vazifa... (Enter)"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={addTodo}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Qo'shish
          </button>
        </div>
        
        {/* Filter tugmalari va qolgan soni */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex gap-2">
            <button
              onClick={() => setFilter("all")}
              className={`px-3 py-1 text-sm rounded-lg ${
                filter === "all"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Barchasi
            </button>
            <button
              onClick={() => setFilter("active")}
              className={`px-3 py-1 text-sm rounded-lg ${
                filter === "active"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Faol
            </button>
            <button
              onClick={() => setFilter("completed")}
              className={`px-3 py-1 text-sm rounded-lg ${
                filter === "completed"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Bajarilgan
            </button>
          </div>
          <span className="text-gray-600 font-medium">Qolgan: {remaining}</span>
        </div>
        
        {/* Task ro'yxati */}
        <div className="space-y-3 mb-6 max-h-80 overflow-y-auto">
          {filteredTodos.length > 0 ? (
            filteredTodos.map((todo) => (
              <div
                key={todo.id}
                className={`flex items-start gap-3 p-3 border border-gray-200 rounded-lg ${
                  todo.completed ? "bg-gray-50" : ""
                }`}
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="mt-1 w-5 h-5 text-blue-500 rounded focus:ring-blue-400"
                />
                <div className="flex-1">
                  <p className={`text-gray-800 ${todo.completed ? "line-through text-gray-500" : ""}`}>
                    {todo.text}
                  </p>
                  <span className="text-xs text-gray-400">{todo.date}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">
              Hech qanday vazifa topilmadi
            </div>
          )}
        </div>
        
        {/* Pastki tugmalar */}
        <div className="flex gap-3">
          <button
            onClick={clearCompleted}
            className="flex-1 px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
          >
            Bajarilganlarni tozalash
          </button>
          <button
            onClick={clearAll}
            className="flex-1 px-4 py-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition"
          >
            Hammasini o'chirish
          </button>
        </div>
      </div>
    </div>
  )
}