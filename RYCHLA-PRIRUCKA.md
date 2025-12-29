# ⚡ RYCHLÁ PŘÍRUČKA - Nejčastější úpravy

Tento dokument ti ukáže, jak udělat nejčastější úpravy **bez programátorských znalostí**.

---

## 📝 JAK UPRAVIT TEXT NA WEBU

### 1. Najdi správný soubor

- **Homepage:** `index.html`
- **O nás (tým):** `o-nas.html`
- **Protézy:** `protetika.html`
- **První pomoc:** `prvni-pomoc.html`
- **Kontakt:** `kontakt.html`

### 2. Otevři soubor

**MOŽNOST A: Poznámkový blok (Windows)**
- Pravý klik na soubor → "Otevřít v programu" → Poznámkový blok

**MOŽNOST B: TextEdit (Mac)**
- Pravý klik → "Otevřít v programu" → TextEdit

**MOŽNOST C: VS Code (DOPORUČENO)**
- Stáhni zdarma: https://code.visualstudio.com
- Otevři složku `befany-web/`
- Krásně se barví kód, snadnější orientace

### 3. Najdi text, který chceš změnit

**TIP:** Použij CTRL+F (CMD+F na Mac) pro vyhledání

Příklad: Chceš změnit nadpis na homepage
1. Otevři `index.html`
2. Stiskni CTRL+F
3. Vyhledej: "Zuby, se kterými se zakousnete do života"
4. Uprav text
5. Ulož (CTRL+S)

### 4. Nahraj na server

- Otevři FTP (FileZilla)
- Přetáhni upravený soubor na server
- Refresh web v prohlížeči (CTRL+F5)

---

## 📞 JAK ZMĚNIT TELEFON / EMAIL

### Kde je telefon a email:

V **KAŽDÉM HTML souboru** ve dvou místech:

1. **V navigaci** (některé šablony, zde není)
2. **V patičce (footer)** - najdi na konci souboru

### Příklad:

Najdi tuto sekci (na konci každého HTML):
```html
<footer class="footer">
    <div class="container">
        <p><strong>Zubní ordinace Befany</strong></p>
        <p>Komenského 10, 763 21 Slavičín (4. patro)</p>
        <p>
            Tel: <a href="tel:+420573346220">+420 573 346 220</a> |
            Email: <a href="mailto:ordinace@befany.cz">ordinace@befany.cz</a>
        </p>
    </div>
</footer>
```

### Změna:

1. Změň **DVA MÍSTÁ** u telefonu:
   - `href="tel:+420573346220"` (bez mezer!)
   - `>+420 573 346 220<` (s mezerami, jak se zobrazí)

2. Stejně u emailu:
   - `href="mailto:ordinace@befany.cz"`
   - `>ordinace@befany.cz<`

3. Ulož a nahraj **VŠECHNY HTML soubory** (je jich 5!)

---

## 🕒 JAK ZMĚNIT ORDINAČNÍ HODINY

Otevři: `kontakt.html`

Najdi sekci (použij CTRL+F → "Ordinační hodiny"):

```html
<!-- Pondělí -->
<div class="card">
    <h4>Pondělí</h4>
    <p><strong>Recepce:</strong> 7:00 - 15:00</p>
    <p><strong>Ordinace:</strong> 7:00 - 15:00</p>
</div>
```

Uprav časy a ulož.

---

## 🖼️ JAK PŘIDAT/ZMĚNIT FOTKU

### 1. Připrav fotku

- **Formát:** JPG (nebo PNG)
- **Velikost:** Max 1920x1080 px pro velké fotky, 500x500 px pro profilové
- **Optimalizuj:** Použij https://tinypng.com (sníží velikost o 70%!)
- **Pojmenuj:** Bez diakritiky, bez mezer (např: `frantisek-bercik.jpg`)

### 2. Nahraj na server

- Přes FTP nahraj do složky `images/team/`

### 3. Odkaz ve webu

V `o-nas.html` najdi:
```html
<img src="images/team/frantisek-bercik.jpg" alt="MUDr. František Berčík">
```

Uprav cestu k souboru, pokud má jiný název.

