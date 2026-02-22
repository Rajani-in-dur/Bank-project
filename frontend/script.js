// Initialize dashboard - verify token on page load
document.addEventListener('DOMContentLoaded', async () => {
    console.log('Dashboard loading...');
    
    // Simple check to see if we can make an authenticated request
    try {
        const response = await fetch('/api/auth/balance', {
            method: 'GET',
            credentials: 'include'
        });
        
        if (!response.ok) {
            console.error('Token verification failed:', response.status);
            if (response.status === 401 || response.status === 403) {
                alert('Session expired or invalid. Please login again.');
                window.location.href = '/login.html';
            }
        } else {
            console.log('✅ Token verified and authenticated');
        }
    } catch (err) {
        console.error('Dashboard initialization error:', err.message);
    }
});

document.getElementById('viewProfileBtn')?.addEventListener('click', async () => {
    try {
        const response = await fetch('/api/auth/profile', {
            method: 'GET',
            credentials: 'include'
        });

        const result = await response.json();

        if (response.ok) {
            document.getElementById('profileDisplay').classList.remove('hidden');
            document.getElementById('profileUsername').value = result.profile.username;
            document.getElementById('profileEmail').value = result.profile.email;
            document.getElementById('profilePhone').value = result.profile.phone;
        } else {
            alert(result.error || 'Failed to fetch profile');
        }
    } catch (err) {
        alert('Error: ' + err.message);
    }
});

document.getElementById('updateProfileForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        email: document.getElementById('profileEmail').value,
        phone: document.getElementById('profilePhone').value,
        password: document.getElementById('profilePassword').value
    };

    try {
        const response = await fetch('/api/auth/profile', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            alert('Profile updated successfully!');
            document.getElementById('profilePassword').value = '';
        } else {
            alert(result.error || 'Update failed');
        }
    } catch (err) {
        alert('Error: ' + err.message);
    }
});

document.getElementById('viewHistoryBtn')?.addEventListener('click', async () => {
    try {
        const response = await fetch('/api/auth/transactions', {
            method: 'GET',
            credentials: 'include'
        });

        const result = await response.json();

        if (response.ok) {
            const historyDiv = document.getElementById('transactionHistory');
            historyDiv.classList.remove('hidden');
            
            if (result.transactions.length === 0) {
                historyDiv.innerHTML = '<p style="text-align:center;color:#999;">No transactions yet</p>';
                return;
            }

            historyDiv.innerHTML = result.transactions.map(t => {
                const isSent = t.sender === document.getElementById('username')?.value;
                const type = isSent ? 'sent' : 'received';
                const sign = isSent ? '-' : '+';
                const otherUser = isSent ? t.receiver : t.sender;
                
                return `
                    <div class="transaction-item ${type}">
                        <p class="amount">${sign}₹${t.amount.toLocaleString('en-IN')}</p>
                        <p>${isSent ? 'To' : 'From'}: <strong>${otherUser}</strong></p>
                        <p class="date">${new Date(t.transaction_date).toLocaleString()}</p>
                        <p>Status: ${t.status}</p>
                    </div>
                `;
            }).join('');
        } else {
            alert(result.error || 'Failed to fetch transactions');
        }
    } catch (err) {
        alert('Error: ' + err.message);
    }
});

document.getElementById('transferForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        receiverUsername: document.getElementById('receiverUsername').value,
        amount: parseFloat(document.getElementById('amount').value)
    };

    try {
        const response = await fetch('/api/auth/transfer', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            alert('Transfer successful!');
            document.getElementById('transferForm').reset();
            document.getElementById('balanceDisplay').classList.add('hidden');
        } else {
            alert(result.error || 'Transfer failed');
        }
    } catch (err) {
        alert('Error: ' + err.message);
    }
});

document.getElementById('checkBalanceBtn')?.addEventListener('click', async () => {
    try {
        const response = await fetch('/api/auth/balance', {
            method: 'GET',
            credentials: 'include'
        });

        const result = await response.json();

        if (response.ok) {
            document.getElementById('balanceAmount').textContent = result.balance.toLocaleString('en-IN');
            document.getElementById('balanceDisplay').classList.remove('hidden');
            startConfetti();
        } else {
            alert(result.error || 'Failed to fetch balance');
            if (response.status === 401 || response.status === 403) {
                window.location.href = 'login.html';
            }
        }
    } catch (err) {
        alert('Error: ' + err.message);
    }
});

function startConfetti() {
    const canvas = document.getElementById('confetti');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confetti = [];
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe'];

    for (let i = 0; i < 100; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 6 + 2,
            d: Math.random() * 2 + 1,
            color: colors[Math.floor(Math.random() * colors.length)],
            tilt: Math.random() * 10 - 10
        });
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        confetti.forEach((c, i) => {
            ctx.beginPath();
            ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
            ctx.fillStyle = c.color;
            ctx.fill();

            c.y += c.d;
            c.x += Math.sin(c.y / 50) * c.tilt;

            if (c.y > canvas.height) {
                confetti[i] = {
                    x: Math.random() * canvas.width,
                    y: -10,
                    r: c.r,
                    d: c.d,
                    color: c.color,
                    tilt: c.tilt
                };
            }
        });

        requestAnimationFrame(draw);
    }

    draw();
}
