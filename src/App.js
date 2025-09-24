import React, { useState } from 'react';
import PathfindingVisualizer from './PathfindingVisualizer/PathfindingVisualizer';
import './App.css';

function App() {
  const [algorithm, setAlgorithm] = useState('dijkstra');
  const [startRow, setStartRow] = useState(5);
  const [startCol, setStartCol] = useState(5);
  const [endRow, setEndRow] = useState(15);
  const [endCol, setEndCol] = useState(30);

  const visualizeAlgorithm = () => {
    // This function will trigger the visualization in the PathfindingVisualizer component
    // You can handle additional logic here if needed
  };

  return (
    <div className="App">
      <div className="main-layout">
        <div className="sidebar">
          <div className="sidebar-header">
            <h1>Pathfinding Visualizer</h1>
            <p>Interactive visualization of pathfinding algorithms</p>
          </div>
          
          <div className="control-section">
            <h3>Algorithm Selection</h3>
            <div className="select-container">
              <label htmlFor="algorithm-select">Choose Algorithm:</label>
              <select 
                id="algorithm-select" 
                value={algorithm} 
                onChange={(e) => setAlgorithm(e.target.value)}
                className="algorithm-select"
              >
                <option value="dijkstra">Dijkstra</option>
                <option value="bfs">BFS</option>
              </select>
            </div>
          </div>

          <div className="control-section">
            <h3>Start Position</h3>
            <div className="coordinates-container">
              <div className="coordinate-input">
                <label htmlFor="start-row">Row:</label>
                <input 
                  type="number" 
                  id="start-row" 
                  value={startRow} 
                  onChange={(e) => setStartRow(parseInt(e.target.value) || 0)} 
                  min="0" 
                  max="19"
                  className="coordinate-field"
                />
              </div>
              <div className="coordinate-input">
                <label htmlFor="start-col">Column:</label>
                <input 
                  type="number" 
                  id="start-col" 
                  value={startCol} 
                  onChange={(e) => setStartCol(parseInt(e.target.value) || 0)} 
                  min="0" 
                  max="34"
                  className="coordinate-field"
                />
              </div>
            </div>
          </div>

          <div className="control-section">
            <h3>End Position</h3>
            <div className="coordinates-container">
              <div className="coordinate-input">
                <label htmlFor="end-row">Row:</label>
                <input 
                  type="number" 
                  id="end-row" 
                  value={endRow} 
                  onChange={(e) => setEndRow(parseInt(e.target.value) || 0)} 
                  min="0" 
                  max="19"
                  className="coordinate-field"
                />
              </div>
              <div className="coordinate-input">
                <label htmlFor="end-col">Column:</label>
                <input 
                  type="number" 
                  id="end-col" 
                  value={endCol} 
                  onChange={(e) => setEndCol(parseInt(e.target.value) || 0)} 
                  min="0" 
                  max="34"
                  className="coordinate-field"
                />
              </div>
            </div>
          </div>

          <div className="control-section">
            <h3>Instructions</h3>
            <div className="instructions">
              <p><strong>Draw Walls:</strong> Click and drag to create obstacles</p>
              <p><strong>Move Start/End:</strong> Use the coordinate inputs above</p>
              <p><strong>Visualize:</strong> Click the visualize button to run the algorithm</p>
              <p><strong>Clear:</strong> Use Clear Grid to reset the maze</p>
            </div>
          </div>

          <div className="legend">
            <h3>Legend</h3>
            <div className="legend-item">
              <div className="legend-color start"></div>
              <span>Start Node</span>
            </div>
            <div className="legend-item">
              <div className="legend-color finish"></div>
              <span>End Node</span>
            </div>
            <div className="legend-item">
              <div className="legend-color wall"></div>
              <span>Wall</span>
            </div>
            <div className="legend-item">
              <div className="legend-color visited"></div>
              <span>Visited</span>
            </div>
            <div className="legend-item">
              <div className="legend-color path"></div>
              <span>Shortest Path</span>
            </div>
          </div>
        </div>

        <div className="visualizer-section">
          <PathfindingVisualizer
            algorithm={algorithm}
            startRow={startRow}
            startCol={startCol}
            endRow={endRow}
            endCol={endCol}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