---

## ✏️ JAK PŘIDAT FAQ OTÁZKU

Otevři: `protetika.html` (nebo `prvni-pomoc.html`)

Najdi sekci `.faq-list` a zkopíruj tento blok:

```html
<div class="faq-item">
    <button class="faq-question">
        Tvoje nová otázka?
        <span class="faq-icon">▼</span>
    </button>
    <div class="faq-answer">
        <p>
            Tvoje odpověď na otázku. Můžeš použít více odstavců.
        </p>
        <p>
            Druhý odstavec odpovědi.
        </p>
    </div>
</div>
```

Vlož ho mezi jiné FAQ položky, ulož a nahraj.

---

## 🎨 JAK ZMĚNIT BARVY WEBU

Otevři: `css/style.css`

Na začátku najdi sekci `:root` (řádky 8-30):

```css
:root {
  --primary-blue: #2C5F8D;      /* Hlavní modrá */
  --primary-light: #4A8BC2;     /* Světlejší modrá */
  --accent-green: #00A896;      /* Zelená pro tlačítka */
  /* atd. */
}
```

### Jak vybrat barvu:

1. Jdi na https://coolors.co/2c5f8d (nebo Google "color picker")
2. Vyber barvu
3. Zkopíruj hex kód (např. `#2C5F8D`)
4. Nahraď v CSS
5. Ulož a nahraj

**TIP:** Změň jen `--primary-blue` a `--primary-light` (jsou použité nejvíc)

---

## 📱 JAK AKTUALIZOVAT INFO BAR (AKTUALITY)

### ZATÍM (BEZ ADMIN PANELU):

1. Otevři: `data/aktuality.json`
2. Uprav:

```json
{
  "active": true,
  "type": "alert",
  "message": "Dnes nejde proud, neordinujeme.",
  "lastUpdated": "2026-01-15T08:00:00Z",
  "updatedBy": "František Berčík"
}
```

**Parametry:**
- `active`: `true` (zobrazí se) nebo `false` (skryje se)
- `type`: `"info"` (modrá), `"alert"` (červená), `"warning"` (oranžová), `"success"` (zelená)
- `message`: Text, který se zobrazí

3. Ulož a nahraj na server
4. Refresh webu → změna se projeví okamžitě

### S ADMIN PANELEM (po implementaci):

1. Jdi na `https://befany.cz/admin/`
2. Přihlaš se
3. Uprav text
4. Klikni "Uložit"
5. Hotovo!

---

## 🔧 JAK PŘIDAT NOVOU STRÁNKU

1. **Zkopíruj existující stránku:**
   - Např. `index.html` → `nova-stranka.html`

2. **Uprav obsah:**
   - Změň `<title>` (v `<head>`)
   - Změň obsah (Hero sekce, texty)

3. **Přidej do navigace** (v KAŽDÉM HTML souboru):

Najdi:
```html
<ul class="nav-menu" id="navMenu">
    <li><a href="index.html">Domů</a></li>
    <li><a href="o-nas.html">O nás</a></li>
    <li><a href="protetika.html">Protézy</a></li>
    <li><a href="prvni-pomoc.html">První pomoc</a></li>
    <li><a href="kontakt.html">Kontakt</a></li>
</ul>
```

Přidej:
```html
<li><a href="nova-stranka.html">Nová stránka</a></li>
```

4. **Přidej do sitemap.xml:**

```xml
<url>
  <loc>https://befany.cz/nova-stranka.html</loc>
  <lastmod>2026-01-15</lastmod>
  <changefreq>monthly</changefreq>
  <priority>0.8</priority>
</url>
```

5. Ulož a nahraj všechny upravené soubory

---

## 🚨 CO DĚLAT, KDYŽ NĚCO POKAZÍM

### 1. Záloha je tvůj kamarád!

**PŘED každou úpravou:**
- Zkopíruj celou složku `befany-web/` → `befany-web-BACKUP-DATUM/`
- Nebo používej Git (viz níže)

### 2. Pokud rozbiju design:

