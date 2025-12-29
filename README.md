# 🦷 Befany - Zubní ordinace Slavičín

Moderní, responzivní web pro zubní ordinaci specializující se na celkové náhrady a špičkovou zubní péči.

---

## 📋 Obsah

- [O projektu](#o-projektu)
- [Struktura projektu](#struktura-projektu)
- [Instalace a spuštění](#instalace-a-spuštění)
- [Admin panel - Správa aktualit](#admin-panel---správa-aktualit)
- [Co budeš ještě potřebovat](#co-budeš-ještě-potřebovat)
- [Další kroky](#další-kroky)
- [Technické detaily](#technické-detaily)
- [FAQ](#faq)

---

## 🎯 O projektu

### Hlavní funkce:

✅ **Live Info Bar (Aktuality)** - Kritická komponenta pro rychlé sdělení informací (výpadek proudu, dovolená)
✅ **Filtr pacientů** - Textace a struktura, která jemně odradí "lovce levných plomb"
✅ **Landing page pro protézy** - Detailní vysvětlení metody, "Test jablkem"
✅ **První pomoc (Triage)** - Návod, co dělat podle příznaků
✅ **Responzivní design** - Perfektně funguje na mobilu, tabletu i desktopu
✅ **Admin rozhraní** - Úprava aktualit z mobilu do 30 sekund

### Technologie:

- **HTML5** - Sémantický, SEO-friendly
- **CSS3** - Moderní, čistý medicínský design
- **Vanilla JavaScript** - Žádné závislosti, rychlé načítání
- **JSON** - Správa aktualit

---

## 📁 Struktura projektu

```
befany-web/
├── index.html              # Homepage (rozcestník)
├── o-nas.html              # Tým, lékaři, vybavení
├── protetika.html          # Landing page pro celkové náhrady
├── prvni-pomoc.html        # První pomoc, triage
├── kontakt.html            # Kontakt, ordinační hodiny, mapa
├── css/
│   └── style.css           # Všechny styly
├── js/
│   └── main.js             # JavaScript funkčnost
├── admin/
│   ├── index.html          # Admin panel
│   └── admin.js            # Admin logika
├── data/
│   └── aktuality.json      # Data pro info bar
├── images/                 # Složka pro obrázky (zatím prázdná)
│   └── team/               # Fotky týmu
└── README.md               # Tento soubor
```

---

## 🚀 Instalace a spuštění

### Varianta 1: Lokální testování (Tvůj počítač)

1. **Otevři složku `befany-web/` v prohlížeči:**
   - Dvakrát klikni na `index.html`
   - Web se otevře v prohlížeči

2. **Nebo použij lokální server (doporučeno):**
   ```bash
   # Pokud máš Python:
   cd befany-web
   python -m http.server 8000

   # Pak otevři: http://localhost:8000
   ```

3. **Nebo použij VS Code s Live Server:**
   - Nainstaluj extension "Live Server"
   - Pravý klik na `index.html` → "Open with Live Server"

### Varianta 2: Nahrát na hosting

1. **Připoj se k hostingu** (FTP, cPanel File Manager, atd.)

2. **Nahraj všechny soubory** do root složky (např. `/public_html/`)

3. **Zkontroluj, že funguje:**
   - Otevři `https://befany.cz` (nebo tvoje doména)
   - Měl bys vidět homepage

4. **Nastav správná oprávnění:**
   - Složka `data/` musí být writable (pro budoucí backend)
   - Běžně: chmod 755 pro složky, 644 pro soubory

---

## ⚙️ Admin panel - Správa aktualit

### Přístup:

1. **URL:** `https://befany.cz/admin/` (nebo `http://localhost:8000/admin/`)

2. **Heslo:** `befany2026` ⚠️ **ZMĚŇ HESLO!**
   - Uprav v souboru `admin/admin.js` → řádek 9

### Jak použít (z mobilu do 30 sekund):

1. Otevři `befany.cz/admin/` na mobilu
2. Zadej heslo
3. Vyber rychlou akci (např. "🚨 Výpadek proudu") nebo napiš vlastní text
4. Klikni "💾 Uložit změny"
5. Zkopíruj JSON a ulož ho do `data/aktuality.json` (zatím manuálně)

### ⚠️ DŮLEŽITÉ - SOUČASNÉ OMEZENÍ:

Admin panel **zatím NEUMÍ automaticky ukládat** změny na server!

Proč? Protože to vyžaduje backend (PHP, Node.js), který:
- Přijme data z formuláře
- Uloží je do `data/aktuality.json`
- Vyžaduje server-side programování

**Co to znamená:**
- Po kliknutí na "Uložit" se zobrazí JSON ke zkopírování
- Tento JSON musíš manuálně uložit do `data/aktuality.json` (přes FTP nebo cPanel)

**Řešení (viz sekce "Další kroky"):**
- Implementovat PHP backend (nejjednodušší)
- Použít Netlify CMS nebo Forestry.io (doporučeno pro snadnou správu)
- Použít Firebase/Supabase (moderní)

---

## 📦 Co budeš ještě potřebovat

### 1. **Hosting a doména**

- Máš už `befany.cz`?
- Potřebuješ přístup do administrace (FTP, cPanel, atd.)

**Doporučené hostingy:**
- **Wedos.cz** (levné, česká podpora)
- **Webglobe.cz** (profesionální)
- **Netlify** (zdarma, moderní, skvělé pro tento web!)

### 2. **Logo**

- Máš logo v křivkách (SVG, PDF, AI)?
- Pokud ne, současné textové "BEFANY" lze nahradit obrázkem

**Kde logo umístit:**
- Ulož jako `images/logo.svg` nebo `images/logo.png`
- V každém HTML souboru najdi `<div class="logo">BEFANY</div>`
- Nahraď za: `<img src="../images/logo.svg" alt="Befany" style="height: 40px;">`

### 3. **Fotky týmu**

Potřebuješ fotky:
- MUDr. František Berčík
- MDDr. Magda
- Nová paní doktorka
- (Volitelně: sestřičky, ordinace, vybavení)

**Formát:**
- JPG nebo PNG
- Doporučená velikost: 500x500 px (čtverec)
- Optimalizované pro web (max 200 KB na fotku)

**Kde umístit:**
- `images/team/frantisek-bercik.jpg`
- `images/team/magda.jpg`
- `images/team/nova-doktorka.jpg`

**Současné řešení:**
- Pokud fotka chybí, zobrazí se placeholder s iniciály

### 4. **Kontaktní informace - ZKONTROLUJ!**

V každém HTML souboru (footer) je:
```html
Tel: +420 573 346 220
Email: ordinace@befany.cz
```

**Zkontroluj, zda jsou správné!** Pokud ne, uprav v každém souboru.

### 5. **IČO a další údaje**

V `kontakt.html` je:
```html
<strong>IČO:</strong> Bude doplněno
```

Doplň své IČO, případně další údaje.

### 6. **Google Maps souřadnice**

V `kontakt.html` je mapa. Zkontroluj, že ukazuje správnou adresu:
- **Adresa:** Komenského 10, 763 21 Slavičín

Pokud ne, najdi v `kontakt.html` tuto sekci:
```html
<iframe src="https://www.google.com/maps/embed?pb=...">
```

A vygeneruj nové iframe na: https://www.google.com/maps

---

## 🔧 Další kroky

### KROK 1: Backend pro admin panel (PRIORITA!)

**Bez backendu admin panel NEUMÍ ukládat změny automaticky.**

#### Možnost A: PHP Backend (Nejjednodušší pro běžný hosting)

1. Vytvoř soubor `admin/save.php`:
   ```php
   <?php
   session_start();

   $ADMIN_PASSWORD = 'tvoje_silne_heslo_zde';  // ZMĚŇ!

   // Login
   if (isset($_POST['action']) && $_POST['action'] === 'login') {
       if ($_POST['password'] === $ADMIN_PASSWORD) {
           $_SESSION['admin'] = true;
           echo json_encode(['success' => true]);
       } else {
           echo json_encode(['success' => false]);
       }
       exit;
   }

   // Kontrola přihlášení
   if (!isset($_SESSION['admin'])) {
       http_response_code(401);
       exit;
   }

   // Uložit data
   if (isset($_POST['action']) && $_POST['action'] === 'save') {
       $json = $_POST['json'];
       file_put_contents('../data/aktuality.json', $json);
       echo json_encode(['success' => true]);
       exit;
   }
   ?>
   ```

2. Uprav `admin/admin.js` funkci `saveData()`:
   ```javascript
   async function saveData() {
       const data = { /* ... */ };
       const response = await fetch('save.php', {
           method: 'POST',
           headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
           body: `action=save&json=${encodeURIComponent(JSON.stringify(data))}`
       });

       if (response.ok) {
           alert('✅ Změny uloženy!');
           loadData();
       }
   }
   ```

3. **BEZPEČNOST:**
   - Změň heslo na silné!
   - Používej HTTPS!
   - Implementuj rate limiting (ochrana proti útokům)

#### Možnost B: Netlify CMS (DOPORUČENO - Snadné, moderní)

**Proč Netlify CMS:**
- ✅ Zdarma
- ✅ Skvělé GUI pro editaci obsahu
- ✅ Funguje i z mobilu
- ✅ Automatické ukládání do Git
- ✅ Autentizace přes GitHub/GitLab

**Instalace:**
1. Nahraj web na GitHub
2. Připoj k Netlify
3. Přidej Netlify CMS config
4. Edituješ obsah přes GUI na `befany.cz/admin/`

**Návod:** https://www.netlifycms.org/docs/intro/

#### Možnost C: Forestry.io (Alternativa k Netlify CMS)

- ✅ Ještě lepší GUI
- ✅ Zdarma tier
- ✅ Skvělé pro netechnické uživatele

**Návod:** https://forestry.io/

#### Možnost D: Firebase (Moderní cloud řešení)

- Real-time databáze
- Autentizace built-in
- API pro JavaScript

**Návod:** https://firebase.google.com/docs

---

### KROK 2: SEO optimalizace

1. **Google Search Console:**
   - Registruj web
   - Přidej sitemap.xml

2. **Meta tagy:**
   - Zkontroluj `<meta name="description">` na každé stránce
   - Přidej Open Graph tagy (Facebook preview)

3. **Strukturované data (Schema.org):**
   - Přidej schema pro DentalClinic
   - Ordinační hodiny
   - Kontaktní údaje

4. **Lokální SEO:**
   - Google My Business
   - Lokální citace (mapy.cz, firmy.cz, atd.)

---

### KROK 3: Analytics a sledování

1. **Google Analytics 4:**
   ```html
   <!-- Přidej do <head> každého HTML -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'G-XXXXXXXXXX');
   </script>
   ```

2. **Facebook Pixel** (pokud chceš reklamy na Facebooku)

3. **Hotjar / Microsoft Clarity** (mapa kliknutí, nahrávky návštěvníků)

---

### KROK 4: Rozšíření funkčnosti

#### A. Online objednávání
- **Calendly** (zdarma) - jednoduchý rezervační systém
- **Acuity Scheduling** - profesionální
- **Vlastní řešení** - integrace s kalendářem

#### B. Kontaktní formulář s backend
- **Formspree** (zdarma) - formuláře bez backendu
- **EmailJS** - posílání emailů z JavaScriptu
- **Vlastní PHP** - `mail()` funkce

#### C. Chat / Messenger
- **Facebook Messenger** chat plugin
- **Tawk.to** (zdarma) - živý chat
- **WhatsApp Business** - tlačítko pro chat

#### D. Galerie
- Přidej fotky ordinace, týmu, "před/po"
- Lightbox pro větší zobrazení

---

### KROK 5: Mobilní optimalizace

1. **PWA (Progressive Web App):**
   - Možnost přidat web na plochu mobilu jako "aplikaci"
   - Offline funkčnost

2. **Push notifikace:**
   - Připomínky termínů
   - Informace o změnách ordinačních hodin

---

## 🛠️ Technické detaily

### Prohlížeče:
- ✅ Chrome / Edge (Chromium)
- ✅ Firefox
- ✅ Safari (iOS, macOS)
- ✅ Samsung Internet
- ⚠️ IE 11 (částečně - doporučuji ignorovat, je mrtvý)

### Responzivita:
- **Mobile:** 320px - 767px
- **Tablet:** 768px - 1023px
- **Desktop:** 1024px+

### Optimalizace:
- ✅ Žádné závislosti (jQuery, Bootstrap, atd.) = rychlé načítání
- ✅ Optimalizované CSS (CSS variables)
- ✅ Lazy loading připraveno
- ⚠️ Obrázky zatím neoptimalizované (doplníš později)

### SEO:
- ✅ Sémantický HTML
- ✅ Meta tagy
- ✅ Alt texty (po doplnění obrázků)
- ✅ Heading hierarchie (H1 → H2 → H3)
- ⚠️ Chybí sitemap.xml (doplnit)
- ⚠️ Chybí robots.txt (doplnit)

---

## ❓ FAQ

### Q: Jak změním barvy webu?

**A:** V `css/style.css` najdi sekci `:root` (řádky 8-30). Tam jsou všechny barvy:

```css
:root {
  --primary-blue: #2C5F8D;      /* Hlavní modrá */
  --primary-light: #4A8BC2;     /* Světlejší modrá */
  --accent-green: #00A896;      /* Zelená pro CTA */
  /* atd. */
}
```

Změň hodnoty (hex kódy barev).

---

### Q: Jak přidám novou stránku?

**A:**

1. Zkopíruj `index.html` → `nova-stranka.html`
2. Uprav obsah (hero, sekce)
3. Přidej odkaz do navigace (v každém HTML):
   ```html
   <li><a href="nova-stranka.html">Nová stránka</a></li>
   ```

---

### Q: Jak změním telefon/email?

**A:** Najdi v každém HTML souboru (footer):

```html
Tel: <a href="tel:+420573346220">+420 573 346 220</a>
Email: <a href="mailto:ordinace@befany.cz">ordinace@befany.cz</a>
```

Uprav číslo a email. **Nezapomeň na všechny HTML soubory!**

---

### Q: Jak přidám FAQ otázku?

**A:** V `protetika.html` nebo `prvni-pomoc.html` najdi sekci `.faq-list` a přidej:

```html
<div class="faq-item">
    <button class="faq-question">
        Tvoje otázka?
        <span class="faq-icon">▼</span>
    </button>
    <div class="faq-answer">
        <p>Tvoje odpověď.</p>
    </div>
</div>
```

JavaScript se postará o otevírání/zavírání.

---

### Q: Jak optimalizovat obrázky?

**A:** Použij nástroje:
- **TinyPNG** (https://tinypng.com/) - online komprese
- **Squoosh** (https://squoosh.app/) - Google nástroj
- **ImageOptim** (Mac) - desktop aplikace

Doporučené formáty:
- **WebP** (moderní, nejmenší velikost)
- **JPG** (fotky)
- **PNG** (loga, ikony s průhledností)
- **SVG** (loga, ikony - vektorové)

---

### Q: Co když něco nefunguje?

**A:**

1. **Otevři Developer Tools** (F12 v prohlížeči)
2. Podívej se do **Console** (chybové hlášky)
3. Zkontroluj:
   - Jsou všechny soubory nahrané? (kontrola 404 chyb)
   - Funguje JavaScript? (zkontroluj `main.js`)
   - Načítá se CSS? (zkontroluj `style.css`)

4. Pokud problém přetrvává:
   - Zkontroluj cestu k souborům (relativní vs absolutní)
   - Zkontroluj oprávnění souborů na serveru

---

## 🎨 Design filosofie

### Barvy:
- **Modrá** (důvěra, profesionalita, lékařství)
- **Zelená** (zdraví, růst, pozitivita)
- **Bílá** (čistota, sterilita)
- **Šedá** (text, neutrální)

### Typografie:
- **Nadpisy:** Poppins (moderní, čitelné)
- **Text:** Inter (profesionální, čitelné i na mobilu)

### Princip:
- ✅ Čistý, vzdušný layout
- ✅ Dost white space (neplácá)
- ✅ Důraz na čitelnost
- ✅ Přívětivý, ale profesionální
- ❌ Ne sterilní "nemocniční" design
- ❌ Ne přehnané animace

---

## 📞 Kontakt na webmastera

Pokud budeš potřebovat pomoc s:
- Implementací backendu
- Nastavením hostingu
- Rozšířením funkčnosti
- Troubleshootingem

Ozvi se: [Kontakt na tvého webmastera]

---

## 📄 Licence

Tento web je vytvořen na zakázku pro **Zubní ordinaci Befany**.
Všechna práva vyhrazena © 2026.

---

## ✅ Checklist před spuštěním

- [ ] Nahrát všechny soubory na hosting
- [ ] Zkontrolovat telefon a email v kontaktech
- [ ] Doplnit logo (pokud máš)
- [ ] Doplnit fotky týmu
- [ ] Doplnit IČO a další údaje
- [ ] Zkontrolovat Google Maps (správná adresa)
- [ ] Změnit heslo do admin panelu
- [ ] Implementovat backend pro admin panel
- [ ] Přidat Google Analytics
- [ ] Zaregistrovat v Google Search Console
- [ ] Vytvořit Google My Business profil
- [ ] Otestovat na mobilu
- [ ] Otestovat formuláře
- [ ] Otestovat všechny odkazy
- [ ] Optimalizovat obrázky
- [ ] Přidat sitemap.xml
- [ ] Přidat robots.txt
- [ ] Nastavit HTTPS
- [ ] Otestovat rychlost načítání (PageSpeed Insights)

---

**🎉 Gratulace! Web je připraven k nasazení.**

Pokud budeš potřebovat pomoc, neváhej se ozvat!
