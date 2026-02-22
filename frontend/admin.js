document.getElementById('viewAllUsersBtn')?.addEventListener('click', async () => {
    try {
        const response = await fetch('http://localhost:3000/api/admin/users', {
            method: 'GET',
            credentials: 'include'
        });

        const result = await response.json();

        if (response.ok) {
            const usersDiv = document.getElementById('usersDisplay');
            const usersList = document.getElementById('usersList');
            usersDiv.classList.remove('hidden');

            usersList.innerHTML = result.users.map(u => `
                <div class="user-card">
                    <p><strong>ID:</strong> ${u.uid}</p>
                    <p><strong>Username:</strong> ${u.username}</p>
                    <p><strong>Email:</strong> ${u.email}</p>
                    <p><strong>Phone:</strong> ${u.phone}</p>
                    <p><strong>Balance:</strong> ₹${u.balance.toLocaleString('en-IN')}</p>
                    <p><strong>Role:</strong> ${u.role}</p>
                </div>
            `).join('');
        } else {
            alert(result.error || 'Access denied');
            if (response.status === 403) window.location.href = 'login.html';
        }
    } catch (err) {
        alert('Error: ' + err.message);
    }
});

document.getElementById('updateBalanceForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        uid: parseInt(document.getElementById('userId').value),
        balance: parseFloat(document.getElementById('newBalance').value)
    };

    try {
        const response = await fetch('http://localhost:3000/api/admin/update-balance', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            alert('Balance updated successfully!');
            document.getElementById('updateBalanceForm').reset();
            document.getElementById('viewAllUsersBtn').click();
        } else {
            alert(result.error || 'Update failed');
        }
    } catch (err) {
        alert('Error: ' + err.message);
    }
});

document.getElementById('deleteUserForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const uid = parseInt(document.getElementById('deleteUserId').value);

    if (!confirm('Are you sure you want to delete this user?')) return;

    try {
        const response = await fetch(`http://localhost:3000/api/admin/delete-user/${uid}`, {
            method: 'DELETE',
            credentials: 'include'
        });

        const result = await response.json();

        if (response.ok) {
            alert('User deleted successfully!');
            document.getElementById('deleteUserForm').reset();
            document.getElementById('viewAllUsersBtn').click();
        } else {
            alert(result.error || 'Delete failed');
        }
    } catch (err) {
        alert('Error: ' + err.message);
    }
});
