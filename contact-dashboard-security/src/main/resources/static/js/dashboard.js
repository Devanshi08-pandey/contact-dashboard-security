document.addEventListener("DOMContentLoaded", () => {

    loadContacts();

    enableSearch();

});


/* =========================================
   Load Contacts using Fetch API
========================================= */

function loadContacts() {

    fetch("/api/contacts")

        .then(response => {

            if (!response.ok) {

                throw new Error("Unable to fetch contacts.");

            }

            return response.json();

        })

        .then(contacts => {

            const tbody = document.getElementById("tableBody");

            const total = document.getElementById("totalContacts");

            tbody.innerHTML = "";

            total.innerText = contacts.length;

            contacts.forEach(contact => {

                const row = document.createElement("tr");

                row.innerHTML = `

                    <td>${contact.id}</td>

                    <td>${contact.name}</td>

                    <td>${contact.email}</td>

                    <td>${contact.message}</td>

                    <td>

                        <span class="status">

                            Received

                        </span>

                    </td>

                `;

                tbody.appendChild(row);

            });

        })

        .catch(error => {

            console.error(error);

        });

}


/* =========================================
   Live Search
========================================= */

function enableSearch() {

    const searchInput = document.getElementById("searchInput");

    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        const rows = document.querySelectorAll("#tableBody tr");

        rows.forEach(row => {

            row.style.display = row.innerText.toLowerCase().includes(value)

                ? ""

                : "none";

        });

    });

}