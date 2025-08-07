# Request Header Parser API

This is a Request Header Parser API built with [bnjsx](https://github.com/bnjsx) for the FreeCodeCamp backend certification project.

## About

This API returns information about the client's device and browser by parsing HTTP request headers. It returns:

- IP address
- Preferred language
- Software (user-agent)

## How to Use

### API Endpoint

- `/api/whoami`

Returns a JSON object with the following properties:

- `ipaddress`: the client's IP address
- `language`: the value of the `Accept-Language` header
- `software`: the value of the `User-Agent` header

### Example Response

```json
{
  "ipaddress": "192.0.2.1",
  "language": "en-US,en;q=0.9",
  "software": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
}
```

## Running Locally

1. Clone the repository:

```bash
git clone https://github.com/essefri/headerparser.git
```

2. Navigate to the project folder:

```bash
cd headerparser
```

3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
npm start
```

5. Open your browser and visit:

```
http://localhost:3030/api/whoami
```

## Technologies Used

- bnjsx

## License

This project is open source and free to use.
