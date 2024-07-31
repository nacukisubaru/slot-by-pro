export const data = {
    "count": 123,
    "next": "http://api.example.org/accounts/?page=4",
    "previous": "http://api.example.org/accounts/?page=2",
    "results": [
      {
        "id": 1,
        "tags": [
          "customer",
          "active"
        ],
        "uid": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
        "dt_created": "2024-07-30T09:53:35.470Z",
        "name": "John Doe",
        "phone": "+74951234567", // Российский формат без маски
        "email": "johndoe@example.com",
        "notes": "Important customer"
      },
      {
        "id": 2,
        "tags": [
          "lead",
          "new"
        ],
        "uid": "3fa85f64-5717-4562-b3fc-2c963f66bfb7",
        "dt_created": "2024-07-31T10:00:00.000Z",
        "name": "Jane Smith",
        "phone": "+79169876543", // Российский формат без маски
        "email": "janesmith@example.com",
        "notes": "Interested in our new product line"
      },
      {
        "id": 3,
        "tags": [
          "inactive"
        ],
        "uid": "3fa85f64-5717-4562-b3fc-2c963f66cfc8",
        "dt_created": "2024-07-29T14:22:15.123Z",
        "name": "Alice Johnson",
        "phone": "+79251234567", // Российский формат без маски
        "email": "alicejohnson@example.com",
        "notes": "Requested callback in a month"
      },
      {
        "id": 4,
        "tags": [
          "prospect"
        ],
        "uid": "3fa85f64-5717-4562-b3fc-2c963f66dfd9",
        "dt_created": "2024-07-28T08:45:00.000Z",
        "name": "Bob Brown",
        "phone": "+79156789000", // Российский формат без маски
        "email": "bobbrown@example.com",
        "notes": "Sent introductory email"
      },
      {
        "id": 5,
        "tags": [
          "customer",
          "vip"
        ],
        "uid": "3fa85f64-5717-4562-b3fc-2c963f66efe0",
        "dt_created": "2024-07-27T16:30:45.678Z",
        "name": "Charlie Green",
        "phone": "+79039876543", // Российский формат без маски
        "email": "charliegreen@example.com",
        "notes": "High-value customer"
      }
    ]
};
