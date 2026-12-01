
import React from 'react';
import ReactMarkdown from 'react-markdown';
import './styles/App.css'

function MarkdownEditor({ textarea }) {
    return (
        <div className="preview">
            <ReactMarkdown>
                {textarea}
            </ReactMarkdown>
        </div>
    );
}

export default MarkdownEditor;
