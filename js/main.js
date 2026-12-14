var fullNameInput = document.getElementById("fullName");
var phoneNumberInput = document.getElementById("phoneNumber");
var emailAddressInput = document.getElementById("emailAddress");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var notesInput = document.getElementById("notes");
var isFavoriteInput = document.getElementById("isFavorite");
var isEmergencyInput = document.getElementById("isEmergency");
var searchInput = document.getElementById("searchInput");
var saveContactBtnInput = document.getElementById("saveContactBtn");
var updateContactBtnInput = document.getElementById("updateContactBtn");



var contactList = [];
var updateIndex = 0;

if (localStorage.getItem("contactList") !== null) {
  contactList = JSON.parse(localStorage.getItem("contactList"));
  displayData(contactList);
  updateStats();
} else {
  contactList = [];
  displayData(contactList);
  updateStats();
}

var allRegex = {
  regexName: /^[A-Z][\sa-z0-9_]{2,50}$/,
  regexPhone: /^01[0125][0-9]{8}$/,
  regexEmail: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  regexAddress: /^[\s\S]{2,200}$/,
  regexGroup: /^(family|friends|work|school|other)$/i,
};

function addContacts() {
  var isNameValid = isContactInputsValid(allRegex.regexName, fullNameInput);
  var isPhoneValid = isContactInputsValid(
    allRegex.regexPhone,
    phoneNumberInput,
  );
  var isEmailValid = isContactInputsValid(
    allRegex.regexEmail,
    emailAddressInput,
  );
  var isAddessValid = isContactInputsValid(allRegex.regexAddress, addressInput);

  if (isNameValid && isPhoneValid && isEmailValid && isAddessValid) {
    var isContact = false;

    for (var i = 0; i < contactList.length; i++) {
      if (contactList[i].phone === phoneNumberInput.value) {
        isContact = true;
      }
    }

    if (isContact) {
      Swal.fire({
        icon: "error",
        title: "Duplicate Phone Number",
        text: "A contact with this phone number already exists.",
      });
      return;
    }

    var contact = {
      name: fullNameInput.value,
      phone: phoneNumberInput.value,
      email: emailAddressInput.value,
      address: addressInput.value,
      isFavorite: isFavoriteInput.checked,
      isEmergency: isEmergencyInput.checked,
    };

    contactList.push(contact);
    console.log(contactList);

    localStorage.setItem("contactList", JSON.stringify(contactList));
    displayData(contactList);
    resetToAllInputs();

    Swal.fire({
      title: "Added!",
      text: "Contact has been added successfully.",
      timer: 1000,
      timerProgressBar: true,
      showCloseButton: true,
      showConfirmButton: false,
      icon: "success",
    });
  } else {
    Swal.fire({
      icon: "error",
      title: "Invalid Inputs",
      text: "Please check the fields marked in red.",
    });
  }
}

