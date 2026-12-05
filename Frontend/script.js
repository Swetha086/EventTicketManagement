
const API_URL = "http://localhost:2010/api/event-tickets";

document.addEventListener("DOMContentLoaded", getAllTickets);

document.getElementById("ticketForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const id = document.getElementById("ticketId").value;

    const ticket = {
        eventName: document.getElementById("eventName").value,
        ticketType: document.getElementById("ticketType").value,
        ticketCode: document.getElementById("ticketCode").value,
        ticketPrice: parseFloat(document.getElementById("ticketPrice").value),
        totalTickets: parseInt(document.getElementById("totalTickets").value),
        availableTickets: parseInt(document.getElementById("availableTickets").value),
        eventDate: document.getElementById("eventDate").value
    };

    if (ticket.availableTickets > ticket.totalTickets) {
        alert("Available tickets cannot exceed total tickets");
        return;
    }

    try {
        let response;

        if (id) {
            response = await fetch(`${API_URL}/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(ticket)
            });
        } else {
            response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(ticket)
            });
        }

        if (!response.ok) {
            throw new Error("Unable to save ticket. Check whether the ticket code already exists.");
        }

        alert(id ? "Ticket Updated Successfully" : "Ticket Added Successfully");

        clearForm();
        getAllTickets();

    } catch (error) {
        alert("Error: " + error.message);
    }
});

async function getAllTickets() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch tickets");
        }

        const tickets = await response.json();

        displayTickets(tickets);

    } catch (error) {
        document.getElementById("ticketTable").innerHTML =
            `<tr><td colspan="9">Unable to connect to server. Start your Spring Boot application.</td></tr>`;

        console.error(error);
    }
}

function displayTickets(tickets) {
    const table = document.getElementById("ticketTable");

    table.innerHTML = "";

    if (tickets.length === 0) {
        table.innerHTML = `<tr><td colspan="9">No Tickets Found</td></tr>`;
        return;
    }

    tickets.forEach(ticket => {
        const row = document.createElement("tr");

        const values = [
            ticket.ticketId,
            ticket.eventName,
            ticket.ticketType,
            ticket.ticketCode,
            ticket.ticketPrice,
            ticket.totalTickets,
            ticket.availableTickets,
            ticket.eventDate
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.addEventListener("click", () => editTicket(ticket));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => deleteTicket(ticket.ticketId));

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        table.appendChild(row);
    });
}

async function searchTicket() {
    const id = document.getElementById("searchId").value;

    if (!id) {
        alert("Please Enter Ticket ID");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Ticket Not Found");
        }

        const ticket = await response.json();

        displayTickets([ticket]);

    } catch (error) {
        alert(error.message);
    }
}

function editTicket(ticket) {
    document.getElementById("ticketId").value = ticket.ticketId;
    document.getElementById("eventName").value = ticket.eventName;
    document.getElementById("ticketType").value = ticket.ticketType;
    document.getElementById("ticketCode").value = ticket.ticketCode;
    document.getElementById("ticketPrice").value = ticket.ticketPrice;
    document.getElementById("totalTickets").value = ticket.totalTickets;
    document.getElementById("availableTickets").value = ticket.availableTickets;
    document.getElementById("eventDate").value = ticket.eventDate;

    document.getElementById("formTitle").textContent = "Update Event Ticket";
    document.getElementById("submitBtn").textContent = "Update Ticket";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

async function deleteTicket(id) {
    if (!confirm("Are you sure you want to delete this ticket?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete ticket");
        }

        alert("Ticket Deleted Successfully");

        getAllTickets();

    } catch (error) {
        alert("Error: " + error.message);
    }
}

function clearForm() {
    document.getElementById("ticketForm").reset();

    document.getElementById("ticketId").value = "";

    document.getElementById("formTitle").textContent = "Add Event Ticket";

    document.getElementById("submitBtn").textContent = "Add Ticket";
}
