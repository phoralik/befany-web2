# 📋 DALŠÍ KROKY - Prioritizovaný plán

Tento dokument obsahuje konkrétní kroky, které musíš udělat **PO ŘADĚ** pro spuštění webu.

---

## 🚨 PRIORITA 1 - MINIMÁLNÍ FUNKČNÍ WEB (do 1 týdne)

### 1. Připravit obsah

#### ✅ KONTROLA KONTAKTŮ
- [ ] Zkontroluj telefon: `+420 573 346 220` (je správně?)
- [ ] Zkontroluj email: `ordinace@befany.cz` (existuje? funguje?)
- [ ] Zkontroluj adresu: `Komenského 10, 763 21 Slavičín, 4. patro`
- [ ] Doplň IČO v `kontakt.html` (najdi "Bude doplněno")

**Jak:**
1. Otevři každý HTML soubor v textovém editoru
2. Najdi sekci `<footer>` (na konci)
3. Uprav telefon/email pokud je potřeba
4. Ulož

---

#### 📸 FOTKY TÝMU (DŮLEŽITÉ!)

Web má placeholdery pro fotky. Potřebuješ:
- Fotku MUDr. František Berčík
- Fotku MDDr. Magda
- Fotku nové paní doktorky

**Specifikace:**
- Formát: JPG
- Velikost: 500x500 px (čtverec)
- Optimalizované (max 200 KB na fotku)
- Profesionální vzhled (ne selfie z mobilu)

**Kde umístit:**
```
images/team/frantisek-bercik.jpg
images/team/magda.jpg
images/team/nova-doktorka.jpg
```

**Tip:** Pokud nemáš profesionální fotky:
1. Najdi fotografa (nebo kamaráda s dobrým foťákem)
2. Focení trvá 30 minut
3. Neutrální pozadí (bílá zeď, ordinace)
4. Dobrý denní světlo nebo softbox

**Prozatímní řešení:** Web funguje i bez fotek (zobrazí se iniciály v barvě)

---

#### 🎨 LOGO (VOLITELNÉ, ale doporučené)

Pokud máš logo:
- Ulož jako `images/logo.svg` (nebo `.png`)
- V každém HTML souboru najdi: `<div class="logo">BEFANY</div>`
- Nahraď za: `<img src="images/logo.svg" alt="Befany" style="height: 40px;">`

Pokud nemáš logo:
- Současné textové "BEFANY" funguje dobře
- Logo můžeš doplnit později

---

### 2. Vybrat hosting a doménu

#### VARIANTA A: Máš už hosting a `befany.cz`?
- [ ] Zjisti přístupové údaje (FTP, cPanel)
- [ ] Přejdi na KROK 3 (nahrání webu)

#### VARIANTA B: Nemáš hosting?

**DOPORUČENÍ: Netlify (ZDARMA, nejjednodušší, moderní)**

**Proč Netlify:**
- ✅ Zdarma
- ✅ Automatické HTTPS
- ✅ Rychlé CDN (web bude letět)
- ✅ Admin panel bude fungovat (s Netlify CMS)
- ✅ Žádná konfigurace
- ✅ Připojení domény befany.cz zdarma

**Jak nastavit Netlify (15 minut):**

1. **Registrace:**
   - Jdi na https://netlify.com
   - Registruj se (email nebo GitHub)

2. **Nahrát web:**
   - Klikni "Add new site" → "Deploy manually"
   - Přetáhni celou složku `befany-web/` do okna
   - Hotovo! Web je online na `https://random-name.netlify.app`

3. **Připojit doménu befany.cz:**
   - V Netlify klikni "Domain settings"
   - "Add custom domain" → zadej `befany.cz`
   - Nastav DNS (Netlify ti řekne jak)
   - Za 24 hodin bude fungovat `https://befany.cz`

**ALTERNATIVA: Český hosting (Wedos, Webglobe)**

