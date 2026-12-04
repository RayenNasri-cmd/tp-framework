import {useState} from "react";
import "../StudentForm.css";

export const StudentForm=({onAjouter,etudiantAModifier,OnModifierEtudiant})=> {

const[nom,setNom]=useState(etudiantAModifier ? etudiantAModifier.nom : "");
const[prenom,setPrenom]=useState(etudiantAModifier ? etudiantAModifier.prenom : "");
const[email,setEmail]=useState(etudiantAModifier ? etudiantAModifier.email : "");
const[telephone,setTelephone]=useState(etudiantAModifier ? etudiantAModifier.telephone : "");

const[filiere,setFiliere]=useState(etudiantAModifier ? etudiantAModifier.filiere : "");
const[anneeEtude,setAnneeEtude]=useState(etudiantAModifier ? etudiantAModifier.anneeEtude : "");

const[groupe,setGroupe]=useState(etudiantAModifier ? etudiantAModifier.groupe : "");
const[ville,setVille]=useState(etudiantAModifier ? etudiantAModifier.ville : "");
const[image,setImage]=useState(etudiantAModifier ? etudiantAModifier.image : "");

const [erreurs,setErreurs]=useState({});

function validerFormulaire() {
  const nouvellesErreurs = {};
  if (!nom.trim()) {
    nouvellesErreurs.nom = "Nom est obligatoire";
  }
  if (!prenom.trim()) {
    nouvellesErreurs.prenom = "Prénom est obligatoire";
  }
  setErreurs(nouvellesErreurs);
  return Object.keys(nouvellesErreurs).length === 0;
}

function handleSubmit(e) {
  e.preventDefault();

  if (!validerFormulaire()) {
    return;
  }

  const nouvelEtudiant = {
    nom,
    prenom,
    email,
    telephone,
    filiere,
    anneeEtude,
    groupe,
    ville,
    image,
  };

  if (etudiantAModifier) {
    OnModifierEtudiant({ ...etudiantAModifier, ...nouvelEtudiant });
  } else {
    onAjouter(nouvelEtudiant);
  }
}


return (

<form className="student-form"  onSubmit={handleSubmit}>

    <h2>{etudiantAModifier ? "Modifier l'étudiant" : "Ajouter un nouvel étudiant"}</h2>

    <label for="nom">Nom:</label>
    <input type="text" id="nom" name="nom" onChange={(e) => setNom(e.target.value)} required/>
    {erreurs.nom && <p className="error-msg">{erreurs.nom}</p>}
    
    <label for="prenom">Prénom:</label>
    <input type="text" id="prenom" name="prenom" onChange={(e) => setPrenom(e.target.value)} required/>

    <label for="email">Email:</label>
    <input type="email" id="email" name="email" onChange={(e) => setEmail(e.target.value)} required/>

    <label for="telephone">Téléphone:</label>
    <input type="tel" id="telephone" name="telephone" onChange={(e) => setTelephone(e.target.value)} required/>

    <label for="filiere">Filiére:</label>
    <select id="filiere" name="filiere" onChange={(e) => setFiliere(e.target.value)}>
        <option value="">Choisir une filière</option>
        <option value="GLCI">GLCI</option>
        <option value="LCS">LCS</option>
        <option value="LBC">LBC</option>
    </select>

    <label for="image">Image:</label>
    <input type="file" accept="image/*" onChange={(e) => {
       const fichier=e.target.files[0]
        
        if(fichier){
            setImage(URL.createObjectURL(fichier));
            }
        }
    }
        />
   
   <div>    
    <button type="submit" className="btn-submit" > Ajouter </button>
    <button type="reset"> Réinitialiser </button>
    <button type="submit" className="btn-submit">  {etudiantAModifier ? "Modifier" : "Ajouter"}  </button> 
    </div>


    </form>

);








};

export default StudentForm;