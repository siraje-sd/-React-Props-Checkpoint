import React, { useState } from 'react';
import PlayersList from './PlayerList';
import players from './players';

const App = () => {
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [myTeam, setMyTeam] = useState([]);
  const [money, setMoney] = useState(10000);
  const [gameMode, setGameMode] = useState('market');
  const [matchScore, setMatchScore] = useState({ player: 0, opponent: 0 });
  const [message, setMessage] = useState("Welcome to Football Manager! Buy players and build your dream team!");

  const handlePlayerSelect = (player) => {
    setSelectedPlayer(player);
    setMessage(`Selected: ${player.name} - ${player.position} from ${player.team}`);
  };

  const handlePlayerAction = (player, action) => {
    if (action === 'buy' && money >= player.price && !myTeam.includes(player.id)) {
      setMyTeam([...myTeam, player.id]);
      setMoney(money - player.price);
      setMessage(`🎉 Bought ${player.name} for ${player.price}! Money left: ${money - player.price}dt`);
    } else if (action === 'sell' && myTeam.includes(player.id)) {
      setMyTeam(myTeam.filter(id => id !== player.id));
      const sellPrice = Math.floor(player.price * 0.8);
      setMoney(money + sellPrice);
      setMessage(`💰 Sold ${player.name} for ${sellPrice}! Money: ${money + sellPrice}dt`);
    } else if (action === 'play' && myTeam.includes(player.id)) {
      playMatch(player);
    } else if (action === 'buy' && money < player.price) {
      setMessage(`❌ Not enough money! Need ${player.price}, have ${money}dt`);
    }
  };

  const playMatch = (player) => {
    const playerPower = (player.skills.speed + player.skills.shooting + player.skills.passing) / 3;
    const randomFactor = Math.random() * 50 + 25; // 25-75
    const opponentPower = Math.random() * 80 + 40; // 40-120

    const playerScore = Math.floor((playerPower + randomFactor) / 30);
    const opponentScore = Math.floor(opponentPower / 30);

    setMatchScore({ player: playerScore, opponent: opponentScore });
    
    if (playerScore > opponentScore) {
      const prize = 200;
      setMoney(money + prize);
      setMessage(`🏆 ${player.name} won the match ${playerScore}-${opponentScore}! Earned ${prize}!dt`);
    } else if (playerScore < opponentScore) {
      setMessage(`😢 ${player.name} lost the match ${playerScore}-${opponentScore}. Better luck next time!`);
    } else {
      const prize = 50;
      setMoney(money + prize);
      setMessage(`⚽ Draw ${playerScore}-${opponentScore}! Small prize: ${prize}dt`);
    }
  };

  const resetGame = () => {
    setMyTeam([]);
    setMoney(10000);
    setSelectedPlayer(null);
    setMatchScore({ player: 0, opponent: 0 });
    setMessage("Game reset! Welcome back to Football Manager!");
  };
  
  const headerStyle = {
    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    color: 'white',
    padding: '20px',
    textAlign: 'center',
    boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
  };

  const controlsStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '20px',
    marginBottom: '10px',
    flexWrap: 'wrap'
  };

  const buttonStyle = {
    padding: '10px 20px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '25px',
    cursor: 'pointer',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
  };

  const activeButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#2196F3',
    transform: 'scale(1.05)'
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f0f2f5' }}>
      <div style={headerStyle}>
        <h1>🏆 Football Manager Game 🏆</h1>
        <div style={controlsStyle}>
          <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
  💰 Money: {money} dt
</div>
          <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
            👥 Team Size: {myTeam.length}/11
          </div>
          {matchScore.player + matchScore.opponent > 0 && (
            <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
              ⚽ Last Match: {matchScore.player}-{matchScore.opponent}
            </div>
          )}
        </div>
        <div style={controlsStyle}>
          <button
            style={gameMode === 'market' ? activeButtonStyle : buttonStyle}
            onClick={() => setGameMode('market')}
            onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
          >
            🛒 Player Market
          </button>
          <button
            style={gameMode === 'myTeam' ? activeButtonStyle : buttonStyle}
            onClick={() => setGameMode('myTeam')}
            onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
          >
            👥 My Team ({myTeam.length})
          </button>
          <button
            style={buttonStyle}
            onClick={resetGame}
            onMouseOver={(e) => e.target.style.backgroundColor = '#f44336'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#4CAF50'}
          >
            🔄 Reset Game
          </button>
        </div>
        <div style={{ 
          marginTop: '10px', 
          padding: '10px', 
          backgroundColor: 'rgba(255,255,255,0.1)', 
          borderRadius: '10px',
          fontSize: '1.1rem'
        }}>
          {message}
        </div>
      </div>

      {gameMode === 'market' && (
        <PlayersList
          title="🛒 Player Market - Buy Your Stars!"
          onPlayerSelect={handlePlayerSelect}
          onPlayerAction={handlePlayerAction}
          selectedPlayer={selectedPlayer}
          myTeam={myTeam}
          showActions={true}
          filterBy="available"
        >
          <div style={{ 
            textAlign: 'center', 
            color: 'white', 
            fontSize: '1.1rem',
            backgroundColor: 'rgba(0,0,0,0.5)',
            padding: '10px',
            borderRadius: '10px',
            marginBottom: '10px'
          }}>
            💡 Click on players to select them, then use the Buy button to add them to your team!
          </div>
        </PlayersList>
      )}

      {gameMode === 'myTeam' && (
        <PlayersList
          players={players}
          title="👥 My Dream Team"
          onPlayerSelect={handlePlayerSelect}
          onPlayerAction={handlePlayerAction}
          selectedPlayer={selectedPlayer}
          myTeam={myTeam}
          showActions={true}
          filterBy="myTeam"
        >
          <div style={{ 
            textAlign: 'center', 
            color: 'white', 
            fontSize: '1.1rem',
            backgroundColor: 'rgba(0,0,0,0.5)',
            padding: '10px',
            borderRadius: '10px',
            marginBottom: '10px'
          }}>
            ⚽ Your team is ready! Click "Play" to use players in matches or "Sell" to get money back.
            {myTeam.length === 0 && " (Buy some players first!)"}
          </div>
        </PlayersList>
      )}
    </div>
  );
};

export default App;