# Blood on the Clocktower – Script-Editor

[Script-Editor online öffnen](https://genron.github.io/botc-app/)

## How-to für GitHub Pages mit einem Personal Access Token

Der [Workflow](.github/workflows/pages.yml) baut die App aus `main` und schreibt die fertigen Dateien nach `gh-pages`. GitHub Pages veröffentlicht diesen Branch. Der Push braucht einen eigenen Token, weil Änderungen, die ein Workflow mit dem integrierten `GITHUB_TOKEN` pusht, keinen branchbasierten Pages-Build auslösen. [GitHub-Dokumentation zur Veröffentlichungsquelle](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

### 1. Personal Access Token erstellen

1. Öffne in deinen persönlichen GitHub-Einstellungen **Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**. [Direkt zur Token-Erstellung](https://github.com/settings/personal-access-tokens/new)
2. Gib dem Token einen Namen wie `botc-app-pages` und wähle ein Ablaufdatum.
3. Wähle unter **Resource owner** den Repository-Eigentümer `Genron`. Wähle unter **Repository access** die Option **Only select repositories** und dann `botc-app`.
4. Setze unter **Permissions → Repository permissions → Contents** den Zugriff auf **Read and write**.
5. Klicke auf **Generate token** und kopiere den angezeigten Wert. GitHub zeigt ihn nur bei der Erstellung an. [GitHub-Dokumentation zur Token-Erstellung](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)

### 2. Token als Repository-Secret speichern

1. Öffne im Repository **Settings → Secrets and variables → Actions**. [Zu den Actions-Secrets](https://github.com/Genron/botc-app/settings/secrets/actions)
2. Klicke im Tab **Secrets** auf **New repository secret**.
3. Trage als **Name** exakt `PAGES_DEPLOY_TOKEN` ein und füge den kopierten Token unter **Secret** ein.
4. Speichere mit **Add secret**. Der Token-Wert gehört ausschließlich in das Secret. [GitHub-Dokumentation zu Actions-Secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets)

### 3. Workflow auf `main` starten

1. Stelle sicher, dass [`.github/workflows/pages.yml`](.github/workflows/pages.yml) auf `main` liegt. Der Workflow ist über `workflow_dispatch` manuell startbar.
2. Öffne **Actions → GitHub Pages → Run workflow**, wähle `main` und bestätige mit **Run workflow**. [Zum Workflow auf GitHub](https://github.com/Genron/botc-app/actions/workflows/pages.yml)
3. Öffne den neuen Lauf und warte, bis der Job **publish** erfolgreich ist. Der Job installiert die Abhängigkeiten mit `npm ci`, führt die Tests aus und baut die App für den Pfad `/botc-app/`. Der Schritt **Publish build to gh-pages** liest das Secret wie folgt.

   ```yaml
   env:
     GH_TOKEN: ${{ secrets.PAGES_DEPLOY_TOKEN }}
   ```

   Der Schritt legt `gh-pages` beim ersten Lauf an. Bei späteren Läufen aktualisiert er den Branch, wenn sich der Inhalt des Builds geändert hat. Der Branch enthält den Inhalt von `build/` und die Datei `.nojekyll`. Manuelle Änderungen darin werden beim nächsten Lauf durch den Build ersetzt.

### 4. GitHub Pages aktivieren und prüfen

1. Öffne nach dem ersten erfolgreichen Lauf **Settings → Pages → Build and deployment**. [Zu den Pages-Einstellungen](https://github.com/Genron/botc-app/settings/pages)
2. Wähle unter **Source** die Option **Deploy from a branch**, dann `gh-pages` und **/ (root)**.
3. Klicke auf **Save**. Sobald GitHub Pages die Veröffentlichung abgeschlossen hat, öffne [genron.github.io/botc-app/](https://genron.github.io/botc-app/).

Für weitere Veröffentlichungen starte den Workflow erneut auf `main`. Wenn der Token abläuft, erstelle einen neuen und aktualisiere das bestehende Secret `PAGES_DEPLOY_TOKEN`.

### Häufige Fehler

| Meldung oder Symptom | Was du prüfen kannst |
| --- | --- |
| `GH_TOKEN: Set the PAGES_DEPLOY_TOKEN repository secret` | Der Workflow hat einen leeren Wert erhalten. Prüfe den exakten Namen und ob der Token als **Repository secret** unter **Actions** gespeichert ist. |
| `Authentication failed` oder `403` beim Push | Prüfe das Ablaufdatum des Tokens, den Zugriff auf `Genron/botc-app` und die Berechtigung **Contents → Read and write**. |
| `gh-pages` steht in den Pages-Einstellungen noch nicht zur Auswahl | Prüfe, ob **Publish build to gh-pages** beim ersten Lauf erfolgreich war. Lade anschließend die Pages-Einstellungen neu. |
| Ein Lauf bricht bei `npm ci`, den Tests oder dem Build ab | Öffne den fehlgeschlagenen Schritt im Actions-Protokoll. Nach einem Fix auf `main` starte einen neuen Lauf, damit GitHub den aktualisierten Commit verwendet. |

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
