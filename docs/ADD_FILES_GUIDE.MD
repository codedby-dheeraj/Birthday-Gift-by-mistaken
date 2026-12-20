# Add these files to your GitHub repository

This guide assumes you are using GitHub in a desktop browser and want to add the files without using Git commands.

## Step 1 — Download and open the starter kit

1. Download the ZIP file containing this kit.
2. Extract it on your computer.
3. Keep the folder structure exactly as it is. In particular, do not remove the leading dot from `.gitignore` or `.github`.

## Step 2 — Replace the README

1. Open the GitHub repository.
2. Click `README.md`.
3. Click the pencil icon (**Edit this file**).
4. Open the `README.md` from the extracted kit in a text editor.
5. Select all the text in the local file and copy it.
6. Select all the old text in GitHub and paste the new README content.
7. Scroll to **Commit changes**.
8. Use a message such as `docs: improve project README` and commit to `main`.

## Step 3 — Create the root documentation files

For each of these files, repeat the same process:

1. On the repository's **Code** tab, click **Add file → Create new file**.
2. Type the exact filename in the filename box.
3. Open that same file in the extracted starter kit.
4. Copy its entire contents and paste them into GitHub's editor.
5. Add a short commit message and commit the file.

Create these files at the repository root:

- `CHANGELOG.md`
- `CONTRIBUTING.md`
- `CREDITS.md`
- `.gitignore`

Do not replace `index.html` with anything from this kit. Your existing animation stays as it is.

## Step 4 — Create the docs folder and its files

GitHub creates folders automatically when a new file path contains `/`.

Use **Add file → Create new file**, then enter each full path exactly:

- `docs/ADD_FILES_GUIDE.md`
- `docs/CUSTOMIZATION.md`
- `docs/DEPLOYMENT.md`
- `docs/PROJECT_OVERVIEW.md`
- `docs/REPOSITORY_CHECKLIST.md`

For each path, paste the matching file's complete text from the extracted kit and commit it.

## Step 5 — Create the GitHub issue templates

Create these two files using the full paths below:

- `.github/ISSUE_TEMPLATE/bug_report.yml`
- `.github/ISSUE_TEMPLATE/feature_request.yml`

GitHub will create the `.github/ISSUE_TEMPLATE/` folders as you create the files. Make sure the extensions are `.yml`, not `.txt`.

## Step 6 — Check the repository layout

When the additions are complete, the Code tab should show these main entries alongside your original `index.html`:

```text
.github/
docs/
.gitignore
CHANGELOG.md
CONTRIBUTING.md
CREDITS.md
README.md
index.html
```

The `docs/` folder and `.github/` folder should contain the files listed in the README.

## Step 7 — Enable GitHub Pages

Follow [DEPLOYMENT.md](DEPLOYMENT.md). Choose `main` and `/(root)` if you use the branch deployment option. GitHub will display the published URL in **Settings → Pages** once it is ready.

## Step 8 — Make the repository look complete

Use [REPOSITORY_CHECKLIST.md](REPOSITORY_CHECKLIST.md) to add real screenshots, a social preview image, repository topics, and a verified demo link.

## Important notes

- Keep `index.html` unchanged while adding these documentation files.
- Do not create an empty `LICENSE` file. Choose a license first, then add its complete official text.
- When editing files in GitHub, paste the entire matching file rather than adding the filename as a line of text.
- Commit in small batches so it is easy to undo a mistake.
