import './TableData.css';

// 1. Planetary data array (placed outside the component)
const planetData = [
    {
        name: "Mercury",
        mass: "0.330",
        diameter: "4,879",
        density: "5429",
        gravity: "3.7",
        class1: { label: "Terrestrial Planets", rowSpan: 4, colSpan: 2 }
    },
    {
        name: "Venus",
        mass: "4.87",
        diameter: "12,104",
        density: "5243",
        gravity: "8.9"
    },
    {
        name: "Earth",
        mass: "5.97",
        diameter: "12,756",
        density: "5514",
        gravity: "9.8"
    },
    {
        name: "Mars",
        mass: "0.642",
        diameter: "6,792",
        density: "3934",
        gravity: "3.7"
    },
    {
        name: "Jupiter",
        mass: "1898",
        diameter: "142,984",
        density: "1326",
        gravity: "23.1",
        class1: { label: "Jovian Planets", rowSpan: 4 },
        class2: { label: "Gas Giants", rowSpan: 2 }
    },
    {
        name: "Saturn",
        mass: "568",
        diameter: "120,536",
        density: "687",
        gravity: "9.0"
    },
    {
        name: "Uranus",
        mass: "86.8",
        diameter: "51,118",
        density: "1270",
        gravity: "8.7",
        class2: { label: "Ice Giants", rowSpan: 2 }
    },
    {
        name: "Neptune",
        mass: "102",
        diameter: "49,528",
        density: "1638",
        gravity: "11.0"
    },
    {
        name: "Pluto",
        mass: "0.0130",
        diameter: "2,390",
        density: "1895",
        gravity: "0.7", // Real NASA value is 0.7.
        class1: { label: "Dwarf Planets", colSpan: 2 }
    }
];

// 2. The main TableData component
function TableData() {
    return (
        <div className="table-container">
            <h2 className="main-title">Planetary Facts at a Glance</h2>
            <p className="subtitle">Below is a comparative table of major planets in our solar system. The data highlights key physical properties used by astronomers and researchers worldwide.</p>
            
            <p className="data-source">Data about the planets of our solar system (Planetary facts taken from NASA)</p>
            
            <div className="table-wrapper">
                <table className="nasa-table">
                    <thead>
                        <tr>
                            <th colSpan="2"></th>
                            <th>Name</th>
                            <th>Mass (10 24kg)</th>
                            <th>Diameter (km)</th>
                            <th>Density (kg/m3)</th>
                            <th>Gravity (m/s2)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {planetData.map((planet, index) => (
                            <tr key={index}>
                                {/* Classification level 1 (Terrestrial, Jovian, Dwarf) */}
                                {planet.class1 && (
                                    <td 
                                        rowSpan={planet.class1.rowSpan} 
                                        colSpan={planet.class1.colSpan} 
                                        className="class-cell"
                                    >
                                        {planet.class1.label === "Jovian Planets" ? (
                                            <span>Jovian<br/>Planets</span>
                                        ) : (
                                            planet.class1.label
                                        )}
                                    </td>
                                )}
                                
                                {/* Classification level 2 (Gas Giants, Ice Giants) */}
                                {planet.class2 && (
                                    <td 
                                        rowSpan={planet.class2.rowSpan} 
                                        className="class-cell"
                                    >
                                        {planet.class2.label}
                                    </td>
                                )}

                                <td>{planet.name}</td>
                                <td>{planet.mass}</td>
                                <td>{planet.diameter}</td>
                                <td>{planet.density}</td>
                                
                                {/* Gravity cell */}
                                <td>{planet.gravity}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default TableData;