function resetToAllInputs() {
  fullNameInput.value = "";
  phoneNumberInput.value = "";
  emailAddressInput.value = "";
  addressInput.value = "";

  groupInput.value = "";

  notesInput.value = "";

  isFavoriteInput.checked = false;

  isEmergencyInput.checked = false;

  fullNameInput.classList.remove("is-valid", "is-invalid");
  phoneNumberInput.classList.remove("is-valid", "is-invalid");
  emailAddressInput.classList.remove("is-valid", "is-invalid");
  addressInput.classList.remove("is-valid", "is-invalid");
}
function displayData(contacts) {

  if (contacts.length === 0) {
     document.getElementById("rowData").innerHTML = `
        
 <div class="col-12 text-center py-5">
      <div class="mb-4">
        <i class="fa-solid fa-box-open text-muted" style="font-size: 3rem;"></i>
     </div>
     <h2 class="text-muted h4 mb-3">No Contacts Found</h2>
     <p class="text-secondary">Click "Add Contact" to get started </p>
     </div>

       `;
    return;
  }
  var cartona = "";
  for (var i = 0; i < contacts.length; i++) {
    cartona += `
        
         <div class="col-md-6">
                    <div class="contact-card">
                      <div class="contact-header">
                        <div class="contact-avatar bg-danger">AL</div>
                        <div class="contact-info">
                          <h4> ${contacts[i].name}</h4>
                        </div>
                      </div>
                      <div class="contact-details">
                        <div class="contact-detail phone">
                          <i class="fas fa-phone"></i>
                          <span>${contacts[i].phone}</span>
                        </div>
                        <div class="contact-detail email">
                          <i class="fas fa-envelope"></i>
                          <span>${contacts[i].email}</span>
                        </div>
                        <div class="contact-detail address">
                          <i class="fas fa-map-marker-alt"></i>
                          <span>${contacts[i].address}</span>
                        </div>
                      </div>
                      <div class="contact-tags">
                        <span class="tag other">Other</span>
                      </div>
                      <div class="contact-actions">
                        <button onclick="window.alert('${contacts[i].phone}')"  class="contact-action call" title="Call">
                          <i class="fas fa-phone"></i>
                        </button>
                        <button onclick="window.alert('${contacts[i].email}')" class="contact-action email" title="Email">
                          <i class="fas fa-envelope"></i>
                        </button>
                        <button onclick="toggleFavorite(${i})"
                          class="contact-action favorite"
                          title="Favorite"
                        >
                          <i class="far fa-star"></i>
                        </button>
                        <button onclick="toggleEmergency(${i})"
                          class="contact-action emergency"
                          title="Emergency"
                        >
                          <i class="far fa-heart"></i>
                        </button>
                        <button onclick="setDataToInputs(${contacts.length < contactList.length ? contacts[i].oldIndex : i})" class="contact-action" title="Edit">
                          <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="deleteContacts(${contacts.length < contactList.length ? contacts[i].oldIndex : i})" class="contact-action delete" title="Delete">
                          <i class="fas fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
        
        
        `;

    updateStats();
  }
  document.getElementById("rowData").innerHTML = cartona;
}
function deleteContacts(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: "Are you sure you want to delete this contact? This action cannot be undone.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#c62222",
    cancelButtonColor: "#6B7280",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      contactList.splice(index, 1);

      localStorage.setItem("contactList", JSON.stringify(contactList));

      displayData(contactList);
      updateStats();
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
      });
    }
  });
}

function searchContacts() {
  var searchValue = searchInput.value;

  var filteredContacts = [];

  var cartona = "";

  for (var i = 0; i < contactList.length; i++) {
    if (
      contactList[i].name.toLowerCase().includes(searchValue.toLowerCase()) ||
      contactList[i].phone.toLowerCase().includes(searchValue.toLowerCase()) ||
      contactList[i].email.toLowerCase().includes(searchValue.toLowerCase())
    ) {
      filteredContacts.push(contactList[i]);
      contactList[i].oldIndex = i;
    }
  }
  displayData(filteredContacts);
}

var updateIndex = 0;
function setDataToInputs(index) {
  updateIndex = index;
  fullNameInput.value = contactList[index].name;
  phoneNumberInput.value = contactList[index].phone;
  emailAddressInput.value = contactList[index].email;
  addressInput.value = contactList[index].address;

  if (groupInput) {
    groupInput.value = contactList[index].group ;
  }
  if (notesInput) {
    notesInput.value = contactList[index].notes ;
  }
  if (isFavoriteInput) {
    isFavoriteInput.checked = contactList[index].isFavorite;
  }
  if (isEmergencyInput) {
    isEmergencyInput.checked = contactList[index].isEmergency;
  }
  saveContactBtnInput.classList.add("d-none");
  updateContactBtnInput.classList.remove("d-none");


  
}

