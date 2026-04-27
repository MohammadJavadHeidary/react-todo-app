export default function TodoList({ listOfTodos }) {
  const items = listOfTodos?.map(item => (
    <li 
      key={item.id}
      className="bg-white shadow-md rounded-lg p-3 mb-3 flex items-center justify-between"
    >
      <p className="text-gray-800">{item.text}</p>
    </li>
  ))

  return (
    <div className="mt-6">
      <ul className="max-w-md mx-auto">
        {items}
      </ul>
    </div>
  )
}
