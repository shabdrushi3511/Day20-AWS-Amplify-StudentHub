# StudentHub – Student Management Dashboard

A beginner-friendly static web application built for Day 20 of the AWS learning challenge.

## Features
- Responsive student dashboard
- Student summary statistics
- Search by student name, email, or course
- Add and delete student records
- Sample student data

## Technology
- HTML
- CSS
- Vanilla JavaScript

## Run locally
Open `index.html` in a web browser. No build step or package installation is required.

## Deploy with AWS Amplify
1. Open AWS Amplify in the AWS Console.
2. Choose **Create app** and the ZIP upload option.
3. Upload the ZIP archive containing `index.html`, `style.css`, and `script.js`.
4. Complete the hosting setup and deploy.
5. Open the generated Amplify URL to verify the site.

## Important project limitation
This is a frontend demonstration. Student records are held in browser memory and reset when the page is refreshed. It does not connect to a real database or authentication service. Do not enter real or sensitive student information.

## Learning outcomes
- Understand static website hosting
- Package a web project as a ZIP archive
- Deploy a website using AWS Amplify
- Verify a deployment using its public URL
## Live Demo

🚀 Application: https://day20-studenthub-amplify.amplify.app

## AWS Deployment

- Service: AWS Amplify
- Deployment method: ZIP Upload
- Deployment status: Succeeded
- Hosting: AWS Managed Hosting
- Protocol: HTTPS

## Day 21 – CI Automation using GitHub Actions

### Objective
Automate project validation whenever code is pushed to GitHub.

### Tools Used
- GitHub
- GitHub Actions
- YAML
- Node.js

### CI Pipeline Activities
1. Checkout source code from GitHub.
2. Verify required project files.
3. Validate JavaScript syntax.
4. Execute the CI workflow.
5. Display successful or failed results.

### Workflow File
.github/workflows/ci.yml

### Result
Successfully executed the GitHub Actions CI pipeline.
Two workflow runs completed successfully.

### Learning
Learned how Continuous Integration automatically checks code whenever changes are pushed to the main branch.
