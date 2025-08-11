import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  addItem,
  complateItem,
  deleteItem,
  fetchProducts,
  updateItem
} from '../redux/reduxTask/todoslice'

const Todolist = () => {
  const [inputText, setInputText] = useState("")
  const [isEditing, setIsEditing] = useState(false)
  const [editId, setEditId] = useState("")
  const [filter, setFilter] = useState("all")

  const dispatch = useDispatch()
  const task = useSelector((state) => state.todolistStore.todo)

  function getData() {
    dispatch(fetchProducts())
  }

  function handleDelete(id) {
    dispatch(deleteItem(id))
    alert("Task deleted successfully ")
  }

  function handleAdd() {
    if (!inputText.trim()) {
      alert("Please enter a valid task ")
      return
    }
    dispatch(addItem({ title: inputText }))
    alert("Task added successfully ")
    setInputText("")
    getData()
  }

  function handleEdit(item) {
    setIsEditing(true)
    setInputText(item.title)
    setEditId(item.id)
  }

  function handleUpdate() {
    dispatch(updateItem({ id: editId, updateData: { title: inputText } }))
    alert("Task updated successfully ")
    setIsEditing(false)
    setInputText("")
    getData()
  }

  function handleComplete(item) {
    dispatch(complateItem({ id: item.id, status: item.completed }))
  }

  const filteredTasks = task.filter((item) => {
    if (filter === "completed") return item.completed
    if (filter === "uncompleted") return !item.completed
    return true
  })

  useEffect(() => {
    getData()
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className=" w-[900px] mx-auto bg-white p-6 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-6"> My To-Do List</h1>

        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Enter your task..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {isEditing ? (
            <button
              onClick={handleUpdate}
              className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg transition"
            >
              Update
            </button>
          ) : (
            <button
              onClick={handleAdd}
              className="px-4 py-2 bg-fuchsia-600 hover:bg-fuchsia-700 text-white rounded-lg transition"
            >
              Add
            </button>
          )}
        </div>

          

        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-lg border ${
              filter === "all" ? "bg-blue-500 text-white" : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`px-4 py-2 rounded-lg border ${
              filter === "completed" ? "bg-green-500 text-white" : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            Completed
          </button>
          <button
            onClick={() => setFilter("uncompleted")}
            className={`px-4 py-2 rounded-lg border ${
              filter === "uncompleted" ? "bg-red-500 text-white" : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            Uncompleted
          </button>
        </div>

        {filteredTasks.length === 0 ? (
          <p className="text-center text-gray-500">No tasks found.</p>
        ) : (
          <ul className="space-y-3">
            {filteredTasks.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md transition"
              >
                <span
                  className={`flex-1 ${
                    item.completed ? "line-through text-gray-400" : "text-gray-800"
                  }`}
                >
                  {item.title}
                </span>
                <div className="flex gap-2 relative  w-[250px] h-[40px]  items-center">
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="px-3 py-1 bg-red-500 absolute right-[200px] w-[90px] h-[40px] hover:bg-red-600 text-white rounded-lg text-sm"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => handleEdit(item)}
                    className="px-3 py-1 bg-yellow-500 absolute right-[100px] w-[90px] h-[40px] hover:bg-yellow-600 text-white rounded-lg text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleComplete(item)}
                    className={`px-3 py-1 rounded-lg text-sm absolute right-[0px] w-[90px] h-[40px] ${
                      item.completed
                        ? "bg-gray-400 hover:bg-gray-500 text-white"
                        : "bg-green-500 hover:bg-green-600 text-white"
                    }`}
                  >
                    {item.completed ? "Undo" : "Complete"}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default Todolist