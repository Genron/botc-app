## Auf GitHub Pages veröffentlichen

1. Lege für dieses Repository einen Fine-grained Personal Access Token mit **Contents → Read and write** an. Speichere ihn unter **Settings → Secrets and variables → Actions** als Repository-Secret `PAGES_DEPLOY_TOKEN`. Pushes mit dem integrierten `GITHUB_TOKEN` [lösen keinen Pages-Build aus](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
2. Sobald der Workflow auf `main` liegt, wähle **Actions → GitHub Pages → Run workflow** und den Branch `main`. Nach erfolgreichen Tests und Build legt der Workflow `gh-pages` an oder aktualisiert ihn. Der Branch enthält ausschließlich den Inhalt von `build/` und `.nojekyll`. Manuelle Änderungen dort gehen beim nächsten Lauf verloren.
3. Wähle nach dem ersten Lauf unter **Settings → Pages → Build and deployment** die Quelle **Deploy from a branch**, den Branch `gh-pages` und den Ordner **/ (root)**. Speichere die Auswahl.

Die App ist dann unter [genron.github.io/blood-on-the-clocktower/](https://genron.github.io/blood-on-the-clocktower/) erreichbar. Für weitere Veröffentlichungen genügt Schritt 2.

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
