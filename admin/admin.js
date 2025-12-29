// ========================================
// BEFANY DENTAL - ADMIN PANEL
// ========================================

// KONFIGURACE
const CONFIG = {
  // DŮLEŽITÉ: Změňte toto heslo!
  PASSWORD: 'befany2026',  // ⚠️ ZMĚŇTE HESLO!
  DATA_FILE: '../data/aktuality.json',
  SESSION_KEY: 'befany_admin_session'
};

// ========================================
// PŘIHLÁŠENÍ
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  // Zkontrolovat, zda je uživatel už přihlášený
  if (isLoggedIn()) {
    showAdminPanel();
    loadData();
  }

  // Login form handler
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const password = document.getElementById('password').value;

      if (password === CONFIG.PASSWORD) {
        // Uložit session
        sessionStorage.setItem(CONFIG.SESSION_KEY, 'true');
        showAdminPanel();
        loadData();
      } else {
        alert('❌ Nesprávné heslo!');
        document.getElementById('password').value = '';
      }
    });
  }

  // Admin form handler
  const adminForm = document.getElementById('adminForm');
  if (adminForm) {
    adminForm.addEventListener('submit', (e) => {
      e.preventDefault();
      saveData();
    });
  }
});

function isLoggedIn() {
  return sessionStorage.getItem(CONFIG.SESSION_KEY) === 'true';
}

function showAdminPanel() {
  document.getElementById('loginScreen').classList.add('hidden');
  document.getElementById('adminPanel').classList.remove('hidden');
}

function logout() {
  sessionStorage.removeItem(CONFIG.SESSION_KEY);
  location.reload();
}

// ========================================
// NAČÍTÁNÍ A UKLÁDÁNÍ DAT
// ========================================

async function loadData() {
  try {
    const response = await fetch(CONFIG.DATA_FILE);
    if (!response.ok) {
      throw new Error('Nepodařilo se načíst data');
    }

    const data = await response.json();

    // Naplnit formulář
    document.getElementById('active').value = data.active.toString();
    document.getElementById('type').value = data.type;
    document.getElementById('message').value = data.message;

    // Zobrazit metadata
    if (data.lastUpdated) {
      const date = new Date(data.lastUpdated);
      document.getElementById('lastUpdated').textContent = date.toLocaleString('cs-CZ');
    }
    if (data.updatedBy) {
      document.getElementById('updatedBy').textContent = data.updatedBy;
    }

    // Aktualizovat preview
    updatePreview();

  } catch (error) {
    console.error('Chyba při načítání dat:', error);
    alert('⚠️ Nepodařilo se načíst aktuální data. Možná jsou poškozená.');
  }
}

async function saveData() {
  const data = {
    active: document.getElementById('active').value === 'true',
    type: document.getElementById('type').value,
    message: document.getElementById('message').value.trim(),
    lastUpdated: new Date().toISOString(),
    updatedBy: 'František Berčík'  // Můžete přidat input pro jméno
  };

  // Validace
  if (data.active && !data.message) {
    alert('⚠️ Pokud je aktualita aktivní, musíte zadat zprávu!');
    return;
  }

  try {
    // POZNÁMKA: Toto je simulace - v reálném nasazení potřebujete backend!
    // Pro demonstraci použijeme localStorage a zobrazíme JSON ke zkopírování

    // Uložit do localStorage (pro demo účely)
    localStorage.setItem('befany_aktuality', JSON.stringify(data, null, 2));

    // Zobrazit JSON ke zkopírování
    const jsonString = JSON.stringify(data, null, 2);

    const message = `
✅ ZMĚNY PŘIPRAVENY K ULOŽENÍ

Pro aplikování změn:

1. Zkopírujte tento JSON:

${jsonString}

2. Uložte ho do souboru: data/aktuality.json

3. Nahrajte soubor na server (FTP, cPanel, atd.)

---

Pro automatické ukládání byste potřebovali backend (PHP, Node.js).
Alternativně můžete použít služby jako Netlify CMS nebo Forestry.io.
    `;

    if (confirm('✅ Chcete zobrazit JSON ke zkopírování?\n\n(Klikněte OK pro zobrazení, nebo Cancel pro zavření)')) {
      alert(message);

      // Zkopírovat do schránky (pokud je podporováno)
      if (navigator.clipboard) {
        navigator.clipboard.writeText(jsonString).then(() => {
          alert('📋 JSON zkopírováno do schránky!');
        }).catch(() => {
          console.log('Clipboard not supported');
        });
      }
    }

    // Pro demo účely: načíst data z localStorage
    updatePreview();
    loadDataFromLocalStorage();

  } catch (error) {
    console.error('Chyba při ukládání:', error);
    alert('❌ Chyba při ukládání dat!');
  }
}

// Pro demo: Načíst data z localStorage
function loadDataFromLocalStorage() {
  const storedData = localStorage.getItem('befany_aktuality');
  if (storedData) {
    try {
      const data = JSON.parse(storedData);

      // Aktualizovat metadata
      if (data.lastUpdated) {
        const date = new Date(data.lastUpdated);
        document.getElementById('lastUpdated').textContent = date.toLocaleString('cs-CZ');
      }
      if (data.updatedBy) {
        document.getElementById('updatedBy').textContent = data.updatedBy;
      }

    } catch (error) {
      console.error('Chyba při parsování localStorage dat:', error);
    }
  }
}

