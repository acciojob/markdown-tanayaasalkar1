
import React from 'react';
import ReactMarkdown from 'react-markdown';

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
