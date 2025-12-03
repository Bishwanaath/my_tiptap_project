import { useEditor, EditorContent, Editor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import Highlight from '@tiptap/extension-highlight';
import { TextStyle }from '@tiptap/extension-text-style';
import { Color } from '@tiptap/extension-color';
import FontFamily from '@tiptap/extension-font-family';
import { useState } from 'react';

const MenuBar = ({ editor }: { editor: Editor | null }) => {
    if (!editor) return null;

    const buttonStyle = (isActive: boolean) => ({
        padding: '0.5rem 0.75rem',
        borderRadius: '0.25rem',
        backgroundColor: isActive ? '#3b82f6' : 'white',
        color: isActive ? 'white' : 'black',
        border: isActive ? 'none' : '1px solid #d1d5db',
        cursor: 'pointer',
        fontSize: '14px',
    });

    const disabledStyle = {
        opacity: 0.5,
        cursor: 'not-allowed',
    };

    return (
        <div style={{
            borderBottom: '1px solid #d1d5db',
            padding: '0.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.25rem',
            backgroundColor: '#f9fafb'
        }}>
            <button
                onClick={() => editor.chain().focus().toggleBold().run()}
                style={buttonStyle(editor.isActive('bold'))}
            >
                Bold
            </button>
            <button
                onClick={() => editor.chain().focus().toggleItalic().run()}
                style={buttonStyle(editor.isActive('italic'))}
            >
                Italic
            </button>
            <button
                onClick={() => editor.chain().focus().toggleUnderline().run()}
                style={buttonStyle(editor.isActive('underline'))}
            >
                Underline
            </button>
            <button
                onClick={() => editor.chain().focus().toggleStrike().run()}
                style={buttonStyle(editor.isActive('strike'))}
            >
                Strike
            </button>

            <div style={{ width: '1px', backgroundColor: '#d1d5db', margin: '0 0.25rem' }}></div>

            <button
                onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                style={buttonStyle(editor.isActive('heading', { level: 1 }))}
            >
                H1
            </button>
            <button
                onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                style={buttonStyle(editor.isActive('heading', { level: 2 }))}
            >
                H2
            </button>
            <button
                onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                style={buttonStyle(editor.isActive('heading', { level: 3 }))}
            >
                H3
            </button>

            <div style={{ width: '1px', backgroundColor: '#d1d5db', margin: '0 0.25rem' }}></div>

            <button
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                style={buttonStyle(editor.isActive('bulletList'))}
            >
                • List
            </button>
            <button
                onClick={() => editor.chain().focus().toggleOrderedList().run()}
                style={buttonStyle(editor.isActive('orderedList'))}
            >
                1. List
            </button>

            <div style={{ width: '1px', backgroundColor: '#d1d5db', margin: '0 0.25rem' }}></div>

            <button
                onClick={() => editor.chain().focus().setTextAlign('left').run()}
                style={buttonStyle(editor.isActive({ textAlign: 'left' }))}
            >
                ⬅
            </button>
            <button
                onClick={() => editor.chain().focus().setTextAlign('center').run()}
                style={buttonStyle(editor.isActive({ textAlign: 'center' }))}
            >
                ↔
            </button>
            <button
                onClick={() => editor.chain().focus().setTextAlign('right').run()}
                style={buttonStyle(editor.isActive({ textAlign: 'right' }))}
            >
                ➡
            </button>

            <div style={{ width: '1px', backgroundColor: '#d1d5db', margin: '0 0.25rem' }}></div>

            <input
                type="color"
                onInput={(e) => editor.chain().focus().setColor(e.currentTarget.value).run()}
                value={editor.getAttributes('textStyle').color || '#000000'}
                style={{ width: '40px', height: '32px', borderRadius: '0.25rem', border: '1px solid #d1d5db', cursor: 'pointer' }}
                title="Text color"
            />

            <button
                onClick={() => editor.chain().focus().toggleHighlight().run()}
                style={{
                    ...buttonStyle(editor.isActive('highlight')),
                    backgroundColor: editor.isActive('highlight') ? '#fef08a' : 'white'
                }}
            >
                Highlight
            </button>

            <div style={{ width: '1px', backgroundColor: '#d1d5db', margin: '0 0.25rem' }}></div>

            <select
                onChange={(e) => {
                    const value = e.currentTarget.value;
                    if (value === 'default') {
                        editor.chain().focus().unsetFontFamily().run();
                    } else {
                        editor.chain().focus().setFontFamily(value).run();
                    }
                }}
                style={{ padding: '0.5rem', borderRadius: '0.25rem', border: '1px solid #d1d5db', backgroundColor: 'white' }}
                value={editor.getAttributes('textStyle').fontFamily || 'default'}
            >
                <option value="default">Default</option>
                <option value="Inter">Inter</option>
                <option value="Comic Sans MS, Comic Sans">Comic Sans</option>
                <option value="serif">Serif</option>
                <option value="monospace">Monospace</option>
                <option value="cursive">Cursive</option>
            </select>

            <div style={{ width: '1px', backgroundColor: '#d1d5db', margin: '0 0.25rem' }}></div>

            <button
                onClick={() => editor.chain().focus().undo().run()}
                disabled={!editor.can().undo()}
                style={{
                    ...buttonStyle(false),
                    ...((!editor.can().undo()) ? disabledStyle : {})
                }}
            >
                ↶ Undo
            </button>
            <button
                onClick={() => editor.chain().focus().redo().run()}
                disabled={!editor.can().redo()}
                style={{
                    ...buttonStyle(false),
                    ...((!editor.can().redo()) ? disabledStyle : {})
                }}
            >
                ↷ Redo
            </button>
        </div>
    );
};

export default function TipTapEditor() {
    const [isEditing, setIsEditing] = useState(false);

    const editor = useEditor({
        extensions: [
            StarterKit,
            Underline,
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
            Highlight,
            TextStyle,
            Color,
            FontFamily,
        ],
        content: '<p>Click here to edit this text...</p>',
        editable: false, // Start as non-editable
        onFocus: () => {
            setIsEditing(true);
        },
        onBlur: () => {
            // Small delay to allow clicking toolbar buttons
            setTimeout(() => {
                setIsEditing(false);
            }, 200);
        },
    });

    const handleClick = () => {
        if (!isEditing && editor) {
            editor.setEditable(true);
            editor.commands.focus();
            setIsEditing(true);
        }
    };

    return (
        <div style={{ maxWidth: '56rem', margin: '2rem auto' }}>
            <div
                style={{
                    border: isEditing ? '1px solid #3b82f6' : '1px solid transparent',
                    borderRadius: '0.5rem',
                    backgroundColor: 'white',
                    transition: 'border-color 0.2s',
                    cursor: isEditing ? 'text' : 'pointer'
                }}
                onClick={handleClick}
            >
                {isEditing && <MenuBar editor={editor} />}
                <div style={{ padding: '1rem', minHeight: '100px' }}>
                    <EditorContent editor={editor} />
                </div>
            </div>

            {isEditing && (
                <button
                    onClick={() => {
                        setIsEditing(false);
                        editor?.setEditable(false);
                    }}
                    style={{
                        marginTop: '1rem',
                        padding: '0.5rem 1rem',
                        backgroundColor: '#3b82f6',
                        color: 'white',
                        border: 'none',
                        borderRadius: '0.25rem',
                        cursor: 'pointer'
                    }}
                >
                    Done Editing
                </button>
            )}
        </div>
    );
}