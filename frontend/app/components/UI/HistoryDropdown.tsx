import React, { useState } from "react";

const HistoryDropdown: React.FC = () => {
    const [open, setOpen] = useState(false);

    // Example placeholder data
    const historyItems = ["/r/reactjs", "/r/typescript", "/r/javascript"];

    return (
        <div className="relative">
            <button
                onClick={() => setOpen(!open)}
                className="px-2 py-1 bg-gray-800 rounded-md hover:bg-gray-700"
            >
                🕘 History
            </button>
            {open && (
                <ul className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-700 rounded-md shadow-lg z-10">
                    {historyItems.map((item, index) => (
                        <li
                            key={index}
                            className="px-4 py-2 hover:bg-gray-700 cursor-pointer"
                            onClick={() => {
                                console.log("Go to:", item);
                                setOpen(false);
                            }}
                        >
                            {item}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default HistoryDropdown;
