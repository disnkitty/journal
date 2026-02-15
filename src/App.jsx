import "./App.css";
import JournalItem from "./components/JournalItem/JournalItem";
import CardButton from "./components/CardButton/CardButton";
import LeftPanel from "./layouts/LeftPanel/LeftPanel";
import Body from "./layouts/Body/Body";
import JournalList from "./components/JournalList/JournalList.jsx";
import Header from "./components/Header/Header.jsx";
import JournalAddButton from "./components/JournalAddButton/JournalAddButton.jsx";
import JournalForm from "./components/JournalForm/JournalForm.jsx";
import { useState, useRef } from "react";


const value = useRef(null)
const secondDate = new Date();
const formatedDate = new Intl.DateTimeFormat("ru-RU").format(secondDate);
const INITIAL_DATA = [
  {
    title: "Подготовка к обновлению курсов",
    text: "Сегодня провёл весь день за...",
    formatedDate: formatedDate,
  },
  { title: "dgdg", text: "dgd", formatedDate: formatedDate },
  {
    title: "Подготовка к обновлению курсов",
    text: "Сегодня провёл весь день за...",
    formatedDate: formatedDate,
  },
  {
    title: "Подготовка к обновлению курсов",
    text: "Сегодня провёл весь день за...",
    formatedDate: formatedDate,
  },
  {
    title: "Подготовка к обновлению курсов",
    text: "Сегодня провёл весь день за...",
    formatedDate: formatedDate,
  },
];

function App() {
  const [items, setItems] = useState(INITIAL_DATA);
  const addItem = (item) => {
    setItems((oldItems) => [...oldItems, item]);
  };

  return (
    <div className="app">
      <LeftPanel>
        <Header />
        <JournalAddButton />
        <JournalList>
          {items.map((el, idx) => (
            <CardButton key={idx}>
              <JournalItem
                title={el.title}
                text={el.text}
                formatedDate={el.formatedDate}
              />
            </CardButton>
          ))}
        </JournalList>
      </LeftPanel>
      <Body>
        <JournalForm onSubmit={addItem} />
      </Body>
    </div>
  );
}
export default App