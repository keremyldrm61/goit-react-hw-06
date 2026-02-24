import { useSelector } from "react-redux";
import { selectContacts } from "../../redux/contactsSlice";
import { selectNameFilter } from "../../redux/filtersSlice";
import ContactListItem from "../ContactList/ContactList";
import css from "./Contact.module.css";

const ContactList = () => {
  const contacts = useSelector(selectContacts);
  const filter = useSelector(selectNameFilter);

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <ul className={css.list}>
      {filteredContacts.length > 0 ? (
        filteredContacts.map((contact) => (
          <ContactListItem key={contact.id} contact={contact} />
        ))
      ) : (
        <p className={css.message}>No contacts found</p>
      )}
    </ul>
  );
};

export default ContactList;
