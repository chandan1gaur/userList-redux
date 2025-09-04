import React from 'react'

const Modal = ({ open, onClose, title, children, footer }) => {
    if (!open) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40" onClick={(e)=> e.target === e.currentTarget && onClose()}>
            <div className="bg-white rounded-lg shadow-lg w-full max-w-lg ">
                <div className="flex justify-between items-center p-4 border-b ">
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <button onClick={onClose} >&times;</button>
                </div>
                <div className="p-4">
                    {children}
                </div>
                {footer && <div className="p-4 border-t flex justify-end gap-2">
                    {footer}
                </div>}
            </div>
        </div>
    );
};
export default Modal;