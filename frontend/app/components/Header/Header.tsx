import React from "react";
import SearchBar from "../UI/SearchBar";
import HistoryDropdown from "../UI/HistoryDropdown";
import SettingsDropdown from "../UI/SettingsDropdown";

const Header: React.FC = () => {
    return (
        <header className="flex items-center justify-between p-4 bg-gray-900 shadow-md">
            <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-gray-100">
                    AutumnReddit
                </h1>
            </div>
            <div className="flex items-center gap-4">
                <SearchBar />
                <HistoryDropdown />
                <SettingsDropdown />
            </div>
        </header>
    );
};

export default Header;