// ========================================
// NÁHLED
// ========================================

function updatePreview() {
  const active = document.getElementById('active').value === 'true';
  const type = document.getElementById('type').value;
  const message = document.getElementById('message').value.trim();

  const preview = document.getElementById('preview');
  const statusIndicator = document.getElementById('statusIndicator');

  // Odstranit všechny type třídy
  preview.classList.remove('type-info', 'type-alert', 'type-warning', 'type-success');

  if (active && message) {
    // Aktivní
    preview.classList.add(`type-${type}`);
    preview.textContent = message;
    statusIndicator.className = 'status-indicator status-active';
  } else {
    // Neaktivní
    preview.className = 'preview-box';
    preview.style.background = 'var(--bg-light)';
    preview.style.color = 'var(--text-gray)';
    preview.style.borderColor = 'var(--border-light)';
    preview.textContent = active ? 'Aktualita je aktivní, ale chybí zpráva.' : '❌ Aktualita je vypnutá (nebude se zobrazovat)';
    statusIndicator.className = 'status-indicator status-inactive';
  }
}

// ========================================
// RYCHLÉ AKCE
// ========================================

function setQuickMessage(message, type = 'info', active = true) {
  document.getElementById('active').value = active.toString();
  document.getElementById('type').value = type;
  document.getElementById('message').value = message;
  updatePreview();
}

// ========================================
// BACKEND IMPLEMENTACE (Pro budoucnost)
// ========================================

/*
Pro plně funkční admin panel budete potřebovat backend.

MOŽNOSTI:

1. PHP BACKEND (Nejjednodušší pro základní hosting):
   - Vytvořit save.php, který přijme JSON a uloží ho do aktuality.json
   - Příklad: file_put_contents('../data/aktuality.json', $_POST['json'])

2. NODE.JS BACKEND:
   - Express server s endpointem pro ukládání
   - Lépe škálovatelné, moderní

3. HEADLESS CMS:
   - Netlify CMS (zdarma, integrace s Git)
   - Forestry.io (zdarma tier, GUI pro editaci JSON)
   - Sanity.io (zdarma tier, API)

4. FIREBASE / SUPABASE:
   - Real-time databáze
   - Autentizace built-in
   - Snadná integrace

DOPORUČENÍ:
Pro vaše potřeby (rychlá editace z mobilu) doporučuji:
- Základní hosting: PHP backend (save.php)
- Moderní řešení: Netlify CMS nebo Forestry.io (nejlepší UX)
- Enterprise: Custom Node.js API

---

BEZPEČNOST:
- Heslo v JavaScriptu je VELMI NEBEZPEČNÉ (lze snadno obejít)
- Implementujte backend autentizaci (sessions, JWT)
- Použijte HTTPS
- Implementujte CSRF protection
- Rate limiting pro ochranu proti brute force
*/

// ========================================
// PŘÍKLAD: PHP BACKEND IMPLEMENTACE
// ========================================

/*
// save.php (umístit do /admin/)

<?php
// Základní bezpečnost
session_start();

// Jednoduchá autentizace (ZMĚŇTE HESLO!)
$ADMIN_PASSWORD = 'befany2026_secure';  // ⚠️ ZMĚŇTE!

// Login
if (isset($_POST['action']) && $_POST['action'] === 'login') {
    if ($_POST['password'] === $ADMIN_PASSWORD) {
        $_SESSION['admin_logged_in'] = true;
        echo json_encode(['success' => true]);
    } else {
        echo json_encode(['success' => false, 'error' => 'Invalid password']);
    }
    exit;
}

// Kontrola přihlášení
if (!isset($_SESSION['admin_logged_in']) || !$_SESSION['admin_logged_in']) {
    http_response_code(401);
    echo json_encode(['error' => 'Unauthorized']);
    exit;
}

// Uložit data
if (isset($_POST['action']) && $_POST['action'] === 'save') {
    $data = json_decode($_POST['json'], true);

    // Validace
    if (!isset($data['active']) || !isset($data['type']) || !isset($data['message'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid data']);
        exit;
    }

    // Uložit do souboru
    $result = file_put_contents('../data/aktuality.json', json_encode($data, JSON_PRETTY_PRINT));

    if ($result !== false) {
        echo json_encode(['success' => true]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to save file']);
    }
    exit;
}

// Načíst data
if (isset($_GET['action']) && $_GET['action'] === 'load') {
    $data = file_get_contents('../data/aktuality.json');
    header('Content-Type: application/json');
    echo $data;
    exit;
}
?>

---

Pak upravte admin.js funkce loadData() a saveData() aby používaly fetch:

async function loadData() {
    const response = await fetch('save.php?action=load');
    const data = await response.json();
    // ... zbytek kódu
}

async function saveData() {
    const data = { ... };
    const response = await fetch('save.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `action=save&json=${encodeURIComponent(JSON.stringify(data))}`
    });
    const result = await response.json();
    if (result.success) {
        alert('✅ Změny uloženy!');
    }
}
*/

console.log('✅ Admin panel loaded');
console.log('⚠️ POZNÁMKA: Pro plnou funkčnost potřebujete backend (PHP, Node.js)');