- Zkontroluj, že jsi náhodou nesmazal `>` nebo `</div>`
- HTML MUSÍ mít uzavírací tagy:
  ```html
  <div>         ← otevírací
    obsah
  </div>        ← uzavírací
  ```

### 3. Pokud nefunguje JavaScript:

- Zkontroluj Developer Tools (F12 v prohlížeči)
- Podívej se do "Console" na chybové hlášky

### 4. Pokud je web úplně rozbitý:

- Smaž všechny soubory na serveru
- Nahraj zálohu
- Profit!

---

## 📦 DOPORUČENÍ: GIT (pro pokročilé)

**Co je Git:** Systém verzí - jako "Track Changes" ve Wordu, ale pro kód.

**Proč:**
- ✅ Historie všech změn
- ✅ Vrácení k předchozí verzi (kdykoliv!)
- ✅ Záloha na cloudu (GitHub)
- ✅ Spolupráce s programátorem

**Jak začít:**

1. **Nainstaluj Git:**
   - Windows: https://git-scm.com/download/win
   - Mac: Už máš (nebo `brew install git`)

2. **Vytvoř repozitář:**
   ```bash
   cd befany-web
   git init
   git add .
   git commit -m "První verze webu"
   ```

3. **Nahraj na GitHub:**
   - Vytvoř účet na https://github.com
   - Vytvoř nový repozitář "befany-web"
   - Spoj lokální s GitHub:
     ```bash
     git remote add origin https://github.com/TVUJ-UCET/befany-web.git
     git push -u origin main
     ```

4. **Při každé změně:**
   ```bash
   git add .
   git commit -m "Změnil jsem ordinační hodiny"
   git push
   ```

5. **Vrácení zpět:**
   ```bash
   git log              # Zobraz historii
   git checkout HASH    # Vrať se k verzi
   ```

**Alternativa (bez příkazové řádky):**
- **GitHub Desktop:** https://desktop.github.com
- Drag & drop interface pro Git

---

## 🎓 UŽITEČNÉ NÁSTROJE (ZDARMA)

### Pro editaci kódu:
- **VS Code:** https://code.visualstudio.com
- **Sublime Text:** https://www.sublimetext.com

### Pro FTP:
- **FileZilla:** https://filezilla-project.org
- **Cyberduck:** https://cyberduck.io (Mac)

### Pro optimalizaci obrázků:
- **TinyPNG:** https://tinypng.com
- **Squoosh:** https://squoosh.app
- **ImageOptim:** https://imageoptim.com (Mac)

### Pro barvové schéma:
- **Coolors:** https://coolors.co
- **Adobe Color:** https://color.adobe.com

### Pro testování webu:
- **PageSpeed Insights:** https://pagespeed.web.dev
- **Mobile-Friendly Test:** https://search.google.com/test/mobile-friendly
- **GTmetrix:** https://gtmetrix.com

### Pro screenshoty:
- **Awesome Screenshot:** https://www.awesomescreenshot.com
- **Lightshot:** https://app.prntscr.com

---

## 📞 KONTAKT NA POMOC

### Online komunity (ZDARMA):
- **Stack Overflow:** https://stackoverflow.com (anglicky)
- **Facebook skupina "Webdesign CZ"**
- **Reddit /r/webdev**

### Placená pomoc:
- **Upwork:** https://www.upwork.com
- **Freelancer:** https://www.freelancer.com
- **Fiverr:** https://www.fiverr.com (levnější, menší projekty)

### Lokální pomoc:
- Najdi studenta informatiky (levnější)
- Najdi lokální webovou agenturu (dražší, ale komplexní)

---

## ✅ CHECKLIST PŘED KAŽDOU ÚPRAVOU

- [ ] Udělal jsem zálohu?
- [ ] Vím, co chci změnit?
- [ ] Našel jsem správný soubor?
- [ ] Otestoval jsem změnu lokálně? (otevřel HTML v prohlížeči)
- [ ] Nahral jsem na server?
- [ ] Otestoval jsem na živém webu?
- [ ] Otestoval jsem na mobilu?

---

**🎉 S touto příručkou zvládneš 90% běžných úprav sám!**

Pro složitější věci (backend, integrace, pokročilé funkce) najmi programátora.
