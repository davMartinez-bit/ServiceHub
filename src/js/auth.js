// Auth utilities (frontend-only)
(function(){
    const AUTH_STORAGE_KEY = 'servicehub-auth';

    function isAuthenticated() {
        try {
            const raw = localStorage.getItem(AUTH_STORAGE_KEY);
            if (!raw) return false;
            const session = JSON.parse(raw);
            return Boolean(session && session.email && session.role);
        } catch (_e) {
            return false;
        }
    }

    function getSession() {
        try {
            const raw = localStorage.getItem(AUTH_STORAGE_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (_e) {
            return null;
        }
    }

    function login({ email, role }) {
        const session = { email, role, ts: Date.now() };
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
        return session;
    }

    function logout() {
        localStorage.removeItem(AUTH_STORAGE_KEY);
    }

    function requireAuthOrRedirect() {
        if (!isAuthenticated()) {
            const params = new URLSearchParams(location.search);
            const dev = params.get('dev');
            const target = `./login.html${dev === '1' ? '?dev=1' : ''}`;
            location.replace(target);
            return false;
        }
        return true;
    }

    // expose
    window.Auth = { isAuthenticated, getSession, login, logout, requireAuthOrRedirect };

    // Attach handlers for login page if present
    (function setupLoginPage(){
        const form = document.getElementById('login-form');
        if (!form) return; // not on login page

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value; // not validated here
            const role = document.getElementById('role').value;
            if (!email || !password) return;
            login({ email, role });
            location.replace('./index.html');
        });

        // quick dev buttons
        const quick = document.getElementById('dev-quick');
        if (quick) {
            quick.querySelectorAll('button[data-role]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const role = btn.getAttribute('data-role');
                    login({ email: `${role}@dev.local`, role });
                    location.replace('./index.html?dev=1');
                });
            });
        }
    })();
})();
