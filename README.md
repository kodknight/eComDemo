# 📘 Ecom Demo Open Source

This is an open source ecom web application demo based on an online content mockup you are free to clone it and update it in your responsability because it lucks some security features like Email Verification & recovery, 2FA/MFA, Password restrictions, Captcha & attempts restrictions, Session/device fingerprint...

📌 Table of Contents

## About
This repository includes Frontend coded with react.js and Backend using Node.js & Express.js in addition to Docker compose file which allows you to run the website in docker containerization envirenment.

## Features
    ✅  Sign up
    ✅  Sign in
    ✅  Home
    ✅  Cart
    ✅  Dashboard admin panel
    ✅  Products admin panel
    ✅  Categories admin panel
    ✅  Users admin panel

## Installation
```

# Clone the Project repository
git clone https://github.com/kodknight/eComDemo.git

# Navigate into the directory
cd eComDemo

# Navigate into the directory
cd webapp

# Install dependencies
npm install

# Navigate into the directory
cd server

# Install dependencies
npm install

```
## Usage

```
# Navigate into the website base directory
cd .. #from server or webapp 

# OR
cd /path/to/ecom-demo #from anywere

# Run & Build Docker images in the first
docker compose up --build  # -d is optional

# Run the website in docker
docker compose up -d # -d is optional

```

## Configuration

please follow the instructions in README.md located in Frontend and Backend repositories

note you can update reverse proxy config by opening nginx.config file in the project base directory 

## Screenshots

## Contributing

## License

## Contact
Kodknight.fs@gmail.com
