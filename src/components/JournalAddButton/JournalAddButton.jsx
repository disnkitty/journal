import './JournalAddButton.css';
import CardButton from '../CardButton/CardButton.jsx';

function JournalAddButton() {

  return (
  
    <CardButton className = 'journal-add'>
        <img className ='plus' src="/Frame.svg" alt="Frame" />
        Новое воспоминание
    </CardButton>
   
  );
}


export default JournalAddButton;