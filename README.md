# Pathfinding Visualizer

Pathfinding Visualizer is a web-based tool for visualizing various pathfinding algorithms. It allows users to draw walls and set start and end points to see how different algorithms find the shortest path.

## Features

- Visualize popular pathfinding algorithms like Dijkstra and BFS
- Interactive grid (20x40) where users can create walls and move start/end points
- Create any type of maze you want by clicking and dragging your mouse over the nodes
- Real-time visualization of algorithm execution
- Clear grid functionality to reset the maze
- Improved UI with better controls and visual feedback

## Getting Started

### Prerequisites

- Node.js
- npm (Node Package Manager)

## Usage

### Interacting with the Grid

- **Draw Walls**: Click and drag on the grid to create walls
- **Move Start/End Points**: Use the coordinate inputs to set start and end positions
- **Clear Grid**: Use the "Clear Grid" button to reset the entire maze
- **Grid Size**: The grid is 20 rows × 40 columns for optimal visibility

### Visualizing Algorithms

1. **Select Algorithm**: Use the dropdown menu to select the pathfinding algorithm (Dijkstra or BFS)
2. **Set Coordinates**: Use the input fields to set start and end positions (Row: 0-19, Column: 0-39)
3. **Run Algorithm**: Click the "Visualize" button to start the visualization

### Color Legend

- 🟢 **Green**: Start node
- 🔴 **Red**: End node  
- ⚫ **Dark Gray**: Wall/obstacle
- 🟡 **Yellow**: Visited nodes
- 🔵 **Blue**: Shortest path

## Project Structure

- **src/PathfindingVisualizer**: Main visualizer component and related logic
- **src/algorithms**: Pathfinding algorithm implementations (Dijkstra, BFS)
- **src/Node**: Node component representing each grid cell

## Installation

1. Clone the repository:

    ```bash
    git clone https://github.com/yourusername/pathfinding-visualizer.git
    cd pathfinding-visualizer
    ```

2. Install the required dependencies:

    ```bash
    npm install
    ```

3. Start the development server:

    ```bash
    npm start
    ```

    The app will be available at `http://localhost:3000`.

## Recent Improvements

- **Optimized Grid Size**: Reduced from 27×64 to 20×40 for better visibility
- **Enhanced UI**: Better button styling, improved layout, and visual feedback
- **Clear Grid Function**: Easy way to reset the maze
- **Better Controls**: Organized coordinate inputs with validation
- **Responsive Design**: Works well on different screen sizes
- **Visual Enhancements**: Subtle animations and hover effects

## Acknowledgements

- [React](https://reactjs.org/)
- [Dijkstra's Algorithm](https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm)
- [Breadth-First Search (BFS)](https://en.wikipedia.org/wiki/Breadth-first_search)
