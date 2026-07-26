import './App.css';

const players = [
  { name: 'Mr. Jack', score: 50 },
  { name: 'Mr. Michael', score: 70 },
  { name: 'Mr. John', score: 40 },
  { name: 'Mr. Ann', score: 61 },
  { name: 'Mr. Elisabeth', score: 61 },
  { name: 'Mr. Sachin', score: 95 },
  { name: 'Mr. Dhoni', score: 100 },
  { name: 'Mr. Virat', score: 84 },
  { name: 'Mr. Jadeja', score: 64 },
  { name: 'Mr. Raina', score: 75 },
  { name: 'Mr. Rohit', score: 80 },
];

const oddTeamPlayers = ['First : Sachin1', 'Third : Virat3', 'Fifth : Yuvaraj5'];
const evenTeamPlayers = ['Second : Dhoni2', 'Fourth : Rohit4', 'Sixth : Raina6'];

const t20Players = ['Mr. First Player', 'Mr. Second Player', 'Mr. Third Player'];
const ranjiTrophyPlayers = ['Mr. Fourth Player', 'Mr. Fifth Player', 'Mr. Sixth Player'];

function ListofPlayers() {
  const lowScoringPlayers = players.filter((player) => player.score < 70);

  return (
    <div>
      <h1>List of Players</h1>
      <ul>
        {players.map((player) => (
          <li key={player.name}>
            {player.name} {player.score}
          </li>
        ))}
      </ul>

      <hr />

      <h1>List of Players having Scores Less than 70</h1>
      <ul>
        {lowScoringPlayers.map((player) => (
          <li key={player.name}>
            {player.name} {player.score}
          </li>
        ))}
      </ul>
    </div>
  );
}

function IndianPlayers() {
  const mergedPlayers = [...t20Players, ...ranjiTrophyPlayers];

  return (
    <div>
      <h1>Odd Players</h1>
      <ul>
        {oddTeamPlayers.map((player) => (
          <li key={player}>{player}</li>
        ))}
      </ul>

      <hr />

      <h1>Even Players</h1>
      <ul>
        {evenTeamPlayers.map((player) => (
          <li key={player}>{player}</li>
        ))}
      </ul>

      <hr />

      <h1>List of Indian Players Merged:</h1>
      <ul>
        {mergedPlayers.map((player) => (
          <li key={player}>{player}</li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  const flag = false;

  return (
    <div className="App">
      {flag ? <ListofPlayers /> : <IndianPlayers />}
    </div>
  );
}

export default App;
