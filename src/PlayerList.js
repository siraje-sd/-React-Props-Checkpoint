import React from 'react';
import Player from './Player';
import players from './players';

const PlayersList = ({ 
  players: playersProp = players, 
  title = "⚽ Football Players Market",
  onPlayerSelect,
  onPlayerAction,
  selectedPlayer = null,
  myTeam = [],
  showActions = false,
  children,
  style = {},
  filterBy = null,
  sortBy = null
}) => {
  let filteredPlayers = [...playersProp];

  if (filterBy) {
    if (filterBy === 'myTeam') {
      filteredPlayers = playersProp.filter(p => myTeam.includes(p.id));
    } else if (filterBy === 'available') {
      filteredPlayers = playersProp.filter(p => !myTeam.includes(p.id));
    } else if (filterBy.startsWith('position:')) {
      const position = filterBy.split(':')[1];
      filteredPlayers = playersProp.filter(p => p.position.toLowerCase().includes(position.toLowerCase()));
    }
  }

  if (sortBy) {
    filteredPlayers.sort((a, b) => {
      if (sortBy === 'price') return b.price - a.price;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'age') return a.age - b.age;
      if (sortBy.startsWith('skill:')) {
        const skill = sortBy.split(':')[1];
        return b.skills[skill] - a.skills[skill];
      }
      return 0;
    });
  }

  const listStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    padding: '20px',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    position: 'relative',
    ...style
  };

  const headerStyle = {
    width: '100%',
    textAlign: 'center',
    marginBottom: '20px',
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: 'white',
    textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
  };

  const fieldStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: `
      linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px),
      linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)
    `,
    backgroundSize: '50px 50px',
    opacity: 0.3,
    pointerEvents: 'none'
  };

  return (
    <div style={listStyle}>
      <div style={fieldStyle}></div>
      <h1 style={headerStyle}>{title}</h1>
      
      {children && (
        <div style={{ width: '100%', marginBottom: '20px', zIndex: 1 }}>
          {children}
        </div>
      )}

      {filteredPlayers.map((player) => (
        <Player 
          key={player.id}
          player={player}
          onPlayerSelect={onPlayerSelect}
          onPlayerAction={onPlayerAction}
          isSelected={selectedPlayer && selectedPlayer.id === player.id}
          isInMyTeam={myTeam.includes(player.id)}
          showActions={showActions}
          style={{ zIndex: 1, position: 'relative' }}
        >
          {myTeam.includes(player.id) && (
            <div style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>
              ⭐ IN YOUR TEAM ⭐
            </div>
          )}
        </Player>
      ))}
    </div>
  );
};

export default PlayersList;