Pokud preferuješ český hosting:
- **Wedos:** od 39 Kč/měsíc (https://www.wedos.cz)
- **Webglobe:** od 49 Kč/měsíc (https://www.webglobe.cz)

**Objednání:**
1. Objednej "Webhosting" (základní balíček stačí)
2. Objednej doménu `befany.cz` (pokud je volná)
3. Dostaneš přístupové údaje (FTP, cPanel)

---

### 3. Nahrát web na hosting

#### VARIANTA A: Netlify (drag & drop)
Viz výše - přetáhneš složku, hotovo.

#### VARIANTA B: FTP (Wedos, Webglobe, atd.)

**Co potřebuješ:**
- FTP klient (např. **FileZilla** - zdarma: https://filezilla-project.org)
- Přístupové údaje z emailu od hostingu:
  - FTP server: `ftp.befany.cz`
  - Uživatel: `befany`
  - Heslo: `xxxxx`

**Postup:**
1. Otevři FileZilla
2. Zadej přístupové údaje → "Rychlé připojení"
3. Vlevo: tvůj počítač, Vpravo: server
4. Najdi složku `befany-web/`
5. Vyber VŠECHNY soubory a složky
6. Přetáhni vpravo do složky `/public_html/` (nebo `/www/`)
7. Počkej, než se vše nahraje (3-5 minut)
8. Otevři `https://befany.cz` → měl bys vidět web!

---

### 4. Zkontrolovat, že web funguje

- [ ] Otevři `https://befany.cz` (nebo tvoje URL)
- [ ] Proklikej všechny stránky (Domů, O nás, Protézy, První pomoc, Kontakt)
- [ ] Zkontroluj, že všechny odkazy fungují
- [ ] Otevři na mobilu (mělo by vypadat dobře)
- [ ] Zkontroluj, že formulář na Kontaktu funguje
- [ ] Zkontroluj FAQ (kliknutím se rozbalují)

**Pokud něco nefunguje:**
- Otevři Developer Tools (F12)
- Podívej se do Console na chyby
- Obvykle problém: cesty k souborům (relativní vs absolutní)

---

## ⚙️ PRIORITA 2 - ADMIN PANEL (do 2 týdnů)

**PROBLÉM:** Admin panel zatím NEUMÍ automaticky ukládat změny!

**ŘEŠENÍ (vyberte jedno):**

### MOŽNOST A: PHP Backend (pro běžný hosting)

**Kdy použít:** Máš-li klasický hosting (Wedos, Webglobe, atd.)

**Co potřebuješ:**
- Hosting s podporou PHP (většina má)

**Postup:**
1. Vytvoř soubor `admin/save.php` (kód je v README.md)
2. Nahraj na server
3. Uprav `admin/admin.js` (použij fetch místo localStorage)
4. Změň heslo v `save.php`!

**Pomoc:** Pokud nevíš jak na PHP, najmi programátora (2-3 hodiny práce, cca 2000-3000 Kč)

---

### MOŽNOST B: Netlify CMS (DOPORUČENO - nejjednodušší)

**Kdy použít:** Pokud máš web na Netlify

**Proč:**
- ✅ Žádné programování
- ✅ Skvělé GUI
- ✅ Funguje perfektně z mobilu
- ✅ Autentizace přes GitHub
- ✅ Zdarma

**Postup (30 minut):**

1. **Připoj GitHub:**
   - Nahraj web na GitHub (viz návod níže)
   - V Netlify nastav "Continuous Deployment"

2. **Přidej Netlify CMS:**
   - Vytvoř soubor `admin/config.yml`:
     ```yaml
     backend:
       name: git-gateway
       branch: main

     media_folder: "images"
     public_folder: "/images"

     collections:
       - name: "aktuality"
         label: "Aktuality"
         files:
           - label: "Info Bar"
             name: "infobar"
             file: "data/aktuality.json"
             fields:
               - {label: "Aktivní", name: "active", widget: "boolean"}
               - {label: "Typ", name: "type", widget: "select", options: ["info", "alert", "warning", "success"]}
               - {label: "Zpráva", name: "message", widget: "string"}
     ```

3. **Povolí autentizaci:**
   - V Netlify: "Identity" → "Enable Identity"
   - "Services" → "Enable Git Gateway"

4. **Vytvoř účet:**
   - Jdi na `https://befany.cz/admin/`
   - Registruj se
   - Hotovo! Můžeš editovat aktuality z mobilu

**Návod:** https://www.netlifycms.org/docs/add-to-your-site/

---

### MOŽNOST C: Firebase (moderní cloud řešení)

**Kdy použít:** Chceš-li moderní, škálovatelné řešení

**Proč:**
- ✅ Real-time databáze
- ✅ Autentizace built-in
- ✅ Zdarma tier (hodně velkorysý)

**Postup:**
- Registruj Firebase projekt
- Nastav Firestore databázi
- Uprav `admin/admin.js` aby používal Firebase SDK
- Implementuj autentizaci

**Pomoc:** Potřebuješ programátora znalého Firebase (5-8 hodin práce)

---

## 📈 PRIORITA 3 - SEO A MARKETING (do 1 měsíce)

### 1. Google My Business

**Proč:** Zobrazení na Google Maps + lokální SEO

**Postup:**
1. Jdi na https://business.google.com
2. "Přidat firmu"
3. Vyplň:
   - Název: Zubní ordinace Befany
   - Adresa: Komenského 10, Slavičín
   - Kategorie: Zubní ordinace
   - Telefon, web, ordinační hodiny
4. Ověř (Google pošle poštou PIN kód)
5. Přidej fotky (ordinace, tým)
6. Získávej recenze od pacientů!

**Důležitost:** 🔥🔥🔥 Kritické pro lokální vyhledávání

---

### 2. Google Search Console

**Proč:** Sledování pozic, indexace, chyby

**Postup:**
1. Jdi na https://search.google.com/search-console
2. "Přidat web" → zadej `https://befany.cz`
3. Ověř vlastnictví (HTML tag nebo DNS)
4. Přidaj sitemap: `https://befany.cz/sitemap.xml`

**Důležitost:** 🔥🔥 Důležité pro SEO

---

### 3. Google Analytics 4

**Proč:** Sledování návštěvnosti, chování uživatelů

**Postup:**
1. Jdi na https://analytics.google.com
2. Vytvoř účet a vlastnost
3. Dostaneš kód (začíná `G-XXXXXXXXXX`)
4. Přidej do `<head>` každého HTML:
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'G-XXXXXXXXXX');
   </script>
   ```

**Důležitost:** 🔥🔥 Důležité pro sledování efektivity

---

### 4. Lokální citace

**Proč:** Lokální SEO, více odkazů = lepší pozice

**Kde se zapsat (ZDARMA):**
- [ ] Firmy.cz
- [ ] Mapy.cz
- [ ] Seznam.cz (Firmy)
- [ ] CZSO (Český statistický úřad - nezapomínat na aktualizaci!)
- [ ] Yelp
- [ ] Facebook stránka

**Postup:**
1. Registruj firmu na každém portálu
2. Vyplň **stejné** údaje (název, adresa, telefon - NAP consistency!)
3. Přidej odkaz na web
4. Přidej fotky

**Důležitost:** 🔥🔥 Důležité pro lokální SEO

---

### 5. Získávání recenzí

**Proč:** Sociální důkaz, důvěra, lepší pozice

**Kde:**
- Google My Business (nejdůležitější!)
- Facebook
- Firmy.cz

**Jak:**
1. Po úspěšném ošetření požádej pacienta o recenzi
2. Pošli mu link (např. Google review link)
3. Odpovídej na recenze (i negativní!)

**Tip:** Vytvoř QR kód na Google recenzi a dej ho do ordinace

**Důležitost:** 🔥🔥🔥 Kritické pro důvěru

---

## 🚀 PRIORITA 4 - ROZŠÍŘENÍ (do 3 měsíců)

### 1. Online objednávání

**MOŽNOSTI:**

**A. Calendly (nejjednodušší, ZDARMA):**
- https://calendly.com
- Vytvoř účet
- Nastav dostupné termíny
- Přidej tlačítko na web

**B. Acuity Scheduling (profesionální):**
- Integrace s kalendářem
- SMS připomínky
- Platba online
- Od $15/měsíc

**C. Vlastní řešení:**
- Integrace s vaším systémem
- Potřeba programátora

---

### 2. Chat / Messenger

**MOŽNOSTI:**

**A. Facebook Messenger (ZDARMA):**
```html
<!-- Přidej do každého HTML před </body> -->
<script>
  var chatbox = document.getElementById('fb-customer-chat');
  chatbox.setAttribute("page_id", "TVOJE_FB_PAGE_ID");
</script>
```

**B. WhatsApp Business:**
- Tlačítko "Napište nám na WhatsApp"
```html
<a href="https://wa.me/420573346220?text=Dobrý den, mám dotaz..."
   class="btn btn-primary">
   💬 WhatsApp
</a>
```

**C. Tawk.to (živý chat, ZDARMA):**
- https://www.tawk.to
- Registrace
- Přidej kód na web

---

### 3. Blog / Edukační obsah

**Proč:** SEO, edukace pacientů, pozice experta

**Témata:**
- Jak pečovat o celkovou náhradu
- Kdy je čas na novou protézu?
- Proč bolí zub i po ošetření kořenového kanálku?
- 5 mýtů o zubních protézách

**Jak vytvořit:**
1. Vytvoř složku `blog/`
2. Zkopíruj strukturu z ostatních stránek
3. Přidej články
4. Přidej do navigace

**Frekvence:** 1 článek měsíčně stačí

---

### 4. Galerie "Před/Po"

**Proč:** Sociální důkaz, přesvědčivost

**Jak:**
1. Fotky s SOUHLASEM pacienta!
2. Anonymizuj (ne obličej)
3. Vytvoř sekci na `protetika.html`

**GDPR:** Musíš mít písemný souhlas!

---

## 📊 MĚŘENÍ ÚSPĚCHU

Po 3 měsících zkontroluj:

**Analytics:**
- [ ] Kolik lidí navštívilo web?
- [ ] Jaké stránky jsou nejpopulárnější?
- [ ] Odkud návštěvníci přicházejí? (Google, Facebook, direct?)
- [ ] Kolik lidí kliklo na "Napsat email" nebo "Zavolat"?

**Conversions (konverze):**
- [ ] Kolik lidí poslalo email?
- [ ] Kolik lidí zavolalo?
- [ ] Kolik nových pacientů zmínilo web?

**SEO:**
- [ ] Pozice na Google pro "zubař Slavičín"
- [ ] Pozice pro "protézy Slavičín"
- [ ] Počet recenzí na Google My Business

**Cíle (3 měsíce):**
- 300+ návštěvníků/měsíc
- 10+ nových pacientů díky webu
- Top 3 pozice pro "zubař Slavičín"
- 10+ Google recenzí

---

## ❓ POTŘEBUJEŠ POMOC?

### Co zvládneš sám:
- ✅ Nahrát web na hosting
- ✅ Upravit texty a kontakty
- ✅ Přidat fotky
- ✅ Registrovat Google My Business
- ✅ Používat admin panel (až bude hotový)

### Co potřebuješ programátora:
- ⚙️ Backend pro admin panel (PHP/Node.js)
- ⚙️ Online objednávání (vlastní řešení)
- ⚙️ Pokročilé integrace (CRM, systém pacientů)

### Kde najít pomoc:
- **Freelancer:** Upwork, Freelancer.com
- **Lokální:** Facebook skupiny (Webdesign CZ)
- **Agentury:** Dražší, ale komplexní služby

**Orientační ceny:**
- PHP backend pro admin: 2000-3000 Kč (2-3 hodiny)
- Netlify CMS nastavení: 1500-2500 Kč (1-2 hodiny)
- SEO konzultace: 2000-5000 Kč/hodina
- Online objednávání: 5000-15000 Kč (podle složitosti)

---

## ✅ QUICK CHECKLIST (Vytiskni a odškrtávej)

### Týden 1:
- [ ] Zkontrolovat kontakty (telefon, email, adresa)
- [ ] Doplnit IČO
- [ ] Objednat hosting (nebo nastavit Netlify)
- [ ] Nahrát web
- [ ] Otestovat na mobilu a desktopu

### Týden 2:
- [ ] Odfotit tým (profesionální fotky)
- [ ] Optimalizovat a nahrát fotky
- [ ] Nastavit admin panel (vybrat řešení)
- [ ] Změnit heslo do adminu

### Týden 3-4:
- [ ] Registrovat Google My Business
- [ ] Nastavit Google Search Console
- [ ] Přidat Google Analytics
- [ ] Zapsat se do lokálních adresářů

### Měsíc 2-3:
- [ ] Získat první recenze
- [ ] Zvážit online objednávání
- [ ] Přidat chat/messenger
- [ ] Napsat první blog článek

---

**🎉 Hodně štěstí s novým webem!**

Pokud budeš potřebovat pomoc, neváhej se ozvat.
