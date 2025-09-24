import React, { useState, useEffect } from 'react';
import { dijkstra } from '../algorithms/dijkstra';
import { bfs } from '../algorithms/bfs';
import Node from './Node/Node';
import './PathfindingVisualizer.css';

const PathfindingVisualizer = ({ algorithm, startRow, startCol, endRow, endCol }) => {
  const [grid, setGrid] = useState([]);
  const [mouseIsPressed, setMouseIsPressed] = useState(false);

  // Adjusted grid size for better visibility
  const GRID_ROWS = 20;
  const GRID_COLS = 35;

  useEffect(() => {
    const initialGrid = getInitialGrid();
    setGrid(initialGrid);
  }, []);

  const handleMouseDown = (row, col) => {
    const newGrid = getNewGridWithWallToggled(grid, row, col);
    setGrid(newGrid);
    setMouseIsPressed(true);
  };

  const handleRightClick = (row, col) => {
    const newGrid = getNewGridWithWeightToggled(grid, row, col);
    setGrid(newGrid);
  };

  const handleMouseEnter = (row, col) => {
    if (!mouseIsPressed) return;
    const newGrid = getNewGridWithWallToggled(grid, row, col);
    setGrid(newGrid);
  };

  const handleMouseUp = () => {
    setMouseIsPressed(false);
  };

  const clearGrid = () => {
    // Clear the grid state
    const newGrid = getInitialGrid();
    setGrid(newGrid);
    
    // Clear all visual classes from DOM elements
    const allNodes = document.querySelectorAll('.node');
    allNodes.forEach(node => {
      // Remove all algorithm-related classes but keep the base 'node' class
      node.className = 'node';
    });
    
    // Re-apply start and end node styling
    setTimeout(() => {
      const startNodeElement = document.getElementById(`node-${startRow}-${startCol}`);
      const endNodeElement = document.getElementById(`node-${endRow}-${endCol}`);
      
      if (startNodeElement) {
        startNodeElement.className = 'node node-start';
      }
      if (endNodeElement) {
        endNodeElement.className = 'node node-finish';
      }
    }, 0);
  };

  const clearPath = () => {
    // Keep the current grid (walls remain)
    // Only clear the algorithm visualization
    const allNodes = document.querySelectorAll('.node');
    allNodes.forEach(node => {
      // Remove algorithm-related classes but keep walls
      if (node.classList.contains('node-wall')) {
        node.className = 'node node-wall';
      } else if (node.classList.contains('node-start')) {
        node.className = 'node node-start';
      } else if (node.classList.contains('node-finish')) {
        node.className = 'node node-finish';
      } else {
        node.className = 'node';
      }
    });
  };

  const visualizeAlgorithm = () => {
    const startNode = grid[startRow][startCol];
    const endNode = grid[endRow][endCol];
    let path = [];

    switch (algorithm) {
      case 'dijkstra':
        path = dijkstra(grid, startNode, endNode);
        break;
      case 'bfs':
        path = bfs(grid, startNode, endNode);
        break;
      default:
        break;
    }

    const nodesInShortestPathOrder = getNodesInShortestPathOrder(endNode);
    animateAlgorithm(path, nodesInShortestPathOrder);
  };

  const animateAlgorithm = (visitedNodesInOrder, nodesInShortestPathOrder) => {
    for (let i = 0; i <= visitedNodesInOrder.length; i++) {
      if (i === visitedNodesInOrder.length) {
        setTimeout(() => {
          animateShortestPath(nodesInShortestPathOrder);
        }, 10 * i);
        return;
      }
      setTimeout(() => {
        const node = visitedNodesInOrder[i];
        if ((node.row === startRow && node.col === startCol) || (node.row === endRow && node.col === endCol)) {
          return;
        }
        document.getElementById(`node-${node.row}-${node.col}`).className = 'node node-visited';
      }, 10 * i);
    }
  };

  const animateShortestPath = (nodesInShortestPathOrder) => {
    for (let i = 0; i < nodesInShortestPathOrder.length; i++) {
      setTimeout(() => {
        const node = nodesInShortestPathOrder[i];
        if ((node.row === startRow && node.col === startCol) || (node.row === endRow && node.col === endCol)) {
          return;
        }
        document.getElementById(`node-${node.row}-${node.col}`).className = 'node node-shortest-path';
      }, 50 * i);
    }
  };

  return (
    <div className="pathfinding-container">
      <div className="controls-section">
        <div className="button-group">
          <button className="control-button primary" onClick={() => visualizeAlgorithm()}>
            Visualize {algorithm.charAt(0).toUpperCase() + algorithm.slice(1)}
          </button>
          <button className="control-button secondary" onClick={clearGrid}>
            Clear Grid
          </button>
          <button className="control-button secondary" onClick={clearPath}>
            Clear Path
          </button>
        </div>
        <div className="info-text">
          <p>• Click and drag to create walls </p>
          <p>• Right-click to cycle weights (1-5) </p>
          <p>• Green square= Start, Red square= End</p>
          <p><strong>Clear Grid:</strong> Removes all walls and resets maze</p>
          <p><strong>Clear Path:</strong> Keeps walls, only clears algorithm results</p>
          <p><strong>Weights:</strong> Higher weights make paths more expensive. Dijkstra considers weights, BFS doesn't.</p>
        </div>
      </div>
      
      <div className="grid-container">
        <div className="grid">
          {grid.map((row, rowIdx) => (
            <div key={rowIdx} className="grid-row">
              {row.map((node, nodeIdx) => (
                <Node
                  key={nodeIdx}
                  col={node.col}
                  row={node.row}
                  isStart={node.row === startRow && node.col === startCol}
                  isFinish={node.row === endRow && node.col === endCol}
                  isWall={node.isWall}
                  weight={node.weight}
                  onMouseDown={(row, col) => handleMouseDown(row, col)}
                  onMouseEnter={(row, col) => handleMouseEnter(row, col)}
                  onMouseUp={() => handleMouseUp()}
                  onRightClick={(row, col) => handleRightClick(row, col)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const getInitialGrid = () => {
  const grid = [];
  for (let row = 0; row < 20; row++) {
    const currentRow = [];
    for (let col = 0; col < 35; col++) {
      currentRow.push(createNode(col, row));
    }
    grid.push(currentRow);
  }
  return grid;
};

const createNode = (col, row) => {
  return {
    col,
    row,
    isStart: false,
    isFinish: false,
    distance: Infinity,
    isVisited: false,
    isWall: false,
    previousNode: null,
    weight: 1, // Default weight for all nodes
  };
};

const getNewGridWithWallToggled = (grid, row, col) => {
  const newGrid = grid.slice();
  const node = newGrid[row][col];
  const newNode = {
    ...node,
    isWall: !node.isWall,
  };
  newGrid[row][col] = newNode;
  return newGrid;
};

const getNewGridWithWeightToggled = (grid, row, col) => {
  const newGrid = grid.slice();
  const node = newGrid[row][col];
  
  // Don't allow weight changes on start, end, or wall nodes
  if (node.isStart || node.isFinish || node.isWall) {
    return newGrid;
  }
  
  // Cycle through weights: 1 -> 2 -> 3 -> 4 -> 5 -> 1
  const newWeight = node.weight >= 5 ? 1 : node.weight + 1;
  
  const newNode = {
    ...node,
    weight: newWeight,
  };
  newGrid[row][col] = newNode;
  return newGrid;
};


const getNodesInShortestPathOrder = (finishNode) => {
  const nodesInShortestPathOrder = [];
  let currentNode = finishNode;
  while (currentNode !== null) {
    nodesInShortestPathOrder.unshift(currentNode);
    currentNode = currentNode.previousNode;
  }
  return nodesInShortestPathOrder;
};

export default PathfindingVisualizer;
