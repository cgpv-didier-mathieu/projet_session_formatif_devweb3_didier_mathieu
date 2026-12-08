# Hockey Manager

## Procédure d'installation

### 1. Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- Node.js
- npm
- MariaDB

### 2. Télécharger le projet

Clonez le dépôt GitHub :

```bash
git clone https://github.com/cgpv-didier-mathieu/projet_session_formatif_devweb3_didier_mathieu.git
```

Accédez au dossier du projet :

```bash
cd projet_session_formatif_devweb3_didier_mathieu
```

### 3. Installer les dépendances

Installez les dépendances du projet :

```bash
npm install
```

### 4. Configurer la base de données

Créez une base de données MariaDB.

À la racine du projet, copiez le fichier `.env.example` et renommez la copie en `.env`.

Modifiez ensuite les informations de connexion dans le fichier `.env` pour qu'elles correspondent à votre propre base de données.

### 5. Préparer la base de données

Générez le client Prisma :

````bash
npx prisma migrate reset
```

```bash
npx prisma generate
````

Lancer le seed avec :

```bash
npx prisma db seed
```

### 6. Démarrer l'application

Démarrez le serveur de développement :

```bash
npm run dev
```

Ouvrez ensuite votre navigateur à l'adresse suivante :

http://localhost:3000
