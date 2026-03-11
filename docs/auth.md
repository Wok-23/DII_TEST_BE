# User API Spec

#### Base URL : http://localhost:3000/api/v1

## Login User

Endpoint : POST /auth/login

Request Body :

```json
{
  "username": "test",
  "password": "test12345"
}
```

Response Body (Single Role) :

```json
{
  "status": 201,
  "message": "Data fetched",
  "data": {
    "id": 2,
    "fullName": "User Test2",
    "username": "test2",
    "isMultipleRole": false,
    "UserRoles": [
      {
        "id": 3,
        "UserId": 2,
        "RoleId": 2,
        "Role": {
          "id": 2,
          "name": "Staff",
          "RoleMenus": [
            {
              "id": 10,
              "RoleId": 2,
              "MenuId": 2,
              "Menu": {
                "id": 2,
                "name": "Menu 2",
                "url": "/menu-2",
                "parent_id": null,
                "priority": "2"
              }
            },
            {
              "id": 11,
              "RoleId": 2,
              "MenuId": 6,
              "Menu": {
                "id": 6,
                "name": "Menu 2.2",
                "url": "/m2-2",
                "parent_id": "2",
                "priority": "1"
              }
            },
            {
              "id": 12,
              "RoleId": 2,
              "MenuId": 8,
              "Menu": {
                "id": 8,
                "name": "Menu 2.2.2",
                "url": "/m2-2-2",
                "parent_id": "6",
                "priority": "1"
              }
            },
            {
              "id": 13,
              "RoleId": 2,
              "MenuId": 9,
              "Menu": {
                "id": 9,
                "name": "Menu 2.2.2.1",
                "url": "/m2-2-2-1",
                "parent_id": "8",
                "priority": "1"
              }
            }
          ]
        }
      }
    ],
    "token": "adadas.."
  }
}
```

Response Body (Multiple Role) :

```json
{
  "status": 201,
  "message": "Please select your role",
  "data": {
    "id": 1,
    "fullName": "User Test",
    "username": "test",
    "isMultipleRole": true,
    "UserRoles": [
      {
        "id": 1,
        "name": "Admin"
      },
      {
        "id": 2,
        "name": "Staff"
      }
    ],
    "token": "sdasda..."
  }
}
```

Response Body (Failed) :

```json
{
  "status": 400,
  "err": "Username or password is invalid"
}
```

## Select Role

Endpoint : POST /auth/select-role

Headers :

- token: user.token ?? cookies.token

Request Body :

```json
{
  "UserId": 1,
  "RoleId": 2
}
```

Response Body (Success) :

```json
{
  "UserRoles": {
    "id": 2,
    "UserId": 1,
    "RoleId": 2,
    "Role": {
      "id": 2,
      "name": "Staff",
      "RoleMenus": [
        {
          "id": 10,
          "RoleId": 2,
          "MenuId": 2,
          "Menu": {
            "id": 2,
            "name": "Menu 2",
            "url": "/menu-2",
            "parent_id": null,
            "priority": "2"
          }
        },
        {
          "id": 11,
          "RoleId": 2,
          "MenuId": 6,
          "Menu": {
            "id": 6,
            "name": "Menu 2.2",
            "url": "/m2-2",
            "parent_id": "2",
            "priority": "1"
          }
        },
        {
          "id": 12,
          "RoleId": 2,
          "MenuId": 8,
          "Menu": {
            "id": 8,
            "name": "Menu 2.2.2",
            "url": "/m2-2-2",
            "parent_id": "6",
            "priority": "1"
          }
        },
        {
          "id": 13,
          "RoleId": 2,
          "MenuId": 9,
          "Menu": {
            "id": 9,
            "name": "Menu 2.2.2.1",
            "url": "/m2-2-2-1",
            "parent_id": "8",
            "priority": "1"
          }
        }
      ]
    }
  }
}
```

Response Body (Failed) :

```json
{
  "status": 400,
  "err": "Role is invalid"
}
```

## Logout

Endpoint : POST /auth/logout

Headers :

- token: user.token ?? cookies.token

Response Body (Success) :

```json
{
  "success": true,
  "message": "Logged out successfully. Please discard your token on the client side.",
  "data": null
}
```
