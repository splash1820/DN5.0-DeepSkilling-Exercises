Difference between JPA, Hibernate and Spring Data JPA

Java Persistence API (JPA)
- JSR 338 specification for persisting, reading and managing data from Java objects.
- Defines interfaces/annotations (Entity, EntityManager, JPQL) but no runtime implementation.

Hibernate
- An ORM library and a JPA provider that implements the JPA specification.
- Provides its native API and extra features: caching, criteria, dialects, performance tuning.

Spring Data JPA
- A Spring abstraction layer on top of a JPA provider (like Hibernate).
- Reduces boilerplate by providing repository interfaces, derived queries, paging, auditing.
- Integrates with Spring's @Transactional and DI.

Code examples (in src/main/java/com/example/...)
- Employee entity: com.cognizant.jpa_hibernate_spring_data_jpa.Employee
- Spring Data JPA: com.cognizant.jpa_hibernate_spring_data_jpa.repository.EmployeeRepository and com.cognizant.jpa_hibernate_spring_data_jpa.service.EmployeeServiceSpringData
- Manual Hibernate: com.cognizant.jpa_hibernate_spring_data_jpa.service.EmployeeServiceHibernate (shows explicit Session/Transaction)

How to use
- Add a JPA provider (Hibernate) and Spring Data JPA to your build (pom.xml or build.gradle).
- Configure datasource and JPA properties (application.properties).
- Run the application; use EmployeeServiceSpringData for concise CRUD or EmployeeServiceHibernate to demonstrate manual Hibernate usage.

Key takeaway
- JPA = spec; Hibernate = implementation; Spring Data JPA = developer-friendly abstraction over a JPA provider.