function updateContact() {
  if (
    isContactInputsValid(allRegex.regexName, fullNameInput) &&
    isContactInputsValid(allRegex.regexPhone, phoneNumberInput) &&
    isContactInputsValid(allRegex.regexEmail, emailAddressInput) &&
    isContactInputsValid(allRegex.regexAddress, addressInput)
  ) {
    contactList[updateIndex].name = fullNameInput.value;
    contactList[updateIndex].phone = phoneNumberInput.value;
    contactList[updateIndex].email = emailAddressInput.value;
    contactList[updateIndex].address = addressInput.value;

    if (groupInput) {
      contactList[updateIndex].group = groupInput.value;
    }
    if (notesInput) {
      contactList[updateIndex].notes = notesInput.value;
    }
    if (isFavoriteInput) {
      contactList[updateIndex].isFavorite = isFavoriteInput.checked;
    }
    if (isEmergencyInput) {
      contactList[updateIndex].isEmergency = isEmergencyInput.checked;
    }

    updateContactBtnInput.classList.add("d-none");
    saveContactBtnInput.classList.remove("d-none");

    localStorage.setItem("contactList", JSON.stringify(contactList));
    displayData(contactList);
    resetToAllInputs();
  }
   else{
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Something went wrong!",
    });
  }
}

function toggleFavorite(index) {
  contactList[index].isFavorite = !contactList[index].isFavorite;
  localStorage.setItem("contactList", JSON.stringify(contactList));
  displayData(contactList);
  updateStats();
}

function toggleEmergency(index) {
  contactList[index].isEmergency = !contactList[index].isEmergency;
  localStorage.setItem("contactList", JSON.stringify(contactList));
  displayData(contactList);
  updateStats();
}
function updateStats() {
  var isFavorite = "";
  var isEmergency = "";
  var total = contactList.length;
  var favoriteCount = 0;
  var emergencyCount = 0;
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].isFavorite) {
      favoriteCount++;
      isFavorite += `

 <div class="sidebar-contact-card">
                  <div
                    class="sidebar-contact-avatar"
                    style="background: #3b82f6"
                  >
                    SG
                  </div>
                  <div class="sidebar-contact-info">
                    <h5>${contactList[i].name}</h5>
                    <p>${contactList[i].phone}</p>
                  </div>
                  <button class="sidebar-call-btn favorites-call">
                    <i class="fas fa-phone"></i>
                  </button>
                </div>

`;
    }
    if (contactList[i].isEmergency) {
      emergencyCount++;
      isEmergency += `
         <div class="sidebar-contact-card">
                  <div
                    class="sidebar-contact-avatar"
                    style="background: #3b82f6"
                  >
                    SG
                  </div>
                  <div class="sidebar-contact-info">
                    <h5>${contactList[i].name}</h5>
                    <p>${contactList[i].phone}</p>
                  </div>
                  <button class="sidebar-call-btn favorites-call">
                    <i class="fas fa-phone"></i>
                  </button>
                </div>
         
         `;
    }
  }
  if (document.getElementById("totalContacts")) {
    document.getElementById("totalContacts").innerText = total;
  }
  if (document.getElementById("favoritesCount")) {
    document.getElementById("favoritesCount").innerText = favoriteCount;
  }
  if (document.getElementById("emergencyCount")) {
    document.getElementById("emergencyCount").innerText = emergencyCount;
  }
  if (document.getElementById("contactsCount")) {
    document.getElementById("contactsCount").innerText =
      `${total}`;
  }


}

function isContactInputsValid(regex, contactInput) {
  if (regex.test(contactInput.value)) {
    contactInput.classList.remove("is-invalid");
    contactInput.classList.add("is-valid");

    contactInput.nextElementSibling.classList.replace("d-block", "d-none");
    return true;
  } else {
    contactInput.classList.add("is-invalid");
    contactInput.classList.remove("is-valid");

    contactInput.nextElementSibling.classList.replace("d-none", "d-block");
    return false;
  }
}
