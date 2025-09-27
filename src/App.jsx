import axios from "axios";
import { useState, useEffect } from "react";

function App() {
  const [datas, setDatas] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const API_URL = "http://localhost:8080/api/notes/adduser";

  // Fetch notes
  useEffect(() => {
    axios
      .get(API_URL, {
        headers: { "ngrok-skip-browser-warning": "true" },
      })
      .then((res) => setDatas(res.data))
      .catch((err) => console.error("Error fetching notes:", err));
  }, []);

  // Create note
  function sendData(e) {
    e.preventDefault();

    const newNote = {
      title,
      content,
      createdAt: new Date().toISOString(),
    };

    axios
      .post(API_URL, newNote, {
        headers: { "ngrok-skip-browser-warning": "true" },
      })
      .then(() => window.location.reload())
      .catch((err) => console.error(err));
  }

  // Delete note
  function deleteData(id) {
    axios.delete`${API_URL}/${id}`,
      {
        headers: { "ngrok-skip-browser-warning": "true" },
      }
        .then(() => window.location.reload())
        .catch((err) => console.error("Error deleting note:", err));
  }

  // Update note
  function updateData(id, oldTitle, oldContent) {
    const newTitle = prompt("Enter new title", oldTitle);
    const newContent = prompt("Enter new content", oldContent);

    if (newTitle !== null && newContent !== null) {
      axios
        .put(
          `${API_URL}/${id}`,
          { title: newTitle, content: newContent },
          { headers: { "ngrok-skip-browser-warning": "true" } }
        )
        .then(() => window.location.reload())
        .catch((err) => console.error("Error updating note:", err));
    }
  }

  return (
    <div className="p-6">
      {/* Notes Table */}
      <h1 className="text-xl font-bold mb-4">Notes</h1>
      <table className="min-w-full border border-gray-300 rounded mb-6">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border-b">Title</th>
            <th className="p-2 border-b">Content</th>
            <th className="p-2 border-b">Created At</th>
            <th className="p-2 border-b">Actions</th>
          </tr>
        </thead>
        <tbody>
          {datas.map((data) => (
            <tr key={data.id} className="hover:bg-gray-50">
              <td className="p-2 border-b">{data.title}</td>
              <td className="p-2 border-b">{data.content}</td>
              <td className="p-2 border-b">{data.createdAt}</td>
              <td className="p-2 border-b flex gap-2">
                <button
                  className="px-3 py-1 bg-green-500 text-white rounded"
                  onClick={() => updateData(data.id, data.title, data.content)}
                >
                  Edit
                </button>
                <button
                  className="px-3 py-1 bg-red-500 text-white rounded"
                  onClick={() => deleteData(data.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Add Note Form */}
      <form onSubmit={sendData} className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Add Note</h2>
        <input
          type="text"
          className="border p-2 rounded"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          className="border p-2 rounded"
          placeholder="Enter content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-3 py-2 rounded"
        >
          Create Note
        </button>
      </form>
    </div>
  );
}

export default App;
