# UML Design Lab - Vacation Rental Platform

Group project completed during a Holberton School Peer Learning Day: modelling a vacation rental platform (in the spirit of Airbnb) with UML diagrams written in [Mermaid](https://mermaid.js.org/).

Users browse properties, request bookings, and leave reviews once a stay is over. Hosts list properties, manage their amenities, and accept or reject booking requests.

## Contents

| File | Description |
| --- | --- |
| [`class_vacation.mmd`](class_vacation.mmd) | Class diagram: `User`, `Host`, `Property`, `Amenity`, `Booking`, `Review` |
| [`sequence_vacation.mmd`](sequence_vacation.mmd) | Sequence diagram: a user requests a booking |
| [`sequence_booking.mmd`](sequence_booking.mmd) | Sequence diagram: a host accepts or rejects a booking |
| [`sequence_review.mmd`](sequence_review.mmd) | Sequence diagram: a user leaves a review |

## Class diagram

```mermaid
classDiagram
    class User {
        -id: int
        +name: str
        +email: str
        +browse_available_properties()
        +request_booking(property, startDate, endDate)
        +leave_review(booking, rating, comment)
    }

    class Host {
        +properties: list
        +list_property()
        +manage_property_detail(property, action)
        +add_or_remove()
        +accept_or_reject(booking, decision)
    }

    class Property {
        -id: int
        +title: str
        +price: float
        +amenities: list
        +manage_amenity(amenity, action)
        +check_availability(startDate, endDate) bool
    }

    class Amenity {
        -id: int
        +name: str
    }

    class Booking {
        -id: int
        +startDate: date
        +endDate: date
        +status: str
        +accept_or_reject(booking, action)
        +create(user, property, startDate, endDate)
    }

    class Review {
        -id: int
        +rating: int
        +comment: str
        +create_review(booking, rating, comment)
    }

    User "1" -- "0..1" Host : can be
    Host "1" *-- "0..*" Property : owns
    Property "1" o-- "0..*" Amenity : includes
    User "1" -- "0..*" Booking : makes
    Property "1" -- "0..*" Booking : booked as
    Booking "1" -- "0..1" Review : reviewed by
```

### Design choices

- A `Host` is a `User` with properties (`User "1" -- "0..1" Host`).
- A `Host` **owns** its properties (composition): a property cannot exist without its host.
- A `Property` **includes** amenities (aggregation): amenities exist on their own and can be shared.
- A `Booking` links one user and one property; it can receive at most one `Review`.

## Sequence diagrams

### 1. Request a booking

```mermaid
sequenceDiagram
    actor User
    participant Property


    User->>User: request_booking(property, startDate, endDate)
    User->>Property: check_availability(startDate, endDate)
    alt Dates available
        Property-->>User: True
        create participant Booking
        User->>Booking: create(user, property, startDate, endDate)
        Booking-->>User: Booking request created
    else Dates unavailable
        Property-->>User: False
    end
```

### 2. Accept or reject a booking

```mermaid
sequenceDiagram
    actor Host
    participant Booking

    Booking->>Host: accept_or_reject(booking, decision)
    alt Host approves
        Host->>Booking: accept_or_reject(booking, action)
        Booking-->>Host: True
    else Host rejects
        Host->>Booking: accept_or_reject(booking, action)
        Booking-->>Host: False
    end
```

### 3. Leave a review

```mermaid
sequenceDiagram
    actor User
    participant Booking

    User->>Booking: leave_review(booking, rating, comment)
    alt Booking Ended
        create participant Review
        Booking->>Review: create_review(booking, rating, comment)
        Review-->>User:Review created
    else Booking not ended
        Booking-->>User: Can't post review for this booking
    end
```

## Authors

- [Aurylias](https://github.com/Aurylias)
- [EvaGLN](https://github.com/EvaGLN)
- [Mathieu-Bailliez](https://github.com/Mathieu-Bailliez)
- [RebornLPB](https://github.com/RebornLPB)
