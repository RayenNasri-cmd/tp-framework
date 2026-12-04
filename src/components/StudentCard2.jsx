
import {useState} from "react";
import "../StudentCard2.css";


export const StudentCard2=(props)=> {

  const [cordonneVisible,setCordonneVisible]=useState(false)

    const basculerInformation = () => {
      setCordonneVisible(!cordonneVisible);
    };

  return (
      
    <div className="container" >
    
      <div className="card">
        
        <img 
        className="photo"
          src={props.etudiant.image} 
          alt="Photo de l'étudiant" 
        />
        
        <h1 className="student-titre">Fiche étudiant</h1>
        
        <p><strong>id :</strong> {props.etudiant.id}</p>

        <div className="info-list">
          <p><strong>Nom & Prénom :</strong> {props.etudiant.prenom} {props.etudiant.nom}</p> 
          {cordonneVisible && (
            <div>
            <p><strong>Email :</strong> {props.etudiant.email}</p>
            <p><strong>Téléphone :</strong> {props.etudiant.telephone}</p>
            </div>
          )}
          

          <p><strong>Filière :</strong> {props.etudiant.filiere}</p>
          <p><strong>Année d'étude :</strong> {props.etudiant.anneeEtude}</p>
          <p><strong>Groupe :</strong> {props.etudiant.groupe}</p>
          <p><strong>Ville :</strong> {props.etudiant.ville}</p>
        </div>

        <br></br>

          <div >
            <button  className="contact">
            Contacter
            </button>

            <button className="basculer" onClick={basculerInformation}>
              Afficher/Masquer
            </button>
              
            <button className="supprimer" onClick={() => props.onSupprimer(props.etudiant.id)}>
                supprimer
            </button>

            <button 
            onClick={() => props.etudiantAModifier(props.etudiant)}>
                Modifier
            </button>  
          </div>

      </div>
    </div>
  );
  
};
export default StudentCard2;
