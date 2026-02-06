# Animal Welfare System Diagrams

## Use Case Diagram

```mermaid
graph TD
    Visitor((Visitor))
    Adopter((Adopter))
    Donor((Donor))
    Volunteer((Volunteer))
    Admin((Admin))

    subgraph System[Animal Welfare System]
        UC1[Browse Animals]
        UC2[Submit Adoption Application]
        UC3[Track Adoption Status]
        UC4[Donate (Esewa/Khalti)]
        UC5[Download Donation Receipt]
        UC6[Register as Volunteer]
        UC7[Update Assigned Tasks]
        UC8[Manage Animals]
        UC9[Review Adoption Requests]
        UC10[Generate Donation Reports]
        UC11[Publish Rescue Stories]
    end

    Visitor --> UC1
    Adopter --> UC1
    Adopter --> UC2
    Adopter --> UC3
    Donor --> UC4
    Donor --> UC5
    Volunteer --> UC6
    Volunteer --> UC7
    Admin --> UC8
    Admin --> UC9
    Admin --> UC10
    Admin --> UC11
```

## Class Diagram

```mermaid
classDiagram
    class User {
      +String fullName
      +String email
      +String password
      +String role
      +String phone
      +String address
      +comparePassword()
    }

    class Admin {
      +ObjectId user
      +Boolean isSuperAdmin
      +String title
    }

    class Animal {
      +String name
      +String species
      +String breed
      +Number age
      +String healthStatus
      +String adoptionStatus
      +Boolean isAdoptable
      +Date rescueDate
    }

    class AdoptionApplication {
      +ObjectId applicant
      +ObjectId animal
      +String status
      +String reasonForAdoption
      +String contactNumber
      +Date preferredVisitDate
    }

    class Donation {
      +ObjectId donor
      +String donorName
      +String donorEmail
      +String type
      +Number amount
      +String itemsDescription
      +String paymentMethod
    }

    class VolunteerProfile {
      +ObjectId user
      +String[] areasOfInterest
      +String availability
      +String skills
      +Embedded emergencyContact
      +String status
    }

    class VolunteerTask {
      +String title
      +String description
      +ObjectId assignedTo
      +String status
      +Date dueDate
    }

    class Content {
      +String title
      +String slug
      +String summary
      +String body
      +String category
      +Boolean isPublished
      +Date publishedAt
    }

    User <|-- Admin
    User "1" --> "many" AdoptionApplication : submits >
    Animal "1" --> "many" AdoptionApplication : receives >
    User "1" --> "many" Donation : makes >
    User "1" --> "1" VolunteerProfile : owns >
    VolunteerProfile "1" --> "many" VolunteerTask : assigned >
    Admin "1" --> "many" Content : publishes >
    AdoptionApplication "1" --> "1" Animal : approved-for >
```

## Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ ADOPTION_APPLICATION : submits
    USER ||--o{ DONATION : contributes
    USER ||--|| VOLUNTEER_PROFILE : has
    VOLUNTEER_PROFILE ||--o{ VOLUNTEER_TASK : performs
    ANIMAL ||--o{ ADOPTION_APPLICATION : requestedFor
    ADOPTION_APPLICATION ||--|| ADOPTION : resultsIn
    ADMIN ||--o{ CONTENT : authors

    USER {
      objectId _id PK
      string fullName
      string email UK
      string password
      string role
    }

    ANIMAL {
      objectId _id PK
      string name
      string species
      string adoptionStatus
      boolean isAdoptable
    }

    ADOPTION_APPLICATION {
      objectId _id PK
      objectId applicant FK
      objectId animal FK
      string status
    }

    DONATION {
      objectId _id PK
      objectId donor FK
      decimal amount
      string paymentMethod
    }

    VOLUNTEER_PROFILE {
      objectId _id PK
      objectId user FK
      string status
    }

    VOLUNTEER_TASK {
      objectId _id PK
      objectId assignedTo FK
      string status
    }
```

## Activity Diagram — Adoption Workflow

```mermaid
stateDiagram-v2
    [*] --> BrowseAnimals
    BrowseAnimals --> SubmitApplication : select adoptable animal
    SubmitApplication --> ApplicationReview : auto validation & admin queue
    ApplicationReview --> HomeVisit : admin approves inspection
    HomeVisit --> Decision
    Decision --> Approved : suitable home
    Decision --> Rejected : not suitable\nor incomplete
    Approved --> AdoptionFinalized : sign agreement\nupdate animal status
    AdoptionFinalized --> [*]
    Rejected --> [*]
```


