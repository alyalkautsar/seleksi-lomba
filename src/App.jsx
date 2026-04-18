import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


function App() {
  const daftarSantri = [
    {nama : 'Ahmad', nilai: 85, kehadiran: 90},
    {nama : 'Budi', nilai: 60, kehadiran: 75},
    {nama : 'Fatimah', nilai: 95, kehadiran: 100},
    {nama : 'Zaid', nilai: 70, kehadiran: 80},
    {nama : 'Ilyas', nilai: 80, kehadiran: 95},
    

  ];

  // Tugas 1
  const daftarNama = daftarSantri.map(santri => santri.nama);
  console.log(daftarNama);

  // Tugas 2
  const santriLulus = daftarSantri.filter(
    santri => santri.nilai >= 75 && santri.kehadiran >= 85,
  );
  console.log(santriLulus);

  // Tugas 3
  const santriRemedial = daftarSantri.filter(
    santri =>  santri.nilai <= 75 && santri.kehadiran <= 85,
  );
  console.log(santriRemedial);

  return (
    <>
      <div>Tugas Hari Kamis</div>

      <h2>Daftar Nama</h2>
      <ul>
        {daftarNama.map((nama, index) => (
          <li>{nama}</li>
        ))}
      </ul>

      <h2>Santri Lulus</h2>
      <ul>
        {santriLulus.map((santri, index) => (
            <li>{santri.nama} - {santri.nilai}</li>
        ))}
      </ul>

      <h2>Santri Remedial</h2>
      <ul>
        {santriRemedial.map((santri, index) => (
          <li>{santri.nama} - {santri.nilai}</li>
        ))}
      </ul>
    </>
  )
}


export default App
