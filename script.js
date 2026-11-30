let contacts = [];

function addcontact() {
    let name = prompt("Enter a contact name");
    let phone = prompt("Enter a contact number");

    let newcontact = {
        name: name,
        phone: phone,
    };

    contacts.push(newcontact);
    console.log(name);
    console.log(phone);
    console.log("Contact Added Successfully!");
}


function viewcontacts() {
    console.log("----- ALL CONTACTS -----");
    if (contacts.length === 0) {
        console.log("no contacts found.");
        return;
    }
    for (let i = 0; i < contacts.length; i++) {
        console.log(i + 1, contacts[i].name);
        console.log(contacts[i].phone);
    }
}


function searchcontact() {
    let searchname = prompt('search a contact')
    let found = contacts.find((contact) => contact.name === searchname)
    if (found) {
        console.log(found.name, found.phone);
    } else {
        console.log("contact does not exist.");
    }
}

function removecontact() {
    let removeName = prompt("Enter a name to remove:");
    let index = contacts.findIndex((contact) => contact.name === removeName);
    if (index !== -1) {
        contacts.splice(index, 1);
        console.log("Contact removed successfully.");
    } else {
        console.log("Contact does not exist.");
    }
}
let running = true;

while (running) {
    let choice = prompt(
        "1. Add Contact 2. View Contacts 3. Search Contact 4. Remove Contact 5. Exit"
    );

    if (choice === "1") {
        addcontact();
    } else if (choice === "2") {
        viewcontacts();
    } else if (choice === "3") {
        searchcontact();
    } else if (choice === "4") {
        removecontact();
    } else if (choice === "5") {
        console.log("------ Exited -----");
        running = false;
    } else {
        console.log("Invalid choice. Please enter 1 to 5");
    }
}
