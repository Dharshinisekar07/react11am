import { useState } from "react";


// import HanLue  from "./char3.jpg";
// import Goblin     from "./char2.jpg";
// import Waterfall from "./char1.jpg";

const profiles = [
  { id: 1, name: "doreman",  img: doreman },
  // { id: 2, name: "HanLue",   img: vickyImg },
  // { id: 3, name: "Goblin",   img: santhaImg },
  // { id: 4, name: "Waterfall",      img: ramImg },
];

function App() {
  const [selected, setSelected] = useState(null);

  function handleClick(name) {
    setSelected(name);
    setTimeout(() => setSelected(null), 1800);
  }

  return (
    <div className="page">

      <header className="header">
        <svg className="logo" viewBox="0 0 111 30" xmlns="http://www.w3.org/2000/svg">
          <path d="M105.06 23.99c-3.43.72-7.03 1.27-10.79 1.56L84.06 0H74.5v25.28c-3.58-.6-7.1-1.37-10.53-2.27V0H53.43v22.09c-3.44-1.1-6.77-2.36-9.97-3.72V0H33v17.3A96.83 96.83 0 010 3.69V0H0v30c9.36 3.46 19.26 5.5 29.5 5.96V30h10.5v6.08c10.5.36 20.72-.33 30.5-2.08V30h10.5v3.84c10.5-2.16 20.5-5.6 29.5-10.3V30h5.56V0h-10.5v23.99zM14.98 12.02V30H4.5V0h10.5l.98 12.02zM53.5 30h-9.97V0h10.5L53.5 30zM79.5 0h-9.97v30H79.5V0z" />
        </svg>
      </header>

      <main className="main">
        <h1 className="title">Who's watching?</h1>

        <div className="profiles">
          {profiles.map((profile) => (
            <div className="card" key={profile.id} onClick={() => handleClick(profile.name)}>
              <img src={profile.img} alt={profile.name} className="avatar" />
              <p className="name">{profile.name}</p>
            </div>
          ))}
        </div>

        <button className="manage-btn">Manage Profiles</button>
      </main>

      {selected && (
        <div className="toast">
          Loading <strong>{selected}</strong>...
        </div>
      )}

    </div>
  );
}

export default App;