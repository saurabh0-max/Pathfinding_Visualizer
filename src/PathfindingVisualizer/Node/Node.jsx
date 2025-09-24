import React from 'react';
import './Node.css';

const Node = ({ col, row, isStart, isFinish, isWall, weight, onMouseDown, onMouseEnter, onMouseUp, onRightClick }) => {
  const extraClassName = isFinish
    ? 'node-finish'
    : isStart
    ? 'node-start'
    : isWall
    ? 'node-wall'
    : '';

  const weightClassName = weight > 1 ? `node-weight-${weight}` : '';

  const handleRightClick = (e) => {
    e.preventDefault();
    if (onRightClick) {
      onRightClick(row, col);
    }
  };

  return (
    <div
      id={`node-${row}-${col}`}
      className={`node ${extraClassName} ${weightClassName}`}
      onMouseDown={() => onMouseDown(row, col)}
      onMouseEnter={() => onMouseEnter(row, col)}
      onMouseUp={() => onMouseUp()}
      onContextMenu={handleRightClick}
      title={`Weight: ${weight}`}>
      {weight > 1 && !isStart && !isFinish && !isWall && (
        <span className="weight-text">{weight}</span>
      )}
    </div>
  );
};

export default Node;
