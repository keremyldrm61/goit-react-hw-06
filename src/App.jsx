import ContactForm from "./components/ContactForm/ContactForm";
import SearchBox from "./components/SearchBox/SearchBox";
import ContactList from "./components/Contact/Contact";
import css from "./App.module.css";

function App() {
  return (
    <div className={css.app}>
      <h1 className={css.title}>Phonebook</h1>
      <ContactForm />
      <h2 className={css.subtitle}>Contacts</h2>
      <SearchBox />
      <ContactList />
    </div>
  )
}

export default App
