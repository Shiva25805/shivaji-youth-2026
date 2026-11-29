
const apiBase = "https://shivaji-youth-2026-backend.onrender.com";
const apiUrl = `${apiBase}/api/durga-matha-jewellery`;

const form = document.getElementById("jewelleryForm");
const tableBody = document.getElementById("jewelleryTableBody");
const totalItems = document.getElementById("totalItems");
const message = document.getElementById("message");

async function loadJewellery() {
    try {
        const response = await fetch(apiUrl, {
            method: "GET",
            credentials: "include"
        });

        if (!response.ok) {
            throw new Error(`Failed to load inventory (${response.status})`);
        }

        const items = await response.json();

        tableBody.innerHTML = "";

        items.forEach(item => {
            const row = document.createElement("tr");

            [
                item.id,
                item.itemName,
                item.quantity,
                item.description || "-",
                item.responsibleMember,
                item.memberId || "-"
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "-";
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", () => deleteJewellery(item.id));
            actionCell.appendChild(deleteButton);
            row.appendChild(actionCell);

            tableBody.appendChild(row);
        });

        totalItems.textContent = items.length;
        message.textContent = "";
    } catch (error) {
        message.textContent = error.message;
    }
}

form.addEventListener("submit", async event => {
    event.preventDefault();

    const item = {
        itemName: document.getElementById("itemName").value.trim(),
        quantity: Number(document.getElementById("quantity").value),
        description: document.getElementById("description").value.trim(),
        responsibleMember: document.getElementById("responsibleMember").value.trim(),
        memberId: document.getElementById("memberId").value.trim()
    };

    try {
        const response = await fetch(apiUrl, {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(item)
        });

        if (!response.ok) {
            throw new Error(`Failed to save item (${response.status})`);
        }

        form.reset();
        document.getElementById("quantity").value = 1;
        message.textContent = "Jewellery item saved successfully.";
        await loadJewellery();
    } catch (error) {
        message.textContent = error.message;
    }
});

async function deleteJewellery(id) {
    if (!confirm("Are you sure you want to delete this jewellery item?")) {
        return;
    }

    try {
        const response = await fetch(`${apiUrl}/${id}`, {
            method: "DELETE",
            credentials: "include"
        });

        if (!response.ok) {
            throw new Error(`Failed to delete item (${response.status})`);
        }

        message.textContent = "Jewellery item deleted successfully.";
        await loadJewellery();
    } catch (error) {
        message.textContent = error.message;
    }
}

loadJewellery();
