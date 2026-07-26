import './App.css';

const officeImage = `${process.env.PUBLIC_URL}/image.png`;

const offices = [
  { name: 'DBS', rent: 50000, address: 'Chennai' },
  { name: 'WeWork', rent: 65000, address: 'Bangalore' },
  { name: 'Regus', rent: 72000, address: 'Hyderabad' },
];

function App() {
  return (
    <div className="App">
      <h1>Office Space , at Affordable Range</h1>

      {offices.map((office) => (
        <div key={office.name} className="office-card">
          <img src={officeImage} alt="Office space" className="office-image" />
          <h2>Name: {office.name}</h2>
          <p className={office.rent < 60000 ? 'rent rent-low' : 'rent rent-high'}>
            Rent: Rs. {office.rent}
          </p>
          <p>Address: {office.address}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
