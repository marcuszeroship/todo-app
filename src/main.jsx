import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  const STORAGE_KEY = 'todo-app-data';
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : { lists: {} };
  });

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setData(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const addList = (name, hashtag) => {
    const id = Date.now().toString();
    setData(prev => ({
      ...prev,
      lists: {
        ...prev.lists,
        [hashtag]: { id, name, items: [] },
      },
    }));
  };

  const addItem = (hashtag, text) => {
    const id = Date.now().toString();
    const list = data.lists[hashtag];
    if (!list) return;
    setData(prev => ({
      ...prev,
      lists: {
        ...prev.lists,
        [hashtag]: {
          ...prev.lists[hashtag],
          items: [...prev.lists[hashtag].items, { id, text, completed: false }],
        },
      },
    }));
  };

  const toggleItem = (hashtag, id) => {
    setData(prev => {
      const list = prev.lists[hashtag];
      if (!list) return prev;
      return {
        ...prev,
        lists: {
          ...prev.lists,
          [hashtag]: {
            ...prev.lists[hashtag],
            items: prev.lists[hashtag].items.map(item =>
              item.id === id ? { ...item, completed: !item.completed } : item
            ),
          },
        },
      };
    });
  };

  const removeItem = (hashtag, id) => {
    setData(prev => {
      const list = prev.lists[hashtag];
      if (!list) return prev;
      return {
        ...prev,
        lists: {
          ...prev.lists,
          [hashtag]: {
            ...prev.lists[hashtag],
            items: prev.lists[hashtag].items.filter(item => item.id !== id),
          },
        },
      };
    });
  };

  const getLists = () => Object.values(data.lists);
  const getItems = (hashtag) => data.lists[hashtag]?.items ?? [];

  const [newListName, setNewListName] = useState('');
  const [newListHashtag, setNewListHashtag] = useState('');
  const [newItemText, setNewItemText] = useState('');
  const [currentHashtag, setCurrentHashtag] = useState('');

  const handleAddList = () => {
    if (newListName.trim() && newListHashtag.trim()) {
      addList(newListName, newListHashtag);
      setNewListName('');
      setNewListHashtag('');
    }
  };

  const handleAddItem = () => {
    if (newItemText.trim() && currentHashtag) {
      addItem(newListHashtag, newItemText);
      setNewItemText('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Todo App</h1>

      <div className="mb-6">
        <input
          type="text"
          placeholder="List name"
          value={newListName}
          onChange={e => setNewListName(e.target.value)}
          className="border p-2 w-full mb-2"
        />
        <input
          type="text"
          placeholder="Hashtag (e.g., #work)"
          value={newListHashtag}
          onChange={e => setNewListHashtag(e.target.value)}
          className="border p-2 w-full mb-2"
        />
        <button
          onClick={handleAddList}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add List
        </button>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Current List: {currentHashtag}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {getLists().map(list => (
            <div key={list.id} className="border p-4">
              <h3 className="text-xl font-semibold">{list.name}</h3>
              <ul className="space-y-2">
                {getItems(currentHashtag).filter(item => item.listId === list.id).map(item => (
                  <li key={item.id} className="flex items-center justify-between py-1">
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => toggleItem(currentHashtag, item.id)}
                      className="mr-2"
                    />
                    <span className={item.completed ? 'line-through text-gray-500' : 'text-gray-800'}>
                      {item.text}
                    </span>
                    <button
                      onClick={() => removeItem(currentHashtag, item.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Search by Hashtag</h2>
        <select
          value={currentHashtag}
          onChange={e => setCurrentHashtag(e.target.value)}
          className="border p-2 w-full mb-2"
        >
          <option value="">-- Select List --</option>
          {getLists().map(list => (
            <option key={list.id} value={list.hashtag}>
              {list.name} {list.hashtag}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="New item text"
          value={newItemText}
          onChange={e => setNewItemText(e.target.value)}
          className="border p-2 w-full mb-2"
        />
        <button
          onClick={handleAddItem}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Add Item
        </button>
      </div>

      <footer className="text-center text-gray-500 text-sm mt-8">
        Built with React + Tailwind (CDN)
      </footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

export default App;