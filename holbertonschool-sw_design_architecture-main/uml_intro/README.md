# UML - Introduction

First UML diagrams written in [Mermaid](https://mermaid.js.org/): a class diagram and a sequence diagram for a small library system (users, books, loans).

## Learning objectives

- Classes, attributes and methods in a class diagram
- Relationships: association, aggregation, dependency, multiplicity
- Actors, messages and object creation in a sequence diagram

## Files

| File | Description |
| --- | --- |
| `0-class_diagram.mmd` | Class diagram: `Library`, `User`, `Book`, `Loan` |
| `1-sequence_diagram.mmd` | Sequence diagram: a user borrows a book |

## Diagrams

### Class diagram

```mermaid
classDiagram
    class Library{
        +add_book()
        +register_user()
        +create_loan()
    }

    class User{
        +name: str
        +email: str
    }

    class Book{
        +title: str
        +author: str
        +state: bool
        +mark_as_unavailable()
        +mark_as_available()
    }

    class Loan{
        +start_date: str
        +end_date: str
        +close_loan()
    }

    Library "1" o-- "0..*" User
    Library "1" o-- "0..*" Book
    Library ..> Loan
    Loan "1" --> "1" Book
    Loan "*" --> "1" User
```

### Sequence diagram

```mermaid
sequenceDiagram
    actor User
    participant Book
    participant User

    User ->> Library: create_loan(book, user)
    Library ->> Book: mark_as_unvavailable()
    create participant Loan
    Library ->> Loan: create_loan(book, user)
    Library -->> User: loan created
```

## Usage

Paste the content of a `.mmd` file into the [Mermaid Live Editor](https://mermaid.live), or into a ```` ```mermaid ```` block in any Markdown file on GitHub.

---

Part of [holbertonschool-sw_design_architecture](../) - Holberton School curriculum.
