import React from 'react'

const EntryList = ({entries}) => {

  // sort entries newest first
  const sorted = [...entries].sort((a, b) => new Date(b.date) - new Date(a.date));

  if (sorted.length === 0) {
    return (
      <div className="text-center text-gray-500 italic mt-10">
        No entries yet. Start writing your story today!
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      {sorted.map((entry) => (
        <div key={entry.date} className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-xl font-bold text-gray-800 mb-2">{entry.title}</h3>
          <p className="text-sm text-gray-500 mb-4">{new Date(entry.date).toLocaleDateString()}</p>
          <p className="text-gray-700 whitespace-pre-wrap">{entry.description}</p>
          <p className="text-blue-500 mt-4"><a href={entry.url} target="_blank" rel="noopener noreferrer">Related Link</a></p>
        </div>
      ))}
    </div>
  )
}


export default EntryList;
