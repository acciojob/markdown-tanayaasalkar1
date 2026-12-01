
import React, { useState, useEffect } from 'react';
import MarkdownEditor from './MarkdownEditor.jsx';
import './styles/App.css'

function App() {
    const [textarea, setTextarea] = useState("");
    const [preview, setPreview] = useState("");

    useEffect(() => {
        setPreview(textarea);
    }, [textarea]);

    return (
        <div className="app">

            <textarea
                className="textarea"
                name="textarea"
                value={textarea}
                onChange={(e) => setTextarea(e.target.value)}
                placeholder="Write Markdown here..."
            />

            <MarkdownEditor textarea={preview} />

        </div>
    );
}

export default App;
