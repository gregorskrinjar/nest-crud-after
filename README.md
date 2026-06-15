# nest-crud-after

NestJS CRUD API created for a master thesis comparison after applying design patterns.

This version keeps the same simple in-memory behavior as the BEFORE project, but reorganizes the implementation so the responsibilities are separated into clear layers.

## Resources

The API contains CRUD endpoints for:

- customers
- vehicles
- notes

Relationships are represented with plain numeric ids:

- a vehicle has `customerId`
- a note has `customerId`
- a note optionally has `vehicleId`

No database or ORM is used. Data is stored in in-memory arrays so this project remains comparable with the BEFORE version.

## Design Patterns

This version introduces:

- Repository Pattern
- Service Layer Pattern
- Dependency Injection Pattern
- Factory Method Pattern
- Facade Pattern
- Mapper Pattern
- DTO Pattern
- Interceptor Pattern

### Pattern Roles

- Repository separates data access logic from services.
- Service Layer separates business logic from controllers and repositories.
- Dependency Injection reduces tight coupling between controllers, services, repositories, factories, mappers, and facades.
- Factory Method standardizes object creation and generated ids.
- Facade combines multiple services into one simplified interface.
- Mapper separates internal entity structure from API responses.
- DTO validates and structures incoming data.
- Interceptor standardizes successful API responses.

## Response Format

All successful responses are wrapped by a global interceptor:

```json
{
  "success": true,
  "data": {}
}
```

## Installation

```bash
npm install
```

## Running the App

```bash
npm run start:dev
```

The app runs on:

```text
http://localhost:3000
```

## Endpoints

### Customers

```text
GET    /customers
GET    /customers/search?query=
GET    /customers/sort/by-date
GET    /customers/filter/by-month?month=&year=
GET    /customers/:id
GET    /customers/:id/details
GET    /customers/:id/notes
POST   /customers
PUT    /customers/:id
DELETE /customers/:id
```

Additional customer endpoints:

- `GET /customers/search?query=novak` searches by id, first name, last name, or email.
- `GET /customers/sort/by-date` returns customers sorted by `createdAt`, newest first.
- `GET /customers/filter/by-month?month=4&year=2026` returns customers created in the selected month and year.
- `GET /customers/:id/details` returns one customer with related vehicles and notes.
- `GET /customers/:id/notes` returns notes for one customer.
- `GET /customers-with-details` returns all customers with related vehicles and notes.

Example JSON for `POST /customers`:

```json
{
  "firstName": "Janez",
  "lastName": "Novak",
  "email": "janez.novak@example.com",
  "createdAt": "2026-04-20T10:00:00.000Z"
}
```

Example JSON for `PUT /customers/:id`:

```json
{
  "lastName": "Novak Updated",
  "email": "janez.updated@example.com"
}
```

### Vehicles

```text
GET    /vehicles
GET    /vehicles/search?query=
GET    /vehicles/:id
POST   /vehicles
PUT    /vehicles/:id
DELETE /vehicles/:id
```

Additional vehicle endpoint:

- `GET /vehicles/search?query=golf` searches by id, customer id, brand, model, VIN, registration number, type, or year.

Example JSON for `POST /vehicles`:

```json
{
  "customerId": 1,
  "brand": "Volkswagen",
  "model": "Golf 101",
  "vin": "VIN00000000000101",
  "registrationNumber": "MB-101",
  "vehicleType": "Hatchback",
  "year": 2021,
  "createdAt": "2026-04-20T10:15:00.000Z"
}
```

Example JSON for `PUT /vehicles/:id`:

```json
{
  "model": "Passat 101",
  "vehicleType": "Sedan",
  "year": 2022
}
```

### Notes

```text
GET    /notes
GET    /notes/:id
POST   /notes
PUT    /notes/:id
DELETE /notes/:id
```

Example JSON for `POST /notes`:

```json
{
  "customerId": 1,
  "vehicleId": 1,
  "content": "Customer reported unusual engine noise.",
  "createdAt": "2026-04-20T11:00:00.000Z",
  "updatedAt": "2026-04-20T11:00:00.000Z"
}
```

Example JSON for `PUT /notes/:id`:

```json
{
  "content": "Updated note text.",
  "updatedAt": "2026-04-22T09:30:00.000Z"
}
```

## Postman

Use `postman-requests.json` as an example Postman collection with requests for all CRUD and extended functional endpoints.
