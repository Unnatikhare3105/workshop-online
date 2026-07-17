# Web Basics Before MERN Stack — Workshop Notes

Before MERN stack shuru karein, students ko ye core concepts clear hone chahiye. Bina in basics ke, Express routes ya API calls samajhna mushkil ho jata hai.

---

## 1. Internet, Client & Server

**English:** The Internet is a global network connecting computers. A **client** (browser, app) requests data; a **server** (a computer running a program) responds with data.

**Hinglish:** Internet ek bada network hai jisme computers aapas mein connected hain. **Client** matlab jo request bhejta hai (jaise browser), aur **server** matlab jo us request ka jawab deta hai (data ya webpage bhejta hai).

```
Client (Browser) ---> Request ---> Server
Client (Browser) <--- Response <--- Server
```

---

## 2. URL, URI, URN — Difference

Ye teeno terms confuse karte hain, isliye clearly samjho:

| Term | Full Form | Kya karta hai |
|------|-----------|----------------|
| **URI** | Uniform Resource Identifier | Kisi bhi resource ko **identify** karta hai (chahe location ho ya naam) |
| **URL** | Uniform Resource Locator | Resource ka **exact location/address** batata hai (kaha milega) |
| **URN** | Uniform Resource Name | Resource ka **naam** batata hai, location nahi |

**Simple example:**
- URI = "ek kitab" (identifier — general concept)
- URL = `https://example.com/books/harry-potter.pdf` (exact address, yahan milegi)
- URN = `isbn:978-0-4392-9506-8` (sirf naam/ID, location nahi)

**Yaad rakhne ka trick:** Har URL ek URI hota hai, lekin har URI URL nahi hota. URL = URI jisme location bhi ho.

---

## 3. HTTP & HTTPS

**English:** HTTP (HyperText Transfer Protocol) is the rule-set (protocol) that defines how browsers and servers talk to each other. HTTPS is the secure version (encrypted using SSL/TLS).

**Hinglish:** HTTP ek "protocol" hai — yani rules ka set jo batata hai ki client aur server kaise baat karenge. HTTPS usi ka secure version hai, jisme data encrypt hota hai (isliye padhne mein 'S' for Secure aata hai).

```
http://example.com   -> unsecure
https://example.com  -> secure (encrypted)
```

---

## 4. Anatomy of a URL

```
https://www.example.com:443/products/shoes?color=red&size=9#reviews
  |          |          |    |            |                |
protocol   domain      port  path        query params    fragment/hash
```

- **Protocol:** http/https
- **Domain:** website ka naam
- **Port:** kaunsa "door" (default: 80 for HTTP, 443 for HTTPS)
- **Path:** server par kaunsi file/route
- **Query params:** extra data (`?key=value`)
- **Fragment:** page ke andar ek specific section

---

## 5. DNS (Domain Name System)

**English:** DNS translates human-readable domain names (like google.com) into IP addresses that computers understand.

**Hinglish:** Computers sirf numbers (IP address) samajhte hain, naam nahi. DNS ek "phonebook" jaisa system hai jo `google.com` ko uske actual IP address (jaise `142.250.190.14`) mein convert karta hai.

---

## 6. HTTP Methods (Request Types)

Ye MERN mein Express routes banate waqt bahut kaam aayenge:

| Method | Kaam |
|--------|------|
| **GET** | Data mangna (read) |
| **POST** | Naya data bhejna (create) |
| **PUT** | Poora data update karna |
| **PATCH** | Sirf kuch part update karna |
| **DELETE** | Data delete karna |

Ye hi **CRUD** operations banate hain: Create, Read, Update, Delete.

---

## 7. HTTP Status Codes

**English:** Server response ke saath ek status code bhejta hai jo batata hai ki request kaisi gayi.

| Range | Meaning | Example |
|-------|---------|---------|
| 1xx | Informational | 100 Continue |
| 2xx | Success | 200 OK, 201 Created |
| 3xx | Redirection | 301 Moved Permanently |
| 4xx | Client Error | 404 Not Found, 401 Unauthorized |
| 5xx | Server Error | 500 Internal Server Error |

**Yaad rakhne ka trick:** 2 = accha, 4 = tumne (client) galti ki, 5 = server ne galti ki.

---

## 8. Request & Response Cycle

```
1. Browser types URL
2. DNS resolves domain -> IP address
3. Browser sends HTTP Request to server (with method, headers, body)
4. Server processes request (maybe queries database)
5. Server sends HTTP Response (status code + data)
6. Browser renders the response
```

---

## 9. Headers & Body

**English:** Headers carry metadata (extra info) about the request/response — like content type, authorization token. The body carries the actual data being sent.

**Hinglish:** Headers matlab "extra information" jo request/response ke saath jaati hai (jaise kis format mein data hai, ya login token). Body matlab actual data jo bhejna hai (jaise form ka data, JSON object).

Example header: `Content-Type: application/json`

---

## 10. API (Application Programming Interface)

**English:** An API is a set of rules that lets two applications communicate — for example, your React frontend talking to your Express backend.

**Hinglish:** API ek "bridge" hai jo do software ko aapas mein baat karne deta hai. MERN mein, React (frontend) Express (backend) se API ke through data mangta hai.

**REST API:** Ek popular style/convention of designing APIs using HTTP methods and URLs logically (e.g., `GET /users`, `POST /users`).

---

## 11. JSON (JavaScript Object Notation)

**English:** JSON is a lightweight data format used to exchange data between client and server. It looks like a JavaScript object.

**Hinglish:** JSON ek data format hai jisme client aur server data exchange karte hain. Ye JavaScript object jaisa dikhta hai — isliye MERN mein bahut use hota hai.

```json
{
  "name": "Unnati",
  "role": "Full Stack Developer",
  "skills": ["React", "Node", "Express", "MongoDB"]
}
```

---

## 12. Ports

**English:** A port is like a specific "channel" on a server through which a service communicates. Common ones: 80 (HTTP), 443 (HTTPS), 3000 (React dev server), 5000/8080 (Node/Express dev server), 27017 (MongoDB).

**Hinglish:** Port ek "channel number" hai jisse specific service baat karti hai. Isi wajah se aap `localhost:3000` (React) aur `localhost:5000` (Express) ek saath alag-alag chala pate ho.

---

## 13. Frontend vs Backend vs Database (Quick MERN Connect)

| Layer | MERN Component | Kaam |
|-------|-----------------|------|
| Database | **M**ongoDB | Data store karta hai |
| Backend | **E**xpress + **N**ode.js | Server logic, API banata hai |
| Frontend | **R**eact | User interface, jo user dekhta hai |

```
User <-> React (Frontend) <-- HTTP/API --> Express+Node (Backend) <-- Query --> MongoDB (Database)
```

---

### Quick Recap Cheat-Sheet

- **URI** = identify | **URL** = location | **URN** = name
- **HTTP** = rules of communication | **HTTPS** = secure version
- **DNS** = naam ko IP mein convert karta hai
- **GET/POST/PUT/PATCH/DELETE** = CRUD operations
- **2xx/4xx/5xx** = success/client error/server error
- **JSON** = data ka format jisme sab kuch exchange hota hai
- **API** = do apps ke beech pul (bridge)