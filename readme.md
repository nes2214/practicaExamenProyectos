## Arrencada.

Aquest projecte ja ve amb tots els paquets de JS instal·lats a `node_modules` (que no son molts en aquest cas).

Arrenca'l amb:

```sh
npm start
```

Si tot ha anat bé t'ha de sortir:

```
🧬 Bioinformatics API running on http://localhost:3000
``` 

Un cop aixecat el servidor obre el client des de la pàgina `index.html` i la extensió de VSCode `Live Preview` (obrirà el port 3001 per defecte si ja tens la API al 3000)

Les dades de la API es troben a `projects.js` i es resetegen cada cop que es reinicia el servidor.

Si vols provar la API sense usar client web tens uns scripts per provar-la a `test_api.md`

---

### Instal·lar npm 

Necessites `node.js`; una versió relativament recent (18 com a mínim) per a què funcioni.

Instal·la el que li vagi millor al teu SO:

```sh
https://nodejs.org/en/download
```

### nvm i npm a Linux (recomanat)

A Windows han complicat molt la instal·lació de npm si no tens permisos, així que si tens `wsl` a la teva màquina millor segueix aquests passos:

```powershell
wsl --install -d Ubuntu
```

```sh
# Instal·lar NVM
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.6/install.sh | bash
source ~/.bashrc

# Instal·lar Node amb NVM
nvm install --lts
nvm use --lts

# Comprovar Node i npm
node -v
npm -v

# Instal·lar Bun
sudo apt install unzip
curl -fsSL https://bun.sh/install | bash
source ~/.bashrc

# Comprovar Bun
bun -v
```

Ara ja sí:

```sh
npm install
npm start
```

---

## TODO.

D'aquí 2 setmanes esborrarem `node_modules` (pots fer npm install per baixar totes els dependències que hi ha al `package.json`)

---


