# WhatsApp API Backend

This project is a Node.js web application that provides a backend API for interacting with WhatsApp. It allows users to connect multiple WhatsApp accounts by scanning a QR code, send messages from connected accounts, and manage their WhatsApp connections. The application leverages the `@whiskeysockets/baileys` library for robust WhatsApp Web integration.

## Features

- **Multi-Account Support**: Connect and manage multiple WhatsApp accounts simultaneously.
- **QR Code Authentication**: Seamlessly authenticate new WhatsApp accounts by scanning a QR code.
- **Send Messages**: Programmatically send text messages from any connected WhatsApp account.
- **Connection Management**: Automatic reconnection handling to maintain active WhatsApp sessions.
- **Web Interface**: Simple web pages for login, sending messages, and displaying connection status.
- **RESTful API**: Exposes API endpoints for programmatic interaction.

## Technologies Used

- **Node.js**: JavaScript runtime environment.
- **Express.js**: Fast, unopinionated, minimalist web framework for Node.js.
- **EJS (Embedded JavaScript)**: Templating engine for generating HTML views.
- **@whiskeysockets/baileys**: A WhatsApp Web API library for Node.js.
- **qrcode-terminal**: Generates QR codes in the terminal for easy scanning.

## Setup

To set up and run this project locally, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone git@github.com:habibdev1/whatsapp-api-backend.git
    cd whatsapp-api-backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the application:**
    ```bash
    npm start
    ```
    The server will start on `http://localhost:3000`.

## API Endpoints

The application exposes the following API endpoints:

### Account Management

-   **GET `/api/connect-account?phone=<phoneNumber>`**
    -   Initiates a new WhatsApp connection for the specified phone number.
    -   Returns Server-Sent Events (SSE) for QR code, connection status, and errors.
    -   `phoneNumber`: The phone number to connect (e.g., `1234567890`).

-   **GET `/api/accounts`**
    -   Retrieves a list of all currently connected WhatsApp account phone numbers.

### Message Sending

-   **POST `/api/send-message`**
    -   Sends a WhatsApp message from a connected account.
    -   **Request Body (JSON):**
        ```json
        {
            "from": "senderPhoneNumber",
            "to": "recipientPhoneNumber",
            "message": "Your message here"
        }
        ```
    -   `from`: The connected phone number from which to send the message.
    -   `to`: The recipient's phone number.
    -   `message`: The text content of the message.

## Usage

After starting the application:

1.  **Access the web interface**: Open your browser and go to `http://localhost:3000`.
2.  **Login**: Navigate to `http://localhost:3000/login` to initiate a new WhatsApp connection by providing a phone number. You will receive a QR code to scan with your WhatsApp mobile app.
3.  **Send Message**: Go to `http://localhost:3000/send-message` to send messages from a connected account using the web form.
4.  **API Interaction**: You can also interact with the API endpoints directly using tools like Postman, curl, or your own client-side application.

## License

This project is licensed under the ISC License. See the `LICENSE` file for more details.
