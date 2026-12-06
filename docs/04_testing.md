# Testing, Security and Quality

## Automated checks

The website will be checked using automated tools after implementation.

Planned checks:
- Build the website and check for compilation errors.
- Run available automated tests.
- Run the linter if configured.
- Check language switching and required page sections.
- Check that the website works at a mobile width of 375px.
- Check that there are no broken links or missing assets.

The exact commands will be added after the project technology is selected.

## Manual user testing

Manual testing will be performed on the deployed website.

The tester will check:
- The website opens correctly.
- Navigation links lead to the correct sections.
- Kazakh, Russian, and English versions display correctly.
- The selected language is reflected in the page content and HTML language attribute.
- The layout works on desktop and mobile.
- Text and images are readable.
- Contact links work correctly.

At least one other person will be asked to test the website.

Actual test results, date, and observed issues will be recorded after testing.

## Defects and corrections

Defects found during development and testing will be recorded.

| Defect | Correction | Verification |
|---|---|---|
| To be added after testing | To be added | To be added |

Only real defects and corrections will be documented.

## HTTPS, input validation, secrets, authentication, failure handling, backup

### HTTPS
The deployed website will use HTTPS. External assets and links will use secure URLs where available.

### Input validation
The website will not collect unnecessary user input. Contact links will be checked for correct format and destination.

### Secrets
No passwords, API keys, access tokens, or hosting credentials will be stored in the public repository.

### Authentication
Authentication is not required for this personal portfolio website. The website will not contain user accounts or login functionality.

### Failure handling
The website will provide clear navigation and meaningful content if an external link or contact service is unavailable. The main portfolio content will not depend on an external service to load.

### Backup
The source code will be stored in the public GitHub repository. Meaningful changes will be committed regularly. A final release will be marked with the `v1.0` tag.