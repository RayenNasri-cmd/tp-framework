import "./App.css";
import {useState} from "react";
import StudentCard2 from "./components/StudentCard2.jsx";
import studentImage1 from "./assets/student1.jpg"
import studentImage2 from "./assets/student2.jpg"
import studentImage3 from "./assets/student3.jpg"
import StudentForm from "./components/StudentForm.jsx";

  const etudiants1 = [
  {
    id:"1",
    prenom: "Rayen",
    nom: "nasri",
    email: "Nwalid054@gmail.com",
    telephone: "+216 54548685",
    filiere: "Génie Logiciel et Systèmes d'Information",
    anneeEtude: "2ème année",
    groupe: "GLSI 2",
    ville: "Mahdia",
    image: studentImage1,
  },
  {
    id:"2",
    prenom: "Sarra",
    nom: "Trabelsi",
    email: "sarra.trabelsi@gmail.com",
    telephone: "+216 22 345 678",
    filiere: "Génie Logiciel et Systèmes d'Information",
    anneeEtude: "2ème année",
    groupe: "GLSI 1",
    ville: "Sousse",
    image: studentImage2,
  },
  {
    id:"3",
    prenom: "Mariem",
    nom: "Khalfallah",
    email: "mariem.khalfallah@gmail.com",
    telephone: "+216 27 567 890",
    filiere: "IOT et Systèmes Embarqués",
    anneeEtude: "2ème année",
    groupe: "GLSI 2",
    ville: "Mahdia",
    image: studentImage3,
  }
];


function App() {

  const [etudiants ,setEtudiants]=useState(etudiants1);
  const[recherche,setRecherche]=useState("");
  const [etudiantAModifier,setEtudiantAModifier]=useState(null);



  function modifierEtudiant(etudiant){
      setEtudiantAModifier(etudiant)
  }


  const enregistrerModification=(etudiantModifie) => {
  setEtudiants((anciensEtudiants) =>
    anciensEtudiants.map((etudiant) =>
      etudiant.id === etudiantAModifier.id ? { ...etudiantModifie, id: etudiant.id } : etudiant,) ,
    
  );

  setEtudiantAModifier(null);
}


  const functionSupp=(id)=>{
      setEtudiants(etudiants.filter((etudiant)=>etudiant.id!==id));
  }

    const ajouterStudents=(newEtudiant)=>{
        setEtudiants([...etudiants,newEtudiant]);
    }    


    const etudiantsFiltres=etudiants.filter( (etudiant) => etudiant.filiere.toLowerCase().includes(recherche.toLowerCase()));
          

  return (
    
    <div>
    

    
  <div style={{alignItems:"center"}}>
    <header >
        <h1>Liste des étudiants</h1>
        <p>GLSI 2 - Année universitaire 2026-2027</p>
      </header>

      <nav>
        <a href="#">Accueil</a>
        <a href="#">Étudiants</a>
        <a href="#">Contact</a>
      </nav>


      <div>
    <input
      type="text"
      className="search-input"
      placeholder="Rechercher par filliere..."
      value={recherche}
      onChange={(e) => setRecherche(e.target.value)}
      />
    </div>
    

      <StudentForm 
      key={etudiantAModifier ? etudiantAModifier.id : "new"}
      onAjouter={ajouterStudents}  
      etudiantAModifier={etudiantAModifier} 
      OnModifierEtudiant={enregistrerModification}
      />  


      <div className="student-list">
      {etudiantsFiltres.map ((etudiant) => ( <StudentCard2 
            key={etudiant.email}
            etudiant={etudiant}
            onSupprimer={functionSupp}
            etudiantAModifier={modifierEtudiant}
        />
      ))}
      </div>
    

      






    
                  
      
  </div>
  </div>
  );
}

export default App;
