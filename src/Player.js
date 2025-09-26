import React, { useState } from 'react';

const Player = ({ 
  player = {
    name: "Unknown Player",
    team: "Free Agent", 
    nationality: "International",
    jerseyNumber: 0,
    age: 18,
    position: "Bench",
    skills: { speed: 50, shooting: 50, passing: 50, defense: 50 },
    price: 100
  },
  onPlayerSelect,
  onPlayerAction,
  isSelected = false,
  isInMyTeam = false,
  showActions = false,
  children,
  style = {},
  className = "",
  ...props
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const {
    name,
    team,
    nationality,
    jerseyNumber,
    age,
    position,
    skills,
    price,
    imageUrl = "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=400&fit=crop&crop=face"
  } = player;

  const cardStyle = {
    width: '280px',
    margin: '10px',
    borderRadius: '15px',
    boxShadow: isSelected ? '0 8px 25px rgba(0,255,0,0.4)' : '0 6px 20px rgba(0,0,0,0.15)',
    transition: 'all 0.3s ease',
    border: isSelected ? '3px solid #4CAF50' : isInMyTeam ? '3px solid #2196F3' : 'none',
    overflow: 'hidden',
    cursor: 'pointer',
    transform: isHovered ? 'translateY(-5px) scale(1.02)' : 'translateY(0)',
    background: isInMyTeam ? 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)' : 'white',
    ...style 
  };

  const imageStyle = {
    height: '200px',
    objectFit: 'cover',
    width: '100%',
    filter: isInMyTeam ? 'brightness(1.1)' : 'brightness(1)'
  };

  const cardBodyStyle = {
    padding: '15px',
    background: isInMyTeam 
      ? 'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)' 
      : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white'
  };

  const skillBarStyle = (skill) => ({
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: '10px',
    height: '6px',
    marginBottom: '5px'
  });

  const skillFillStyle = (value) => ({
    width: `${value}%`,
    backgroundColor: value > 80 ? '#4CAF50' : value > 60 ? '#FFC107' : '#f44336',
    height: '100%',
    borderRadius: '10px',
    transition: 'width 0.5s ease'
  });


  const handleCardClick = (e) => {
    e.preventDefault();
    if (onPlayerSelect) {
      onPlayerSelect(player);
    }
  };

  const handleActionClick = (e, action) => {
    e.stopPropagation(); 
    if (onPlayerAction) {
      onPlayerAction(player, action);
    }
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  return (
    <div 
      className={`player-card ${className}`}
      style={cardStyle}
      onClick={handleCardClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props} 
    >
      <img 
        src={imageUrl} 
        alt={name}
        style={imageStyle}
      />
      <div style={cardBodyStyle}>
        <h5 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '8px' }}>
          {name}
        </h5>
        <p style={{ fontSize: '0.9rem', marginBottom: '5px' }}>
          ⚽ {team} | {position}
        </p>
        <p style={{ fontSize: '0.9rem', marginBottom: '5px' }}>
          🌍 {nationality} | #{jerseyNumber}
        </p>
        <p style={{ fontSize: '0.9rem', marginBottom: '10px' }}>
  👤 {age} years | 💰 {price} dt
</p>
        <div style={{ marginBottom: '10px' }}>
          <div style={{ fontSize: '0.8rem', marginBottom: '3px' }}>Speed: {skills.speed}</div>
          <div style={skillBarStyle()}>
            <div style={skillFillStyle(skills.speed)}></div>
          </div>
          
          <div style={{ fontSize: '0.8rem', marginBottom: '3px' }}>Shooting: {skills.shooting}</div>
          <div style={skillBarStyle()}>
            <div style={skillFillStyle(skills.shooting)}></div>
          </div>
          
          <div style={{ fontSize: '0.8rem', marginBottom: '3px' }}>Passing: {skills.passing}</div>
          <div style={skillBarStyle()}>
            <div style={skillFillStyle(skills.passing)}></div>
          </div>
          
          <div style={{ fontSize: '0.8rem', marginBottom: '3px' }}>Defense: {skills.defense}</div>
          <div style={skillBarStyle()}>
            <div style={skillFillStyle(skills.defense)}></div>
          </div>
        </div>

      
        {showActions && (
          <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
            {!isInMyTeam ? (
              <button
                style={{
                  padding: '5px 10px',
                  backgroundColor: '#4CAF50',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '0.8rem'
                }}
                onClick={(e) => handleActionClick(e, 'buy')}
                onMouseOver={(e) => e.target.style.backgroundColor = '#45a049'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#4CAF50'}
              >
                Buy
              </button>
            ) : (
              <>
                <button
                  style={{
                    padding: '5px 10px',
                    backgroundColor: '#2196F3',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: '0.8rem'
                  }}
                  onClick={(e) => handleActionClick(e, 'play')}
                >
                  Play
                </button>
                <button
                  style={{
                    padding: '5px 10px',
                    backgroundColor: '#f44336',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: '0.8rem'
                  }}
                  onClick={(e) => handleActionClick(e, 'sell')}
                >
                  Sell
                </button>
              </>
            )}
          </div>
        )}

        {children && (
          <div style={{ marginTop: '10px', padding: '5px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '5px' }}>
            {children}
          </div>
        )}
      </div>
    </div>
  );
};

export default Player;