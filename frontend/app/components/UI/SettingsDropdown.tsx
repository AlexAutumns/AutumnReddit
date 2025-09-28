import React, { useState } from "react";

const SettingsDropdown: React.FC = () => {
    const [open, setOpen] = useState(false);
    const [nsfwBlur, setNsfwBlur] = useState(true);

    const toggleNsfw = () => {
        setNsfwBlur(!nsfwBlur);
        console.log("NSFW blur is now:", !nsfwBlur);
    };

    return (
        <div className="relative">
            <button
                onClick={() => setOpen(!open)}
                className="px-2 py-1 bg-gray-800 rounded-md hover:bg-gray-700"
            >
                ⚙️ Settings
            </button>
            {open && (
                <ul className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-700 rounded-md shadow-lg z-10">
                    <li
                        className="px-4 py-2 hover:bg-gray-700 cursor-pointer flex justify-between items-center"
                        onClick={toggleNsfw}
                    >
                        NSFW Blur
                        <input
                            type="checkbox"
                            checked={nsfwBlur}
                            readOnly
                            className="ml-2"
                        />
                    </li>
                    {/* Future settings can go here */}
                </ul>
            )}
        </div>
    );
};

export default SettingsDropdown;
