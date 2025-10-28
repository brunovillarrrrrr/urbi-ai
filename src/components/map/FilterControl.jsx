import React from 'react';

export const FilterControl = ({ onFilterChange, filterValue }) => {
  return (
    <div className="leaflet-bottom leaflet-left" style={{ pointerEvents: 'all' }}>
      <div className="leaflet-control bg-white p-2 rounded-lg shadow-lg">
        <label htmlFor="urbi-score-filter" className="block text-sm font-medium text-gray-700">
          URBI Score Mínimo: {filterValue}
        </label>
        <input
          id="urbi-score-filter"
          type="range"
          min="0"
          max="100"
          value={filterValue}
          onChange={(e) => onFilterChange(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
        />
      </div>
    </div>
  );
};